/**
 * Les « portes » jouables de « Lire l'arabe », générées par `npm run adventures`
 * à partir des fiches leçon validées du dépôt Subuluna.
 */
import data from './adventures/lire-l-arabe.json'

export interface Glyph {
  ar: string
  tr: string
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
  letters: Glyph[]
  workshop: { kind: 'voyelles' | 'mots'; title: string; items: Glyph[] } | null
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

const list = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} et ${names.at(-1)}` : (names[0] ?? ''))

/** « La lettre bâʾ », « Les lettres tâʾ, dâl et râʾ », ou « Grande lecture ». */
export function doorName(adventure: Adventure): string {
  const names = adventure.letters.map((letter) => letter.tr)
  if (!names.length) return 'La grande lecture'
  return names.length === 1 ? `La lettre ${names[0]}` : `Les lettres ${list(names)}`
}

// ---------- Fiches des voyelles ----------

export type VowelFamily = 'fatha' | 'kasra' | 'damma'

export interface VowelCard {
  family: VowelFamily
  kind: 'courte' | 'longue' | 'tanwin'
  /** Nom du signe, en translittération. */
  sign: string
  /** Où le trouver, dit simplement. */
  look: string
  /** Le son produit, en translittération. */
  sound: string
}

const FAMILIES: Record<VowelFamily, { short: string; tanwin: string; long: string; shortLook: string; tanwinLook: string; longLook: string }> = {
  fatha: { short: 'fatḥa', tanwin: 'fatḥatân', long: 'fatḥa + alif', shortLook: 'un petit trait au-dessus', tanwinLook: 'deux petits traits au-dessus', longLook: 'un trait au-dessus, puis un alif ا' },
  kasra: { short: 'kasra', tanwin: 'kasratân', long: 'kasra + yâʾ', shortLook: 'un petit trait en dessous', tanwinLook: 'deux petits traits en dessous', longLook: 'un trait en dessous, puis un yâʾ ي' },
  damma: { short: 'ḍamma', tanwin: 'ḍammatân', long: 'ḍamma + wâw', shortLook: 'une petite boucle au-dessus', tanwinLook: 'une double boucle au-dessus', longLook: 'une boucle au-dessus, puis un wâw و' },
}

/** Fiche d'une syllabe de l'atelier (بَ, بِي, بٌ…), ou `undefined` si ce n'est pas une voyelle simple. */
export function vowelCard(glyph: Glyph): VowelCard | undefined {
  const marks = [...glyph.ar]
  const has = (mark: string) => marks.includes(mark)
  const family: VowelFamily | undefined = has('\u064E') || has('\u064B') ? 'fatha' : has('\u0650') || has('\u064D') ? 'kasra' : has('\u064F') || has('\u064C') ? 'damma' : undefined
  if (!family) return undefined
  const f = FAMILIES[family]
  if (has('\u064B') || has('\u064D') || has('\u064C')) return { family, kind: 'tanwin', sign: f.tanwin, look: f.tanwinLook, sound: glyph.tr }
  if (marks.length > 2) return { family, kind: 'longue', sign: f.long, look: f.longLook, sound: glyph.tr }
  return { family, kind: 'courte', sign: f.short, look: f.shortLook, sound: glyph.tr }
}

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
