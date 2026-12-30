import { Check, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { Story, Word } from '../../data/livres'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { ghostButton } from '../ui'
import { useLivret } from './contexte'
import { Image } from './images'
import { Phrase } from './Phrase'
import { Texte } from './Texte'

/** Tous les mots de l'histoire, rangés par lieu : chacun se touche, et le français peut se cacher pour se tester. */
export function Mots({ story }: { story: Story }) {
  const [hidden, setHidden] = useState(false)
  /** Mots dévoilés pendant le test. */
  const [known, setKnown] = useState<string[]>([])
  const total = story.words.reduce((sum, { items }) => sum + items.length, 0)
  const half = Math.ceil(story.words.length / 2)
  const places = (from: number, to: number) =>
    story.words.slice(from, to).map(({ place, items }) => (
      <section key={place} aria-label={place} className="mt-6">
        <h3 className="text-xl font-semibold">{place}</h3>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.map((word) => (
            <Mot key={word.image} word={word} hidden={hidden && !known.includes(word.image)} onTouch={() => setKnown([...known, word.image])} />
          ))}
        </ul>
      </section>
    ))
  return (
    <div className="grid lg:grid-cols-2">
      <div className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">Les mots du chapitre</p>
        <h2 className="livre-titre">Ta valise se remplit</h2>
        <p className="mt-3 text-lg leading-relaxed">
          <Texte>{`${total} noms et ${story.small.length} petits mots : tu les as tous croisés dans l’histoire. Touche un mot pour l’entendre dans sa phrase.`}</Texte>
        </p>
        <button
          type="button"
          aria-pressed={hidden}
          onClick={() => {
            setHidden(!hidden)
            setKnown([])
          }}
          className={`${ghostButton} mt-4 ${hidden ? 'border-teal bg-teal/12' : ''}`}
        >
          {hidden ? <Eye size={18} aria-hidden /> : <EyeOff size={18} aria-hidden />}
          {hidden ? 'Montrer le français' : 'Cacher le français pour me tester'}
        </button>
        {places(0, half)}
      </div>
      <div className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        {places(half, story.words.length)}
        <section aria-labelledby="petits-mots" className="mt-8">
          <h3 id="petits-mots" className="text-xl font-semibold">
            Les petits mots
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {story.small.map((item) => (
              <li key={item.ar}>
                {item.say ? (
                  <Phrase say={item.say} fr={item.fr} id={`petit/${item.tr}`} className="h-full" />
                ) : (
                  <span className="block h-full rounded-2xl border-2 border-transparent bg-sand px-4 pb-2 text-center">
                    <span className="block text-2xl">
                      <Arabic alwaysVowelled>{item.ar}</Arabic>
                    </span>
                    <i className="block text-sm text-muted">{item.tr}</i>
                    <span className="block text-sm font-semibold">
                      <Texte>{item.fr}</Texte>
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="je-retiens" className="mt-8 rounded-3xl border-2 border-sun/50 bg-sun/10 p-5 sm:p-6">
          <h3 id="je-retiens" className="text-xl font-semibold text-sun">
            Je retiens
          </h3>
          <ul className="mt-3 space-y-2.5 font-semibold">
            {story.keep.map((point) => (
              <li key={point} className="flex gap-3">
                <Check size={20} aria-hidden strokeWidth={3} className="mt-1 shrink-0 text-garden" />
                <span>
                  <Texte>{point}</Texte>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

function Mot({ word, hidden, onTouch }: { word: Word; hidden: boolean; onTouch: () => void }) {
  const { track } = useLivret()
  const { translit } = useProgress()
  const sound = track(word.say, `mot/${word.image}`)
  const playing = useSoundState().id === sound.id
  return (
    <li>
      <button
        type="button"
        onClick={() => {
          onTouch()
          void play(sound)
        }}
        className={`flex h-full w-full flex-col items-center rounded-3xl border-2 bg-card p-2.5 text-center transition-colors ${playing ? 'border-mango' : 'border-line hover:border-teal'}`}
      >
        <Image name={word.image} className="size-20 rounded-2xl bg-(--vignette)" />
        <span className="mt-2 text-xl">
          <Arabic>{word.ar}</Arabic>
        </span>
        {translit && <i className="text-sm text-muted">{word.tr}</i>}
        <span className={`font-semibold ${hidden ? 'rounded-full bg-sand px-3 text-sm text-muted' : ''}`}>{hidden ? 'et en français ?' : word.fr}</span>
      </button>
    </li>
  )
}
