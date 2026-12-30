import { Eye, EyeOff, Play, RotateCcw, Square, Volume2 } from 'lucide-react'
import { useState } from 'react'
import { play, stop } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { AudioTrack } from '../../data/audioManifest'
import type { DoorStory, Photo as Dessin } from '../../data/portes'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { Carnet } from '../livre/Carnet'
import { useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Texte } from '../livre/Texte'
import { ghostButton, primaryButton } from '../ui'
import { Photo } from './tableaux'

/** Les phrases décollées : on en lit une, on touche le dessin qu'elle raconte, et elle s'y recolle. Puis on raconte l'histoire sans elles. */
export function Dessins({ photos: { kicker, title, text, items, order = [], note, tell, practice } }: { photos: DoorStory['photos'] }) {
  const { track } = useLivret()
  /** Combien de phrases sont recollées, dans l'ordre de `order`. */
  const [placed, setPlaced] = useState(0)
  /** Le dernier dessin touché à tort, et combien de fois : la même erreur se revoit. */
  const [missed, setMissed] = useState<{ item: number; times: number }>()
  /** Les phrases cachées pour raconter, sauf celles des dessins déjà vérifiés. */
  const [hidden, setHidden] = useState(false)
  const [checked, setChecked] = useState<number[]>([])
  const { series, id: playing } = useSoundState()
  const sounds = items.map((item, i) => track(item, `dessin/${i}`))
  const current = order[placed]
  const telling = series === 'dessins/histoire'

  const touch = (i: number) => {
    if (order.slice(0, placed).includes(i)) {
      if (hidden) setChecked([...checked, i])
      return void play(sounds[i]!)
    }
    if (i === current) {
      setPlaced(placed + 1)
      setMissed(undefined)
      return void play(sounds[i]!, { finale: 'success' })
    }
    // Pas ce dessin : on réentend la phrase qu'on cherche à placer.
    setMissed({ item: i, times: (missed?.times ?? 0) + 1 })
    void play(sounds[current!]!)
  }
  const restart = () => {
    setPlaced(0)
    setMissed(undefined)
    setHidden(false)
    setChecked([])
  }

  return (
    <div className="grid max-lg:block lg:grid-cols-2">
      <div className="min-w-0 p-5 sm:p-8 lg:pr-12 lg:pb-4">
        <p className="kicker">{kicker}</p>
        <h2 className="livre-titre">
          <Texte>{title}</Texte>
        </h2>
        <div className="livre-recit livre-debut mt-4">
          {text.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
        <p className="mt-3 leading-relaxed text-muted">
          <Texte>Lis la phrase à voix haute. Touche-la si tu veux l’entendre. Puis touche le dessin qu’elle raconte : elle s’y recolle.</Texte>
        </p>
      </div>
      {/* Sur un téléphone, la phrase reste en vue, sous l'en-tête, tant qu'on cherche son dessin. */}
      <div className="lg:contents">
        <div className={`min-w-0 p-3 sm:px-8 lg:self-end lg:pt-8 lg:pb-4 lg:pl-12 ${current === undefined ? '' : 'max-lg:sticky max-lg:top-[74px] max-lg:z-3'}`}>
          {current === undefined ? <Finie sounds={sounds} telling={telling} onRestart={restart} /> : <Etiquette key={placed} item={items[current]!} sound={sounds[current]!} n={placed + 1} total={items.length} missed={missed} />}
        </div>
        <ol className="relative z-2 grid grid-cols-2 gap-2 px-3 pb-6 sm:gap-4 sm:px-6 lg:col-span-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Case key={item.image} item={item} n={i + 1} placed={order.slice(0, placed).includes(i)} veiled={hidden && !checked.includes(i)} playing={playing === sounds[i]!.id} missed={missed?.item === i ? missed.times : 0} onTouch={() => touch(i)} />
          ))}
        </ol>
      </div>
      <div className="min-w-0 space-y-10 p-5 sm:p-8 lg:pr-12">
        {tell && (
          <section aria-labelledby="raconter">
            <h3 id="raconter" className="text-2xl font-semibold md:text-3xl">
              <Texte>{tell.title}</Texte>
            </h3>
            <p className="mt-2 leading-relaxed">
              <Texte>{current === undefined ? tell.text : 'Recolle d’abord les six phrases. Ensuite, ce sera à toi de raconter.'}</Texte>
            </p>
            <button
              type="button"
              disabled={current !== undefined}
              onClick={() => {
                setHidden(!hidden)
                setChecked([])
              }}
              className={`${ghostButton} mt-4 disabled:opacity-45`}
            >
              {hidden ? <Eye size={18} aria-hidden /> : <EyeOff size={18} aria-hidden />} {hidden ? 'Remettre les phrases' : 'Cacher les phrases'}
            </button>
          </section>
        )}
        <Carnet note={note} id="dessins/carnet" className="" />
      </div>
      <div className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <Exercice practice={practice} id="dessins/exercice" />
      </div>
    </div>
  )
}

