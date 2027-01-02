import { BookHeart, ChevronLeft, ChevronRight, Compass, createLucideIcon, DoorOpen, Gamepad2, Lock, Play, Sparkles, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { ADVENTURE_COURSE, workshopKind } from '../data/adventures'
import { books, type Book, type ThemeId, themeOf } from '../data/catalog'
import { syllablesOf } from '../data/letters'
import { courseOf, nounOf } from '../data/courses'
import { allDoors } from '../data/portes'
import { progressOf, useProgress } from '../lib/progress'
import { chapterHref, courseHref } from '../lib/route'
import { Orientation } from './Orientation'
import { Scene, type Plan } from './Scene'
import { funButton, ghostButton, ProgressBar, Stars } from './ui'

type TabId = 'aventures' | 'langue' | 'coran' | 'jeux'

interface HubItem {
  id: string
  kicker: string
  title: string
  subtitle: string
  glyph: string
  color: string
  plan: Plan
  /** Décor de la scène (1 à 10). */
  theme: number
  cta: string
  href?: string
  book?: Book
  stars?: number
  soon?: boolean
}

/** « ع » et « A » : l'arabe et le français, au trait des autres icônes. */
const ArabicFrench = createLucideIcon('arabic-french', [
  ['path', { d: 'M9.4 3C8.7 2.3 7.8 2 6.8 2 5 2 3.7 3.2 3.7 4.9 3.7 6.9 5.3 8 7.3 8c1.2 0 2.5-.3 3.7-.9C5.6 8.6 2 11 2 14.2 2 16.9 4.2 18.2 7 18.2c1.2 0 2.3-.2 3.3-.6', key: 'ayn' }],
  ['path', { d: 'm22 22-4.5-9-4.5 9', key: 'a' }],
  ['path', { d: 'M14.5 19h6', key: 'barre' }],
])

const tabs: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: 'aventures', label: 'Les seize portes', icon: DoorOpen },
  { id: 'langue', label: 'Parcours Langue arabe', icon: ArabicFrench },
  { id: 'coran', label: 'Coran & Tajwid', icon: BookHeart },
  { id: 'jeux', label: 'Mini-jeux', icon: Gamepad2 },
]

const PALETTE = ['var(--teal)', 'var(--mango)', 'var(--garden)', 'var(--sun)', 'var(--rose)']
const color = (i: number) => PALETTE[i % PALETTE.length]!

function bookItem(book: Book, i: number, plan: Plan, store: ReturnType<typeof useProgress>): HubItem {
  const course = courseOf(book)
  const resume = course ? progressOf(store, course) : undefined
  return {
    id: book.id,
    kicker: course ? `${course.chapters.length} ${nounOf(course.slug)}s${course.total ? ` ouverts sur ${course.total}` : ''}` : 'Bientôt',
    title: book.title,
    subtitle: book.subtitle,
    glyph: book.arabicTitle ?? themeOf(book).arabic ?? 'ع',
    color: color(i),
    plan,
    theme: (i % 10) + 1,
    cta: !course ? 'Voir le livre' : resume?.started ? 'Reprendre le cours' : 'Découvrir le cours',
    href: course ? courseHref(course.slug) : undefined,
    book,
    soon: !course,
  }
}

const byTheme = (theme: ThemeId) => books.filter((book) => book.theme === theme).sort((a, b) => Number(!courseOf(a)) - Number(!courseOf(b)))

