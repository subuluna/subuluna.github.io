import { ArrowRight, Download, Eraser, Eye, PenLine, RotateCcw, Volume2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { play, sfx } from '../../audio/soundEngine'
import { useAudio, useSoundState } from '../../audio/useAudio'
import type { Glyph } from '../../data/adventures'
import { letterOf, nameTrack, syllableOf, type DoorPhrase, type DoorStory } from '../../data/portes'
import { LONERS } from '../../lib/encre'
import { bridgesOf } from '../../lib/ponts'
import { Arabic } from '../Arabic'
import { useLettres, useLivret } from '../livre/contexte'
import { Phrase } from '../livre/Phrase'
import { Texte } from '../livre/Texte'
import { coverage, drawModel, useStylet } from '../stylet'
import { Chip, ghostButton, primaryButton } from '../ui'

const ZWJ = '\u200D'
const isMark = (char: string) => /\p{M}/u.test(char)
/** Cette lettre tend-elle la main à la suivante ? */
const joins = (letter: string | undefined) => letter !== undefined && !LONERS.includes(letter)

/** Écrire : un mot attaché lettre après lettre, l'ardoise, puis la dictée. Avec `copy`, les mots de l'ardoise font une phrase, posée mot après mot sur une ligne. */
export function Ecriture({ n, writing: { title, text, build, tip, trace, copy, dictation, dictationTitle, alif }, letters }: { /** Le numéro de la porte. */ n: number; writing: DoorStory['writing']; /** Les lettres du clavier de la dictée. */ letters: string[] }) {
  return (
    <div className="grid lg:grid-cols-2">
      <div className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">La main apprend aussi</p>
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
        <Attacher build={build} />
        <p className="mt-5 rounded-2xl bg-sky/60 p-4 leading-relaxed">
          <Texte>{tip}</Texte>
        </p>
      </div>
      <div className="min-w-0 space-y-10 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <Ardoise words={trace} copy={copy} />
        <Feuille n={n} />
        {dictation && <Dictee items={dictation} title={dictationTitle} letters={letters} alif={alif} />}
      </div>
    </div>
  )
}

/** La feuille de la porte, à imprimer : `npm run feuilles` les écrit toutes. */
const Feuille = ({ n }: { n: number }) => (
  <section aria-labelledby="feuille-titre" className="card flex flex-col items-start gap-3 p-5">
    <h3 id="feuille-titre" className="livre-titre">
      Sur le papier
    </h3>
    <p className="leading-relaxed">
      <Texte>Une feuille à imprimer, avec les mêmes mots : repasse sur le gris, recopie, puis écris sans modèle.</Texte>
    </p>
    <a href={`/feuilles/porte-${String(n).padStart(2, '0')}.pdf`} download={`subuluna-ecriture-porte-${n}.pdf`} className={primaryButton}>
      <Download size={18} aria-hidden /> Télécharger la feuille (PDF)
    </a>
  </section>
)

/** Le mot se construit sous les yeux : ce que la main vient d'ajouter est en orange. */
function Attacher({ build: { word, steps } }: { build: DoorStory['writing']['build'] }) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  const whole = track(word, 'ecrire/entier')
  return (
    <ol className="mt-6 space-y-3">
      {steps.map(({ ink, letter, syllable, text }, i) => {
        const sound = syllableOf(letter, syllable)
        const before = i ? steps[i - 1]!.ink.replace(/ـ/g, '') : ''
        const joined = joins([...before].filter((char) => !isMark(char)).at(-1))
        return (
          <li key={ink}>
            <button type="button" onClick={() => void play(sound)} className={`flex w-full items-center gap-4 rounded-3xl border-2 bg-card p-3 text-left transition-colors ${playing === sound.id ? 'border-mango' : 'border-line hover:border-teal'}`}>
              <span className="grid w-32 shrink-0 place-items-center rounded-2xl bg-(--vignette) text-4xl text-[#3a2b1d] sm:w-36">
                <bdi lang="ar" dir="rtl" className="ar leading-[1.8]!">
                  {before && <span>{before + (joined ? ZWJ : '')}</span>}
                  <span className="text-[#d9540b]">{(before && joined ? ZWJ : '') + ink.slice(before.length)}</span>
                </bdi>
              </span>
              <span className="leading-relaxed">
                <Texte>{text}</Texte>
              </span>
            </button>
          </li>
        )
      })}
      <li>
        <button type="button" onClick={() => void play(whole)} className={`flex w-full items-center justify-center gap-4 rounded-3xl border-2 bg-mango/10 px-4 py-1 transition-colors ${playing === whole.id ? 'border-mango' : 'border-mango/40 hover:border-mango'}`}>
          <Volume2 size={20} aria-hidden className="text-mango" />
          <span className="text-4xl">
            <Arabic alwaysVowelled>{word.ar}</Arabic>
          </span>
          <b className="font-semibold">
            <Texte>{word.fr}</Texte>
          </b>
        </button>
      </li>
    </ol>
  )
}

