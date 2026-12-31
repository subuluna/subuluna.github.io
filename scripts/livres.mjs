/**
 * Contrôle des chapitres et des portes écrits comme un livre (`src/data/livres/`, `src/data/portes/`) :
 *
 *   npm run livres
 *
 * Chaque réplique, chaque mot et chaque case d'exercice doit être un morceau d'un enregistrement publié. Le script mesure les silences
 * entre les morceaux et les range dans `coupes.json`, avec l'empreinte du son : un enregistrement refait est mesuré de nouveau.
 * Sans `afconvert` (hors d'un Mac), il compare seulement les empreintes. Échoue (code 1) si un morceau manque.
 *
 * Dans une porte, chaque mot ne doit employer que des lettres et des signes déjà appris à cette page. Ses sons à enregistrer sont listés ;
 * ils ne font échouer le contrôle que si la porte est en ligne (`PORTES_EN_LIGNE`, vite.config.ts). Deux portes ne donnent jamais le même nom à deux dessins.
 * Une dictée doit pouvoir se taper en entier sur le clavier dessiné, et un mot à trou rempli avec la bonne case doit redonner le mot.
 * Une histoire lue feuille par feuille doit redire ses textes d'origine, signe pour signe ; ses mots, ses dessins, ses fils et ses clés doivent se répondre.
 * Des feuilles cachées dans un dictionnaire aussi : ce qu'on y a découpé se retrouve sur la dernière page, et les lettres françaises s'en vont quand la porte l'annonce.
 * Un verset doit être celui de ses sources (`versets.json`), signe pour signe, et réciter le bon fichier ; aucun de ses mots n'entre dans un exercice, ni dans les sons à enregistrer.
 * Une sourate lue en entier a tous ses versets, dans l'ordre, sa basmala à part, et une phrase pour chaque signe qu'on rencontre là pour la première fois.
 */
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'vite'
import { fileOf, hashOf, ROOT } from './audio-book.mjs'
import { canDecode, readWav, toWav } from './waveform.mjs'

/** Les versets que le site public joue depuis Al Quran Cloud. */
const RECITATIONS = JSON.parse(readFileSync(join(ROOT, 'src/data/recitations.json'), 'utf8'))
/** Un vrai silence dure au moins 0,2 s et reste 38 dB sous le plus fort de la voix. */
const QUIET = 38
const SHORTEST = 0.2
const STEP = 0.005

async function silencesOf(path, folder) {
  const wav = join(folder, 'son.wav')
  await toWav(fileOf(path), wav)
  const { samples, rate } = readWav(readFileSync(wav))
  const size = Math.round(rate * STEP)
  const levels = []
  for (let at = 0; at + size <= samples.length; at += size) levels.push(10 * Math.log10(samples.subarray(at, at + size).reduce((sum, x) => sum + x * x, 0) / size + 1e-12))
  const floor = levels.reduce((max, level) => Math.max(max, level), -Infinity) - QUIET
  const spoken = levels.flatMap((level, i) => (level >= floor ? [i] : []))
  const gaps = spoken.slice(1).flatMap((next, i) => ((next - spoken[i]) * STEP > SHORTEST ? [[spoken[i] + 1, next].map((frame) => Math.round(frame * STEP * 1000) / 1000)] : []))
  return gaps
}

/** La voix reprend parfois son souffle dans un morceau : la vraie coupure est alors nettement plus longue. Dans le doute, rien n'est écarté, et le contrôle échoue. */
function between(silences, wanted) {
  if (silences.length <= wanted) return silences
  const size = ([from, to]) => to - from
  const long = [...silences].sort((a, b) => size(b) - size(a))
  return size(long[wanted - 1]) >= 1.5 * size(long[wanted]) ? long.slice(0, wanted).sort((a, b) => a[0] - b[0]) : silences
}

/** Tout ce qui se touche ou s'entend dans une histoire, avec l'endroit où c'est écrit. */
function* saysOf(value, place = '') {
  if (!value || typeof value !== 'object') return
  for (const [key, item] of Object.entries(value)) {
    const here = place ? `${place}.${key}` : key
    if (['say', 'then', 'question', 'reply'].includes(key)) yield [here, item]
    else if (key === 'copy') yield* item.map((say, i) => [`${here}.${i}`, say])
    else if (key === 'terms') yield* item.map(({ ar, tr }, i) => [`${here}.${i}`, { ar, tr }])
    else if (key === 'verse' && item) yield [here, { ar: item.ar, tr: item.tr, recited: item.recited }]
    else yield* saysOf(item, here)
  }
}

/** Tous les textes d'une porte, français compris, avec l'endroit où ils sont écrits. */
function* textsOf(value, place = '') {
  if (typeof value === 'string') yield [place, value]
  else if (value && typeof value === 'object') for (const [key, item] of Object.entries(value)) yield* textsOf(item, place ? `${place}.${key}` : key)
}

