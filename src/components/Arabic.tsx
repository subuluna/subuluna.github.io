import { Fragment } from 'react'
import { useProgress, type Density } from '../lib/progress'

/**
 * Une suite arabe, ponctuation intérieure comprise. La barre oblique sépare deux suites.
 * Le trait de liaison (U+0640) en fait partie : sans lui, « يَـ » montrerait la lettre isolée et un tiret.
 */
const ARABIC = /((?:\u0640\p{M}*)*\p{Script=Arabic}(?:[\p{Script=Arabic}\p{M}\u0640\s،؛؟۝…]*[\p{Script=Arabic}\p{M}\u0640؟…])?)/gu
/** Signes retirés selon la densité ; l'allégé garde la shadda, le tanwîn et l'alif suscrit, qui changent la lecture. */
const HIDDEN: Record<Density, RegExp | null> = { tout: null, allege: /[\u064E-\u0650\u0652]/g, sans: /[\u064B-\u0652\u0670]/g }

/** Arabe seul. `alwaysVowelled` sert aux exercices, où les voyelles distinguent les réponses. */
export function Arabic({ children, alwaysVowelled = false, className = '' }: { children: string; alwaysVowelled?: boolean; className?: string }) {
  const { density } = useProgress()
  const hidden = alwaysVowelled ? null : HIDDEN[density]
  return (
    <bdi lang="ar" dir="rtl" className={`ar ${className}`}>
      {hidden ? children.replace(hidden, '') : children}
    </bdi>
  )
}

/** Texte français où chaque passage arabe a sa police, son sens et sa langue. */
export function Rich({ children, alwaysVowelled }: { children: string; alwaysVowelled?: boolean }) {
  // Le groupe capturant place les suites arabes aux indices impairs.
  return children.split(ARABIC).map((part, i) =>
    i % 2 ? (
      <Arabic key={i} alwaysVowelled={alwaysVowelled}>
        {part}
      </Arabic>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}
