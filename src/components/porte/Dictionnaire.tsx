/** Le vieux dictionnaire, au bas des pages : un signet par mot où une feuille attendait, et la question qui mène au suivant. */
import { Volume2 } from 'lucide-react'
import { useState } from 'react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { DoorStory, DoorWord, MomentPage } from '../../data/portes'
import { Arabic } from '../Arabic'
import { useLettres, useLivret } from '../livre/contexte'
import { Question } from '../livre/Exercice'
import { Texte } from '../livre/Texte'
import { Reliure as Couverture } from './tableaux-14'

/** Les mots déjà trouvés : tourner la page ne referme pas le dictionnaire. */
const trouves = new Set<string>()

interface Props {
  words: DoorWord[]
  band: DoorStory['photos']['band']
  /** Combien de mots sont déjà trouvés quand on arrive sur la page. */
  found: number
  hunt?: MomentPage['hunt']
  reward: Omit<MomentPage['reward'], 'word'>
  id: string
  /** De quelle porte, et laquelle de ses pages. */
  place: string
}

export function Dictionnaire({ words, band, found, hunt, reward: { text, after }, id, place }: Props) {
  const { track, Image } = useLivret()
  const { latin } = useLettres()
  const { id: playing } = useSoundState()
  /** On l'avait déjà trouvé avant de revenir sur la page : on ne repose pas la question. */
  const [before] = useState(() => trouves.has(place))
  const [solved, setSolved] = useState(before)
  const [touched, setTouched] = useState<number>()
  const shown = found + Number(solved)
  const word = touched === undefined ? undefined : words[touched]
  const say = (i: number) => track(words[i]!.say, `${id}/signet-${i}`)
  return (
    <section aria-labelledby={`${id}-dico`} className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2 lg:grid lg:grid-cols-[1.15fr_1fr] lg:gap-10">
      <div>
        <div className="flex items-end justify-between gap-4">
          <h3 id={`${id}-dico`} className="text-2xl font-semibold">
            {band.title}
          </h3>
          <p className="shrink-0 font-display font-semibold text-muted">
            <b className="text-3xl leading-none text-mango">{shown}</b> {shown > 1 ? 'mots' : 'mot'} sur {words.length}
          </p>
        </div>
        <p className="mt-3 text-lg leading-relaxed">
          <Texte>{text}</Texte>
        </p>
        {after && (
          <p className="mt-3 leading-relaxed text-muted">
            <Texte>{after}</Texte>
          </p>
        )}
        {hunt &&
          (before ? (
            <p className="mt-4 font-semibold">
              <b className="font-display text-lg text-garden">Trouvé. </b>
              <Texte>{hunt.explain}</Texte>
            </p>
          ) : (
            <Question
              round={hunt}
              intro=""
              id={`${id}/chasse`}
              last={false}
              onSolved={() => {
                trouves.add(place)
                setSolved(true)
              }}
            />
          ))}
      </div>
      {/* Un livre arabe : le dos est à droite, et les signets dépassent à gauche. */}
      <div className="max-lg:mt-6 lg:self-center">
        <div className="mx-auto grid max-w-sm grid-cols-[1.05fr_1fr]">
          <ol className="relative z-1 -mr-3 flex flex-col justify-center gap-1.5 py-4">
            {words.map(({ ar, image }, i) => (
              <li key={ar}>
                {i < shown ? (
                  <button
                    type="button"
                    onClick={() => {
                      setTouched(i)
                      void play(say(i))
                    }}
                    aria-label={words[i]!.fr}
                    className={`pop flex h-12 w-full items-center justify-between gap-1 rounded-l-xl border-2 border-r-0 bg-[#fffdf8] pr-4 pl-2 text-[#2b2118] shadow-(--shadow) transition-colors ${playing === say(i).id ? 'border-mango' : 'border-[#e0cba0] hover:border-teal'}`}
                  >
                    <Image name={image} className="size-9" />
                    <span className="text-xl">
                      <Arabic alwaysVowelled className="leading-[1.6]!">
                        {ar}
                      </Arabic>
                    </span>
                  </button>
                ) : (
                  <span className="ml-auto grid h-12 w-2/3 place-items-center rounded-l-xl border-2 border-r-0 border-dashed border-[#c4a878] font-display text-xl font-semibold text-muted">
                    <span aria-hidden>?</span>
                    <span className="sr-only">pas encore trouvé</span>
                  </span>
                )}
              </li>
            ))}
          </ol>
          <svg viewBox="0 0 190 270" preserveAspectRatio="none" aria-hidden className="block size-full">
            <Couverture />
          </svg>
        </div>
        <p role="status" className="mt-3 flex min-h-12 items-center justify-center gap-2.5 text-center leading-snug font-semibold text-muted">
          <Volume2 size={19} aria-hidden className="shrink-0" />
          <span>
            <Texte>{word ? `${latin(true) ? `*${word.tr}*, ` : ''}${word.fr}` : band.open}</Texte>
          </span>
        </p>
      </div>
    </section>
  )
}
