import { ArrowRight, BookOpen, Check, ChevronDown, Gamepad2, House, Search, Target } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { bookOf, loadChapter, type Chapter, type Course } from '../data/courses'
import { storyOf } from '../data/livres'
import { doorOf, doorStoryOf, type Door } from '../data/portes'
import { CHAPTER_KINDS, COURSE_GOALS, kindOf, scopeOf, type ChapterKind } from '../data/paths'
import { ARABIC_SIZES, progressOf, resetCourse, starsOf, useProgress } from '../lib/progress'
import { HOME_TITLE, chapterHref } from '../lib/route'
import { cleanLesson, formatDate, inWords, normalize, plural } from '../lib/text'
import { Rich } from './Arabic'
import { StepStrip } from './Axes'
import { BlockView } from './Lesson'
import { Settings } from './Reader'
import { Scene } from './Scene'
import { Hurdles, Ribbon, Unlocks } from './Story'
import { Chip, funButton, ghostButton, ProgressBar, Stars } from './ui'

type Status = 'tous' | 'a-faire' | 'termines'
const STATUSES: [Status, string][] = [
  ['tous', 'Tous'],
  ['a-faire', 'À faire'],
  ['termines', 'Terminés'],
]
/** Sections du premier chapitre qui présentent le cours lui-même. */
const ABOUT = /présentation|public|pourquoi|méthode/i