const WIDTH = 640
const HEIGHT = 280
const GOAL = 80
const MODES = [
  { id: 'repasse', label: 'Je repasse' },
  { id: 'copie', label: 'Je copie' },
  { id: 'memoire', label: 'Sans modèle' },
] as const

/** Ce qui vient d'être écrit, coupé juste à gauche et à droite : la hauteur reste entière, et tous les mots se posent sur la même ligne. */
function cut(canvas: HTMLCanvasElement): string {
  const { width, height } = canvas
  const ink = canvas.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, width, height).data
  const inked = (x: number) => {
    for (let y = 0; y < height; y++) if (ink[(y * width + x) * 4 + 3]) return true
    return false
  }
  let [left, right] = [0, width - 1]
  while (left < right && !inked(left)) left++
  while (right > left && !inked(right)) right--
  const word = document.createElement('canvas')
  word.width = right - left + 1
  word.height = height
  word.getContext('2d')!.drawImage(canvas, -left, 0)
  return word.toDataURL()
}

/** La phrase copiée : chaque mot écrit sur l'ardoise vient s'y poser, dans l'ordre où on l'a écrit. */
function Ligne({ words, copy, kept, index, ready, onKeep, onRestart }: { words: DoorStory['writing']['trace']; copy: DoorPhrase; /** Les mots déjà posés, tels qu'on les a tracés. */ kept: Record<number, string>; index: number; ready: boolean; onKeep: () => void; onRestart: () => void }) {
  const { track } = useLivret()
  const { nom } = useLettres()
  const whole = words.every((_, i) => kept[i])
  return (
    <div className="livre-page mt-4 p-4!">
      <p className="font-display text-sm font-semibold text-[#7a6650]">{whole ? 'Ta phrase' : 'Ta ligne'}</p>
      <ol dir="rtl" className="mt-1 flex h-14 items-stretch gap-3 bg-[linear-gradient(to_bottom,transparent_64%,#e2cfa8_64%_calc(64%+2px),transparent_calc(64%+2px))] sm:h-20 sm:gap-4">
        {words.map((item, i) => (
          <li key={item.ar} className="flex max-w-[34%] min-w-0">
            {kept[i] ? (
              <button type="button" onClick={() => void play(track(item, `ardoise/${item.ar}`))} aria-label={`Ton mot : ${nom(item)}`} className="pop rounded-lg hover:bg-[#f7ead0]/60">
                <img src={kept[i]} alt="" className="block h-full max-w-full object-contain" />
              </button>
            ) : (
              <span aria-hidden className={`mt-9 h-1.5 w-9 rounded-full sm:mt-[3.2rem] sm:w-12 ${i === index ? 'bg-mango' : 'bg-[#d8c49c]'}`} />
            )}
          </li>
        ))}
      </ol>
      <div role="status" className="mt-3 text-center">
        {whole ? (
          <>
            <p className="leading-snug font-semibold">
              <Texte>Relis-la, comme si elle était de quelqu’un d’autre. Puis compare.</Texte>
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
              <Phrase say={copy} fr={copy.fr} id="ardoise/phrase" />
              <button type="button" onClick={onRestart} className={ghostButton}>
                <RotateCcw size={18} aria-hidden /> Recommencer
              </button>
            </div>
          </>
        ) : (
          <button type="button" onClick={onKeep} disabled={!ready} className={`${primaryButton} disabled:opacity-45`}>
            Poser ce mot sur la ligne
          </button>
        )}
      </div>
    </div>
  )
}

