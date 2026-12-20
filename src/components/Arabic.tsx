import { Fragment } from 'react'
import { useProgress } from '../lib/progress'

/** Une suite arabe, ponctuation intérieure comprise. La barre oblique sépare deux suites. */
const ARABIC = /(\p{Script=Arabic}(?:[\p{Script=Arabic}\p{M}\s،؛؟۝…]*[\p{Script=Arabic}\p{M}؟…])?)/gu
const VOWELS = /[\u064B-\u0652\u0670]/g

/** Arabe seul. `alwaysVowelled` sert aux exercices, où les voyelles distinguent les réponses. */
export function Arabic({ children, alwaysVowelled = false, className = '' }: { children: string; alwaysVowelled?: boolean; className?: string }) {
  const { vowels } = useProgress()
  return (
    <bdi lang="ar" dir="rtl" className={`ar ${className}`}>
      {vowels || alwaysVowelled ? children : children.replace(VOWELS, '')}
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
