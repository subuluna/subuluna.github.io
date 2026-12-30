/** Un texte arabe à l'encre de deux couleurs : ce qu'on sait déjà lire, et ce qui attend une autre leçon. */

/** Lettres qui ne donnent jamais la main à la suivante. */
export const LONERS = 'اأإآدذرزوؤةىء'
const ZWJ = '\u200D'
const isLetter = (char: string) => /\p{L}/u.test(char) && char !== 'ـ'
/** Elle ne s'écrit que sur une lettre, mais elle s'apprend à sa page, comme elles. */
export const SHADDA = '\u0651'

/** Le wâw et le yâʾ allongent une voyelle dès la porte 1. Quand ils portent un signe, ils se disent « w » et « y », ce qui s'apprend à la porte 5 : ils comptent alors pour d'autres lettres. */
export const GLIDES = ['و\u0652', 'ي\u0652']

/** Le lâm de الْ devant une lettre solaire : il s'écrit et se tait, ce qui s'apprend à la porte 7. Il ne porte rien, et la lettre qui le suit porte une shadda : الشَّمْسُ. */
export const SILENT = 'الّ'
const SILENT_AT = /^ل\p{L}\p{M}*\u0651/u

/** Le Nom de Dieu s'écrit toujours d'une encre pleine, même avant la page de sa dernière lettre. */
export const isName = (word: string) => /^[وفبت]?ا?لله(?:م)?$/.test(word.replace(/\p{M}/gu, ''))

/** Les lettres d'un texte et ses shaddas, sans les voyelles ; une hamza posée sur sa chaise compte pour une hamza. */
export const lettersOf = (text: string): string[] =>
  text
    .normalize('NFC')
    .split(' ')
    .flatMap((word) =>
      [...word].flatMap((char, i, all) => {
        if (!isLetter(char) && char !== SHADDA) return []
        if (/[وي]/.test(char) && /\p{M}/u.test(all[i + 1] ?? '')) return [`${char}\u0652`]
        if (SILENT_AT.test(word.slice(i)) && !isName(word)) return [SILENT]
        return [/[أإآؤئ]/.test(char) ? 'ء' : char]
      }),
    )

/** Les lettres d'un texte qu'on n'a pas encore apprises, chacune une fois. */
export const missingIn = (text: string, known: ReadonlySet<string>): string[] => [...new Set(lettersOf(text))].filter((letter) => !known.has(letter))

export interface Run {
  text: string
  known: boolean
}

/**
 * Le texte coupé en morceaux d'une même couleur. Deux lettres attachées restent attachées d'un morceau à l'autre
 * (liant sans chasse), et le lâm-alif, qui se dessine d'un seul trait, ne se coupe jamais.
 */
export function inkOf(text: string, known: ReadonlySet<string>): Run[] {
  const signs = text.normalize('NFC').match(/\P{M}\p{M}*/gu) ?? []
  const units: string[] = []
  for (const sign of signs) {
    if (/^[اأإآ]/.test(sign) && /^ل\p{M}*$/u.test(units.at(-1) ?? '')) units.push(units.pop()! + sign)
    else units.push(sign)
  }
  const runs: Run[] = []
  const words = text.normalize('NFC').split(' ')
  let word = 0
  units.forEach((unit, i) => {
    if (unit === ' ') word++
    const last = runs.at(-1)
    // Seul, ce morceau ne sait pas ce qui le suit.
    const letters = unit === 'ل' && units[i + 1]?.includes(SHADDA) ? [SILENT] : lettersOf(unit)
    const mine = letters.length ? isName(words[word]!) || letters.every((letter) => known.has(letter)) : (last?.known ?? true)
    if (last?.known === mine) {
      last.text += unit
      return
    }
    const before = [...(units[i - 1] ?? '')].filter(isLetter).at(-1)
    const joined = last && before && !LONERS.includes(before) && isLetter(unit[0]!) && unit[0] !== 'ء'
    if (joined) last.text += ZWJ
    runs.push({ text: (joined ? ZWJ : '') + unit, known: mine })
  })
  return runs
}

/** Un mot en trois morceaux : ce qui précède une lettre, elle avec ses signes, ce qui la suit. Elle reste attachée à ses voisines. Quand elle y est deux fois, c'est la dernière. */
export function autourDe(word: string, letter: string): [before: string, letter: string, after: string] {
  const units = word.normalize('NFC').match(/\P{M}\p{M}*/gu) ?? []
  const at = units.reduce((last, unit, i) => (unit[0] === letter ? i : last), -1)
  if (at < 0) return [word, '', '']
  const joined = (i: number) => i >= 0 && i + 1 < units.length && !LONERS.includes(units[i]![0]!) && units[i + 1]![0] !== 'ء'
  const [left, right] = [joined(at - 1) ? ZWJ : '', joined(at) ? ZWJ : '']
  return [units.slice(0, at).join('') + left, left + units[at]! + right, right + units.slice(at + 1).join('')]
}
