/**
 * Pistes audio du site et leur registre, `public/audio/manifest.json` : quelle voix lit chaque fichier,
 * sous quelle licence, et s'il a été écouté. Partagé par `voices`, `listen` et `audio`.
 */
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
export const AUDIO = join(ROOT, 'public/audio')
const BOOK = join(AUDIO, 'manifest.json')

export const STATUS = { todo: 'à écouter', ok: 'validé', redo: 'à refaire' }
/** Fichier déposé à la main dont on ne sait pas encore qui parle, ni sous quelle licence. */
const UNDECLARED = 'à déclarer'
/** Ordre dans lequel enregistrer les pistes. */
export const PRIORITIES = { 1: 'Porte 1', 2: 'Noms des lettres', 3: 'Voyelles longues', 4: 'Mots fréquents', 5: 'Le reste' }
/** Pistes témoins, cinq alifs longs : le lot complet attend qu'elles soient validées à l'écoute. */
export const CONTROL = ['ba', 'lam', 'nun', 'sin', 'shin'].map((dir) => `lettres/${dir}/aa.mp3`)
/** Mot entendu seulement dans le quiz d'une porte. */
const QUIZ = 'quiz'
/** Un mot est fréquent s'il revient dans au moins cinq textes des deux cours. */
const FREQUENT = 5

const pathOf = (track) => track.src.replace(/^\.\/audio\//, '')
/** Les sons des portes, dans la voix de l'autre cours : le même chemin, dans ce dossier. */
export const HOUSE = 'subuluna/'
/** Mots d'un texte, sans voyelles ni article : `الْبَيْتُ` et `بَيْتٌ` comptent ensemble. */
const roots = (text) =>
  new Set(
    text
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .split(/[^\u0621-\u064A]+/)
      .filter(Boolean)
      .map((word) => word.replace(/^[وف]?ال(?=..)/, '')),
  )

/** Tout ce qui se touche ou s'entend dans une histoire, avec l'endroit où c'est écrit. */
export function* saysOf(value, place = '') {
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

/**
 * Tout ce que le site peut faire entendre, un élément par fichier : `tracks` (pistes de l'app),
 * `kind` (lettre, syllabe, mot, phrase, chapitre), `where`, `door`, `priority`, `text`, `say`, `tr`, et
 * `browser`, ce que le site envoie à la voix de secours du Mac.
 */
export async function loadPlan() {
  const server = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, ws: false, watch: null }, appType: 'custom', optimizeDeps: { noDiscovery: true } })
  try {
    const manifest = await server.ssrLoadModule('/src/data/audioManifest.ts')
    const { allAdventures, ADVENTURE_COURSE } = await server.ssrLoadModule('/src/data/adventures.ts')
    const { courses, loadChapter } = await server.ssrLoadModule('/src/data/courses.ts')
    const { storyOf, loadStory, readSay } = await server.ssrLoadModule('/src/data/livres.ts')
    const { doorOf, loadDoorStory, glyphsOf, nameTrack } = await server.ssrLoadModule('/src/data/portes.ts')
    const { doorBook } = await server.ssrLoadModule('virtual:courses')
    const { syllablesOf } = await server.ssrLoadModule('/src/data/letters.ts')
    const { forBrowser } = await server.ssrLoadModule('/src/audio/soundEngine.ts')
    const plan = new Map()
    const add = (track, place, door) => {
      const path = pathOf(track)
      // Un son de porte dit par l'autre voix : l'enregistrement d'origine reste sur le site, à côté.
      if (path.startsWith(HOUSE) && place !== QUIZ) add(manifest.originalOf(track), place, door)
      // Un récitateur n'est la voix d'aucun cours : ses versets se rangent à part.
      const where = path.startsWith('coran/') ? 'Coran' : place === QUIZ ? `Porte ${door}` : place
      const known = plan.get(path)
      if (known) {
        if (!known.tracks.some((item) => item.id === track.id && item.text === track.text)) known.tracks.push(track)
        return
      }
      const kind = /^(subuluna\/)?(phrases|coran)\//.test(path) || (/^(subuluna\/)?porte-/.test(path) && /\s/.test(track.text)) ? 'phrase' : track.kind
      plan.set(path, { path, kind, where, door, text: track.text, say: track.say ?? track.text, tr: track.tr ?? '', long: track.isLongVowel === true, browser: { text: forBrowser(track, 'Majed'), rate: track.rate ?? 1 }, tracks: [track] })
    }
    // La porte où un son apparaît d'abord, puis le reste du manifeste, puis les chapitres sans porte.
    for (const door of allAdventures) {
      const where = `Porte ${door.n}`
      for (const letter of door.letters) {
        add(manifest.letterTrack(letter), where, door.n)
        for (const syllable of syllablesOf(letter)) add(manifest.syllableTrack(letter, syllable), where, door.n)
        for (const word of [...letter.words, ...letter.forms.flatMap((form) => form.word ?? [])]) add(manifest.wordTrack(word), where, door.n)
      }
      add(manifest.wordTrack(door.word), where, door.n)
      add(manifest.chapterTrack(ADVENTURE_COURSE, door.n), where, door.n)
    }
    // Une porte écrite comme un livre ajoute ses propres mots et phrases, dans `porte-3/`. Depuis la onzième, elle n'existe que comme livre.
    for (const { n } of doorBook) for (const [, item] of glyphsOf(await loadDoorStory(n))) add(manifest.pageTrack(n, item), `Porte ${n}`, n)
    // Une case du quiz d'une porte dit parfois un mot qu'aucune page ne montre : il n'a de fichier que dans l'autre voix.
    for (const { n } of allAdventures) {
      const chapter = await loadChapter(ADVENTURE_COURSE, n)
      for (const question of chapter.quiz)
        for (const choice of question.choices.keys()) {
          const track = manifest.answerTrack(chapter, question, choice, true)
          if (track && pathOf(track).startsWith(HOUSE) && !plan.has(pathOf(track))) add(track, QUIZ, n)
        }
    }
    for (const track of manifest.audioTracks()) add(track, 'Lire l’arabe')
    // Le nom d'un signe que le cours ne dit nulle part, comme le lâm qui se tait : seule la page de ce signe le fait entendre.
    for (const { n } of doorBook) for (const page of (await loadDoorStory(n)).letters) if ('sign' in page && !plan.has(pathOf(nameTrack(page.sign)))) add(nameTrack(page.sign), `Porte ${n}`, n)
    const chapters = []
    for (const course of courses) for (const { n } of course.chapters) if (!doorOf(course.slug, n)) chapters.push([`Chapitre ${n}`, await loadChapter(course.slug, n)])
    for (const [where, chapter] of chapters) for (const item of manifest.listenItems(chapter)) add(manifest.textTrack(item), where)
    // Une case de quiz dit parfois un mot que l'atelier d'écoute n'a pas.
    for (const [where, chapter] of chapters)
      for (const question of chapter.quiz)
        for (const choice of question.choices.keys()) {
          const track = manifest.answerTrack(chapter, question, choice, false)
          if (track && !plan.has(pathOf(track))) add(track, where)
        }
    // Le verset d'un chapitre écrit comme un livre : le seul de ses textes qui ne vient pas du cours.
    for (const { slug, chapters: list } of courses)
      for (const { n } of list) {
        const verse = storyOf(slug, n) && (await loadStory(slug, n)).verse
        if (verse) add(manifest.textTrack(verse), `Chapitre ${n}`)
      }

    // Un livre emprunte aussi des mots à d'autres chapitres, qui ne sont pas toujours ouverts en ligne.
    for (const { slug, chapters: list } of courses)
      for (const { n } of list) {
        if (!storyOf(slug, n)) continue
        const [chapter, story] = await Promise.all([loadChapter(slug, n), loadStory(slug, n)])
        for (const [, say] of saysOf(story)) {
          const { track } = readSay(chapter, story, say)
          if (!plan.has(pathOf(track))) add(track, `Chapitre ${n}`)
        }
      }

    const count = new Map()
    for (const text of new Set([...plan.values()].flatMap((item) => (item.kind === 'mot' || item.kind === 'phrase' ? item.tracks.map((track) => track.text) : [])))) for (const root of roots(text)) count.set(root, (count.get(root) ?? 0) + 1)
    const often = (item) => item.kind === 'mot' && [...roots(item.text)].some((root) => count.get(root) >= FREQUENT)
    for (const item of plan.values()) item.priority = item.door === 1 ? 1 : item.kind === 'lettre' ? 2 : item.long ? 3 : often(item) ? 4 : 5
    return plan
  } finally {
    await server.close()
  }
}

