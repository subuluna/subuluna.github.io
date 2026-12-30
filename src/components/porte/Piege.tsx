/** La page d'un piège : ce qu'on entend, ce qu'on écrit ; puis des mots à lire, un exercice, et la feuille de la dictée, où les pièges s'allument un à un. */
import { Volume2 } from 'lucide-react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import { TRAPS, type DictationWord, type DoorDictation, type DoorStory, type Trap, type TrapPage, type TrapRow } from '../../data/portes'
import { autourDe, lettersOf } from '../../lib/encre'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { Bouche, Carnet } from '../livre/Carnet'
import { useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Texte } from '../livre/Texte'
import { Mots } from './CarteMot'
import { Repere } from './Lettre'

/** Toujours sur du papier clair ou sous un chiffre blanc, et jamais la couleur seule : chaque piège a son numéro. */
const ENCRES: Record<Trap, string> = { ta: '#0b7a79', ya: '#b4470c', hamza: '#7442b0', tanwin: '#b3265a' }
export const numeroDe = (trap: Trap) => TRAPS.indexOf(trap) + 1

/** Le rond d'un piège : son numéro quand on le connaît, un point d'interrogation avant. */
export const Pastille = ({ trap, known = true, className = 'size-6 text-sm' }: { trap: Trap; known?: boolean; className?: string }) => (
  <span aria-hidden className={`grid shrink-0 place-items-center rounded-full font-display leading-none font-semibold ${known ? 'text-white' : 'border-2 border-dashed border-[#c4a878] text-[#7a6650]'} ${className}`} style={known ? { background: ENCRES[trap] } : undefined}>
    {known ? numeroDe(trap) : '?'}
  </span>
)

export function Piege({ page, n, photos, dictation }: { page: TrapPage; /** Sa place parmi les pages qui apprennent quelque chose. */ n: number; photos: DoorStory['photos']; dictation: DoorDictation }) {
  const { track } = useLivret()
  const { trap, kicker, title, text, memo, mouth, model, test, pairs, words, notes, practice, reward } = page
  const id = `lettre-${n}`
  return (
    <div className="grid lg:grid-cols-2">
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
        <Repere memo={memo} sound={track(model, `${id}/repere`)} label={`Écouter : ${model.tr}`} />
        <div className="mt-5">
          <Bouche>{mouth}</Bouche>
        </div>
        <section aria-labelledby={`${id}-test`} className="mt-8">
          <h3 id={`${id}-test`} className="text-2xl font-semibold">
            <Texte>{test.title}</Texte>
          </h3>
          {test.text.map((paragraph) => (
            <p key={paragraph} className="mt-2 leading-relaxed">
              <Texte>{paragraph}</Texte>
            </p>
          ))}
          <div aria-hidden className="mt-4 grid grid-cols-2 gap-3 px-3 font-display font-semibold text-muted">
            <span>Tu entends</span>
            <span className="text-center">Tu écris</span>
          </div>
          <ul className="mt-1 space-y-3">
            {test.rows.map((row, i) => (
              <li key={row.word.ar}>
                <Rang row={row} trap={trap} id={`${id}/test-${i}`} />
              </li>
            ))}
          </ul>
        </section>
        {test.note && <Carnet note={test.note} id={`${id}/regle`} className="mt-10" />}
      </article>
      <div className="min-w-0 space-y-10 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <section aria-labelledby={`${id}-mots`}>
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
          <Mots words={words} id={id} wide />
        </section>
        {notes.map((note, i) => (
          <Carnet key={note.title} note={note} id={`${id}/carnet-${i}`} className="" />
        ))}
        <Exercice practice={practice} id={`${id}/exercice`} />
      </div>
      <Feuille photos={photos} dictation={dictation} known={n} reward={reward} id={id} />
    </div>
  )
}

