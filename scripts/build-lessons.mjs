/**
 * Génère src/data/courses/ à partir des manuels validés du dépôt Subuluna.
 *
 *   npm run lessons            (ou SUBULUNA_DIR=/autre/chemin npm run lessons)
 *
 * Lecture seule sur le dépôt source, et jamais dans transcriptions/, logs/ ou session/.
 * Un passage n'est gardé que s'il franchit tous ces filtres :
 *  1. la série a une validation éditoriale et un PDF dans pdf-valides/, sans filigrane ;
 *  2. sa ligne n'est pas dans « Lignes retirées » du rapport d'export : c'est là que
 *     `regle_effective` a été appliquée. Ses copies sont retirées aussi ;
 *  3. son texte figure bien dans le PDF validé ;
 *  4. il n'est ni signalé dans les notes de relecture, ni marqué à vérifier, ni cité sans source.
 * En cas de doute, le passage est écarté.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = process.env.SUBULUNA_DIR ?? '/Volumes/Works/Subuluna'
const OUT = join(ROOT, 'src/data/courses')
const CACHE = join(ROOT, 'node_modules/.cache/lessons')
const DRAFT = 'brouillon - relecture specialiste requise'

const read = (...path) => readFileSync(join(SOURCE, ...path), 'utf8')
const fail = (message) => {
  console.error(`Extraction refusée : ${message}`)
  process.exit(1)
}

// ---------- Texte ----------

const isArabic = (c) => /\p{Script=Arabic}/u.test(c)
/** Forme de comparaison : sans voyelles, accents, ponctuation ni variantes de lettres. */
const normalize = (text) =>
  text
    .replaceAll('ﷺ', ' ')
    .normalize('NFKC')
    .normalize('NFD')
    .replace(/[\p{M}\p{Lm}ʿʾ]/gu, '')
    .toLowerCase()
    .replace(/ٱ/g, 'ا')
    .replace(/[ىی]/g, 'ي')
    .replace(/ک/g, 'ك')
    .replace(/[ةھہەۃ]/g, 'ه')
const words = (text) => normalize(text).match(/[\p{L}\p{N}]+/gu) ?? []
const key = (text) => words(text).join('')
const latinWords = (text) => words(text.replace(/\p{Script=Arabic}+/gu, ' '))
const arabicWords = (text) => words(text).filter((word) => isArabic(word[0]))
const plain = (text) => text.replace(/[\p{M}]/gu, '').toLowerCase()

// ---------- Filtre 1 : PDF validé ----------

function pdfPages(file) {
  const binary = join(CACHE, 'pdf-text')
  const script = join(ROOT, 'scripts/pdf-text.swift')
  if (!existsSync(binary) || statSync(binary).mtimeMs < statSync(script).mtimeMs) {
    mkdirSync(CACHE, { recursive: true })
    execFileSync('swiftc', ['-O', script, '-o', binary], { stdio: 'inherit' })
  }
  return JSON.parse(execFileSync(binary, [file], { maxBuffer: 1 << 28, encoding: 'utf8' }))
}

/** Texte du PDF par chapitre, lettres latines et arabes séparées car l'ordre des deux s'y mélange. */
function chaptersOfPdf(pages, series) {
  if (pages.some((page) => key(page).includes(key(DRAFT)))) fail(`filigrane de brouillon dans ${series}`)
  const chapters = new Map()
  let current = 0
  for (const page of pages) {
    const opening = page.match(/^Chapitre (\d+)$/m)
    if (opening) current = Number(opening[1])
    if (current) chapters.set(current, `${chapters.get(current) ?? ''}\n${page}`)
  }
  return new Map([...chapters].map(([n, text]) => [n, { latin: latinWords(text).join(''), arabic: arabicWords(text).join('') }]))
}

