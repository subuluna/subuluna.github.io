import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, House } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { adventureOf, doorName, type Adventure } from '../data/adventures'
import { bookOf, courses, loadChapter, type Chapter, type Course } from '../data/courses'
import { ARABIC_SIZES, progressOf, resetCourse, setDone, setLast, update, useProgress } from '../lib/progress'
import { chapterHref, goToSection, type Section } from '../lib/route'
import { cleanLesson } from '../lib/text'
import { Rich } from './Arabic'
import { Lesson } from './Lesson'
import { MiniGame } from './MiniGame'
import { Review } from './Review'
import { Scene } from './Scene'
import { ScenePlayer } from './ScenePlayer'
import { Workshop } from './Workshop'
import { ghostButton, primaryButton, ProgressBar, Stars } from './ui'

export function Reader({ slug, n, section }: { slug: string; n: number; section?: Section }) {
  const course = courses.find((item) => item.slug === slug)
  const entry = course?.chapters.find((chapter) => chapter.n === n)
  if (!course || !entry) {
    return (
      <Message title="Oups, cette porte n’existe pas.">
        <a href="#accueil" className={primaryButton}>
          Retour à l’accueil
        </a>
      </Message>
    )
  }
  return <ChapterPage key={`${slug}/${n}`} course={course} n={n} title={entry.title} section={section} />
}

function Message({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="shell grid min-h-[60dvh] place-content-center justify-items-center gap-6 text-center">
      <h1 className="text-4xl font-semibold">{title}</h1>
      {children}
    </div>
  )
}

function ChapterPage({ course, n, title, section }: { course: Course; n: number; title: string; section?: Section }) {
  const [chapter, setChapter] = useState<Chapter | 'error' | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const store = useProgress()
  const { done } = progressOf(store, course)
  const index = course.chapters.findIndex((item) => item.n === n)
  const previous = course.chapters[index - 1]
  const next = course.chapters[index + 1]
  const bookTitle = bookOf(course)?.title ?? ''
  const adventure = adventureOf(course.slug, n)
  const heroTitle = adventure ? doorName(adventure) : title
  const stars = store.stars[`${course.slug}/${n}`] ?? 0

  useEffect(() => {
    let current = true
    loadChapter(course.slug, n).then(
      (loaded) => current && setChapter(loaded),
      () => current && setChapter('error'),
    )
    setLast(course.slug, n)
    document.title = `${heroTitle} — ${bookTitle} — Subuluna`
    scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
    return () => {
      current = false
      document.title = 'Subuluna — Chemins de savoir'
    }
  }, [course.slug, n, heroTitle, bookTitle])

  // Lien direct vers l'atelier ou le mini-jeu, une fois le chapitre chargé.
  useEffect(() => {
    if (!section || !chapter || chapter === 'error') return
    goToSection(section)
  }, [section, chapter])

  return (
    <div className="shell pb-10" style={{ '--ar-size': ARABIC_SIZES[store.size] } as CSSProperties}>
      <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center justify-between gap-3 pt-5">
        <a href="#accueil" className={ghostButton}>
          <House size={18} aria-hidden />
          {adventure ? 'Toutes les portes' : 'Accueil'}
        </a>
        <Settings />
      </nav>

      <DoorStrip course={course} n={n} adventure={adventure !== undefined} />

      <header className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-display font-semibold text-mango">
            {adventure ? `Porte ${n}` : `Chapitre ${n}`} · {bookTitle}
          </p>
          <h1 ref={heading} tabIndex={-1} className="mt-1 text-4xl leading-tight font-semibold outline-none md:text-5xl">
            <Rich>{heroTitle}</Rich>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Stars count={stars} size={30} />
          {done.has(n) && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-garden/15 px-3 py-1.5 font-display font-semibold text-garden">
              <Check size={16} aria-hidden /> Réussi
            </span>
          )}
        </div>
      </header>

      {chapter === null && (
        <p role="status" className="mt-10 font-display text-lg text-muted">
          La porte s’ouvre…
        </p>
      )}
      {chapter === 'error' && (
        <div role="alert" className="card mt-10 p-8">
          <p>Le chapitre n’a pas pu être chargé. Vérifie ta connexion.</p>
          <button type="button" onClick={() => location.reload()} className={`${ghostButton} mt-5`}>
            Recharger la page
          </button>
        </div>
      )}
      {chapter && chapter !== 'error' && (
        <div className="mt-8 space-y-14">
          {adventure ? <AdventureIntro course={course.slug} adventure={adventure} /> : <ChapterIntro chapter={chapter} />}
          {adventure && <Workshop adventure={adventure} />}
          <MiniGame course={course.slug} chapter={n} adventure={adventure} quiz={chapter.quiz} next={next?.n} />
          <ParentsCorner chapter={chapter} open={!adventure}>
            <Review course={course.slug} chapter={n} cards={chapter.cards} quiz={chapter.quiz} />
            <div className="mt-8 text-center">
              <button type="button" aria-pressed={done.has(n)} onClick={() => setDone(course.slug, n, !done.has(n))} className={done.has(n) ? ghostButton : primaryButton}>
                {done.has(n) && <Check size={17} aria-hidden />}
                {done.has(n) ? 'Chapitre terminé' : 'Marquer comme terminé'}
              </button>
            </div>
          </ParentsCorner>
        </div>
      )}

      <nav aria-label="Chapitre précédent et suivant" className="mt-12 grid gap-4 sm:grid-cols-2">
        {previous ? (
          <a href={chapterHref(course.slug, previous.n)} rel="prev" className={step}>
            <span className="flex items-center gap-2 text-sm font-semibold text-muted">
              <ArrowLeft size={16} aria-hidden />
              {adventure ? 'Porte précédente' : 'Précédent'}
            </span>
            <Rich>{titleOf(course, previous.n, previous.title)}</Rich>
          </a>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <a href={chapterHref(course.slug, next.n)} rel="next" className={`${step} sm:items-end sm:text-right`}>
            <span className="flex items-center gap-2 text-sm font-semibold text-muted">
              {adventure ? 'Porte suivante' : 'Suivant'}
              <ArrowRight size={16} aria-hidden />
            </span>
            <Rich>{titleOf(course, next.n, next.title)}</Rich>
          </a>
        )}
      </nav>
    </div>
  )
}

