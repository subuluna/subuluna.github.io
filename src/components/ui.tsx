import { ArrowRight, Check, Clock, Star } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import type { Book } from '../data/catalog'
import { courseOf, nounOf } from '../data/courses'
import { progressOf, useProgress } from '../lib/progress'
import { chapterHref, courseHref } from '../lib/route'

const button =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-display text-base font-semibold transition-[transform,background-color,box-shadow] duration-200 active:scale-95'
export const primaryButton = `${button} bg-teal-deep text-white shadow-[0_6px_0_rgb(0_0_0/0.15)] hover:-translate-y-0.5 hover:bg-teal`
export const funButton = `${button} bg-mango text-white shadow-[0_6px_0_rgb(154_52_18/0.45)] hover:-translate-y-0.5`
export const ghostButton = `${button} border-2 border-line bg-card text-ink hover:border-teal hover:text-teal-deep night:hover:text-teal`

export const CONTACT = 'contact@subuluna.fr'

/** Un lien vers l'extérieur quand l'adresse est connue, sinon le texte seul. */
export function Linked({ href, children }: { href?: string; children: ReactNode }) {
  if (!href) return children
  return (
    <a href={href} target="_blank" rel="noreferrer" className="underline underline-offset-2">
      {children}
    </a>
  )
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px' }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ title, accent, kicker, center = false, children }: { title: string; /** Fin du titre, en couleur. */ accent?: string; kicker?: string; center?: boolean; children?: ReactNode }) {
  return (
    <Reveal className={`mb-10 max-w-2xl md:mb-14 ${center ? 'mx-auto text-center' : ''}`}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 className="mt-1 text-4xl leading-tight font-semibold md:text-5xl">
        {title}
        {accent && <span className="text-teal-deep night:text-teal"> {accent}</span>}
      </h2>
      {children && <p className="mt-3 text-lg leading-relaxed text-muted">{children}</p>}
    </Reveal>
  )
}

/** Filtre ou onglet : bouton à deux états. */
export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 shrink-0 rounded-full border-2 px-4 font-display text-sm font-medium transition-colors ${
        active ? 'border-teal bg-teal text-white night:text-page' : 'border-line bg-card text-muted hover:border-teal hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}

export function ProgressBar({ percent, label, className = '' }: { percent: number; label: string; className?: string }) {
  return (
    <div className={className}>
      <div aria-hidden className="h-3 overflow-hidden rounded-full bg-sand">
        <div className="h-full rounded-full bg-gradient-to-r from-teal to-garden transition-[width] duration-500" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2 text-sm font-semibold text-muted">{label}</p>
    </div>
  )
}

/** Trois étoiles, pleines selon le score. */
export function Stars({ count, max = 3, size = 20, className = '' }: { count: number; max?: number; size?: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} role="img" aria-label={`${count} étoile${count > 1 ? 's' : ''} sur ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <Star key={i} size={size} aria-hidden className={i < count ? 'fill-sun text-sun' : 'text-line'} strokeWidth={2.2} />
      ))}
    </span>
  )
}

export function StatusBadge({ book }: { book: Book }) {
  const available = courseOf(book) !== undefined
  const Icon = available ? Check : Clock
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 font-display text-xs font-semibold ${
        available ? 'bg-garden/15 text-garden' : 'bg-sand text-muted'
      }`}
    >
      <Icon size={14} aria-hidden />
      {available ? 'À jouer' : 'Bientôt'}
    </span>
  )
}

/** Commence, reprend ou revoit un cours selon la progression. */
export function StartButton({ book, className = '' }: { book: Book; className?: string }) {
  const course = courseOf(book)
  const store = useProgress()
  if (!course) {
    return (
      <button type="button" disabled className={`${button} cursor-not-allowed bg-sand text-muted ${className}`}>
        Bientôt disponible
      </button>
    )
  }
  const { started, resume, percent } = progressOf(store, course)
  const label = percent === 100 ? 'Revoir' : started ? 'Continuer' : 'Commencer'
  return (
    <a href={chapterHref(course.slug, resume)} className={`${primaryButton} ${className}`} aria-label={`${label} « ${book.title} », chapitre ${resume}`}>
      {label}
      <ArrowRight size={18} aria-hidden />
    </a>
  )
}

/** Lien vers la page du cours, à côté du bouton de reprise. */
export function CourseLink({ book, className = '' }: { book: Book; className?: string }) {
  const course = courseOf(book)
  if (!course) return null
  return (
    <a href={courseHref(course.slug)} aria-label={`Sommaire de « ${book.title} »`} className={`${ghostButton} ${className}`}>
      Voir le sommaire
    </a>
  )
}

export function CourseProgress({ book, className }: { book: Book; className?: string }) {
  const course = courseOf(book)
  const store = useProgress()
  if (!course) return null
  const { done, percent, started } = progressOf(store, course)
  return started ? <ProgressBar percent={percent} label={`${done.size} sur ${course.chapters.length} ${nounOf(course.slug) === 'porte' ? 'portes ouvertes' : 'chapitres terminés'}`} className={className} /> : null
}