/** Page d'un cours : présentation, objectifs, progression et accès direct à chaque chapitre. */
export function CourseIndex({ course, filter }: { course: Course; filter?: string }) {
  const store = useProgress()
  const book = bookOf(course)
  const { done, started, resume, percent } = progressOf(store, course)
  const stars = starsOf(store, course)
  const heading = useRef<HTMLHeadingElement>(null)
  const doors = doorOf(course.slug, 1) !== undefined
  const noun = doors ? 'porte' : 'chapitre'
  const title = book?.title ?? course.slug

  const wanted = CHAPTER_KINDS.find(([id]) => id === filter)?.[0]
  const [kind, setKind] = useState<ChapterKind | 'tous'>(wanted ?? 'tous')
  const [status, setStatus] = useState<Status>('tous')
  const [query, setQuery] = useState('')
  useEffect(() => setKind(wanted ?? 'tous'), [wanted])

  useEffect(() => {
    document.title = `${title} : sommaire — Subuluna`
    scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
    return () => {
      document.title = HOME_TITLE
    }
  }, [title])

  const entries = useMemo(
    () =>
      course.chapters.map((chapter) => {
        const door = doorOf(course.slug, chapter.n)
        const told = doorStoryOf(course.slug, chapter.n)
        const story = storyOf(course.slug, chapter.n) ?? told
        const subject = told?.subject ?? door?.name ?? chapter.title
        const name = story?.title ?? subject
        return { ...chapter, door, story, title: subject, name, kind: kindOf(chapter.title), index: normalize([chapter.n, name, subject, chapter.title, door?.word.tr, door?.word.fr].join(' ')) }
      }),
    [course],
  )
  const words = normalize(query).split(/\s+/).filter(Boolean)
  const shown = entries.filter(
    (entry) => (kind === 'tous' || entry.kind === kind) && (status === 'tous' || done.has(entry.n) === (status === 'termines')) && words.every((word) => entry.index.includes(word)),
  )
  const reset = () => {
    setKind('tous')
    setStatus('tous')
    setQuery('')
  }

  return (
    <div className="shell pb-14" style={{ '--ar-size': ARABIC_SIZES[store.size] } as CSSProperties}>
      <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center justify-between gap-3 pt-5">
        <a href="#accueil" className={ghostButton}>
          <House size={18} aria-hidden /> Accueil
        </a>
        <Settings />
      </nav>

      <header className="mt-6">
        <Scene theme={1} plan={doors ? 'porte' : 'grande_soeur'} open={percent === 100} className="rounded-[2rem] ring-4 ring-card soft-shadow">
          <div className="absolute inset-0 bg-gradient-to-r from-page/95 via-page/85 to-page/40 md:via-page/70 md:to-transparent" />
          <div className="relative max-w-xl p-6 py-10 md:p-10 md:py-14">
            <p className="font-display font-semibold text-mango">Sommaire du cours · {course.total ? `${course.chapters.length} ${noun}s ouverts sur ${course.total}` : plural(course.chapters.length, noun)}</p>
            <h1 ref={heading} tabIndex={-1} className="mt-1 text-4xl leading-tight font-semibold outline-none md:text-5xl">
              {title}
            </h1>
            {book?.arabicTitle && (
              <p lang="ar" dir="rtl" className="mt-2 w-fit text-3xl leading-[1.7]!">
                {book.arabicTitle}
              </p>
            )}
            <p className="mt-3 leading-relaxed font-semibold">{book?.description}</p>
            <a href={chapterHref(course.slug, resume)} className={`${funButton} mt-6`}>
              {percent === 100 ? 'Revoir' : started ? 'Continuer' : 'Commencer'} : {noun} {resume}
              <ArrowRight size={18} aria-hidden />
            </a>
          </div>
        </Scene>
      </header>

      <Ribbon scope={scopeOf(course.slug)} className="mt-6" />

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section aria-labelledby="objectifs" className="card p-6">
          <h2 id="objectifs" className="flex items-center gap-2 text-2xl font-semibold">
            <Target aria-hidden className="text-mango" /> {course.total ? 'Où mène le cours entier' : 'Ce que tu sauras faire'}
          </h2>
          <ul className="mt-4 space-y-3 font-semibold">
            {(COURSE_GOALS[course.slug] ?? []).map((goal) => (
              <li key={goal} className="flex gap-3">
                <Check size={20} aria-hidden strokeWidth={3} className="mt-0.5 shrink-0 text-garden" /> {goal}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="progression" className="card p-6">
          <h2 id="progression" className="text-2xl font-semibold">
            Ta progression
          </h2>
          <ProgressBar percent={percent} label={`${done.size} sur ${course.chapters.length} ${noun}s ${doors ? 'ouvertes' : 'terminés'}`} className="mt-4" />
          <p className="mt-3 font-display text-lg font-semibold text-sun">
            ★ {stars.earned} / {stars.max} étoiles
          </p>
          <p className="mt-1 text-sm text-muted">Gardée dans ce navigateur, sans compte. Contenu validé le {formatDate(course.validatedOn)}.</p>
          {started && (
            <button type="button" onClick={() => confirm('Effacer ta progression dans ce cours ?') && resetCourse(course.slug)} className="mt-2 min-h-11 text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink">
              Effacer ma progression
            </button>
          )}
        </section>
      </div>

      <section aria-labelledby="sommaire" className="mt-12">
        <h2 id="sommaire" className="text-3xl font-semibold md:text-4xl">
          {doors ? `Les ${inWords(course.chapters.length)} portes` : course.total ? `Les ${inWords(course.chapters.length)} premiers chapitres` : `Les ${course.chapters.length} chapitres`}
        </h2>
        {course.total && <p className="mt-2 max-w-2xl font-semibold text-muted">L’histoire compte {course.total} chapitres. Les suivants s’ouvrent peu à peu.</p>}
        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="relative block w-full lg:max-w-sm">
            <span className="sr-only">Rechercher dans le sommaire</span>
            <Search size={18} aria-hidden className="absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={doors ? 'Une lettre ou un mot' : 'Pluriel, famille, prière…'}
              className="h-12 w-full rounded-full border border-line bg-card pr-4 pl-11 text-base placeholder:text-muted"
            />
          </label>
          <div role="group" aria-label="Filtrer par avancement" className="flex flex-wrap gap-2">
            {STATUSES.map(([id, label]) => (
              <Chip key={id} active={status === id} onClick={() => setStatus(id)}>
                {label}
              </Chip>
            ))}
          </div>
        </div>
        {!doors && new Set(entries.map((entry) => entry.kind)).size > 1 && (
          <div role="group" aria-label="Filtrer par type" className="mt-3 flex flex-wrap gap-2">
            <Chip active={kind === 'tous'} onClick={() => setKind('tous')}>
              Tous les types
            </Chip>
            {CHAPTER_KINDS.filter(([id]) => entries.some((entry) => entry.kind === id)).map(([id, label]) => (
              <Chip key={id} active={kind === id} onClick={() => setKind(id)}>
                {label} · {entries.filter((entry) => entry.kind === id).length}
              </Chip>
            ))}
          </div>
        )}
        <p role="status" className="mt-4 text-sm text-muted">
          {shown.length ? plural(shown.length, noun) : `Aucun${doors ? 'e' : ''} ${noun} ne correspond.`}
        </p>
        {!shown.length && (
          <button type="button" onClick={reset} className={`${ghostButton} mt-3`}>
            Effacer les filtres
          </button>
        )}
        <ol data-sommaire={course.slug} className="mt-3 grid items-start gap-4 md:grid-cols-2">
          {shown.map((entry) => (
            <li key={entry.n} value={entry.n}>
              <Entry course={course} entry={entry} done={done.has(entry.n)} last={started && store.last[course.slug] === entry.n} stars={store.stars[`${course.slug}/${entry.n}`] ?? 0} />
            </li>
          ))}
        </ol>
      </section>

      <Hurdles scope={scopeOf(course.slug)} />
      <Method course={course} />
      <StepStrip course={course.slug} />
      <Unlocks course={course.slug} />
    </div>
  )
}

interface EntryData {
  n: number
  title: string
  name: string
  kind: ChapterKind
  door?: Door
  /** Chapitre ou porte écrits comme un livre : son titre et son histoire en une phrase. */
  story?: { title: string; summary: string }
}

function Entry({ course, entry, done, last, stars }: { course: Course; entry: EntryData; done: boolean; last: boolean; stars: number }) {
  const { n, name, title, door, kind, story } = entry
  const label = done ? 'Terminé' : last ? 'En cours' : 'À faire'
  return (
    <article className="card relative p-5">
      <div className="flex items-start gap-4">
        <span aria-hidden className={`grid size-14 shrink-0 place-items-center rounded-2xl font-display text-2xl font-semibold ${done ? 'bg-garden/15 text-garden' : 'bg-sand'}`}>
          {n}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-muted">
            {door ? `Porte ${n}` : CHAPTER_KINDS.find(([id]) => id === kind)![1]} · <span className={done ? 'text-garden' : last ? 'text-mango' : ''}>{label}</span>
          </p>
          <h3 className="text-xl leading-snug font-semibold">
            <a href={chapterHref(course.slug, n)} className="hover:text-teal-deep night:hover:text-teal">
              {name}
            </a>
          </h3>
          {story && <p className="mt-1 text-sm text-muted">{title}</p>}
          {door && (
            <p className="mt-1 text-sm text-muted">
              Mot magique : <span lang="ar" dir="rtl" className="text-xl leading-[1.6]! text-ink">{door.word.ar}</span> <i>{door.word.tr}</i>, « {door.word.fr} »
            </p>
          )}
        </div>
        <Stars count={stars} size={17} className="mt-1 shrink-0" />
      </div>
      {door?.adventure && door.adventure.letters.length > 0 && (
        <p lang="ar" dir="rtl" className="mt-2 text-center text-4xl leading-[1.7]! text-teal-deep night:text-teal">
          {door.adventure.letters.map((letter) => letter.ar).join('  ')}
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <a href={chapterHref(course.slug, n)} aria-label={`Pratiquer : ${name}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-teal-deep px-4 font-display text-sm font-semibold text-white hover:bg-teal">
          {story ? <BookOpen size={17} aria-hidden /> : <Gamepad2 size={17} aria-hidden />} {story ? 'Ouvrir le livre' : door ? 'Atelier et jeu' : 'Je pratique'}
        </a>
        <a href={chapterHref(course.slug, n, 'lecon')} aria-label={`Leçon détaillée : ${name}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line px-4 font-display text-sm font-semibold hover:border-teal">
          <BookOpen size={17} aria-hidden /> {story ? (door ? 'La leçon' : 'La grammaire') : 'Leçon détaillée'}
        </a>
      </div>
      {story ? <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{story.summary}</p> : <Details course={course.slug} n={n} />}
    </article>
  )
}

const fold = 'flex min-h-11 cursor-pointer list-none items-center gap-2 font-display font-semibold [&::-webkit-details-marker]:hidden'

/** Résumé et points clés, chargés seulement quand on déplie la fiche. */
function Details({ course, n }: { course: string; n: number }) {
  const [chapter, setChapter] = useState<Chapter | 'error' | null>(null)
  const load = () => {
    if (chapter && chapter !== 'error') return
    setChapter(null)
    loadChapter(course, n).then(setChapter, () => setChapter('error'))
  }
  return (
    <details className="group mt-2" onToggle={(event) => event.currentTarget.open && load()}>
      <summary className={`${fold} text-sm text-muted hover:text-ink`}>
        <ChevronDown size={17} aria-hidden className="transition-transform group-open:rotate-180" /> Ce que contient la leçon
      </summary>
      {chapter === null && <p className="text-sm text-muted">Chargement…</p>}
      {chapter === 'error' && <p className="text-sm text-rose">Le résumé n’a pas pu être chargé. Replie puis déplie pour réessayer.</p>}
      {chapter && chapter !== 'error' && (
        <div className="space-y-3 text-[0.95rem] leading-relaxed">
          <p>
            <Rich>{cleanLesson(chapter.summary)}</Rich>
          </p>
          <ul className="list-disc space-y-1 pl-5 marker:text-mango">
            {chapter.keyPoints.map((point, i) => (
              <li key={i}>
                <Rich>{cleanLesson(point)}</Rich>
              </li>
            ))}
          </ul>
        </div>
      )}
    </details>
  )
}

/** Présentation et méthode, telles que le premier chapitre validé les donne. */
function Method({ course }: { course: Course }) {
  const [sections, setSections] = useState<Chapter['sections']>([])
  useEffect(() => {
    let current = true
    // Facultatif : sans réseau, la page garde son sommaire.
    loadChapter(course.slug, 1).then(
      (chapter) => current && setSections(chapter.sections.filter((section) => section.level === 2 && ABOUT.test(section.title))),
      () => {},
    )
    return () => {
      current = false
    }
  }, [course.slug])
  return (
    <section aria-labelledby="methode" className="mt-12">
      <h2 id="methode" className="text-3xl font-semibold md:text-4xl">
        La méthode
      </h2>
      <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Objectif', 'Tu sais d’emblée ce que tu vas apprendre.'],
          ['Atelier et écoute', 'Tu écoutes, tu répètes, tu touches les cartes.'],
          ['Fiche récap', 'L’essentiel du chapitre tient sur une carte.'],
          ['Mini-exercice', 'La correction arrive tout de suite, et tu refais tes erreurs.'],
        ].map(([name, text], i) => (
          <li key={name} className="rounded-3xl bg-sand p-5">
            <p className="font-display text-lg font-semibold">
              <span className="text-mango">{i + 1}.</span> {name}
            </p>
            <p className="mt-1 text-sm font-semibold text-muted">{text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-4 space-y-3">
        {sections.map((section) => (
          <details key={section.title} className="card group px-5 py-2">
            <summary className={fold}>
              <ChevronDown size={18} aria-hidden className="text-mango transition-transform group-open:rotate-180" />
              {cleanLesson(section.title)}
            </summary>
            <div className="max-w-3xl space-y-4 pt-2 pb-4 leading-[1.8]">
              {section.blocks.map((block, i) => (
                <BlockView key={i} block={block} />
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
