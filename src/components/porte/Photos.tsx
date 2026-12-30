import { ArrowUp, Play, Square, Undo2, Volume2 } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { play, stop } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { DoorStory, Photo as Cliche } from '../../data/portes'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { Carnet } from '../livre/Carnet'
import { useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Phrase } from '../livre/Phrase'
import { Portrait } from '../livre/personnages'
import { Texte } from '../livre/Texte'
import { ghostButton, primaryButton } from '../ui'
import { Photo } from './tableaux'

/** Les photos : on lit le dos, on touche, l'image se montre. Ou bien la phrase est écrite sur un volet, et l'image est dessous. */
export function Photos({ photos: { tab, kicker, title, text, items, turn, flaps = false, note, end, tell, practice } }: { photos: DoorStory['photos'] }) {
  const { track } = useLivret()
  const drawn = tab === 'Dessins'
  const [turned, setTurned] = useState<number[]>([])
  const telling = useSoundState().series === 'photos/histoire'
  return (
    <div className="grid lg:grid-cols-2">
      <div className="min-w-0 p-5 sm:p-8 lg:pr-12">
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
          <Texte>{turn ? turn.text : flaps ? 'Lis la phrase à voix haute. Touche-la : tu l’entends, et le volet s’ouvre.' : `Lis la phrase à voix haute. Touche-la : tu l’entends, et ${drawn ? 'le dessin' : 'la photo'} se retourne.`}</Texte>
        </p>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {items.map((photo, i) => (
            <Retournee key={photo.image} photo={photo} n={i + 1} face={turn ? turn.face : flaps ? 'Volet' : drawn ? 'Dessin' : 'Photo'} turned={turned.includes(i)} onTurn={(open) => setTurned((before) => (open ? [...before, i] : before.filter((other) => other !== i)))} />
          ))}
        </ul>
      </div>
      <div className="min-w-0 space-y-10 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <Carnet note={note} id="photos/carnet" className="" />
        {end && (
          <section aria-labelledby="scene-photos">
            <p className="kicker">{end.kicker}</p>
            <h3 id="scene-photos" className="livre-titre">
              <Texte>{end.title}</Texte>
            </h3>
            <div className="livre-recit mt-3">
              {end.text.map((paragraph) => (
                <p key={paragraph}>
                  <Texte>{paragraph}</Texte>
                </p>
              ))}
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {end.phrases.map(({ who, fr, ...say }) => (
                <li key={who} className="flex items-center gap-3">
                  <Portrait who={who} className="size-16" />
                  <Phrase say={say} fr={fr} id={`photos/${who}`} className="flex-1" />
                </li>
              ))}
            </ul>
          </section>
        )}
        {tell && (
          <section aria-labelledby="raconter">
            <h3 id="raconter" className="text-2xl font-semibold md:text-3xl">
              <Texte>{tell.title}</Texte>
            </h3>
            <p className="mt-2 leading-relaxed">
              <Texte>{tell.text}</Texte>
            </p>
            <p className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={() => (telling ? stop() : void play(items.map((item, i) => track(item, `photo/${i + 1}`)), { series: 'photos/histoire' }))} className={primaryButton}>
                {telling ? <Square size={16} aria-hidden fill="currentColor" /> : <Play size={18} aria-hidden fill="currentColor" />} {telling ? 'Arrêter' : 'Écouter l’histoire'}
              </button>
              <button type="button" disabled={!turned.length} onClick={() => setTurned([])} className={`${ghostButton} disabled:opacity-45`}>
                <Undo2 size={18} aria-hidden /> Tout refermer
              </button>
            </p>
          </section>
        )}
        <Exercice practice={practice} id="photos/exercice" />
      </div>
    </div>
  )
}

