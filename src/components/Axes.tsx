import { nounOf } from '../data/courses'
import { ArrowRight, Clock, Flag } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { axes, axisBooks, axisProgress, type Axis } from '../data/paths'
import { useProgress } from '../lib/progress'
import { courseHref } from '../lib/route'
import { ProgressBar, Reveal, SectionHeading } from './ui'

const steps = axes.filter((axis) => typeof axis.step === 'number').sort((a, b) => Number(a.step) - Number(b.step))
const further = axes.filter((axis) => axis.step === 'plus')
const aside = axes.filter((axis) => !axis.step)
const rank = (axis: Axis) => (axis.step === 'plus' ? 'Perfectionnement' : axis.step ? `Marche ${String(axis.step).padStart(2, '0')}` : 'À part')
const tint = (color: string) => ({ '--tint': color }) as CSSProperties

/** Le parcours : six marches dans l'ordre, puis le perfectionnement. */
export function Axes() {
  return (
    <section id="chemins" aria-label="Le parcours" className="shell scroll-mt-20 py-16 md:py-24">
      <SectionHeading center kicker="Le parcours" title="De la première lettre" accent="à la conversation">
        Monte les marches dans l’ordre, ou entre là où tu en es. Chaque lien mène à un contenu validé.
      </SectionHeading>
      <p className="mx-auto flex w-fit items-center gap-2.5 rounded-full border border-line bg-card px-5 py-2.5 font-display text-sm font-semibold soft-shadow">
        <Flag size={17} aria-hidden className="text-teal" /> Départ : aucune lettre à connaître
      </p>
      <ol className="chemin relative pt-10">
        {steps.map((axis, i) => (
          <Node key={axis.id} color={axis.color} glyph={axis.glyph} left={i % 2 === 0}>
            <AxisCard axis={axis} />
          </Node>
        ))}
      </ol>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {[...further, ...aside].map((axis) => (
          <AxisCard key={axis.id} axis={axis} />
        ))}
      </div>
    </section>
  )
}

function Node({ color, glyph, left, children }: { color: string; glyph: string; left: boolean; children: ReactNode }) {
  return (
    <li className="relative grid grid-cols-[4rem_1fr] items-center gap-4 pb-8 md:grid-cols-[1fr_6rem_1fr] md:gap-8 md:pb-4">
      <Glyph color={color} className="z-10 size-16 border-4 border-card text-3xl soft-shadow md:col-start-2 md:row-start-1 md:size-24 md:text-5xl">
        {glyph}
      </Glyph>
      <Reveal className={`md:row-start-1 ${left ? 'md:col-start-1' : 'md:col-start-3'}`}>{children}</Reveal>
    </li>
  )
}

const Glyph = ({ color, className, children }: { color: string; className: string; children: string }) => (
  <span aria-hidden lang="ar" className={`grid shrink-0 place-items-center rounded-full leading-none! text-white ${className}`} style={{ background: `linear-gradient(150deg, color-mix(in srgb, ${color}, white 25%), ${color})` }}>
    {children}
  </span>
)

function AxisCard({ axis }: { axis: Axis }) {
  const store = useProgress()
  const { ready, soon } = axisBooks(axis)
  const { count, total, percent } = axisProgress(store, axis)
  const links = [...axis.links, ...ready.map(({ book, course }) => ({ label: book.title, href: courseHref(course.slug) }))]
  return (
    <article data-axe={axis.id} className="card h-full p-6" style={tint(axis.color)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="kicker" style={{ color: 'var(--tint)' }}>
            {rank(axis)}
          </p>
          <h3 className="text-2xl font-semibold">{axis.label}</h3>
        </div>
        <p lang="ar" dir="rtl" className="text-2xl leading-[1.6]! text-muted">
          {axis.ar}
        </p>
      </div>
      <p className="mt-1 text-muted">{axis.text}</p>
      {links.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="tinted group inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-display text-sm font-semibold">
                <span className="text-ink">{link.label}</span>
                <ArrowRight size={16} aria-hidden className="shrink-0 transition-transform group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      )}
      {total > 0 && <ProgressBar percent={percent} label={count ? `${count} sur ${total} ${nounOf(axis.chapters.course) === 'porte' ? 'terminées' : 'terminés'}` : `${total} ${nounOf(axis.chapters.course)}s, pas encore commencé`} className="mt-4" />}
      {soon.length > 0 && (
        <p className="mt-4 flex items-start gap-2 text-sm font-semibold text-muted">
          <Clock size={15} aria-hidden className="mt-0.5 shrink-0" />
          <span>Bientôt : {soon.map((book) => book.title).join(' · ')}</span>
        </p>
      )}
    </article>
  )
}

/** Les marches en une ligne, pour situer un cours dans le parcours. */
export function StepStrip({ course }: { course: string }) {
  const store = useProgress()
  return (
    <section aria-labelledby="marches" className="mt-12">
      <h2 id="marches" className="text-3xl font-semibold md:text-4xl">
        Où ce cours te mène
      </h2>
      <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {steps.map((axis) => {
          const here = axis.chapters.course === course
          const { count, total } = axisProgress(store, axis)
          return (
            <li key={axis.id}>
              <a href={axis.links[0]?.href ?? '#chemins'} data-ici={here || undefined} className={`card flex h-full flex-col items-center gap-2 p-4 text-center transition-transform hover:-translate-y-1 ${here ? '' : 'opacity-80'}`} style={tint(axis.color)}>
                <Glyph color={axis.color} className="size-14 text-2xl">
                  {axis.glyph}
                </Glyph>
                <span className="kicker" style={{ color: 'var(--tint)' }}>
                  {String(axis.step).padStart(2, '0')}
                </span>
                <span className="font-display leading-snug font-semibold">{axis.label}</span>
                <span className="mt-auto text-xs font-semibold text-muted">{here ? `${count} / ${total} dans ce cours` : axis.links.length ? 'Dans l’autre cours' : 'Bientôt'}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
