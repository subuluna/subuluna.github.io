/**
 * La dernière page, que rien n'a annoncée. On la lit d'abord seul : ni arcs, ni image, ni voix, ni lettres françaises, et rien n'y a l'air de se toucher.
 * Quand on l'a lue, chaque ligne se touche : elle se dit, son dessin arrive, et son sens si on le demande. Les questions viennent alors.
 * À la fin du cours, un minuteur attend à côté, pour qui en veut un, et chaque difficulté mène à la porte où la revoir. Ni note, ni score.
 */
import { Check, Eye, Play, Square, Timer } from 'lucide-react'
import { useRef, useState } from 'react'
import { play, stop } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { DoorHunt, DoorStory, DoorUnseen, Photo as Phrase } from '../../data/portes'
import { Arabic } from '../Arabic'
import { Carnet } from '../livre/Carnet'
import { useLettres, useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Texte } from '../livre/Texte'
import { ghostButton, primaryButton } from '../ui'
import { enMinutes, Minuteur, useMinuteur } from './Minuteur'
import { Renvois } from './Renvois'
import { Photo } from './tableaux'
import { Ecorce } from './tableaux-16'

/** Les pages déjà lues : on ne les referme pas en tournant la page. */
const lues = new Set<string>()

export function PageInedite({ photos: { kicker, title, text, items, note, tell, practice }, page, hrefOf }: { photos: DoorStory['photos']; page: DoorHunt['page'] | DoorUnseen; /** L'adresse d'une porte. */ hrefOf: (door: number) => string }) {
  const { alone, button, after } = page
  const glued = 'glued' in page ? page.glued : 0
  const last = 'timer' in page ? page : undefined
  const { track } = useLivret()
  const { series } = useSoundState()
  const [read, setRead] = useState(() => lues.has(title))
  /** Le temps de la dernière lecture, si on l'a mesuré, et combien de fois on a refermé la page. */
  const [time, setTime] = useState<number>()
  const [turn, setTurn] = useState(0)
  const { running, elapsed, launch, halt } = useMinuteur()
  const [story, sheet] = [useRef<HTMLDivElement>(null), useRef<HTMLElement>(null)]
  const whole = 'photos/page'
  const sounds = items.map((item, i) => track(item, `photos/ligne-${i}`))
  /** Il part, et la page à lire vient sous les yeux. */
  const start = () => {
    launch()
    if (innerWidth < 1024) sheet.current?.scrollIntoView({ block: 'start' })
  }
  /** La page se referme, sans son ni sens, et le minuteur attend. */
  const reread = () => {
    stop()
    lues.delete(title)
    setTime(undefined)
    setTurn(turn + 1)
    setRead(false)
    requestAnimationFrame(() => story.current?.scrollIntoView({ block: 'end' }))
  }
  return (
    <div className="lg:grid lg:grid-cols-2">
      <div ref={story} className="min-w-0 p-5 sm:p-8 lg:pr-12">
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
        {last && !read && <Minuteur timer={last.timer} running={running} elapsed={elapsed} onLaunch={start} onHalt={halt} />}
      </div>
      <section ref={sheet} aria-labelledby="inedite" className={`min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:row-span-2 lg:pt-8 lg:pl-12${last ? ' scroll-mt-24' : ''}`}>
        <h3 id="inedite" className="sr-only">
          <Texte>{title}</Texte>
        </h3>
        <div className={`livre-page px-3! pt-4! pb-5! sm:px-5!${last ? ' relative' : ''}`}>
          {last && <Ecorce className="absolute -top-2.5 -left-2 w-14 -rotate-6" />}
          <ol key={turn} className="space-y-3">
            {items.map((item, i) => (
              <Bande key={item.ar} item={item} n={i} pasted={i < glued} first={glued > 0 && i === glued} open={read} />
            ))}
          </ol>
          {read && (
            <p className="mt-5 flex justify-center">
              <button type="button" onClick={() => (series === whole ? stop() : void play(sounds, { series: whole }))} className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[#e8d6b4] px-5 font-display font-semibold transition-colors hover:border-teal">
                {series === whole ? <Square size={16} aria-hidden fill="currentColor" /> : <Play size={16} aria-hidden fill="currentColor" />} {series === whole ? 'Arrêter' : 'Écouter la page'}
              </button>
            </p>
          )}
        </div>
        <div role="status" className="mt-4 text-center">
          <p className="leading-relaxed text-muted">
            <Texte>{read ? after : alone}</Texte>
          </p>
          {read && last && (
            <div className="card mt-4 p-4">
              {time !== undefined && (
                <p className="pop leading-relaxed">
                  <b className="block font-display text-2xl font-semibold">{enMinutes(time)}</b>
                  <Texte>{time < last.timer.limit ? last.timer.under : last.timer.over}</Texte>
                </p>
              )}
              <button type="button" onClick={reread} className={`${ghostButton} ${time === undefined ? '' : 'mt-3'}`}>
                <Timer size={18} aria-hidden /> {last.timer.again}
              </button>
            </div>
          )}
          {!read && (
            <button
              type="button"
              onClick={() => {
                lues.add(title)
                setTime(halt())
                setRead(true)
              }}
              className={`${primaryButton} mt-3`}
            >
              <Check size={19} aria-hidden /> {button}
            </button>
          )}
        </div>
        {read && (
          <div className="mt-8">
            <Exercice practice={practice} id="photos/exercice" />
          </div>
        )}
      </section>
      {read && (
        <div className="min-w-0 space-y-10 p-5 pt-0 sm:p-8 sm:pt-0 lg:pr-12">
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
          {last && <Renvois help={last.help} id="renvois" hrefOf={hrefOf} />}
        </div>
      )}
    </div>
  )
}

/** Chacune est collée un peu de travers. */
const TILTS = ['-rotate-1', 'rotate-[0.8deg]', '-rotate-[0.5deg]', 'rotate-1']

/** Une ligne de la page : une bande découpée puis collée, ou quelques mots écrits dessous, d'une autre main. */
function Bande({ item: { image, fr, caption, gloss, mark = '', ...say }, n, pasted, first, open }: { item: Phrase; n: number; pasted: boolean; /** La première de l'autre main. */ first: boolean; open: boolean }) {
  const { track } = useLivret()
  const { nom } = useLettres()
  const { id: playing, track: heard } = useSoundState()
  const [seen, setSeen] = useState(false)
  const [told, setTold] = useState(false)
  const sound = track(say, `photos/ligne-${n}`)
  const speaking = heard?.text === say.ar && Boolean(playing)
  const ink = pasted ? 'text-[#2b2118]' : 'text-[#3c4460]'
  const line = (
    <span dir="rtl" className={`block text-[1.55rem] leading-[1.9]! sm:text-3xl sm:leading-[1.9]! ${ink}`}>
      <Arabic alwaysVowelled className="leading-[inherit]!">
        {say.ar + mark}
      </Arabic>
    </span>
  )
  const paper = pasted ? `border border-[#dcc79c] bg-[#fffaf0] shadow-[0_2px_5px_rgb(120_72_20/0.2)] ${TILTS[n % TILTS.length]}` : ''
  return (
    <li className={first ? 'border-t-2 border-dashed border-[#d9c49a] pt-4' : undefined}>
      {open ? (
        <button
          type="button"
          onClick={() => {
            setSeen(true)
            void play(sound)
          }}
          aria-label={nom(say)}
          className={`block w-full px-3 pb-1 text-right transition-colors ${paper || 'rounded-lg'} ${speaking ? 'bg-mango/20!' : 'hover:bg-[#f7ead0]'}`}
        >
          {line}
        </button>
      ) : (
        <p className={`px-3 pb-1 text-right ${paper}`}>{line}</p>
      )}
      {open && seen && (
        <div role="status" className="pop mt-2 flex items-center gap-3 rounded-xl bg-[#f7ead0]/60 p-2">
          <Photo name={image} className="block aspect-4/3 w-28 shrink-0 rounded-lg ring-2 ring-[#e8d6b4] sm:w-36" />
          <div className="min-w-0 flex-1 leading-snug">
            {told ? (
              <>
                <p className="pop text-lg leading-snug font-semibold">
                  <Texte>{fr}</Texte>
                </p>
                <p dir="rtl" className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                  {say.ar.split(' ').map((word, i) => (
                    <span key={i} className="text-center">
                      <span className="block text-base leading-none">
                        <Arabic alwaysVowelled className="leading-[1.7]!">
                          {word}
                        </Arabic>
                      </span>
                      <span dir="ltr" className="block text-xs text-[#7a6650]">
                        {gloss[i]}
                      </span>
                    </span>
                  ))}
                </p>
              </>
            ) : (
              <button type="button" onClick={() => setTold(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[#e8d6b4] bg-[#fffdf8] px-4 text-sm font-semibold text-[#7a6650] transition-colors hover:border-teal hover:text-[#2b2118]">
                <Eye size={16} aria-hidden /> Le sens
              </button>
            )}
            <p className="mt-1.5 text-sm text-[#7a6650]">
              <Texte>{caption}</Texte>
            </p>
          </div>
        </div>
      )}
    </li>
  )
}