/** L'ardoise : le même mot trois fois, avec de moins en moins d'aide. */
function Ardoise({ words, copy }: { words: DoorStory['writing']['trace']; /** La phrase que ces mots forment, s'ils en forment une. */ copy?: DoorPhrase }) {
  const { track } = useLivret()
  const [index, setIndex] = useState(0)
  const [mode, setMode] = useState<(typeof MODES)[number]['id']>('repasse')
  const [covered, setCovered] = useState(0)
  /** Quelque chose est écrit. */
  const [drawn, setDrawn] = useState(false)
  const [shown, setShown] = useState(false)
  const [kept, setKept] = useState<Record<number, string>>({})
  const word = words[index]!
  const soundOf = (item: DoorPhrase) => track(item, `ardoise/${item.ar}`)
  const { status, toggle } = useAudio(soundOf(word))
  const active = status === 'playing' || status === 'loading'
  const model = useRef<HTMLCanvasElement>(null)
  const target = useRef<number[]>([])
  const ink = useStylet({
    width: WIDTH,
    height: HEIGHT,
    pen: 20,
    onStroke: (pixels) => {
      setDrawn(true)
      if (mode !== 'repasse') return
      const percent = coverage(target.current, pixels)
      if (percent >= GOAL && covered < GOAL) sfx('success')
      setCovered(percent)
    },
  })
  const clear = () => {
    ink.clear()
    setCovered(0)
    setDrawn(false)
    setShown(false)
  }

  useEffect(() => {
    let current = true
    clear()
    if (mode === 'repasse')
      void drawModel(model.current, word.bare, 180, () => current).then((pixels) => {
        if (current) target.current = pixels
      })
    return () => {
      current = false
    }
  }, [word, mode])

  /** Le mot écrit va sur la ligne, et l'ardoise passe au suivant ; après le dernier, on entend toute la phrase. */
  const keep = (phrase: DoorPhrase) => {
    const now = { ...kept, [index]: cut(ink.ref.current!) }
    const empty = words.findIndex((_, i) => !now[i])
    setKept(now)
    clear()
    if (empty < 0) return void play(track(phrase, 'ardoise/phrase'), { finale: 'success' })
    setIndex(empty)
    void play(soundOf(words[empty]!))
  }

  const next = MODES[MODES.findIndex(({ id }) => id === mode) + 1]
  const visible = mode === 'copie' || (mode === 'memoire' && shown)
  return (
    <section aria-labelledby="ardoise-titre">
      <p className="kicker">Au doigt, au stylet ou à la souris</p>
      <h3 id="ardoise-titre" className="livre-titre">
        L’ardoise
      </h3>
      <div className="rail mt-4 flex gap-2 overflow-x-auto" role="group" aria-label="Mot à écrire">
        {words.map((item, i) => (
          <Chip
            key={item.ar}
            active={i === index}
            onClick={() => {
              setIndex(i)
              setMode('repasse')
              void play(soundOf(item))
            }}
          >
            <Texte>{item.fr}</Texte>
          </Chip>
        ))}
      </div>
      <div className="card mt-3 p-4 sm:p-5">
        <div role="group" aria-label="Avec ou sans modèle" className="flex flex-wrap justify-center gap-1 sm:gap-2">
          {MODES.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={id === mode} onClick={() => setMode(id)} className={`min-h-11 rounded-full px-2.5 font-display text-sm font-semibold sm:px-4 ${id === mode ? 'bg-mango/15 text-ink ring-2 ring-mango' : 'text-muted hover:text-ink'}`}>
              {label}
            </button>
          ))}
        </div>
        <div className="flex min-h-24 items-center justify-center gap-4 text-center">
          <button type="button" onClick={toggle} aria-label={`Écouter « ${word.fr} »`} className={`grid size-12 shrink-0 place-items-center rounded-full text-white ${active ? 'bg-mango ring-4 ring-mango/25' : 'bg-teal-deep hover:bg-teal'}`}>
            <Volume2 size={22} aria-hidden />
          </button>
          {visible ? (
            <p className="pop text-5xl">
              <Arabic alwaysVowelled>{word.bare}</Arabic>
            </p>
          ) : (
            <p className="text-lg font-semibold">
              <Texte>{mode === 'memoire' ? `« ${word.fr} », en arabe ?` : word.fr}</Texte>
            </p>
          )}
        </div>
        <div className="relative mx-auto aspect-[640/280] w-full overflow-hidden rounded-2xl border-2 border-line bg-[linear-gradient(to_bottom,transparent_64%,var(--sky)_64%_calc(64%+2px),transparent_calc(64%+2px))]">
          <canvas ref={model} width={WIDTH} height={HEIGHT} aria-hidden hidden={mode !== 'repasse'} className="absolute inset-0 size-full opacity-20 night:invert" />
          <canvas ref={ink.ref} width={WIDTH} height={HEIGHT} role="img" aria-label={`Ardoise pour écrire « ${word.fr} »`} className="absolute inset-0 size-full cursor-crosshair touch-none opacity-75" {...ink.handlers} />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p role="status" className="min-w-0 flex-1 leading-snug font-semibold text-muted">
            <Texte>
              {mode === 'repasse'
                ? covered >= GOAL
                  ? 'Tout le mot est repassé. Copie-le maintenant.'
                  : covered
                    ? `${covered} % du mot, continue.`
                    : 'Pars de la droite. Les points se posent à la fin.'
                : mode === 'copie'
                  ? drawn
                    ? 'Compare avec le modèle : les lettres se tiennent-elles bien la main ?'
                    : 'Le modèle est juste au-dessus : recopie-le.'
                  : shown
                    ? 'Alors ? Efface et recommence, autant de fois que tu veux.'
                    : 'Écris-le de mémoire, puis regarde le modèle.'}
            </Texte>
          </p>
          <div className="flex gap-1">
            <button type="button" onClick={clear} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-display text-sm font-semibold text-muted hover:text-ink">
              <Eraser size={17} aria-hidden /> Effacer
            </button>
            {mode === 'memoire' && !shown ? (
              <button type="button" onClick={() => setShown(true)} className={`${ghostButton} min-h-11! px-4! text-sm!`}>
                <Eye size={17} aria-hidden /> Voir le modèle
              </button>
            ) : (
              next &&
              (covered >= GOAL || (mode === 'copie' && drawn)) && (
                <button type="button" onClick={() => setMode(next.id)} className={`${primaryButton} min-h-11! px-4! text-sm!`}>
                  {next.label} <ArrowRight size={17} aria-hidden />
                </button>
              )
            )}
          </div>
        </div>
      </div>
      {copy && (
        <Ligne
          words={words}
          copy={copy}
          kept={kept}
          index={index}
          ready={mode === 'repasse' ? covered >= GOAL : drawn}
          onKeep={() => keep(copy)}
          onRestart={() => {
            setKept({})
            setIndex(0)
            setMode('repasse')
          }}
        />
      )}
    </section>
  )
}

