import { Eye, EyeOff, Square, Volume2 } from 'lucide-react'
import { useEffect, useState, type CSSProperties } from 'react'
import { play, stop } from '../../audio/soundEngine'
import { useAudio, useSoundState } from '../../audio/useAudio'
import type { Line, Scene } from '../../data/livres'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { ghostButton } from '../ui'
import { Carnet } from './Carnet'
import { useLivret } from './contexte'
import { Illustration, LIEUX, type Decor } from './decors'
import { Exercice } from './Exercice'
import type { ImageName } from './images'
import { Portrait, type Who } from './personnages'
import { Texte } from './Texte'

export const NOMS: Record<Who, string> = { ibrahim: 'Ibrâhîm', yusuf: 'Yûsuf', layla: 'Laylâ', jaddi: 'Jaddî', abbas: 'ʿAbbâs', said: 'Saʿîd', faysal: 'Fayṣal', ali: 'ʿAlî', ensemble: 'Yûsuf et Laylâ', papa: 'Papa', maman: 'Maman', karim: 'Karîm', voisin: 'Un voisin', marwan: 'Marwân', hamid: 'Ḥâmid', hasan: 'Ḥasan', serveur: 'Le serveur', zaynab: 'Zaynab', dame: 'Une dame' }

/** Une scène : l'histoire sur la page de gauche, le carnet et l'exercice en face. */
export function Recit({ scene, n }: { scene: Scene; n: number }) {
  const { track } = useLivret()
  const [bare, setBare] = useState(false)
  const { series } = useSoundState()
  const id = `scene-${n}`
  const listening = series === id
  const lines = scene.text.flatMap((block, i) => (typeof block === 'string' ? [] : [track(block.say, `${id}/${i}`)]))
  return (
    <div className="grid lg:grid-cols-2">
      <section aria-labelledby={`${id}-titre`} className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">Scène {n}</p>
        <h2 id={`${id}-titre`} className="livre-titre">
          {scene.title}
        </h2>
        <ImageVivante decor={scene.decor} />
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => (listening ? stop() : void play(lines, { series: id }))} className={`${petit} ${listening ? 'border-mango bg-mango text-white' : ''}`}>
            {listening ? <Square size={14} aria-hidden className="fill-current" /> : <Volume2 size={18} aria-hidden />}
            {listening ? 'Arrêter' : 'Écouter les dialogues'}
          </button>
          <button type="button" aria-pressed={bare} onClick={() => setBare(!bare)} className={`${petit} ${bare ? 'border-teal bg-teal/12' : ''}`}>
            {bare ? <Eye size={18} aria-hidden /> : <EyeOff size={18} aria-hidden />}
            {bare ? 'Remettre les aides' : 'Relire sans aide'}
          </button>
        </div>
        <div className="livre-recit mt-5">
          {scene.text.map((block, i, all) => {
            if (typeof block === 'string')
              return (
                <p key={i}>
                  <Texte>{block}</Texte>
                </p>
              )
            // Plusieurs phrases de suite par la même personne : un seul portrait, les bulles côte à côte.
            const same = (other?: string | Line) => typeof other === 'object' && other.who === block.who
            if (same(all[i - 1])) return null
            const end = all.findIndex((other, j) => j > i && !same(other))
            return <Tour key={i} lines={all.slice(i, end < 0 ? undefined : end) as Line[]} id={id} from={i} bare={bare} />
          })}
        </div>
      </section>
      <div className="livre-quadrille min-w-0 p-5 sm:p-8 lg:pl-12">
        {/* En vis-à-vis, le carnet accompagne la lecture ; l'exercice arrive avec la fin de l'histoire. */}
        <div className="lg:sticky lg:top-24">
          {scene.note && <Carnet note={scene.note} id={`${id}/note`} />}
          <Exercice practice={scene.practice} id={`${id}/exercice`} />
        </div>
      </div>
    </div>
  )
}

const petit = `${ghostButton} min-h-11! px-4! text-sm!`

/** Le tour de parole d'un personnage. */
function Tour({ lines, id, from, bare }: { lines: Line[]; id: string; from: number; bare: boolean }) {
  const { who } = lines[0]!
  const mine = who === 'ibrahim' || who === 'jaddi' || who === 'abbas'
  return (
    <div className={`livre-replique flex items-end gap-2.5 ${mine ? '' : 'flex-row-reverse'}`}>
      <Portrait who={who} className="size-12 sm:size-14" />
      <div className={`flex min-w-0 flex-wrap gap-2.5 ${mine ? '' : 'justify-end'}`}>
        {lines.map((line, i) => (
          <Replique key={i} line={line} id={`${id}/${from + i}`} bare={bare} mine={mine} named={i === 0} />
        ))}
      </div>
    </div>
  )
}

