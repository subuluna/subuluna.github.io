/**
 * Atelier d'une lettre : syllabes, durée et point d'articulation.
 *
 * Les syllabes se construisent par règle, la même pour toutes les lettres (leçon 1 du manuel). La hamza suit
 * les graphies de la leçon 5 : أَ إِ أُ, puis آ إِي أُو. `npm run doors` les compare aux syllabes de la source validée.
 *
 * Références phonétiques :
 * - madd ṭabîʿî : alif, wâw ou yâʾ de prolongation, tenu deux temps (ḥarakatân) contre un pour la voyelle courte
 *   https://surahquran.com/Tajweed/mad-asli-en.html · https://qul.tarteel.ai/tajweed_rule/madda_normal
 * - makhârij : https://surahquran.com/Tajweed/capital-letter-exits-en.html
 * - tafkhîm (خ ص ض غ ط ق ظ, et râʾ avec fatḥa ou ḍamma) :
 *   https://surahquran.com/Tajweed/tafkheem-en.html · https://surahquran.com/Tajweed/ahkam-alraa-en.html
 * - en parole ordinaire, la voyelle longue dure de 1,5 à plus de 2 fois la courte :
 *   https://acoustics.ippt.pan.pl/index.php/aa/article/view/3569
 */
import type { Glyph, Letter } from './adventures'

export type VowelFamily = 'fatha' | 'kasra' | 'damma'
export type VowelKind = 'courte' | 'longue' | 'tanwin'

export interface Syllable extends Glyph {
  family: VowelFamily
  kind: VowelKind
  /** Nom du signe, en translittération. */
  sign: string
  /** Où le trouver, dit simplement. */
  look: string
  /** Durée de la voyelle, en temps (ḥarakât). */
  beats: 1 | 2
  /** Nom du fichier audio, dans le dossier de la lettre. */
  file: string
}

interface Rule {
  family: VowelFamily
  kind: VowelKind
  mark: string
  tr: string
  sign: string
  look: string
}

const RULES: Rule[] = [
  { family: 'fatha', kind: 'courte', mark: '\u064E', tr: 'a', sign: 'fatḥa', look: 'un petit trait au-dessus' },
  { family: 'kasra', kind: 'courte', mark: '\u0650', tr: 'i', sign: 'kasra', look: 'un petit trait en dessous' },
  { family: 'damma', kind: 'courte', mark: '\u064F', tr: 'u', sign: 'ḍamma', look: 'une petite boucle au-dessus' },
  { family: 'fatha', kind: 'longue', mark: '\u064Eا', tr: 'â', sign: 'fatḥa + alif', look: 'un trait au-dessus, puis un alif ا' },
  { family: 'kasra', kind: 'longue', mark: '\u0650ي', tr: 'î', sign: 'kasra + yâʾ', look: 'un trait en dessous, puis un yâʾ ي' },
  { family: 'damma', kind: 'longue', mark: '\u064Fو', tr: 'û', sign: 'ḍamma + wâw', look: 'une boucle au-dessus, puis un wâw و' },
  { family: 'fatha', kind: 'tanwin', mark: '\u064B', tr: 'an', sign: 'fatḥatân', look: 'deux petits traits au-dessus' },
  { family: 'kasra', kind: 'tanwin', mark: '\u064D', tr: 'in', sign: 'kasratân', look: 'deux petits traits en dessous' },
  { family: 'damma', kind: 'tanwin', mark: '\u064C', tr: 'un', sign: 'ḍammatân', look: 'une double boucle au-dessus' },
]

export const VOWEL_GROUPS: { kind: VowelKind; label: string; hint: string }[] = [
  { kind: 'courte', label: 'Voyelles courtes', hint: '1 temps : un son bref' },
  { kind: 'longue', label: 'Voyelles longues', hint: '2 temps : on allonge le son' },
  { kind: 'tanwin', label: 'Tanwîn', hint: 'on ajoute un « n » à la fin' },
]

/** Graphies de la hamza qui ne suivent pas la règle « lettre + signe » (leçon 5). */
const HAMZA: Record<string, { ar: string; look: string }> = {
  a: { ar: 'أَ', look: 'la hamza au-dessus de l’alif, avec un trait' },
  i: { ar: 'إِ', look: 'la hamza sous l’alif, avec un trait en dessous' },
  u: { ar: 'أُ', look: 'la hamza au-dessus de l’alif, avec une boucle' },
  â: { ar: 'آ', look: 'un alif avec une petite vague au-dessus' },
  î: { ar: 'إِي', look: 'la hamza sous l’alif, puis un yâʾ ي' },
  û: { ar: 'أُو', look: 'la hamza et sa boucle, puis un wâw و' },
}

const FILES: Record<string, string> = { â: 'aa', î: 'ii', û: 'uu' }

/** Les neuf syllabes d'une lettre : trois courtes, trois longues, trois tanwîn. */
export function syllablesOf(letter: Pick<Letter, 'ar' | 'sound'>): Syllable[] {
  return RULES.map((rule) => {
    const special = letter.ar === 'ء' ? HAMZA[rule.tr] : undefined
    return {
      ar: special?.ar ?? letter.ar + rule.mark,
      tr: letter.sound + rule.tr,
      family: rule.family,
      kind: rule.kind,
      sign: rule.kind === 'longue' && special && rule.tr === 'â' ? 'alif madda' : rule.sign,
      look: special?.look ?? rule.look,
      beats: rule.kind === 'longue' ? 2 : 1,
      file: FILES[rule.tr] ?? rule.tr,
    }
  })
}

