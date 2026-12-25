/**
 * Génère src/data/adventures/lire-l-arabe.json : les « portes » jouables de « Lire l'arabe ».
 *
 *   npm run adventures          (ou SUBULUNA_DIR=/autre/chemin npm run adventures)
 *
 * Lecture seule dans le dépôt source : seulement data/chapter_XX.json (fiche leçon tirée du PDF validé)
 * et, s'il existe, le minutage de la voix (out/.cache/chapter_XX/voix/manifest.json).
 * Jamais transcriptions/, logs/, session/, inventaire.json ni progress.json.
 *
 * Une porte dont la narration est enregistrée (public/audio/chapitres/) suit les instants mesurés dans ce MP3,
 * gardés dans src/data/adventures/narrations.json : une ligne par réplique, avec son texte, son début et sa fin.
 *
 * Un chapitre n'est gardé que si sa série a une validation éditoriale et si son mot-repère
 * est « ok » et conforme au PDF. Aucun média n'est copié ici : voir src/assets/media/README.md.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = process.env.SUBULUNA_DIR ?? '/Volumes/Works/Subuluna'
const OUT = join(ROOT, 'src/data/adventures/lire-l-arabe.json')
const NARRATIONS = JSON.parse(readFileSync(join(ROOT, 'src/data/adventures/narrations.json'), 'utf8'))

const readJson = (...path) => JSON.parse(readFileSync(join(SOURCE, ...path), 'utf8'))
const round = (value) => Math.round(value * 100) / 100

/** Durée estimée d'une phrase quand la voix n'a pas été minutée. */
const estimate = (dit) => dit.duree ?? (dit.lang === 'fr' ? Math.max(1.2, dit.texte.length / 15) : 0.9)

function cuesOf(lecon, timing) {
  const cues = []
  let clock = 0
  for (const segment of lecon.segments) {
    const timed = timing?.segments.find((item) => item.id === segment.id)
    segment.dits.forEach((dit, i) => {
      const measured = timed?.dits[i]
      const start = measured ? measured.debut : clock
      const end = measured ? measured.fin + (dit.pause ?? 0) : clock + estimate(dit) + (dit.pause ?? 0)
      clock = end
      cues.push({
        segment: segment.id,
        plan: segment.plan ?? 'groupe',
        start: round(start),
        end: round(end),
        ...(dit.lang === 'ar' ? { ar: dit.texte, tr: dit.translit ?? '' } : { fr: dit.texte }),
      })
    })
  }
  return cues
}

/** Cale les répliques d'une porte sur sa narration, qui doit encore dire les mêmes textes que la fiche leçon. */
function followVoice(cues, n) {
  const said = NARRATIONS[n]
  if (!said) return cues
  if (said.length !== cues.length || cues.some(({ fr, ar }, i) => (fr ?? ar) !== said[i][0]))
    throw new Error(`Chapitre ${n} : la fiche leçon ne dit plus la même chose que la narration enregistrée. Refaire la narration, ou retirer cette porte de narrations.json.`)
  return cues.map((cue, i) => ({ ...cue, start: said[i][1], end: said[i][2] }))
}

/** Traductions de travail de la source (« exercice de lecture », « non traduit »…) : on ne les affiche pas. */
const REAL_MEANING = (fr) => (fr && !/^(exercice|non traduit|mot de la leçon|sans sens|exemple|préposition|voyelles)/i.test(fr) ? fr : undefined)
/** Lettres écrites, sans voyelles ni signes ; la hamza vaut pour tous ses supports. */
const lettersOf = (ar) => [...ar.normalize('NFC').replace(/[\u064B-\u0652\u0670\u0640]/g, '')].map((c) => (/[أإآؤئ]/.test(c) ? 'ء' : c))
/** Lettres qui ne s'attachent pas à la suivante. */
const CUTS = new Set([...'ادذرزوءأإآؤةى'])
const MAX_WORDS = 6

/** Mots isolés, « ok » et conformes au PDF, de tous les chapitres déjà lus. */
const pool = []

/** Mots d'une lettre : d'abord ceux du chapitre, puis ceux des chapitres précédents, variés en position. */
function wordsFor(letter, n) {
  const candidates = pool
    .filter((word) => word.n <= n && lettersOf(word.ar).includes(letter))
    .sort((a, b) => b.n - a.n || Number(!a.fr) - Number(!b.fr))
  const seen = new Set()
  const unique = candidates.filter((word) => !seen.has(word.ar) && seen.add(word.ar))
  const starts = (word) => lettersOf(word.ar)[0] === letter
  const ends = (word) => lettersOf(word.ar).at(-1) === letter
  // Un mot par position (début, milieu, fin) avant de compléter.
  const first = [unique.find(starts), unique.find((word) => !starts(word) && !ends(word)), unique.find((word) => ends(word) && !starts(word))].filter(Boolean)
  return [...new Set([...first, ...unique])].slice(0, MAX_WORDS).map(({ ar, tr, fr }) => ({ ar, tr, ...(fr ? { fr } : {}) }))
}

