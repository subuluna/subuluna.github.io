/**
 * La page d'un moment : une feuille de l'histoire, sous ses dessins. On lit d'abord. Touchée, une phrase se dit, son dessin s'éclaire et ses mots se détachent.
 * Un mot fermé le reste tant qu'on ne l'a pas ouvert soi-même, avec les clés en carton de Laylâ. Le sens d'une phrase vient en dernier, si on le demande.
 * Quand ses phrases sont coupées en groupes, un arc tient chacun d'eux ; puis on relit la même feuille d'un trait, sans les arcs.
 */
import { Eye, Lock, LockOpen, Play, Scissors, Square, Volume2 } from 'lucide-react'
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { play, stop } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { AudioTrack } from '../../data/audioManifest'
import { KEYS, type KeptPage, type Key, type LockedWord, type MomentPage, type StoryLine, type StoryWord } from '../../data/portes'
import { brinsOf, groupesOf, lecturesOf } from '../../lib/fil'
import { Arabic } from '../Arabic'
import { Bouche, Carnet } from '../livre/Carnet'
import { useLettres, useLivret } from '../livre/contexte'
import { Exercice, Question } from '../livre/Exercice'
import { Texte } from '../livre/Texte'
import { Morceaux } from './Cahier'
import { Mots } from './CarteMot'
import { Morsure, Numero } from './Corde'
import { Photo } from './tableaux'
import { CleEnCarton } from './tableaux-13'

const NOMS: Record<Key, string> = { image: 'L’image', dedans: 'Dedans', suite: 'La suite', retour: 'Reviens' }
/** Les mots déjà ouverts, porte par porte et feuille par feuille : tourner la page ne les referme pas. */
const ouverts = new Map<string, number[]>()

export function Moment({ page, n, door, band }: { page: MomentPage; /** Sa place parmi les feuilles. */ n: number; /** Le numéro de la porte. */ door: number; /** Au bas de la page : les feuilles qu'on a lues, ou le dictionnaire. */ band: ReactNode }) {
  const { kicker, title, text, mouth, pairs, words, notes, practice } = page
  const id = `lettre-${n}`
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
        <div className="mt-6">
          <Bouche>{mouth}</Bouche>
        </div>
      </article>
      <section aria-labelledby={`${id}-mots`} className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <p className="kicker">
          <Texte>{pairs.kicker}</Texte>
        </p>
        <h3 id={`${id}-mots`} className="text-2xl font-semibold md:text-3xl">
          <Texte>{pairs.title}</Texte>
        </h3>
        {pairs.text && (
          <p className="mt-2 leading-relaxed text-muted">
            <Texte>{pairs.text}</Texte>
          </p>
        )}
        <Mots words={words} id={id} />
      </section>
      <Feuille page={page} id={id} place={`${door}/${n}`} />
      <div className="min-w-0 space-y-10 p-5 sm:p-8 lg:pr-12">
        {notes.map((note, i) => (
          <Carnet key={note.title} note={note} id={`${id}/carnet-${i}`} className="" />
        ))}
      </div>
      <div className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <Exercice practice={practice} id={`${id}/exercice`} />
      </div>
      {band}
    </div>
  )
}

/** Un mot fermé, partout où il est écrit : jamais la couleur seule, un cadenas le dit aussi dès que ses mots se détachent. */
const FERME = 'rounded-lg border-2 border-dashed border-[#7442b0] bg-[#7442b0]/8'

type Papier = Pick<MomentPage, 'moment' | 'bitten' | 'cut' | 'sheet' | 'lines' | 'key'> & Partial<Pick<MomentPage, 'locks'>> & Pick<KeptPage, 'poem'>