/** Une réplique : la toucher la fait entendre. Sans aide, sa traduction se dévoile à la demande. */
function Replique({ line, id, bare, mine, named }: { line: Line; id: string; bare: boolean; mine: boolean; named: boolean }) {
  const { track } = useLivret()
  const { translit } = useProgress()
  const sound = track(line.say, id)
  const { status, toggle } = useAudio(sound)
  const [shown, setShown] = useState(false)
  useEffect(() => setShown(false), [bare])
  const help = !bare || shown
  const active = status === 'playing' || status === 'loading'
  return (
    <div className={`relative min-w-0 rounded-3xl border-2 bg-card transition-[border-color,box-shadow] ${mine ? 'rounded-bl-md' : 'rounded-br-md'} ${active ? 'border-mango shadow-[0_0_0_5px_rgb(249_115_22/0.16)]' : 'border-line hover:border-teal'}`}>
      <button type="button" onClick={toggle} className="flex w-full flex-col px-4 pt-1.5 pb-2.5 text-left">
        <span className="flex min-h-5 items-center gap-6 self-stretch font-display text-sm font-semibold text-muted">
          <span className={named ? '' : 'sr-only'}>{NOMS[line.who]}</span>
          <Volume2 size={16} aria-label="Écouter" className={`ml-auto ${active ? 'twinkle text-mango' : 'text-teal-deep night:text-teal'}`} />
        </span>
        <span className="mt-0.5 self-end text-right text-[1.45rem]">
          <Arabic>{sound.text}</Arabic>
        </span>
        {help && translit && <span className="text-[0.95rem] text-muted italic">{sound.tr}</span>}
        {help && (
          <span className="font-semibold">
            <Texte>{line.fr}</Texte>
          </span>
        )}
      </button>
      {!help && (
        <button type="button" onClick={() => setShown(true)} className="min-h-10 w-full rounded-b-3xl border-t-2 border-line px-4 text-sm font-semibold text-muted hover:text-ink">
          Voir le sens
        </button>
      )}
    </div>
  )
}

/** L'illustration de la page : ce qui a un nom arabe s'y touche, et la légende le montre. */
function ImageVivante({ decor }: { decor: Decor }) {
  const { word } = useLivret()
  const [named, setNamed] = useState<ImageName | null>(null)
  const zones = (Object.entries(LIEUX[decor] ?? {}) as [ImageName, [number, number, number, number]][]).filter(([name]) => word(name))
  const chosen = named && word(named)
  return (
    <figure className="mt-4">
      <div className="relative overflow-hidden rounded-2xl ring-2 ring-line">
        <Illustration decor={decor} className="block h-auto w-full" />
        {zones.map(([name, [x, y, w, h]]) => (
          <Zone key={name} name={name} active={named === name} onPick={() => setNamed(name)} style={{ left: `${x / 8}%`, top: `${y / 4.5}%`, width: `${w / 8}%`, height: `${h / 4.5}%` }} />
        ))}
      </div>
      <figcaption role="status" className="mt-2 flex min-h-12 flex-wrap items-center justify-center gap-x-3 text-center text-sm font-semibold text-muted">
        {chosen ? (
          <>
            <span className="text-xl text-ink">
              <Arabic alwaysVowelled>{chosen.ar}</Arabic>
            </span>
            <i>{chosen.tr}</i>
            <span className="text-ink">{chosen.fr}</span>
          </>
        ) : (
          'Touche ce que tu vois dans l’image pour entendre son nom.'
        )}
      </figcaption>
    </figure>
  )
}

function Zone({ name, active, onPick, style }: { name: ImageName; active: boolean; onPick: () => void; style: CSSProperties }) {
  const { word, track } = useLivret()
  const { say, fr } = word(name)
  return (
    <button
      type="button"
      aria-label={fr}
      onClick={() => {
        onPick()
        void play(track(say, `image/${name}`))
      }}
      style={style}
      className={`absolute rounded-xl border-[3px] transition-colors ${active ? 'border-mango' : 'border-transparent hover:border-white/90'}`}
    />
  )
}
