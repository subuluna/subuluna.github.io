/** Le bilan : pour chaque chose apprise, un exemple à lire, puis deux colonnes entre lesquelles on choisit soi-même. Aucun score ; une ligne « à revoir » rouvre sa porte. */
import { Check, RotateCcw } from 'lucide-react'
import type { DoorSkills } from '../../data/portes'
import { useTicks } from '../../lib/progress'
import { Phrase } from '../livre/Phrase'
import { Texte } from '../livre/Texte'
import { VersLaPorte } from './Renvois'

export function Bilan({ skills: { kicker, title, text, yes, again, rows, waiting, all, some }, course, chapter, hrefOf }: { skills: DoorSkills; course: string; chapter: number; hrefOf: (door: number) => string }) {
  const [sais, revoir] = [useTicks(course, chapter, 'sais'), useTicks(course, chapter, 'revoir')]
  const choose = (i: number, known: boolean) => {
    sais.tick(i, known && !sais.has(i))
    revoir.tick(i, !known && !revoir.has(i))
  }
  const answered = rows.every((_, i) => sais.has(i) || revoir.has(i))
  const doors = rows.flatMap(({ door }, i) => (revoir.has(i) ? [door] : []))
  return (
    <div className="p-5 sm:p-8">
      <p className="kicker">{kicker}</p>
      <h2 className="livre-titre">
        <Texte>{title}</Texte>
      </h2>
      {/* Livre ouvert : le récit à gauche du pli, la consigne à droite. */}
      <div className="livre-recit livre-debut mt-4 lg:grid lg:grid-cols-2 lg:gap-x-16 lg:[&>p]:mt-0!">
        {text.map((paragraph) => (
          <p key={paragraph}>
            <Texte>{paragraph}</Texte>
          </p>
        ))}
      </div>
      <ol className="mt-8 grid gap-4 lg:grid-cols-2">
        {rows.map(({ title: what, phrase: { fr, ...say }, door, text: how }, i) => (
          <li key={what} className={`flex flex-col rounded-3xl border-2 bg-card p-4 transition-colors sm:p-5 ${sais.has(i) ? 'border-garden' : revoir.has(i) ? 'border-sun' : 'border-line'}`}>
            <h3 className="text-xl leading-tight font-semibold">
              <Texte>{what}</Texte>
            </h3>
            <p className="mt-1 leading-snug text-muted">
              <Texte>{how}</Texte>
            </p>
            <Phrase say={say} fr={fr} id={`bilan/${i}`} className="mt-3 w-full" hidden />
            <div role="group" aria-label={what} className="mt-3 grid grid-cols-2 gap-2">
              {[true, false].map((known) => {
                const on = known ? sais.has(i) : revoir.has(i)
                return (
                  <button key={String(known)} type="button" aria-pressed={on} onClick={() => choose(i, known)} className={`flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 px-2 font-display leading-tight font-semibold transition-colors ${on ? (known ? 'border-garden bg-garden/12' : 'border-sun bg-sun/12') : 'border-line text-muted hover:border-teal hover:text-ink'}`}>
                    {known ? <Check size={18} strokeWidth={3} aria-hidden className="shrink-0" /> : <RotateCcw size={17} strokeWidth={2.6} aria-hidden className="shrink-0" />} {known ? yes : again}
                  </button>
                )
              })}
            </div>
            {revoir.has(i) && (
              <a href={hrefOf(door)} className="pop mt-2 flex min-h-12 items-center justify-between gap-4 rounded-2xl bg-sun/12 px-4 py-2">
                <span className="leading-snug">On la relit là :</span>
                <VersLaPorte door={door} />
              </a>
            )}
          </li>
        ))}
      </ol>
      <div role="status" className="mx-auto mt-7 max-w-2xl text-center text-lg leading-relaxed">
        <p key={answered ? doors.length : -1} className={answered ? 'pop font-semibold' : 'text-muted'}>
          <Texte>{!answered ? waiting : doors.length ? some : all}</Texte>
        </p>
        {answered && doors.length > 0 && (
          <ul className="mt-3 flex flex-wrap justify-center gap-2.5">
            {doors.map((door) => (
              <li key={door}>
                <a href={hrefOf(door)} className="flex min-h-12 items-center rounded-full border-2 border-line bg-card px-4 transition-colors hover:border-teal">
                  <VersLaPorte door={door} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
