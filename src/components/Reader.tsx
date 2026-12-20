import { ArrowLeft, ArrowRight, Check, Circle, List, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { bookOf, courses, loadChapter, type Chapter, type Course } from '../data/courses'
import { ARABIC_SIZES, progressOf, resetCourse, setDone, setLast, update, useProgress } from '../lib/progress'
import { chapterHref } from '../lib/route'
import { Rich } from './Arabic'
import { Dialog } from './Dialog'
import { Lesson } from './Lesson'
import { Review } from './Review'
import { ghostButton, primaryButton, ProgressBar } from './ui'

export function Reader({ slug, n }: { slug: string; n: number }) {
  const course = courses.find((item) => item.slug === slug)
  const entry = course?.chapters.find((chapter) => chapter.n === n)
  if (!course || !entry) {
    return (
      <Message title="Ce chapitre n’existe pas.">
        <a href="#bibliotheque" className={primaryButton}>
          Voir la bibliothèque
        </a>
      </Message>
    )
  }
  return <ChapterPage key={`${slug}/${n}`} course={course} n={n} title={entry.title} />
}

function Message({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="shell grid min-h-[60dvh] place-content-center justify-items-center gap-6 text-center">
      <h1 className="font-serif text-4xl">{title}</h1>
      {children}
    </div>
  )
}

function ChapterPage({ course, n, title }: { course: Course; n: number; title: string }) {
  const [chapter, setChapter] = useState<Chapter | 'error' | null>(null)
  const [menu, setMenu] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const store = useProgress()
  const { done } = progressOf(store, course)
  const index = course.chapters.findIndex((item) => item.n === n)
  const previous = course.chapters[index - 1]
  const next = course.chapters[index + 1]
  const bookTitle = bookOf(course)?.title ?? ''

  useEffect(() => {
    let current = true
    loadChapter(course.slug, n).then(
      (loaded) => current && setChapter(loaded),
      () => current && setChapter('error'),
    )
    setLast(course.slug, n)
    document.title = `${title} — ${bookTitle} — Subuluna`
    scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
    return () => {
      current = false
      document.title = 'Subuluna — Chemins de savoir'
    }
  }, [course.slug, n, title, bookTitle])

  const toReview = () => {
    const target = document.getElementById('revision')
    target?.scrollIntoView()
    target?.focus({ preventScroll: true })
  }

  return (
    <div className="shell grid gap-10 pb-10 lg:grid-cols-[18rem_minmax(0,1fr)]" style={{ '--ar-size': ARABIC_SIZES[store.size] } as CSSProperties}>
      <aside className="sticky top-24 mt-6 hidden h-[calc(100dvh-7rem)] lg:block">
        <Contents course={course} n={n} />
      </aside>

      <div className="min-w-0">
        <div role="toolbar" aria-label="Réglages de lecture" className="sticky top-18 z-30 -mx-2 mb-8 flex flex-wrap items-center gap-2 rounded-b-2xl border border-t-0 border-gold/15 bg-night/95 p-2 backdrop-blur-xl">
          <button type="button" onClick={() => setMenu(true)} className={`${tool} lg:hidden`}>
            <List size={17} aria-hidden />
            Sommaire
          </button>
          <Toggle on={store.vowels} onClick={() => update(({ vowels }) => ({ vowels: !vowels }))}>
            Voyelles
          </Toggle>
          <Toggle on={store.translit} onClick={() => update(({ translit }) => ({ translit: !translit }))}>
            Translittération
          </Toggle>
          <div role="group" aria-label="Taille de l’arabe" className="flex">
            <button type="button" aria-label="Réduire l’arabe" disabled={store.size === 0} onClick={() => update(({ size }) => ({ size: size - 1 }))} className={`${tool} disabled:opacity-35`}>
              <span lang="ar" className="text-sm leading-none!">ع</span>−
            </button>
            <button type="button" aria-label="Agrandir l’arabe" disabled={store.size === ARABIC_SIZES.length - 1} onClick={() => update(({ size }) => ({ size: size + 1 }))} className={`${tool} disabled:opacity-35`}>
              <span lang="ar" className="text-xl leading-none!">ع</span>+
            </button>
          </div>
          <button type="button" onClick={toReview} disabled={!chapter || chapter === 'error'} className={`${tool} text-gold-light sm:ml-auto`}>
            Réviser
          </button>
        </div>

        <article className="mx-auto max-w-3xl">
          <p className="text-sm text-gold-light">
            {bookTitle}, chapitre {n} sur {course.chapters.length}
          </p>
          <h1 ref={heading} tabIndex={-1} className="mt-2 font-serif text-4xl leading-tight font-semibold outline-none md:text-5xl">
            <Rich>{title}</Rich>
          </h1>

          {chapter === null && (
            <p role="status" className="mt-10 text-slate-soft">
              Chargement du chapitre…
            </p>
          )}
          {chapter === 'error' && (
            <div role="alert" className="glass mt-10 rounded-2xl p-8">
              <p>Le chapitre n’a pas pu être chargé. Vérifiez votre connexion.</p>
              <button type="button" onClick={() => location.reload()} className={`${ghostButton} mt-5`}>
                Recharger la page
              </button>
            </div>
          )}
          {chapter && chapter !== 'error' && (
            <>
              {chapter.summary && (
                <p className="mt-6 mb-10 border-l-2 border-gold/60 pl-5 text-lg leading-relaxed text-slate-soft">
                  <Rich>{chapter.summary}</Rich>
                </p>
              )}
              <Lesson chapter={chapter} />
              <Review course={course.slug} chapter={n} cards={chapter.cards} quiz={chapter.quiz} />
              <div className="mt-10 text-center">
                <button type="button" aria-pressed={done.has(n)} onClick={() => setDone(course.slug, n, !done.has(n))} className={done.has(n) ? ghostButton : primaryButton}>
                  {done.has(n) && <Check size={17} aria-hidden />}
                  {done.has(n) ? 'Chapitre terminé' : 'Marquer comme terminé'}
                </button>
              </div>
            </>
          )}

          <nav aria-label="Chapitre précédent et suivant" className="mt-12 grid gap-4 border-t border-gold/15 pt-8 sm:grid-cols-2">
            {previous ? (
              <a href={chapterHref(course.slug, previous.n)} rel="prev" className={step}>
                <span className="flex items-center gap-2 text-sm text-slate-soft">
                  <ArrowLeft size={16} aria-hidden />
                  Précédent
                </span>
                <Rich>{previous.title}</Rich>
              </a>
            ) : (
              <span className="hidden sm:block" />
            )}
            {next && (
              <a href={chapterHref(course.slug, next.n)} rel="next" className={`${step} sm:items-end sm:text-right`}>
                <span className="flex items-center gap-2 text-sm text-slate-soft">
                  Suivant
                  <ArrowRight size={16} aria-hidden />
                </span>
                <Rich>{next.title}</Rich>
              </a>
            )}
          </nav>
        </article>
      </div>

      <Dialog open={menu} onClose={() => setMenu(false)} label="Sommaire du cours" className="h-dvh max-h-none w-full max-w-none bg-night lg:hidden">
        <div className="shell flex h-full flex-col pb-5">
          <button type="button" onClick={() => setMenu(false)} aria-label="Fermer le sommaire" className="my-2 -mr-2 ml-auto grid size-11 shrink-0 place-items-center">
            <X aria-hidden />
          </button>
          <div className="min-h-0 flex-1">{menu && <Contents course={course} n={n} onNavigate={() => setMenu(false)} />}</div>
        </div>
      </Dialog>
    </div>
  )
}

const tool = 'inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm transition-colors enabled:hover:text-gold-light'
const step = 'flex flex-col gap-1.5 rounded-2xl border border-gold/18 p-5 transition-colors hover:border-gold-light/60'

function Toggle({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`${tool} ${on ? 'bg-gold/15 text-gold-light' : 'text-slate-soft'}`}>
      {children}
    </button>
  )
}

