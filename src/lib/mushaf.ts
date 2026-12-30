/** Lire une ligne de Coran imprimé : ses mots, tels qu'ils y sont écrits, les signes qu'on y connaît, et le numéro de ses versets. Rien n'y retouche le texte. */
import type { MushafPage } from '../data/portes'

/** Un signe d'arrêt est posé après un mot, avec une espace : il reste avec lui. */
const ARRET = /^[\u06D6-\u06DB]$/

/** Les mots d'un verset, dans l'ordre ; mis bout à bout, ils redonnent le verset, signe pour signe. */
export const motsDe = (verset: string): string[] =>
  verset.split(' ').reduce<string[]>((mots, part) => {
    if (ARRET.test(part) && mots.length) mots.push(`${mots.pop()!} ${part}`)
    else mots.push(part)
    return mots
  }, [])

/** Ce que cette écriture ajoute à celle de tous les jours, et la page qui l'apprend. Le sukûn n'y est pas : quel que soit son dessin, on le lisait déjà. */
const SIGNES: [page: MushafPage['mushaf'], sign: RegExp][] = [
  ['liaison', /\u0671/],
  ['petitalif', /\u0670/],
  ['vague', /\u0653/],
]

/** Un mot se lit quand on a tourné la page de chacun de ses signes. */
export const seLit = (mot: string, pages: ReadonlySet<string>): boolean => SIGNES.every(([page, sign]) => !sign.test(mot) || pages.has(page))

/** Un nombre dans les chiffres du livre. */
export const chiffres = (n: number): string => String(n).replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]!)

/** Le rond au bout d'un verset, avec son numéro dedans : la police le dessine d'une seule pièce. */
export const rond = (n: number): string => `\u06DD${chiffres(n)}`

/** Le numéro d'un verset, d'après le nom de sa récitation : `001-002`. */
export const numeroDe = (recited: string): number => Number(recited.split('-')[1])
