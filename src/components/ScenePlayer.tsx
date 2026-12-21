import { Pause, Play, RotateCcw, Subtitles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { clipOf } from '../assets/media/manifest'
import type { Adventure, Cue } from '../data/adventures'
import { Arabic } from './Arabic'
import { Scene } from './Scene'

/**
 * Scène en tête de chapitre : le clip validé s'il a été déposé dans src/assets/media/,
 * sinon la ruelle animée, minutée sur la fiche leçon, avec sous-titres français et arabes.
 */
export function ScenePlayer({ course, adventure }: { course: string; adventure: Adventure }) {
  const clip = clipOf(course, adventure.n)
  const [fr, setFr] = useState(true)
  const [ar, setAr] = useState(true)
  return (
    <figure className="overflow-hidden rounded-[2rem] bg-card ring-4 ring-card soft-shadow">
      {clip ? (
        <video controls playsInline preload="metadata" poster={clip.poster} className="aspect-video w-full bg-ink">
          <source src={clip.video} />
          {clip.fr && <track kind="subtitles" srcLang="fr" label="Français" src={clip.fr} default={fr} />}
          {clip.ar && <track kind="subtitles" srcLang="ar" label="العربية" src={clip.ar} default={!fr && ar} />}
        </video>
      ) : (
        <Storyboard cues={adventure.cues} fr={fr} ar={ar} />
      )}
      <figcaption className="flex flex-wrap items-center gap-2 px-4 py-3 text-sm font-semibold text-muted">
        <Subtitles size={18} aria-hidden />
        Sous-titres :
        <Toggle on={fr} onClick={() => setFr(!fr)}>
          Français
        </Toggle>
        <Toggle on={ar} onClick={() => setAr(!ar)}>
          Arabe
        </Toggle>
      </figcaption>
    </figure>
  )
}

function Toggle({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`min-h-10 rounded-full px-3.5 font-display transition-colors ${on ? 'bg-teal text-white night:text-page' : 'bg-sand text-muted'}`}>
      {children}
    </button>
  )
}

/** Dernier élément qui vérifie la condition (sans `findLast`, pour les navigateurs plus anciens). */
function lastOf<T>(items: T[], test: (item: T) => boolean): T | undefined {
  for (let i = items.length - 1; i >= 0; i--) if (test(items[i]!)) return items[i]
  return undefined
}

const at = (cues: Cue[], t: number) => lastOf(cues, (cue) => cue.start <= t)

function Storyboard({ cues, fr, ar }: { cues: Cue[]; fr: boolean; ar: boolean }) {
  const duration = (cues.at(-1)?.end ?? 10) + 1
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const frame = useRef(0)

  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    const tick = (now: number) => {
      setTime((t) => {
        const next = t + (now - last) / 1000
        if (next >= duration) {
          setPlaying(false)
          return duration
        }
        return next
      })
      last = now
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [playing, duration])

  const cue = at(cues, time)
  const segment = cue?.segment
  const segmentCues = cues.filter((item) => item.segment === segment && item.start <= time)
  const line = lastOf(segmentCues, (item) => !!item.fr)?.fr
  const card = cue?.ar && time < cue.end + 0.2 ? cue : lastOf(segmentCues, (item) => !!item.ar)
  const firstWord = cues.find((item) => item.segment === 'mot-repere' && item.ar)
  const open = firstWord !== undefined && time >= firstWord.start
  const ended = time >= duration

  const toggle = () => {
    if (ended) setTime(0)
    setPlaying(!playing || ended)
  }

  return (
    <div>
      <Scene plan={cue?.plan ?? 'groupe'} open={open} className="aspect-video w-full">
        {card?.ar && (
          <div key={`${card.start}`} className="pop absolute top-[8%] left-1/2 -translate-x-1/2 rounded-3xl bg-card/95 px-8 py-1 text-center soft-shadow ring-4 ring-sun/60" aria-hidden>
            <span lang="ar" dir="rtl" className="block text-[clamp(2.5rem,9vw,5.5rem)] leading-[1.7]! text-ink">
              {card.ar}
            </span>
          </div>
        )}
        {!playing && (
          <button type="button" onClick={toggle} className="absolute inset-0 grid place-items-center bg-ink/10 transition hover:bg-ink/0" aria-label={time === 0 ? 'Lancer la scène' : ended ? 'Revoir la scène' : 'Reprendre la scène'}>
            <span className="grid size-20 place-items-center rounded-full bg-mango text-white shadow-[0_8px_0_rgb(154_52_18/0.45)] transition hover:scale-110">
              {ended ? <RotateCcw size={34} aria-hidden /> : <Play size={36} aria-hidden className="ml-1 fill-white" />}
            </span>
          </button>
        )}
        {(fr || ar) && (line || cue?.ar) && (
          <div aria-live="polite" className="absolute inset-x-3 bottom-3 mx-auto max-w-2xl rounded-2xl bg-ink/80 px-4 py-2 text-center text-white backdrop-blur-sm">
            {ar && cue?.ar && (
              <p className="flex items-baseline justify-center gap-3">
                <Arabic alwaysVowelled className="text-2xl">
                  {cue.ar}
                </Arabic>
                <span className="text-sm italic opacity-80">{cue.tr}</span>
              </p>
            )}
            {fr && line && <p className="font-display text-lg font-medium">{line}</p>}
          </div>
        )}
      </Scene>
      <div className="flex items-center gap-3 px-4 pt-3">
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Lecture'} className="grid size-11 shrink-0 place-items-center rounded-full bg-teal-deep text-white">
          {playing ? <Pause size={20} aria-hidden className="fill-white" /> : <Play size={20} aria-hidden className="ml-0.5 fill-white" />}
        </button>
        <input
          type="range"
          min={0}
          max={duration}
          step={0.1}
          value={time}
          onChange={(event) => setTime(Number(event.target.value))}
          aria-label="Avancer dans la scène"
          className="h-3 flex-1 accent-teal"
        />
        <span className="w-12 text-right font-display text-sm font-semibold text-muted tabular-nums">{Math.floor(time)} s</span>
      </div>
    </div>
  )
}
