import { useSyncExternalStore } from 'react'

/**
 * Routes par fragment, car GitHub Pages ne sert que des fichiers :
 * `#/cours/<cours>/<chapitre>` ouvre le lecteur, tout autre fragment est une ancre de l'accueil.
 */
export type Route = { page: 'home'; anchor: string } | { page: 'chapter'; course: string; chapter: number }

export const chapterHref = (course: string, chapter: number): string => `#/cours/${course}/${chapter}`

export function parseRoute(hash: string): Route {
  const match = hash.match(/^#\/cours\/([\w-]+)\/(\d+)$/)
  return match ? { page: 'chapter', course: match[1]!, chapter: Number(match[2]) } : { page: 'home', anchor: hash.slice(1) }
}

const subscribe = (notify: () => void) => {
  addEventListener('hashchange', notify)
  return () => removeEventListener('hashchange', notify)
}

export const useRoute = (): Route => parseRoute(useSyncExternalStore(subscribe, () => location.hash))