/** Les dessins de toutes les portes sont réunis sous leur nom : le même nom donné deux fois, et le dernier venu remplace l'autre dans la porte d'avant. Un nom répété garde sa première place, et se voit là. */
async function checkDrawings(server) {
  const folder = '/src/components/porte/'
  const files = readdirSync(join(ROOT, folder)).sort()
  for (const [kind, base] of [['IMAGES', 'images'], ['MEMOS', 'tableaux'], ['PHOTOS', 'tableaux']]) {
    const order = Object.keys((await server.ssrLoadModule(`${folder}${base}.tsx`))[kind])
    let last = -1
    for (const file of files.filter((name) => name.startsWith(`${base}-`))) {
      const own = (await server.ssrLoadModule(folder + file))[`${kind}_${file.match(/\d+/)[0]}`] ?? {}
      for (const name of Object.keys(own)) {
        const at = order.indexOf(name)
        if (at > last) last = at
        else problems.push(`${file}, ${name} : une porte d'avant donne déjà ce nom à un autre dessin`)
      }
    }
  }
}

/** Un mot sans ses signes ni ses traits de liaison : ce qui s'écrit sur la ligne. */
const bare = (ar) => ar.replace(/[\p{M}\u0640]/gu, '')

/** Une porte écrite comme un livre : lettres et signes déjà appris, traductions mot à mot, réponses, et sons à enregistrer. */
async function checkDoor(server, { n, title }) {
  const { loadDoorStory, soundsOf, lettersBefore, learnedIn, nameOf, practicesOf, wordsOf } = await server.ssrLoadModule('/src/data/portes.ts')
  const { missingIn } = await server.ssrLoadModule('/src/lib/encre.ts')
  const { trameOf, brinsOf, lecturesOf } = await server.ssrLoadModule('/src/lib/fil.ts')
  const { hasFile } = await server.ssrLoadModule('/src/data/audioManifest.ts')
  const story = await loadDoorStory(n)
  const flaw = (where, text) => problems.push(`porte ${n}, ${where} : ${text}`)
  const letters = story.letters.map(learnedIn)
  for (const [where, text] of textsOf(story)) {
    // Le verset et la phrase qui annonce la suite s'affichent avant d'être tout à fait lisibles.
    if (/^quran\.(verse|previous)\.|^end\.phrase$/.test(where)) continue
    // À la première porte, le chemin montre ce qu'on lira un jour ; et une lettre toute seule, à ne pas confondre, s'y regarde sans se lire.
    if (story.cover.ahead && (where.startsWith('cover.path.') || /^\p{L}$/u.test(text))) continue
    const page = where.match(/^letters\.(\d+)\./)
    const learned = new Set([...lettersBefore(n), ...letters.slice(0, where.startsWith('before.') ? 0 : page ? Number(page[1]) + 1 : letters.length)])
    // La page du Coran de la porte 10 a présenté ٱ : les pages du Coran qui suivent peuvent le montrer. La porte qui ouvre le muṣḥaf montre toute son écriture, et celle des petites sourates après elle.
    if (story.surah || story.reread) for (const sign of 'ٱۥۦ') learned.add(sign)
    else if (n > 10 && where.startsWith('quran.')) learned.add('ٱ')
    // ﷺ se lit d'un seul signe.
    for (const word of text.replaceAll('ﷺ', '').match(/[\p{Script=Arabic}\p{M}]+/gu) ?? []) {
      const missing = missingIn(word, learned)
      if (missing.length && !where.startsWith('quran.around')) flaw(where, `${word} emploie ${missing.map((letter) => (/\p{M}/u.test(letter) ? nameOf(letter) : letter)).join(' ')}, pas encore appris`)
    }
  }
  for (const { ar, gloss } of story.photos.items) if (ar.split(' ').length !== gloss.length) flaw('photos', `${ar} : ${gloss.length} sens pour ${ar.split(' ').length} mots`)
  if (story.photos.order && story.photos.order.toSorted((a, b) => a - b).join() !== [...story.photos.items.keys()].join()) flaw('photos.order', 'chaque phrase doit y être une fois')
  // Un joint ne fabrique pas de texte : il attache, remplace ou échange les morceaux qu'il montre.
  for (const { link, title, joints } of story.letters.filter((page) => 'link' in page))
    for (const { pieces: [one, two], results } of joints.items) {
      const says = results.map(({ say }) => say.map(({ ar }) => ar))
      const right =
        link === 'suite'
          ? says.length === 2 && says[0].join() === [one.ar, 'ثُمَّ', two.ar].join() && says[1].join() === [two.ar, 'ثُمَّ', one.ar].join()
          : link === 'noeud'
            ? says.length === 1 && says[0].join() === [one.ar, `وَ${two.ar}`].join()
            : says.length === 1 && says[0].length === 1 && [`${one.ar}هُ`, `${one.ar}هَا`].includes(says[0][0])
      if (!right) flaw(title, `le joint de ${one.ar} et ${two.ar} ne donne pas ce qu'il annonce`)
    }
  if (story.page) {
    const { lines, parts } = story.page
    const { items } = story.photos
    if (lines.length !== items.length) flaw('page', `${lines.length} lignes pour ${items.length} phrases`)
    if (parts.reduce((sum, part) => sum + part.lines, 0) !== items.length) flaw('page.parts', 'les moments de la page ne couvrent pas toutes les phrases')
    lines.forEach(({ words, roles, tells }, i) => {
      if (words.map(({ ar }) => ar).join(' ') !== items[i].ar) flaw(`page.lines.${i}`, 'ses mots ne font pas la phrase')
      try {
        trameOf(items[i].ar, roles)
      } catch (error) {
        flaw(`page.lines.${i}`, error.message)
      }
      for (const [role, answer] of Object.entries(tells)) if (!answer.trim()) flaw(`page.lines.${i}`, `pas de réponse à « ${role} »`)
    })
    const written = story.letters.flatMap((page) => ('link' in page ? [page.lines] : []))
    if (written.at(-1) !== items.length || written.some((count, i) => count <= (written[i - 1] ?? 0))) flaw('letters', `la feuille se remplit mal : ${written.join(', ')} lignes`)
  }
  const { dictation, keyboard, spelling } = story
  for (const [where, lines, items, missions] of [...(dictation ? [['dictation', dictation.lines, story.photos.items, keyboard.missions]] : []), ...(spelling ? [['spelling', spelling.parts, spelling.sheet.items, []]] : [])]) {
    const { RANGEES, toucheDe } = await server.ssrLoadModule('/src/lib/clavier.ts')
    if (lines.length !== items.length) flaw(where, `${lines.length} lignes pour ${items.length} phrases`)
    lines.forEach((line, i) => {
      if (line.map(({ ar }) => ar).join(' ') !== items[i]?.ar) flaw(`${where}.lines.${i}`, 'ses mots ne font pas la phrase')
    })
    const typed = [...lines.flat().map(({ ar }) => bare(ar)), ...missions.map(({ type }) => type)].join('')
    for (const char of new Set(typed)) if (!RANGEES.flat().includes(toucheDe(char)) && toucheDe(char) === char) flaw(where, `« ${char} » ne se trouve sur aucune touche`)
  }
  if (story.tale) await checkTale(server, story, { flaw, brinsOf, lecturesOf })
  if (story.hunt) await checkHunt(server, story, { flaw, brinsOf, lecturesOf })
  if (story.surah) await checkMushaf(server, n, story, { flaw, brinsOf, lecturesOf })
  if (story.reread) await checkSurahs(server, n, story, { flaw, brinsOf, lecturesOf })
  for (const { ask, gap, choices, answer, then } of practicesOf(story).flatMap(({ rounds }) => rounds ?? [])) {
    if (!gap) continue
    const filled = choices.map(({ show }) => bare(gap[0] + show + gap[1]))
    if (filled[answer] !== bare(then.ar)) flaw(ask, `la bonne case écrit ${filled[answer]}, et le mot est ${bare(then.ar)}`)
    if (new Set(filled).size !== filled.length) flaw(ask, 'deux cases écrivent le même mot')
  }
  const { copy, trace } = story.writing
  if (copy && trace.map(({ ar }) => ar).join(' ') !== copy.ar) flaw('writing.copy', "les mots de l'ardoise ne font pas la phrase")
  if (copy) for (const { ar, bare } of trace) if (ar.replace(/\p{M}/gu, '') !== bare) flaw('writing.trace', `${bare} n'est pas ${ar} sans ses signes`)
  const words = new Set(wordsOf(story).map(({ image }) => image))
  for (const { ask, choices, answer } of [...story.challenge, ...practicesOf(story).flatMap(({ rounds }) => rounds ?? [])]) {
    if (!choices[answer]) flaw(ask, `la bonne réponse (${answer}) n'est pas une case`)
    for (const { image } of choices) if (image && !words.has(image)) flaw(ask, `l'image « ${image} » n'a pas de mot`)
  }
  const sounds = soundsOf(n, story)
  const missing = sounds.filter((track) => !hasFile(track))
  console.log(`Porte ${n}, ${title} : ${sounds.length} sons à toucher, ${missing.length} à enregistrer`)
  for (const { src, tr, text } of missing) process.env.CI ? flaw(src, `pas d'enregistrement pour « ${tr} »`) : console.log(`  ${src.replace('./audio/', '')} · ${tr} · ${text}`)
}

