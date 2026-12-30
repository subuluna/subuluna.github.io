/**
 * Manifeste audio : à chaque lettre, syllabe, mot ou chapitre correspond un fichier dédié sous `public/audio/`.
 *
 *   lettres/<lettre>/nom.mp3            nom de la lettre (bâʾ)
 *   lettres/<lettre>/a.mp3, aa.mp3, an.mp3…   syllabe courte, longue, tanwîn
 *   mots/<mot>.mp3, phrases/<phrase>.mp3      textes des deux cours
 *   mots/<mot>-texte.mp3                un mot des portes, dans la voix du cours sans porte
 *   porte-3/<mot ou phrase>.mp3         textes ajoutés par une porte écrite comme un livre
 *   coran/026-107.mp3                   passage du Coran, sourate et verset, lu par un récitateur
 *   chapitres/lire-l-arabe-01.mp3       narration de la scène
 *   klai/<l'un de ces chemins>          le même son d'une porte, dans la voix de l'autre cours : il passe devant
 *
 * Le fichier passe toujours en premier. S'il n'est pas publié (`hasFile` le sait dès le build, sans requête),
 * le moteur prend la synthèse vocale du navigateur en secours et l'interface l'affiche.
 * D'où vient chaque fichier (Azure, voix humaine), et s'il a été écouté : `public/audio/manifest.json`, tenu par `npm run voices`.
 * `npm run audio` audite les fichiers. Mode d'emploi : `public/audio/README.md`.
 */
import voices, { type Voice } from 'virtual:audio-voices'
import { allAdventures, ADVENTURE_COURSE, type Adventure, type Cue, type Glyph, type Letter } from './adventures'
import houseTimes from './adventures/narrations-klai.json'
import type { Chapter, Question } from './courses'
import recitations from './recitations.json'
import { PHONETICS, syllablesOf, type Syllable, type VowelKind } from './letters'

export type AudioKind = 'syllabe' | 'lettre' | 'mot' | 'chapitre'

export interface AudioTrack {
  /** Identifiant stable, ex. `syllabe:ba/aa`, `mot:baabun`, `chapitre:lire-l-arabe/01`. */
  id: string
  kind: AudioKind
  /** Chemin relatif attendu sous `public/`. */
  src: string
  /** Texte affiché. */
  text: string
  /** Ce qu'une voix doit lire, s'il diffère du texte : nom d'une lettre (`ب` → `بَاء`), fin de mot en pause (`خَالٌ`, *khâl* → `خَال`). */
  say?: string
  lang: 'ar-SA' | 'fr-FR'
  tr?: string
  /** Durée attendue de l'enregistrement, en secondes, silences coupés (repère pour l'audit). */
  durationHint?: number
  /** Syllabe à voyelle longue (madd ṭabîʿî, 2 temps). */
  isLongVowel?: boolean
  /** Pour une voyelle longue : piste de la courte correspondante, que l'audit compare. */
  shortId?: string
  /** Débit de la voix de secours : plus lent pour une voyelle longue, pour bien l'entendre. */
  rate?: number
  /** Extrait du fichier, en secondes : une seule réplique d'un enregistrement qui en contient plusieurs. */
  clip?: [from: number, to?: number]
}

/** Le récitateur des versets. Le site public ne copie pas ses fichiers : il les joue depuis Al Quran Cloud, dont le règlement le permet pour un usage éducatif. */
export const RECITER: Voice = { kind: 'humaine', name: 'Ali Al-Hudhayfi', link: 'https://alquran.cloud/terms-and-conditions', files: [] }
/** `recitations.json` : numéro du verset dans tout le Coran, puis début et fin de la voix dans ce fichier, en secondes. */
const VERSES: Record<string, number[] | undefined> = recitations
const remoteOf = (src: string) => VERSES[src.match(/^\.\/audio\/coran\/(.+)\.mp3$/)?.[1] ?? '']

