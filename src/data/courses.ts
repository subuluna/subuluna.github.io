/**
 * Accès aux cours générés par `npm run lessons` dans src/data/courses/.
 * Les index sont chargés avec le site, les chapitres à la demande.
 */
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
}

export const courses = Object.values(import.meta.glob<Course>('./courses/*/index.json', { eager: true, import: 'default' }))

const chapterFiles = import.meta.glob<Chapter>('./courses/*/[0-9]*.json', { import: 'default' })

export const loadChapter = (course: string, n: number): Promise<Chapter> => {
  const load = chapterFiles[`./courses/${course}/${String(n).padStart(2, '0')}.json`]
  return load ? load() : Promise.reject(new Error(`Chapitre introuvable : ${course}/${n}`))
}

const byBook = new Map(courses.map((course) => [course.bookId, course]))
export const courseOf = (book: Book): Course | undefined => byBook.get(book.id)
export const bookOf = (course: Course): Book | undefined => books.find((book) => book.id === course.bookId)

export const availableBooks = books.filter(courseOf)

export const stats = {
  courses: availableBooks.length,
  chapters: courses.reduce((total, course) => total + course.chapters.length, 0),
  books: books.length,
  themes: new Set(books.map((book) => book.theme)).size,
}
