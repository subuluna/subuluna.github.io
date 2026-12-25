/**
 * Manifeste audio : à chaque lettre, syllabe, mot ou chapitre correspond un fichier dédié sous `public/audio/`.
 *
 *   lettres/<lettre>/nom.mp3            nom de la lettre (bâʾ)
 *   lettres/<lettre>/a.mp3, aa.mp3, an.mp3…   syllabe courte, longue, tanwîn
 *   mots/<mot>.mp3, phrases/<phrase>.mp3      textes des deux cours
 *   chapitres/lire-l-arabe-01.mp3       narration de la scène
 *
 * Le fichier passe toujours en premier. S'il n'est pas publié (`hasFile` le sait dès le build, sans requête),
 * le moteur prend la synthèse vocale du navigateur en secours et l'interface l'affiche.
 * D'où vient chaque fichier (Azure, voix humaine), et s'il a été écouté : `public/audio/manifest.json`, tenu par `npm run voices`.
 * `npm run audio` audite les fichiers. Mode d'emploi : `public/audio/README.md`.
 */
import voices, { type Voice } from 'virtual:audio-voices'
import { allAdventures, ADVENTURE_COURSE, type Glyph, type Letter } from './adventures'
import type { Chapter, Question } from './courses'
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
}

/** Consonne ≈ 0,1 s ; un temps ≈ 0,25 s dans une diction d'enseignement ; « n » du tanwîn ≈ 0,15 s. */
const HINTS: Record<VowelKind, number> = { courte: 0.35, longue: 0.6, tanwin: 0.5 }
/** Débits de la voix de secours. Mesurés sur celle du Mac : une longue y dure 1,4 à 2,3 fois sa courte, et sous 0,4 elle ne ralentit plus. */
const RATES: Record<VowelKind, number> = { courte: 1, longue: 0.4, tanwin: 0.8 }

const MARKS = /[\u064B-\u0652\u0670]/g
/** Syllabes d'un mot vocalisé, comptées en temps : une par voyelle, une de plus par lettre de prolongation. */
function wordHint(ar: string): number {
  const vowels = ar.match(/[\u064B-\u0650]/g)?.length ?? 0
  const longs = ar.match(/\u064E[اى]|\u0650ي(?![\u064B-\u0650])|\u064Fو(?![\u064B-\u0650])|آ/g)?.length ?? 0
  return Math.round((0.15 + 0.25 * (vowels + longs) + (/[\u064B-\u064D]/.test(ar) ? 0.15 : 0)) * 100) / 100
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
  return { id: `lettre:${dir}`, kind: 'lettre', src: `./audio/lettres/${dir}/nom.mp3`, text: letter.ar, say: spoken, lang: 'ar-SA', tr: letter.tr, durationHint: wordHint(spoken), rate: 0.8 }
}

export function syllableTrack(letter: Pick<Letter, 'ar'>, syllable: Syllable): AudioTrack {
  const { dir } = PHONETICS[letter.ar]!
  const long = syllable.kind === 'longue'
  return {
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
  }
}

export function wordTrack(word: Glyph): AudioTrack {
  // `فَتَاة` et `فَتًى` se notent tous deux *fatâ*, mais la première finit sur un souffle : *fatâh*.
  const slug = (slugOf(word.tr) || `texte-${digest(word.ar)}`) + (/[اآ]ة[\u064B-\u0650]?$/.test(word.ar) && word.tr.endsWith('â') ? 'h' : '')
  const folder = /\s/.test(word.ar.trim()) ? 'phrases' : 'mots'
  const say = readingOf(word.ar, word.tr)
  return { id: `mot:${slug}`, kind: 'mot', src: `./audio/${folder}/${slug}.mp3`, text: word.ar, ...(say === word.ar ? {} : { say }), lang: 'ar-SA', tr: word.tr, durationHint: wordHint(say), rate: 0.75 }
}

/**
 * Mot ou phrase d'un chapitre sans porte. L'identifiant suit le texte affiché, le fichier suit la lecture :
 * `خَالٌ` et `خَال`, tous deux notés *khâl*, partagent `mots/khaal.mp3`.
 */
export const textTrack = ({ ar, tr }: Glyph): AudioTrack => ({ ...wordTrack({ ar, tr }), id: `texte:${ar}` })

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
 * Rien si le chapitre ne dit pas quel mot c'est.
 */
export function answerTrack(chapter: Pick<Chapter, 'cards' | 'examples' | 'vocabulary'>, { kind, prompt, choices, answer }: Question, choice: number): AudioTrack | undefined {
  // Deux mots peuvent avoir la même traduction : la bonne réponse se dit comme le mot demandé.
  const text = kind === 'sens' && choice === answer ? prompt : choices[choice]!
  const vocabulary = chapter.vocabulary.map(({ ar, term, fr }) => ({ ar, tr: term, fr }))
  const item = [...listenItems(chapter), ...vocabulary, ...vocabulary.flatMap(splitGlyph)].find(({ ar, fr }) => ar === text || fr === text)
  if (!item) return /\p{Script=Arabic}/u.test(text) ? trackForArabic(text) : undefined
  // Le même texte, lu pareil, a peut-être déjà sa voix dans une porte.
  const known = byText.get(item.ar)
  return known?.tr === item.tr ? known : textTrack(item)
}

/** Narration d'un lecteur de chapitre : `./audio/chapitres/lire-l-arabe-01.mp3`. */
export function chapterTrack(course: string, chapter: number): AudioTrack {
  const n = String(chapter).padStart(2, '0')
  return { id: `chapitre:${course}/${n}`, kind: 'chapitre', src: `./audio/chapitres/${course}-${n}.mp3`, text: '', lang: 'fr-FR' }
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

/** Narrations attendues pour les portes de « Lire l'arabe » (facultatives). */
export const chapterTracks = (): AudioTrack[] => allAdventures.map((door) => chapterTrack(ADVENTURE_COURSE, door.n))

/** Piste d'un texte arabe affiché ; un mot « à la volée » s'il n'est pas répertorié. */
export const trackForArabic = (ar: string, tr = ''): AudioTrack => byText.get(ar) ?? wordTrack({ ar, tr: tr || ar.replace(MARKS, '') })

const byFile = new Map(voices.flatMap((voice) => voice.files.map((file) => [file, voice] as const)))
/** Voix de l'enregistrement publié avec cette version du site ; rien si le fichier manque. */
export const voiceOf = (track: AudioTrack): Voice | undefined => byFile.get(track.src.replace(/^\.\/audio\//, ''))
export const hasFile = (track: AudioTrack): boolean => voiceOf(track) !== undefined
