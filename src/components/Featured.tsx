import { Eye } from 'lucide-react'
import type { Book } from '../data/catalog'
import { availableBooks } from '../data/courses'
import { plural } from '../lib/text'
import { BookCover } from './BookCover'
import { CourseProgress, ghostButton, Reveal, SectionHeading, StartButton, StatusBadge } from './ui'

export function Featured({ onPreview }: { onPreview: (book: Book) => void }) {
  return (
    <section id="a-la-une" className="shell py-20 md:py-28">
      <SectionHeading title="À la une">Des leçons à lire, des cartes mémoire et des QCM à chaque chapitre. Votre progression reste sur cet appareil.</SectionHeading>
      <div className="grid gap-6 lg:grid-cols-2">
        {availableBooks.map((book, index) => (
          <Reveal key={book.id} delay={index * 0.1} className="h-full">
            <article className="book-hover glass flex h-full flex-col gap-8 rounded-2xl p-6 sm:flex-row sm:p-8">
              <BookCover book={book} className="w-40 shrink-0 self-center sm:w-44 sm:self-start" />
              <div className="flex flex-1 flex-col">
                <StatusBadge book={book} />
                <h3 className="mt-4 font-serif text-3xl leading-tight font-semibold">{book.title}</h3>
                <p className="mt-2 text-sm text-slate-soft">
                  {plural(book.chapters, 'chapitre')}
                </p>
                <p className="mt-4 mb-6 line-clamp-4 text-sm leading-relaxed text-slate-soft">{book.description}</p>
                <CourseProgress book={book} className="mb-6" />
                <div className="mt-auto flex flex-wrap gap-3">
                  <StartButton book={book} />
                  <button type="button" onClick={() => onPreview(book)} className={ghostButton} aria-label={`Aperçu rapide de « ${book.title} »`}>
                    <Eye size={17} aria-hidden />
                    Aperçu rapide
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