/** Les textes de la dernière leçon, d'où viennent les histoires : l'arabe seul, d'un bout à l'autre. */
const SOURCE = ['lire-l-arabe', 10]

const flat = (text) => text.normalize('NFC').replace(/\s+/g, ' ')
/** Une phrase telle que le texte l'écrit, avec ses signes. */
const written = ({ words, mark }) => flat(words.map(({ text, mark = '' }) => text + mark).join(' ') + mark)
async function sourceOf(server) {
  const { loadChapter } = await server.ssrLoadModule('/src/data/courses.ts')
  return [...textsOf(await loadChapter(...SOURCE))].map(([, text]) => flat(text))
}

/** Une feuille : les mots donnés avant de lire, ses dessins, ses phrases mot à mot, ses souffles, et ses mots fermés. `keys` : les clés qu'on a déjà en poche. */
function checkSheet({ called, moment, lines, locks, words }, keys, { flaw, brinsOf, lecturesOf }) {
  if (words.length > 6) flaw(called, `${words.length} mots donnés avant de lire (six au plus)`)
  moment.forEach((name, scene) => {
    if (!lines.some((line) => line.scene === scene)) flaw(called, `le dessin ${name} n'a pas de phrase`)
  })
  lines.forEach((line, j) => {
    if (!moment[line.scene]) flaw(called, `la phrase ${j + 1} n'a pas de dessin`)
    if (line.words.map((word) => word.text).join(' ') !== line.ar) flaw(called, `les mots de la phrase ${j + 1} ne la font pas`)
    if (lecturesOf(line).join(' ') !== line.tr || lecturesOf(line).some((said) => !said)) flaw(called, `la phrase ${j + 1} n'a pas une lecture par mot`)
    if (line.groups && (line.groups.some((size) => size < 1) || line.groups.reduce((sum, size) => sum + size, 0) !== line.words.length)) flaw(called, `les souffles de la phrase ${j + 1} ne couvrent pas ses mots`)
    for (const word of line.words) {
      try {
        brinsOf(word)
      } catch (error) {
        flaw(called, error.message)
      }
    }
  })
  for (const { line, word, clues, choices, answer } of locks.items) {
    if (!lines[line]?.words[word]) flaw(called, `le mot fermé ${line}, ${word} n'existe pas`)
    if (!choices[answer]) flaw(called, `la bonne réponse (${answer}) n'est pas une case`)
    for (const cle of keys) if (!clues[cle]?.hear.length || !clues[cle].text.trim()) flaw(called, `la clé « ${cle} » ne dit rien du mot ${lines[line]?.words[word]?.text}`)
  }
}

