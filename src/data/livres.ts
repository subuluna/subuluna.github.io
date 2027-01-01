/**
 * Les chapitres écrits comme un livre : une histoire suivie, dont chaque phrase arabe est un exemple du cours, déjà enregistré et validé.
 *
 * Écrits à la main dans `src/data/livres/<cours>/` : `npm run lessons`, qui refait `src/data/courses/`, n'y touche pas.
 * `npm run livres` vérifie que chaque réplique a son enregistrement et mesure où le couper (`coupes.json`).
 * Un cours fermé sur le site public n'y laisse ni histoire ni dessin (`coursOuverts`, vite.config.ts).
 */
import { storyBooks, storyFiles } from 'virtual:courses'
import type { Decor } from '../components/livre/decors'
import type { ImageName } from '../components/livre/images'
import type { Who } from '../components/livre/personnages'
import type { Glyph } from './adventures'
import { hasFile, pageTrack, textTrack, type AudioTrack, type Heard } from './audioManifest'
import type { Chapter, Section } from './courses'

/** Une phrase dite ailleurs, dont on n'entend que les morceaux `from` à `to`. */
export interface Extrait extends Heard {
  from: number
  to?: number
  /** Leur translittération en toutes lettres, quand la phrase entière l'abrège. */
  read?: string
}

/**
 * Ce qu'on entend : l'exemple `ex` du chapitre en entier, ou seulement ses morceaux `from` à `to` (séparés par `؟`, `،`, `.` ou `/`) ;
 * sinon un mot ou une phrase d'un autre chapitre, en entier ou en morceaux, ou un verset.
 */
export type Say = [ex: number, from?: number, to?: number] | Heard | Extrait

/** Une réplique de l'histoire. */
export interface Line {
  who: Who
  say: Say
  fr: string
}

/** Une phrase montée pièce par pièce. */
export interface Formula {
  parts: { ar: string; tr: string; fr: string }[]
  result: { say: Say; fr: string }
}

/** La page du carnet de Laylâ, en face de la scène. */
export interface Note {
  title: string
  formulas?: Formula[]
  /** Des mots à toucher, au-dessus des remarques. */
  words?: { say: Say; fr: string }[]
  points: string[]
  /** Un son à soigner. */
  mouth?: string
  /** Un mot arabe que le français connaît déjà. */
  travel?: string
}

/** `I` : les images du livre où se trouve l'exercice. */
export interface Choice<I extends string = ImageName> {
  /** Une image à toucher ; sinon la case montre ce qu'elle dit. */
  image?: I
  /** Une fin de mot, une lettre sur sa chaise : ce que la case montre quand ce n'est pas ce qu'elle dit. */
  show?: string
  /** Une réponse en français : on entend le mot arabe qui la porte, et la bonne montre le sien une fois trouvée. */
  label?: string
  say: Say
}

export interface Round<I extends string = ImageName> {
  ask: string
  image?: I
  /** Un détail de l'image, tant qu'on cherche : [x, y, largeur, hauteur] sur 100 × 100. */
  detail?: [number, number, number, number]
  /** La phrase à lire. */
  say?: Say
  /** Un mot à écouter au lieu de le lire : en route, puis à l'arrêt quand cela aide. L'image le dit dès qu'on la touche. */
  heard?: Say[]
  /** Ce mot écrit, sauf ce qu'on cherche : ce qui vient avant le trou, et ce qui vient après. */
  gap?: [before: string, after: string]
  /** La phrase à lire, ou les cases, dans l'écriture droite des enseignes. */
  sign?: 'phrase' | 'cases'
  /** Un signe tout seul, en grand, qui n'a pas de son à lui : on le regarde, il ne se touche pas. */
  alone?: string
  choices: Choice<I>[]
  answer: number
  /** Ce qu'on entend après la bonne réponse. */
  then?: Say
  /** L'aide après une erreur. */
  hint?: string
  explain: string
}

/** Une question entendue, une réponse à dire à voix haute. */
export interface Oral<I extends string = ImageName> {
  image: I
  question: Say
  reply: Say
  fr: string
}

export type Practice<I extends string = ImageName> = { title: string; intro: string } & ({ kind: 'choix'; rounds: Round<I>[] } | { kind: 'oral'; cards: Oral<I>[] })

export interface Scene {
  title: string
  decor: Decor
  /** Le récit, paragraphe par paragraphe, et ses répliques. */
  text: (string | Line)[]
  note?: Note
  practice: Practice
}

export interface Word extends Glyph {
  image: ImageName
  fr: string
  say: Say
}

