/** Le clavier arabe du téléphone, dessiné : il écrit, il dit le nom de la lettre, et il montre celles qu'elle cache. Puis la page qui apprend à s'en servir. */
import { ArrowRight, CornerDownLeft, Delete, Lightbulb, RotateCcw, Smartphone, Volume2 } from 'lucide-react'
import { useState } from 'react'
import { moveOn, play, sfx } from '../../audio/soundEngine'
import { useAudio, useSoundState } from '../../audio/useAudio'
import type { AudioTrack } from '../../data/audioManifest'
import type { Glyph } from '../../data/adventures'
import { nameTrack, syllableOf, type DoorKeyboard } from '../../data/portes'
import { CACHES, enVue, POINT, RANGEES, toucheDe } from '../../lib/clavier'
import { motsDe } from '../../lib/dictee'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { Carnet } from '../livre/Carnet'
import { useLivret } from '../livre/contexte'
import { Texte } from '../livre/Texte'
import { ghostButton, primaryButton } from '../ui'
import { Image } from './images'

/** Ce qui se fait entendre après le nom de la touche. */
export interface Suite {
  then?: AudioTrack[]
  finale?: 'success'
}

const EFFACER = '⌫'
const LARGE = { '،': 'col-span-2', ' ': 'col-span-5', [POINT]: 'col-span-2', '↵': 'col-span-2' }
/** Plus larges que leur touche, sur un téléphone. */
const ETALEES = /[سشصض]/
const NOMS: Record<string, string> = { '،': 'virgule', ' ': 'espace', [POINT]: 'point' }

/**
 * Trois rangées de lettres et la barre d'espace. Toute la case se touche, jusqu'à ses bords : sur un téléphone, elle est étroite.
 * Sur un vrai clavier, on garde le doigt sur une lettre pour voir celles qu'elle cache ; ici, on la touche, et elles viennent au-dessus.
 * La taille de l'arabe ne suit pas le réglage du lecteur : les points du ي doivent tenir dans leur touche, sinon on lit un ى.
 */