/** Une histoire en feuilles : ses phrases, leurs mots, leurs dessins, les mots fermés et leurs clés, puis les moments à remettre dans l'ordre. */
async function checkTale(server, { letters, photos: { items }, tale: { shuffle } }, tools) {
  const { flaw } = tools
  const { KEYS } = await server.ssrLoadModule('/src/data/portes.ts')
  const source = (await sourceOf(server)).join('\n')
  const sheets = letters.filter((page) => 'moment' in page)
  sheets.forEach((sheet, i) => {
    if (!source.includes(sheet.lines.map(written).join(' '))) flaw(sheet.called, "son texte n'est pas celui de l'ancienne leçon, signe pour signe")
    if (sheet.key !== KEYS[i]) flaw(sheet.called, `la clé reçue est « ${sheet.key} », et non « ${KEYS[i]} »`)
    checkSheet(sheet, KEYS.slice(0, i + 1), tools)
  })
  if (items.length !== sheets.length) flaw('photos', `${items.length} moments pour ${sheets.length} feuilles`)
  items.forEach(({ ar, image }, i) => {
    const { moment, lines } = sheets[i] ?? { moment: [], lines: [] }
    if (lines.find((line) => line.scene === moment.indexOf(image) && line.ar === ar) === undefined) flaw(`photos.${i}`, `${ar} n'est pas la phrase de ce dessin, sur sa feuille`)
  })
  if (shuffle.order.toSorted((a, b) => a - b).join() !== [...items.keys()].join()) flaw('tale.shuffle', 'chaque moment doit y être une fois')
  if (shuffle.order.some((item, i) => item === i)) flaw('tale.shuffle', 'un moment est déjà à sa place')
}