/** `text` est une phrase, ou les cellules d'une ligne jointes par « | ». */
function isPrinted(text, pdf) {
  // Le PDF déplace l'arabe et les cellules : on compare chaque fragment latin d'un seul tenant.
  const pieces = text.split(/\p{Script=Arabic}[\p{Script=Arabic}\p{M}\s]*|\|/u).map(latinWords)
  // Suites de trois mots : une phrase absente du PDF ne passe pas, même si ses mots y sont ailleurs.
  const runs = pieces.flatMap((piece) => (piece.length > 3 ? piece.slice(2).map((_, i) => piece.slice(i, i + 3).join('')) : piece))
  const share = (parts, stream) => (parts.length ? parts.filter((part) => stream.includes(part)).length / parts.length : 1)
  // Petites cellules coupées en deux par l'extraction : chaque mot, et l'arabe en plus, doivent alors être là.
  if (share(runs, pdf.latin) < 0.8)
    return text.includes(' | ') && share(pieces.flat(), pdf.latin) >= 0.8 && share(arabicWords(text), pdf.arabic) >= 0.5
  // L'extraction coupe des mots arabes en bord de cellule. Le texte latin suffit alors à identifier la ligne.
  return share(arabicWords(text), pdf.arabic) >= (runs.length >= 2 ? 0 : 0.6)
}

// ---------- Filtre 2 : regle_effective, telle qu'appliquée à l'export ----------