const step = 'card flex flex-col gap-1.5 p-5 font-display text-lg font-semibold transition-transform hover:-translate-y-1'

const titleOf = (course: Course, n: number, fallback: string) => {
  const door = adventureOf(course.slug, n)
  return door ? `Porte ${n} : ${doorName(door)}` : `${n}. ${fallback}`
}

function AdventureIntro({ course, adventure }: { course: string; adventure: Adventure }) {
  return (
    <section aria-label="La scène de la porte" className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <ScenePlayer course={course} adventure={adventure} />
      <div className="card flex flex-col justify-center gap-4 p-6">
        <p className="font-display text-sm font-semibold tracking-wide text-teal-deep uppercase night:text-teal">Ta mission</p>
        <ol className="space-y-3 font-display text-lg font-semibold">
          <li className="flex gap-3">
            <Bubble>1</Bubble> Regarde la scène et ses sous-titres.
          </li>
          <li className="flex gap-3">
            <Bubble>2</Bubble> Touche chaque lettre de l’atelier.
          </li>
          <li className="flex gap-3">
            <Bubble>3</Bubble> Ouvre la porte et gagne tes étoiles !
          </li>
        </ol>
        {adventure.letters.length > 0 && (
          <p className="flex flex-wrap items-baseline gap-x-4 rounded-2xl bg-sand px-4 py-2">
            {adventure.letters.map((letter) => (
              <span key={letter.ar} className="inline-flex items-baseline gap-1.5">
                <span lang="ar" dir="rtl" className="text-4xl">
                  {letter.ar}
                </span>
                <span className="font-display font-semibold text-muted">{letter.tr}</span>
              </span>
            ))}
          </p>
        )}
      </div>
    </section>
  )
}

const Bubble = ({ children }: { children: ReactNode }) => (
  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-mango text-white">
    {children}
  </span>
)