export function Clavier({ signs, alif, onType, onErase, onEnter, enter, glow, id }: { signs: DoorKeyboard['signs']; /** Le nom de l'alif, qu'aucune porte n'a présenté. */ alif: Glyph; /** `replace` : un signe caché prend la place de la touche qu'on vient de toucher. */ onType: (char: string, replace: boolean) => Suite | void; onErase: () => void; onEnter?: () => void; enter?: string; /** La touche à montrer du doigt. */ glow?: string; id: string }) {
  const { track } = useLivret()
  const [open, setOpen] = useState<string>()
  const { id: playing } = useSoundState()

  const nameOfKey = (char: string): AudioTrack | undefined => {
    const sign = signs.find((item) => item.sign === char)
    if (sign) return track(sign.say, `${id}/${char}`)
    if (char === 'ا' || char === 'ٱ') return track(alif, `${id}/${char}`)
    if (char === 'آ') return syllableOf('ء', 'aa')
    return /\p{L}/u.test(char) ? { ...nameTrack(char), id: `livre:${id}/${char}` } : undefined
  }
  const press = (char: string, replace = false) => {
    const { then = [], finale } = onType(char, replace) || {}
    if (!replace) setOpen(CACHES[char] ? char : undefined)
    const name = nameOfKey(char)
    if (name) void play([name, ...then], { quiet: true, finale })
    else sfx('tap')
  }
  /** Garde le curseur dans la ligne où l'on écrit. */
  const hold = { onPointerDown: (event: { preventDefault: () => void }) => event.preventDefault() }

  const key = (char: string) => {
    const lit = glow === char
    return (
      <button key={char} type="button" {...hold} onClick={() => press(char)} aria-label={NOMS[char] ?? nameOfKey(char)?.tr} className={`group h-12 p-px sm:p-0.5 ${LARGE[char as keyof typeof LARGE] ?? ''}`}>
        <span className={`relative grid size-full place-items-center rounded-lg text-2xl leading-none transition-colors ${lit ? 'bg-mango text-white' : playing === `livre:${id}/${char}` ? 'bg-mango/25' : 'bg-card group-hover:bg-teal/15'}`}>
          {char === ' ' ? <span aria-hidden className="h-1.5 w-1/2 rounded-full bg-line" /> : char === POINT ? <b aria-hidden>.</b> : <Arabic alwaysVowelled className={ETALEES.test(char) ? '@max-md:scale-80' : ''}>{char}</Arabic>}
          {/* Un trait, et pas un point : autour d'une lettre arabe, un point veut dire quelque chose. */}
          {CACHES[char] && <span aria-hidden className={`absolute inset-x-1.5 bottom-0.5 h-[3px] rounded-full @md:inset-x-2.5 ${lit ? 'bg-white' : 'bg-mango'}`} />}
        </span>
      </button>
    )
  }

  return (
    <div role="group" aria-label="Clavier arabe" dir="ltr" className="@container rounded-2xl bg-sand p-0.5 select-none sm:p-1.5 [&_.ar]:relative [&_.ar]:bottom-[0.085em] [&_.ar]:text-[min(8.2cqw,1.75rem)] [&_.ar]:leading-none">
      <div className="flex min-h-13 items-center justify-center gap-1 p-1">
        {open ? (
          CACHES[open]!.map((char) => (
            <button key={char} type="button" {...hold} onClick={() => press(char, true)} aria-label={nameOfKey(char)?.tr} className={`grid h-12 min-w-0 flex-1 place-items-center rounded-xl border-2 text-2xl leading-none transition-colors sm:max-w-16 ${glow === open || playing === `livre:${id}/${char}` ? 'border-mango' : 'border-teal/60 hover:border-teal'} bg-card`}>
              <Arabic alwaysVowelled className={/\p{M}/u.test(char) ? '-bottom-[0.1em]! text-[2.1rem]!' : ''}>
                {enVue(char)}
              </Arabic>
            </button>
          ))
        ) : (
          <p className="text-center text-sm leading-snug text-muted">
            Un trait orange : cette touche en cache d’autres.
          </p>
        )}
      </div>
      <div className="grid grid-cols-11">
        {RANGEES.flat().map(key)}
        <button
          type="button"
          {...hold}
          onClick={() => {
            onErase()
            setOpen(undefined)
            sfx('tap')
          }}
          aria-label="Effacer"
          className="group h-12 p-px sm:p-0.5"
        >
          <span className={`grid size-full place-items-center rounded-lg ${glow === EFFACER ? 'bg-mango text-white' : 'bg-line/60 group-hover:bg-teal/15'}`}>
            <Delete size={18} aria-hidden />
          </span>
        </button>
        {['،', ' ', POINT].map(key)}
        <button type="button" {...hold} onClick={() => (onEnter ? onEnter() : sfx('tap'))} aria-label={enter ?? 'Entrée'} className={`group h-12 p-px sm:p-0.5 ${LARGE['↵']}`}>
          <span className="grid size-full place-items-center rounded-lg bg-teal-deep text-white group-hover:bg-teal">
            <CornerDownLeft size={19} aria-hidden />
          </span>
        </button>
      </div>
    </div>
  )
}