export interface Phonetics {
  /** Dossier des pistes de la lettre : `public/audio/lettres/<dir>/`. */
  dir: string
  /** Nom vocalisé, tel que la voix de secours doit le dire. */
  spoken: string
  /** Point d'articulation (makhraj), dit simplement. */
  makhraj: string
  /** Lettre emphatique (tafkhîm) : toujours, ou selon la voyelle pour le râʾ. */
  heavy?: 'toujours' | 'a-u'
}

export const PHONETICS: Record<string, Phonetics> = {
  ب: { dir: 'ba', spoken: 'بَاء', makhraj: 'Les deux lèvres se ferment.' },
  ت: { dir: 'ta', spoken: 'تَاء', makhraj: 'Le bout de la langue touche la base des dents du haut.' },
  د: { dir: 'dal', spoken: 'دَال', makhraj: 'Le bout de la langue touche la base des dents du haut.' },
  ر: { dir: 'ra', spoken: 'رَاء', makhraj: 'Le bout de la langue vibre près des gencives du haut.', heavy: 'a-u' },
  ك: { dir: 'kaf', spoken: 'كَاف', makhraj: 'Le fond de la langue touche le palais, un peu plus en avant que le qâf.' },
  س: { dir: 'sin', spoken: 'سِين', makhraj: 'Le bout de la langue reste derrière les dents : l’air siffle.' },
  ل: { dir: 'lam', spoken: 'لَام', makhraj: 'Le bord de la langue touche les gencives du haut.' },
  ج: { dir: 'jim', spoken: 'جِيم', makhraj: 'Le milieu de la langue monte contre le palais.' },
  م: { dir: 'mim', spoken: 'مِيم', makhraj: 'Les deux lèvres se ferment, le son passe par le nez.' },
  ح: { dir: 'hha', spoken: 'حَاء', makhraj: 'Le souffle sort du milieu de la gorge.' },
  خ: { dir: 'kha', spoken: 'خَاء', makhraj: 'Le son frotte en haut de la gorge.', heavy: 'toujours' },
  ء: { dir: 'hamza', spoken: 'هَمْزَة', makhraj: 'Tout au fond de la gorge, le son se bloque puis repart.' },
  و: { dir: 'waw', spoken: 'وَاو', makhraj: 'Les deux lèvres s’arrondissent.' },
  ي: { dir: 'ya', spoken: 'يَاء', makhraj: 'Le milieu de la langue monte vers le palais.' },
  ن: { dir: 'nun', spoken: 'نُون', makhraj: 'Le bout de la langue touche les gencives du haut, le son passe par le nez.' },
  ث: { dir: 'tha', spoken: 'ثَاء', makhraj: 'Le bout de la langue sort un peu entre les dents.' },
  ق: { dir: 'qaf', spoken: 'قَاف', makhraj: 'Tout au fond de la langue, contre le fond du palais.', heavy: 'toujours' },
  ه: { dir: 'ha', spoken: 'هَاء', makhraj: 'Le souffle sort du fond de la gorge.' },
  ش: { dir: 'shin', spoken: 'شِين', makhraj: 'Le milieu de la langue monte, l’air se répand dans la bouche.' },
  ف: { dir: 'fa', spoken: 'فَاء', makhraj: 'Les dents du haut touchent la lèvre du bas.' },
  ز: { dir: 'zay', spoken: 'زَاي', makhraj: 'Comme le sîn, mais la voix vibre.' },
  ط: { dir: 'tta', spoken: 'طَاء', makhraj: 'Comme le tâʾ, avec le fond de la langue relevé.', heavy: 'toujours' },
  ع: { dir: 'ayn', spoken: 'عَيْن', makhraj: 'La voix se serre au milieu de la gorge.' },
  غ: { dir: 'ghayn', spoken: 'غَيْن', makhraj: 'La voix frotte en haut de la gorge.', heavy: 'toujours' },
  ذ: { dir: 'dhal', spoken: 'ذَال', makhraj: 'Le bout de la langue sort un peu entre les dents, et la voix vibre.' },
  ص: { dir: 'sad', spoken: 'صَاد', makhraj: 'Comme le sîn, avec le fond de la langue relevé.', heavy: 'toujours' },
  ض: { dir: 'dad', spoken: 'ضَاد', makhraj: 'Le bord de la langue appuie contre les dents du fond, en haut.', heavy: 'toujours' },
  ظ: { dir: 'zza', spoken: 'ظَاء', makhraj: 'Comme le dhâl, avec le fond de la langue relevé.', heavy: 'toujours' },
}

/** La syllabe se dit-elle « bouche pleine » (tafkhîm) ? */
export const isHeavy = (letter: string, family: VowelFamily): boolean => {
  const heavy = PHONETICS[letter]?.heavy
  return heavy === 'toujours' || (heavy === 'a-u' && family !== 'kasra')
}

/** Consonne neutre pour montrer une voyelle seule : `ـَا`, `ـِي`, `ـُو`. */
export const onTatweel = (syllable: Syllable): string => `ـ${RULES.find((rule) => rule.kind === syllable.kind && rule.family === syllable.family)!.mark}`

/** Lettres de même forme, que seuls les points distinguent. */
const SISTERS = ['بتث', 'جحخ', 'دذ', 'رز', 'سش', 'صض', 'طظ', 'عغ', 'فق']
export const sistersOf = (letter: string): string[] => [...(SISTERS.find((family) => family.includes(letter)) ?? '')].filter((other) => other !== letter)

/** Sons proches pour une oreille francophone, à comparer deux à deux. */
const CLOSE = ['سص', 'تط', 'دض', 'ذظ', 'هح', 'حخ', 'ءع', 'كق', 'سث', 'زذ', 'رغ', 'خغ']
export const closeSounds = (letter: string): string[] => CLOSE.filter((pair) => pair.includes(letter)).map((pair) => pair.replace(letter, ''))
