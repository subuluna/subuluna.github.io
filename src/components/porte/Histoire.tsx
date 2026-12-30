/** L'histoire entière, une fois toutes ses feuilles lues : d'un trait, le dessin suivant la voix, puis ses moments à remettre dans l'ordre. Ni note, ni chronomètre. */
import { Eye, EyeOff, Play, RotateCcw, Square, Volume2 } from 'lucide-react'
import { Fragment, useEffect, useRef, useState } from 'react'
import { play, stop } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { DoorStory, DoorTale, MomentPage, Photo as Dessin } from '../../data/portes'
import { brinsOf } from '../../lib/fil'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { Carnet } from '../livre/Carnet'
import { useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Texte } from '../livre/Texte'
import { ghostButton, primaryButton } from '../ui'
import { Morceaux } from './Cahier'
import { Fil, Numero } from './Corde'
import { Photo, type PhotoName } from './tableaux'

type Feuille = Pick<MomentPage, 'called' | 'moment' | 'lines'>
type Feuilles = { feuilles: Feuille[] }

export function Histoire({ photos: { kicker, title, text, items, note, tell, practice }, tale, feuilles }: Feuilles & { photos: DoorStory['photos']; tale: DoorTale }) {
  const lecture = useLecture(feuilles, 'histoire')
  return (
    <div className="lg:grid lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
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
      </div>
      {/* Le dessin reste en vue pendant toute la lecture : sous l'en-tête d'un téléphone, à côté du texte ailleurs. */}
      <div className="lg:contents">
        <div className="min-w-0 bg-(--papier) px-5 py-2 sm:px-8 lg:col-start-1 lg:row-start-2 lg:bg-transparent lg:pt-2 lg:pr-12 lg:pb-8 max-lg:[@media(min-height:36rem)]:sticky max-lg:[@media(min-height:36rem)]:top-[74px] max-lg:[@media(min-height:36rem)]:z-3">
          <div className="lg:sticky lg:top-24">
            <Ecran lecture={lecture} whole={tale.text.whole} />
          </div>
        </div>
        <div className="min-w-0 px-3 pt-2 pb-6 sm:px-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-8 lg:pl-12">
          <Recit lecture={lecture} feuilles={feuilles} title={tale.text.title} />
        </div>
      </div>
      <Remise items={items} shuffle={tale.shuffle} />
      <div className="min-w-0 space-y-10 p-5 sm:p-8 lg:pr-12">
        <Carnet note={note} id="photos/carnet" className="" />
        {tell && (
          <section aria-labelledby="raconter">
            <h3 id="raconter" className="text-2xl font-semibold md:text-3xl">
              <Texte>{tell.title}</Texte>
            </h3>
            <p className="mt-2 text-lg leading-relaxed">
              <Texte>{tell.text}</Texte>
            </p>
          </section>
        )}
      </div>
      <div className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <Exercice practice={practice} id="photos/exercice" />
      </div>
    </div>
  )
}

/** La même lecture, dans l'onglet « La leçon ». */
export function LectureEntiere({ text, feuilles, id }: Feuilles & { text: DoorTale['text']; id: string }) {
  const lecture = useLecture(feuilles, id)
  return (
    <>
      <div className="mx-auto max-w-md">
        <Ecran lecture={lecture} whole={text.whole} />
      </div>
      <Recit lecture={lecture} feuilles={feuilles} title={text.title} />
    </>
  )
}

type Lecture = ReturnType<typeof useLecture>

/** Toutes les phrases à la suite, celle qu'on entend, et le dessin où l'on en est. */
function useLecture(feuilles: Feuille[], id: string) {
  const { track } = useLivret()
  const { id: playing, series } = useSoundState()
  const phrases = feuilles.flatMap(({ moment, lines }, sheet) => lines.map((line, i) => ({ sheet, image: moment[line.scene]!, sound: track(line, `${id}/${sheet}-${i}`) })))
  const at = phrases.findIndex(({ sound }) => sound.id === playing)
  const [last, setLast] = useState(0)
  useEffect(() => {
    if (at >= 0) setLast(at)
  }, [at])
  const part = (sheet?: number) => (sheet === undefined ? id : `${id}/${sheet}`)
  return {
    phrases,
    at,
    image: phrases[at < 0 ? last : at]!.image as PhotoName,
    reading: (sheet?: number) => series === part(sheet),
    toggle: (sheet?: number) => (series === part(sheet) ? stop() : void play(phrases.filter((phrase) => sheet === undefined || phrase.sheet === sheet).map(({ sound }) => sound), { series: part(sheet) })),
  }
}

