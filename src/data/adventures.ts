/**
 * Les « portes » jouables de « Lire l'arabe », générées par `npm run adventures`
 * à partir des fiches leçon validées du dépôt Subuluna.
 */
import type { VowelFamily } from './letters'
import data from './adventures/lire-l-arabe.json'

export interface Glyph {
  ar: string
  tr: string
}

export type FormPlace = 'isolee' | 'debut' | 'milieu' | 'fin'

/** Un mot validé du manuel ; `fr` seulement si le cours le traduit. */
export interface Word extends Glyph {
  fr?: string
}

export interface Letter extends Glyph {
  /** Son de la consonne, en translittération (`b`, `th`, `ʿ`…). */
  sound: string
  /** Écriture selon la place dans le mot, avec un mot validé quand il existe. */
  forms: { place: FormPlace; ar: string; word?: Glyph }[]
  words: Word[]
  /** Syllabes présentes telles quelles dans la source validée : le contrôle des portes les compare aux nôtres. */
  validated: Glyph[]
}

export interface Cue {
  segment: string
  plan: string
  start: number
  end: number
  fr?: string
  ar?: string
  tr?: string
}

export interface Adventure {
  n: number
  title: string
  letters: Letter[]
  /** Mots de l'atelier d'une porte sans lettre nouvelle (la grande lecture) ; vide ailleurs. */
  reading: Word[]
  notions: { title: string; text: string; items: Glyph[] }[]
  word: { ar: string; tr: string; fr: string }
  cues: Cue[]
  timed: boolean
}

export const ADVENTURE_COURSE = data.course
const adventures = data.chapters as Adventure[]

export const adventureOf = (course: string, n: number): Adventure | undefined =>
  course === ADVENTURE_COURSE ? adventures.find((item) => item.n === n) : undefined

export const allAdventures = adventures

/** « lettres » : atelier complet, lettre par lettre ; « lecture » : la porte n'apporte pas de lettre, on lit des mots. */
export const workshopKind = (adventure: Adventure): 'lettres' | 'lecture' => (adventure.letters.length ? 'lettres' : 'lecture')

const list = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} et ${names.at(-1)}` : (names[0] ?? ''))

/** « La lettre bâʾ », « Les lettres tâʾ, dâl et râʾ », ou « Grande lecture ». */
export function doorName(adventure: Adventure): string {
  const names = adventure.letters.map((letter) => letter.tr)
  if (!names.length) return 'La grande lecture'
  return names.length === 1 ? `La lettre ${names[0]}` : `Les lettres ${list(names)}`
}

// ---------- Couleurs des voyelles ----------

export const familyColor: Record<VowelFamily, string> = {
  fatha: 'var(--teal)',
  kasra: 'var(--mango)',
  damma: 'var(--garden)',
}

// ---------- Images des mots-repères ----------

export type WordIcon = 'porte' | 'maison' | 'livre' | 'mosquee' | 'palmier' | 'soleil' | 'avion' | 'caisse' | 'annee'

const ICONS: [RegExp, WordIcon][] = [
  [/porte/i, 'porte'],
  [/maison/i, 'maison'],
  [/livre/i, 'livre'],
  [/mosqu/i, 'mosquee'],
  [/palmier/i, 'palmier'],
  [/soleil/i, 'soleil'],
  [/avion/i, 'avion'],
  [/caisse/i, 'caisse'],
  [/ann[ée]e/i, 'annee'],
]

export const iconOf = (fr: string): WordIcon | undefined => ICONS.find(([pattern]) => pattern.test(fr))?.[1]