/** À gauche, le mot tel qu'on l'entend, à toucher ; à droite, tel qu'on l'écrit. */
function Rang({ row: { hear, word, sign, ink, text }, trap, id }: { row: TrapRow; trap: Trap; id: string }) {
  const { track } = useLivret()
  const { translit } = useProgress()
  const { id: playing } = useSoundState()
  const color = { color: ENCRES[trap] }
  const [before, letter, after] = ink ? autourDe(word.ar, ink) : [word.ar, '', '']
  return (
    <div className="grid grid-cols-2 items-center gap-3 rounded-2xl border-2 border-[#e8d6b4] bg-[#fffdf8] p-2.5 text-[#2b2118]">
      <div className="space-y-2">
        {hear.map(({ say, where }, i) => {
          const sound = track(say, `${id}/${i}`)
          return (
            <button key={where} type="button" onClick={() => void play(sound)} aria-label={`${say.tr}, ${where}`} className={`flex w-full items-center gap-2 rounded-xl border-2 px-2 py-1.5 text-left leading-tight transition-colors ${playing === sound.id ? 'border-mango bg-mango/10' : 'border-[#e8d6b4] bg-[#f7ead0]/60 hover:border-teal'}`}>
              <Volume2 size={18} aria-hidden className="shrink-0 text-[#0b7a79]" />
              <span className="min-w-0">
                {translit && <i className="block sm:text-lg">{say.tr}</i>}
                <span className={translit ? 'block text-sm text-[#7a6650]' : 'block'}>{where}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="text-center">
        {/* Sur un téléphone, la lettre passe sous le mot : à côté, elle ne tiendrait pas. */}
        <p className="flex items-center justify-center gap-3 text-3xl max-sm:flex-col max-sm:gap-1 sm:text-4xl">
          <bdi lang="ar" dir="rtl" className="ar leading-[1.7]!">
            {before}
            {letter && <span style={color}>{letter}</span>}
            {after}
          </bdi>
          <span className="grid min-w-10 place-items-center rounded-lg border-2 border-dashed px-1.5 text-xl sm:text-2xl" style={{ ...color, borderColor: ENCRES[trap] }}>
            <Arabic alwaysVowelled className="max-sm:leading-[1.7]!">
              {sign}
            </Arabic>
          </span>
        </p>
        <p className="mt-1 text-sm leading-snug text-[#5d4c38]">
          <Texte>{text}</Texte>
        </p>
      </div>
    </div>
  )
}

const piegesDe = (lines: DictationWord[][]) => lines.flat().flatMap(({ traps = [] }) => traps.map(({ trap }) => trap))

/** Un mot de la dictée qu'on ne montre pas : un trait aussi long que lui, et ses pièges au-dessus. */
export function Trait({ word: { ar, traps = [] }, known, longest }: { word: DictationWord; /** Combien de pièges on connaît. */ known: number; /** Le nombre de lettres de la plus longue phrase. */ longest: number }) {
  const own = lettersOf(ar).length
  return (
    <span className="flex flex-col items-end justify-end gap-1.5" style={{ width: `${(own / longest) * 84}%` }}>
      <span className="flex w-full flex-row-reverse justify-between">
        {/* Le bout du mot est à gauche ; une hamza est au milieu. */}
        <span className="flex flex-row-reverse gap-0.5">
          {[...traps].reverse().map(({ trap }) => (trap === 'hamza' ? null : <Pastille key={trap} trap={trap} known={numeroDe(trap) <= known} className="size-4 text-[0.65rem] sm:size-6 sm:text-sm" />))}
        </span>
        {traps.some(({ trap }) => trap === 'hamza') && (
          <span className="flex flex-1 justify-center">
            <Pastille trap="hamza" known={numeroDe('hamza') <= known} className="size-4 text-[0.65rem] sm:size-6 sm:text-sm" />
          </span>
        )}
      </span>
      <span className="h-1.5 w-full rounded-full bg-[#d8c49c]" />
    </span>
  )
}

/** Au bas des pages, la feuille encore blanche de la dictée : un trait par mot, un rond par endroit où l'oreille se trompe. */
export function Feuille({ photos: { band }, dictation: { lines, traps }, known, reward: { text, after }, id }: { photos: DoorStory['photos']; dictation: DoorDictation; /** Combien de pièges on connaît. */ known: number; reward: TrapPage['reward']; id: string }) {
  const all = piegesDe(lines)
  const held = all.filter((trap) => numeroDe(trap) <= known).length
  const longest = Math.max(...lines.map((line) => line.reduce((sum, { ar }) => sum + lettersOf(ar).length, 0)))
  return (
    <section aria-labelledby={`${id}-feuille`} className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2 lg:grid lg:grid-cols-[1fr_1.4fr] lg:gap-8">
      <div>
        <div className="flex items-end justify-between gap-4">
          <h3 id={`${id}-feuille`} className="text-2xl font-semibold">
            {band.title}
          </h3>
          <p className="shrink-0 font-display font-semibold text-muted">
            <b className="text-3xl leading-none text-mango">{held}</b> sur {all.length}
          </p>
        </div>
        <div aria-hidden className="mt-3 h-2.5 overflow-hidden rounded-full bg-card">
          <div className="h-full rounded-full bg-mango" style={{ width: `${(held / all.length) * 100}%` }} />
        </div>
        <p className="mt-4 text-lg leading-relaxed">
          <Texte>{text}</Texte>
        </p>
        {after && (
          <p className="mt-3 leading-relaxed text-muted">
            <Texte>{after}</Texte>
          </p>
        )}
      </div>
      <div className="max-lg:mt-4">
        <div className="livre-page">
          <ol>
            {lines.map((line, i) => (
              <li key={i} dir="rtl" className="livre-reglure flex items-end gap-2 pb-2.5 sm:gap-3">
                <span className="sr-only">{`Phrase ${i + 1} : ${line.length} mots, ${piegesDe([line]).length} ${piegesDe([line]).length > 1 ? 'pièges' : 'piège'}`}</span>
                {line.map((word, j) => (
                  <Trait key={j} word={word} known={known} longest={longest} />
                ))}
              </li>
            ))}
          </ol>
          <ul className="mt-3 grid gap-x-4 gap-y-1.5 text-sm leading-snug sm:grid-cols-2">
            {TRAPS.map((trap) => (
              <li key={trap} className={`flex items-center gap-2 ${numeroDe(trap) <= known ? 'font-semibold' : 'text-[#7a6650]'}`}>
                <Pastille trap={trap} known={numeroDe(trap) <= known} className="size-5 text-xs" />
                {numeroDe(trap) <= known ? <Texte>{traps[trap].name}</Texte> : 'Encore un mystère'}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-3 leading-snug font-semibold text-muted">
          <Texte>{band.open}</Texte>
        </p>
      </div>
    </section>
  )
}