/** Sommaire du cours, en colonne sur ordinateur et en tiroir sur mobile. */
function Contents({ course, n, onNavigate }: { course: Course; n: number; onNavigate?: () => void }) {
  const { done, percent } = progressOf(useProgress(), course)
  const list = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const active = list.current?.querySelector<HTMLElement>('[aria-current]')
    if (list.current && active) list.current.scrollTop = active.offsetTop - list.current.clientHeight / 3
  }, [n])
  return (
    <nav aria-label="Chapitres du cours" className="flex h-full flex-col">
      <p className="font-serif text-2xl leading-tight font-semibold">{bookOf(course)?.title}</p>
      <ProgressBar percent={percent} label={`${done.size} sur ${course.chapters.length} chapitres terminés`} className="my-4" />
      <ol ref={list} className="relative min-h-0 flex-1 space-y-0.5 overflow-y-auto pr-2 [scrollbar-width:thin]">
        {course.chapters.map((chapter) => {
          const complete = done.has(chapter.n)
          return (
            <li key={chapter.n}>
              <a
                href={chapterHref(course.slug, chapter.n)}
                onClick={onNavigate}
                aria-current={chapter.n === n ? 'page' : undefined}
                className={`grid grid-cols-[1.25rem_1fr] gap-2.5 rounded-lg px-2.5 py-2.5 text-sm transition-colors ${chapter.n === n ? 'bg-gold/15 text-gold-light' : 'text-slate-soft hover:text-ivory'}`}
              >
                {complete ? <Check size={16} className="mt-0.5 text-gold-light" aria-label="Terminé" /> : <Circle size={14} className="mt-0.5 opacity-40" aria-hidden />}
                <span>
                  {chapter.n}. {chapter.title}
                </span>
              </a>
            </li>
          )
        })}
      </ol>
      {done.size > 0 && (
        <button type="button" onClick={() => confirm('Effacer votre progression dans ce cours ?') && resetCourse(course.slug)} className="mt-3 min-h-11 self-start text-sm text-slate-soft underline underline-offset-4 hover:text-ivory">
          Effacer ma progression
        </button>
      )}
    </nav>
  )
}
