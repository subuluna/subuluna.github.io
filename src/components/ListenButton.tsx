import { AlertCircle, LoaderCircle, Square, Volume2, VolumeX } from 'lucide-react'
import { setEnabled } from '../audio/soundEngine'
import { useAudio } from '../audio/useAudio'
import type { AudioTrack } from '../data/audioManifest'

/** Bouton « Écouter » d'une syllabe, d'une lettre ou d'un mot ; il dit toujours où en est le son. */
export function ListenButton({ track, label = 'Écouter', className = '' }: { track: AudioTrack; label?: string; className?: string }) {
  const { status, message, enabled, turn, toggle } = useAudio(track)
  const name = track.tr ? `${label} « ${track.tr} »` : label

  if (!enabled) {
    return (
      <button
        type="button"
        onClick={() => setEnabled(true)}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line bg-card px-4 font-display text-sm font-semibold text-muted hover:border-teal hover:text-ink ${className}`}
      >
        <VolumeX size={18} aria-hidden />
        Son coupé · Activer
      </button>
    )
  }

  const { icon: Icon, text, tone } = {
    idle: { icon: Volume2, text: label, tone: 'bg-teal-deep text-white hover:bg-teal' },
    muted: { icon: Volume2, text: label, tone: 'bg-teal-deep text-white hover:bg-teal' },
    loading: { icon: LoaderCircle, text: 'Chargement…', tone: 'bg-teal-deep text-white' },
    playing: { icon: Square, text: turn ? 'À toi !' : 'Lecture…', tone: 'bg-mango text-white ring-4 ring-mango/25' },
    error: { icon: AlertCircle, text: 'Réessayer', tone: 'bg-rose/12 text-rose ring-2 ring-rose/40' },
  }[status]

  return (
    <span className={`inline-flex flex-col items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={toggle}
        aria-label={status === 'playing' ? `Arrêter ${track.tr ? `« ${track.tr} »` : ''}`.trim() : status === 'error' ? `Réessayer ${name}` : name}
        aria-busy={status === 'loading'}
        data-status={status}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 font-display text-sm font-semibold transition-[transform,background-color] active:scale-95 ${tone}`}
      >
        <Icon size={status === 'playing' ? 15 : 20} aria-hidden className={status === 'loading' ? 'animate-spin' : status === 'playing' ? 'fill-current' : ''} />
        {text}
      </button>
      {status === 'error' && (
        <span className="max-w-64 text-center text-xs font-semibold text-rose">Audio indisponible. {message}</span>
      )}
    </span>
  )
}
