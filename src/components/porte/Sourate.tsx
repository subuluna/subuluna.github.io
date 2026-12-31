/**
 * Une sourate entière. D'abord un verset après l'autre : on le lit, on le touche, le récitateur le dit, et ses mots se détachent.
 * Le sens d'un mot, celui du verset et l'écriture de tous les jours ne viennent que si on les demande. Puis la page, d'un bout à l'autre. Aucun jeu, aucune note.
 */
import { Check, Eye, EyeOff, Play, Square, Volume2 } from 'lucide-react'
import { useState } from 'react'
import { play, stop } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import { hasFile, recite, voiceOf } from '../../data/audioManifest'
import type { DoorSurah, SignNote } from '../../data/portes'
import { motsDe } from '../../lib/mushaf'
import { useLivret } from '../livre/contexte'
import { Phrase } from '../livre/Phrase'
import { Signe } from '../livre/Signe'
import { Texte } from '../livre/Texte'
import { primaryButton } from '../ui'
import { Lignes, PageDuLivre, reciter, Rond, Sens } from './Mushaf'
import { PageDuCoran } from './tableaux'

/** Les versets déjà lus : on ne les referme pas en tournant la page. */
const lus = new Set<string>()

export function Sourate({ surah }: { surah: DoorSurah }) {
  const { kicker, title, text, steps, verses, whole, after, family } = surah
  const { track } = useLivret()
  const { id: playing, series } = useSoundState()
  const suite = 'coran/sourate'
  const sounds = verses.map((verse, i) => track(verse, `${suite}/verset-${i}`))
  const ready = sounds.every(hasFile)
  const on = series === suite
  return (
    <div className="mushaf grid lg:grid-cols-2">
      <section aria-labelledby="sourate-titre" className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <svg viewBox="0 0 800 450" aria-hidden className="block h-auto w-full rounded-2xl ring-2 ring-line">
          <PageDuCoran />
        </svg>
        <p className="kicker mt-6">{kicker}</p>
        <h2 id="sourate-titre" className="livre-titre">
          <Texte>{title}</Texte>
        </h2>
        <div className="livre-recit livre-debut mt-4">
          {text.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
      </section>
      <section aria-labelledby="versets" className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <p className="kicker">Un verset après l’autre</p>
        <h3 id="versets" className="text-2xl font-semibold md:text-3xl">
          <Texte>{steps.title}</Texte>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">
          <Texte>{steps.text}</Texte>
        </p>
        <ol className="mt-4 space-y-3">
          {verses.map((verse, i) => (
            <Verset key={verse.mushaf} verse={verse} n={i + 1} id={`coran/verset-${i}`} />
          ))}
        </ol>
      </section>
      <section aria-labelledby="entiere" className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2">
        <div className="mx-auto max-w-3xl">
          <h3 id="entiere" className="text-2xl font-semibold md:text-3xl lg:text-center">
            <Texte>{whole.title}</Texte>
          </h3>
          <p className="mt-2 mb-4 text-lg leading-relaxed lg:text-center">
            <Texte>{whole.text}</Texte>
          </p>
          <PageDuLivre surah={surah} id={suite} playing={playing} />
          <p className="mt-2 text-center text-sm text-muted">{ready ? `Récité par ${voiceOf(sounds[0]!)?.name}` : 'Sa récitation arrive bientôt.'}</p>
          {ready && (
            <p className="mt-4 text-center">
              <button type="button" onClick={() => (on ? stop() : void play(sounds.map(recite), { series: suite }))} className={primaryButton}>
                {on ? <Square size={18} aria-hidden fill="currentColor" /> : <Play size={18} aria-hidden fill="currentColor" />} {on ? 'Arrêter' : whole.button}
              </button>
            </p>
          )}
          <div className="mt-4 text-center">
            <Sens label={whole.sense}>
              <ol className="mx-auto max-w-xl space-y-1.5 text-left text-lg">
                {verses.map(({ fr, mushaf }, i) => (
                  <li key={mushaf} className="flex gap-3">
                    <span className="w-5 shrink-0 text-right font-display text-mango">{i + 1}</span>
                    <span>
                      <Texte>{fr}</Texte>
                    </span>
                  </li>
                ))}
              </ol>
            </Sens>
          </div>
        </div>
      </section>
      <div className="min-w-0 p-5 pt-2 sm:p-8 sm:pt-2 lg:pr-12">
        <div className="livre-recit">
          {after.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
      </div>
      <section aria-labelledby="famille" className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-2 lg:pl-12">
        <p className="kicker">Hors de la page</p>
        <h3 id="famille" className="text-2xl font-semibold">
          <Texte>{family.title}</Texte>
        </h3>
        <p className="mt-2 leading-relaxed">
          <Texte>{family.text}</Texte>
        </p>
        <p className="mt-4 grid grid-cols-2 gap-3">
          {family.words.map(({ fr, ...say }) => (
            <Phrase key={say.ar} say={say} fr={fr} id={`coran/famille/${say.ar}`} hidden />
          ))}
        </p>
      </section>
    </div>
  )
}

const petit = 'inline-flex min-h-11 items-center gap-2 rounded-full border-2 bg-card px-4 font-display text-sm font-semibold transition-colors sm:text-base'

/** Un signe qu'on rencontre dans ce verset, et la phrase qui l'explique : elle reste sous lui, lu ou pas. */
const Signes = ({ signs }: { signs: SignNote[] }) => (
  <ul className="mt-2 space-y-2 border-l-4 border-sun/60 pl-3">
    {signs.map(({ sign, text }) => (
      <li key={text} className="flex items-center gap-3">
        <Signe taille="petit">{sign}</Signe>
        <p className="min-w-0 leading-snug">
          <Texte>{text}</Texte>
        </p>
      </li>
    ))}
  </ul>
)

/** Un verset : d'une seule pièce tant qu'on le lit, puis mot après mot une fois touché. */
export function Verset({ verse, n, id }: { verse: DoorSurah['verses'][number]; n: number; id: string }) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  const sound = track(verse, id)
  const on = playing === sound.id
  const [open, setOpen] = useState(() => lus.has(id))
  const [word, setWord] = useState<number>()
  const [told, setTold] = useState(false)
  const [plain, setPlain] = useState(false)
  const say = () => reciter(sound)
  if (!open)
    return (
      <li>
        <button
          type="button"
          aria-label={`Verset ${n}`}
          onClick={() => {
            lus.add(id)
            setOpen(true)
            say()
          }}
          className="livre-page block w-full px-3! pt-2! pb-2! text-right transition-colors hover:border-teal! sm:px-5!"
        >
          <span lang="ar" dir="rtl" className="ar block text-[1.7rem] leading-[2.2]! sm:text-3xl sm:leading-[2.2]!">
            <Lignes verse={verse} />
          </span>
          <span dir="ltr" className="block text-left text-sm text-[#7a6650]">
            Lis-le à voix haute, puis touche-le.
          </span>
        </button>
        {verse.signs && <Signes signs={verse.signs} />}
      </li>
    )
  const mots = motsDe(verse.mushaf)
  return (
    <li className={`livre-page px-2.5! pt-3! pb-3! transition-colors sm:px-4! ${on ? 'border-mango!' : ''}`}>
      <div dir="rtl" className="flex items-start gap-2">
        <button type="button" onClick={say} aria-label={`Écouter le verset ${n}`} className={`mt-1 grid size-11 shrink-0 place-items-center rounded-full border-2 bg-[#fffdf8] text-[#0b7a79] transition-colors ${on ? 'border-mango' : 'border-[#e8d6b4] hover:border-teal'}`}>
          <Volume2 size={19} aria-hidden className={on ? 'twinkle text-mango' : undefined} />
        </button>
        <div lang="ar" className="ar flex flex-wrap items-center gap-x-1.5 gap-y-1.5 text-[1.7rem] leading-[2]! sm:text-3xl sm:leading-[2]!">
          {mots.map((mot, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={word === i}
              onClick={() => {
                setWord(i)
                say()
              }}
              className={`min-w-11 rounded-lg border-2 bg-[#fffdf8] px-1.5 transition-colors ${word === i ? 'border-mango bg-mango/12' : 'border-[#e8d6b4] hover:border-teal'}`}
            >
              {mot}
            </button>
          ))}
          <Rond n={n} />
        </div>
      </div>
      <p role="status" className="mt-2 min-h-7 px-1 leading-snug">
        {word === undefined ? (
          <span className="text-[#7a6650]">Touche un mot : tu vois son sens, et le verset se redit en entier.</span>
        ) : (
          <b key={word} className="pop text-lg font-semibold">
            <Texte>{verse.gloss[word]!}</Texte>
          </b>
        )}
      </p>
      <div className="mt-2 flex flex-wrap gap-2 px-1">
        <button type="button" aria-expanded={told} onClick={() => setTold(!told)} className={`${petit} text-ink ${told ? 'border-teal' : 'border-line hover:border-teal'}`}>
          {told ? <Check size={16} aria-hidden /> : <Eye size={16} aria-hidden />} Le sens du verset
        </button>
        <button type="button" aria-expanded={plain} onClick={() => setPlain(!plain)} className={`${petit} text-ink ${plain ? 'border-teal' : 'border-line hover:border-teal'}`}>
          {plain ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />} L’écriture de tous les jours
        </button>
      </div>
      {told && (
        <p className="pop mt-3 px-1 text-lg leading-snug font-semibold">
          <Texte>{`« ${verse.fr} »`}</Texte>
        </p>
      )}
      {plain && (
        <p lang="ar" dir="rtl" className="ar pop mt-2 border-t-2 border-dashed border-[#e2d0a8] px-1 pt-1 text-2xl leading-[2]! text-[#5b4a35]">
          {verse.ar}
        </p>
      )}
      {verse.signs && <Signes signs={verse.signs} />}
    </li>
  )
}