const byFile = new Map(voices.flatMap((voice) => voice.files.map((file) => [file, voice] as const)))
/** Voix de l'enregistrement publié avec cette version du site ; rien si le fichier manque. */
export const voiceOf = (track: AudioTrack): Voice | undefined => byFile.get(track.src.replace(/^\.\/audio\//, '')) ?? (remoteOf(track.src) && RECITER)
const isRemote = (src: string) => !byFile.has(src.replace(/^\.\/audio\//, '')) && remoteOf(src) !== undefined
/** L'adresse du son : sous `public/`, sauf un verset que cette version du site n'a pas. */
export const addressOf = ({ src }: AudioTrack): string => (isRemote(src) ? `https://cdn.islamic.network/quran/audio/128/ar.hudhaify/${remoteOf(src)![0]}.mp3` : src)
export const hasFile = (track: AudioTrack): boolean => voiceOf(track) !== undefined

/**
 * Une seule voix sur tout le site : les sons des portes existent aussi dans celle de l'autre cours, sous `klai/`. Quand ce fichier est là,
 * il passe devant l'enregistrement d'origine, qui reste en place. Une version du site sans ces fichiers n'y voit aucune différence.
 */
const HOUSE = './audio/klai/'
const inHouse = (track: AudioTrack): AudioTrack => {
  const ours = { ...track, src: track.src.replace(/^\.\/audio\/(?!klai\/)/, HOUSE) }
  return hasFile(ours) ? ours : track
}
/** L'enregistrement d'origine d'un son de porte. */
export const originalOf = (track: AudioTrack): AudioTrack => ({ ...track, src: track.src.replace(HOUSE, './audio/') })

/** Consonne ≈ 0,1 s ; un temps ≈ 0,25 s dans une diction d'enseignement ; « n » du tanwîn ≈ 0,15 s. */
const HINTS: Record<VowelKind, number> = { courte: 0.35, longue: 0.6, tanwin: 0.5 }
/** Débits de la voix de secours. Mesurés sur celle du Mac : une longue y dure 1,4 à 2,3 fois sa courte, et sous 0,4 elle ne ralentit plus. */
const RATES: Record<VowelKind, number> = { courte: 1, longue: 0.4, tanwin: 0.8 }

const MARKS = /[\u064B-\u0652\u0670]/g
/** Syllabes d'un mot vocalisé, comptées en temps : une par voyelle, une de plus par lettre de prolongation. Un nombre en chiffres (`١٢`) se dit en 1 s environ, pause comprise. */
function wordHint(ar: string): number {
  const vowels = ar.match(/[\u064B-\u0650]/g)?.length ?? 0
  const longs = ar.match(/\u064E[اى]|\u0650ي(?![\u064B-\u0650])|\u064Fو(?![\u064B-\u0650])|آ/g)?.length ?? 0
  const numbers = ar.match(/[٠-٩]+/g)?.length ?? 0
  return Math.round((0.15 + 0.25 * (vowels + longs) + numbers + (/[\u064B-\u064D]/.test(ar) ? 0.15 : 0)) * 100) / 100
}

/** Consonnes que l'ASCII confondrait : chacune garde un nom de fichier distinct. */
const ASCII: Record<string, string> = { â: 'aa', î: 'ii', û: 'uu', ḥ: '7', ʿ: '3', ʾ: '2', ṣ: 's9', ḍ: 'd9', ṭ: 't9', ẓ: 'z9', ṯ: 'th', ḫ: 'kh', ḏ: 'dh', š: 'sh', ġ: 'gh' }

const LONGEST = 60
/** Empreinte courte (FNV-1a) : distingue deux longues phrases qui commencent pareil. */
const digest = (text: string) => {
  let hash = 0x811c9dc5
  for (const char of text) hash = Math.imul(hash ^ char.codePointAt(0)!, 0x01000193)
  return (hash >>> 0).toString(36)
}

/** Translittération → nom de fichier : `bâbun` → `baabun`, `ḥûtun` → `7uutun`. Une longue phrase est coupée, avec son empreinte. */
export function slugOf(tr: string): string {
  const slug = tr
    .toLowerCase()
    .normalize('NFC')
    .replace(/[âîûḥʿʾṣḍṭẓṯḫḏšġ]/g, (c) => ASCII[c]!)
    .replace(/\s*\/\s*/g, '_')
    .replace(/[^a-z0-9_]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return slug.length <= LONGEST ? slug : `${slug.slice(0, LONGEST - 12).replace(/-[^-]*$/, '')}-${digest(slug)}`
}

const PAUSE = /[،؛؟?!.:/,;]+/
const ENDINGS: Record<string, RegExp> = { '\u064B': /an$/, '\u064C': /un$/, '\u064D': /in$/, '\u064E': /a$/, '\u064F': /u$/, '\u0650': /i$/ }

/**
 * Ce qu'une voix doit lire. La translittération relue tranche les fins de mot : devant une pause, `خَالٌ` noté *khâl*
 * se lit `خَال`, et `بَابٌ` noté *bâbun* garde son tanwîn. Le reste est remis en clair : barres, renvois, eulogie.
 */
export function readingOf(ar: string, tr: string): string {
  const clean = ar
    .replace(/\([^)]*\)/g, '')
    .replace(/ﷺ/g, 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ')
    // Le trait d'allongement de `ـكُمْ` est une affaire d'écriture.
    .replace(/ـ/g, '')
    .replace(/\s*[/=+]\s*/g, '، ')
    .replace(/([٠-٩])\s+(?=[٠-٩])/g, '$1، ')
    .replace(/\s+/g, ' ')
    .trim()
  // Sans translittération, rien ne dit comment le mot finit : il se lit tel quel.
  if (!/[a-z]/i.test(tr)) return clean
  const heard = tr.toLowerCase().replace(/\bpl\. /g, '').split(PAUSE)
  const parts = clean.split(/([،؛؟?!.:,;]+)/)
  if (Math.ceil(parts.length / 2) - Number(!parts.at(-1)?.trim()) !== heard.filter((part) => part.trim()).length) return clean
  return parts
    .map((part, i) => {
      // Le tiret de *sa-* ou *-kum* dit seulement que le mot continue.
      const sound = i % 2 ? undefined : heard[i / 2]?.trim().replace(/^-|-$/g, '')
      if (!sound) return part
      // `فَتًى` noté *fatâ* : en pause, le tanwîn du alif devient une voyelle longue.
      if (/\u064B\u0651?[اى]\s*$/.test(part)) return sound.endsWith('â') ? part.replace(/\u064B(\u0651?[اى]\s*)$/, '\u064E$1') : part
      const [, stem, mark, shadda] = /^(.*?)([\u064B-\u0650])(\u0651?)\s*$/.exec(part) ?? []
      return stem && mark && !ENDINGS[mark]!.test(sound) ? stem + shadda : part
    })
    .join('')
}

export function letterTrack(letter: Pick<Letter, 'ar' | 'tr'>): AudioTrack {
  const { dir, spoken } = PHONETICS[letter.ar]!
  return inHouse({ id: `lettre:${dir}`, kind: 'lettre', src: `./audio/lettres/${dir}/nom.mp3`, text: letter.ar, say: spoken, lang: 'ar-SA', tr: letter.tr, durationHint: wordHint(spoken), rate: 0.8 })
}

export function syllableTrack(letter: Pick<Letter, 'ar'>, syllable: Syllable): AudioTrack {
  const { dir } = PHONETICS[letter.ar]!
  const long = syllable.kind === 'longue'
  return inHouse({
    id: `syllabe:${dir}/${syllable.file}`,
    kind: 'syllabe',
    src: `./audio/lettres/${dir}/${syllable.file}.mp3`,
    text: syllable.ar,
    lang: 'ar-SA',
    tr: syllable.tr,
    durationHint: HINTS[syllable.kind],
    isLongVowel: long,
    ...(long ? { shortId: `syllabe:${dir}/${syllable.file[0]}` } : {}),
    rate: RATES[syllable.kind],
  })
}

/** Un mot, à la place que lui donne sa lecture, sans choisir de voix. */
function placeOf(word: Glyph): AudioTrack {
  // `فَتَاة` et `فَتًى` se notent tous deux *fatâ*, mais la première finit sur un souffle : *fatâh*.
  const slug = (slugOf(word.tr) || `texte-${digest(word.ar)}`) + (/[اآ]ة[\u064B-\u0650]?$/.test(word.ar) && word.tr.endsWith('â') ? 'h' : '')
  const folder = /\s/.test(word.ar.trim()) ? 'phrases' : 'mots'
  const say = readingOf(word.ar, word.tr)
  return { id: `mot:${slug}`, kind: 'mot', src: `./audio/${folder}/${slug}.mp3`, text: word.ar, ...(say === word.ar ? {} : { say }), lang: 'ar-SA', tr: word.tr, durationHint: wordHint(say), rate: 0.75 }
}
export const wordTrack = (word: Glyph): AudioTrack => inHouse(placeOf(word))

/** Un texte à faire entendre. `recited` : un passage du Coran, lu par un récitateur (`026-107`, sourate et verset) au lieu de la voix du cours. */
export interface Heard extends Glyph {
  recited?: string
}

/**
 * Mot ou phrase d'un chapitre. L'identifiant suit le texte affiché, le fichier suit la lecture :
 * `خَالٌ` et `خَال`, tous deux notés *khâl*, partagent `mots/khaal.mp3`.
 */
const glyphTrack = ({ ar, tr }: Glyph): AudioTrack => ({ ...placeOf({ ar, tr }), id: `texte:${ar}` })
const verseTrack = (item: Heard): AudioTrack => {
  const src = `./audio/coran/${item.recited}.mp3`
  const [, from, to] = (isRemote(src) && remoteOf(src)) || []
  return { ...glyphTrack(item), src, ...(from !== undefined && { clip: [from, to] as [number, number?] }) }
}
/** Un verset n'est dit que par son récitateur. Sans texte à dire, la voix de l'appareil ne prend pas sa place : si le son ne s'ouvre pas, la page propose de réessayer. */
export const recite = (sound: AudioTrack): AudioTrack => ({ ...sound, say: '' })

/** Le même, dans un chapitre sans porte. Chaque cours garde une seule voix : un mot que les portes disent déjà a ici son propre fichier, `mots/min-texte.mp3`. */
export function textTrack(item: Heard): AudioTrack {
  if (item.recited) return verseTrack(item)
  const track = glyphTrack(item)
  return doorFiles.has(track.src) ? { ...track, src: track.src.replace(/\.mp3$/, '-texte.mp3') } : track
}

/** Dans une porte, un mot que seul l'autre cours a enregistré, en voix de synthèse, reste sans fichier, sauf s'il est rangé pour les portes : la voix de secours le lit. */
const doorTrack = (track: AudioTrack): AudioTrack => {
  const ours = inHouse(track)
  return voiceOf(ours)?.kind === 'synthèse' && !ours.src.startsWith(HOUSE) ? { ...ours, src: '' } : ours
}

/**
 * Mot ou phrase d'une porte écrite comme un livre : le son que les portes ont déjà s'il se lit pareil, sinon le sien,
 * `porte-3/kitaabii-laka.mp3`, à part des fichiers de l'autre cours. Une porte reprend l'enregistrement d'une autre.
 */
export function pageTrack(door: number, item: Heard): AudioTrack {
  if (item.recited) return verseTrack(item)
  const known = byText.get(item.ar)
  if (known?.tr === item.tr) return known
  const track = glyphTrack(item)
  const file = track.src.split('/').at(-1)!
  // Les dix premières portes, puis celles qui n'existent que comme livre, jusqu'à celle-ci.
  const places = [door, ...Array.from({ length: Math.max(door, allAdventures.length) }, (_, i) => i + 1)].map((n) => inHouse({ ...track, src: `./audio/porte-${n}/${file}` }))
  // Le nom d'un signe, un mot à l'arrêt : l'ancienne leçon d'une autre porte l'a peut-être déjà dit, dans la même voix.
  const elsewhere = inHouse(track)
  return places.find(hasFile) ?? (elsewhere.src.startsWith(HOUSE) ? elsewhere : places[0]!)
}

/** Mots et phrases qu'un chapitre sans porte propose à l'écoute, chacun une fois. */
export const listenItems = (chapter: Pick<Chapter, 'cards' | 'examples'>): (Glyph & { fr: string })[] =>
  [...chapter.cards.map(({ ar, term, fr }) => ({ ar, tr: term, fr })), ...chapter.examples].filter((item, i, list) => item.ar && list.findIndex((other) => other.ar === item.ar) === i)

/** Le même son, joué par une case de quiz : le bandeau du son s'efface alors devant elle (`AudioStatus`). */
export const quizTrack = (track: AudioTrack): AudioTrack => ({ ...track, id: `quiz:${track.id}` })

/** « grand / petit » et `كَبِير / صَغِير` : la fiche donne deux mots, comme dans le quiz (`splitCard` de `build-lessons.mjs`). */
function splitGlyph(item: Glyph & { fr: string }): (Glyph & { fr: string })[] {
  for (const separator of [/\s+\/\s+/, /\s*[,،]\s*/]) {
    const [ar, tr, fr] = [item.ar.split(separator), item.tr.split(separator), item.fr.split(separator)]
    if (ar.length > 1 && ar.length === tr.length && ar.length === fr.length) return ar.map((text, i) => ({ ar: text, tr: tr[i]!, fr: fr[i]! }))
  }
  return []
}

/**
 * Son d'une case du QCM : le texte arabe qu'elle montre, ou le mot arabe que traduit sa réponse en français.
 * Rien si le chapitre ne dit pas quel mot c'est. `door` : ce chapitre a une porte ; écrite comme un livre, elle dit elle-même ses mots.
 */
export function answerTrack(chapter: Pick<Chapter, 'cards' | 'examples' | 'vocabulary'>, { kind, prompt, choices, answer }: Question, choice: number, door: boolean | ((item: Glyph) => AudioTrack)): AudioTrack | undefined {
  // Deux mots peuvent avoir la même traduction : la bonne réponse se dit comme le mot demandé.
  const text = kind === 'sens' && choice === answer ? prompt : choices[choice]!
  const vocabulary = chapter.vocabulary.map(({ ar, term, fr }) => ({ ar, tr: term, fr }))
  const item = [...listenItems(chapter), ...vocabulary, ...vocabulary.flatMap(splitGlyph)].find(({ ar, fr }) => ar === text || fr === text)
  if (!item) {
    if (!/\p{Script=Arabic}/u.test(text)) return undefined
    return door ? doorTrack(trackForArabic(text)) : textTrack({ ar: text, tr: byText.get(text)?.tr ?? text.replace(MARKS, '') })
  }
  if (!door) return textTrack(item)
  if (typeof door === 'function') return door(item)
  // Le même texte, lu pareil, a peut-être déjà sa voix dans une porte.
  const known = byText.get(item.ar)
  return known?.tr === item.tr ? known : doorTrack(glyphTrack(item))
}

/** Narration d'un lecteur de chapitre : `./audio/chapitres/lire-l-arabe-01.mp3`. */
export function chapterTrack(course: string, chapter: number): AudioTrack {
  const n = String(chapter).padStart(2, '0')
  return inHouse({ id: `chapitre:${course}/${n}`, kind: 'chapitre', src: `./audio/chapitres/${course}-${n}.mp3`, text: '', lang: 'fr-FR' })
}

/** Les répliques d'une scène, calées sur la narration qu'on entend : chaque voix a ses instants. */
export function cuesOf(course: string, { n, cues }: Pick<Adventure, 'n' | 'cues'>): Cue[] {
  const times = (houseTimes as unknown as Record<string, [text: string, start: number, end: number][]>)[n]
  if (times?.length !== cues.length || !chapterTrack(course, n).src.startsWith(HOUSE)) return cues
  return cues.map((cue, i) => ({ ...cue, start: times[i]![1], end: times[i]![2] }))
}

const tracks = new Map<string, AudioTrack>()
const byText = new Map<string, AudioTrack>()
const add = (item: AudioTrack) => {
  if (!tracks.has(item.id)) tracks.set(item.id, item)
  if (!byText.has(item.text)) byText.set(item.text, item)
}
for (const door of allAdventures) {
  for (const letter of door.letters) {
    add(letterTrack(letter))
    syllablesOf(letter).forEach((syllable) => add(syllableTrack(letter, syllable)))
    letter.words.forEach((word) => add(wordTrack(word)))
    letter.forms.forEach((form) => form.word && add(wordTrack(form.word)))
  }
  door.reading.forEach((word) => add(wordTrack(word)))
  door.notions.forEach((notion) => notion.items.forEach((item) => add(wordTrack(item))))
  add(wordTrack(door.word))
  door.cues.forEach((cue) => cue.ar && !byText.has(cue.ar) && add(wordTrack({ ar: cue.ar, tr: cue.tr ?? '' })))
}

/** Toutes les pistes de lettres, syllabes et mots, dans l'ordre des portes. Deux textes au même identifiant y sont tous deux, pour l'audit. */
export const audioTracks = (): AudioTrack[] => [...new Set([...tracks.values(), ...byText.values()])]
const doorFiles = new Set(audioTracks().map((track) => originalOf(track).src))

/** Narrations attendues pour les portes de « Lire l'arabe » (facultatives). */
export const chapterTracks = (): AudioTrack[] => allAdventures.map((door) => chapterTrack(ADVENTURE_COURSE, door.n))

/** Piste d'un texte arabe affiché ; un mot « à la volée » s'il n'est pas répertorié. */
export const trackForArabic = (ar: string, tr = ''): AudioTrack => byText.get(ar) ?? wordTrack({ ar, tr: tr || ar.replace(MARKS, '') })

