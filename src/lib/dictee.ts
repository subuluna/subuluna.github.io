/**
 * Ce qu'on a écrit sous la dictée, comparé au bon texte, lettre à lettre : pour chaque mot, ce qui diffère, et le piège qui a trompé.
 * Les voyelles, la shadda et le tanwîn ne comptent pas : un message s'écrit sans eux. Rien n'est noté, on cherche seulement où l'oreille a glissé.
 */
import type { DictationWord, Trap } from '../data/portes'

/** Une lettre qui n'est pas la bonne, une qui manque (`ecrit` absent) ou une de trop (`bon` absent). */
export interface Ecart {
  bon?: string
  ecrit?: string
  /** Sa place dans le bon mot ; pour une lettre de trop, celle de la lettre d'avant, ou -1. */
  place: number
  piege?: Trap
}

export interface MotCompare {
  /** Ce qu'on a écrit à la place de ce mot ; vide s'il manque. */
  ecrit: string
  ecarts: Ecart[]
  /** Un blanc au milieu du mot, ou pas de blanc devant lui. */
  blanc?: 'coupe' | 'colle'
}

const CHAISES = 'أإآؤئء'
/** Un alif qu'on n'entend qu'à l'arrêt : كِتَابًا. */
const ALIF_DU_TANWIN = /\u064B\u0651?ا$|ا\u064B$/u
const TANWIN = /[\u064B-\u064D]/u

/** Les mots d'un texte, en lettres seules. Un autre clavier donne parfois d'autres caractères pour les mêmes lettres : on les ramène aux nôtres. */
export const motsDe = (text: string): string[] =>
  text
    .normalize('NFKC')
    .replace(/[\p{M}ـ]/gu, '')
    .replace(/ٱ/g, 'ا')
    .replace(/ک/g, 'ك')
    .replace(/[ہھە]/g, 'ه')
    .replace(/ی(?!\p{L})/gu, 'ى')
    .replace(/ی/g, 'ي')
    .replace(/[^\p{Script=Arabic}]|[\p{N}\p{P}]/gu, ' ')
    .split(' ')
    .filter(Boolean)

/** Des lettres que l'oreille ou l'œil prend l'une pour l'autre : elles se remplacent plutôt qu'elles ne s'ajoutent. */
const VOISINES = ['ةته', `اويى${CHAISES}`]
const PROCHES = ['صسث', 'ضدظ', 'طتد', 'ظذزض', 'قكغ', 'حهخع', 'غخعر', 'جشي', 'نم']
const MANQUE = 0.7
const ecartDe = (bon: string, ecrit: string) => {
  const ensemble = (group: string) => group.includes(bon) && group.includes(ecrit)
  return bon === ecrit ? 0 : VOISINES.some(ensemble) ? 0.5 : PROCHES.some(ensemble) ? 0.9 : 1.1
}

interface Lettre {
  lettre: string
  /** Le mot où elle se trouve, et sa place dans ce mot. */
  mot: number
  place: number
}
const etale = (mots: string[]): Lettre[] => mots.flatMap((mot, i) => [...mot].map((lettre, place) => ({ lettre, mot: i, place })))

/** Les deux textes, lettre en face de lettre ; une lettre sans vis-à-vis manque ou est de trop. */
function aligne(bons: Lettre[], ecrits: Lettre[], alifs: Set<number>): [bon?: Lettre, ecrit?: Lettre][] {
  const prix = (bon: Lettre, ecrit: Lettre) =>
    // Le « n » du tanwîn, écrit là où il fallait un alif.
    (alifs.has(bons.indexOf(bon)) && ecrit.lettre === 'ن' ? 0.5 : ecartDe(bon.lettre, ecrit.lettre)) + (Boolean(bon.place) === Boolean(ecrit.place) ? 0 : 0.02)
  const cout = Array.from({ length: bons.length + 1 }, (_, i) => Array.from({ length: ecrits.length + 1 }, (_, j) => (i && j ? 0 : (i + j) * MANQUE)))
  for (let i = 1; i <= bons.length; i++)
    for (let j = 1; j <= ecrits.length; j++) cout[i]![j] = Math.min(cout[i - 1]![j - 1]! + prix(bons[i - 1]!, ecrits[j - 1]!), cout[i - 1]![j]! + MANQUE, cout[i]![j - 1]! + MANQUE)
  const paires: [Lettre?, Lettre?][] = []
  let [i, j] = [bons.length, ecrits.length]
  while (i || j) {
    const ici = cout[i]![j]!
    if (i && j && Math.abs(ici - cout[i - 1]![j - 1]! - prix(bons[i - 1]!, ecrits[j - 1]!)) < 1e-9) paires.push([bons[--i], ecrits[--j]])
    else if (j && Math.abs(ici - cout[i]![j - 1]! - MANQUE) < 1e-9) paires.push([undefined, ecrits[--j]])
    else paires.push([bons[--i], undefined])
  }
  return paires.reverse()
}

