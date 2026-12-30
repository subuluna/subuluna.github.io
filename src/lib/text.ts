/** Minuscules, sans accents ni signes de translittération : « tajwid » trouve « Tajwîd ». */
export const normalize = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\p{M}ʿʾ]/gu, '')
    .replace(/[’']/g, ' ')
    .toLowerCase()

export const plural = (count: number, word: string): string => `${count} ${word}${count > 1 ? 's' : ''}`

/** Un petit nombre en toutes lettres, au féminin : « les onze portes ». */
export const inWords = (count: number): string =>
  ['zéro', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'][count] ?? String(count)

export const formatDate = (iso: string): string =>
  new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso))

/**
 * Les leçons viennent de cours oraux : on retire les tournures de compte rendu
 * (« l'enseignant explique que… », « réponse non transcrite ») pour parler directement à l'élève.
 * Les phrases de dialogue (« le bureau de l'enseignant ») ne sont pas touchées : seul un verbe de cours déclenche la réécriture.
 */
const TEACHER_VERBS =
  'expliquera|explique|précise|présente|rappelle|conseille|recommande|lit|demande|insiste|ajoute|indique|souligne|interroge|ouvre|termine|commence|passe|propose|montre|donne|signale|note|corrige|fait|revient|reprend|traitera|traite|applique|poursuit|annonce|cite|compare|insiste|attire|résume|enchaîne|aborde|conclut|invite|reconnaît|ne se souvient'
const SPEAKER = String.raw`(?:l[’']intervenant|l[’']enseignant|le cheikh|l[’']orateur)`
const narration = new RegExp(String.raw`\b${SPEAKER}\s+((?:(?:les|le|la|l[’']|leur|lui|y|en|se|s[’'])\s*)?(?:${TEACHER_VERBS})\b)`, 'giu')

export function cleanLesson(text: string): string {
  return (
    text
      // Parenthèses de transcription : « (réponse non transcrite) », « (mot mal transcrit) ».
      .replace(/\s*\((?:[^()]*?)\btranscri\w*\b[^()]*\)/giu, (match) => (/réponse/iu.test(match) ? ' (à toi de répondre !)' : ''))
      // Phrases qui ne parlent que de la transcription : on les retire.
      .replace(/[^.!?]*\b(?:transcri\w*|fragments?)\b[^.!?]*[.!?]\s*/giu, (sentence) => (/transcri|fragments transcrits/iu.test(sentence) ? '' : sentence))
      .replace(new RegExp(String.raw`,?\s*selon l[’']image de ${SPEAKER}`, 'giu'), ' : c’est une image')
      .replace(new RegExp(String.raw`,?\s*selon ${SPEAKER}\s*,?`, 'giu'), ' ')
      // « L'enseignant explique que X » : on garde X, dit directement.
      .replace(new RegExp(String.raw`(^|[.!?]\s+)${SPEAKER}\s+(?:explique|précise|rappelle|indique|souligne|note|signale|ajoute)\s+qu(?:e\s+|[’'])(\p{L})`, 'giu'), (_, start: string, first: string) => start + first.toUpperCase())
      .replace(new RegExp(String.raw`\b(Remarques?|Explication|Proposition|Conseils?) de ${SPEAKER}`, 'giu'), '$1')
      .replace(narration, (_, verb: string) => `on ${verb}`)
      .replace(/\bque on\b/giu, 'qu’on')
      .replace(/(^|[.!?:]\s+)on\b/gu, '$1On')
      .replace(/\bIl termine\b/gu, 'On termine')
      .replace(/\s{2,}/g, ' ')
      .replace(/\s+([,.)])/g, '$1')
      .trim()
  )
}
