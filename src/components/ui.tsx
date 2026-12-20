import { ArrowRight, Check, Clock } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import type { Book } from '../data/catalog'
import { courseOf } from '../data/courses'
import { progressOf, useProgress } from '../lib/progress'
import { chapterHref } from '../lib/route'

const button =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-200'
export const primaryButton = `${button} bg-gold text-night hover:bg-gold-light`
export const ghostButton = `${button} border border-gold/35 text-ivory hover:border-gold-light hover:text-gold-light`

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px' }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Reveal className="mb-10 max-w-2xl md:mb-14">
      <h2 className="font-serif text-4xl leading-tight font-semibold md:text-5xl">{title}</h2>
      {children && <p className="mt-4 leading-relaxed text-slate-soft">{children}</p>}
    </Reveal>
  )
}

/** Filtre ou onglet : bouton à deux états. */
export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 shrink-0 rounded-full border px-4 text-sm transition-colors ${
        active ? 'border-gold bg-gold text-night' : 'border-gold/20 text-slate-soft hover:border-gold-light/60 hover:text-ivory'
      }`}
    >
      {children}
    </button>
  )
}

export function ProgressBar({ percent, label, className = '' }: { percent: number; label: string; className?: string }) {
  return (
    <div className={className}>
      <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-white/8">
        <div className="h-full rounded-full bg-gold transition-[width] duration-500" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2 text-sm text-slate-soft">{label}</p>
    </div>
  )
}

export function StatusBadge({ book }: { book: Book }) {
  const available = courseOf(book) !== undefined
  const Icon = available ? Check : Clock
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
        available ? 'border-gold/50 bg-gold/12 text-gold-light' : 'border-slate-soft/25 text-slate-soft'
      }`}
    >
      <Icon size={13} aria-hidden />
      {available ? 'Cours disponible' : 'En cours de relecture'}
    </span>
  )
}

/** Commence, reprend ou revoit un cours selon la progression. */
export function StartButton({ book, className = '' }: { book: Book; className?: string }) {
  const course = courseOf(book)
  const store = useProgress()
  if (!course) {
    return (
      <button type="button" disabled className={`${button} cursor-not-allowed bg-white/5 text-slate-soft ${className}`}>
        Cours à venir
      </button>
    )
  }
  const { started, resume, percent } = progressOf(store, course)
  const label = percent === 100 ? 'Revoir' : started ? 'Reprendre' : 'Commencer'
  return (
    <a href={chapterHref(course.slug, resume)} className={`${primaryButton} ${className}`} aria-label={`${label} « ${book.title} », chapitre ${resume}`}>
      {label}
      <ArrowRight size={17} aria-hidden />
    </a>
  )
}

export function CourseProgress({ book, className }: { book: Book; className?: string }) {
  const course = courseOf(book)
  const store = useProgress()
  if (!course) return null
  const { done, percent, started } = progressOf(store, course)
  return started ? <ProgressBar percent={percent} label={`${done.size} sur ${course.chapters.length} chapitres terminés`} className={className} /> : null
}