/** Les mots d'un texte, lettre par lettre, sans leurs voyelles. */
const spell = (ar: string) => ar.split(' ').map((word) => [...word].filter((char) => !isMark(char)))
const LONG: Record<string, string> = { ا: 'a', و: 'u', ي: 'i' }
/** La voyelle qui les précède quand ils allongent ; sinon, ils se disent « w » et « y ». */
const VOWEL: Record<string, string> = { و: '\u064F', ي: '\u0650' }
/** L'aide pour la lettre qui vient ; `before` : le texte écrit jusque-là, voyelles comprises. */
const hintFor = (letter: string, before: string) =>
  letter === 'ة'
    ? 'Au bout de ce mot, le « t » est attaché.'
    : letter === 'ى'
      ? 'Au bout de ce mot, le « â » s’écrit comme un *yâʾ*, sans ses points.'
      : letter === 'ا' && before.endsWith('\u064B')
      ? 'Au bout du mot, *-an* se pose sur un alif.'
      : letter === 'ا' && !before
        ? 'Le petit *al* commence par un alif.'
        : /[أإؤئء]/.test(letter)
          ? 'Cherche la hamza, et regarde bien sa chaise.'
          : letter === 'ع'
            ? 'Cherche celle qui ouvre grand le bec : le *ʿayn*.'
            : LONG[letter] && (letter === 'ا' || before.endsWith(VOWEL[letter]!))
              ? `Cherche celle qui allonge le « ${LONG[letter]} ».`
              : `Cherche celle qui fait « ${letterOf(letter).sound} ».`

