import { useSyncExternalStore } from 'react'

/**
 * Routes par fragment, car GitHub Pages ne sert que des fichiers :
 * - `#/cours/<cours>/` : page du cours (sommaire, objectifs, progression) ;
 * - `#/cours/<cours>/<chapitre>[/lecon|/atelier|/recap|/jeu|/coran]` : lecteur, avec une section facultative ;
 * - `#/mentions-legales` : mentions légales ;
 * - `#/contact` : nous contacter ;
 * - `#bibliotheque`, `#a-propos`… : ancres de l'accueil.
 * Une adresse de cours inconnue mène à une page qui le dit : jamais à la Porte 1 ni à l'accueil sans explication.
 */
export type Section = 'lecon' | 'atelier' | 'recap' | 'jeu' | 'coran'
export type Route =
  | { page: 'home'; anchor: string }
  | { page: 'legal' }
  | { page: 'contact' }
  | { page: 'course'; course: string; filter?: string }
  | { page: 'chapter'; course: string; chapter: number; section?: Section }
  | { page: 'unknown'; hash: string }

/** Le titre de l'accueil, le même que dans `index.html`. */
export const HOME_TITLE = 'Apprendre à lire l’arabe gratuitement | Subuluna'
export const legalHref = '#/mentions-legales'
export const contactHref = '#/contact'
export const courseHref = (course: string): string => `#/cours/${course}/`
export const chapterHref = (course: string, chapter: number, section?: Section): string => `#/cours/${course}/${chapter}${section ? `/${section}` : ''}`

const SECTIONS: Record<string, Section> = {
  lecon: 'lecon',
  lecture: 'lecon',
  atelier: 'atelier',
  recap: 'recap',
  jeu: 'jeu',
  'mini-jeu': 'jeu',
  coran: 'coran',
  revision: 'lecon',
}

const THEMES = /^0\d-(?:coran-et-tajwid|aqida|fiqh|sira-et-histoire|langue-arabe|enfants|autres)$/

export function parseRoute(hash: string): Route {
  let path = hash.replace(/^#/, '')
  try {
    path = decodeURIComponent(path)
  } catch {
    // Séquence mal encodée : on garde l'adresse telle quelle.
  }
  if (!/^\/|^cours(?:\/|$)/.test(path)) return { page: 'home', anchor: path }
  // Le dossier du thème (`cours/05-langue-arabe/lire-l-arabe`) est facultatif.
  const parts = path.split(/[?&]/)[0]!.toLowerCase().split('/').filter((part) => part && !THEMES.test(part))
  const [root, course, chapter, section, ...rest] = parts
  if (!root) return { page: 'home', anchor: '' }
  if (root === 'mentions-legales' && !course) return { page: 'legal' }
  if (root === 'contact' && !course) return { page: 'contact' }
  if (root !== 'cours') return ['accueil', 'chemins', 'bibliotheque', 'a-propos'].includes(root) && !course ? { page: 'home', anchor: root } : { page: 'unknown', hash }
  if (!course) return { page: 'home', anchor: 'bibliotheque' }
  if (!chapter || chapter === 'index' || chapter === 'sommaire') return { page: 'course', course, filter: hash.match(/[?&]type=([\w-]+)/)?.[1] }
  // `3`, `03`, `porte-3`, `chapitre-3` ou l'ancien nom de fichier `03-lettres-kaf…`.
  const number = chapter.match(/^(?:porte-|chapitre-)?0*(\d+)(?:-.*)?$/)
  if (!number || rest.length) return { page: 'unknown', hash }
  return { page: 'chapter', course, chapter: Number(number[1]), section: section ? SECTIONS[section] : undefined }
}

const subscribe = (notify: () => void) => {
  addEventListener('hashchange', notify)
  return () => removeEventListener('hashchange', notify)
}

export const useRoute = (): Route => parseRoute(useSyncExternalStore(subscribe, () => location.hash))

/** Fait défiler jusqu'à une section du lecteur sans toucher au fragment (qui porte la route). */
export function goToSection(id: string) {
  const target = document.getElementById(id)
  target?.scrollIntoView({ behavior: 'smooth' })
  target?.focus({ preventScroll: true })
}
