import { Play, Square } from 'lucide-react'
import { play, stop } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import { hasFile, recite } from '../../data/audioManifest'
import { syllableOf, type DoorStory } from '../../data/portes'
import { Arabic } from '../Arabic'
import { useLettres, useLivret } from '../livre/contexte'
import { Texte } from '../livre/Texte'
import { Verset } from '../livre/Verset'
import { ghostButton } from '../ui'
import { Encre } from './Encre'
import { Pont } from './Ponts'
import { PageDuCoran } from './tableaux'

/** La page du Coran : un mot que la porte rend lisible, le verset où il se trouve, et d'autres mots déjà connus. */
export function Coran({ quran: { title, text, word, syllables, crossing, spellings, meaning, previous, verse, around, othersText, others, below = false, note }, known }: { quran: NonNullable<DoorStory['quran']>; known: ReadonlySet<string> }) {
  const { latin } = useLettres()
  const { track } = useLivret()
  const { id: playing, series } = useSoundState()
  const whole = track(word, 'coran/mot')
  /** Deux versets qui se tiennent s'écoutent aussi l'un après l'autre, quand les deux récitations sont là. */
  const both = previous ? [track(previous, 'verset/avant'), track(verse, 'verset')] : []
  const reciting = series === 'coran/suite'
  const liste = (
    <>
      <ul className={below ? 'mt-4 space-y-2.5 lg:contents lg:*:first:row-span-3' : 'mt-4 space-y-2.5'}>
        {others.map(({ source, fr, ...say }) => {
          if (say.recited)
            return (
              <li key={say.ar}>
                <Verset verse={{ ...say, fr, source }} id={`coran/${say.tr}`} />
              </li>
            )
          const sound = track(say, `coran/${say.tr}`)
          return (
            <li key={say.ar}>
              <button type="button" onClick={() => void play(sound)} className={`flex w-full items-center gap-4 rounded-2xl border-2 bg-card px-4 py-1 text-left transition-colors ${playing === sound.id ? 'border-mango' : 'border-line hover:border-teal'}`}>
                <span className="min-w-0 flex-1 leading-snug">
                  <b className="block font-semibold">
                    <Texte>{fr}</Texte>
                  </b>
                  <span className="block text-sm text-muted">{source}</span>
                </span>
                <span className="text-3xl">
                  <Arabic alwaysVowelled>{say.ar}</Arabic>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className={below ? 'mt-4 rounded-2xl bg-sky/60 p-4 leading-relaxed lg:mt-0 lg:self-end' : 'mt-4 rounded-2xl bg-sky/60 p-4 leading-relaxed'}>
        <Texte>{note}</Texte>
      </p>
    </>
  )
  const deja = !others.length ? (
    <p className="mt-6 rounded-2xl bg-sky/60 p-4 leading-relaxed">
      <Texte>{note}</Texte>
    </p>
  ) : (
    <section aria-labelledby="deja" className={below ? 'min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:col-span-2' : 'mt-9'}>
      <h3 id="deja" className="text-2xl font-semibold">
        Tu en lis déjà d’autres
      </h3>
      <p className={below ? 'mt-2 leading-relaxed lg:w-[calc(50%-3rem)]' : 'mt-2 leading-relaxed'}>
        <Texte>{othersText}</Texte>
      </p>
      {below ? <div className="lg:mt-4 lg:grid lg:grid-cols-2 lg:gap-x-24 lg:gap-y-3">{liste}</div> : liste}
    </section>
  )
  return (
    <div className="grid lg:grid-cols-2">
      <section aria-labelledby="coran-titre" className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <svg viewBox="0 0 800 450" aria-hidden className="block h-auto w-full rounded-2xl ring-2 ring-line">
          <PageDuCoran />
        </svg>
        <p className="kicker mt-6">Un mot du Coran</p>
        <h2 id="coran-titre" className="livre-titre">
          <Texte>{title}</Texte>
        </h2>
        <div className="livre-recit livre-debut mt-4">
          {text.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
        <button type="button" onClick={() => void play(whole)} className={`mt-5 block w-full rounded-3xl border-2 bg-sun/10 px-5 pt-2 pb-4 text-center transition-colors ${playing === whole.id ? 'border-mango' : 'border-sun/50 hover:border-sun'}`}>
          <span className="block text-6xl">
            <Arabic alwaysVowelled>{word.ar}</Arabic>
          </span>
          {latin(false) && <i className="block text-muted">{word.tr}</i>}
          <span className="block text-xl font-semibold">
            <Texte>{word.fr}</Texte>
          </span>
        </button>
        {crossing && (
          <>
            <p className="mt-4 mb-2 text-center text-muted">
              <Texte>Pierre après pierre, puis d’un seul souffle :</Texte>
            </p>
            <Pont crossing={crossing} id="coran/passage" />
          </>
        )}
        {syllables && (
          <>
            <p className="mt-4 text-center text-muted">
              <Texte>Syllabe après syllabe, de droite à gauche :</Texte>
            </p>
            <ul dir="rtl" className="mt-2 flex justify-center gap-3">
              {syllables.map(({ letter, file }) => {
                const syllable = syllableOf(letter, file)
                return (
                  <li key={syllable.id} className="min-w-0 basis-20 sm:basis-auto">
                    <button type="button" onClick={() => void play(syllable)} className={`w-full rounded-2xl border-2 bg-card px-1 pt-1 pb-2 text-center sm:min-w-20 sm:px-4 transition-colors ${playing === syllable.id ? 'border-mango' : 'border-line hover:border-teal'}`}>
                      <span className="block text-3xl">
                        <Arabic alwaysVowelled>{syllable.text}</Arabic>
                      </span>
                      <span dir="ltr" className="block text-sm font-semibold text-muted">
                        {syllable.tr}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </>
        )}
        {spellings && (
          <>
            <p className="mt-4 text-center text-muted">
              <Texte>Le même mot, écrit de deux façons :</Texte>
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-3">
              {spellings.map(({ where, ar, text: how }, i) => {
                // Les deux se lisent pareil : chacune dit le mot.
                const sound = track(word, `coran/ecriture-${i}`)
                return (
                  <li key={ar}>
                    <button type="button" onClick={() => void play(sound)} className={`size-full rounded-2xl border-2 bg-card px-2 pt-2 pb-3 text-center transition-colors ${playing === sound.id ? 'border-mango' : 'border-line hover:border-teal'}`}>
                      <span className="block font-display leading-tight font-semibold">
                        <Texte>{where}</Texte>
                      </span>
                      <span className="block text-4xl">
                        <Arabic alwaysVowelled>{ar}</Arabic>
                      </span>
                      <span className="block text-sm text-muted">
                        <Texte>{how}</Texte>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </>
        )}
        <div className="livre-recit mt-6">
          {meaning.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
      </section>
      <div className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <section aria-labelledby="verset-titre">
          <p className="kicker">{previous ? 'Les deux versets' : 'Le verset'}</p>
          <h3 id="verset-titre" className="livre-titre">
            {previous ? 'Trouve-le dans le second' : 'Trouve-le dans la ligne'}
          </h3>
          {previous && (
            <Verset verse={previous} id="verset/avant">
              <Encre text={previous.ar} known={known} />
            </Verset>
          )}
          <Verset verse={verse}>
            <Encre text={verse.ar} known={known} />
          </Verset>
          {both.length > 0 && both.every(hasFile) && (
            <p className="mt-4 text-center">
              <button type="button" onClick={() => (reciting ? stop() : void play(both.map(recite), { series: 'coran/suite' }))} className={ghostButton}>
                {reciting ? <Square size={18} aria-hidden /> : <Play size={18} aria-hidden />} {reciting ? 'Arrêter' : 'Écouter les deux à la suite'}
              </button>
            </p>
          )}
          <div className="livre-recit mt-5">
            {around.map((paragraph) => (
              <p key={paragraph}>
                <Texte>{paragraph}</Texte>
              </p>
            ))}
          </div>
        </section>
        {!below && deja}
      </div>
      {below && deja}
    </div>
  )
}
