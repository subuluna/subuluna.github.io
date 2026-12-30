import { Volume2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { useAudio } from '../../audio/useAudio'
import { hasFile, recite, voiceOf, type Heard } from '../../data/audioManifest'
import { useLettres, useLivret } from './contexte'
import { Texte } from './Texte'

/**
 * Une ligne du Coran : on la touche, on l'entend, lue par un récitateur dont le nom s'affiche, ou par la voix du cours. Tant que sa récitation
 * manque, elle se lit sans se toucher : la voix de secours ne récite pas. `children` remplace le texte arabe s'il s'affiche autrement.
 */
export function Verset({ verse: { ar, tr, fr, source, recited }, id = 'verset', children }: { verse: Heard & { fr: string; source: string }; /** Quand une page montre plusieurs versets, chacun s'allume seul. */ id?: string; children?: ReactNode }) {
  const { track } = useLivret()
  const { latin } = useLettres()
  const item = track({ ar, tr, recited }, id)
  // Récité, un verset ne se dit que par son récitateur : si le son ne s'ouvre pas, rien ne se dit à sa place, et la page propose de réessayer.
  const sound = recited ? recite(item) : item
  const { status, toggle } = useAudio(sound)
  const active = status === 'playing' || status === 'loading'
  const waiting = Boolean(recited) && !hasFile(sound)
  const reciter = recited && voiceOf(sound)?.name
  const box = 'w-full rounded-3xl border-2 bg-sun/10 px-5 pt-3 pb-4 text-center'
  const line = (
    <>
      {/* Un peu d'air dessous : les deux traits d'un « -in » final touchaient la ligne suivante, sur un téléphone. */}
      <span lang="ar" dir="rtl" className="block pb-2 text-4xl leading-[1.9]!">
        {children ?? ar}
      </span>
      {latin(false) && <i className="block text-muted">{tr}</i>}
      <span className="mt-1 block text-lg font-semibold">
        <Texte>{`« ${fr} »`}</Texte>
      </span>
    </>
  )
  return (
    <figure className="mt-4">
      {waiting ? (
        <div className={`${box} border-sun/50`}>{line}</div>
      ) : (
        <button type="button" onClick={toggle} className={`${box} transition-colors ${active ? 'border-mango' : 'border-sun/50 hover:border-sun'}`}>
          <Volume2 size={20} aria-label="Écouter" className={`ml-auto ${active ? 'twinkle text-mango' : 'text-sun'}`} />
          {line}
        </button>
      )}
      <figcaption className="mt-2 text-center text-sm text-muted">
        {source}
        {waiting ? <span className="block">Sa récitation arrive bientôt.</span> : reciter && <span className="block">Récité par {reciter}</span>}
      </figcaption>
    </figure>
  )
}