/** Ce qui, dans un texte envoyé à une voix, la ferait trébucher sans se voir à l'écran. */
export const unicodeFlaws = (text) =>
  [
    [text !== text.normalize('NFC'), 'signes non composés (NFC attendu)'],
    [/[\p{Cf}\p{Cc}]/u.test(text), 'signe invisible'],
    [/[\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text), 'ligature toute faite'],
    [/\u0640/.test(text), 'trait d’allongement'],
    [/اا/.test(text), 'alif répété'],
  ].flatMap(([wrong, label]) => (wrong ? [label] : []))

export const hashOf = (data) => createHash('sha256').update(data).digest('hex').slice(0, 16)
export const fileOf = (path) => join(AUDIO, path)

export const readBook = () => (existsSync(BOOK) ? JSON.parse(readFileSync(BOOK, 'utf8')) : { voices: {}, tracks: {} })

/** Une piste par ligne : un remplacement se lit d'un coup d'œil dans `git diff`. */
export function saveBook(book) {
  const lines = Object.entries(book.tracks).map(([path, track]) => `    ${JSON.stringify(path)}: ${JSON.stringify(track)}`)
  const voices = JSON.stringify(book.voices, null, 2).replaceAll('\n', '\n  ')
  writeFileSync(`${BOOK}.tmp`, `{\n  "voices": ${voices},\n  "tracks": {\n${lines.join(',\n')}\n  }\n}\n`)
  renameSync(`${BOOK}.tmp`, BOOK)
}

/**
 * Met le registre à jour d'après le site et les fichiers présents. Un fichier que le registre ne connaît pas,
 * ou qui a changé, a été déposé à la main : il est rendu dans `dropped`, à déclarer.
 */
export function syncBook(book, plan) {
  const dropped = []
  const tracks = {}
  const order = [...plan.values()].filter((item) => item.kind !== 'chapitre').sort((a, b) => a.priority - b.priority)
  for (const { path, text, say, tr, where, priority } of order) {
    const { voice, status, hash, page, mode, fix, note } = book.tracks[path] ?? {}
    const track = { text, ...(say === text ? {} : { say }), tr, where, priority, ...(fix ? { fix } : {}) }
    if (existsSync(fileOf(path))) {
      const now = hashOf(readFileSync(fileOf(path)))
      if (now === hash && voice && voice !== UNDECLARED) Object.assign(track, { voice, status, hash, ...(mode ? { mode } : {}), ...(page ? { page } : {}), ...(note ? { note } : {}) })
      else {
        Object.assign(track, { voice: UNDECLARED, status: STATUS.todo, hash: now })
        dropped.push(path)
      }
    } else if (note) track.note = note
    tracks[path] = track
  }
  book.tracks = tracks
  return dropped
}