function useItems(tab: TabId): HubItem[] {
  const store = useProgress()
  return useMemo(() => {
    const starsOf = (n: number) => store.stars[`${ADVENTURE_COURSE}/${n}`] ?? 0
    switch (tab) {
      case 'aventures':
        return [
          ...allDoors.map((door, i) => ({
            id: `porte-${door.n}`,
            kicker: `Porte ${door.n}`,
            title: door.name,
            subtitle: `Le mot magique : ${door.word.tr}, « ${door.word.fr} »`,
            glyph: door.adventure?.letters.length ? door.adventure.letters.map((letter) => letter.ar).join(' ') : door.word.ar,
            color: color(i),
            plan: 'porte' as Plan,
            theme: door.n,
            cta: starsOf(door.n) ? 'Rejouer la porte' : 'Ouvrir la porte',
            href: chapterHref(ADVENTURE_COURSE, door.n),
            stars: starsOf(door.n),
          })),
        ]
      case 'langue':
        return byTheme('05-langue-arabe').map((book, i) => bookItem(book, i, 'grande_soeur', store))
      case 'coran':
        return byTheme('01-coran-et-tajwid').map((book, i) => bookItem(book, i + 1, 'groupe', store))
      case 'jeux':
        return allDoors.flatMap((door, i) => [
          {
            id: `atelier-${door.n}`,
            kicker: door.adventure && workshopKind(door.adventure) === 'lettres' ? 'Atelier des lettres' : 'Atelier de lecture',
            title: door.name,
            subtitle: door.adventure && workshopKind(door.adventure) === 'lettres' ? 'Voyelles, formes et mots de chaque lettre.' : 'Touche chaque mot et lis-le à voix haute !',
            glyph: door.adventure?.letters[0]
              ? syllablesOf(door.adventure.letters[0])
                  .slice(0, 3)
                  .map((item) => item.ar)
                  .join(' ')
              : door.word.ar,
            color: color(i + 1),
            plan: 'grande_soeur' as Plan,
            theme: door.n,
            cta: 'Jouer à l’atelier',
            href: chapterHref(ADVENTURE_COURSE, door.n, 'atelier'),
          },
          {
            id: `jeu-${door.n}`,
            kicker: `Défi de la porte ${door.n}`,
            title: 'Gagne 3 étoiles',
            subtitle: door.adventure ? 'Reconnais les voyelles et retrouve l’image du mot magique.' : 'Dix questions sur ce que tu viens de lire.',
            glyph: door.word.ar,
            color: color(i),
            plan: 'porte' as Plan,
            theme: door.n,
            cta: 'Lancer le défi',
            href: chapterHref(ADVENTURE_COURSE, door.n, 'jeu'),
            stars: starsOf(door.n),
          },
        ])
    }
  }, [tab, store])
}