/** Formes selon la place dans le mot, avec un mot validé pour chaque place quand il existe. */
function formsOf(entry, n) {
  const { formes } = entry
  const letter = entry.lettre
  const shapes =
    letter === 'ء'
      ? { isolee: 'ء', debut: 'أ', milieu: '\u200Dأ', fin: 'ء' } // chapitre 5 : l'alif est son support en début de mot
      : formes
  const words = pool.filter((word) => word.n <= n).sort((a, b) => b.n - a.n)
  const find = (place) => {
    const matches = words.filter((word) => {
      // Hamza : le mot d'exemple doit montrer le même support que la forme affichée.
      if (letter === 'ء' && !word.ar.includes(shapes[place].replace('\u200D', ''))) return false
      const letters = lettersOf(word.ar)
      return letters.some((c, i) => c === letter && (place === 'debut' ? i === 0 : place === 'fin' ? i > 0 && i === letters.length - 1 : i > 0 && i < letters.length - 1))
    })
    const joined = (word) => lettersOf(word.ar).some((c, i, all) => c === letter && i > 0 && !CUTS.has(all[i - 1]))
    const word = (place === 'debut' ? undefined : matches.find(joined)) ?? matches[0]
    return word ? { ar: word.ar, tr: word.tr } : undefined
  }
  return ['isolee', 'debut', 'milieu', 'fin'].map((place) => {
    const word = place === 'isolee' ? undefined : find(place)
    return { place, ar: shapes[place], ...(word ? { word } : {}) }
  })
}

const chapters = []
for (let n = 1; n <= 99; n++) {
  const file = join(SOURCE, 'data', `chapter_${String(n).padStart(2, '0')}.json`)
  if (!existsSync(file)) break
  const data = readJson('data', `chapter_${String(n).padStart(2, '0')}.json`)
  const { lecon, source } = data
  const word = lecon.mot_repere
  if (!source?.validation_editoriale || word?.statut !== 'ok' || word?.pdf !== 'conforme') {
    console.warn(`Chapitre ${n} écarté : validation ou mot-repère manquant.`)
    continue
  }
  const timingFile = join('out', '.cache', `chapter_${String(n).padStart(2, '0')}`, 'voix', 'manifest.json')
  const timing = existsSync(join(SOURCE, timingFile)) ? readJson(timingFile) : null
  const arabic = (segment) => segment.dits.filter((dit) => dit.lang === 'ar').map((dit) => ({ ar: dit.texte, tr: dit.translit ?? '' }))
  const intro = lecon.segments.find((segment) => segment.type === 'intro')
  const notions = lecon.segments.filter((segment) => segment.id.startsWith('notion-'))
  const { lettres, exemples } = data.extraction
  for (const word of exemples)
    if (word.statut === 'ok' && word.pdf === 'conforme' && /^[\u0621-\u0652\u0670]+$/.test(word.ar)) pool.push({ n, ar: word.ar, tr: word.translit, fr: REAL_MEANING(word.fr) })
  chapters.push({
    n,
    title: data.titre,
    letters: (intro ? arabic(intro) : []).map((letter) => {
      const entry = lettres.find((item) => item.lettre === letter.ar)
      if (!entry) throw new Error(`Chapitre ${n} : la lettre ${letter.ar} n'a pas de fiche dans la source.`)
      return { ...letter, sound: entry.translit, forms: formsOf(entry, n), words: wordsFor(letter.ar, n), validated: entry.syllabes.map((item) => ({ ar: item.ar, tr: item.translit })) }
    }),
    // Porte sans lettre nouvelle (la grande lecture) : l'atelier fait lire les mots du chapitre.
    reading: lettres.length ? [] : pool.filter((word) => word.n === n).map(({ ar, tr, fr }) => ({ ar, tr, ...(fr ? { fr } : {}) })),
    notions: notions.map((segment) => ({
      title: segment.titre,
      text: segment.dits.find((dit) => dit.lang === 'fr')?.texte ?? '',
      items: arabic(segment),
    })),
    word: { ar: word.ar, tr: word.translit, fr: word.fr },
    cues: followVoice(cuesOf(lecon, timing), n),
    timed: Boolean(NARRATIONS[n] ?? (timing && !timing.estime)),
  })
}

if (!chapters.length) {
  console.error('Aucun chapitre trouvé : vérifiez SUBULUNA_DIR.')
  process.exit(1)
}
mkdirSync(dirname(OUT), { recursive: true })
writeFileSync(OUT, `${JSON.stringify({ course: 'lire-l-arabe', chapters }, null, 1)}\n`)
console.log(`${chapters.length} portes écrites dans ${OUT}`)