/** Les dessins, le papier et les clés : ils se répondent. Sans mot fermé, `aside` vient à la place des clés ; `heading` : le titre imprimé en haut de la page. */
export function Feuille({ page, id, place, heading, aside }: { page: Papier; id: string; /** De quelle porte, et laquelle. */ place: string; heading?: string; aside?: ReactNode }) {
  const { moment, bitten, cut, sheet, lines, key, poem } = page
  const locks = page.locks?.items ?? []
  const { track } = useLivret()
  const { series, track: heard } = useSoundState()
  /** La phrase dépliée, et le mot qu'on y regarde. */
  const [open, setOpen] = useState<{ line: number; word?: number }>()
  /** Les phrases dont on a demandé le sens. */
  const [told, setTold] = useState<number[]>([])
  const [unlocked, setUnlocked] = useState(() => ouverts.get(place) ?? [])
  const [lock, setLock] = useState(() => Math.max(0, locks.findIndex((_, k) => !unlocked.includes(k))))
  const keys = useRef<HTMLElement>(null)
  const groups = lines.some((line) => line.groups)
  /** On relit d'un trait, sans les arcs. */
  const [flat, setFlat] = useState(false)
  const voices = lines.map((line, i) => track(line, `${id}/ligne/${i}`))
  /** La phrase qu'on entend, d'où qu'elle vienne : une clé, un dessin, un exercice. */
  const speaking = lines.findIndex(({ ar }) => ar === heard?.text)
  const lit = lines[speaking]?.scene ?? (open && lines[open.line]!.scene)
  const whole = `${id}/feuille`

  const unfold = (line: number) => {
    setOpen({ line })
    void play(voices[line]!)
  }
  const touch = (line: number, word: number) => {
    setOpen({ line, word })
    const { say } = lines[line]!.words[word]!
    void play(say ? track(say, `${id}/mot/${line}-${word}`) : voices[line]!)
    const shut = locks.findIndex((item, k) => item.line === line && item.word === word && !unlocked.includes(k))
    if (shut >= 0) setLock(shut)
  }
  const unlock = (k: number) => {
    const all = [...new Set([...unlocked, k])]
    ouverts.set(place, all)
    setUnlocked(all)
  }
  const shutIn = (line: number) => locks.flatMap((item, k) => (item.line === line && !unlocked.includes(k) ? [item.word] : []))

  return (
    <section aria-labelledby={`${id}-feuille`} className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2">
      <div className="mx-auto max-w-3xl lg:text-center">
        <h3 id={`${id}-feuille`} className="text-2xl font-semibold md:text-3xl">
          <Texte>{sheet.title}</Texte>
        </h3>
        <p className="mt-2 text-lg leading-relaxed">
          <Texte>{sheet.text}</Texte>
        </p>
      </div>
      <Frise
        moment={moment}
        lit={lit}
        onTouch={(scene) => {
          const own = lines.flatMap((line, i) => (line.scene === scene ? [i] : []))
          setOpen({ line: own[0]! })
          void play(own.map((i) => voices[i]!), { series: `${id}/dessin-${scene}` })
        }}
      />
      <div className="mt-3 grid items-start gap-5 lg:mt-6 lg:grid-cols-[1.35fr_1fr] lg:gap-6">
        <div className="min-w-0 lg:sticky lg:top-24">
          {groups && (
            <Allure
              flat={flat}
              onChange={(to) => {
                setFlat(to)
                setOpen(undefined)
              }}
            />
          )}
          <div className="livre-page relative px-2! sm:px-4!">
            {heading && (
              <p lang="ar" dir="rtl" className="ar mx-1.5 mb-1 border-b-2 border-[#8c4a2f] pb-1 text-center text-2xl text-[#8c4a2f] sm:text-3xl">
                {heading}
              </p>
            )}
            {flat && poem ? (
              <EnVers lines={lines} speaking={speaking} onTouch={(line) => void play(voices[line]!)} />
            ) : flat ? (
              <DUnTrait lines={lines} cut={cut} speaking={speaking} onTouch={(line) => void play(voices[line]!)} />
            ) : (
              <ol dir="rtl">
                {lines.map((line, i) => (
                  <Fragment key={line.ar}>
                    {cut === i && (
                      <li>
                        <Coupure />
                      </li>
                    )}
                    <Ligne
                      line={line}
                      shut={shutIn(i)}
                      speaking={speaking === i}
                      open={open?.line === i ? open : undefined}
                      told={told.includes(i)}
                      id={`${id}/ligne-${i}`}
                      onOpen={() => unfold(i)}
                      onTouch={(word) => touch(i, word)}
                      onTell={() => setTold([...told, i])}
                      onKeys={() => keys.current?.scrollIntoView({ block: innerWidth < 1024 ? 'start' : 'nearest' })}
                    />
                  </Fragment>
                ))}
              </ol>
            )}
            <p className={`mt-3 flex ${bitten ? 'justify-end' : 'justify-center'}`}>
              <button type="button" onClick={() => (series === whole ? stop() : void play(voices, { series: whole }))} className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[#e8d6b4] px-5 font-display font-semibold transition-colors hover:border-teal">
                {series === whole ? <Square size={16} aria-hidden fill="currentColor" /> : <Play size={16} aria-hidden fill="currentColor" />} {series === whole ? 'Arrêter' : 'Écouter la feuille'}
              </button>
            </p>
            {bitten && <Morsure className="-bottom-[3px] -left-[3px] w-24 sm:w-28" />}
          </div>
        </div>
        {aside ?? <Cles box={keys} page={page as MomentPage} given={key ? KEYS.indexOf(key) + 1 : KEYS.length} id={id} lock={lock} unlocked={unlocked} voices={voices} onLock={setLock} onUnlock={unlock} />}
      </div>
    </section>
  )
}

/** Deux façons de lire la même feuille : un souffle après l'autre, puis sans s'arrêter. */
const Allure = ({ flat, onChange }: { flat: boolean; onChange: (flat: boolean) => void }) => (
  <div className="mb-3">
    <div role="group" aria-label="Comment lire la feuille" className="mx-auto grid max-w-sm grid-cols-2 gap-2">
      {[false, true].map((to) => (
        <button key={String(to)} type="button" aria-pressed={flat === to} onClick={() => onChange(to)} className={`min-h-11 rounded-2xl border-2 px-2 font-display leading-tight font-semibold transition-colors ${flat === to ? 'border-teal bg-teal text-white night:text-page' : 'border-line bg-card text-muted hover:border-teal hover:text-ink'}`}>
          {to ? 'D’un trait' : 'Par groupes'}
        </button>
      ))}
    </div>
    <p className="mt-2 text-center text-sm leading-snug text-muted">{flat ? 'La même page, sans les arcs. Lis-la jusqu’au bout, sans t’arrêter.' : 'Un arc, un souffle. Quand tu l’as lue ainsi, relis-la d’un trait.'}</p>
  </div>
)

/** Une bande en moins, coupée aux ciseaux, bien droit : à travers, on voit la couleur de la page. */
const Coupure = () => (
  <p dir="ltr" className="relative my-2 -mx-[calc(0.5rem+2px)] flex h-12 items-center justify-center gap-2 border-y-2 border-[#e0cba0] bg-sand text-sm text-muted shadow-[inset_0_3px_4px_rgb(120_72_20/0.16)] sm:-mx-[calc(1rem+2px)]">
    <Scissors size={17} aria-hidden /> Ici, une bande a été découpée.
  </p>
)

/** La feuille d'un seul trait, avec sa ponctuation : ni arcs, ni lettres françaises. Une phrase touchée se dit, et ne se déplie pas. */
function DUnTrait({ lines, cut, speaking, onTouch }: { lines: StoryLine[]; cut?: number; speaking: number; onTouch: (line: number) => void }) {
  const { nom } = useLettres()
  const parts = cut === undefined ? [{ from: 0, own: lines }] : [{ from: 0, own: lines.slice(0, cut) }, { from: cut, own: lines.slice(cut) }]
  return parts.map(({ from, own }, k) => (
    <Fragment key={from + k}>
      {k > 0 && <Coupure />}
      {own.length > 0 && (
        <p dir="rtl" className="px-1.5 text-2xl leading-[2.35]! sm:text-[1.8rem] sm:leading-[2.35]!">
          {own.map((line, i) => (
            <Fragment key={line.ar}>
              <span
                role="button"
                tabIndex={0}
                aria-label={nom(line)}
                onClick={() => onTouch(from + i)}
                onKeyDown={(event) => {
                  if (event.key !== 'Enter' && event.key !== ' ') return
                  event.preventDefault()
                  onTouch(from + i)
                }}
                className={`cursor-pointer rounded-lg box-decoration-clone py-1.5 transition-colors ${speaking === from + i ? 'bg-mango/25' : 'hover:bg-[#f7ead0]'}`}
              >
                <Morceaux words={line.words.map(brinsOf)} />
                {line.mark && <span className="ar">{line.mark}</span>}
              </span>{' '}
            </Fragment>
          ))}
        </p>
      )}
    </Fragment>
  ))
}

/** Un poème, sans les arcs : une ligne par vers, et un blanc entre ses deux moitiés. */
function EnVers({ lines, speaking, onTouch }: { lines: StoryLine[]; speaking: number; onTouch: (line: number) => void }) {
  const { nom } = useLettres()
  return (
    <ol dir="rtl" className="space-y-1.5 py-1">
      {lines.map((line, i) => (
        <li key={line.ar}>
          <button type="button" onClick={() => onTouch(i)} aria-label={nom(line)} className={`flex w-full flex-wrap justify-between gap-x-8 rounded-lg px-1.5 text-right text-2xl transition-colors max-[340px]:text-[1.35rem] sm:text-[1.8rem] ${speaking === i ? 'bg-mango/25' : 'hover:bg-[#f7ead0]'}`}>
            {groupesOf(line).map(({ from, words }) => (
              <span key={from} className={from ? 'ms-auto' : undefined}>
                <Morceaux words={words.map(brinsOf)} />
              </span>
            ))}
          </button>
        </li>
      ))}
    </ol>
  )
}

/** Les dessins, de droite à gauche. Sur un téléphone tenu droit, ils restent en vue sous l'en-tête du site pendant qu'on lit, et celui de la phrase vient au milieu. */
function Frise({ moment, lit, onTouch }: { moment: MomentPage['moment']; lit?: number; onTouch: (scene: number) => void }) {
  const rail = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const picture = lit === undefined ? undefined : rail.current?.children[lit]
    if (!rail.current || !(picture instanceof HTMLElement)) return
    rail.current.scrollTo({ left: picture.offsetLeft - (rail.current.clientWidth - picture.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }, [lit])
  return (
    <div className="-mx-4 mt-3 bg-sand py-2 sm:-mx-6 lg:mx-0 lg:mt-5 lg:py-0 max-lg:[@media(min-height:36rem)]:sticky max-lg:[@media(min-height:36rem)]:top-[74px] max-lg:[@media(min-height:36rem)]:z-3">
      <ol ref={rail} dir="rtl" className={`rail relative flex gap-2.5 overflow-x-auto px-4 py-1 sm:px-6 lg:grid lg:gap-4 lg:overflow-visible lg:px-0 ${{ 3: 'lg:mx-auto lg:max-w-4xl lg:grid-cols-3', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6' }[moment.length] ?? 'lg:grid-cols-4'}`}>
        {moment.map((name, i) => (
          <li key={name} className="w-[52vw] max-w-64 shrink-0 lg:w-auto lg:max-w-none">
            <button type="button" onClick={() => onTouch(i)} aria-label={`Dessin ${i + 1} sur ${moment.length}`} className={`relative block w-full overflow-hidden rounded-xl border-[3px] bg-[#fbf1da] transition ${lit === i ? 'border-mango' : `border-[#e8d6b4] hover:border-teal ${lit === undefined ? '' : 'opacity-60'}`}`}>
              <Photo name={name} className="block aspect-4/3 w-full" />
              <Numero n={i + 1} />
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

interface LigneProps {
  line: StoryLine
  /** Ses mots encore fermés. */
  shut: number[]
  speaking: boolean
  open?: { word?: number }
  told: boolean
  id: string
  onOpen: () => void
  onTouch: (word: number) => void
  onTell: () => void
  onKeys: () => void
}

/** Une phrase : d'une seule pièce tant qu'on la lit, puis mot par mot une fois touchée. */
function Ligne({ line, shut, speaking, open, told, id, onOpen, onTouch, onTell, onKeys }: LigneProps) {
  const { latin, dessous, nom } = useLettres()
  const { tr, fr, words, groups } = line
  const said = lecturesOf(line)
  const mot = (word: StoryWord, j: number) => (
    <span key={j} className={shut.includes(j) ? `${FERME} my-1 px-1 leading-[1.6]` : undefined}>
      <Morceaux words={[brinsOf(word)]} />
    </span>
  )
  if (!open)
    return (
      <li className="livre-reglure">
        <button type="button" onClick={onOpen} aria-label={nom(line)} aria-expanded={false} className={`block w-full rounded-lg px-1.5 text-right text-2xl transition-colors sm:text-[1.8rem] ${groups ? 'max-[340px]:text-[1.35rem] ' : ''}${speaking ? 'bg-mango/15' : 'hover:bg-[#f7ead0]'}`}>
          <span dir="rtl" className={`flex flex-wrap ${groups ? 'gap-x-4 sm:gap-x-5' : 'gap-x-2'}`}>
            {groups
              ? groupesOf(line).map(({ from, words: own }) => (
                  <span key={from} className="relative flex flex-wrap gap-x-1.5 pb-1.5 sm:gap-x-2">
                    {own.map((word, j) => mot(word, from + j))}
                    <Arc />
                  </span>
                ))
              : words.map(mot)}
          </span>
          {dessous && (
            <i dir="ltr" className="block pt-0.5 pb-1.5 text-left text-base leading-snug text-[#7a6650]">
              {tr}
            </i>
          )}
        </button>
      </li>
    )
  const word = open.word === undefined ? undefined : words[open.word]!
  const closed = open.word !== undefined && shut.includes(open.word)
  return (
    <li className={`livre-reglure -mx-1 rounded-lg px-1 pt-1.5 pb-3 transition-colors ${speaking ? 'bg-mango/12' : 'bg-[#f7ead0]/70'}`}>
      <div className="flex items-start gap-1.5">
        <button type="button" onClick={onOpen} aria-label={`Toute la phrase : ${nom(line)}`} title="Toute la phrase" className={`mt-1 grid size-11 shrink-0 place-items-center rounded-full border-2 bg-[#fffdf8] text-[#0b7a79] transition-colors ${speaking ? 'border-mango' : 'border-[#e8d6b4] hover:border-teal'}`}>
          <Volume2 size={19} aria-hidden />
        </button>
        <div className="flex flex-wrap gap-x-1 gap-y-1.5 sm:gap-x-1.5">
          {words.map((item, j) => (
            <button key={j} type="button" onClick={() => onTouch(j)} aria-label={`${nom({ ar: item.text, tr: said[j]! })}${shut.includes(j) ? ', mot fermé' : ''}`} aria-pressed={open.word === j} className={`relative min-h-12 min-w-11 px-1.5 text-2xl transition-colors sm:text-[1.8rem] ${shut.includes(j) ? `${FERME} pl-6` : 'rounded-lg border-2 bg-[#fffdf8]'} ${open.word === j ? 'border-mango' : shut.includes(j) ? '' : 'border-[#e8d6b4] hover:border-teal'}`}>
              <Morceaux words={[brinsOf(item)]} />
              {shut.includes(j) && <Lock size={14} strokeWidth={2.6} aria-hidden className="absolute bottom-1.5 left-1.5 text-[#7442b0]" />}
            </button>
          ))}
        </div>
      </div>
      <div dir="ltr" className="mt-2 px-1.5">
        {latin(true) && <i className="block leading-snug text-[#7a6650]">{tr}</i>}
        <div role="status" className="mt-1.5 flex min-h-13 flex-wrap items-center gap-x-3 gap-y-1.5 leading-snug">
          {!word ? (
            <span className="text-[#7a6650]">Touche un mot : il te dit ce qu’il cache.</span>
          ) : closed ? (
            <>
              <span className="flex items-center gap-1.5 font-semibold">
                <Lock size={16} aria-hidden className="text-[#7442b0]" /> Ce mot est fermé.
              </span>
              <button type="button" onClick={onKeys} className="min-h-11 rounded-full border-2 border-[#7442b0]/40 bg-[#fffdf8] px-4 font-display font-semibold text-[#7442b0] transition-colors hover:border-[#7442b0]">
                Prendre une clé
              </button>
            </>
          ) : (
            <Sens key={open.word} word={word} id={`${id}/dedans-${open.word}`} />
          )}
        </div>
        <div className="mt-1.5 border-t-2 border-dashed border-[#e2d0a8] pt-2.5">
          {told ? (
            <p className="pop text-lg leading-snug font-semibold">
              <Texte>{fr}</Texte>
            </p>
          ) : shut.length > 0 ? (
            <p className="leading-snug text-[#7a6650]">Un mot est encore fermé. Prends une clé, et le sens viendra tout seul.</p>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="leading-snug text-[#7a6650]">Raconte-la en français, à ta façon. Puis vérifie.</p>
              <button type="button" onClick={onTell} className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[#e8d6b4] bg-[#fffdf8] px-4 font-display font-semibold transition-colors hover:border-teal">
                <Eye size={17} aria-hidden /> Le sens de la phrase
              </button>
            </div>
          )}
        </div>
      </div>
    </li>
  )
}

/** Au crayon, sous les mots qu'on lit d'un seul souffle. */
const Arc = () => (
  <svg aria-hidden viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-2 w-full overflow-visible">
    <path d="M1 1 Q50 16 99 1" fill="none" stroke="#c98f3c" strokeWidth="2.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
  </svg>
)

/** Ce que veut dire un mot, et celui qu'on connaissait déjà, caché dedans. */
function Sens({ word: { fr, inside }, id }: { word: StoryWord; id: string }) {
  const { track } = useLivret()
  const { nom } = useLettres()
  const { id: playing } = useSoundState()
  const sound = inside && track(inside, id)
  return (
    <>
      <b className="pop text-lg font-semibold">
        <Texte>{fr}</Texte>
      </b>
      {inside && sound && (
        <span className="flex items-center gap-2 text-sm text-[#7a6650]">
          Dedans :
          <button type="button" onClick={() => void play(sound)} aria-label={`${nom(inside)}, ${inside.fr}`} className={`flex min-h-11 items-center gap-2 rounded-2xl border-2 bg-[#fffdf8] px-3 transition-colors ${playing === sound.id ? 'border-mango' : 'border-[#e8d6b4] hover:border-teal'}`}>
            <span className="text-xl text-[#2b2118]">
              <Arabic alwaysVowelled className="leading-[1.7]!">
                {inside.ar}
              </Arabic>
            </span>
            <Texte>{inside.fr}</Texte>
          </button>
        </span>
      )}
    </>
  )
}

interface ClesProps {
  box: RefObject<HTMLElement | null>
  page: MomentPage
  /** Combien de clés on a déjà reçues. */
  given: number
  id: string
  lock: number
  unlocked: number[]
  voices: AudioTrack[]
  onLock: (lock: number) => void
  onUnlock: (lock: number) => void
}

/** Les mots fermés de la feuille, et les clés pour les ouvrir. */
function Cles({ box, page: { lines, locks }, given, id, lock, unlocked, voices, onLock, onUnlock }: ClesProps) {
  const { id: playing } = useSoundState()
  const { nom } = useLettres()
  const next = locks.items.findIndex((_, k) => k !== lock && !unlocked.includes(k))
  return (
    <section ref={box} aria-labelledby={`${id}-cles`} className="card min-w-0 scroll-mt-64 p-4 sm:p-5 lg:scroll-mt-24">
      <p className="kicker">
        <Texte>{locks.kicker}</Texte>
      </p>
      <h4 id={`${id}-cles`} className="font-display text-2xl font-semibold">
        <Texte>{locks.title}</Texte>
      </h4>
      {locks.text.map((paragraph) => (
        <p key={paragraph} className="mt-2 leading-relaxed">
          <Texte>{paragraph}</Texte>
        </p>
      ))}
      <ul dir="rtl" className="mt-4 flex flex-wrap justify-center gap-2">
        {locks.items.map(({ line, word }, k) => {
          const done = unlocked.includes(k)
          return (
            <li key={k}>
              <button
                type="button"
                onClick={() => {
                  onLock(k)
                  void play(voices[line]!)
                }}
                aria-label={`${nom({ ar: lines[line]!.words[word]!.text, tr: lecturesOf(lines[line]!)[word]! })}, mot ${done ? 'ouvert' : 'fermé'}`}
                aria-pressed={locks.items.length > 1 ? k === lock : undefined}
                className={`flex min-h-14 items-center gap-2 rounded-2xl border-[3px] bg-[#fffdf8] px-3.5 text-[#2b2118] transition ${locks.items.length > 1 ? 'text-2xl' : 'px-6 text-4xl'} ${done ? '' : 'border-dashed'} ${playing === voices[line]!.id ? 'border-mango' : done ? 'border-garden' : 'border-[#7442b0]'} ${k === lock ? '' : 'opacity-55 hover:opacity-100'}`}
              >
                <Morceaux words={[brinsOf(lines[line]!.words[word]!)]} />
                {done ? <LockOpen size={20} aria-hidden className="shrink-0 text-[#3f7d2c]" /> : <Lock size={20} aria-hidden className="shrink-0 text-[#7442b0]" />}
              </button>
            </li>
          )
        })}
      </ul>
      <Serrure key={lock} item={locks.items[lock]!} given={given} id={`${id}/serrure-${lock}`} open={unlocked.includes(lock)} onOpen={() => onUnlock(lock)} onNext={next < 0 ? undefined : () => onLock(next)} />
    </section>
  )
}

/** Un mot fermé : chaque clé dit où regarder. Après la première, on peut dire ce qu'on a trouvé. */
function Serrure({ item: { clues, ask, choices, answer, explain }, given, id, open, onOpen, onNext }: { item: LockedWord; given: number; id: string; open: boolean; onOpen: () => void; onNext?: () => void }) {
  const { track } = useLivret()
  const [held, setHeld] = useState<Key>()
  /** Il était ouvert avant qu'on revienne sur la page : on ne repose pas la question. */
  const [before] = useState(open)
  const round = useMemo(() => ({ ask, choices, answer, explain, hint: given > 1 ? 'Relis la phrase, ou essaie une autre clé.' : 'Relis la phrase, puis regarde encore le dessin.' }), [ask, choices, answer, explain, given])
  const turn = (cle: Key) => {
    setHeld(cle)
    void play(clues[cle]!.hear.map((say, i) => track(say, `${id}/${cle}/${i}`)), { series: `${id}/${cle}` })
  }
  return (
    <>
      <ul className="mt-4 grid grid-cols-4 gap-2">
        {KEYS.map((cle, i) => (
          <li key={cle}>
            {i < given ? (
              <button type="button" onClick={() => turn(cle)} aria-pressed={held === cle} className={`flex size-full flex-col items-center rounded-2xl border-[3px] bg-(--vignette) px-1 pt-2 pb-1.5 text-[#3a2b1d] transition ${held === cle ? '-translate-y-1 border-mango' : 'border-transparent hover:-translate-y-0.5 hover:border-teal'}`}>
                <CleEnCarton cle={cle} className="h-20 w-auto" />
                <span className="mt-1 text-sm leading-tight font-semibold">{NOMS[cle]}</span>
              </button>
            ) : (
              <span aria-hidden className="grid size-full min-h-28 place-items-center rounded-2xl border-2 border-dashed border-line font-display text-2xl font-semibold text-muted opacity-60">
                ?
              </span>
            )}
          </li>
        ))}
      </ul>
      <p role="status" className="mt-3 min-h-14 leading-relaxed">
        {held ? <Texte>{clues[held]!.text}</Texte> : <span className="text-muted">{before ? 'Il est ouvert. Tu peux quand même reprendre une clé.' : given > 1 ? 'Prends une clé : elle te dit où regarder.' : 'Prends la clé : elle te dit où regarder.'}</span>}
      </p>
      {before ? (
        <p className="mt-2 font-semibold">
          <b className="font-display text-lg text-garden">Ouvert. </b>
          <Texte>{explain}</Texte>
        </p>
      ) : (
        held && (
          <div className="mt-3 border-t-2 border-line pt-1">
            <Question round={round} intro="" id={id} last={false} onSolved={onOpen} onNext={onNext} />
          </div>
        )
      )}
    </>
  )
}
