/** Les phrases qui se tiennent : une seule image pour toutes, où l'on voit qui fait quoi et où, puis la même page relue trois fois. */
import { Check, Expand, Play, RotateCcw, Square } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { play, stop } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { DoorPage, DoorStory, Role } from '../../data/portes'
import { trameOf } from '../../lib/fil'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { Carnet } from '../livre/Carnet'
import { useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Texte } from '../livre/Texte'
import { ghostButton, primaryButton } from '../ui'
import { attached, ENCRES, Laine, Morceaux, Papier } from './Cahier'
import { Photo } from './tableaux'
import { GrandeScene, REGARDS, type Zone } from './tableaux-11'

type Props = { photos: DoorStory['photos']; page: DoorPage }

const QUESTIONS: { role: Role; ask: string; /** Le cadre de l'image, repris dans la légende. */ ring: string }[] = [
  { role: 'qui', ask: 'Qui ?', ring: 'border-solid border-[#0b7a79]' },
  { role: 'quoi', ask: 'Fait quoi ?', ring: '' },
  { role: 'ou', ask: 'Où ?', ring: 'border-dashed border-[#7442b0]' },
]
const place = ([x, y, w, h]: Zone) => ({ left: `${x / 8}%`, top: `${y / 4.5}%`, width: `${w / 8}%`, height: `${h / 4.5}%` })

