import { Link2, Undo2, Volume2 } from 'lucide-react'
import { Fragment, useState } from 'react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { Glyph } from '../../data/adventures'
import type { BridgePage, Crossing, DoorStory } from '../../data/portes'
import { bridgesOf, isBuilt, stonesOf, type Silence } from '../../lib/ponts'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { useLivret } from '../livre/contexte'
import { Phrase } from '../livre/Phrase'
import { Texte } from '../livre/Texte'

const TOUT: ReadonlySet<Silence> = new Set(['alif', 'longue', 'lam'])

/** Des mots posés comme des pierres : une planche là où l'on passe d'un seul souffle, une vague là où le pont manque. Une lettre muette est bleue : elle est dans l'eau. */
const Pierres = ({ text, known = TOUT }: { text: string; known?: ReadonlySet<Silence> }) => (
  <bdi lang="ar" dir="rtl" className="ar">
    {stonesOf(text, known).map(({ pieces, before }, i) => (
      <Fragment key={i}>
        {i > 0 && ' '}
        {before && (
          <>
            <span aria-hidden className={before === 'pont' ? 'livre-planche' : 'livre-vague'} />{' '}
          </>
        )}
        {pieces.map(({ text: piece, silent }, j) => (
          <span key={j} className={silent ? 'livre-muette' : undefined}>
            {piece}
          </span>
        ))}
      </Fragment>
    ))}
  </bdi>
)

/** Ce que l'on n'entend plus, une fois la planche posée. */
const muettes = (silences: Silence[]) =>
  silences.length > 2 ? 'Trois lettres se taisent.' : silences.includes('lam') ? 'L’alif et le *lâm* se taisent.' : silences.includes('longue') ? 'L’alif se tait, et la voyelle d’avant devient courte.' : 'L’alif se tait.'

const PIERRE = 'rounded-2xl border-2 bg-[#fffdf8] text-center text-[#2b2118] transition-colors'

/** Deux pierres dans la rivière, et la planche à poser entre elles : chaque mot tout seul, puis les deux d'un seul souffle. */
export function Pont({ crossing: { stones, joined }, id }: { crossing: Crossing; id: string }) {
  const { track } = useLivret()
  const { translit } = useProgress()
  const { id: playing } = useSoundState()
  const [built, setBuilt] = useState(false)
  const whole = track(joined, `${id}/pont`)
  const pierre = (stone: Glyph, side: string) => {
    const sound = track(stone, `${id}/${side}`)
    return (
      <button type="button" onClick={() => void play(sound)} className={`${PIERRE} min-w-0 flex-1 px-2 pb-2 ${playing === sound.id ? 'border-mango' : 'border-[#e8d6b4] hover:border-teal'}`}>
        <span className="block text-2xl sm:text-3xl">
          <Arabic alwaysVowelled>{stone.ar}</Arabic>
        </span>
        {translit && (
          <span dir="ltr" className="block text-sm text-[#7a6650] italic">
            {stone.tr}
          </span>
        )}
      </button>
    )
  }
  return (
    <div dir="rtl" className="livre-riviere flex items-stretch gap-2 rounded-3xl p-3">
      {built ? (
        <>
          <button type="button" onClick={() => void play(whole)} className={`pop ${PIERRE} min-w-0 flex-1 px-3 pb-2.5 ${playing === whole.id ? 'border-mango' : 'border-[#e8d6b4] hover:border-teal'}`}>
            <span className="block text-3xl sm:text-4xl">
              <Pierres text={joined.ar} />
            </span>
            {translit && (
              <span dir="ltr" className="block text-[#7a6650] italic">
                {joined.tr}
              </span>
            )}
            <b dir="ltr" className="block font-semibold">
              <Texte>{joined.fr}</Texte>
            </b>
            <span dir="ltr" className="mt-0.5 block text-sm leading-snug text-[#7a6650]">
              <Texte>{muettes(bridgesOf(joined.ar).flatMap(({ silences }) => silences))}</Texte>
            </span>
          </button>
          <button type="button" onClick={() => setBuilt(false)} aria-label="Séparer les deux mots" title="Séparer les deux mots" className="grid size-11 shrink-0 place-items-center self-center rounded-full bg-[#fffdf8] text-[#7a6650] hover:text-[#2b2118]">
            <Undo2 size={18} aria-hidden />
          </button>
        </>
      ) : (
        <>
          {pierre(stones[0], 'un')}
          <button
            type="button"
            onClick={() => {
              setBuilt(true)
              void play(whole)
            }}
            aria-label={`Relier ${stones[0].tr} et ${stones[1].tr}`}
            title="Relier les deux mots"
            className="grid size-12 shrink-0 place-items-center self-center rounded-full bg-mango text-white ring-4 ring-white/60 transition-transform hover:scale-110"
          >
            <Link2 size={22} aria-hidden />
          </button>
          {pierre(stones[1], 'deux')}
        </>
      )}
    </div>
  )
}

