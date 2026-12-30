import { ArrowUpRight, Play, Square } from 'lucide-react'
import { useState } from 'react'
import { play, stop } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { Glyph } from '../../data/adventures'
import { ALPHABET, nameTrack, type DoorPhrase, type DoorStory } from '../../data/portes'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { useLivret } from '../livre/contexte'
import { Texte } from '../livre/Texte'

const LETTERS = [...ALPHABET]

/** Le carnet de Laylâ, complet : une case par lettre, dont on lit le mot avant de la toucher ; des familles à écouter ; et la phrase de chaque porte, à relire. */
export function Alphabet({ alphabet: { title, text, words, groups, doors }, alif, hrefOf }: { alphabet: NonNullable<DoorStory['alphabet']>; /** Le nom de l'alif, qu'aucune porte ne présente. */ alif: Glyph; /** L'adresse d'une porte. */ hrefOf: (door: number) => string }) {
  const { track, Image } = useLivret()
  const { translit } = useProgress()
  const { id: playing, series } = useSoundState()
  const [seen, setSeen] = useState<ReadonlySet<string>>(new Set())
  const [last, setLast] = useState<number>()
  const [group, setGroup] = useState(0)
  const all = [{ label: 'Toutes les lettres', letters: ALPHABET, text: 'Une case dit le nom de sa lettre, puis son mot. Lis le mot avant de la toucher : l’image n’arrive qu’après.' }, ...groups]
  const current = all[group]!
  const nameOf = (letter: string) => ({ ...(letter === alif.ar ? track(alif, '') : nameTrack(letter)), id: `alphabet/nom/${letter}` })
  const wordOf = (i: number) => track(words[i]!.say, `alphabet/mot/${LETTERS[i]}`)

  const listen = (i: number) => {
    const id = `alphabet/famille-${i}`
    if (series === id) return stop()
    setGroup(i)
    void play([...all[i]!.letters].map(nameOf), { series: id })
  }

  return (
    <div className="grid lg:grid-cols-2">
      <section aria-labelledby="alphabet-titre" className="min-w-0 p-5 sm:p-8 lg:pr-12 lg:pb-4">
        <p className="kicker">Dans le carnet de Laylâ</p>
        <h2 id="alphabet-titre" className="livre-titre">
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
      <section aria-labelledby="alphabet-familles" className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:self-end lg:pt-8 lg:pb-4 lg:pl-12">
        <h3 id="alphabet-familles" className="text-2xl font-semibold">
          Écoute l’alphabet
        </h3>
        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {all.map(({ label }, i) => {
            const active = series === `alphabet/famille-${i}`
            return (
              <li key={label}>
                <button type="button" aria-pressed={group === i} onClick={() => listen(i)} className={`flex min-h-12 w-full items-center gap-3 rounded-2xl border-2 px-4 py-2 text-left font-display leading-tight font-semibold transition-colors ${active ? 'border-mango bg-card' : group === i ? 'border-teal bg-teal/10' : 'border-line bg-card hover:border-teal'}`}>
                  {active ? <Square size={15} aria-hidden fill="currentColor" className="shrink-0 text-mango" /> : <Play size={17} aria-hidden fill="currentColor" className="shrink-0 text-teal" />}
                  {label}
                </button>
              </li>
            )
          })}
        </ul>
        <p role="status" className="mt-4 rounded-2xl bg-sky/60 p-4 leading-relaxed lg:min-h-32">
          <Texte>{current.text}</Texte>
        </p>
      </section>
      <section aria-label="Les vingt-huit lettres" className="relative z-2 mx-2 rounded-3xl bg-sand p-2.5 sm:mx-6 sm:p-5 lg:col-span-2">
        <ol dir="rtl" className="grid grid-cols-4 gap-1.5 sm:grid-cols-7 sm:gap-2.5">
          {LETTERS.map((letter, i) => {
            const word = words[i]!
            const [name, sound] = [nameOf(letter), wordOf(i)]
            const active = playing === name.id || playing === sound.id
            const open = seen.has(letter)
            return (
              <li key={letter}>
                <button
                  type="button"
                  aria-label={`${name.tr}, ${word.tr}${open ? `, ${word.fr}` : ''}`}
                  onClick={() => {
                    setSeen(new Set([...seen, letter]))
                    setLast(i)
                    void play([name, sound])
                  }}
                  className={`flex size-full flex-col items-center rounded-2xl border-2 bg-card px-0.5 pt-1 pb-2 text-center transition ${active ? 'border-mango' : 'border-line hover:border-teal'} ${current.letters.includes(letter) ? '' : 'opacity-35'}`}
                >
                  <span className="text-4xl leading-none text-teal-deep sm:text-5xl night:text-teal">
                    <Arabic alwaysVowelled>{letter}</Arabic>
                  </span>
                  <span className="grid size-14 place-items-center overflow-hidden rounded-xl bg-(--vignette) sm:size-18">{open ? <Image name={word.image} className="pop size-14 sm:size-18" /> : <span aria-hidden className="font-display text-2xl font-semibold text-[#c4a878]">?</span>}</span>
                  <span className="mt-1 text-lg leading-[1.7]! sm:text-2xl">
                    <Arabic alwaysVowelled>{word.ar}</Arabic>
                  </span>
                  <span className="flex min-h-8 items-center text-xs leading-tight font-semibold text-muted sm:min-h-5 sm:text-sm">{open && <Texte>{word.fr}</Texte>}</span>
                </button>
              </li>
            )
          })}
        </ol>
        <p role="status" className="mt-3 min-h-14 px-2 text-center text-lg leading-snug sm:min-h-7">
          {last === undefined ? (
            <span className="text-muted">Vingt-huit cases, vingt-huit mots. Tu les as tous déjà lus.</span>
          ) : (
            <>
              <b className="font-display">{nameOf(LETTERS[last]!).tr}</b>
              {translit && (
                <>
                  , comme dans <i>{words[last]!.tr}</i>
                </>
              )}{' '}
              : <Texte>{words[last]!.fr}</Texte>.{' '}
              <span className="text-muted">{seen.size === LETTERS.length ? 'Tu as rempli tout le carnet.' : `Encore ${LETTERS.length - seen.size}.`}</span>
            </>
          )}
        </p>
      </section>
      <section aria-labelledby="alphabet-portes" className="relative z-2 min-w-0 bg-(--papier) p-5 sm:p-8 lg:col-span-2">
        <h3 id="alphabet-portes" className="livre-titre">
          <Texte>{doors.title}</Texte>
        </h3>
        <p className="mt-2 max-w-3xl text-lg leading-relaxed">
          <Texte>{doors.text}</Texte>
        </p>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {doors.phrases.map((phrase, i) => (
            <Relue key={phrase.ar} phrase={phrase} n={i + 1} href={i < doors.phrases.length - 1 ? hrefOf(i + 1) : undefined} />
          ))}
        </ol>
      </section>
    </div>
  )
}

