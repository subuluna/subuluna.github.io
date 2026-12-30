/**
 * Le clavier arabe d'un téléphone : celui d'Android, dans sa version libre (AOSP, LatinIME, `rowkeys_arabic1.xml` à `rowkeys_arabic3.xml`,
 * `key_period.xml` et `donottranslate-more-keys.xml` de l'arabe, lus le 29 décembre 2026). Il s'écrit de gauche à droite, comme on le regarde.
 * On n'y montre que ce qui sert ici : les lettres d'autres langues (ڤ, پ, چ, گ), les chiffres et la touche des symboles n'y sont pas.
 */
export const RANGEES: string[][] = [[...'ضصثقفغعهخحج'], [...'شسيبلاتنمكط'], [...'ذءؤرىةوزظد']]

/** Les signes posés sur les lettres, tous sous le point. */
const SIGNES = [...'\u0652\u064D\u064C\u064B\u0651\u0650\u064F\u064E']
/** Le point, à droite de la barre d'espace. */
export const POINT = '.'
/** Ce qu'une touche cache : sur un téléphone, on garde le doigt dessus. */
export const CACHES: Record<string, string[]> = { ا: ['آ', 'ء', 'أ', 'إ', 'ٱ'], ي: ['ئ', 'ى'], ى: ['ئ'], [POINT]: SIGNES }

/** Un signe seul se montre sur un trait de liaison, sinon il n'aurait rien sous lui. */
export const enVue = (touche: string) => (/^\p{M}$/u.test(touche) ? `ـ${touche}` : touche)

/** La touche où se trouve un caractère : lui-même, ou celle qui le cache. */
export const toucheDe = (signe: string): string => (RANGEES.flat().includes(signe) ? signe : (Object.keys(CACHES).find((touche) => CACHES[touche]!.includes(signe)) ?? signe))
