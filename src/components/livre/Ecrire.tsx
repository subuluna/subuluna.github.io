import { Check, Volume2 } from 'lucide-react'
import { useState } from 'react'
import { useAudio } from '../../audio/useAudio'
import type { Say, Story } from '../../data/livres'
import { Arabic } from '../Arabic'
import { ghostButton } from '../ui'
import { useLivret } from './contexte'
import { Texte } from './Texte'

/** Du papier et un stylo : trois modèles à recopier, puis une petite dictée qu'on corrige soi-même. */
export function Ecrire({ writing: { copy, tip, dictation } }: { writing: Story['writing'] }) {
  const { textOf } = useLivret()
  return (
    <div className="grid lg:grid-cols-2">
      <section aria-labelledby="copie-titre" className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">Une feuille et un stylo</p>
        <h2 id="copie-titre" className="livre-titre">
          Écris, à la main
        </h2>
        <p className="mt-3 text-lg leading-relaxed">
          <Texte>Ce que la main trace, l’œil le reconnaît plus vite. Recopie ces trois phrases, de droite à gauche, sans te presser.</Texte>
        </p>
        <div className="mt-5 space-y-4">
          {copy.map((say, i) => (
            <p key={i} className="livre-ligne">
              <Arabic alwaysVowelled>{textOf(say)}</Arabic>
            </p>
          ))}
        </div>
        <p className="mt-6 rounded-2xl bg-sky/60 p-4 leading-relaxed">
          <Texte>{tip}</Texte>
        </p>
      </section>
      <section aria-labelledby="dictee-titre" className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <p className="kicker">Sans modèle</p>
        <h2 id="dictee-titre" className="livre-titre">
          La petite dictée
        </h2>
        <p className="mt-3 text-lg leading-relaxed">
          <Texte>Écoute autant de fois qu’il le faut, écris sur ta feuille, puis vérifie.</Texte>
        </p>
        <ol className="mt-5 space-y-3">
          {dictation.map(({ say, fr }, i) => (
            <Dictee key={i} n={i + 1} say={say} fr={fr} />
          ))}
        </ol>
      </section>
    </div>
  )
}

function Dictee({ n, say, fr }: { n: number; say: Say; fr: string }) {
  const { track } = useLivret()
  const [shown, setShown] = useState(false)
  const sound = track(say, `dictee/${n}`)
  const { status, toggle } = useAudio(sound)
  const active = status === 'playing' || status === 'loading'
  return (
    <li className="card flex flex-wrap items-center gap-3 p-3 pl-4">
      <span aria-hidden className="font-display text-xl font-semibold text-mango">
        {n}
      </span>
      <button type="button" onClick={toggle} aria-label={`Écouter la phrase ${n}`} className={`grid size-12 shrink-0 place-items-center rounded-full text-white ${active ? 'bg-mango ring-4 ring-mango/25' : 'bg-teal-deep hover:bg-teal'}`}>
        <Volume2 size={22} aria-hidden />
      </button>
      {shown ? (
        <p role="status" className="pop ml-auto text-right">
          <span className="block text-2xl">
            <Arabic alwaysVowelled>{sound.text}</Arabic>
          </span>
          <span className="block text-sm font-semibold text-muted">
            <Texte>{fr}</Texte>
          </span>
        </p>
      ) : (
        <button type="button" onClick={() => setShown(true)} className={`${ghostButton} ml-auto min-h-11! px-4! text-sm!`}>
          <Check size={17} aria-hidden /> Vérifier
        </button>
      )}
    </li>
  )
}
