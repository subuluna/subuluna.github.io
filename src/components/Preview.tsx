import { X } from 'lucide-react'
import { useState } from 'react'
import { themeOf, type Book } from '../data/catalog'
import { courseOf } from '../data/courses'
import { chapterHref } from '../lib/route'
import { formatDate } from '../lib/text'
import { BookCover } from './BookCover'
import { Dialog } from './Dialog'
import { StartButton, StatusBadge } from './ui'

export function Preview({ book, onClose }: { book: Book | null; onClose: () => void }) {
  // Garde le dernier manuel affiché pendant le fondu de fermeture.
  const [shown, setShown] = useState(book)
  if (book && book !== shown) setShown(book)

  return (
    <Dialog
      open={book !== null}
      onClose={onClose}
      label={shown ? `Aperçu de « ${shown.title} »` : 'Aperçu'}
      className="m-auto max-h-[min(90dvh,48rem)] w-[min(94vw,56rem)] max-w-none overflow-y-auto rounded-2xl border border-gold/25 bg-ink"
    >
      {shown && <Content book={shown} onClose={onClose} />}
    </Dialog>
  )
}

function Content({ book, onClose }: { book: Book; onClose: () => void }) {
  const course = courseOf(book)
  const facts = [
    ['Thème', themeOf(book).label],
    ['Public', book.audience],
    ['Chapitres', book.chapters],
    ...(course ? [['Validé le', formatDate(course.validatedOn)]] : []),
  ]
  return (
    <div className="relative grid gap-8 p-6 sm:p-10 md:grid-cols-[13rem_1fr]">
      <button type="button" onClick={onClose} aria-label="Fermer l’aperçu" className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full text-slate-soft hover:text-gold-light">
        <X aria-hidden />
      </button>
      <BookCover book={book} className="mx-auto w-36 self-start md:w-full" />
      <div>
        <StatusBadge book={book} />
        <h2 className="mt-4 font-serif text-4xl leading-tight font-semibold">{book.title}</h2>
        <p className="mt-1 text-gold-light">{book.subtitle}</p>
        <p className="mt-5 leading-relaxed text-slate-soft">{book.description}</p>
        {course && (
          <>
            <h3 className="mt-7 font-serif text-2xl font-semibold">Chapitres</h3>
            <ol className="mt-3 max-h-64 overflow-y-auto rounded-xl border border-gold/15 text-sm">
              {course.chapters.map((chapter) => (
                <li key={chapter.n} className="border-b border-gold/10 last:border-0">
                  <a href={chapterHref(course.slug, chapter.n)} onClick={onClose} className="block px-4 py-2.5 transition-colors hover:text-gold-light">
                    {chapter.n}. {chapter.title}
                  </a>
                </li>
              ))}
            </ol>
          </>
        )}
        <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-4 border-t border-gold/15 pt-5 text-sm">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-slate-soft">{label}</dt>
              <dd className="mt-0.5 first-letter:uppercase">{value}</dd>
            </div>
          ))}
        </dl>
        {course && (
          <p className="mt-6 text-sm leading-relaxed text-slate-soft">
            Validation éditoriale par le responsable du projet. Elle ne remplace pas la relecture d’un spécialiste.
          </p>
        )}
        <div onClick={onClose} className="mt-6">
          <StartButton book={book} />
        </div>
      </div>
    </div>
  )
}