/** Des feuilles cachées dans un dictionnaire : leurs phrases, dans l'ordre des anciens textes ; les bandes découpées, retrouvées sur la dernière page ; le mot où attend la feuille suivante ; et les lettres françaises, absentes une fois parties. */
async function checkHunt(server, story, tools) {
  const { before: { pair }, letters, street, photos: { items }, hunt: { words, fading, page } } = story
  const { flaw } = tools
  const { KEYS } = await server.ssrLoadModule('/src/data/portes.ts')
  const source = await sourceOf(server)
  const sheets = letters.filter((sheet) => 'moment' in sheet)
  const read = new Set(sheets.flatMap(({ lines }) => lines.map(({ ar }) => ar)))
  const glued = items.slice(0, page.glued)
  const strips = []
  if (pair.groups?.reduce((sum, size) => sum + size, 0) !== pair.phrase.ar.split(' ').length) flaw('before.pair', 'ses souffles ne couvrent pas ses mots')
  sheets.forEach((sheet, i) => {
    const { called, lines, cut, hunt } = sheet
    checkSheet(sheet, KEYS, tools)
    const text = source.find((paragraph) => paragraph.includes(written(lines[0]))) ?? ''
    let from = 0
    for (let j = 0; j <= lines.length; j++) {
      const at = j < lines.length ? text.indexOf(written(lines[j]), from) : text.length
      if (at < 0) {
        flaw(called, `la phrase ${j + 1} n'est pas dans l'ancien texte à cette place, signe pour signe`)
        continue
      }
      const skipped = text.slice(from, at).trim()
      if (j === cut) {
        strips.push(skipped)
        // Un « et » peut rester dans les ciseaux.
        const rest = glued.reduce((left, { ar }) => left.replace(flat(ar), ''), skipped).replace(/[\s.،]/g, '')
        if (!skipped || (rest && rest !== 'وَ')) flaw(called, `la bande découpée ne se retrouve pas en entier sur la dernière page : « ${skipped} »`)
      } else if (skipped) console.log(`  ${called}, phrase laissée de côté : « ${skipped} »`)
      if (j < lines.length) from = at + written(lines[j]).length
    }
    if (hunt?.choices[hunt.answer]?.say.ar !== words[i + 1]?.ar) flaw(called, `la chasse ne mène pas au mot suivant (${words[i + 1]?.ar})`)
  })
  if (words.length !== sheets.length + 1) flaw('hunt.words', `${words.length} cachettes pour ${sheets.length} feuilles et une page`)
  items.forEach(({ ar }, i) => {
    if (i < page.glued ? !strips.some((strip) => strip.includes(flat(ar))) : !read.has(ar)) flaw(`photos.${i}`, `${ar} ne vient ${i < page.glued ? "d'aucune bande découpée" : "d'aucune feuille"}`)
  })
  for (const { ar } of street?.shops ?? []) if (!read.has(ar)) flaw('street', `${ar} n'a pas encore été lue`)
  for (const [where, text] of textsOf(story)) {
    const sheet = where.match(/^letters\.(\d+)\./)
    if (/^(cover|before)\./.test(where) || (sheet && Number(sheet[1]) + 1 < fading.touch)) continue
    if (/\*[^*]+\*/.test(text)) flaw(where, "une transcription, alors que les lettres françaises n'y sont plus")
  }
}

/** Ce qu'on ne trouve que dans l'écriture du muṣḥaf, et ses signes d'arrêt. */
const MUSHAF_ONLY = /[\u0670\u0671\u06D6-\u06ED]/
const STOP = /[\u06D6-\u06DB]$/
/** Combien de mots de la première page sont à l'encre noire, écrit en toutes lettres au début de la récompense. */
const COUNTS = { 13: 'Treize', 22: 'Vingt-deux', 28: 'Vingt-huit', 29: 'Vingt-neuf' }

const versesBook = () => JSON.parse(readFileSync(join(ROOT, 'src/data/portes/versets.json'), 'utf8'))
/** Tout ce qui porte `mushaf` et `recited` est un verset : celui de ses sources, signe pour signe, avec son sens, sa référence et sa récitation. */
function checkVerses(story, flaw) {
  const texts = versesBook()
  const verses = []
  const collect = (value, place) => {
    if (!value || typeof value !== 'object') return
    if (typeof value.mushaf === 'string' && typeof value.recited === 'string') verses.push([place, value])
    for (const [key, item] of Object.entries(value)) collect(item, place ? `${place}.${key}` : key)
  }
  collect(story, '')
  for (const [where, { ar, mushaf, tr, fr, source, recited }] of verses) {
    const [chapter, verse] = recited.split('-').map(Number)
    const text = texts[`${chapter}:${verse}`]
    if (!text) flaw(where, `${recited} n'est pas dans versets.json`)
    else if (ar !== text.courant.normalize('NFC') || ![text.mushaf, text.fahd].includes(mushaf)) flaw(where, `${recited} n'est pas écrit comme ses sources`)
    if (!source.includes(`(${chapter}), verset ${verse}`)) flaw(where, `${source} ne va pas avec ${recited}`)
    if (!tr.trim() || !fr.trim()) flaw(where, `${recited} n'a pas de lecture, ou pas de sens`)
    if (!existsSync(join(ROOT, 'public/audio/coran', `${recited}.mp3`)) && !RECITATIONS[recited]) flaw(where, `${recited} n'est pas récité`)
  }
  return verses
}

/** Un verset ne s'exerce pas, ne se dicte pas, ne s'écrit pas sur l'ardoise, et la voix des cours n'en dit aucun mot. */
async function checkApart(server, n, story, flaw) {
  const { soundsOf, practicesOf } = await server.ssrLoadModule('/src/data/portes.ts')
  const whole = new Set(Object.values(versesBook()).flatMap(({ mushaf, courant, fahd }) => [mushaf, courant, courant.normalize('NFC'), fahd]))
  const asked = { quiz: practicesOf(story), challenge: story.challenge, writing: { ...story.writing, tip: '', text: [] }, spelling: story.spelling?.parts }
  for (const [where, text] of textsOf(asked)) {
    if (/\.alone$/.test(where) || (/\.show$/.test(where) && bare(text).length < 2)) continue
    if (MUSHAF_ONLY.test(text) || whole.has(text)) flaw(where, `« ${text} » vient d'un verset`)
  }
  for (const { src, text } of soundsOf(n, story)) if (!src.includes('/coran/') && (MUSHAF_ONLY.test(text) || whole.has(text))) flaw(src, `« ${text} » vient d'un verset : il ne se dit que par la récitation`)
  for (const [where, text] of textsOf(story)) if (/\*[^*]+\*/.test(text)) flaw(where, "une transcription, alors que les lettres françaises ne viennent qu'au toucher")
}

