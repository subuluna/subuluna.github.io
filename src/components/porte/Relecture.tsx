/** Tout ce qu'on a lu du Coran, à relire en entier : une page par sourate. On écoute si on veut vérifier, puis on coche soi-même. Ni note, ni correction, ni micro. */
import { Check, Play, Square } from 'lucide-react'
import { useSoundState } from '../../audio/useAudio'
import type { DoorReread, SurahPage, Verse } from '../../data/portes'
import { useTicks } from '../../lib/progress'
import { Carnet } from '../livre/Carnet'
import { Texte } from '../livre/Texte'
import { PageDuLivre } from './Mushaf'
import { useSourate } from './PetiteSourate'
import { VersLaPorte } from './Renvois'

interface Sourate {
  name: string
  title: string
  basmala?: Verse
  verses: Verse[]
  /** La porte où elle attend, si ce n'est pas celle-ci. */
  door?: number
}

export function Relecture({ reread: { kicker, title, text, first, steps, whole, tick, ticked, done, note }, soirs, course, chapter, hrefOf }: { reread: DoorReread; soirs: SurahPage[]; course: string; chapter: number; hrefOf: (door: number) => string }) {
  const lues = useTicks(course, chapter, 'relues')
  const sourates: Sourate[] = [{ name: first.name, title: first.called, verses: first.verses, door: first.door }, ...soirs]
  const count = sourates.filter((_, i) => lues.has(i)).length
  return (
    <div className="mushaf grid lg:grid-cols-2">
      <article className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">{kicker}</p>
        <h2 className="livre-titre">
          <Texte>{title}</Texte>
        </h2>
        <div className="livre-recit livre-debut mt-4">
          {text.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
      </article>
      <div className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <Carnet note={note} id="relire/carnet" className="" />
      </div>
      <section aria-labelledby="relire-titre" className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2">
        <div className="mx-auto max-w-3xl lg:text-center">
          <h3 id="relire-titre" className="text-2xl font-semibold md:text-3xl">
            <Texte>{steps.title}</Texte>
          </h3>
          <p className="mt-2 text-lg leading-relaxed">
            <Texte>{steps.text}</Texte>
          </p>
        </div>
        <ol className="mt-5 grid items-start gap-5 lg:grid-cols-2">
          {sourates.map((sourate, i) => (
            <Page key={sourate.title} sourate={sourate} id={`relire/${i}`} whole={whole} tick={lues.has(i) ? ticked : tick} read={lues.has(i)} onTick={() => lues.tick(i, !lues.has(i))} hrefOf={hrefOf} />
          ))}
        </ol>
        <div role="status" className="mt-6 text-center">
          <ol aria-label={`${count} sur ${sourates.length}`} className="flex justify-center gap-1.5">
            {sourates.map(({ title: name }, i) => (
              <li key={name} className={`size-3 rounded-full ${lues.has(i) ? 'bg-garden' : 'bg-line'}`} />
            ))}
          </ol>
          {count === sourates.length && (
            <p className="pop mt-3 font-display text-xl font-semibold">
              <Texte>{done}</Texte>
            </p>
          )}
        </div>
      </section>
    </div>
  )
}

function Page({ sourate, id, whole, tick, read, onTick, hrefOf }: { sourate: Sourate; id: string; whole: string; tick: string; read: boolean; onTick: () => void; hrefOf: (door: number) => string }) {
  const { title, door } = sourate
  const suite = `${id}/page`
  const { id: playing } = useSoundState()
  const { on, ready, voice, toggle } = useSourate(sourate, suite)
  return (
    <li className="rounded-3xl bg-card p-3 sm:p-4">
      <h4 className="mb-2.5 flex items-center justify-between gap-3 px-1 text-xl font-semibold">
        <Texte>{title}</Texte>
        {door && (
          <a href={hrefOf(door)} className="inline-flex min-h-11 items-center text-base">
            <VersLaPorte door={door} />
          </a>
        )}
      </h4>
      <PageDuLivre surah={sourate} id={suite} playing={playing} />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
        {ready ? (
          <button type="button" onClick={toggle} aria-label={on ? 'Arrêter' : `${whole} ${title}, récitée par ${voice}`} className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 font-display font-semibold transition-colors ${on ? 'border-mango' : 'border-line hover:border-teal'}`}>
            {on ? <Square size={15} aria-hidden fill="currentColor" /> : <Play size={16} aria-hidden fill="currentColor" />} {on ? 'Arrêter' : whole}
          </button>
        ) : (
          <span className="text-sm text-muted">Sa récitation arrive bientôt.</span>
        )}
        <button type="button" aria-pressed={read} onClick={onTick} className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border-2 px-4 font-display font-semibold transition-colors ${read ? 'border-garden bg-garden/12' : 'border-line hover:border-garden'}`}>
          <span aria-hidden className={`grid size-6 place-items-center rounded-md border-2 ${read ? 'border-garden bg-garden text-white night:text-page' : 'border-muted'}`}>{read && <Check size={17} strokeWidth={3.4} />}</span>
          {tick}
        </button>
      </div>
    </li>
  )
}