export interface Story {
  /** Translittération complète des morceaux d'un exemple qui l'abrège (« hâdhâ miftâḥun / kitâbun »). */
  spelled?: Record<number, string[]>
  /** Qui pose les questions du défi ; Ibrâhîm, le plus souvent. */
  host?: string
  cover: { decor: Decor; text: string[]; people: { who: Who; text: string }[]; goals: string[] }
  scenes: Scene[]
  words: { place: string; items: Word[] }[]
  /** Les petits mots qui tiennent la phrase. */
  small: (Glyph & { fr: string; say?: Say })[]
  keep: string[]
  writing: { copy: Say[]; tip: string; dictation: { say: Say; fr: string }[] }
  challenge: Round[]
  verse?: Heard & { decor: Decor; title?: string; before: string; fr: string; source: string; after: string }
  /** Ce qui attend le lecteur au chapitre suivant. */
  next: string
  grammar: Section[]
  terms: (Glyph & { fr: string })[]
}

/** Le livre d'un cours : son fil, ses parties, et les chapitres déjà écrits. */
export interface StoryBook {
  slug: string
  title: string
  parts: { title: string; from: number; to: number }[]
  chapters: { n: number; title: string; summary: string }[]
  /** Silences entre les morceaux de chaque enregistrement, en secondes ; `hash` dit de quel enregistrement. */
  cuts: Record<string, { hash: string; silences: [from: number, to: number][] }>
}

export const storyBookOf = (course: string): StoryBook | undefined => storyBooks.find((book) => book.slug === course)
export const storyOf = (course: string, n: number) => storyBookOf(course)?.chapters.find((chapter) => chapter.n === n)
export const loadStory = (course: string, n: number): Promise<Story> => {
  const load = storyFiles[`/src/data/livres/${course}/${String(n).padStart(2, '0')}.ts`]
  return load ? load() : Promise.reject(new Error(`Histoire introuvable : ${course}/${n}`))
}

/** Un peu de souffle gardé de chaque côté du morceau, pris dans le silence : jamais dans la voix. */
const BEFORE = 0.06
const AFTER = 0.15

const piecesOf = (text: string) => text.split(/\s*\/\s*|(?<=[؟،?,.])(?<!pl\.)\s+/)
const pathOf = (track: AudioTrack) => track.src.replace(/^\.\/audio\//, '')

/** Le premier cours a déjà dit beaucoup de ces phrases, dans la même voix : son enregistrement sert, quand celui-ci n'a pas le sien. */
const LAST_DOOR = 16
function heardTrack(item: Heard): AudioTrack {
  const own = textTrack(item)
  const door = hasFile(own) || item.recited ? own : pageTrack(LAST_DOOR, item)
  return hasFile(door) ? { ...door, id: own.id } : own
}

/** Le fichier, les morceaux et le texte de ce qu'on entend. Utilisé par le site et par `npm run livres`. */
export function readSay(chapter: Pick<Chapter, 'examples'>, story: Pick<Story, 'spelled'>, say: Say) {
  if (!Array.isArray(say)) {
    const track = heardTrack(say)
    if ('from' in say) {
      const part = pieces(say, piecesOf(say.tr), track, say.from, say.to ?? say.from)
      return { ...part, ar: part.ar.replace(/،$/, ''), tr: (say.read ?? part.tr.replace(/,$/, '')).replace(/^pl\. /, '') }
    }
    return { ar: say.ar, tr: say.tr, track, path: pathOf(track), count: 1, first: 0, last: 0 }
  }
  const [ex, from, to = from] = say
  const example = chapter.examples[ex]
  if (!example) throw new Error(`Exemple ${ex} absent du chapitre`)
  const part = pieces(example, story.spelled?.[ex] ?? piecesOf(example.tr), textTrack(example), from, to)
  return { ...part, ar: part.ar.replace(/،$/, ''), tr: part.tr.replace(/,$/, '') }
}

function pieces(whole: Glyph, tr: string[], track: AudioTrack, from = 0, to?: number) {
  const ar = piecesOf(whole.ar)
  const [first, last] = [from, to ?? ar.length - 1]
  if (tr.length !== ar.length || last >= ar.length || first > last) throw new Error(`Morceaux ${first} à ${last} impossibles : « ${whole.tr} » en a ${ar.length} en arabe, ${tr.length} en translittération`)
  const cut = (all: string[]) => all.slice(first, last + 1).join(' ')
  return { ar: cut(ar), tr: cut(tr), track, path: pathOf(track), count: ar.length, first, last }
}

/** La piste d'une réplique : le bon morceau du bon enregistrement. `id` la distingue des autres sur la page. */
export function sayTrack(chapter: Pick<Chapter, 'examples'>, story: Pick<Story, 'spelled'>, cuts: StoryBook['cuts'], say: Say, id: string): AudioTrack {
  const { ar, tr, track, path, count, first, last } = readSay(chapter, story, say)
  const { say: _whole, ...file } = track
  if (count === 1) return { ...track, id: `livre:${id}` }
  const silences = cuts[path]?.silences ?? []
  const start = first ? (silences[first - 1]?.[1] ?? 0) - BEFORE : 0
  const end = silences[last]
  return { ...file, id: `livre:${id}`, text: ar, tr, clip: end ? [Math.max(0, start), end[0] + AFTER] : [Math.max(0, start)] }
}