/** La phrase d'une porte : on la lit, on la touche, et son sens arrive. Le lien rouvre la porte. */
function Relue({ phrase: { fr, ...say }, n, href }: { phrase: DoorPhrase; n: number; href?: string }) {
  const { track } = useLivret()
  const { translit } = useProgress()
  const [seen, setSeen] = useState(false)
  const sound = track(say, `alphabet/porte-${n}`)
  const active = useSoundState().id === sound.id
  return (
    <li className={`flex flex-col rounded-3xl border-2 bg-card transition-colors ${active ? 'border-mango' : 'border-line has-[button:hover]:border-teal'}`}>
      <button
        type="button"
        onClick={() => {
          setSeen(true)
          void play(sound)
        }}
        className="flex-1 rounded-3xl px-4 pt-3 pb-1 text-center"
      >
        <span className="block text-2xl">
          <Arabic alwaysVowelled>{say.ar}</Arabic>
        </span>
        <span className="flex min-h-12 flex-col justify-center text-sm leading-snug">
          {seen ? (
            <>
              {translit && <i className="text-muted">{say.tr}</i>}
              <b className="font-semibold">
                <Texte>{fr}</Texte>
              </b>
            </>
          ) : (
            <span className="text-muted">Lis, puis touche</span>
          )}
        </span>
      </button>
      {href ? (
        <a href={href} className="flex min-h-11 items-center justify-center gap-1 border-t border-line font-display text-sm font-semibold text-teal-deep hover:underline night:text-teal">
          Rouvrir la porte {n} <ArrowUpRight size={15} aria-hidden />
        </a>
      ) : (
        <p className="flex min-h-11 items-center justify-center border-t border-line font-display text-sm font-semibold text-mango">Porte {n} : tu y es</p>
      )}
    </li>
  )
}
