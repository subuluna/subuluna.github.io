import { Link2, Mic, Square } from 'lucide-react'
import { play, stop, type Step } from '../audio/soundEngine'
import { useSoundState } from '../audio/useAudio'
import type { AudioTrack } from '../data/audioManifest'

/** Le temps de répéter à voix haute, après chaque son ou chaque suite. */
const turn = (tracks: AudioTrack[]) => 1200 + tracks.reduce((sum, track) => sum + (track.durationHint ?? 0.8) * 1300, 0)

const oneByOne = (groups: AudioTrack[][]): Step[] => groups.flat().map((track) => ({ track, pause: turn([track]) }))

/** On ajoute un son à la fois et on reprend depuis le début : ba ; ba, bi ; ba, bi, bu. */
const chain = (groups: AudioTrack[][]): Step[] =>
  groups.flatMap((group) => group.flatMap((_, end) => group.slice(0, end + 1).map((track, i) => ({ track, pause: i === end ? turn(group.slice(0, end + 1)) : undefined }))))

/** « Écoute et répète » : le site dit, puis se tait le temps que l'élève répète. */
export function RepeatBar({ id, groups, className = '' }: { id: string; groups: AudioTrack[][]; className?: string }) {
  const { series } = useSoundState()
  const modes = [
    { key: `${id}/un`, label: 'Écoute et répète', icon: Mic, steps: oneByOne },
    { key: `${id}/chaine`, label: 'Répète en chaîne', icon: Link2, steps: chain },
  ]
  return (
    <div role="group" aria-label="Écoute et répète" className={`flex flex-wrap items-center gap-2 ${className}`}>
      {modes.map(({ key, label, icon: Icon, steps }) => {
        const live = series === key
        return (
          <button
            key={key}
            type="button"
            aria-pressed={live}
            data-serie={key}
            onClick={() => (live ? stop() : void play(steps(groups), { series: key }))}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-display text-sm font-semibold ${live ? 'bg-mango text-white' : 'border-2 border-line bg-card hover:border-teal'}`}
          >
            {live ? <Square size={15} aria-hidden className="fill-current" /> : <Icon size={17} aria-hidden />}
            {live ? 'Arrêter' : label}
          </button>
        )
      })}
    </div>
  )
}
