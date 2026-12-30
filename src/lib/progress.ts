import { useSyncExternalStore } from 'react'
import type { Course } from '../data/courses'

/** `tout` : tout est vocalisé ; `allege` : shadda et tanwîn seulement ; `sans` : aucune voyelle, comme dans un livre. */
export type Density = 'tout' | 'allege' | 'sans'

/** Progression et réglages de lecture, gardés dans ce navigateur seulement. */
export interface Store {
  /** Chapitres terminés, par cours. */
  done: Record<string, number[]>
  /** Dernier chapitre ouvert, par cours. */
  last: Record<string, number>
  /** Meilleur score au QCM en pourcentage, par « cours/chapitre ». */
  best: Record<string, number>
  /** Densité des voyelles dans les leçons. */
  density: Density
  translit: boolean
  /** Taille de l'arabe, de 0 à ARABIC_SIZES.length - 1. */
  size: number
  /** Étoiles gagnées au mini-jeu (0 à 3), par « cours/chapitre ». */
  stars: Record<string, number>
  /** Mode Nuit. */
  night: boolean
  /** Marque-page des chapitres écrits comme un livre, par « cours/chapitre » ; et par « cours/chapitre/page », les cases qu'on y a cochées. */
  marks: Record<string, number>
}

export const ARABIC_SIZES = [1.15, 1.35, 1.6, 1.9, 2.3]

const KEY = 'subuluna:v1'
const empty: Store = { done: {}, last: {}, best: {}, density: 'tout', translit: true, size: 1, stars: {}, night: false, marks: {} }

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const entries = <T>(value: unknown, valid: (item: unknown) => item is T): Record<string, T> =>
  isRecord(value) ? Object.fromEntries(Object.entries(value).filter((entry): entry is [string, T] => valid(entry[1]))) : {}
const isNumber = (value: unknown): value is number => Number.isInteger(value)
const isNumbers = (value: unknown): value is number[] => Array.isArray(value) && value.every(isNumber)

function load(): Store {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (!isRecord(saved)) return empty
    return {
      done: entries(saved.done, isNumbers),
      last: entries(saved.last, isNumber),
      best: entries(saved.best, isNumber),
      // Ancien réglage « Voyelles » coupé : on retrouve le même affichage.
      density: saved.density === 'allege' || saved.density === 'sans' ? saved.density : saved.density === undefined && saved.vowels === false ? 'sans' : 'tout',
      translit: saved.translit !== false,
      size: isNumber(saved.size) && saved.size >= 0 && saved.size < ARABIC_SIZES.length ? saved.size : empty.size,
      stars: entries(saved.stars, isNumber),
      night: saved.night === true,
      marks: entries(saved.marks, isNumber),
    }
  } catch {
    return empty // stockage bloqué ou illisible
  }
}

let store = load()
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((listener) => listener())

// Un autre onglet a avancé : on reprend son état.
addEventListener('storage', (event) => {
  if (event.key === KEY || event.key === null) {
    store = load()
    emit()
  }
})

export function update(change: (current: Store) => Partial<Store>) {
  store = { ...store, ...change(store) }
  try {
    localStorage.setItem(KEY, JSON.stringify(store))
  } catch {
    // Navigation privée ou quota : la progression vaut pour cette visite.
  }
  emit()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const useProgress = (): Store => useSyncExternalStore(subscribe, () => store, () => store)

export const setDone = (course: string, chapter: number, done: boolean) =>
  update(({ done: all }) => {
    const others = (all[course] ?? []).filter((n) => n !== chapter)
    return { done: { ...all, [course]: done ? [...others, chapter] : others } }
  })

export const setLast = (course: string, chapter: number) => update(({ last }) => ({ last: { ...last, [course]: chapter } }))

export const setMark = (course: string, chapter: number, page: number) => update(({ marks }) => ({ marks: { ...marks, [`${course}/${chapter}`]: page } }))

/** Des cases qu'on coche soi-même, dans la page d'une porte : un seul nombre, une case par chiffre en base deux, rangé avec les marque-pages. */
export function useTicks(course: string, chapter: number, page: string) {
  const key = `${course}/${chapter}/${page}`
  const ticks = useProgress().marks[key] ?? 0
  return {
    has: (i: number) => Boolean(ticks & (1 << i)),
    tick: (i: number, on: boolean) => update(({ marks }) => ({ marks: { ...marks, [key]: on ? (marks[key] ?? 0) | (1 << i) : (marks[key] ?? 0) & ~(1 << i) } })),
  }
}

export const saveScore = (course: string, chapter: number, percent: number) =>
  update(({ best }) => {
    const key = `${course}/${chapter}`
    return { best: { ...best, [key]: Math.max(best[key] ?? 0, percent) } }
  })

/** Garde le meilleur nombre d'étoiles ; trois étoiles ouvrent la porte et terminent le chapitre. */
export const saveStars = (course: string, chapter: number, count: number) =>
  update(({ stars, done }) => {
    const key = `${course}/${chapter}`
    const others = (done[course] ?? []).filter((n) => n !== chapter)
    const finished = count >= 2 || (done[course] ?? []).includes(chapter)
    return {
      stars: { ...stars, [key]: Math.max(stars[key] ?? 0, Math.min(3, count)) },
      done: { ...done, [course]: finished ? [...others, chapter] : others },
    }
  })

export const resetCourse = (course: string) =>
  update(({ done, last, best, stars, marks }) => {
    const without = <T>(all: Record<string, T>) => Object.fromEntries(Object.entries(all).filter(([key]) => key !== course && !key.startsWith(`${course}/`)))
    return { done: without(done), last: without(last), best: without(best), stars: without(stars), marks: without(marks) }
  })

/** Étoiles d'un cours : total gagné et maximum possible. */
export function starsOf(store: Store, course: Course) {
  const earned = course.chapters.reduce((sum, chapter) => sum + (store.stars[`${course.slug}/${chapter.n}`] ?? 0), 0)
  return { earned, max: course.chapters.length * 3 }
}

/** Avancement d'un cours et chapitre où reprendre. */
export function progressOf(store: Store, course: Course) {
  const numbers = course.chapters.map((chapter) => chapter.n)
  const done = new Set((store.done[course.slug] ?? []).filter((n) => numbers.includes(n)))
  const last = store.last[course.slug]
  const started = done.size > 0 || last !== undefined
  // Le dernier chapitre ouvert, sauf s'il est terminé : alors le premier qui reste à faire.
  const resume = last !== undefined && numbers.includes(last) && !done.has(last) ? last : (numbers.find((n) => !done.has(n)) ?? numbers[0] ?? 1)
  return { done, started, resume, percent: Math.round((done.size / Math.max(1, numbers.length)) * 100) }
}