/** Le muṣḥaf ouvert : ses versets et leurs mots, les deux écritures d'un même mot, les signes d'arrêt, la sourate, puis la vieille page, entière et inchangée. */
async function checkMushaf(server, n, story, tools) {
  const { surah, school, photos: { items }, letters } = story
  const { flaw } = tools
  const { MUSHAF } = await server.ssrLoadModule('/src/data/portes.ts')
  const { motsDe, seLit } = await server.ssrLoadModule('/src/lib/mushaf.ts')
  const verses = checkVerses(story, flaw)

  if (surah.verses.map(({ recited }) => recited).join() !== [1, 2, 3, 4, 5, 6, 7].map((verse) => `001-00${verse}`).join()) flaw('surah', "les sept versets d'al-Fâtiḥa, dans l'ordre")
  for (const { recited, mushaf, gloss } of surah.verses) if (motsDe(mushaf).length !== gloss.length) flaw('surah', `${recited} : ${gloss.length} sens pour ${motsDe(mushaf).length} mots`)

  const pages = letters.filter((page) => 'mushaf' in page)
  if (pages.map(({ mushaf }) => mushaf).join() !== MUSHAF.join()) flaw('letters', `les pages du muṣḥaf : ${pages.map(({ mushaf }) => mushaf).join(', ')}`)
  const first = surah.verses.flatMap(({ mushaf }) => motsDe(mushaf))
  pages.forEach(({ title, twins, stops, reward }, i) => {
    const read = first.filter((word) => seLit(word, new Set(MUSHAF.slice(0, i + 1)))).length
    if (!reward.text.toLowerCase().includes((COUNTS[read] ?? '?').toLowerCase())) flaw(title, `la récompense ne dit pas ${read} mots`)
    for (const { word, verse, at } of twins?.rows ?? []) {
      const [ours, theirs] = [motsDe(verse.ar)[at], motsDe(verse.mushaf)[at]]
      if (!theirs) flaw(title, `${verse.recited} n'a pas de mot ${at}`)
      else if (word && bare(word.ar) !== bare(ours)) flaw(title, `${word.ar} n'est pas ${ours}`)
      if (word && MUSHAF_ONLY.test(word.ar)) flaw(title, `${word.ar} n'est pas dans l'écriture de tous les jours`)
    }
    const signs = new Set(stops?.rows.flatMap(({ sign }) => [...sign].filter((char) => STOP.test(char))))
    for (const { verse, at } of stops?.examples ?? []) {
      const words = motsDe(verse.mushaf)
      const stopped = words.flatMap((word, k) => (STOP.test(word) ? [k] : []))
      if (stopped.join() !== at.join()) flaw(title, `${verse.recited} porte ses signes d'arrêt sur ${stopped.join(', ')}, et non sur ${at.join(', ')}`)
      for (const k of stopped) if (!signs.has(words[k].at(-1))) flaw(title, `${verse.recited} : un signe d'arrêt qu'aucune ligne n'explique`)
    }
  })

  await checkApart(server, n, story, flaw)

  // La vieille page.
  checkSheet({ ...school, words: school.words.items, locks: { items: [] } }, [], tools)
  if (!(await sourceOf(server)).includes(school.lines.map(written).join(' '))) flaw('school', "son texte n'est pas celui de l'ancienne leçon, signe pour signe, d'un bout à l'autre")
  if (school.heading !== bare(school.heading)) flaw('school.heading', 'le titre est imprimé sans voyelles')
  items.forEach(({ ar, image }, i) => {
    const line = school.lines.find((line) => line.ar === ar)
    if (!line || school.moment[line.scene] !== image) flaw(`photos.${i}`, `${ar} n'est pas la phrase de ce dessin`)
  })
  for (const { line, word, verse, at } of school.cousins.rows) {
    if (!school.lines[line]?.words[word]) flaw('school.cousins', `la phrase ${line} n'a pas de mot ${word}`)
    if (!motsDe(verse.mushaf)[at]) flaw('school.cousins', `${verse.recited} n'a pas de mot ${at}`)
  }
  console.log(`  ${verses.length} versets montrés, ${new Set(verses.map(([, { recited }]) => recited)).size} récitations ; vieille page : ${school.lines.length} phrases, aucune laissée de côté`)
}