function removedLines(series) {
  const [theme, slug] = series.split('/')
  const report = read('exports/pdf', theme, 'rapports', `${slug}.md`)
  if (!/^## Contrôle de non-régression : RÉUSSI$/m.test(report) || !/^\| Filigrane \| retiré, validation/m.test(report))
    fail(`le rapport d'export de ${series} n'est pas celui d'une version validée`)
  const pdf = readFileSync(join(SOURCE, 'pdf-valides', `${series}.pdf`))
  if (!pdf.equals(readFileSync(join(SOURCE, 'exports/pdf', `${series}.pdf`)))) fail(`${series} : pdf-valides/ et le rapport d'export ne parlent pas du même PDF`)
  const section = report.split('## Lignes retirées')[1]?.split('\n## ')[0]
  if (!section) fail(`« Lignes retirées » introuvable dans le rapport de ${series}`)
  return [...section.matchAll(/^\| (\d\d-\S+\.md) \| (\d+) \| (\w+) \| (.*) \|$/gm)].map(([, file, line]) => ({ file, line: Number(line) }))
}

// ---------- Filtre 4 : relecture ----------

const TO_REVIEW = /à (?:vérifier|confirmer|valider|revoir|préciser)|non restitué|voir (?:les )?notes|non audible|brouillon|relecture|transcription automatique/i
const OUT_OF_SCOPE = /\bhadiths?\b|Prophète ﷺ|\bvidéos?\b|sous-titres|\bPDF\b|plateforme|intervenant/i
const UNTRANSLATED = /^non traduit|^sans sens|^exercice|^mot de la leçon|^formes? d|^exemple d/i

/** Termes de grammaire : cités dans les notes comme outils, pas comme mots douteux. */
const GRAMMAR = new Set(['fatḥa', 'ḍamma', 'ḍammatân', 'kasra', 'sukûn', 'tanwîn', 'shadda', 'tajwîd', 'ʿayn', 'râʾ', 'mubtadaʾ', 'iʿrâb'].map((term) => plain(term).normalize('NFC')))

/** Mots que les notes demandent de vérifier : arabe et translittération exacts. */
function doubtfulTerms(notes) {
  const arabic = new Set()
  const latin = new Set()
  for (const note of notes) {
    // Les notes générales (« tout l'arabe a été restitué ») ne désignent leurs mots qu'après « en particulier ».
    const general = /(?:tous|toutes|tout l'arabe|L'arabe (?:et|des|de)|La vocalisation)/.test(note)
    if (!/vérif|confirm|incertain|douteu|probable|sans doute|inexact|contestable|erreur|lapsus/i.test(note)) continue
    const target = general ? (note.split(/en particulier|notamment|surtout/)[1] ?? '') : note
    for (const run of target.match(/\p{Script=Arabic}[\p{Script=Arabic}\p{M}\s]*/gu) ?? []) if (key(run).length > 2) arabic.add(key(run))
    for (const word of target.match(/[\p{L}\p{M}ʿʾ-]*[âîûḥṣḍṭẓʿʾ][\p{L}\p{M}ʿʾ-]*/gu) ?? []) if (word.length > 3) latin.add(plain(word.normalize('NFC')).normalize('NFC'))
    if (general) for (const word of target.match(/\p{L}{4,}/gu) ?? []) latin.add(plain(word))
  }
  for (const term of GRAMMAR) latin.delete(term)
  return { arabic, latin }
}

// ---------- Markdown ----------

const cells = (line) =>
  line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((cell) => cell.trim())

function parse(lines) {
  const sections = []
  let section = { title: '', level: 2, blocks: [] }
  let summary = ''
  const last = () => section.blocks.at(-1)
  for (let i = 0; i < lines.length; i++) {
    const { text, n } = lines[i]
    const line = text.trim()
    const heading = line.match(/^(#{2,3}) (.*)/)
    if (heading) {
      section = { title: heading[2], level: heading[1].length, blocks: [] }
      sections.push(section)
    } else if (line.startsWith('# ')) sections.push(section)
    else if (line.startsWith('> ')) summary += `${summary && ' '}${line.slice(2)}`
    else if (line.startsWith('|')) {
      if (lines[i - 1]?.text.trim().startsWith('|')) last().rows.push({ n, cells: cells(line) })
      else {
        section.blocks.push({ type: 'table', head: cells(line), rows: [] })
        i++ // séparateur
      }
    } else if (/^(?:- |\d+\. )/.test(line)) {
      const type = line.startsWith('- ') ? 'ul' : 'ol'
      const item = { n, text: line.replace(/^(?:- |\d+\. )/, '') }
      if (last()?.type === type && lines[i - 1].text.trim()) last().items.push(item)
      else section.blocks.push({ type, items: [item] })
    } else if (line) section.blocks.push({ type: 'p', n, text: line })
  }
  return { summary, sections }
}

// ---------- Révision ----------

const random = (seed) => () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)
const shuffle = (list, next) =>
  list
    .map((item) => [next(), item])
    .sort((a, b) => a[0] - b[0])
    .map(([, item]) => item)
const balanced = (text) => text.split('(').length === text.split(')').length && text.split('«').length === text.split('»').length
const meaningful = (text) => words(text).filter((word) => word.length > 3)
const overlaps = (a, b) => key(a) === key(b) || meaningful(a).some((word) => meaningful(b).includes(word))

/** « kabîr / ṣaghîr | كَبِير / صَغِير | grand / petit » donne deux cartes, si les trois cellules se répondent. */
function splitCard(card) {
  for (const separator of [/\s+\/\s+/, /\s*[,،]\s*/]) {
    const [term, ar, fr] = [card.term, card.ar, card.fr].map((text) => text.split(separator))
    // Une virgule entre parenthèses ou guillemets ne sépare pas deux termes.
    if (ar.length > 1 && ar.length === fr.length && ar.length === term.length && [...term, ...ar, ...fr].every(balanced)) return ar.map((_, i) => ({ term: term[i], ar: ar[i], fr: fr[i] }))
  }
  return [card]
}

function review(chapter, seed) {
  const next = random(seed)
  const all = [
    ...chapter.vocabulary.flatMap(splitCard),
    ...chapter.examples.filter((row) => row.fr && !UNTRANSLATED.test(row.fr)).map((row) => ({ term: row.tr, ar: row.ar, fr: row.fr })),
  ].filter((card) => card.term && card.fr && /\p{Script=Arabic}/u.test(card.ar) && !card.ar.includes('…'))
  const seen = new Set()
  const cards = all.filter(({ ar }) => !seen.has(key(ar)) && seen.add(key(ar)))

  const build = (pool, question, answer, kind, limit) => {
    const usable = pool.filter((card) => answer(card) && question(card))
    return shuffle(usable, next)
      .map((card) => {
        const wrong = []
        // Leurres de même longueur : un mot face à des mots, une phrase face à des phrases.
        const gap = (other) => Math.abs(words(other.ar).length - words(card.ar).length)
        for (const other of shuffle(usable, next).sort((a, b) => gap(a) - gap(b))) {
          if (wrong.length === 3) break
          const clash = [card, ...wrong].some((kept) => overlaps(other.fr, kept.fr) || key(other.ar) === key(kept.ar) || key(other.term) === key(kept.term))
          if (!clash) wrong.push(other)
        }
        if (wrong.length < 3) return null
        const choices = shuffle([card, ...wrong], next)
        return { kind, prompt: question(card), choices: choices.map(answer), answer: choices.indexOf(card) }
      })
      .filter(Boolean)
      .slice(0, limit)
  }
  const short = cards.filter((card) => card.ar.length < 60 && card.fr.length < 80)
  const quiz = [...build(short, (c) => c.ar, (c) => c.fr, 'sens', 5), ...build(short, (c) => c.fr, (c) => c.ar, 'arabe', 3)]
  // Chapitres de lecture : reconnaître un mot à partir de sa translittération.
  const reading = chapter.examples.filter((row) => row.tr && row.ar.length < 30 && !row.ar.includes('…')).map((row) => ({ term: row.tr, ar: row.ar, fr: row.tr }))
  quiz.push(...build(reading, (c) => c.term, (c) => c.ar, 'lecture', Math.max(3, 8 - quiz.length)))
  return { cards: shuffle(cards, next).slice(0, 24), quiz }
}

// ---------- Série ----------

function buildCourse({ serie: series, date }) {
  const slug = series.split('/')[1]
  const dir = join(SOURCE, 'handbooks', series)
  const pdf = chaptersOfPdf(pdfPages(join(SOURCE, 'pdf-valides', `${series}.pdf`)), series)
  const removed = removedLines(series)
  const files = readdirSync(dir).filter((file) => /^\d\d-.*\.md$/.test(file) && !file.startsWith('00-')).sort()
  if (pdf.size !== files.length) fail(`${series} : ${files.length} chapitres, mais ${pdf.size} dans le PDF`)
  const dropped = { regle: [], absent: [], relecture: [], horsPerimetre: [] }

  const chapters = files.map((file) => {
    const n = Number(file.slice(0, 2))
    const raw = readFileSync(join(dir, file), 'utf8').split('\n')
    const end = raw.indexOf('---', 1)
    const title = raw[raw.findIndex((line) => line.startsWith('# '))].slice(2)
    const notesAt = raw.indexOf('## Notes de relecture')
    const doubtful = doubtfulTerms(notesAt < 0 ? [] : raw.slice(notesAt + 1))
    const banned = new Set(removed.filter((r) => r.file === file).map((r) => r.line))
    for (const line of banned) if (!raw[line - 1]?.trim()) fail(`${file}:${line} ne correspond plus au rapport d'export`)
    const citations = [...banned].flatMap((line) => raw[line - 1].match(/\p{Script=Arabic}[\p{Script=Arabic}\p{M}\s]*/gu) ?? [])
    // Une parole citée sans source est retirée partout dans le chapitre.
    let cited = false
    raw.forEach((line, i) => {
      if (line.startsWith('## ')) cited = /cité/.test(line)
      else if (cited && line.startsWith('| ') && /hadith|Prophète|sans (?:texte|source|référence)/i.test(line) && !/Coran \d+:\d+/.test(line)) {
        banned.add(i + 1)
        if (isArabic(cells(line)[0][0])) citations.push(cells(line)[0])
      }
    })
    const bannedText = citations.map(key).filter((text) => text.length > 7)

    const log = (reason, n, text) => void dropped[reason].push(`${file}:${n} ${text.slice(0, 140)}`)
    const allowed = (text, n, row) => {
      if (banned.has(n) || bannedText.some((quote) => key(text).includes(quote))) return log('regle', n, text)
      if (row && TO_REVIEW.test(text)) return log('relecture', n, text)
      if (row && row.some((cell) => doubtful.arabic.has(key(cell)) || doubtful.latin.has(plain(cell.normalize('NFC')).normalize('NFC')) || doubtful.latin.has(cell.toLowerCase())))
        return log('relecture', n, text)
      if (!isPrinted(text, pdf.get(n0))) return log('absent', n, text)
      return true
    }
    const n0 = n
    /** Retire les phrases à vérifier ou hors périmètre, garde les autres. */
    const inScope = (text, line) =>
      text
        .split(/(?<=[.!?])\s+(?=[\p{Lu}«])/u)
        .filter((sentence) => !TO_REVIEW.test(sentence) || log('relecture', line, sentence))
        .filter((sentence) => !OUT_OF_SCOPE.test(sentence) || log('horsPerimetre', line, sentence))
        .join(' ')
    const clean = (text, line) => (allowed(text, line) ? inScope(text, line) : '')

    const body = raw.slice(end + 1, notesAt < 0 ? undefined : notesAt).map((text, i) => ({ text, n: end + 2 + i }))
    const { summary, sections } = parse(body)
    const chapter = { n, slug: file.slice(3, -3), title, summary: clean(summary, 0), sections: [], examples: [], vocabulary: [], keyPoints: [] }
    for (const section of sections) {
      const blocks = section.blocks
        .map((block) => {
          if (block.type === 'p') return { type: 'p', text: clean(block.text, block.n) }
          if (block.type === 'table') {
            // Le nom du personnage n'est pas un terme étudié.
            const studied = (row) => (/^(?:Personnage|Locuteur)$/.test(block.head[0]) ? row.slice(1) : row)
            const rows = block.rows.filter((row) => allowed(row.cells.join(' | '), row.n, studied(row.cells)) && (!OUT_OF_SCOPE.test(row.cells.join(' ')) || log('horsPerimetre', row.n, row.cells.join(' | '))))
            return { type: 'table', head: block.head, rows: rows.map((row) => row.cells) }
          }
          return { type: block.type, items: block.items.map((item) => clean(item.text, item.n)).filter(Boolean) }
        })
        .filter((block) => block.text || block.rows?.length || block.items?.length)
      const table = blocks.find((block) => block.type === 'table')
      if (section.title === 'Exemples du cours' && table?.head.length === 3) {
        chapter.examples = blocks.flatMap((b) => b.rows ?? []).map(([ar, tr, fr]) => ({ ar, tr, fr: /^non traduit/i.test(fr) ? '' : fr }))
      } else if (section.title === 'Vocabulaire' && table?.head.join() === 'Terme,Arabe,Sens') {
        chapter.vocabulary = blocks.flatMap((b) => b.rows ?? []).map(([term, ar, fr]) => ({ term, ar, fr }))
      } else if (section.title === 'À retenir') {
        chapter.keyPoints = blocks.flatMap((block) => block.items ?? [])
      } else if (section.title) chapter.sections.push({ title: section.title, level: section.level, blocks })
    }
    // Un titre sans contenu ne reste que s'il introduit une sous-section.
    chapter.sections = chapter.sections.filter((s, i, list) => s.blocks.length || (s.level === 2 && list.slice(i + 1).find((x) => x.level === 2 || x.blocks.length)?.level === 3))
    return { ...chapter, ...review(chapter, n * 7919 + slug.length) }
  })
  return { slug, series, validatedOn: date, chapters, dropped }
}

// ---------- Écriture ----------

const { validations } = JSON.parse(read('scripts/export_pdf/validations-editoriales.json'))
const courses = validations.filter(({ serie }) => existsSync(join(SOURCE, 'pdf-valides', `${serie}.pdf`))).map(buildCourse)
if (!courses.length) fail('aucun PDF validé')

rmSync(OUT, { recursive: true, force: true })
for (const { slug, series, validatedOn, chapters, dropped } of courses) {
  mkdirSync(join(OUT, slug), { recursive: true })
  for (const chapter of chapters) writeFileSync(join(OUT, slug, `${String(chapter.n).padStart(2, '0')}.json`), `${JSON.stringify(chapter, null, 1)}\n`)
  const index = { slug, bookId: series, validatedOn, chapters: chapters.map(({ n, title, cards, quiz }) => ({ n, title, cards: cards.length, quiz: quiz.length })) }
  writeFileSync(join(OUT, slug, 'index.json'), `${JSON.stringify(index, null, 1)}\n`)

  const sum = (pick) => chapters.reduce((total, chapter) => total + pick(chapter).length, 0)
  console.log(`\n${series}
  ${chapters.length} chapitres, ${sum((c) => c.sections)} sections, ${sum((c) => c.examples)} exemples, ${sum((c) => c.vocabulary)} termes, ${sum((c) => c.keyPoints)} points clés
  ${sum((c) => c.cards)} cartes mémoire, ${sum((c) => c.quiz)} questions
  écartés : ${dropped.regle.length} par la règle ou sans source, ${dropped.relecture.length} à vérifier, ${dropped.horsPerimetre.length} hors périmètre, ${dropped.absent.length} absents du PDF`)
  if (process.argv.includes('--detail')) for (const [reason, lines] of Object.entries(dropped)) console.log(`\n  ## ${reason}\n${lines.map((line) => `  ${line}`).join('\n')}`)
}