function Ecran({ lecture: { image, reading, toggle }, whole }: { lecture: Lecture; whole: string }) {
  const on = reading()
  return (
    <div className="flex items-center justify-center gap-4 lg:flex-col">
      <Photo name={image} className="block aspect-4/3 w-[46vw] max-w-60 rounded-xl ring-2 ring-[#e8d6b4] lg:w-full lg:max-w-none lg:rounded-2xl" />
      <button type="button" onClick={() => toggle()} className={`${primaryButton} max-lg:min-w-0 max-lg:flex-1 max-lg:flex-col max-lg:gap-1.5 max-lg:rounded-3xl max-lg:px-3! max-lg:py-3 max-lg:text-center max-lg:leading-tight`}>
        {on ? <Square size={18} aria-hidden fill="currentColor" /> : <Play size={18} aria-hidden fill="currentColor" />} {on ? 'Arrêter' : whole}
      </button>
    </div>
  )
}

/** Plusieurs lignes coupées dans une seule phrase se rejoignent aussi en français. */
const enFrancais = (feuille: Feuille) =>
  feuille.lines
    .map(({ fr }) => fr)
    .join(' ')
    .replaceAll('… … ', ' ')

/** Le texte, feuille par feuille, avec sa ponctuation : la phrase qu'on entend est surlignée. Le sens d'une feuille ne se montre que si on le demande. */
function Recit({ lecture: { phrases, at, reading, toggle }, feuilles, title }: Feuilles & { lecture: Lecture; title: string }) {
  const [told, setTold] = useState<number[]>([])
  const parts = useRef<(HTMLElement | null)[]>([])
  const sheet = phrases[at]?.sheet
  const before = useRef<number>(undefined)
  // La voix change de feuille : la page la suit, sauf si on est déjà parti lire ailleurs.
  useEffect(() => {
    const left = parts.current[before.current ?? -1]?.getBoundingClientRect()
    if (sheet !== undefined && left && left.bottom > 0 && left.top < innerHeight) parts.current[sheet]?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    before.current = sheet
  }, [sheet])
  let first = 0
  return (
    <div className="livre-page px-3! sm:px-5!">
      <p className="mt-1 text-center font-display text-xl font-semibold text-[#7a6650]">
        <Texte>{title}</Texte>
      </p>
      {feuilles.map((feuille, f) => {
        const from = first
        first += feuille.lines.length
        const open = told.includes(f)
        return (
          <section key={feuille.called} ref={(element) => void (parts.current[f] = element)} aria-label={feuille.called} className="scroll-mt-60 scroll-mb-6 border-t-2 border-[#eedfc2] py-3 first-of-type:border-0 lg:scroll-mt-24">
            <p dir="rtl" className="text-[1.7rem] leading-[2.3]! sm:text-3xl sm:leading-[2.3]!">
              {feuille.lines.map(({ words, mark, ar }, i) => (
                <Fragment key={ar}>
                  <span className={`rounded-lg box-decoration-clone py-1.5 transition-colors ${at === from + i ? 'bg-mango/25' : ''}`}>
                    <Morceaux words={words.map(brinsOf)} />
                    {mark && <span className="ar">{mark}</span>}
                  </span>{' '}
                </Fragment>
              ))}
            </p>
            {open && (
              <p className="pop mt-1 text-lg leading-snug font-semibold">
                <Texte>{enFrancais(feuille)}</Texte>
              </p>
            )}
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
              <button type="button" onClick={() => setTold(open ? told.filter((other) => other !== f) : [...told, f])} aria-expanded={open} className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[#e8d6b4] px-4 text-sm font-semibold text-[#7a6650] transition-colors hover:border-teal hover:text-[#2b2118]">
                {open ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />} {open ? 'Cacher le sens' : 'Le sens'}
              </button>
              <button type="button" onClick={() => toggle(f)} aria-label={reading(f) ? 'Arrêter' : `Écouter : ${feuille.called}`} className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold text-[#0b7a79] transition-colors ${reading(f) ? 'border-mango' : 'border-[#e8d6b4] hover:border-teal'}`}>
                {feuille.called} {reading(f) ? <Square size={14} aria-hidden fill="currentColor" /> : <Volume2 size={17} aria-hidden />}
              </button>
            </div>
          </section>
        )
      })}
    </div>
  )
}

/** Le vent a tout décroché : on lit les phrases, et on raccroche les feuilles dans l'ordre. Un dessin ne se montre qu'une fois sa phrase touchée. */
function Remise({ items, shuffle: { title, text, order, wrong, done } }: { items: Dessin[]; shuffle: DoorTale['shuffle'] }) {
  const { track } = useLivret()
  const { translit } = useProgress()
  const { id: playing, series } = useSoundState()
  /** Combien de feuilles sont raccrochées. */
  const [hung, setHung] = useState(0)
  /** La dernière touchée trop tôt, et combien de fois on s'est trompé : la même erreur se revoit. */
  const [missed, setMissed] = useState<{ item: number; times: number }>()
  const sounds = items.map((item, i) => track(item, `histoire/ordre-${i}`))
  const all = 'histoire/ordre'
  const over = hung === items.length

  const touch = (i: number) => {
    if (i === hung) {
      setHung(hung + 1)
      setMissed(undefined)
    } else if (i > hung) setMissed({ item: i, times: (missed?.times ?? 0) + 1 })
    void play(sounds[i]!, { finale: i === hung && i === items.length - 1 ? 'success' : undefined })
  }

  return (
    <section aria-labelledby="remise" className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2">
      <div className="mx-auto max-w-3xl lg:text-center">
        <h3 id="remise" className="text-2xl font-semibold md:text-3xl">
          <Texte>{title}</Texte>
        </h3>
        <p className="mt-2 text-lg leading-relaxed">
          <Texte>{text}</Texte>
        </p>
      </div>
      <div className="-mx-4 mt-3 bg-sand px-4 py-2 sm:-mx-6 sm:px-6 lg:mx-auto lg:max-w-4xl max-lg:[@media(min-height:36rem)]:sticky max-lg:[@media(min-height:36rem)]:top-[74px] max-lg:[@media(min-height:36rem)]:z-3">
        <ol dir="rtl" className="flex gap-1.5 sm:gap-3" aria-label={`${hung} sur ${items.length}`}>
          {items.map(({ image }, i) => (
            <li key={image} className="relative min-w-0 flex-1 pt-2.5">
              {i < hung ? (
                <>
                  <Fil n={i} />
                  <Photo name={image} className="pop block aspect-4/3 w-full rounded-sm border-2 border-[#fffdf8] shadow-(--shadow)" />
                </>
              ) : (
                <span aria-hidden className={`grid aspect-4/3 w-full place-items-center rounded-sm border-2 border-dashed font-display font-semibold ${i === hung ? 'border-mango text-mango' : 'border-[#c4a878] text-muted'}`}>
                  {i + 1}
                </span>
              )}
            </li>
          ))}
        </ol>
        <p role="status" className="mt-2 grid min-h-12 place-items-center text-center leading-snug font-semibold text-muted">
          <Texte>{over ? done : missed ? wrong : hung ? 'Et ensuite ?' : 'Par quoi commence la journée ?'}</Texte>
        </p>
        {over && (
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => (series === all ? stop() : void play(sounds, { series: all }))} className={primaryButton}>
              {series === all ? <Square size={18} aria-hidden fill="currentColor" /> : <Play size={18} aria-hidden fill="currentColor" />} {series === all ? 'Arrêter' : 'Écouter dans l’ordre'}
            </button>
            <button
              type="button"
              onClick={() => {
                stop()
                setHung(0)
                setMissed(undefined)
              }}
              className={ghostButton}
            >
              <RotateCcw size={18} aria-hidden /> Recommencer
            </button>
          </div>
        )}
      </div>
      <ul className="mx-auto mt-2 grid max-w-4xl gap-3 lg:grid-cols-2">
        {order.map((i) => {
          const { ar, tr, fr, image, caption } = items[i]!
          const placed = i < hung
          const slipped = missed?.item === i
          return (
            <li key={slipped ? `${i}-${missed.times}` : i}>
              <button type="button" onClick={() => touch(i)} aria-label={tr} className={`relative flex min-h-28 w-full items-center gap-3 rounded-2xl border-[3px] bg-[#fffdf8] p-2 text-[#2b2118] transition-colors ${playing === sounds[i]!.id ? 'border-mango' : placed ? 'border-garden' : slipped ? 'border-rose' : 'border-[#e8d6b4] hover:border-teal'} ${slipped ? 'wiggle' : ''}`}>
                {(placed || slipped) && (
                  <span className="relative w-28 shrink-0 sm:w-32">
                    <Photo name={image} className="pop block aspect-4/3 w-full rounded-lg" />
                    {placed && <Numero n={i + 1} className="top-1 right-1" />}
                  </span>
                )}
                <span className="min-w-0 flex-1 text-center">
                  <span className={`block ${placed || slipped ? 'text-xl sm:text-2xl' : 'text-2xl'}`}>
                    <Arabic alwaysVowelled className="leading-[1.75]!">
                      {ar}
                    </Arabic>
                  </span>
                  {placed && (
                    <span dir="ltr" className="block text-sm leading-snug">
                      {translit && <i className="block text-[#7a6650]">{tr}</i>}
                      <b className="font-semibold">
                        <Texte>{fr}</Texte>
                      </b>{' '}
                      <span className="text-[#7a6650]">
                        <Texte>{caption}</Texte>
                      </span>
                    </span>
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