/** Là où deux mots se relient, des lettres s'écrivent sans se dire : l'aide ne peut pas demander de les écouter. La clé compte les lettres depuis le début du texte. */
function muteHints(ar: string): Map<number, string> {
  const words = spell(ar)
  return new Map(
    bridgesOf(ar).flatMap(({ word, silences }): [number, string][] => {
      const alif = words.slice(0, word).flat().length + words[word]!.indexOf('ا')
      return [
        [alif, 'Un mot passe devant, l’alif de الْ se tait. Il s’écrit quand même.'],
        ...(silences.includes('longue') ? [[alif - 1, `Devant الْ, la voyelle est devenue courte. Sa lettre s’écrit toujours : le *yâʾ*${words[word - 1]!.at(-1) === 'ى' ? ', sans ses points' : ''}.`] as [number, string]] : []),
        ...(silences.includes('lam') ? [[alif + 1, 'Devant une lettre du soleil, le *lâm* se tait. Il s’écrit quand même.'] as [number, string]] : []),
      ]
    }),
  )
}

/** La dictée : on écoute, on pose les lettres une à une, et le mot s'attache tout seul. */
function Dictee({ items, title, letters, alif }: { items: DoorPhrase[]; title?: string; letters: string[]; alif: Glyph }) {
  const [index, setIndex] = useState(0)
  const [turn, setTurn] = useState(0)
  const item = items[index]
  const alone = items.length === 1
  /** Des mots seulement : la vraie dictée a sa page à elle. */
  const warm = !items.at(-1)!.ar.includes(' ')
  return (
    <section aria-labelledby="dictee-titre">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="kicker">{warm ? 'Trois mots, à l’oreille' : alone ? 'Une phrase, à l’oreille' : 'Trois mots, puis une phrase'}</p>
          <h3 id="dictee-titre" className="livre-titre">
            {title ?? (warm ? 'Pour s’échauffer' : 'La dictée')}
          </h3>
        </div>
        <ol className="mb-2 flex shrink-0 gap-1" aria-label={item ? `${index + 1} sur ${items.length}` : 'Terminée'}>
          {items.map(({ ar }, i) => (
            <li key={ar} className={`size-2.5 rounded-full ${i < index ? 'bg-garden' : i === index ? 'bg-mango' : 'bg-line'}`} />
          ))}
        </ol>
      </div>
      {item ? (
        <Mot key={`${turn}-${index}`} item={item} n={index + 1} letters={letters} alif={alif} last={index === items.length - 1} onNext={() => setIndex(index + 1)} />
      ) : (
        <div role="status" className="card mt-4 p-6 text-center">
          <p className="pop font-display text-xl font-semibold">{warm ? 'Trois mots, écrits à l’oreille.' : alone ? 'Une phrase entière, écrite à l’oreille.' : 'Trois mots et une phrase entière, écrits à l’oreille.'}</p>
          <p className="mt-1 text-muted">
            <Texte>{`Refais-${warm ? 'les' : 'la'} demain sur une feuille : c’est là que la main apprend.`}</Texte>
          </p>
          <button
            type="button"
            onClick={() => {
              setIndex(0)
              setTurn(turn + 1)
            }}
            className={`${ghostButton} mt-4`}
          >
            <RotateCcw size={18} aria-hidden /> Recommencer
          </button>
        </div>
      )}
    </section>
  )
}