const NOMBRES = ['aucun', 'un', 'deux', 'trois']

/** Les phrases de la porte, au bas de chaque page : à chaque liaison apprise, des ponts de plus. */
export function Rive({ story: { items, band }, known, reward: { text, word, after }, id }: { story: DoorStory['photos']; known: ReadonlySet<Silence>; reward: BridgePage['reward']; id: string }) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  const [open, setOpen] = useState<number | null>(null)
  const phrases = items.map((item) => {
    const bridges = bridgesOf(item.ar)
    const built = bridges.filter((bridge) => isBuilt(bridge, known)).length
    const missing = bridges.length - built
    // Un pont à l'intérieur d'un mot (وَالْ) n'a pas de vague : il faut le dire.
    const inside = missing > stonesOf(item.ar, known).filter(({ before }) => before === 'trou').length
    return { item, total: bridges.length, built, lacks: missing ? `${NOMBRES[missing]} pont${missing > 1 ? 's' : ''}${inside ? ', dont un caché dans un mot' : ''}` : '' }
  })
  const [built, total] = [phrases.reduce((sum, phrase) => sum + phrase.built, 0), phrases.reduce((sum, phrase) => sum + phrase.total, 0)]
  const shown = open === null ? undefined : phrases[open]!

  return (
    <section aria-labelledby={`${id}-rive`} className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2 lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-8">
      <div>
        <div className="flex items-end justify-between gap-4">
          <h3 id={`${id}-rive`} className="text-2xl font-semibold">
            {band.title}
          </h3>
          <p className="shrink-0 font-display font-semibold text-muted">
            <b className="text-3xl leading-none text-mango">{built}</b> {built > 1 ? 'ponts' : 'pont'} sur {total}
          </p>
        </div>
        <div aria-hidden className="mt-3 h-2.5 overflow-hidden rounded-full bg-card">
          <div className="h-full rounded-full bg-mango" style={{ width: `${(built / total) * 100}%` }} />
        </div>
        <p className="mt-4 text-lg leading-relaxed">
          <Texte>{text}</Texte>
        </p>
        {word && (
          <div className="mt-3 text-center">
            <Phrase say={word} fr={word.fr} id={`${id}/titre`} />
            {after && (
              <p className="mt-2 leading-relaxed text-muted">
                <Texte>{after}</Texte>
              </p>
            )}
          </div>
        )}
      </div>
      <div>
        <ul className="grid gap-2.5 max-lg:mt-4 sm:grid-cols-2">
          {phrases.map(({ item }, i) => {
            const sound = track(item, `${id}/rive/${i}`)
            return (
              <li key={item.image}>
                <button
                  type="button"
                  aria-label={item.tr}
                  onClick={() => {
                    setOpen(i)
                    void play(sound)
                  }}
                  className={`livre-verso grid size-full min-h-20 place-items-center px-3 py-1 text-center text-xl ${playing === sound.id ? 'border-mango' : open === i ? 'border-teal' : 'border-line hover:border-teal'}`}
                >
                  <Pierres text={item.ar} known={known} />
                </button>
              </li>
            )
          })}
        </ul>
        <p role="status" className="mt-3 flex min-h-12 items-center gap-2.5 leading-snug font-semibold text-muted">
          <Volume2 size={19} aria-hidden className="shrink-0" />
          <span>
            <Texte>{!shown ? 'Touche une phrase : tu l’entends d’un seul souffle.' : shown.lacks ? `Il lui manque encore ${shown.lacks}.` : `*${shown.item.tr}* : ${band.open}`}</Texte>
          </span>
        </p>
      </div>
    </section>
  )
}
