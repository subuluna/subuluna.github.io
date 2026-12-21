import { useSyncExternalStore } from 'react'

/**
 * Routes par fragment, car GitHub Pages ne sert que des fichiers :
 * `#/cours/<cours>/<chapitre>[/atelier|/jeu]` ouvre le lecteur (et, si précisé, l'atelier ou le mini-jeu),
 * tout autre fragment est une ancre de l'accueil.
 */
export type Section = 'atelier' | 'jeu'
export type Route = { page: 'home'; anchor: string } | { page: 'chapter'; course: string; chapter: number; section?: Section }

export const chapterHref = (course: string, chapter: number, section?: Section): string => `#/cours/${course}/${chapter}${section ? `/${section}` : ''}`

export function parseRoute(hash: string): Route {
  const match = hash.match(/^#\/cours\/([\w-]+)\/(\d+)(?:\/(atelier|jeu))?$/)
  return match ? { page: 'chapter', course: match[1]!, chapter: Number(match[2]), section: match[3] as Section | undefined } : { page: 'home', anchor: hash.slice(1) }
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
