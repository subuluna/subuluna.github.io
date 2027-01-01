import { ArrowLeft, ArrowRight, BookOpen, Check, Gamepad2, House, ListTree, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { loadBook, loadDoor } from 'virtual:courses'
import { stop } from '../audio/soundEngine'
import { listenItems, textTrack } from '../data/audioManifest'
import { adventureOf, type Adventure } from '../data/adventures'
import { syllablesOf } from '../data/letters'
import { bookOf, courses, loadChapter, type Chapter, type Course } from '../data/courses'
import { loadStory, storyOf } from '../data/livres'
import { doorOf, doorStoryOf, loadDoorStory } from '../data/portes'
import { ARABIC_SIZES, progressOf, resetCourse, setDone, setLast, update, useProgress, type Density } from '../lib/progress'
import { HOME_TITLE, chapterHref, courseHref, goToSection, type Section } from '../lib/route'
import { cleanLesson } from '../lib/text'
import { Arabic, Rich } from './Arabic'
import { Lesson } from './Lesson'
import type { LivreProps } from './livre/Livre'
import { ListenButton } from './ListenButton'
import { MiniGame } from './MiniGame'
import { RepeatBar } from './RepeatBar'
import { Review } from './Review'
import { Scene } from './Scene'
import { ScenePlayer } from './ScenePlayer'
import { Workshop } from './Workshop'
import { ghostButton, primaryButton, ProgressBar, Stars } from './ui'

export function Reader({ slug, n, section }: { slug: string; n: number; section?: Section }) {
  const course = courses.find((item) => item.slug === slug)
  const entry = course?.chapters.find((chapter) => chapter.n === n)
  if (!course || !entry) {
    const soon = course?.total !== undefined && n > 0 && n <= course.total
    return (
      <Message title={soon ? `Le chapitre ${n} arrive bientôt.` : 'Oups, ce chapitre n’existe pas.'}>
        <a href={course ? courseHref(course.slug) : '#bibliotheque'} className={primaryButton}>
          {course ? 'Voir le sommaire du cours' : 'Voir tous les cours'}
        </a>
      </Message>
    )
  }
  return <ChapterPage key={`${slug}/${n}`} course={course} n={n} title={entry.title} section={section} />
}

export function Message({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="shell grid min-h-[60dvh] place-content-center justify-items-center gap-6 text-center">
      <h1 className="text-4xl font-semibold">{title}</h1>
      {children}
    </div>
  )
}

type Tale = (page: Omit<LivreProps, 'story'>) => ReactNode

/** Le livre d'un chapitre ou d'une porte, prêt à s'ouvrir ; rien si le site public ne l'a pas encore. */
async function loadTale(course: string, n: number, door: boolean): Promise<Tale | null> {
  if (door) {
    if (!loadDoor) return null
    const [{ default: Porte }, story] = await Promise.all([loadDoor(), loadDoorStory(n)])
    return (page) => <Porte {...page} story={story} />
  }
  if (!loadBook) return null
  const [{ default: Livre }, story] = await Promise.all([loadBook(), loadStory(course, n)])
  return (page) => <Livre {...page} story={story} />
}

function ChapterPage({ course, n, title, section }: { course: Course; n: number; title: string; section?: Section }) {
  const [chapter, setChapter] = useState<Chapter | 'error' | null>(null)
  /** Le chapitre ou la porte écrits comme un livre, s'ils le sont déjà. */
  const [tale, setTale] = useState<Tale | null>(null)
  const doorTitle = doorStoryOf(course.slug, n)?.title
  const storyTitle = doorTitle ?? storyOf(course.slug, n)?.title
  const heading = useRef<HTMLHeadingElement>(null)
  const store = useProgress()
  const { done } = progressOf(store, course)
  const index = course.chapters.findIndex((item) => item.n === n)
  const previous = course.chapters[index - 1]
  const next = course.chapters[index + 1]
  const bookTitle = bookOf(course)?.title ?? ''
  const door = doorOf(course.slug, n)
  const adventure = adventureOf(course.slug, n)
  const heroTitle = door?.name ?? storyTitle ?? title
  const stars = store.stars[`${course.slug}/${n}`] ?? 0

  useEffect(() => {
    let current = true
    Promise.all([loadChapter(course.slug, n), storyTitle ? loadTale(course.slug, n, doorTitle !== undefined) : null]).then(
      ([loaded, written]) => {
        if (!current) return
        setTale(() => written)
        setChapter(loaded)
      },
      () => current && setChapter('error'),
    )
    setLast(course.slug, n)
    document.title = `${heroTitle} — ${bookTitle} — Subuluna`
    scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
    return () => {
      current = false
      document.title = HOME_TITLE
    }
  }, [course.slug, n, storyTitle, doorTitle, heroTitle, bookTitle])

  // Lien direct vers une étape, une fois le chapitre chargé.
  useEffect(() => {
    if (!section || !chapter || chapter === 'error') return
    // Dans un livre, c'est lui qui s'ouvre à la bonne page.
    if (storyTitle && section !== 'lecon') return
    goToSection(section === 'lecon' ? 'chapitre-onglets' : section)
  }, [section, chapter, storyTitle])

  // Changer de porte ou d'onglet coupe la voix en cours.
  const lesson = section === 'lecon'
  useEffect(() => stop, [lesson])

  return (
    <div className="shell pb-10" style={{ '--ar-size': ARABIC_SIZES[store.size] } as CSSProperties}>
      <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center justify-between gap-3 pt-5">
        <div className="flex flex-wrap gap-2">
          <a href="#accueil" className={ghostButton} aria-label="Accueil">
            <House size={18} aria-hidden />
          </a>
          <a href={courseHref(course.slug)} className={ghostButton}>
            <ListTree size={18} aria-hidden />
            Sommaire du cours
          </a>
        </div>
        <Settings />
      </nav>

      {!storyTitle && <DoorStrip course={course} n={n} doors={door !== undefined} />}

      <header className={storyTitle ? 'sr-only' : 'mt-6 flex flex-wrap items-end justify-between gap-4'}>
        <div>
          <p className="font-display font-semibold text-mango">
            {door ? `Porte ${n}` : `Chapitre ${n}`} · {bookTitle}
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
        <>
          <div id="chapitre-onglets" className="mt-6 flex scroll-mt-28 flex-wrap items-center gap-2">
            <Tab href={chapterHref(course.slug, n)} active={!lesson} icon={Gamepad2}>
              {storyTitle ? 'Le livre' : 'Je pratique'}
            </Tab>
            <Tab href={chapterHref(course.slug, n, 'lecon')} active={lesson} icon={BookOpen}>
              {doorTitle ? 'La leçon' : storyTitle ? 'La grammaire' : 'Leçon détaillée'}
            </Tab>
            {storyTitle && <Stars count={stars} size={26} className="ml-auto" />}
          </div>
          {tale ? (
            <>
              {tale({ course, chapter, section, next: next?.n })}
              <DoorStrip course={course} n={n} doors={door !== undefined} />
            </>
          ) : (
            <>
              {/* Les deux vues restent montées : passer à la leçon ne fait pas perdre la partie en cours. */}
              <div hidden={lesson}>
                <Steps recap={chapter.keyPoints.length > 0} />
                <div className="mt-8 space-y-14">
                  {adventure ? <AdventureIntro course={course.slug} adventure={adventure} /> : <ChapterIntro n={n} chapter={chapter} />}
                  {adventure ? <Workshop adventure={adventure} /> : <ListenWorkshop chapter={chapter} />}
                  <Recap chapter={chapter} adventure={adventure} lessonHref={chapterHref(course.slug, n, 'lecon')} />
                  <MiniGame course={course.slug} chapter={n} adventure={adventure} content={chapter} next={next?.n} />
                </div>
              </div>
              <div hidden={!lesson}>
                <DetailedLesson chapter={chapter}>
                  <Review course={course.slug} chapter={n} content={chapter} door={adventure !== undefined} />
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button type="button" aria-pressed={done.has(n)} onClick={() => setDone(course.slug, n, !done.has(n))} className={done.has(n) ? ghostButton : primaryButton}>
                      {done.has(n) && <Check size={17} aria-hidden />}
                      {done.has(n) ? 'Chapitre terminé' : 'Marquer comme terminé'}
                    </button>
                    <a href={chapterHref(course.slug, n, 'jeu')} className={ghostButton}>
                      <Gamepad2 size={18} aria-hidden /> Aller au mini-exercice
                    </a>
                  </div>
                </DetailedLesson>
              </div>
            </>
          )}
        </>
      )}

      <nav aria-label="Chapitre précédent et suivant" className="mt-12 grid gap-4 sm:grid-cols-2">
        {previous ? (
          <a href={chapterHref(course.slug, previous.n)} rel="prev" className={step}>
            <span className="flex items-center gap-2 text-sm font-semibold text-muted">
              <ArrowLeft size={16} aria-hidden />
              {door ? 'Porte précédente' : 'Précédent'}
            </span>
            <Rich>{titleOf(course, previous.n, previous.title)}</Rich>
          </a>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <a href={chapterHref(course.slug, next.n)} rel="next" className={`${step} sm:items-end sm:text-right`}>
            <span className="flex items-center gap-2 text-sm font-semibold text-muted">
              {door ? 'Porte suivante' : 'Suivant'}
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
  const door = doorOf(course.slug, n)
  return door ? `Porte ${n} : ${door.name}` : `${n}. ${storyOf(course.slug, n)?.title ?? fallback}`
}

function Tab({ href, active, icon: Icon, children }: { href: string; active: boolean; icon: LucideIcon; children: ReactNode }) {
  return (
    <a
      href={href}
      aria-current={active ? 'true' : undefined}
      className={`inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-display font-semibold transition-colors ${active ? 'bg-ink text-page shadow-lg' : 'bg-card text-muted ring-2 ring-line hover:text-ink'}`}
    >
      <Icon size={19} aria-hidden /> {children}
    </a>
  )
}

/** Le plan du chapitre, annoncé d'emblée : quatre étapes courtes. */
function Steps({ recap }: { recap: boolean }) {
  const steps = [
    ['objectif', 'Objectif'],
    ['atelier', 'Atelier et écoute'],
    ...(recap ? [['recap', 'Fiche récap']] : []),
    ['jeu', 'Mini-exercice'],
  ] as const
  return (
    <ol aria-label="Les étapes du chapitre" className="mt-5 flex flex-wrap gap-2">
      {steps.map(([id, label], i) => (
        <li key={id}>
          <button type="button" onClick={() => goToSection(id!)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sand pr-4 pl-1.5 font-display text-sm font-semibold hover:bg-teal/15">
            <Bubble>{i + 1}</Bubble> {label}
          </button>
        </li>
      ))}
    </ol>
  )
}

/** Écoute des mots et phrases du chapitre, pour les cours sans porte. */
function ListenWorkshop({ chapter }: { chapter: Chapter }) {
  const [all, setAll] = useState(false)
  const items = listenItems(chapter)
  if (!items.length) return null
  const shown = all ? items : items.slice(0, 9)
  // Par groupes de trois : la répétition en chaîne reste courte.
  const tracks = shown.map(textTrack)
  const groups = tracks.flatMap((_, i) => (i % 3 ? [] : [tracks.slice(i, i + 3)]))
  return (
    <section id="atelier" tabIndex={-1} aria-labelledby="atelier-titre" className="scroll-mt-28 outline-none">
      <p className="kicker">Étape 2 · Atelier et écoute</p>
      <h2 id="atelier-titre" className="text-3xl font-semibold md:text-4xl">
        Écoute, répète, puis lis tout seul
      </h2>
      <RepeatBar id="textes" groups={groups} className="mt-5" />
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => (
          <ListenCard key={item.ar} {...item} />
        ))}
      </ul>
      {items.length > shown.length && (
        <div className="mt-5 text-center">
          <button type="button" onClick={() => setAll(true)} className={ghostButton}>
            Voir les {items.length - shown.length} autres
          </button>
        </div>
      )}
    </section>
  )
}

function ListenCard({ ar, tr, fr }: { ar: string; tr: string; fr: string }) {
  const { translit } = useProgress()
  return (
    <li className="card flex flex-col items-center gap-2 p-5 text-center">
      <p className="text-2xl">
        <Arabic>{ar}</Arabic>
      </p>
      {translit && <p className="text-sm text-muted italic">{tr}</p>}
      {fr && (
        <p className="mb-1 font-semibold">
          <Rich>{cleanLesson(fr)}</Rich>
        </p>
      )}
      {/* Le texte vocalisé part toujours à la voix, quelle que soit la densité affichée. */}
      <ListenButton track={textTrack({ ar, tr })} className="mt-auto" />
    </li>
  )
}

/** Fiche récap : ce qu'il faut garder du chapitre, en une carte. */
function Recap({ chapter, adventure, lessonHref }: { chapter: Chapter; adventure?: Adventure; lessonHref: string }) {
  if (!chapter.keyPoints.length) return null
  return (
    <section id="recap" tabIndex={-1} aria-labelledby="recap-titre" className="card scroll-mt-28 border-sun/50 bg-sun/8 p-6 outline-none md:p-8">
      <p className="kicker">Étape 3 · Fiche récap</p>
      <h2 id="recap-titre" className="text-3xl font-semibold md:text-4xl">
        Je retiens
      </h2>
      {adventure && adventure.letters.length > 0 && (
        <div className="mt-5 overflow-x-auto" tabIndex={0} role="group" aria-label="Tableau des lettres du chapitre">
          <table className="w-full text-center">
            <thead className="font-display text-sm text-muted">
              <tr>
                {['Lettre', 'Courtes', 'Longues', 'Tanwîn'].map((head) => (
                  <th key={head} scope="col" className="px-3 py-2 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {adventure.letters.map((letter) => (
                <tr key={letter.ar} className="border-t-2 border-line">
                  <th scope="row" className="px-3 py-2 font-display font-semibold whitespace-nowrap">
                    <Rich alwaysVowelled>{`${letter.ar} ${letter.tr}`}</Rich>
                  </th>
                  {(['courte', 'longue', 'tanwin'] as const).map((kind) => (
                    <td key={kind} className="px-3 py-2 whitespace-nowrap">
                      <span lang="ar" dir="rtl" className="text-2xl">
                        {syllablesOf(letter)
                          .filter((syllable) => syllable.kind === kind)
                          .map((syllable) => syllable.ar)
                          .join('  ')}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ul className="mt-5 grid gap-3 md:grid-cols-2">
        {chapter.keyPoints.map((point, i) => (
          <li key={i} className="flex gap-3 rounded-2xl bg-card p-4 font-semibold">
            <Check size={20} aria-hidden className="mt-1 shrink-0 text-garden" strokeWidth={3} />
            <span>
              <Rich>{cleanLesson(point)}</Rich>
            </span>
          </li>
        ))}
      </ul>
      <a href={lessonHref} className={`${ghostButton} mt-6`}>
        <BookOpen size={18} aria-hidden /> Lire la leçon détaillée
      </a>
    </section>
  )
}

function AdventureIntro({ course, adventure }: { course: string; adventure: Adventure }) {
  return (
    <section id="objectif" tabIndex={-1} aria-label="Objectif et scène de la porte" className="scroll-mt-28 outline-none grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <ScenePlayer course={course} adventure={adventure} />
      <div className="card flex flex-col justify-center gap-4 p-6">
        <p className="font-display text-sm font-semibold tracking-wide text-teal-deep uppercase night:text-teal">Étape 1 · Objectif</p>
        <p className="font-display text-xl font-semibold">{adventure.letters.length ? 'À la fin, tu sauras lire, écouter et écrire ces lettres.' : 'À la fin, tu liras des mots entiers à voix haute.'}</p>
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
function ChapterIntro({ n, chapter }: { n: number; chapter: Chapter }) {
  const goals = chapter.keyPoints.slice(0, 3)
  return (
    <section id="objectif" tabIndex={-1} aria-label="Objectif du chapitre" className="card scroll-mt-28 outline-none grid overflow-hidden p-0 md:grid-cols-[1fr_1.2fr]">
      <Scene theme={n} plan="grande_soeur" className="aspect-[16/10] md:aspect-auto md:min-h-72" />
      <div className="p-6 md:p-8">
        <p className="font-display text-sm font-semibold tracking-wide text-teal-deep uppercase night:text-teal">Étape 1 · Objectif</p>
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
        <button type="button" onClick={() => goToSection('atelier')} className={`${primaryButton} mt-6`}>
          Commencer l’atelier
        </button>
      </div>
    </section>
  )
}

/** La leçon complète du manuel, avec son sommaire. */
function DetailedLesson({ chapter, children }: { chapter: Chapter; children: ReactNode }) {
  return (
    <article id="lecon" className="card mt-6 p-6 md:p-10">
      <div className="mx-auto max-w-3xl">
        {chapter.summary && (
          <p className="mb-6 rounded-2xl bg-sand p-5 text-lg leading-relaxed">
            <Rich>{cleanLesson(chapter.summary)}</Rich>
          </p>
        )}
        <Lesson chapter={chapter} />
        {children}
      </div>
    </article>
  )
}

const DENSITIES: [Density, string, string][] = [
  ['tout', 'Tout vocalisé', 'Toutes les voyelles, pour apprendre'],
  ['allege', 'Allégé', 'Shadda et tanwîn seulement, pour s’entraîner'],
  ['sans', 'Sans voyelles', 'Comme dans un livre, pour les lecteurs avancés'],
]

export function Settings() {
  const store = useProgress()
  const tool = 'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-2.5 sm:px-3.5 font-display text-sm font-semibold transition-colors disabled:opacity-35'
  return (
    <div role="toolbar" aria-label="Réglages de lecture" className="flex items-center gap-1 rounded-full bg-card p-1.5 ring-2 ring-line sm:gap-1.5">
      <label className={`${tool} text-muted`}>
        <span className="max-sm:sr-only">Voyelles</span>
        <select value={store.density} onChange={(event) => update(() => ({ density: event.target.value as Density }))} className="min-h-9 rounded-full bg-sand px-2 text-ink">
          {DENSITIES.map(([id, label, hint]) => (
            <option key={id} value={id} title={hint}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <button type="button" aria-pressed={store.translit} onClick={() => update(({ translit }) => ({ translit: !translit }))} className={`${tool} ${store.translit ? 'bg-teal text-white night:text-page' : 'text-muted'}`}>
        <span aria-hidden className="sm:hidden">
          abc
        </span>
        <span className="max-sm:sr-only">Translittération</span>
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
function DoorStrip({ course, n, doors }: { course: Course; n: number; doors: boolean }) {
  const store = useProgress()
  const { done, percent } = progressOf(store, course)
  const list = useRef<HTMLOListElement>(null)
  useEffect(() => {
    // Le bandeau seul défile : sous un livre, il ne doit pas entraîner la page.
    const [rail, item] = [list.current, list.current?.querySelector('[aria-current]')?.parentElement]
    if (rail && item) rail.scrollLeft += item.getBoundingClientRect().left + item.clientWidth / 2 - rail.getBoundingClientRect().left - rail.clientWidth / 2
  }, [n])
  return (
    <div className="mt-5">
      <ol ref={list} className="rail -mx-4 flex gap-2 overflow-x-auto px-4 py-2" aria-label={doors ? 'Les portes' : 'Chapitres du cours'}>
        {course.chapters.map((chapter) => {
          const current = chapter.n === n
          const stars = store.stars[`${course.slug}/${chapter.n}`] ?? 0
          return (
            <li key={chapter.n} className="shrink-0">
              <a
                href={chapterHref(course.slug, chapter.n)}
                aria-current={current ? 'page' : undefined}
                title={chapter.title}
                className={`relative flex min-h-14 min-w-14 flex-col items-center justify-center rounded-2xl px-3 font-display font-semibold transition-transform hover:-translate-y-0.5 ${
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
        <ProgressBar percent={percent} label={`${done.size} sur ${course.chapters.length} ${doors ? 'portes ouvertes' : 'chapitres terminés'}`} className="min-w-60 flex-1" />
        {done.size > 0 && (
          <button type="button" onClick={() => confirm('Effacer ta progression dans ce cours ?') && resetCourse(course.slug)} className="min-h-11 text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink">
            Effacer ma progression
          </button>
        )}
      </div>
    </div>
  )
}
