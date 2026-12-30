/** Ce qui attache les phrases d'une page : une phrase coupée en morceaux, chacun avec son rôle, et le fil rouge qui la relie à celle d'avant. */
import type { LinkPage, PageLine, Role, StoryLine, StoryWord } from '../data/portes'
import { LONERS } from './encre'

export interface Morceau {
  text: string
  /** Rien : un morceau qui n'a pas de rôle à montrer. */
  role?: Role | 'fil'
}

const ZWJ = '\u200D'
/** Ce morceau tend-il la main à celui qui le suit, dans le même mot ? */
const joins = (text: string) => {
  const last = [...text].filter((char) => !/\p{M}/u.test(char)).at(-1)
  return last !== undefined && !LONERS.includes(last)
}

/** Les mots d'une phrase, et dans chaque mot ses morceaux : خَلْفَهُ en a deux, « derrière » et « lui ». Deux lettres attachées le restent d'un morceau à l'autre. */
export function trameOf(ar: string, roles: PageLine['roles']): Morceau[][] {
  const words: Morceau[][] = [[]]
  let at = 0
  for (const [role, text] of roles) {
    if (ar[at] === ' ') {
      words.push([])
      at++
    }
    if (!ar.startsWith(text, at)) throw new Error(`« ${text} » n'est pas à sa place dans « ${ar} »`)
    at += text.length
    text.split(' ').forEach((part, i) => {
      if (i) words.push([])
      const word = words.at(-1)!
      const before = word.at(-1)
      const joined = before !== undefined && joins(before.text)
      if (joined) before.text += ZWJ
      word.push({ role, text: (joined ? ZWJ : '') + part })
    })
  }
  if (at !== ar.length) throw new Error(`Des lettres de « ${ar} » n'ont pas de rôle`)
  return words
}

/** Un mot de l'histoire, son fil à part : فَ tend la main au reste du mot, وَ se pose seulement devant. */
export function brinsOf({ text, thread = '', mark }: Pick<StoryWord, 'text' | 'thread' | 'mark'>): Morceau[] {
  if (!text.startsWith(thread)) throw new Error(`« ${thread} » n'est pas au début de « ${text} »`)
  const rest = text.slice(thread.length)
  const end = mark ? [{ text: mark }] : []
  if (!thread || !rest) return [{ text, role: thread ? 'fil' : undefined }, ...end]
  const hand = joins(thread) ? ZWJ : ''
  return [{ text: thread + hand, role: 'fil' }, { text: hand + rest }, ...end]
}

/** Les mots d'une phrase par groupes, chacun d'un seul souffle, et la place de leur premier mot. */
export function groupesOf({ words, groups = [words.length] }: Pick<StoryLine, 'words' | 'groups'>): { from: number; words: StoryWord[] }[] {
  let from = 0
  return groups.map((count) => {
    const group = { from, words: words.slice(from, from + count) }
    from += count
    return group
  })
}

/** Une phrase dont chaque groupe reste d'un seul tenant : en bout de ligne, elle ne se coupe qu'entre deux souffles. */
export function parSouffles(ar: string, groups: number[]): string {
  const words = ar.split(' ')
  let from = 0
  return groups.map((count) => words.slice(from, (from += count)).join('\u00A0')).join(' ')
}

/** Comment se lit chaque mot d'une phrase : بَعْدَ ذَلِكَ n'en fait qu'un pour l'histoire, et deux pour la voix. */
export function lecturesOf({ tr, words }: Pick<StoryLine, 'tr' | 'words'>): string[] {
  const said = tr.split(' ')
  return words.map(({ text }) => said.splice(0, text.split(' ').length).join(' '))
}

/** Combien de fils tiennent une phrase à celles d'avant. */
export const threadsOf = ({ roles }: PageLine) => roles.filter(([role]) => role === 'fil').length

/** Les deux petits bouts qui remplacent un nom. */
const RETOUR = /(هُ|هَا)$/

/** Ce qu'un joint vient de faire, le lien en rouge : le wâw qui se colle, le bout qui remplace un nom, ou ثُمَّ. */
export function jointOf(link: LinkPage['link'], says: { ar: string }[]): Morceau[][] {
  return says.map(({ ar }, i) => {
    if (link === 'suite') return [{ text: ar, role: i === 1 ? 'fil' : undefined }]
    if (link === 'noeud') return i ? [{ text: ar.slice(0, 2), role: 'fil' }, { text: ar.slice(2) }] : [{ text: ar }]
    const [end = ''] = ar.match(RETOUR) ?? []
    const start = ar.slice(0, ar.length - end.length)
    return [{ text: start + (joins(start) ? ZWJ : '') }, { text: (joins(start) ? ZWJ : '') + end, role: 'fil' }]
  })
}
