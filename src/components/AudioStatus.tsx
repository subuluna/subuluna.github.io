import { AlertCircle, AudioLines, LoaderCircle, RotateCcw, Square, VolumeX, X } from 'lucide-react'
import { retry, setEnabled, stop } from '../audio/soundEngine'
import { useSoundState } from '../audio/useAudio'
import { voiceOf } from '../data/audioManifest'

const action = 'inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 font-display font-semibold'
const origin = 'rounded-full bg-sun/15 px-2.5 py-0.5 text-xs text-sun'

/**
 * Bandeau du son, visible où que l'on soit dans la page : ce qui se lit, d'où vient la voix,
 * et quoi faire si rien ne sort. Les vidéos ont leurs propres contrôles.
 */
export function AudioStatus() {
  const { id, status, source, track, message, series, turn } = useSoundState()
  const voice = source === 'file' && track ? voiceOf(track) : undefined
  // La scène a ses sous-titres ; une case de quiz et une réplique du livre montrent ce qu'elles disent : on ne signale ici
  // que leurs erreurs, et pour ces deux dernières le son coupé ou la voix de secours.
  const place = id?.match(/^(scene|chapitre|quiz|livre):/)?.[1]
  const quiz = place === 'quiz' || place === 'livre'
  const shown = status !== 'idle' && track !== null && (!place || status === 'error' || (quiz && (status === 'muted' || source === 'speech')))
  // Sans rien à toucher, le bandeau d'un quiz laisse passer le doigt : « Question suivante » est souvent dessous.
  const through = quiz && status === 'playing'
  return (
    <div role="status" className="pointer-events-none fixed inset-x-3 bottom-4 z-40 flex justify-center">
      {shown && (
        <div data-audio={status} className={`pop flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-3xl border-2 border-line bg-card px-4 py-2 text-sm font-semibold soft-shadow ${through ? '' : 'pointer-events-auto'}`}>
          {status === 'loading' && <LoaderCircle size={18} aria-hidden className="animate-spin text-teal-deep night:text-teal" />}
          {status === 'playing' && <AudioLines size={18} aria-hidden className="twinkle text-mango" />}
          {status === 'error' && <AlertCircle size={18} aria-hidden className="text-rose" />}
          {status === 'muted' && <VolumeX size={18} aria-hidden className="text-muted" />}
          <span>{{ loading: 'Chargement…', playing: turn ? 'À toi, répète !' : 'Lecture…', error: 'Audio indisponible', muted: 'Le son est coupé' }[status]}</span>
          {track.lang.startsWith('ar') && (
            <span lang="ar" dir="rtl" className="text-xl leading-[1.6]!">
              {track.text}
            </span>
          )}
          {source === 'speech' && (
            <span className={origin} title="L’enregistrement de ce son n’existe pas encore : c’est la voix du navigateur qui lit.">
              Voix de secours
            </span>
          )}
          {voice?.kind === 'synthèse' && (
            <span className={origin} title={voice.name}>
              Voix de synthèse
            </span>
          )}
          {series && (
            <button type="button" onClick={stop} className={`${action} bg-sand`}>
              <Square size={13} aria-hidden className="fill-current" /> Arrêter
            </button>
          )}
          {status === 'error' && (
            <>
              <span className="text-muted">{message}</span>
              <button type="button" onClick={retry} className={`${action} bg-teal-deep text-white`}>
                <RotateCcw size={15} aria-hidden /> Réessayer
              </button>
            </>
          )}
          {status === 'muted' && (
            <button
              type="button"
              onClick={() => {
                setEnabled(true)
                retry()
              }}
              className={`${action} bg-teal-deep text-white`}
            >
              Activer le son
            </button>
          )}
          {(status === 'error' || status === 'muted') && (
            <button type="button" onClick={stop} aria-label="Fermer" className="grid size-9 place-items-center text-muted">
              <X size={16} aria-hidden />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