function Mot({ item, n, letters, alif, last, onNext }: { item: DoorPhrase; n: number; letters: string[]; alif: Glyph; last: boolean; onNext: () => void }) {
  const { track } = useLivret()
  const { latin } = useLettres()
  const words = spell(item.ar)
  const total = words.flat().length
  const [done, setDone] = useState(0)
  const [wrong, setWrong] = useState<string | null>(null)
  const sound = track(item, `dictee/${n}`)
  const { status, toggle } = useAudio(sound)
  const active = status === 'playing' || status === 'loading'
  const complete = done >= total
  const expected = words.flat()[done]
  /** Le texte déjà écrit, voyelles comprises : la dictée ne pose que les lettres. */
  const written = () => {
    let count = 0
    return [...item.ar].filter((char) => /[\p{L}\p{M}]/u.test(char)).filter((char) => (isMark(char) ? count <= done : ++count <= done)).join('')
  }

  // Chaque touche dit son nom, bonne ou non ; la dernière laisse la place au mot entier.
  const press = (letter: string) => {
    const right = letter === expected
    setWrong(right ? null : letter)
    if (right) setDone(done + 1)
    if (right && done + 1 === total) void play(sound, { finale: 'success' })
    else void play(letter === alif.ar ? track(alif, 'clavier/alif') : nameTrack(letter))
  }

  let left = done
  const shown = words.map((word) => {
    const count = Math.max(0, Math.min(word.length, left))
    left -= word.length
    const text = word.slice(0, count).join('')
    // La dernière lettre posée tend déjà la main à la suivante.
    return { text: text + (count && count < word.length && joins(word[count - 1]) ? 'ـ' : ''), rest: word.length - count }
  })

  return (
    <div className="card mt-4 p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <button type="button" onClick={toggle} aria-label={`Écouter la dictée ${n}`} className={`grid size-14 shrink-0 place-items-center rounded-full text-white ${active ? 'bg-mango ring-4 ring-mango/25' : 'bg-teal-deep hover:bg-teal'}`}>
          <Volume2 size={25} aria-hidden />
        </button>
        <p className="leading-snug text-muted">
          <Texte>{n === 1 && words.length > 1 ? 'Une phrase entière, tout de suite. Écoute-la autant de fois qu’il le faut, puis pose ses lettres dans l’ordre. Les voyelles viendront toutes seules.' : n === 1 ? 'Écoute, puis pose les lettres dans l’ordre. Les voyelles viendront toutes seules.' : words.length > 1 ? 'Une phrase entière, cette fois. Écoute-la autant de fois qu’il le faut.' : 'Écoute, puis écris.'}</Texte>
        </p>
      </div>
      <div dir="rtl" className="livre-lignes mt-4 flex min-h-28 flex-wrap items-center justify-center gap-x-5 rounded-2xl px-3 text-center text-[#3a2b1d]" role="status">
        {complete ? (
          <span className="pop py-1">
            <span className="block text-4xl">
              <Arabic alwaysVowelled>{item.ar}</Arabic>
            </span>
            <span dir="ltr" className="block text-[#7a6650]">
              {latin(true) && <i>{item.tr}</i>}
              {latin(true) && ' · '}
              <b className="font-semibold text-[#3a2b1d]">
                <Texte>{item.fr}</Texte>
              </b>
            </span>
          </span>
        ) : (
          shown.map(({ text, rest }, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {text && (
                <span className="text-4xl">
                  <Arabic alwaysVowelled>{text}</Arabic>
                </span>
              )}
              {Array.from({ length: rest }, (_, j) => (
                <span key={j} aria-hidden className="mt-6 h-1 w-5 rounded-full bg-[#d8c49c]" />
              ))}
            </span>
          ))
        )}
      </div>
      {complete ? (
        <div className="mt-4 flex justify-end">
          <button type="button" onClick={onNext} className={primaryButton}>
            {last ? 'Terminer' : 'Suivant'} <ArrowRight size={18} aria-hidden />
          </button>
        </div>
      ) : (
        <>
          <div dir="rtl" role="group" aria-label="Clavier arabe" className="mt-4 grid grid-cols-6 gap-1.5 sm:gap-2">
            {letters.map((letter) => (
              <button key={`${letter}/${wrong === letter ? done : ''}`} type="button" onClick={() => press(letter)} className={`min-h-14 rounded-2xl border-2 bg-card text-2xl transition-colors ${wrong === letter ? 'wiggle border-rose bg-rose/10' : 'border-line hover:border-teal'}`}>
                <Arabic alwaysVowelled>{letter}</Arabic>
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p role="status" className="min-w-0 flex-1 leading-snug font-semibold text-muted">
              {wrong && expected && <Texte>{`Pas celle-là. ${muteHints(item.ar).get(done) ?? hintFor(expected, written())}`}</Texte>}
            </p>
            <button
              type="button"
              onClick={() => {
                setDone(total)
                void play(sound)
              }}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-display text-sm font-semibold text-muted hover:text-ink"
            >
              <PenLine size={17} aria-hidden /> J’ai écrit sur ma feuille, vérifier
            </button>
          </div>
        </>
      )}
    </div>
  )
}
