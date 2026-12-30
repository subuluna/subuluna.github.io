import { useState } from 'react'
import { useAudio } from '../../audio/useAudio'
import type { Say } from '../../data/livres'
import { parSouffles } from '../../lib/fil'
import { Arabic } from '../Arabic'
import { useLettres, useLivret } from './contexte'
import { Texte } from './Texte'

/** Une phrase du livre à toucher pour l'entendre. `hidden` : on la lit d'abord, sa lecture et son sens ne viennent qu'ensuite. `groups` : ses groupes de mots, que le bout de la ligne ne coupe pas. */
export function Phrase({ say, fr, id, className = '', hidden = false, groups }: { say: Say; fr?: string; id: string; className?: string; hidden?: boolean; groups?: number[] }) {
  const { track } = useLivret()
  const { latin } = useLettres()
  const sound = track(say, id)
  const { status, toggle } = useAudio(sound)
  const active = status === 'playing' || status === 'loading'
  const [seen, setSeen] = useState(!hidden)
  const [touched, setTouched] = useState(false)
  const touch = () => {
    setSeen(true)
    setTouched(true)
    toggle()
  }
  return (
    <button type="button" onClick={touch} className={`rounded-2xl border-2 bg-card px-4 pt-1.5 pb-2 text-center transition-colors ${active ? 'border-mango' : 'border-line hover:border-teal'} ${className}`}>
      <span className="block text-2xl">
        <Arabic alwaysVowelled>{groups ? parSouffles(sound.text, groups) : sound.text}</Arabic>
      </span>
      {seen && latin(touched) && (
        <span dir="ltr" className="block text-sm text-muted italic">
          {sound.tr}
        </span>
      )}
      {fr && (
        <span dir="ltr" className="block text-sm font-semibold">
          <Texte>{seen ? fr : 'Lis, puis touche'}</Texte>
        </span>
      )}
    </button>
  )
}
