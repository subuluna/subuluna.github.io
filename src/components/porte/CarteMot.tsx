import { useState } from 'react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { DoorWord } from '../../data/portes'
import { Arabic } from '../Arabic'
import { useLettres, useLivret } from '../livre/contexte'
import { Texte } from '../livre/Texte'

/** Des mots à lire avant de les toucher : le son, l'image et le sens n'arrivent qu'ensuite. `wide` : deux mots par carte, donc deux cartes par ligne. */
export const Mots = ({ words, id, wide = false }: { words: DoorWord[]; id: string; wide?: boolean }) => (
  <ul className={`mt-4 grid grid-cols-2 gap-3 ${wide ? '' : words.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
    {words.map((word) => (
      <CarteMot key={word.ar} word={word} id={`${id}/${word.ar}`} />
    ))}
  </ul>
)

function CarteMot({ word, id }: { word: DoorWord; id: string }) {
  const { track, Image } = useLivret()
  const { latin } = useLettres()
  const [seen, setSeen] = useState(false)
  const sound = track(word.say, id)
  const playing = useSoundState().id === sound.id
  return (
    <li>
      <button
        type="button"
        onClick={() => {
          setSeen(true)
          void play(sound)
        }}
        className={`flex size-full flex-col items-center rounded-3xl border-2 bg-card p-2.5 text-center transition-colors ${playing ? 'border-mango' : 'border-line hover:border-teal'}`}
      >
        <span className="text-3xl">
          <Arabic alwaysVowelled>{word.ar}</Arabic>
        </span>
        <span className="grid size-24 place-items-center overflow-hidden rounded-2xl bg-(--vignette)">{seen ? <Image name={word.image} className="pop size-24" /> : <span aria-hidden className="font-display text-4xl font-semibold text-[#c4a878]">?</span>}</span>
        <span className="mt-1.5 flex min-h-12 flex-col justify-center leading-snug">
          {seen ? (
            <>
              {latin(true) && <i className="text-sm text-muted">{word.tr}</i>}
              <b className="font-semibold">
                <Texte>{word.fr}</Texte>
              </b>
            </>
          ) : (
            <span className="text-sm text-muted">Lis, puis touche</span>
          )}
        </span>
      </button>
    </li>
  )
}