/** Le piège où cet écart fait tomber. `apres` : la lettre de trop vient après la dernière du mot. */
function piegeDe({ bon, ecrit }: Pick<Ecart, 'bon' | 'ecrit'>, { mot, fin, apres }: { /** Le bon mot, avec ses signes. */ mot: string; fin: boolean; apres: boolean }): Trap | undefined {
  if (bon && CHAISES.includes(bon)) return 'hamza'
  if (bon === 'ة' || (bon === 'ت' && ecrit && 'ةه'.includes(ecrit))) return 'ta'
  if (bon === 'ى' || (bon === 'ي' && fin && ecrit && 'ىا'.includes(ecrit))) return 'ya'
  if (bon === 'ا' && fin && ALIF_DU_TANWIN.test(mot)) return 'tanwin'
  if (!bon && apres && TANWIN.test(mot) && (ecrit === 'ن' || ecrit === 'ا')) return 'tanwin'
  // Le même piège, à l'envers : on a pris un vrai « n » pour celui d'un tanwîn, qui ne s'écrit pas.
  if (bon === 'ن' && fin && !ecrit) return 'tanwin'
  return undefined
}

/** Le bon texte, avec ses voyelles, et ce qu'on a écrit : un résultat par mot du bon texte. */
export function compare(bon: string, ecrit: string): MotCompare[] {
  const signes = bon.normalize('NFC').split(' ')
  const attendus = motsDe(bon)
  const bons = etale(attendus)
  const ecrits = etale(motsDe(ecrit))
  const alifs = new Set(bons.flatMap(({ mot, place }, i) => (place === attendus[mot]!.length - 1 && ALIF_DU_TANWIN.test(signes[mot]!) ? [i] : [])))
  const paires = aligne(bons, ecrits, alifs)

  /** Une lettre de trop va avec le mot de sa voisine : d'abord celle d'avant, si on les a écrites ensemble, sinon celle d'après. */
  const motDe = (at: number): number => {
    const [mien, tien] = paires[at]!
    if (mien) return mien.mot
    const voisin = (pas: number) => {
      for (let k = at + pas; k >= 0 && k < paires.length; k += pas) if (paires[k]![0]) return paires[k]
      return undefined
    }
    const [avant, apres] = [voisin(-1), voisin(1)]
    const ensemble = (paire: typeof avant) => paire?.[1]?.mot === tien!.mot
    return ((ensemble(avant) ? avant : ensemble(apres) ? apres : (avant ?? apres))?.[0]?.mot) ?? 0
  }

  const places = paires.map((_, at) => motDe(at))
  return attendus.map((mot, w) => {
    const ici = paires.filter((_, at) => places[at] === w)
    const derniere = ici.reduce((last, [mien], at) => (mien ? at : last), -1)
    let place = -1
    const ecarts = ici.flatMap(([mien, tien], at): Ecart[] => {
      place = mien?.place ?? place
      if (mien?.lettre === tien?.lettre) return []
      const ecart = { bon: mien?.lettre, ecrit: tien?.lettre }
      return [{ ...ecart, place, piege: piegeDe(ecart, { mot: signes[w]!, fin: mien?.place === mot.length - 1, apres: at > derniere }) }]
    })
    const morceaux = [...new Set(ici.flatMap(([, tien]) => (tien ? [tien.mot] : [])))]
    const avant = paires.filter(([, tien], at) => tien && places[at] === w - 1).at(-1)?.[1]
    const blanc = morceaux.length > 1 ? 'coupe' : avant && morceaux[0] === avant.mot ? 'colle' : undefined
    return { ecrit: ici.map(([, tien]) => tien?.lettre ?? '').join(''), ecarts, ...(blanc ? { blanc } : {}) }
  })
}

