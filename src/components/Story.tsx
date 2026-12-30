import { ArrowRight, Brain, ChevronDown, Clock, Compass, Headphones, type LucideIcon } from 'lucide-react'
import type { CSSProperties } from 'react'
import { courses } from '../data/courses'
import { hurdlesOf, RIBBON, skills, type Hurdle } from '../data/paths'
import { formatDate } from '../lib/text'

type Scope = keyof typeof RIBBON

/** Ruban de repères : ce qu'il faut savoir avant de commencer, en une ligne. */
export function Ribbon({ scope, className = '' }: { scope: Scope; className?: string }) {
  return (
    <ul aria-label="Repères" className={`rail flex items-center gap-x-8 overflow-x-auto rounded-full border border-line bg-card/70 px-6 py-3 lg:justify-between ${className}`}>
      {RIBBON[scope].map((text) => (
        <li key={text} className="flex shrink-0 items-center gap-2.5 font-display text-sm font-semibold">
          <span aria-hidden className="text-mango">
            ✦
          </span>
          {text}
        </li>
      ))}
    </ul>
  )
}

const ICONS: Record<Hurdle['icon'], [LucideIcon, string]> = {
  temps: [Clock, 'var(--mango)'],
  voix: [Headphones, 'var(--teal)'],
  repere: [Compass, 'var(--garden)'],
  oubli: [Brain, 'var(--rose)'],
}

/** Les freins habituels, et par où passer pour chacun. */
export function Hurdles({ scope }: { scope: Scope }) {
  const list = hurdlesOf[scope]
  return (
    <section aria-labelledby="freins" className="mt-12">
      <h2 id="freins" className="text-3xl font-semibold md:text-4xl">
        Pourquoi ça bloque <span className="text-teal-deep night:text-teal">d’habitude</span>
      </h2>
      <ul className={`mt-5 grid gap-4 sm:grid-cols-2 ${list.length === 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'}`}>
        {list.map(({ icon, title, text, link }) => {
          const [Icon, color] = ICONS[icon]
          return (
            <li key={title} className="card flex flex-col p-5" style={{ '--tint': color } as CSSProperties}>
              <span className="tinted grid size-11 place-items-center rounded-2xl">
                <Icon size={21} aria-hidden />
              </span>
              <h3 className="mt-3 text-xl font-semibold">{title}</h3>
              <p className="mt-1 mb-2 text-muted">{text}</p>
              <a href={link.href} className="mt-auto inline-flex min-h-11 items-center gap-2 font-display text-sm font-semibold text-teal-deep hover:underline night:text-teal">
                {link.label} <ArrowRight size={16} aria-hidden className="shrink-0" />
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** « Ce que tu débloques » : les compétences par famille ; `course` garde celles d'un seul cours. */
export function Unlocks({ course }: { course?: string }) {
  const families = skills.map((family) => ({ ...family, skills: family.skills.filter((skill) => !course || skill.href.includes(`/${course}/`)) })).filter((family) => family.skills.length)
  return (
    <section aria-labelledby="competences" className="mt-12">
      <h2 id="competences" className="text-3xl font-semibold md:text-4xl">
        Ce que tu <span className="text-teal-deep night:text-teal">débloques</span>
      </h2>
      <div className={`mt-5 grid items-start gap-4 ${families.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}>
        {families.map((family, i) => (
          <details key={family.title} open={i === 0} className="card group px-5 py-2" style={{ '--tint': family.color } as CSSProperties}>
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {family.title}
              <span className="tinted grid size-8 place-items-center rounded-full">
                <ChevronDown size={18} aria-hidden className="transition-transform group-open:rotate-180" />
              </span>
            </summary>
            <ul className="space-y-3 pt-2 pb-4">
              {family.skills.map((skill) => (
                <li key={skill.text}>
                  <p className="font-semibold">{skill.text}</p>
                  <a href={skill.href} className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink">
                    {skill.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  )
}

const latest = courses.map((course) => course.validatedOn).sort().at(-1)!
const TIMELINE = [
  ['À l’origine', 'Des cours oraux', 'Les leçons viennent de cours donnés à l’oral, mis par écrit chapitre après chapitre.'],
  ['Relecture', 'On trie, on corrige', 'Les passages douteux et les paroles citées sans source sont écartés.'],
  [formatDate(latest), 'Validation éditoriale', `${courses.length === 1 ? 'Un premier manuel est ouvert' : `${courses.length} manuels sont ouverts`} à ce jour. Les autres attendent leur relecture ou leurs sons.`],
  ['Aujourd’hui', 'Le web interactif', 'Chaque chapitre validé devient un atelier, une fiche récap et un exercice corrigé.'],
  ['Ensuite', 'D’autres cours', 'Chaque cours s’ouvre quand tous ses sons sont prêts et validés à l’oreille.'],
] as const

/** « La démarche Subuluna », en frise courte. */
export function Timeline() {
  return (
    <ol className="frise relative grid gap-6 lg:grid-cols-5 lg:gap-4">
      {TIMELINE.map(([when, title, text], i) => (
        <li key={title} className="relative pl-10 lg:pt-10 lg:pl-0">
          <span aria-hidden className={`absolute top-1 left-0 z-10 size-5 rounded-full border-4 border-page lg:top-0 ${i === TIMELINE.length - 1 ? 'bg-line' : 'bg-mango'}`} />
          <p className="kicker">{when}</p>
          <h3 className="mt-1 text-xl font-semibold">{title}</h3>
          <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{text}</p>
        </li>
      ))}
    </ol>
  )
}
