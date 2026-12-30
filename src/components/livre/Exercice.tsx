import { ArrowRight, Check, Ear, Hand, RotateCcw, Volume2, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { moveOn, play, prepare } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { Oral, Practice, Round } from '../../data/livres'
import { Arabic } from '../Arabic'
import { ghostButton, primaryButton } from '../ui'
import { useLivret } from './contexte'
import { ENSEIGNE } from './ecritures'
import { Signe } from './Signe'
import { Texte } from './Texte'

/** L'exercice d'une page : sans note ni étoile, on cherche jusqu'à trouver. */
export function Exercice({ practice, id }: { practice: Practice<string>; id: string }) {
  const { track } = useLivret()
  const [index, setIndex] = useState(0)
  const [turn, setTurn] = useState(0)
  const total = practice.kind === 'oral' ? practice.cards.length : practice.rounds.length
  const go = (to: number) => {
    // Un mot à écrire se dit tout seul quand sa question arrive ; jamais à l'ouverture de la page, où l'on n'a encore rien touché.
    const word = practice.kind === 'oral' ? undefined : practice.rounds[to]?.heard?.[0]
    if (word) void play(track(word, heardId(`${id}/${to}`, 0)), { quiet: true })
    else moveOn()
    setIndex(to)
  }
  const next = () => go(index + 1)
  return (
    <section aria-labelledby={`${id}-titre`} className="card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="kicker">À toi</p>
          <h3 id={`${id}-titre`} className="text-2xl font-semibold">
            {practice.title}
          </h3>
        </div>
        <ol className="mt-2 flex shrink-0 gap-1" aria-label={index < total ? `${index + 1} sur ${total}` : 'Terminé'}>
          {Array.from({ length: total }, (_, i) => (
            <li key={i} className={`size-2.5 rounded-full ${i < index ? 'bg-garden' : i === index ? 'bg-mango' : 'bg-line'}`} />
          ))}
        </ol>
      </div>
      {index >= total ? (
        <div role="status" className="mt-5 text-center">
          <p className="pop font-display text-xl font-semibold">{practice.kind === 'oral' ? `Tu viens de répondre ${total} fois en arabe, à voix haute.` : 'C’est gagné !'}</p>
          <button
            type="button"
            onClick={() => {
              go(0)
              setTurn(turn + 1)
            }}
            className={`${ghostButton} mt-4`}
          >
            <RotateCcw size={18} aria-hidden /> Recommencer
          </button>
        </div>
      ) : practice.kind === 'oral' ? (
        <Carte key={`${turn}-${index}`} card={practice.cards[index]!} intro={index ? '' : practice.intro} id={`${id}/${index}`} onNext={next} last={index === total - 1} />
      ) : (
        <Question key={`${turn}-${index}`} round={practice.rounds[index]!} intro={index ? '' : practice.intro} id={`${id}/${index}`} onNext={next} last={index === total - 1} />
      )}
    </section>
  )
}

interface Turn {
  intro: string
  id: string
  onNext: () => void
  last: boolean
}
/** Hors d'un exercice, une question peut être seule : rien ne la suit. */
type Seule = Omit<Turn, 'onNext'> & { onNext?: () => void; /** Quand la bonne case est touchée. */ onSolved?: () => void }

/** Le mot à écrire, en route (0) ou à l'arrêt (1). */
const heardId = (id: string, i: number) => `${id}/mot-${i}`

/** « des dattes » : ce sont ; « il est entré » : un verbe se cite. */
const named = (fr: string) => (fr.startsWith('des ') ? `ce sont ${fr}` : /^(il|elle) /.test(fr) ? `c’est « ${fr} »` : `c’est ${fr}`)

/** Une question : choisir une case, c'est l'entendre aussitôt. */
/** Un signe d'arrêt, montré seul dans une case. */
const ARRET = /^\u0640[\u06D6-\u06DB]$/

export function Question({ round, intro, id, onNext, last, onSolved }: Seule & { round: Round<string> }) {
  const { track, textOf, word, Image } = useLivret()
  const [tried, setTried] = useState<number[]>([])
  const solved = tried.includes(round.answer)
  const sounds = useMemo(() => round.choices.map((choice, i) => track(choice.say, `${id}/${i}`)), [round, id])
  useEffect(() => prepare(sounds), [sounds])
  const pictures = round.choices.some((choice) => choice.image)
  const missed = tried.at(-1)
  const wrong = missed !== undefined && !solved ? round.choices[missed]?.image : undefined

  const pick = (i: number) => {
    const right = i === round.answer
    void play([sounds[i]!, ...(right && round.then ? [track(round.then, `${id}/suite`)] : [])], { quiet: true, finale: right && !solved ? 'success' : undefined })
    if (!solved && !tried.includes(i)) setTried([...tried, i])
    if (right && !solved) onSolved?.()
  }

  return (
    <div className="mt-3">
      {intro && (
        <p className="leading-relaxed text-muted">
          <Texte>{intro}</Texte>
        </p>
      )}
      <p className="mt-2 font-display text-lg font-semibold">
        <Texte>{round.ask}</Texte>
      </p>
      {round.image && round.heard ? (
        <Entendu heard={round.heard} image={round.image} id={id} />
      ) : round.image && (
        <div className="mt-3 flex justify-center">
          <Image key={String(solved)} name={round.image} detail={solved ? undefined : round.detail} className={`size-32 rounded-3xl bg-(--vignette) ${solved && round.detail ? 'pop' : ''}`} />
        </div>
      )}
      {round.say && (
        <p className="mt-2 text-center text-3xl" style={round.sign === 'phrase' ? ENSEIGNE : undefined}>
          <Arabic alwaysVowelled>{textOf(round.say)}</Arabic>
        </p>
      )}
      {round.alone && (
        <p className="mt-3 flex justify-center">
          <Signe>{round.alone}</Signe>
        </p>
      )}
      {round.gap && <Trou gap={round.gap} whole={solved && round.then ? textOf(round.then) : undefined} />}
      <div className={`mt-4 grid gap-3 ${pictures || (round.gap && round.choices.length === 3) ? 'grid-cols-3' : round.choices.length === 2 ? 'grid-cols-2' : ''}`}>
        {round.choices.map((choice, i) => {
          const right = i === round.answer
          const state = tried.includes(i) ? (right ? 'border-garden bg-garden/12' : 'wiggle border-rose bg-rose/10') : solved ? 'border-line opacity-55' : 'border-line hover:-translate-y-0.5 hover:border-teal'
          return (
            <button key={i} type="button" onClick={() => pick(i)} aria-label={choice.image && !solved ? word(choice.image).fr : undefined} className={`relative flex min-h-16 flex-col items-center justify-center rounded-3xl border-4 bg-card px-2 py-1.5 transition ${state}`}>
              {choice.image && <Image name={choice.image} className="my-1 size-16 rounded-2xl bg-(--vignette) sm:size-20" />}
              {choice.label && (
                <span className="text-lg leading-snug font-semibold">
                  <Texte>{choice.label}</Texte>
                </span>
              )}
              {/* Une réponse en français ne montre son arabe que si c'est la bonne : les autres cases ne disent pas la même chose. */}
              {(choice.label ? solved && right : !choice.image || solved) && (
                <span className={choice.image || choice.label ? 'text-base' : choice.show ? 'text-4xl' : 'text-2xl'} style={round.sign === 'cases' ? ENSEIGNE : undefined}>
                  {choice.show && ARRET.test(choice.show) ? <Signe taille="petit">{choice.show}</Signe> : <Arabic alwaysVowelled>{choice.image ? word(choice.image).ar : (choice.show ?? sounds[i]!.text)}</Arabic>}
                </span>
              )}
              {tried.includes(i) && (right ? <Check className="absolute top-1.5 right-1.5 text-garden" aria-label="bonne réponse" size={20} strokeWidth={3.5} /> : <X className="absolute top-1.5 right-1.5 text-rose" aria-label="ce n’est pas ça" size={20} strokeWidth={3.5} />)}
            </button>
          )
        })}
      </div>
      <div role="status" className="mt-4 flex min-h-12 flex-wrap items-center justify-between gap-3">
        {solved ? (
          <p className="font-semibold">
            <b className="font-display text-lg text-garden">Oui ! </b>
            <Texte>{round.explain}</Texte>
          </p>
        ) : missed !== undefined ? (
          <p className="font-semibold">
            <b className="font-display text-lg text-rose">Presque. </b>
            <Texte>{wrong ? `Ça, ${named(word(wrong).fr)}. ${!round.say && round.hint ? round.hint : `Relis ${round.say && !/\s/.test(textOf(round.say)) ? 'le mot' : 'la phrase'}.`}` : (round.hint ?? (round.choices[missed]!.label ? 'Relis la phrase, et cherche encore.' : 'Écoute la case que tu as choisie, et cherche encore.'))}</Texte>
          </p>
        ) : null}
        {solved && onNext && (
          <button type="button" onClick={onNext} className={`${primaryButton} ml-auto`}>
            {last ? 'Terminer' : 'Suivant'} <ArrowRight size={18} aria-hidden />
          </button>
        )}
      </div>
    </div>
  )
}

/** Ce qu'on entend : l'image dit son mot en route, le panneau le dit à l'arrêt. */
function Entendu({ heard, image, id }: { heard: NonNullable<Round['heard']>; image: string; id: string }) {
  const { track, Image } = useLivret()
  const { id: playing } = useSoundState()
  const sounds = useMemo(() => heard.map((say, i) => track(say, heardId(id, i))), [heard, id])
  const frame = (i: number) => `relative grid size-32 place-items-center overflow-hidden rounded-3xl border-4 bg-(--vignette) transition-colors ${playing === sounds[i]!.id ? 'border-mango' : 'border-transparent hover:border-teal'}`
  const badge = (
    <span aria-hidden className="absolute right-1.5 bottom-1.5 grid size-7 place-items-center rounded-full bg-[#fffdf8] text-[#0b7a79]">
      <Volume2 size={16} />
    </span>
  )
  return (
    <div className="mt-3 flex justify-center gap-4 text-center text-sm font-semibold text-muted">
      <div>
        <button type="button" onClick={() => void play(sounds[0]!, { quiet: true })} aria-label={`Le mot${sounds[1] ? ' en route' : ''} : ${sounds[0]!.tr}`} className={frame(0)}>
          <Image name={image} className="size-full" />
          {badge}
        </button>
        {sounds[1] && <p className="mt-1">en route</p>}
      </div>
      {sounds[1] && (
        <div>
          <button type="button" onClick={() => void play(sounds[1]!, { quiet: true })} aria-label={`Le mot à l’arrêt : ${sounds[1].tr}`} className={frame(1)}>
            <svg viewBox="0 0 100 100" aria-hidden className="size-24">
              <path d="M33 8h34l25 25v34L67 92H33L8 67V33z" fill="#fff" stroke="#c4a878" strokeWidth="2" />
              <path d="M35.5 14h29L86 35.5v29L64.5 86h-29L14 64.5v-29z" fill="#d13b45" />
            </svg>
            <Hand size={44} aria-hidden className="absolute text-white" strokeWidth={1.8} />
            {badge}
          </button>
          <p className="mt-1">à l’arrêt</p>
        </div>
      )}
    </div>
  )
}

/** Le mot écrit, sauf ce qu'on cherche ; trouvé, il est entier, avec ses voyelles. */
const Trou = ({ gap: [before, after], whole }: { gap: NonNullable<Round['gap']>; whole?: string }) => (
  <p dir="rtl" className="livre-lignes mt-4 flex min-h-20 items-center justify-center gap-1.5 rounded-2xl text-4xl">
    {whole ? (
      <span className="pop">
        <Arabic alwaysVowelled>{whole}</Arabic>
      </span>
    ) : (
      <>
        {before && <Arabic alwaysVowelled>{before}</Arabic>}
        <span role="img" aria-label="ici, il manque quelque chose" className="size-10 rounded-xl border-2 border-dashed border-mango bg-mango/10" />
        {after && <Arabic alwaysVowelled>{after}</Arabic>}
      </>
    )}
  </p>
)

/** Une question à l'oreille ; on répond à voix haute, puis on compare. */
function Carte({ card, intro, id, onNext, last }: Turn & { card: Oral<string> }) {
  const { track, textOf, Image } = useLivret()
  const [step, setStep] = useState<'attente' | 'question' | 'réponse'>('attente')
  const ask = () => {
    void play(track(card.question, `${id}/question`))
    if (step === 'attente') setStep('question')
  }
  return (
    <div className="mt-3">
      {intro && (
        <p className="leading-relaxed text-muted">
          <Texte>{intro}</Texte>
        </p>
      )}
      <div className="mt-3 flex justify-center">
        <Image name={card.image} className="size-36 rounded-3xl bg-(--vignette)" />
      </div>
      <div role="status" className="mt-2 min-h-24 text-center">
        {step === 'attente' ? (
          <p className="pt-6 text-muted">La question arrive par l’oreille.</p>
        ) : (
          <>
            <p className="text-2xl">
              <Arabic alwaysVowelled>{textOf(card.question)}</Arabic>
            </p>
            {step === 'réponse' && (
              <>
                <p className="pop text-2xl text-teal-deep night:text-teal">
                  <Arabic alwaysVowelled>{textOf(card.reply)}</Arabic>
                </p>
                <p className="font-semibold">
                  <Texte>{card.fr}</Texte>
                </p>
              </>
            )}
          </>
        )}
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={ask} className={step === 'attente' ? primaryButton : ghostButton}>
          <Ear size={19} aria-hidden /> {step === 'attente' ? 'Écouter la question' : 'Réécouter'}
        </button>
        {step === 'question' && (
          <button
            type="button"
            onClick={() => {
              void play(track(card.reply, `${id}/réponse`))
              setStep('réponse')
            }}
            className={primaryButton}
          >
            <Check size={19} aria-hidden /> J’ai répondu, vérifier
          </button>
        )}
        {step === 'réponse' && (
          <button type="button" onClick={onNext} className={primaryButton}>
            {last ? 'Terminer' : 'Carte suivante'} <ArrowRight size={18} aria-hidden />
          </button>
        )}
      </div>
    </div>
  )
}
