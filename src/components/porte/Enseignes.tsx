/**
 * Une autre écriture : trois vitrines d'une rue de Médine, et sur leurs enseignes des phrases déjà lues. Les lettres y sont droites et plates, et leurs points n'ont pas bougé.
 * La police des enseignes, Noto Kufi Arabic (licence OFL 1.1), n'est chargée qu'ici : une seule graisse, et rien que ses lettres arabes.
 */
import '@fontsource/noto-kufi-arabic/arabic-400.css'
import { Eye, Volume2 } from 'lucide-react'
import { useState } from 'react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { DoorStreet } from '../../data/portes'
import { Arabic } from '../Arabic'
import { Carnet } from '../livre/Carnet'
import { useLettres, useLivret } from '../livre/contexte'
import { ENSEIGNE } from '../livre/ecritures'
import { Exercice } from '../livre/Exercice'
import { Texte } from '../livre/Texte'
import { Mots } from './CarteMot'
import { VITRINES } from './tableaux-14'
import { illustration } from '../Illustration'

export function Enseignes({ street: { kicker, title, text, shops, compare, pairs, words, notes, practice } }: { street: DoorStreet }) {
  return (
    <div className="lg:grid lg:grid-cols-2">
      <article className="min-w-0 p-5 sm:p-8 lg:pr-12">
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
      </article>
      <section aria-labelledby="habits" className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <h3 id="habits" className="text-2xl font-semibold md:text-3xl">
          <Texte>{compare.title}</Texte>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">
          <Texte>{compare.text}</Texte>
        </p>
        <ul className="mt-4 space-y-3">
          {compare.rows.map((row, i) => (
            <Habits key={row.word.ar} {...row} id={`rue/habits-${i}`} />
          ))}
        </ul>
      </section>
      <section aria-labelledby="vitrines" className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2">
        <h3 id="vitrines" className="text-2xl font-semibold md:text-3xl lg:text-center">
          La photo de Karîm
        </h3>
        <p className="mt-2 text-lg leading-relaxed lg:text-center">Lis chaque enseigne à voix haute, puis touche sa vitrine.</p>
        <ul className="mt-5 grid gap-5 sm:gap-6 lg:grid-cols-3">
          {shops.map((shop, i) => (
            <Vitrine key={shop.image} shop={shop} id={`rue/vitrine-${i}`} />
          ))}
        </ul>
      </section>
      <div className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <section aria-labelledby="horloger">
          <p className="kicker">{pairs.kicker}</p>
          <h3 id="horloger" className="text-2xl font-semibold md:text-3xl">
            <Texte>{pairs.title}</Texte>
          </h3>
          {pairs.text && (
            <p className="mt-2 leading-relaxed text-muted">
              <Texte>{pairs.text}</Texte>
            </p>
          )}
          <div style={ENSEIGNE}>
            <Mots words={words} id="rue" wide />
          </div>
        </section>
        <div className="mt-10 space-y-10">
          {notes.map((note, i) => (
            <Carnet key={note.title} note={note} id={`rue/carnet-${i}`} className="" />
          ))}
        </div>
      </div>
      <div className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <Exercice practice={practice} id="rue/exercice" />
      </div>
    </div>
  )
}

/** Une boutique : son enseigne se lit d'abord. Touchée, elle se dit, et la phrase revient dessous dans l'écriture du livre ; son sens, si on le demande. */
function Vitrine({ shop: { image, caption, fr, ...say }, id }: { shop: DoorStreet['shops'][number]; id: string }) {
  const { track } = useLivret()
  const { nom } = useLettres()
  const [seen, setSeen] = useState(false)
  const [told, setTold] = useState(false)
  const sound = track(say, id)
  const playing = useSoundState().id === sound.id
  const { Dessin, enseigne } = VITRINES[image]
  const src = illustration(`vitrine-${image}`)
  return (
    <li className="flex flex-col">
      <button
        type="button"
        onClick={() => {
          setSeen(true)
          void play(sound)
        }}
        aria-label={`${caption} : ${nom(say)}`}
        className={`block w-full overflow-hidden rounded-2xl border-[3px] bg-[#fbf1da] text-center transition-colors ${playing ? 'border-mango' : 'border-[#e8d6b4] hover:border-teal'}`}
      >
        <span style={{ ...ENSEIGNE, backgroundColor: enseigne }} className="grid min-h-28 place-items-center px-3 pt-1 pb-3 text-[1.35rem] text-white sm:text-2xl lg:min-h-36 lg:text-[1.35rem]">
          <Arabic alwaysVowelled className="leading-[1.9]!">
            {say.ar}
          </Arabic>
        </span>
        <svg viewBox="0 0 400 240" aria-hidden className="block h-auto w-full">
          {src ? <image href={src} width="400" height="240" preserveAspectRatio="xMidYMid slice" /> : <Dessin />}
        </svg>
      </button>
      <p className="mt-2 text-center font-display font-semibold text-muted">
        <Texte>{caption}</Texte>
      </p>
      {seen && (
        <div role="status" className="pop mt-2 rounded-2xl border-2 border-[#e8d6b4] bg-[#fffdf8] px-3 pt-1 pb-3 text-center text-[#2b2118]">
          <p className="text-2xl">
            <Arabic alwaysVowelled>{say.ar}</Arabic>
          </p>
          {told ? (
            <p className="pop leading-snug font-semibold">
              <Texte>{fr}</Texte>
            </p>
          ) : (
            <button type="button" onClick={() => setTold(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[#e8d6b4] px-4 text-sm font-semibold text-[#7a6650] transition-colors hover:border-teal hover:text-[#2b2118]">
              <Eye size={16} aria-hidden /> Le sens
            </button>
          )}
        </div>
      )}
    </li>
  )
}

/** Le même mot, à gauche comme sur une enseigne, à droite comme dans le livre. Les deux se disent pareil. */
function Habits({ word: { fr, ...say }, text, id }: DoorStreet['compare']['rows'][number] & { id: string }) {
  const { track } = useLivret()
  const { nom } = useLettres()
  const { id: playing } = useSoundState()
  return (
    <li className="rounded-3xl border-2 border-line bg-card p-3">
      <div className="grid grid-cols-2 gap-3">
        {(['enseigne', 'livre'] as const).map((where) => {
          const sound = track(say, `${id}/${where}`)
          return (
            <button key={where} type="button" onClick={() => void play(sound)} style={where === 'enseigne' ? ENSEIGNE : undefined} aria-label={`${nom(say)}, ${where === 'enseigne' ? 'sur une enseigne' : 'dans le livre'}`} className={`relative grid min-h-20 place-items-center rounded-2xl border-2 px-2 text-3xl transition-colors ${where === 'enseigne' ? 'bg-[#0b7a79] text-white' : 'bg-[#fffdf8] text-[#2b2118]'} ${playing === sound.id ? 'border-mango' : 'border-transparent ring-1 ring-[#e8d6b4] hover:border-teal'}`}>
              <Arabic alwaysVowelled>{say.ar}</Arabic>
              <Volume2 size={15} aria-hidden className="absolute bottom-1.5 left-1.5 opacity-60" />
            </button>
          )
        })}
      </div>
      <p className="mt-2 px-1 leading-snug">
        <b className="font-semibold">
          <Texte>{`${fr}. `}</Texte>
        </b>
        <Texte>{text}</Texte>
      </p>
    </li>
  )
}
