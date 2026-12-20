import { books, type Book } from '../data/catalog'
import { courseOf } from '../data/courses'
import { Reveal, SectionHeading } from './ui'

const paths = [
  {
    title: 'Entrer dans la langue arabe',
    text: 'Déchiffrer les lettres, puis comprendre et parler.',
    ids: ['05-langue-arabe/lire-l-arabe', '05-langue-arabe/pour-enfin-parler-comprendre-l-arabe'],
  },
  {
    title: 'Réciter avec justesse',
    text: 'Savoir lire, puis apprendre les règles du tajwîd.',
    ids: [
      '05-langue-arabe/lire-l-arabe',
      '01-coran-et-tajwid/tajwid-simplifie-pour-petits-et-grands',
      '01-coran-et-tajwid/apprendre-a-reciter-correctement-le-coran',
    ],
  },
  {
    title: 'Étudier le fiqh malikite',
    text: 'De l’état d’esprit de l’étudiant aux preuves de l’école.',
    ids: ['03-fiqh/introduction-aux-sciences-islamiques', '03-fiqh/niveau-1-fiqh-maliki-mukhtasar-al-akhdari', '03-fiqh/niveau-2-fiqh-maliki'],
  },
].map(({ ids, ...path }) => ({ ...path, books: ids.flatMap((id) => books.find((book) => book.id === id) ?? []) }))

export function Paths({ onPreview }: { onPreview: (book: Book) => void }) {
  return (
    <section id="parcours" className="border-y border-gold/10 bg-night/50 py-20 md:py-28">
      <div className="shell">
        <SectionHeading title="Parcours">Par où commencer ? Trois chemins, à suivre dans l’ordre.</SectionHeading>
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-10">
          {paths.map((path, index) => (
            <Reveal key={path.title} delay={index * 0.08}>
              <h3 className="font-serif text-3xl font-semibold">{path.title}</h3>
              <p className="mt-2 text-slate-soft">{path.text}</p>
              <ol className="mt-6">
                {path.books.map((book) => (
                  <li key={book.id} className="relative border-l border-gold/30 pb-5 pl-6 last:border-transparent last:pb-0">
                    <span
                      aria-hidden
                      className={`absolute top-1.5 -left-[6px] size-[11px] rotate-45 border border-gold ${courseOf(book) ? 'bg-gold' : 'bg-night'}`}
                    />
                    <button type="button" onClick={() => onPreview(book)} className="text-left transition-colors hover:text-gold-light">
                      {book.title}
                      <span className="block text-sm text-slate-soft">{courseOf(book) ? 'Disponible' : 'En relecture'}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
