/**
 * Accès aux cours générés par `npm run lessons` dans src/data/courses/.
 * Les index sont chargés avec le site, les chapitres à la demande. Le site public n'a que les cours ouverts (vite.config.ts).
 */
import { chapterFiles, courses as written, doorBook } from 'virtual:courses'
import { ADVENTURE_COURSE } from './adventures'
import { books, type Book } from './catalog'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }

export interface Section {
  title: string
  level: number
  blocks: Block[]
}

export interface Flashcard {
  term: string
  ar: string
  fr: string
}

export interface Question {
  /** `sens` : arabe → français. `arabe` : français → arabe. `lecture` : translittération → arabe. */
  kind: 'sens' | 'arabe' | 'lecture'
  prompt: string
  choices: string[]
  answer: number
}

export interface Chapter {
  n: number
  slug: string
  title: string
  summary: string
  sections: Section[]
  examples: { ar: string; tr: string; fr: string }[]
  vocabulary: Flashcard[]
  keyPoints: string[]
  cards: Flashcard[]
  quiz: Question[]
}

export interface Course {
  slug: string
  bookId: string
  /** Date de validation éditoriale, AAAA-MM-JJ. */
  validatedOn: string
  chapters: { n: number; title: string; cards: number; quiz: number }[]
  /** Nombre de chapitres du cours entier, quand le site n'en ouvre encore que les premiers (`CHAPITRES_EN_LIGNE`, vite.config.ts). */
  total?: number
}

/**
 * Depuis la onzième, une porte de « Lire l'arabe » n'existe que comme livre (`src/data/portes/`) : aucune fiche leçon ne la précède.
 * Elle prend sa place à la suite des autres, partout où le site compte les chapitres.
 */
const doorsAlone = doorBook.filter(({ n }) => !written.some(({ slug, chapters }) => slug === ADVENTURE_COURSE && chapters.some((chapter) => chapter.n === n)))
export const courses: Course[] = written.map((course) =>
  course.slug === ADVENTURE_COURSE && doorsAlone.length ? { ...course, chapters: [...course.chapters, ...doorsAlone.map(({ n, title }) => ({ n, title, cards: 0, quiz: 0 }))] } : course,
)

export const loadChapter = (course: string, n: number): Promise<Chapter> => {
  const load = chapterFiles[`/src/data/courses/${course}/${String(n).padStart(2, '0')}.json`]
  if (load) return load()
  const door = course === ADVENTURE_COURSE ? doorsAlone.find((item) => item.n === n) : undefined
  // Tout ce qu'une fiche apporterait, son livre le dit lui-même.
  if (door) return Promise.resolve({ n, slug: `porte-${n}`, title: door.title, summary: door.summary, sections: [], examples: [], vocabulary: [], keyPoints: [], cards: [], quiz: [] })
  return Promise.reject(new Error(`Chapitre introuvable : ${course}/${n}`))
}

const byBook = new Map(courses.map((course) => [course.bookId, course]))
export const courseOf = (book: Book): Course | undefined => byBook.get(book.id)
export const bookOf = (course: Course): Book | undefined => books.find((book) => book.id === course.bookId)

/** « Lire l'arabe » s'ouvre porte par porte ; les autres cours ont des chapitres. */
export const nounOf = (slug?: string) => (slug === ADVENTURE_COURSE ? 'porte' : 'chapitre')
/** Un cours ouvert compte ce qu'il montre vraiment ; un livre à venir, ce qu'annonce le catalogue. */
export const lengthOf = (book: Book): number => courseOf(book)?.chapters.length ?? book.chapters

export const availableBooks = books.filter(courseOf)

export const stats = {
  courses: availableBooks.length,
  chapters: courses.reduce((total, course) => total + course.chapters.length, 0),
  books: books.length,
  themes: new Set(books.map((book) => book.theme)).size,
}
