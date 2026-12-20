/** Minuscules, sans accents ni signes de translittération : « tajwid » trouve « Tajwîd ». */
export const normalize = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\p{M}ʿʾ]/gu, '')
    .replace(/[’']/g, ' ')
    .toLowerCase()

export const plural = (count: number, word: string): string => `${count} ${word}${count > 1 ? 's' : ''}`

export const formatDate = (iso: string): string =>
  new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso))