/** La phrase à recoller, sur son bout de papier. */
function Etiquette({ item, sound, n, total, missed }: { item: Dessin; sound: AudioTrack; n: number; total: number; missed?: { times: number } }) {
  const active = useSoundState().id === sound.id
  return (
    <div className="mx-auto max-w-md">
      <button type="button" onClick={() => void play(sound)} aria-label={`Phrase ${n} sur ${total} : ${item.tr}`} className={`pop livre-verso relative block w-full px-10 pt-2 pb-1 text-center text-3xl shadow-(--shadow) ${active ? 'border-mango' : 'border-line hover:border-teal'}`}>
        <Arabic alwaysVowelled>{item.ar}</Arabic>
        <Volume2 size={18} aria-hidden className={`absolute top-2 right-3 ${active ? 'text-mango' : 'text-[#7a6650]'}`} />
        <b aria-hidden className="absolute bottom-1 left-3 font-display text-sm font-semibold text-[#7a6650]">
          {n} / {total}
        </b>
      </button>
      <p role="status" className="mt-1.5 min-h-6 rounded-full bg-(--papier)/90 text-center text-sm leading-snug font-semibold text-muted">
        {missed ? (missed.times > 1 ? 'Pas encore. Cherche d’abord un mot que tu connais, puis le dessin où tu le vois.' : 'Pas ce dessin-là. Réécoute, et regarde qui fait quoi.') : 'Sous quel dessin ?'}
      </p>
    </div>
  )
}

/** Tout est recollé : l'histoire s'écoute d'un trait. */
const Finie = ({ sounds, telling, onRestart }: { sounds: AudioTrack[]; telling: boolean; onRestart: () => void }) => (
  <div role="status" className="card p-5 text-center">
    <p className="pop font-display text-xl font-semibold">L’histoire est recollée.</p>
    <p className="mt-1 leading-snug text-muted">Écoute-la d’un trait, en la suivant du doigt.</p>
    <div className="mt-4 flex flex-wrap justify-center gap-3">
      <button type="button" onClick={() => (telling ? stop() : void play(sounds, { series: 'dessins/histoire' }))} className={primaryButton}>
        {telling ? <Square size={18} aria-hidden /> : <Play size={18} aria-hidden />} {telling ? 'Arrêter' : 'Écouter l’histoire'}
      </button>
      <button type="button" onClick={onRestart} className={ghostButton}>
        <RotateCcw size={18} aria-hidden /> Tout décoller
      </button>
    </div>
  </div>
)

/** Un dessin de la bande, et la place de sa phrase. */
function Case({ item: { image, fr, gloss, caption, ...say }, n, placed, veiled, playing, missed, onTouch }: { item: Dessin; n: number; placed: boolean; veiled: boolean; playing: boolean; missed: number; onTouch: () => void }) {
  const { translit } = useProgress()
  return (
    <li>
      <button
        key={missed}
        type="button"
        onClick={onTouch}
        aria-label={placed && !veiled ? `Dessin ${n} : ${say.tr}` : `Dessin ${n}`}
        className={`flex size-full flex-col rounded-2xl border-2 bg-[#fffdf8] p-1.5 pb-2 text-[#2b2118] shadow-(--shadow) transition-colors sm:p-2.5 ${missed ? 'wiggle border-rose' : playing ? 'border-mango' : 'border-[#e8d6b4] hover:border-teal'}`}
      >
        <span className="relative block w-full">
          <Photo name={image} className="block aspect-4/3 w-full rounded-lg" />
          <b aria-hidden className="absolute top-1.5 left-1.5 grid size-7 place-items-center rounded-full bg-[#fffdf8]/90 font-display text-base font-semibold text-mango">
            {n}
          </b>
        </span>
        {placed && !veiled ? (
          <span className="pop mt-1.5 flex w-full flex-1 flex-col justify-center">
            <span dir="rtl" className="flex flex-wrap justify-center gap-x-2.5 sm:gap-x-4">
              {say.ar.split(' ').map((word, i) => (
                <span key={i} className="text-center">
                  <span className="block text-base leading-none sm:text-xl">
                    <Arabic alwaysVowelled>{word}</Arabic>
                  </span>
                  <span dir="ltr" className="block text-xs text-[#7a6650] sm:text-sm">
                    {gloss[i]}
                  </span>
                </span>
              ))}
            </span>
            <span className="mt-1.5 block text-center text-sm leading-snug font-semibold sm:text-base">
              <Texte>{fr}</Texte>
            </span>
            {translit && <i className="block text-center text-xs text-[#7a6650] sm:text-sm">{say.tr}</i>}
            <span className="mt-1 block text-center text-xs leading-snug text-[#7a6650] sm:text-sm">
              <Texte>{caption}</Texte>
            </span>
          </span>
        ) : (
          <span className="mt-1.5 grid min-h-14 w-full flex-1 place-items-center rounded-lg border-2 border-dashed border-[#e0cda6] px-2 text-center text-xs leading-snug text-[#7a6650] sm:text-sm">{veiled ? 'Raconte, puis touche' : 'Ici, une phrase'}</span>
        )}
      </button>
    </li>
  )
}