/** Pour les chapitres sans scène dédiée : une carte de mission tirée de « À retenir ». */
function ChapterIntro({ chapter }: { chapter: Chapter }) {
  const goals = chapter.keyPoints.slice(0, 3)
  return (
    <section aria-label="Ta mission" className="card grid overflow-hidden p-0 md:grid-cols-[1fr_1.2fr]">
      <Scene plan="grande_soeur" className="aspect-[16/10] md:aspect-auto md:min-h-72" />
      <div className="p-6 md:p-8">
        <p className="font-display text-sm font-semibold tracking-wide text-teal-deep uppercase night:text-teal">Ce que tu vas découvrir</p>
        {goals.length ? (
          <ul className="mt-3 space-y-3">
            {goals.map((goal, i) => (
              <li key={i} className="flex gap-3 font-semibold">
                <Bubble>{i + 1}</Bubble>
                <span>
                  <Rich>{cleanLesson(goal)}</Rich>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 font-semibold">
            <Rich>{cleanLesson(chapter.summary)}</Rich>
          </p>
        )}
        <button type="button" onClick={() => goToSection('jeu')} className={`${primaryButton} mt-6`}>
          Aller au mini-jeu
        </button>
      </div>
    </section>
  )
}

/** La leçon complète, pliée par défaut dans les aventures : c'est le coin des parents. */
function ParentsCorner({ chapter, open, children }: { chapter: Chapter; open: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group card overflow-hidden p-0" id="lecon">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-6 font-display text-xl font-semibold [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-3">
          <BookOpen aria-hidden className="text-teal-deep night:text-teal" />
          Coin des parents : la leçon complète
        </span>
        <ChevronDown aria-hidden className="transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t-2 border-line px-6 pt-2 pb-8 md:px-10">
        {chapter.summary && (
          <p className="mt-6 mb-8 rounded-2xl bg-sand p-5 text-lg leading-relaxed">
            <Rich>{cleanLesson(chapter.summary)}</Rich>
          </p>
        )}
        <div className="mx-auto max-w-3xl">
          <Lesson chapter={chapter} />
          {children}
        </div>
      </div>
    </details>
  )
}

function Settings() {
  const store = useProgress()
  const tool = 'inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 font-display text-sm font-semibold transition-colors disabled:opacity-35'
  return (
    <div role="toolbar" aria-label="Réglages de lecture" className="flex flex-wrap items-center gap-1.5 rounded-full bg-card p-1.5 ring-2 ring-line">
      <button type="button" aria-pressed={store.vowels} onClick={() => update(({ vowels }) => ({ vowels: !vowels }))} className={`${tool} ${store.vowels ? 'bg-teal text-white night:text-page' : 'text-muted'}`}>
        Voyelles
      </button>
      <button type="button" aria-pressed={store.translit} onClick={() => update(({ translit }) => ({ translit: !translit }))} className={`${tool} ${store.translit ? 'bg-teal text-white night:text-page' : 'text-muted'}`}>
        Translittération
      </button>
      <button type="button" aria-label="Réduire l’arabe" disabled={store.size === 0} onClick={() => update(({ size }) => ({ size: size - 1 }))} className={`${tool} text-muted hover:text-ink`}>
        <span lang="ar" className="text-sm leading-none!">ع</span>−
      </button>
      <button type="button" aria-label="Agrandir l’arabe" disabled={store.size === ARABIC_SIZES.length - 1} onClick={() => update(({ size }) => ({ size: size + 1 }))} className={`${tool} text-muted hover:text-ink`}>
        <span lang="ar" className="text-xl leading-none!">ع</span>+
      </button>
    </div>
  )
}

/** Le chemin des portes (ou des chapitres), en bandeau horizontal. */
function DoorStrip({ course, n, adventure }: { course: Course; n: number; adventure: boolean }) {
  const store = useProgress()
  const { done, percent } = progressOf(store, course)
  const list = useRef<HTMLOListElement>(null)
  useEffect(() => {
    list.current?.querySelector<HTMLElement>('[aria-current]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [n])
  return (
    <div className="mt-5">
      <ol ref={list} className="rail -mx-4 flex gap-2 overflow-x-auto px-4 py-2" aria-label={adventure ? 'Les portes' : 'Chapitres du cours'}>
        {course.chapters.map((chapter) => {
          const current = chapter.n === n
          const stars = store.stars[`${course.slug}/${chapter.n}`] ?? 0
          return (
            <li key={chapter.n} className="shrink-0">
              <a
                href={chapterHref(course.slug, chapter.n)}
                aria-current={current ? 'page' : undefined}
                title={chapter.title}
                className={`flex min-h-14 min-w-14 flex-col items-center justify-center rounded-2xl px-3 font-display font-semibold transition-transform hover:-translate-y-0.5 ${
                  current ? 'bg-ink text-page shadow-lg' : done.has(chapter.n) ? 'bg-garden/15 text-garden' : 'bg-card text-muted ring-2 ring-line'
                }`}
              >
                <span className="text-lg leading-none">{chapter.n}</span>
                {stars > 0 && <span className="text-[0.65rem] leading-none text-sun">{'★'.repeat(stars)}</span>}
                <span className="sr-only">
                  {chapter.title}
                  {done.has(chapter.n) ? ', terminé' : ''}
                </span>
              </a>
            </li>
          )
        })}
      </ol>
      <div className="mt-1 flex flex-wrap items-center gap-4">
        <ProgressBar percent={percent} label={`${done.size} sur ${course.chapters.length} ${adventure ? 'portes ouvertes' : 'chapitres terminés'}`} className="min-w-60 flex-1" />
        {done.size > 0 && (
          <button type="button" onClick={() => confirm('Effacer ta progression dans ce cours ?') && resetCourse(course.slug)} className="min-h-11 text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink">
            Effacer ma progression
          </button>
        )}
      </div>
    </div>
  )
}
