/** Les ponts d'une phrase : là où الْ suit un autre mot, on passe de l'un à l'autre d'un seul souffle, et des lettres écrites ne se disent plus. */
import { isName, LONERS } from './encre'

/** Ce qui se tait : l'alif de الْ, toujours ; la lettre qui allongeait la voyelle juste avant ; le lâm, devant une lettre du soleil. */
export type Silence = 'alif' | 'longue' | 'lam'

export interface Bridge {
  /** Le mot où se trouve الْ, compté depuis zéro. */
  word: number
  silences: Silence[]
}

const ZWJ = '\u200D'
const SUKUN = '\u0652'
/** الْ au début d'un mot, ou juste après un petit mot collé : وَالْ. Quand son lâm se tait, il ne porte rien, et la lettre qui le suit porte une shadda. */
const ARTICLE = /^([وفبك]\p{M}*)?ال(\u0652|\p{L}\p{M}*\u0651)/u

const wordsOf = (text: string) => text.normalize('NFC').split(' ')
/** Une lettre et ses signes. */
const unitsOf = (word: string): string[] => word.match(/\P{M}\p{M}*/gu) ?? []

export const bridgesOf = (text: string): Bridge[] =>
  wordsOf(text).flatMap((word, i, words): Bridge[] => {
    const [article, glued, after] = word.match(ARTICLE) ?? []
    // Le tout premier mot ne suit personne : son alif se dit.
    if (!article || (!glued && !i)) return []
    const long = !glued && /[اوىي]$/.test(words[i - 1]!)
    return [{ word: i, silences: ['alif', ...(long ? (['longue'] as const) : []), ...(after === SUKUN ? [] : (['lam'] as const))] }]
  })

/** Un pont est construit quand on connaît tout ce qui s'y tait. */
export const isBuilt = ({ silences }: Bridge, known: ReadonlySet<Silence>) => silences.every((silence) => known.has(silence))

/** Un mot de la phrase : une pierre. */
export interface Stone {
  /** Le mot en morceaux : ce qui se dit, ce qui se tait. */
  pieces: { text: string; silent: boolean }[]
  /** Ce qu'il y a entre le mot d'avant et lui : rien, un pont, ou un pont qui manque encore. */
  before?: 'pont' | 'trou'
}

/** Les mots d'un texte et leurs lettres muettes. Deux lettres attachées restent attachées d'un morceau à l'autre ; le Nom de Dieu ne se coupe jamais. */
export function stonesOf(text: string, known: ReadonlySet<Silence>): Stone[] {
  const words = wordsOf(text).map((word) => ({ units: unitsOf(word), silent: new Set<number>(), before: undefined as Stone['before'], name: isName(word) }))
  for (const bridge of bridgesOf(text)) {
    const word = words[bridge.word]!
    const alif = word.units.indexOf('ا')
    if (!alif) word.before = isBuilt(bridge, known) ? 'pont' : 'trou'
    if (!isBuilt(bridge, known)) continue
    if (!word.name) word.silent.add(alif)
    if (!word.name && bridge.silences.includes('lam')) word.silent.add(alif + 1)
    if (bridge.silences.includes('longue')) words[bridge.word - 1]!.silent.add(words[bridge.word - 1]!.units.length - 1)
  }
  return words.map(({ units, silent, before }) => {
    const pieces: Stone['pieces'] = []
    units.forEach((unit, i) => {
      const last = pieces.at(-1)
      if (last?.silent === silent.has(i)) {
        last.text += unit
        return
      }
      const joined = last && !LONERS.includes(units[i - 1]![0]!) && unit[0] !== 'ء'
      if (joined) last.text += ZWJ
      pieces.push({ text: (joined ? ZWJ : '') + unit, silent: silent.has(i) })
    })
    return { pieces, before }
  })
}
