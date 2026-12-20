import { Search } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { books, themeOf, themes, type Book, type ThemeId } from '../data/catalog'
import { courseOf, stats } from '../data/courses'
import { normalize, plural } from '../lib/text'
import { BookCover } from './BookCover'
import { Chip, CourseProgress, ghostButton, SectionHeading, StartButton, StatusBadge } from './ui'

type Status = 'tous' | 'disponibles' | 'relecture'

const PAGE = 12
const statuses: [Status, string][] = [
  ['tous', 'Tous'],
  ['disponibles', 'Disponibles'],
  ['relecture', 'En relecture'],
]
const searchIndex = new Map(
  books.map((book) => [book.id, normalize([book.title, book.subtitle, themeOf(book).label, book.audience, book.description, ...(courseOf(book)?.chapters.map((chapter) => chapter.title) ?? [])].join(' '))]),
)

export function Library({ onPreview }: { onPreview: (book: Book) => void }) {
  const [theme, setTheme] = useState<ThemeId | 'tous'>('tous')
  const [status, setStatus] = useState<Status>('tous')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE)

  const results = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean)
    return books.filter(
      (book) =>
        (theme === 'tous' || book.theme === theme) &&
        (status === 'tous' || (courseOf(book) !== undefined) === (status === 'disponibles')) &&
        words.every((word) => searchIndex.get(book.id)!.includes(word)),
    )
  }, [theme, status, query])

  const filter = (apply: () => void) => {
    apply()
    setLimit(PAGE)
  }
  const reset = () =>
    filter(() => {
      setTheme('tous')
      setStatus('tous')
      setQuery('')
    })

  return (
    <section id="bibliotheque" className="border-y border-gold/10 bg-night/50 py-20 md:py-28">
      <div className="shell">
        <SectionHeading title="La bibliothèque">
          {stats.books} manuels en {stats.themes} thèmes. Chacun devient un cours interactif dès qu’il est validé.
        </SectionHeading>

        <div className="mb-8 space-y-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative block w-full lg:max-w-md">
              <span className="sr-only">Rechercher un manuel</span>
              <Search size={18} aria-hidden className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-soft" />
              <input
                type="search"
                value={query}
                onChange={(event) => filter(() => setQuery(event.target.value))}
                placeholder="Titre, thème ou mot-clé"
                className="h-12 w-full rounded-full border border-gold/20 bg-panel/70 pr-4 pl-11 text-base placeholder:text-slate-soft"
              />
            </label>
            <div role="group" aria-label="Filtrer par statut" className="flex flex-wrap gap-2">
              {statuses.map(([id, label]) => (
                <Chip key={id} active={status === id} onClick={() => filter(() => setStatus(id))}>
                  {label}
                </Chip>
              ))}
            </div>
          </div>
          <div role="group" aria-label="Filtrer par thème" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
            <Chip active={theme === 'tous'} onClick={() => filter(() => setTheme('tous'))}>
              Tous
            </Chip>
            {themes.map(({ id, label }) => (
              <Chip key={id} active={theme === id} onClick={() => filter(() => setTheme(id))}>
                {label}
              </Chip>
            ))}
          </div>
          <p role="status" className="text-sm text-slate-soft">
            {results.length ? plural(results.length, 'manuel') : 'Aucun manuel'}
          </p>
        </div>

        {results.length === 0 && (
          <div className="glass rounded-2xl p-10 text-center">
            <p className="font-serif text-2xl">Aucun manuel ne correspond à ces critères.</p>
            <button type="button" onClick={reset} className={`${ghostButton} mt-6`}>
              Effacer les filtres
            </button>
          </div>
        )}

        <ul className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {results.slice(0, limit).map((book) => (
              <motion.li
                key={book.id}
                layout="position"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
              >
                <BookCard book={book} onPreview={onPreview} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {results.length > limit && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setLimit(limit + PAGE)} className={ghostButton}>
              Afficher plus de manuels
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function BookCard({ book, onPreview }: { book: Book; onPreview: (book: Book) => void }) {
  return (
    <article className="book-hover relative flex h-full flex-col rounded-2xl border border-gold/18 bg-panel/70 p-5 transition-colors hover:border-gold/45">
      <BookCover book={book} className="mx-auto mt-2 mb-7 w-36" />
      <StatusBadge book={book} />
      <h3 className="mt-3 font-serif text-2xl leading-tight font-semibold">
        {/* Toute la carte ouvre l'aperçu, sauf le bouton du cours. */}
        <button type="button" onClick={() => onPreview(book)} className="text-left after:absolute after:inset-0 after:rounded-2xl hover:text-gold-light">
          {book.title}
        </button>
      </h3>
      <p className="mt-1.5 text-sm text-gold-light/90">{book.subtitle}</p>
      <p className="mt-1.5 mb-5 text-sm text-slate-soft">
        {plural(book.chapters, 'chapitre')}
      </p>
      <CourseProgress book={book} className="mb-5" />
      <StartButton book={book} className="relative z-10 mt-auto w-full" />
    </article>
  )
}