/** Tout est écrit comme il faut. */
export const pareil = (mots: MotCompare[]) => mots.every(({ ecarts, blanc }) => !ecarts.length && !blanc)
/** Trop loin du mot pour parler lettre à lettre : mieux vaut le réécouter. */
export const loin = ({ ecrit, ecarts }: MotCompare, bon: string) => !ecrit || ecarts.filter(({ piege }) => !piege).length > Math.max(2, motsDe(bon).join('').length / 2)

/** Ce qu'on dit d'un mot écrit autrement : le piège qui a trompé et son explication, ou la lettre à revoir. */
export interface Remarque {
  /** La place du mot dans la phrase. */
  mot: number
  piege?: Trap
  texte: string
}

const LONGUES = 'اوي'
/** Une lettre à revoir, sans piège dedans. */
function lettreDe({ bon, ecrit, place }: Ecart, mot: string, signes: string, nom: (lettre: string) => string): string {
  if (bon && ecrit) return bon === 'ا' && CHAISES.includes(ecrit) ? 'Ici, l’alif ne porte pas de hamza.' : `Tu as écrit ${ecrit}, *${nom(ecrit)}*. Il fallait ${bon}, *${nom(bon)}*.`
  if (bon) {
    if (bon === 'ا' && mot[place + 1] === 'ل' && place < 2) return 'Il manque l’alif du petit *al*. Il se tait, mais on l’écrit.'
    if (bon === 'ل' && mot[place - 1] === 'ا' && place < 3) return 'Il manque le *lâm* du petit *al*.'
    if (bon === 'و' && !place) return 'Il manque le و du début. *Wa* veut dire « et » : un seul son, mais une lettre, collée au mot.'
    return LONGUES.includes(bon) ? `Il manque ${bon} : une voyelle longue a sa lettre.` : `Il manque ${bon}, *${nom(bon)}*.`
  }
  if (ecrit === mot[place] && signes.includes('\u0651')) return `Un seul ${ecrit} suffit : la shadda double le son, pas la lettre.`
  return LONGUES.includes(ecrit!) ? `Un ${ecrit} de trop : une voyelle courte ne prend pas de place sur la ligne.` : `Un ${ecrit} de trop, *${nom(ecrit!)}*.`
}

/** Ce qu'il faut revoir dans une phrase, dans l'ordre des mots. `entiere` : aucun mot ne s'entend tout seul. */
export function remarquesDe(line: DictationWord[], mots: MotCompare[], nom: (lettre: string) => string, entiere = false): Remarque[] {
  return line.flatMap(({ ar, traps = [] }, mot): Remarque[] => {
    const resultat = mots[mot]!
    const { ecrit, ecarts, blanc } = resultat
    if (!ecrit) return [{ mot, texte: 'Ce mot n’est pas sur ta ligne. Réécoute la phrase, et compte les mots.' }]
    if (loin(resultat, ar)) return [{ mot, texte: `Celui-là t’a échappé. ${entiere ? 'Réécoute la phrase, et cherche-le dedans.' : 'Réécoute-le tout seul, une lettre après l’autre.'}` }]
    const [bon] = motsDe(ar)
    const pris = traps.filter(({ trap }) => ecarts.some(({ piege }) => piege === trap))
    const reste = ecarts.filter(({ piege }) => !pris.some(({ trap }) => trap === piege))
    const textes = [...new Set(reste.map((ecart) => lettreDe(ecart, bon!, ar, nom)))]
    if (blanc === 'coupe') textes.push(ar.startsWith('و') ? 'Pas de blanc ici : وَ se colle au mot suivant.' : 'C’est un seul mot, sans blanc au milieu.')
    if (blanc === 'colle') textes.push('Il manque un blanc devant ce mot.')
    return [
      ...pris.map(({ trap, text }) => ({ mot, piege: trap, texte: trap === 'ta' && ecarts.some((ecart) => ecart.ecrit === 'ه') ? `${text} Sans eux, c’est une autre lettre : ه.` : text })),
      ...(textes.length ? [{ mot, texte: textes.join(' ') }] : []),
    ]
  })
}