export function Hub({ onPreview }: { onPreview: (book: Book) => void }) {
  const [tab, setTab] = useState<TabId>('aventures')
  const [guide, setGuide] = useState(false)
  const items = useItems(tab)
  const store = useProgress()
  // On arrive sur la première porte à ouvrir.
  const firstOpen = tab === 'aventures' ? Math.max(0, items.findIndex((item) => (item.stars ?? 0) < 2)) : 0
  const [active, setActive] = useState(firstOpen)
  const rail = useRef<HTMLDivElement>(null)
  const current = items[Math.min(active, items.length - 1)]!

  const switchTab = (id: TabId) => {
    setTab(id)
    setActive(0)
  }

  useEffect(() => {
    const tile = rail.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)
    tile?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [active, tab])

  const move = (step: number) => {
    const next = Math.min(items.length - 1, Math.max(0, active + step))
    setActive(next)
    rail.current?.querySelector<HTMLElement>(`[data-index="${next}"]`)?.focus({ preventScroll: true })
  }

  const onKey = (event: KeyboardEvent) => {
    const steps: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, Home: -items.length, End: items.length }
    if (event.key in steps) {
      event.preventDefault()
      move(steps[event.key]!)
    }
  }

  const open = (item: HubItem) => {
    if (item.href) location.hash = item.href.slice(1)
    else if (item.book) onPreview(item.book)
  }

  const onTabKey = (event: KeyboardEvent) => {
    const index = tabs.findIndex((item) => item.id === tab)
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = tabs[(index + step + tabs.length) % tabs.length]!
    switchTab(next.id)
    document.getElementById(`onglet-${next.id}`)?.focus()
  }

  return (
    <section id="accueil" aria-labelledby="accueil-titre" className="shell pt-6 pb-14 md:pt-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="flex flex-wrap items-baseline gap-x-3 font-display text-[2rem] leading-tight font-semibold text-mango md:text-[2.5rem]">
            <span lang="ar" dir="rtl">
              السَّلَامُ عَلَيْكُمْ
            </span>
            <span aria-hidden>·</span>
            <span className="text-[0.82em]">Bienvenue !</span>
          </p>
          <h1 id="accueil-titre" className="mt-1 text-4xl leading-tight font-semibold md:text-5xl">
            Quelle porte <span className="text-teal-deep night:text-teal"><span className="whitespace-nowrap">ouvres-tu</span> aujourd’hui ?</span>
          </h1>
          <button type="button" onClick={() => setGuide(true)} className={`${ghostButton} mt-4`}>
            <Compass size={19} aria-hidden /> Par où commencer ?
          </button>
          <Orientation open={guide} onClose={() => setGuide(false)} />
        </div>
        <LevelCard store={store} />
      </div>

      <div role="tablist" aria-label="Choisir un univers" onKeyDown={onTabKey} className="rail -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 py-2 md:mx-0 md:px-0">
        {tabs.map(({ id, label, icon: Icon }) => {
          const selected = id === tab
          return (
            <button
              key={id}
              id={`onglet-${id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="scene-hub"
              tabIndex={selected ? 0 : -1}
              onClick={() => switchTab(id)}
              className={`inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full px-5 font-display font-semibold transition-all ${
                selected ? 'bg-ink text-page shadow-lg' : 'bg-card text-muted ring-2 ring-line hover:text-ink'
              }`}
            >
              <Icon size={19} aria-hidden />
              {label}
            </button>
          )
        })}
      </div>

      {/* Scène de la carte active, en grand derrière le bandeau. */}
      <div id="scene-hub" role="tabpanel" aria-labelledby={`onglet-${tab}`} className="relative mt-4">
        <Scene theme={current.theme} plan={current.plan} open={(current.stars ?? 0) >= 2} className="h-[22rem] rounded-[2rem] ring-4 ring-card soft-shadow md:h-[26rem]">
          <div className="absolute inset-0 bg-gradient-to-r from-page/95 via-page/70 to-transparent md:via-page/40" />
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.25 }}
              className="relative flex h-full max-w-md flex-col justify-center p-6 md:p-10"
              aria-live="polite"
            >
              <p className="font-display text-sm font-semibold tracking-wide uppercase" style={{ color: current.color }}>
                {current.kicker}
              </p>
              <h2 className="mt-1 text-3xl leading-tight font-semibold md:text-4xl">{current.title}</h2>
              <p className="mt-2 font-semibold text-muted">{current.subtitle}</p>
              {current.stars !== undefined && <Stars count={current.stars} size={26} className="mt-3" />}
              <div className="mt-5">
                <button type="button" onClick={() => open(current)} className={funButton}>
                  {current.soon ? <Lock size={18} aria-hidden /> : <Play size={18} aria-hidden className="fill-white" />}
                  {current.cta}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </Scene>

        <div className="relative -mt-14 px-2 md:px-14">
          <ArrowButton side="left" disabled={active === 0} onClick={() => move(-1)} />
          <div
            ref={rail}
            role="listbox"
            aria-label="Cartes, flèches gauche et droite pour choisir, Entrée pour ouvrir"
            aria-orientation="horizontal"
            onKeyDown={onKey}
            className="rail flex gap-5 overflow-x-auto px-[calc(50%-5.5rem)] pt-6 pb-8"
          >
            {items.map((item, index) => (
              <Tile
                key={item.id}
                item={item}
                index={index}
                active={index === active}
                onSelect={() => (index === active ? open(item) : setActive(index))}
                onEnter={() => open(item)}
              />
            ))}
          </div>
          <ArrowButton side="right" disabled={active === items.length - 1} onClick={() => move(1)} />
        </div>
        <p className="hidden text-center text-sm font-semibold text-muted md:block" aria-hidden>
          <kbd className="rounded-md bg-sand px-1.5">←</kbd> <kbd className="rounded-md bg-sand px-1.5">→</kbd> pour choisir · <kbd className="rounded-md bg-sand px-1.5">Entrée</kbd> pour ouvrir
        </p>
      </div>
    </section>
  )
}

function Tile({ item, index, active, onSelect, onEnter }: { item: HubItem; index: number; active: boolean; onSelect: () => void; onEnter: () => void }) {
  return (
    <div
      role="option"
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      data-index={index}
      data-active={active}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onEnter()
        }
      }}
      aria-label={`${item.kicker} : ${item.title}${item.soon ? ', bientôt' : ''}`}
      className="tile relative flex h-56 w-44 shrink-0 cursor-pointer flex-col overflow-hidden rounded-3xl bg-card p-4 text-left soft-shadow"
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-24 opacity-90" style={{ background: `linear-gradient(135deg, ${item.color}, color-mix(in srgb, ${item.color}, white 35%))` }} />
      <span
        aria-hidden
        lang="ar"
        dir="rtl"
        className={`relative text-center text-white drop-shadow ${item.book ? '-mx-2 -mt-4 grid h-24 shrink-0 place-items-center text-[1.6rem] leading-[1.6]! text-balance' : `mt-1 block truncate leading-[1.6]! ${item.glyph.split(' ').length > 3 ? '-mx-2 text-3xl' : 'text-4xl'}`}`}
      >
        {item.glyph}
      </span>
      <span className="relative mt-auto font-display text-xs font-semibold tracking-wide uppercase" style={{ color: item.color }}>
        {item.kicker}
      </span>
      <span className="relative line-clamp-2 font-display leading-snug font-semibold">{item.title}</span>
      {item.stars !== undefined ? (
        <Stars count={item.stars} size={15} className="relative mt-1" />
      ) : item.soon ? (
        <span className="relative mt-1 inline-flex items-center gap-1 text-xs font-semibold text-muted">
          <Lock size={12} aria-hidden /> Bientôt
        </span>
      ) : (
        <span className="relative mt-1 inline-flex items-center gap-1 text-xs font-semibold text-garden">
          <Sparkles size={12} aria-hidden /> À jouer
        </span>
      )}
    </div>
  )
}

function ArrowButton({ side, disabled, onClick }: { side: 'left' | 'right'; disabled: boolean; onClick: () => void }) {
  const Icon = side === 'left' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      tabIndex={-1}
      aria-label={side === 'left' ? 'Carte précédente' : 'Carte suivante'}
      className={`absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-card text-ink ring-2 ring-line soft-shadow transition hover:scale-110 hover:text-teal-deep disabled:opacity-30 md:grid ${side === 'left' ? 'left-0' : 'right-0'}`}
    >
      <Icon size={26} aria-hidden />
    </button>
  )
}

/** Niveau et étoiles, gardés dans ce navigateur. */
function LevelCard({ store }: { store: ReturnType<typeof useProgress> }) {
  const starsOf = (n: number) => store.stars[`${ADVENTURE_COURSE}/${n}`] ?? 0
  const earned = allDoors.reduce((sum, door) => sum + starsOf(door.n), 0)
  const max = allDoors.length * 3
  const opened = allDoors.filter((door) => starsOf(door.n) >= 2).length
  const next = allDoors.find((door) => starsOf(door.n) < 2)
  return (
    <div className="card flex w-full items-center gap-4 p-4 lg:max-w-md">
      <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sun to-mango font-display text-white shadow-inner">
        <span className="text-xs leading-none font-semibold uppercase">Niveau</span>
        <span className="-mt-3 text-3xl leading-none font-bold">{opened + 1}</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="flex items-center justify-between gap-2 font-display font-semibold">
          <span>
            {opened} porte{opened > 1 ? 's' : ''} ouverte{opened > 1 ? 's' : ''}
          </span>
          <span className="text-sun">
            ★ {earned} / {max}
          </span>
        </p>
        <ProgressBar
          percent={(earned / max) * 100}
          label={next ? `Prochaine : Porte ${next.n} : ${next.name}` : 'Toutes les portes sont ouvertes, bravo !'}
          className="mt-1.5"
        />
      </div>
    </div>
  )
}
