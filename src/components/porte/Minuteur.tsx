/** Un minuteur qu'on lance si on le veut. Il ne part jamais tout seul, il ne sonne pas, et quand le temps est passé, il le dit sans presser. Il s'arrête dès qu'on quitte la page. */
import { Play, Square, Timer } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { DoorUnseen } from '../../data/portes'
import { Texte } from '../livre/Texte'
import { ghostButton } from '../ui'

export function useMinuteur() {
  const [start, setStart] = useState<number>()
  /** En secondes. */
  const [elapsed, setElapsed] = useState(0)
  useEffect(() => {
    if (start === undefined) return
    const beat = setInterval(() => setElapsed((performance.now() - start) / 1000), 250)
    return () => clearInterval(beat)
  }, [start])
  return {
    running: start !== undefined,
    elapsed,
    launch: () => {
      setElapsed(0)
      setStart(performance.now())
    },
    /** Le temps passé, ou rien s'il ne tournait pas. */
    halt: () => {
      setStart(undefined)
      return start === undefined ? undefined : (performance.now() - start) / 1000
    },
  }
}

const parts = (seconds: number): [minutes: number, seconds: number] => [Math.floor(seconds / 60), Math.floor(seconds % 60)]
const pluriel = (n: number, word: string) => (n ? [`${n} ${word}${n > 1 ? 's' : ''}`] : [])
/** « 1 minute et 37 secondes ». */
export const enMinutes = (time: number): string => {
  const [m, s] = parts(Math.max(1, time))
  return [...pluriel(m, 'minute'), ...pluriel(s, 'seconde')].join(' et ')
}

export function Minuteur({ timer: { limit, title, text, start, late }, running, elapsed, onLaunch, onHalt }: { timer: DoorUnseen['timer']; running: boolean; elapsed: number; onLaunch: () => void; onHalt: () => void }) {
  const [m, s] = parts(elapsed)
  return (
    <section aria-labelledby="minuteur" className="card mt-7 scroll-mt-24 p-4 sm:p-5">
      <h3 id="minuteur" className="flex items-center gap-2.5 text-xl font-semibold">
        <Timer size={21} aria-hidden className="shrink-0 text-teal-deep night:text-teal" /> <Texte>{title}</Texte>
      </h3>
      {running ? (
        <>
          <div className="mt-3 flex items-center gap-4">
            <p role="timer" className="font-display text-3xl leading-none font-semibold tabular-nums">
              {m}:{String(s).padStart(2, '0')}
            </p>
            <div aria-hidden className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-sand">
              <div className="h-full rounded-full bg-teal" style={{ width: `${Math.min(100, (elapsed / limit) * 100)}%` }} />
            </div>
          </div>
          <div role="status">
            {elapsed >= limit && (
              <p className="pop mt-3 leading-relaxed">
                <Texte>{late}</Texte>
              </p>
            )}
          </div>
          <button type="button" onClick={onHalt} className={`${ghostButton} mt-4`}>
            <Square size={15} aria-hidden fill="currentColor" /> Continuer sans lui
          </button>
        </>
      ) : (
        <>
          <p className="mt-2 leading-relaxed">
            <Texte>{text}</Texte>
          </p>
          <button type="button" onClick={onLaunch} className={`${ghostButton} mt-4`}>
            <Play size={16} aria-hidden fill="currentColor" /> {start}
          </button>
        </>
      )}
    </section>
  )
}