/** La page du clavier : un téléphone dessiné, un message reçu, et des lettres à trouver l'une après l'autre. */
export function LeClavier({ keyboard, alif }: { keyboard: DoorKeyboard; alif: Glyph }) {
  const { kicker, title, text, notes, phones } = keyboard
  return (
    <div className="grid lg:grid-cols-2">
      <div className="min-w-0 p-5 sm:p-8 lg:pr-12">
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
        <Telephone keyboard={keyboard} alif={alif} />
      </div>
      <div className="min-w-0 space-y-10 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        {notes.map((note, i) => (
          <Carnet key={note.title} note={note} id={`clavier/carnet-${i}`} className="" />
        ))}
        <section aria-labelledby="ton-telephone">
          <h3 id="ton-telephone" className="text-2xl font-semibold">
            <Texte>{phones.title}</Texte>
          </h3>
          {phones.text.map((paragraph) => (
            <p key={paragraph} className="mt-2 leading-relaxed">
              <Texte>{paragraph}</Texte>
            </p>
          ))}
          <ul className="mt-4 space-y-4">
            {phones.items.map(({ name, steps }) => (
              <li key={name} className="rounded-2xl bg-sky/60 p-4">
                <p className="flex items-center gap-2 font-display text-lg font-semibold">
                  <Smartphone size={20} aria-hidden className="shrink-0 text-teal-deep night:text-teal" />
                  <Texte>{name}</Texte>
                </p>
                <ol className="mt-2 list-decimal space-y-1.5 pl-6 leading-relaxed marker:font-semibold marker:text-muted">
                  {steps.map((step) => (
                    <li key={step}>
                      <Texte>{step}</Texte>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

/** Un signe à trouver tient seul dans la ligne ; un mot s'y écrit lettre après lettre. */
const isWord = (type: string) => type.length > 1

function Telephone({ keyboard: { received, missions, after, signs }, alif }: { keyboard: DoorKeyboard; alif: Glyph }) {
  const { track } = useLivret()
  const { translit } = useProgress()
  const { id: playing } = useSoundState()
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [misses, setMisses] = useState(0)
  const [found, setFound] = useState(false)
  const mission = missions[index]
  const hello = track(received.phrase, 'clavier/recu')
  /** Le dernier mot tapé part pour de bon, et la réponse arrive. */
  const sent = missions.at(-1)?.say
  const reply = index >= missions.length - 1 && (found || !mission)

  const go = (to: number) => {
    moveOn()
    setIndex(to)
    setTyped('')
    setMisses(0)
    setFound(false)
  }
  const type = (char: string, replace: boolean): Suite | void => {
    if (!mission || found) return
    const { type: target, say } = mission
    const next = isWord(target) ? (replace ? typed.slice(0, -1) : typed) + char : char
    setTyped(next)
    const written = motsDe(next).join(' ')
    if (isWord(target) ? written === target : char === target) {
      setFound(true)
      return { then: say ? [track(say, 'clavier/mot')] : [], finale: 'success' }
    }
    // Sur la bonne route : le début du mot, ou une touche qui cache ce qu'on cherche.
    if (isWord(target) ? !target.startsWith(written) : !CACHES[char]?.includes(target)) setMisses(misses + 1)
  }
  const half = mission && !found && !isWord(mission.type) && CACHES[typed]?.includes(mission.type)
  const written = motsDe(typed).join(' ')
  /** La touche à montrer : celle qui efface, si le début du mot n'est pas bon. */
  const wanted = mission && (!isWord(mission.type) ? mission.type : mission.type.startsWith(written) ? mission.type[written.length] : EFFACER)
  const glow = found || misses < 2 || !wanted ? undefined : half ? typed : toucheDe(wanted)

  return (
    <section aria-labelledby="missions" className="mt-7">
      <div className="flex items-end justify-between gap-3">
        <h3 id="missions" className="text-2xl font-semibold">
          À toi de taper
        </h3>
        <ol className="mb-1.5 flex shrink-0 gap-1" aria-label={mission ? `${index + 1} sur ${missions.length}` : 'Terminé'}>
          {missions.map(({ ask }, i) => (
            <li key={ask} className={`size-2.5 rounded-full ${i < index ? 'bg-garden' : i === index ? 'bg-mango' : 'bg-line'}`} />
          ))}
        </ol>
      </div>
      <div className="mt-2 min-h-30">
        {mission ? (
          <>
            <div className="flex items-center gap-3">
              {mission.say && <Son sound={track(mission.say, 'clavier/mot')} />}
              <p className="font-display text-lg leading-snug font-semibold">
                <Texte>{mission.ask}</Texte>
              </p>
            </div>
            <div role="status" className="mt-2 leading-relaxed">
              {found ? (
                <p>
                  <b className="font-display text-lg text-garden">Oui ! </b>
                  <Texte>{mission.done}</Texte>
                </p>
              ) : half ? (
                <p>
                  <b className="font-display text-lg text-teal-deep night:text-teal">C’est la bonne touche. </b>
                  <Texte>Choisis maintenant dans la bande qui vient de s’ouvrir.</Texte>
                </p>
              ) : misses ? (
                <p>
                  <b className="font-display text-lg text-rose">Pas celle-là. </b>
                  <Texte>{mission.hint}</Texte>
                </p>
              ) : null}
            </div>
            {found ? (
              <p className="mt-3 text-right">
                <button type="button" onClick={() => go(index + 1)} className={primaryButton}>
                  {index === missions.length - 1 ? 'Terminer' : 'Suivant'} <ArrowRight size={18} aria-hidden />
                </button>
              </p>
            ) : (
              misses < 2 && (
                <button type="button" onClick={() => setMisses(2)} className="mt-1 inline-flex min-h-11 items-center gap-1.5 rounded-full pr-3 font-display text-sm font-semibold text-muted hover:text-ink">
                  <Lightbulb size={17} aria-hidden /> Montre-moi la touche
                </button>
              )
            )}
          </>
        ) : (
          <div role="status">
            <p className="pop font-display text-xl font-semibold">
              <Texte>{after}</Texte>
            </p>
            <button type="button" onClick={() => go(0)} className={`${ghostButton} mt-3`}>
              <RotateCcw size={18} aria-hidden /> Recommencer
            </button>
          </div>
        )}
      </div>
      <div className="mt-3 rounded-[1.75rem] border-4 border-[#3a2b1d] bg-page p-1 shadow-(--shadow) max-sm:-mx-4 sm:p-2.5 night:border-[#6b7086]">
        <p className="flex items-center gap-2.5 rounded-t-2xl bg-teal-deep px-3 py-1.5 font-display font-semibold text-white">
          <Image name="bilal" detail={[14, 8, 72, 72]} className="size-9 rounded-full bg-[#f5e8d3]" />
          {received.from}
        </p>
        <div className="flex min-h-36 flex-col justify-end gap-2 bg-card px-3 py-3">
          <button type="button" onClick={() => void play(hello)} className={`self-start rounded-2xl rounded-bl-sm border-2 bg-sky/60 px-4 pb-1.5 text-center transition-colors ${playing === hello.id ? 'border-mango' : 'border-transparent hover:border-teal'}`}>
            <span className="block text-2xl">
              <Arabic alwaysVowelled>{received.phrase.ar}</Arabic>
            </span>
            {translit && <span className="block text-sm text-muted italic">{received.phrase.tr}</span>}
          </button>
          {reply && sent && (
            <>
              <button type="button" onClick={() => void play(track(sent, 'clavier/envoye'))} className={`pop self-end rounded-2xl rounded-br-sm border-2 bg-garden/20 px-4 pb-1.5 text-center transition-colors ${playing === 'livre:clavier/envoye' ? 'border-mango' : 'border-transparent hover:border-teal'}`}>
                <span className="block text-2xl">
                  <Arabic alwaysVowelled>{sent.ar}</Arabic>
                </span>
                {translit && <span className="block text-sm text-muted italic">{sent.tr}</span>}
              </button>
              <p className="flex gap-1.5 self-start rounded-2xl rounded-bl-sm bg-sky/60 px-4 py-3" role="img" aria-label="Bilâl écrit">
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="size-2 animate-bounce rounded-full bg-muted motion-reduce:animate-none" style={{ animationDelay: `${dot * 0.18}s` }} />
                ))}
              </p>
            </>
          )}
        </div>
        <p dir="rtl" className="mb-1.5 flex min-h-13 items-center rounded-b-xl border-t-2 border-line bg-card px-4 text-3xl leading-none" aria-label="Ton message">
          {typed && !(found && mission && isWord(mission.type)) && <Arabic alwaysVowelled>{isWord(mission?.type ?? '') ? typed : enVue(typed)}</Arabic>}
          <span aria-hidden className="mr-0.5 inline-block h-7 w-0.5 animate-pulse bg-teal motion-reduce:animate-none" />
        </p>
        <Clavier signs={signs} alif={alif} glow={glow} id="clavier/touche" onType={type} onErase={() => !found && setTyped(typed.slice(0, -1))} />
      </div>
    </section>
  )
}

/** Le gros bouton rond d'un mot à écrire. */
export function Son({ sound, label }: { sound: AudioTrack; label?: string }) {
  const { status, toggle } = useAudio(sound)
  const active = status === 'playing' || status === 'loading'
  return (
    <button type="button" onClick={toggle} aria-label={label ?? `Le mot à écrire : ${sound.tr}`} className={`grid size-14 shrink-0 place-items-center rounded-full text-white ${active ? 'bg-mango ring-4 ring-mango/25' : 'bg-teal-deep hover:bg-teal'}`}>
      <Volume2 size={25} aria-hidden />
    </button>
  )
}
