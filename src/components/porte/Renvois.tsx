/** Une difficulté, et la porte où la revoir : un lien, jamais une note. */
import { ArrowUpRight } from 'lucide-react'
import type { DoorHelp } from '../../data/portes'
import { Texte } from '../livre/Texte'

/** Le bout d'un lien vers une porte. */
export const VersLaPorte = ({ door }: { door: number }) => (
  <span className="inline-flex shrink-0 items-center gap-1 font-display font-semibold text-teal-deep night:text-teal">
    Porte {door} <ArrowUpRight size={17} aria-hidden />
  </span>
)

export function Renvois({ help: { title, text, rows }, id, hrefOf }: { help: DoorHelp; id: string; /** L'adresse d'une porte. */ hrefOf: (door: number) => string }) {
  return (
    <section aria-labelledby={id}>
      <h3 id={id} className="text-2xl font-semibold md:text-3xl">
        <Texte>{title}</Texte>
      </h3>
      <p className="mt-2 leading-relaxed text-muted">
        <Texte>{text}</Texte>
      </p>
      <ul className="mt-4 space-y-2">
        {rows.map(({ text: what, door }) => (
          <li key={what}>
            <a href={hrefOf(door)} className="flex min-h-12 items-center justify-between gap-4 rounded-2xl border-2 border-line bg-card px-4 py-2 transition-colors hover:border-teal">
              <span className="min-w-0 leading-snug">
                <Texte>{what}</Texte>
              </span>
              <VersLaPorte door={door} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