/** Les petites sourates : leur numéro et leur nombre de versets, et les nombres que le texte écrit en toutes lettres. */
const SURAHS = { 103: 3, 108: 3, 112: 4, 113: 5, 114: 6 }
const NUMBERS = { 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six', 10: 'dix', 14: 'quatorze', 15: 'quinze', 20: 'vingt', 21: 'vingt et un', 23: 'vingt-trois' }

/** Une sourate entière chaque soir, sa basmala au-dessus et sans numéro ; les derniers textes gardés, mot pour mot ; la page jamais vue ; ce qu'on relit, et les portes où l'on renvoie. */
async function checkSurahs(server, n, story, tools) {
  const { letters, kept, photos: { items }, unseen, spelling, reread, skills } = story
  const { flaw } = tools
  const { allDoors, loadDoorStory } = await server.ssrLoadModule('/src/data/portes.ts')
  const { motsDe } = await server.ssrLoadModule('/src/lib/mushaf.ts')
  const verses = checkVerses(story, flaw)
  await checkApart(server, n, story, flaw)
  const nameOf = (surah, verse) => `${surah}-${String(verse).padStart(3, '0')}`

  // Tous les versets, dans l'ordre, et chacun ses mots. Un signe jamais vu a sa phrase, là où il se présente.
  const pages = letters.filter((page) => 'surah' in page)
  if (pages.map(({ surah }) => surah).join() !== Object.keys(SURAHS).join()) flaw('letters', `les sourates : ${pages.map(({ surah }) => surah).join(', ')}`)
  const signs = new Set([...textsOf(await loadDoorStory(15))].flatMap(([where, text]) => (/(^|\.)mushaf$/.test(where) ? [...text].filter((char) => MUSHAF_ONLY.test(char)) : [])))
  let read = 0
  for (const { surah, title, basmala, verses: own, whole, reward, cousins } of pages) {
    const count = SURAHS[surah] ?? 0
    if (own.map(({ recited }) => recited).join() !== Array.from({ length: count }, (_, i) => nameOf(surah, i + 1)).join()) flaw(title, `ses ${count} versets, dans l'ordre`)
    if (basmala.recited !== '001-001') flaw(title, 'la basmala au-dessus du verset 1 est celle que le récitateur dit en 1:1')
    if (own[0].ar.startsWith('بِسْمِ')) flaw(title, 'la basmala est encore collée au verset 1')
    const words = own.map(({ mushaf }) => motsDe(mushaf).length)
    own.forEach(({ recited, gloss, mushaf, signs: notes = [] }, i) => {
      if (words[i] !== gloss.length) flaw(title, `${recited} : ${gloss.length} sens pour ${words[i]} mots`)
      for (const { sign } of notes) for (const char of sign) signs.add(char)
      if (/ن(?!\p{M})/u.test(mushaf) && !signs.has('ن')) flaw(title, `${recited} : aucune phrase ne parle du ن sans signe`)
      for (const char of mushaf) if (MUSHAF_ONLY.test(char) && !signs.has(char)) flaw(title, `${recited} : aucune phrase n'explique ${char} (U+${char.codePointAt(0).toString(16).toUpperCase()})`)
    })
    read += count
    const sum = words.reduce((all, size) => all + size, 0)
    const said = `${NUMBERS[count]} versets, ${NUMBERS[sum]} mots`
    if (!whole.text.toLowerCase().includes(said)) flaw(title, `le texte ne dit pas « ${said} »`)
    if (!reward.text.toLowerCase().startsWith(`${NUMBERS[read]} versets lus`)) flaw(title, `la récompense ne dit pas ${read} versets`)
    for (const { verse, at } of cousins.rows) {
      if (!own.some(({ recited }) => recited === verse.recited)) flaw(title, `${verse.recited} n'est pas de cette sourate`)
      if (!motsDe(verse.mushaf)[at]) flaw(title, `${verse.recited} n'a pas de mot ${at}`)
    }
  }

  // Les deux feuilles gardées. Dans l'ancienne leçon, un signe sépare les deux moitiés d'un vers : ici, c'est un arc.
  const source = (await sourceOf(server)).map((text) => text.replaceAll(' ۝ ', ' '))
  for (const { called, poem, words, lines, heading, moment, cousins, echoes } of kept.pages) {
    checkSheet({ called, moment, lines, words: words.items, locks: { items: [] } }, [], tools)
    if (heading && heading !== bare(heading)) flaw(called, 'le titre est imprimé sans voyelles')
    let at = -1
    const same = poem ? lines.every((line) => (at = source.indexOf(written(line), at + 1)) >= 0) : source.includes(lines.map(written).join(' '))
    if (!same) flaw(called, "son texte n'est pas celui de l'ancienne leçon, signe pour signe, d'un bout à l'autre")
    for (const { line, word, verse, at: place } of cousins?.rows ?? []) {
      if (!lines[line]?.words[word]) flaw(called, `la phrase ${line} n'a pas de mot ${word}`)
      if (!motsDe(verse.mushaf)[place]) flaw(called, `${verse.recited} n'a pas de mot ${place}`)
    }
    for (const { say, shown, line, word } of echoes?.rows ?? []) {
      if (!lines[line]?.words[word]) flaw(called, `le vers ${line} n'a pas de mot ${word}`)
      if (!say.ar.split(' ').includes(shown)) flaw(called, `${shown} n'est pas dans ${say.ar}`)
    }
  }

  // L'épreuve : une page d'une quarantaine de mots, cinq phrases ordinaires, les six sourates, et des portes qui existent.
  const size = items.reduce((sum, { ar }) => sum + ar.split(' ').length, 0)
  if (size < 36 || size > 46) flaw('photos', `${size} mots sur la page jamais vue (une quarantaine attendue)`)
  if (spelling.sheet.items.length !== 5) flaw('spelling', `${spelling.sheet.items.length} phrases dictées (cinq attendues)`)
  if (reread.first.verses.map(({ recited }) => recited).join() !== [1, 2, 3, 4, 5, 6, 7].map((verse) => nameOf('001', verse)).join()) flaw('reread', "les sept versets d'al-Fâtiḥa, dans l'ordre")
  const doors = [...unseen.help.rows, ...skills.rows, spelling, reread.first].map(({ door }) => door)
  for (const door of doors) if (!(door < n) || !allDoors.some((other) => other.n === door)) flaw('renvois', `la porte ${door} n'existe pas, ou vient après`)
  console.log(`  ${pages.length} sourates, ${read} versets ; ${verses.length} versets montrés, ${new Set(verses.map(([, { recited }]) => recited)).size} récitations ; feuilles gardées : ${kept.pages.map(({ lines, poem }) => `${lines.length} ${poem ? 'vers' : 'phrases'}`).join(', ')} ; page jamais vue : ${size} mots`)
}

process.removeAllListeners('warning')
globalThis.addEventListener ??= () => {}
const server = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, ws: false, watch: null }, appType: 'custom', optimizeDeps: { noDiscovery: true } })
const folder = mkdtempSync(join(tmpdir(), 'livres-'))
const problems = []
try {
  const { storyBooks, doorBook } = await server.ssrLoadModule('virtual:courses')
  if (doorBook.length) await checkDrawings(server)
  for (const door of doorBook) await checkDoor(server, door)
  const { loadStory, readSay } = await server.ssrLoadModule('/src/data/livres.ts')
  const { loadChapter } = await server.ssrLoadModule('/src/data/courses.ts')
  const { hasFile } = await server.ssrLoadModule('/src/data/audioManifest.ts')
  for (const book of storyBooks) {
    const cuts = {}
    for (const { n } of book.chapters) {
      const [chapter, story] = await Promise.all([loadChapter(book.slug, n), loadStory(book.slug, n)])
      const flaw = (where, text) => problems.push(`${book.slug}, chapitre ${n}, ${where} : ${text}`)
      const used = new Set()
      let count = 0
      for (const [where, say] of saysOf(story)) {
        let part
        try {
          part = readSay(chapter, story, say)
        } catch (error) {
          flaw(where, error.message)
          continue
        }
        count++
        if (Array.isArray(say)) used.add(say[0])
        if (!hasFile(part.track)) flaw(where, `pas d'enregistrement pour « ${part.tr} » (${part.path})`)
        else if (part.count > 1 && !cuts[part.path]) {
          const hash = hashOf(readFileSync(fileOf(part.path)))
          const known = book.cuts[part.path]
          if (known?.hash !== hash && !canDecode) flaw(where, `${part.path} a changé : relancer npm run livres sur un Mac`)
          else cuts[part.path] = known?.hash === hash ? known : { hash, silences: between(await silencesOf(part.path, folder), part.count - 1) }
          const { silences = [] } = cuts[part.path] ?? {}
          const entier = part.first === 0 && part.last === part.count - 1 // une phrase jouée en entier n'est coupée nulle part
          if (!entier && cuts[part.path] && silences.length !== part.count - 1) flaw(where, `${silences.length} silence(s) mesuré(s) dans ${part.path}, ${part.count - 1} attendu(s)`)
        }
      }
      const lexique = new Set(story.words.flatMap(({ items }) => items.map(({ image }) => image)))
      for (const { ask, choices, answer } of [...story.challenge, ...story.scenes.flatMap(({ practice }) => practice.rounds ?? [])]) {
        if (!choices[answer]) flaw(ask, `la bonne réponse (${answer}) n'est pas une case`)
        for (const { image, say } of choices) if (image && !lexique.has(image)) flaw(ask, `l'image « ${image} » n'a pas de mot au lexique${say ? '' : ' ni de son'}`)
      }
      const unused = chapter.examples.flatMap((example, i) => (used.has(i) ? [] : [example.tr]))
      console.log(`${book.title}, chapitre ${n} : ${count} sons à toucher, ${used.size} exemples sur ${chapter.examples.length} dans l'histoire${unused.length ? ` ; sans place : ${unused.join(' ; ')}` : ''}`)
    }
    const file = join(ROOT, 'src/data/livres', book.slug, 'coupes.json')
    const lines = Object.entries(cuts).sort(([a], [b]) => (a < b ? -1 : 1))
    const text = `{\n${lines.map(([path, cut]) => `  ${JSON.stringify(path)}: ${JSON.stringify(cut)}`).join(',\n')}\n}\n`
    if (!existsSync(file) || readFileSync(file, 'utf8') !== text) {
      writeFileSync(file, text)
      console.log(`${lines.length} enregistrements découpés dans ${file.slice(ROOT.length + 1)}`)
    }
  }
} finally {
  rmSync(folder, { recursive: true, force: true })
  await server.close()
}
if (problems.length) {
  console.error(`\n${problems.length} problème(s) :\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
