import { ArrowDown } from 'lucide-react'
import { availableBooks, stats } from '../data/courses'
import { BookCover } from './BookCover'
import { ghostButton, primaryButton, Reveal } from './ui'

const figures = [
  [String(stats.courses), 'cours interactifs'],
  [String(stats.chapters), 'chapitres'],
  ['100 %', 'gratuit'],
]

export function Hero() {
  const [first, second] = availableBooks
  return (
    <section id="accueil" className="girih relative isolate overflow-hidden">
      <div className="shell grid items-center gap-12 py-14 md:py-20 lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-[1.1fr_1fr] lg:py-12">
        <Reveal>
          <p lang="ar" dir="rtl" className="halo -mb-4 w-fit text-7xl leading-[1.9]! text-gold-light md:text-8xl xl:text-9xl">
            سُبُلُنَا
          </p>
          <h1 className="font-serif text-5xl leading-[1.05] font-semibold md:text-6xl xl:text-7xl">Des chemins de savoir, ouverts à tous.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-soft">
            Des cours interactifs, clairs et progressifs, pour apprendre l’islam et la langue arabe à votre rythme.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#bibliotheque" className={primaryButton}>
              Explorer la bibliothèque
              <ArrowDown size={17} aria-hidden />
            </a>
            <a href="#methode" className={ghostButton}>
              Découvrir la méthode
            </a>
          </div>
          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-5">
            {figures.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-sm text-slate-soft">{label}</dt>
                <dd className="font-serif text-4xl font-semibold text-gold-light lining-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        {first && (
          <Reveal delay={0.15} className="relative mx-auto hidden aspect-square w-full max-w-lg lg:block">
            <div className="absolute inset-[8%] rounded-full bg-gold/12 blur-3xl" />
            {second && <BookCover book={second} className="book-hover absolute! top-[4%] right-[2%] w-[48%]" />}
            <BookCover book={first} className="book-hover absolute! bottom-[3%] left-[6%] w-[52%]" />
          </Reveal>
        )}
      </div>
    </section>
  )
}