/** Toute la scène. On touche une phrase, ou quelqu'un dans l'image : le reste pâlit, et la phrase répond aux trois questions. */
export function LaPage({ photos: { kicker, title, text, items, note, practice }, page }: Props) {
  const { track } = useLivret()
  const { translit } = useProgress()
  const { id: playing } = useSoundState()
  const [chosen, setChosen] = useState<number>()
  const sounds = items.map((item, i) => track(item, `page/${i}`))
  const pick = (i: number) => {
    setChosen(i)
    void play(sounds[i]!)
  }
  const line = chosen === undefined ? undefined : page.lines[chosen]!
  const look = chosen === undefined ? undefined : REGARDS[chosen]!
  let first = 0
  return (
    <div className="grid max-lg:block lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]">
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
          <Texte>Lis une phrase à voix haute, puis touche-la. L’image te montre qui agit, ce qu’il fait, et où.</Texte>
        </p>
      </div>
      {/* Sur un téléphone tenu droit, l'image reste en vue sous l'en-tête du site pendant qu'on lit les lignes. */}
      <div className="lg:contents">
        <figure className="min-w-0 bg-(--papier) px-3 pt-2 pb-3 sm:px-8 lg:col-start-1 lg:row-start-2 lg:pt-0 lg:pr-12 max-lg:[@media(min-height:36rem)]:sticky max-lg:[@media(min-height:36rem)]:top-[74px] max-lg:[@media(min-height:36rem)]:z-3">
          <div className="relative overflow-hidden rounded-2xl ring-2 ring-line">
            <svg viewBox="0 0 800 450" aria-hidden className="block h-auto w-full">
              <GrandeScene montre={chosen} />
            </svg>
            {look && (
              <>
                <span key={`ou-${chosen}`} aria-hidden style={place(look.ou)} className="pop pointer-events-none absolute rounded-2xl border-[3px] border-dashed border-[#7442b0] sm:rounded-3xl sm:border-4" />
                <span key={`qui-${chosen}`} aria-hidden style={place(look.qui)} className="pop pointer-events-none absolute rounded-2xl border-[3px] border-[#0b7a79] sm:rounded-3xl sm:border-4" />
              </>
            )}
            {REGARDS.map(({ qui }, i) => (
              <button key={i} type="button" onClick={() => pick(i)} aria-label={`Dans l’image, phrase ${i + 1} : ${page.lines[i]!.tells.qui}`} style={place(qui)} className="absolute rounded-2xl border-[3px] border-transparent transition-colors hover:border-white/90 sm:rounded-3xl" />
            ))}
            {line && (
              <button type="button" onClick={() => setChosen(undefined)} aria-label="Revoir toute l’image" title="Revoir toute l’image" className="absolute right-2 bottom-2 grid size-11 place-items-center rounded-full bg-[#fffdf8] text-[#7a6650] shadow-(--shadow) hover:text-[#2b2118]">
                <Expand size={18} aria-hidden />
              </button>
            )}
          </div>
          <figcaption role="status" className="mt-2.5 min-h-20">
            {line ? (
              <ul className="grid grid-cols-3 gap-2">
                {QUESTIONS.map(({ role, ask, ring }) => (
                  <li key={role} className="rounded-2xl bg-[#fffdf8] px-2.5 py-1.5 text-[#2b2118] ring-2 ring-[#e8d6b4]">
                    <span className={`flex items-center gap-1.5 font-display text-sm font-semibold ${ENCRES[role]}`}>
                      {ring && <span aria-hidden className={`size-3.5 shrink-0 rounded border-2 ${ring}`} />}
                      {ask}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug sm:text-base">
                      <Texte>{line.tells[role]}</Texte>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pt-2 text-center font-semibold text-muted">Touche une phrase, ou quelqu’un dans l’image.</p>
            )}
          </figcaption>
        </figure>
        <div className="min-w-0 px-3 pb-6 sm:px-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-8 lg:pl-12">
          <Papier title={page.title} id="page">
            {page.parts.map((part) => {
              const from = first
              first += part.lines
              return (
                <section key={part.title} aria-label={part.title} className="mt-3">
                  <p className="font-display text-sm leading-tight text-[#7a6650]">
                    <b className="font-semibold text-[#b4530a]">{part.title}.</b> {part.text}
                  </p>
                  <ol dir="rtl" start={from + 1}>
                    {items.slice(from, first).map((item, j) => {
                      const i = from + j
                      const words = trameOf(item.ar, page.lines[i]!.roles)
                      const { start, end } = attached(words)
                      const open = chosen === i
                      return (
                        <li key={item.image} className="livre-reglure relative">
                          {start && <Laine />}
                          <button type="button" onClick={() => pick(i)} aria-label={item.tr} aria-pressed={open} className={`block w-full rounded-lg pr-7 pl-2 text-right transition-colors ${playing === sounds[i]!.id ? 'bg-mango/15' : open ? 'bg-[#f7ead0]' : 'hover:bg-[#f7ead0]'}`}>
                            {open ? (
                              <span className="flex flex-wrap items-start gap-x-2.5 sm:gap-x-4">
                                {words.map((word, k) => (
                                  <span key={k} className="text-center">
                                    <span className="block text-2xl sm:text-[1.7rem]">
                                      <Morceaux words={[word]} roles />
                                    </span>
                                    <span dir="ltr" className="-mt-1 block text-xs text-[#7a6650] sm:text-sm">
                                      {item.gloss[k]}
                                    </span>
                                  </span>
                                ))}
                              </span>
                            ) : (
                              <span className="block text-2xl sm:text-[1.7rem]">
                                <Morceaux words={words} />
                                {end && <Laine retour />}
                              </span>
                            )}
                            {open && (
                              <span dir="ltr" className="block py-1.5 text-left leading-snug">
                                {translit && <i className="block text-sm text-[#7a6650]">{item.tr}</i>}
                                <b className="font-semibold">
                                  <Texte>{item.fr}</Texte>
                                </b>{' '}
                                <span className="text-sm text-[#7a6650]">
                                  <Texte>{item.caption}</Texte>
                                </span>
                              </span>
                            )}
                          </button>
                        </li>
                      )
                    })}
                  </ol>
                </section>
              )
            })}
          </Papier>
        </div>
      </div>
      <div className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <Carnet note={note} id="page/carnet" className="" />
      </div>
      <div className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <Exercice practice={practice} id="page/exercice" />
      </div>
    </div>
  )
}

/** La même page, trois fois : au doigt, au souffle, puis pour l'histoire. Rien ne se compte et rien ne se note. */
export function Relire({ photos, page }: Props) {
  const { title, text, steps, after } = page.reread
  /** Le pas où l'on est ; au bout, plus aucun. */
  const [step, setStep] = useState(0)
  /** On vient de changer de pas : sa consigne revient en vue, sur un téléphone où la feuille est dessous. */
  const moved = useRef(false)
  const here = useRef<HTMLElement>(null)
  const go = (to: number) => {
    stop()
    moved.current = true
    setStep(to)
  }
  useEffect(() => {
    if (moved.current) here.current?.scrollIntoView({ block: 'nearest' })
    moved.current = false
  }, [step])
  const Feuille = [AuDoigt, AuSouffle, Lecture][step] ?? Lecture
  return (
    <div className="grid lg:grid-cols-2">
      <div className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">La même page</p>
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
        <ol className="mt-6 space-y-3">
          {steps.map((item, i) => {
            const mine = i === step
            return (
              <li key={item.title} ref={mine ? (element) => void (here.current = element) : undefined} className={`scroll-mt-24 rounded-3xl border-2 bg-card p-4 ${mine ? 'border-mango' : 'border-line'}`}>
                <h3>
                  <button type="button" onClick={() => go(i)} aria-current={mine ? 'step' : undefined} className="flex min-h-11 w-full items-center gap-3 text-left font-display text-xl font-semibold">
                    <span aria-hidden className={`grid size-9 shrink-0 place-items-center rounded-full ${i < step ? 'bg-garden text-white' : mine ? 'bg-mango text-white' : 'bg-sand text-muted'}`}>{i < step ? <Check size={19} strokeWidth={3} /> : i + 1}</span>
                    {item.title}
                  </button>
                </h3>
                {mine && (
                  <p className="mt-1.5 text-lg leading-relaxed">
                    <Texte>{item.text}</Texte>
                  </p>
                )}
              </li>
            )
          })}
        </ol>
        {step >= steps.length && (
          <div ref={(element) => void (here.current = element)} role="status" className="card mt-3 scroll-mt-24 p-5 text-center">
            <p className="pop font-display text-xl font-semibold">Une page, lue trois fois.</p>
            <p className="mt-1.5 leading-relaxed">
              <Texte>{after}</Texte>
            </p>
            <button type="button" onClick={() => go(0)} className={`${ghostButton} mt-4`}>
              <RotateCcw size={18} aria-hidden /> Relire encore
            </button>
          </div>
        )}
      </div>
      <div className="min-w-0 p-3 pt-0 pb-6 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <div className="lg:sticky lg:top-24">
          <Feuille key={step} photos={photos} page={page} id="relire/histoire" />
          {steps[step] && (
            <p className="mt-5 text-center">
              <button type="button" onClick={() => go(step + 1)} className={ghostButton}>
                <Check size={18} aria-hidden /> {steps[step].done}
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

/** Chaque mot se touche : il se dit tout seul, et son sens s'écrit dessous. */
function AuDoigt({ photos: { items }, page }: Props) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  const [last, setLast] = useState('')
  return (
    <Papier title={page.title} id="relire/mots">
      <ol dir="rtl" className="mt-2">
        {items.map(({ ar, image, gloss }, i) => {
          const words = trameOf(ar, page.lines[i]!.roles)
          return (
            <li key={image} className="livre-reglure relative pr-7 pb-5 text-2xl sm:text-[1.7rem]">
              {attached(words).start && <Laine />}
              <span className="flex flex-wrap sm:gap-x-1.5">
                {page.lines[i]!.words.map((word, j) => {
                  const id = `relire/mots/${i}-${j}`
                  const sound = track(word, id)
                  return (
                    <span key={id} className="relative">
                      <button
                        type="button"
                        onClick={() => {
                          setLast(id)
                          void play(sound)
                        }}
                        aria-label={word.tr}
                        className={`rounded-lg px-1 transition-colors sm:px-1.5 ${playing === sound.id ? 'bg-mango/20' : last === id ? 'bg-[#f7ead0]' : 'hover:bg-[#f7ead0]'}`}
                      >
                        <Morceaux words={[words[j]!]} />
                      </button>
                      {last === id && (
                        <span role="status" dir="ltr" className="pop absolute top-full left-1/2 z-1 -mt-2 -translate-x-1/2 rounded-full bg-[#2b2118] px-2.5 py-0.5 text-sm whitespace-nowrap text-[#fffdf8]">
                          {gloss[j]}
                        </span>
                      )}
                    </span>
                  )
                })}
              </span>
            </li>
          )
        })}
      </ol>
    </Papier>
  )
}

/** Une phrase, un souffle : on la touche pour comparer, et son coin de l'image dit si on a compris. */
function AuSouffle({ photos: { items }, page }: Props) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  const [last, setLast] = useState<number>()
  const shown = last === undefined ? undefined : items[last]!
  return (
    <>
      <Papier title={page.title} id="relire/phrases">
        <ol dir="rtl" className="mt-2">
          {items.map((item, i) => {
            const words = trameOf(item.ar, page.lines[i]!.roles)
            const { start, end } = attached(words)
            const sound = track(item, `relire/phrases/${i}`)
            return (
              <li key={item.image} className="livre-reglure relative">
                {start && <Laine />}
                <button
                  type="button"
                  aria-label={item.tr}
                  onClick={() => {
                    setLast(i)
                    void play(sound)
                  }}
                  className={`block w-full rounded-lg pr-7 pl-2 text-right text-2xl transition-colors sm:text-[1.7rem] ${playing === sound.id ? 'bg-mango/15' : last === i ? 'bg-[#f7ead0]' : 'hover:bg-[#f7ead0]'}`}
                >
                  <Morceaux words={words} />
                  {end && <Laine retour />}
                </button>
              </li>
            )
          })}
        </ol>
      </Papier>
      <div role="status" className="mt-4 flex min-h-36 items-center gap-4">
        {shown ? (
          <>
            <Photo key={shown.image} name={shown.image} className="pop block aspect-4/3 w-44 shrink-0 rounded-2xl ring-2 ring-line sm:w-52" />
            <p className="leading-snug">
              <b className="text-lg font-semibold">
                <Texte>{shown.fr}</Texte>
              </b>
            </p>
          </>
        ) : (
          <p className="w-full text-center font-semibold text-muted">Lis une ligne, puis touche-la. Son coin de l’image apparaît ici.</p>
        )}
      </div>
    </>
  )
}

/** Toute la page, d'un bout à l'autre : l'image suit la voix, ligne après ligne. */
export function Lecture({ photos: { items }, page, id }: Props & { id: string }) {
  const { track } = useLivret()
  const { id: playing, series } = useSoundState()
  const reading = series === id
  const sounds = items.map((item, i) => track(item, `${id}/${i}`))
  const at = reading ? sounds.findIndex((sound) => sound.id === playing) : -1
  return (
    <>
      <svg viewBox="0 0 800 450" aria-hidden className="block h-auto w-full rounded-2xl ring-2 ring-line">
        <GrandeScene montre={at < 0 ? undefined : at} />
      </svg>
      <p className="mt-4 text-center">
        <button type="button" onClick={() => (reading ? stop() : void play([track(page.title, `${id}/titre`), ...sounds], { series: id }))} className={primaryButton}>
          {reading ? <Square size={18} aria-hidden /> : <Play size={18} aria-hidden />} {reading ? 'Arrêter' : 'Écouter la page'}
        </button>
      </p>
      <Papier title={page.title} id={id} className="mt-4">
        <ol dir="rtl" className="mt-2">
          {items.map(({ ar, image }, i) => {
            const words = trameOf(ar, page.lines[i]!.roles)
            return (
              <li key={image} className={`livre-reglure relative pr-7 pl-2 text-2xl transition-colors sm:text-[1.7rem] ${at === i ? 'bg-mango/15' : ''}`}>
                {attached(words).start && <Laine />}
                <Arabic alwaysVowelled>{ar}</Arabic>
              </li>
            )
          })}
        </ol>
      </Papier>
    </>
  )
}