/** Une photo ou un dessin à deux faces : la phrase d'abord, l'image et le sens ensuite. Ou bien la phrase est sur un volet, qui se lève. */
function Retournee({ photo: { image, fr, gloss, caption, ...say }, n, face, turned, onTurn }: { photo: Cliche; n: number; face: string; turned: boolean; onTurn: (turned: boolean) => void }) {
  const flap = face === 'Volet'
  const { track } = useLivret()
  const { translit } = useProgress()
  const sound = track(say, `photo/${n}`)
  const playing = useSoundState().id === sound.id
  return (
    <li className={`flex flex-col rounded-2xl bg-[#fffdf8] p-2.5 pb-3 text-[#2b2118] shadow-(--shadow) ring-2 ${playing ? 'ring-mango' : 'ring-[#e8d6b4]'}`}>
      <button
        type="button"
        onClick={() => {
          if (!turned) onTurn(true)
          void play(sound)
        }}
        aria-label={turned ? `Réécouter : ${say.tr}` : flap ? `Volet ${n} : ${say.tr}` : `${face} ${n}, au dos : ${say.tr}`}
        className="relative block w-full"
      >
        {flap ? (
          <span className="relative block overflow-hidden rounded-lg">
            <Photo name={image} className="block aspect-4/3 w-full" />
            <motion.span
              aria-hidden={turned}
              initial={false}
              animate={turned ? { rotateX: 104, opacity: 0 } : { rotateX: 0, opacity: 1 }}
              transition={{ duration: turned ? 0.6 : 0.3, ease: [0.3, 0.7, 0.2, 1], opacity: { delay: turned ? 0.38 : 0, duration: 0.18 } }}
              className="livre-lignes absolute inset-0 grid origin-top place-items-center border-t-4 border-[#e8d6b4] px-2 pb-6 text-center text-3xl sm:text-2xl"
              style={{ transformPerspective: 900 }}
            >
              <Arabic alwaysVowelled>{say.ar}</Arabic>
              {/* La languette, pour le soulever. */}
              <span className="absolute bottom-0 left-1/2 grid h-7 w-16 -translate-x-1/2 place-items-center rounded-t-xl bg-[#f3dcae] text-[#7a6650]">
                <ArrowUp size={16} aria-hidden />
              </span>
            </motion.span>
          </span>
        ) : (
          <motion.span key={String(turned)} initial={turned ? { rotateY: 88 } : false} animate={{ rotateY: 0 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }} className="block" style={{ transformPerspective: 900 }}>
            {turned ? (
              <Photo name={image} className="block aspect-4/3 w-full rounded-lg" />
            ) : (
              <span className="livre-lignes grid aspect-4/3 w-full place-items-center rounded-lg px-3 text-center text-3xl">
                <Arabic alwaysVowelled>{say.ar}</Arabic>
              </span>
            )}
          </motion.span>
        )}
        {turned && (
          <span aria-hidden className="absolute top-2 left-2 grid size-8 place-items-center rounded-full bg-[#fffdf8]/85">
            <Volume2 size={18} />
          </span>
        )}
      </button>
      {turned ? (
        <div role="status" className="pop mt-2 px-1">
          <p dir="rtl" className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {say.ar.split(' ').map((word, i) => (
              <span key={i} className="text-center">
                <span className="block text-xl leading-none">
                  <Arabic alwaysVowelled>{word}</Arabic>
                </span>
                <span dir="ltr" className="block text-sm text-[#7a6650]">
                  {gloss[i]}
                </span>
              </span>
            ))}
          </p>
          <p className="mt-2 text-center leading-snug font-semibold">
            <Texte>{fr}</Texte>
          </p>
          {translit && <p className="text-center text-sm text-[#7a6650] italic">{say.tr}</p>}
          <p className="mt-1 text-center text-sm leading-snug text-[#7a6650]">
            <Texte>{caption}</Texte>
          </p>
          <button type="button" onClick={() => onTurn(false)} className="mx-auto mt-1 flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-[#7a6650] hover:text-[#2b2118]">
            <Undo2 size={16} aria-hidden /> {flap ? 'Refermer le volet' : 'Revoir le dos'}
          </button>
        </div>
      ) : (
        <p className="flex flex-1 items-center justify-center gap-2 py-2 text-sm text-[#7a6650]">
          <b aria-hidden className="font-display text-xl text-mango">
            {n}
          </b>
          Lis, puis touche
        </p>
      )}
    </li>
  )
}
