/** La dictée : on écoute autant qu'on veut, on écrit sur une feuille ou au clavier, puis on compare. La page dit quel piège a trompé. Ni note, ni chronomètre. */
import { ArrowRight, Check, Ear, PenLine, Play, RotateCcw, Square } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { play, stop } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { Glyph } from '../../data/adventures'
import { nameOf, TRAPS, type DictationWord, type DoorDictation, type DoorKeyboard, type DoorStory, type Trap } from '../../data/portes'
import { compare, motsDe, remarquesDe } from '../../lib/dictee'
import { lettersOf } from '../../lib/encre'
import { Arabic } from '../Arabic'
import { Carnet } from '../livre/Carnet'
import { useLettres, useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Phrase } from '../livre/Phrase'
import { Texte } from '../livre/Texte'
import { ghostButton, primaryButton } from '../ui'
import { Clavier, Son } from './Clavier'
import { Pastille } from './Piege'
import { VersLaPorte } from './Renvois'
import { Photo } from './tableaux'

/** Où l'on écrit : sur du papier, au clavier dessiné, ou à celui de l'appareil. */
type Outil = 'feuille' | 'clavier' | 'mien'
const OUTILS: Record<Outil, string> = { clavier: 'Avec ce clavier', feuille: 'Sur ma feuille', mien: 'Avec mon clavier' }

/** Une phrase écrite. Sur du papier, on touche soi-même les mots différents. */
interface Copie {
  ecrit: string
  papier: boolean
  marques: number[]
  comparee: boolean
}
interface Etat {
  index: number
  outil: Outil
  copies: Copie[]
}
const VIDE: Copie = { ecrit: '', papier: false, marques: [], comparee: false }
/** Tourner la page ne doit pas effacer ce qu'on a écrit. Une dictée par titre. */
const gardees = new Map<string, Etat>()

/** Le nom d'une lettre, pour parler d'une faute ; une hamza garde le sien sur toutes ses chaises. */
const nomDe = (letter: string) => (/[اٱ]/.test(letter) ? 'alif' : /[أإآؤئء]/.test(letter) ? 'hamza' : letter === 'ة' ? 'tâʾ marbûṭa' : letter === 'ى' ? 'alif maqṣûra' : nameOf(letter))
const PAPIER = 'rounded-2xl border-2 bg-[#fffdf8] text-center text-[#2b2118] transition-colors'

type Fiche = Pick<DoorStory['photos'], 'kicker' | 'title' | 'text' | 'items' | 'note'> & Partial<Pick<DoorStory['photos'], 'practice'>>
interface Props {
  photos: Fiche
  dictation: DoorDictation
  /** Ce qu'on pose sur une lettre, au clavier dessiné. */
  signs: DoorKeyboard['signs']
  alif: Glyph
  /** Où revoir un piège, quand la dictée est prise dans une histoire : on n'y entend alors que des phrases entières. */
  where?: string
  /** Et la porte où il attend, si la page y mène d'un lien. */
  revoir?: { door: number; href: string }
}

export function LaDictee({ photos, dictation, signs, alif, where, revoir }: Props) {
  const { kicker, title, text, items, note, practice } = photos
  const { steps } = dictation
  const [etat, setEtat] = useState<Etat>(() => gardees.get(title) ?? { index: 0, outil: 'clavier', copies: items.map(() => VIDE) })
  useEffect(() => void gardees.set(title, etat), [etat])
  const top = useRef<HTMLElement>(null)
  /** On vient de changer de phrase : la suivante s'affiche en haut. */
  const moved = useRef(false)
  const { index, outil, copies } = etat
  const item = items[index]

  const change = (copie: Partial<Copie>) => setEtat({ ...etat, copies: copies.map((other, i) => (i === index ? { ...other, ...copie } : other)) })
  const go = (to: number) => {
    stop()
    setEtat(to ? { ...etat, index: to } : { ...etat, index: 0, copies: items.map(() => VIDE) })
    moved.current = true
  }
  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    top.current?.scrollIntoView({ block: 'start' })
  }, [index])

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
        <ol className="mt-7 space-y-4">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-mango/15 font-display text-xl font-semibold text-mango">
                {i + 1}
              </span>
              <p className="leading-relaxed">
                <b className="font-display text-lg">{step.title}. </b>
                <Texte>{step.text}</Texte>
              </p>
            </li>
          ))}
        </ol>
        <Carnet note={note} id="photos/carnet" className="mt-9" />
      </div>
      <section ref={top} aria-labelledby="dictee-titre" className="min-w-0 scroll-mt-24 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <div className="flex items-end justify-between gap-3">
          <h3 id="dictee-titre" className="livre-titre">
            <Texte>{item ? dictation.title : dictation.done.title}</Texte>
          </h3>
          <ol className="mb-2 flex shrink-0 gap-1" aria-label={item ? `Phrase ${index + 1} sur ${items.length}` : 'Terminée'}>
            {items.map(({ image }, i) => (
              <li key={image} className={`size-2.5 rounded-full ${i < index ? 'bg-garden' : i === index ? 'bg-mango' : 'bg-line'}`} />
            ))}
          </ol>
        </div>
        {item ? (
          <Atelier
            key={index}
            n={index}
            photos={photos}
            dictation={dictation}
            signs={signs}
            alif={alif}
            where={where}
            outil={outil}
            onOutil={(other) => setEtat({ ...etat, outil: other })}
            copie={copies[index]!}
            onChange={change}
            onNext={() => go(index + 1)}
          />
        ) : (
          <Relue photos={photos} dictation={dictation} where={where} revoir={revoir} copies={copies} onRestart={() => go(0)} />
        )}
      </section>
      {!item && (
        <div className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2">
          <ol className={`grid gap-4 sm:grid-cols-2 ${items.length > 2 ? 'lg:grid-cols-5' : 'mx-auto max-w-3xl'}`}>
            {items.map(({ image, caption, gloss: _gloss, fr, ...say }, i) => (
              <li key={image} className="flex flex-col rounded-2xl bg-[#fffdf8] p-2 pb-3 text-[#2b2118] shadow-(--shadow) ring-2 ring-[#e8d6b4]">
                <Photo name={image} className="block aspect-4/3 w-full rounded-lg" />
                <Ligne say={say} fr={fr} id={`dictee/album/${i}`} />
                <p className="mt-1 px-1 text-center text-sm leading-snug text-[#7a6650]">
                  <Texte>{caption}</Texte>
                </p>
              </li>
            ))}
          </ol>
          {practice && (
            <div className="mx-auto mt-6 max-w-2xl">
              <Exercice practice={practice} id="photos/exercice" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/** La phrase sous son dessin, à toucher. */
function Ligne({ say, fr, id }: { say: Glyph; fr: string; id: string }) {
  const { track } = useLivret()
  const { latin } = useLettres()
  const sound = track(say, id)
  const playing = useSoundState().id === sound.id
  return (
    <button type="button" onClick={() => void play(sound)} className={`mt-2 rounded-xl border-2 px-2 pb-1.5 text-center transition-colors ${playing ? 'border-mango' : 'border-[#e8d6b4] hover:border-teal'}`}>
      <span className="block text-2xl">
        <Arabic alwaysVowelled>{say.ar}</Arabic>
      </span>
      {latin(true) && <i className="block text-sm text-[#7a6650]">{say.tr}</i>}
      <b className="block leading-snug font-semibold">
        <Texte>{fr}</Texte>
      </b>
    </button>
  )
}

interface AtelierProps extends Props {
  /** La place de la phrase, à partir de zéro. */
  n: number
  outil: Outil
  onOutil: (outil: Outil) => void
  copie: Copie
  onChange: (copie: Partial<Copie>) => void
  onNext: () => void
}

/** Une phrase : l'écouter, l'écrire, puis la comparer. */
function Atelier({ n, photos: { items }, dictation: { lines, traps }, signs, alif, where, outil, onOutil, copie, onChange, onNext }: AtelierProps) {
  const { track } = useLivret()
  const { latin } = useLettres()
  const { id: playing } = useSoundState()
  const field = useRef<HTMLTextAreaElement>(null)
  const { image, caption, gloss: _gloss, fr, ...say } = items[n]!
  const line = lines[n]!
  const { ecrit, papier, marques, comparee } = copie
  const whole = track(say, `dictee/${n}`)
  const hear = (word: DictationWord, i: number) => (where ? whole : track({ ar: word.ar, tr: word.tr }, `dictee/${n}/${i}`))
  const arabic = motsDe(ecrit).length > 0
  const ready = outil === 'feuille' || arabic

  const write = (char: string, replace = false) => {
    const input = field.current
    if (!input) return
    // Sans curseur dans la ligne, on écrit à la suite.
    const [from, to] = document.activeElement === input ? [input.selectionStart, input.selectionEnd] : [input.value.length, input.value.length]
    input.setRangeText(char, replace && from === to ? Math.max(0, from - 1) : from, to, 'end')
    onChange({ ecrit: input.value })
  }
  const erase = () => {
    const input = field.current
    if (!input) return
    const [from, to] = document.activeElement === input ? [input.selectionStart, input.selectionEnd] : [input.value.length, input.value.length]
    input.setRangeText('', from === to ? Math.max(0, from - 1) : from, to, 'end')
    onChange({ ecrit: input.value })
  }
  const show = () => {
    if (!ready) return
    onChange({ comparee: true, papier: outil === 'feuille', marques: [] })
    void play(whole)
  }

  return (
    <div className="card mt-4 p-4 max-sm:-mx-2 sm:p-5">
      <div className="flex items-center gap-4">
        <Son sound={whole} label={`Toute la phrase ${n + 1}`} />
        <p className="leading-snug">
          <b className="block font-display text-lg font-semibold">
            Phrase {n + 1} sur {items.length}
          </b>
          <span className="text-muted">
            <Texte>{comparee ? 'Voilà ce qu’il fallait écrire.' : 'Écoute-la autant de fois que tu veux.'}</Texte>
          </span>
        </p>
      </div>
      {comparee ? (
        <>
          <Comparee line={line} n={n} copie={copie} traps={traps} entiere={Boolean(where)} hear={hear} onMark={(i) => onChange({ marques: marques.includes(i) ? marques.filter((other) => other !== i) : [...marques, i].sort((a, b) => a - b) })} />
          <figure className="pop mt-5 rounded-2xl bg-[#fffdf8] p-2.5 pb-3 text-center text-[#2b2118] shadow-(--shadow) ring-2 ring-[#e8d6b4]">
            <Photo name={image} className="block aspect-4/3 w-full rounded-lg" />
            <figcaption className="mt-2 px-1">
              <b className="block text-lg leading-snug font-semibold">
                <Texte>{fr}</Texte>
              </b>
              {latin(true) && <i className="block text-sm text-[#7a6650]">{say.tr}</i>}
              <span className="mt-1 block text-sm leading-snug text-[#7a6650]">
                <Texte>{caption}</Texte>
              </span>
            </figcaption>
          </figure>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={() => onChange({ comparee: false, marques: [], ...(papier ? {} : { ecrit: '' }) })} className={ghostButton}>
              <PenLine size={18} aria-hidden /> Réécrire
            </button>
            <button type="button" onClick={onNext} className={primaryButton}>
              {n === items.length - 1 ? 'Terminer' : 'Phrase suivante'} <ArrowRight size={18} aria-hidden />
            </button>
          </div>
        </>
      ) : (
        <>
          {!where && (
            <>
              <p className="mt-4 text-center text-sm text-muted">
                <Texte>Ou un mot à la fois, de droite à gauche :</Texte>
              </p>
              <ul dir="rtl" className="mt-1.5 flex gap-1.5 sm:gap-2">
                {line.map((word, i) => {
                  const sound = hear(word, i)
                  return (
                    <li key={i} className="min-w-0" style={{ flex: `${2 + lettersOf(word.ar).length} 1 0` }}>
                      <button type="button" onClick={() => void play(sound)} aria-label={`Le mot ${i + 1} sur ${line.length}`} className={`flex h-14 w-full flex-col items-center justify-center gap-1.5 rounded-2xl border-2 bg-card px-2 transition-colors ${playing === sound.id ? 'border-mango' : 'border-line hover:border-teal'}`}>
                        <span aria-hidden className="font-display leading-none font-semibold text-muted">
                          {i + 1}
                        </span>
                        <span aria-hidden className={`h-1.5 w-full rounded-full ${playing === sound.id ? 'bg-mango' : 'bg-line'}`} />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </>
          )}
          <div className="mt-5 grid grid-cols-3 gap-1.5 sm:gap-2" role="group" aria-label="Comment écrire">
            {(Object.keys(OUTILS) as Outil[]).map((other) => (
              <button key={other} type="button" aria-pressed={outil === other} onClick={() => onOutil(other)} className={`min-h-11 rounded-2xl border-2 px-1 py-1.5 font-display text-sm leading-tight font-medium transition-colors ${outil === other ? 'border-teal bg-teal text-white night:text-page' : 'border-line bg-card text-muted hover:border-teal hover:text-ink'}`}>
                {OUTILS[other]}
              </button>
            ))}
          </div>
          {outil === 'feuille' ? (
            <p className="livre-lignes mt-3 rounded-2xl border-2 border-[#e8d6b4] px-4 py-5 leading-relaxed">
              <Texte>Prends ta feuille, et écris de droite à gauche. Les voyelles sont en plus : seules les lettres comptent. Quand tu as fini, touche « Comparer ».</Texte>
            </p>
          ) : (
            <>
              <textarea
                ref={field}
                value={ecrit}
                onChange={(event) => onChange({ ecrit: event.target.value })}
                onKeyDown={(event) => {
                  if (event.key !== 'Enter') return
                  event.preventDefault()
                  show()
                }}
                rows={2}
                dir="rtl"
                lang="ar"
                inputMode={outil === 'clavier' ? 'none' : 'text'}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                aria-label={`La phrase ${n + 1}, à écrire`}
                className="ar livre-lignes mt-3 block w-full resize-none rounded-2xl border-2 border-[#e8d6b4] px-4 py-1 text-3xl leading-[3.1rem]! focus:border-teal focus:outline-none"
              />
              {outil === 'clavier' ? (
                <div className="mt-2 max-sm:-mx-4">
                  <Clavier signs={signs} alif={alif} id={`dictee/${n}/touche`} onType={write} onErase={erase} onEnter={show} enter="Comparer" />
                </div>
              ) : (
                <p className="mt-2 text-sm leading-snug text-muted">
                  <Texte>{ecrit && !arabic ? 'Ces lettres ne sont pas arabes : change de clavier, ou prends celui de la page.' : `Il te faut un clavier arabe. La ${where ? 'porte 12' : 'page d’avant'} dit comment l’ajouter à ton téléphone.`}</Texte>
                </p>
              )}
            </>
          )}
          <div className="mt-4 flex justify-end">
            <button type="button" onClick={show} disabled={!ready} className={`${primaryButton} disabled:pointer-events-none disabled:opacity-45`}>
              Comparer <ArrowRight size={18} aria-hidden />
            </button>
          </div>
        </>
      )}
    </div>
  )
}

/** Le bon texte, mot par mot, au-dessus de ce qu'on a écrit ; puis, pour chaque différence, ce qui a trompé. */
function Comparee({ line, n, copie: { ecrit, papier, marques }, traps, entiere, hear, onMark }: { line: DictationWord[]; n: number; copie: Copie; traps: DoorDictation['traps']; /** Tous les mots redisent la phrase. */ entiere: boolean; hear: (word: DictationWord, i: number) => ReturnType<ReturnType<typeof useLivret>['track']>; onMark: (i: number) => void }) {
  const { id: playing } = useSoundState()
  const { nom } = useLettres()
  const mots = useMemo(() => compare(line.map(({ ar }) => ar).join(' '), ecrit), [line, ecrit])
  const remarques = papier ? marques.flatMap((mot) => surPapier(line[mot]!, mot, entiere)) : remarquesDe(line, mots, nomDe, entiere)
  const hidden = line.reduce((sum, { traps: own = [] }) => sum + own.length, 0)
  return (
    <div className="mt-4">
      <ul dir="rtl" className="livre-page flex flex-wrap justify-center gap-2 pt-3!">
        {line.map((word, i) => {
          const sound = hear(word, i)
          const { ecrit: mien, ecarts, blanc } = mots[i]!
          const wrong = papier ? marques.includes(i) : ecarts.length > 0 || Boolean(blanc)
          return (
            <li key={i}>
              <button
                type="button"
                aria-pressed={papier ? wrong : undefined}
                aria-label={papier ? `${nom(word)}, écrit autrement` : undefined}
                onClick={() => {
                  if (papier) onMark(i)
                  void play(sound)
                }}
                className={`${PAPIER} flex h-full min-w-16 flex-col items-center px-3 pb-2 ${playing === sound.id && !entiere ? 'border-mango' : wrong ? 'border-rose' : 'border-[#e8d6b4] hover:border-teal'}`}
              >
                <span className="text-3xl">
                  <Arabic alwaysVowelled>{word.ar}</Arabic>
                </span>
                {papier ? (
                  <span className={`mt-1 h-1.5 w-full rounded-full ${wrong ? 'bg-rose' : 'bg-[#e8d6b4]'}`} />
                ) : wrong ? (
                  <span className="text-2xl text-[#b3265a]">{mien ? <Arabic alwaysVowelled>{mien}</Arabic> : <span className="text-sm">il manque</span>}</span>
                ) : (
                  <Check size={20} strokeWidth={3} aria-label="pareil" className="my-auto text-[#3f7d2c]" />
                )}
              </button>
            </li>
          )
        })}
      </ul>
      <div role="status" className="mt-3">
        {papier && (
          <p className="leading-relaxed text-muted">
            <Texte>{marques.length ? 'Relis chaque explication, puis corrige ta feuille.' : 'Compare avec ta feuille, mot par mot. Touche ceux que tu as écrits autrement. Tout est pareil ? Alors aucun piège n’a marché.'}</Texte>
          </p>
        )}
        {!papier && !remarques.length && (
          <p className="leading-relaxed font-semibold">
            <b className="font-display text-lg text-garden">Mot pour mot. </b>
            <Texte>{hidden > 1 ? `Il y avait ${hidden} pièges dans cette phrase, et tu les as tous évités.` : 'Il y avait un piège dans cette phrase, et tu l’as évité.'}</Texte>
          </p>
        )}
        {remarques.length > 0 && (
          <ul className="space-y-2.5">
            {remarques.map(({ mot, piege, texte }, i) => (
              <Explication key={`${n}/${mot}/${i}`} trap={piege} name={piege ? traps[piege].name : 'Une lettre à revoir'} word={line[mot]!}>
                <Texte>{texte}</Texte>
              </Explication>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

/** Sur du papier, la page ne voit pas ce qu'on a écrit : elle dit tout ce qui se cachait dans le mot. */
const surPapier = ({ traps = [] }: DictationWord, mot: number, entiere: boolean): { mot: number; piege?: Trap; texte: string }[] =>
  traps.length ? traps.map(({ trap, text }) => ({ mot, piege: trap, texte: text })) : [{ mot, texte: `Aucun piège dans ce mot-là : tout s’écrit comme on l’entend. ${entiere ? 'Réécoute la phrase, et cherche-le dedans.' : 'Réécoute-le, une lettre après l’autre.'}` }]

const Explication = ({ trap, name, word, children }: { trap?: Trap; name: string; word: DictationWord; children: ReactNode }) => (
  <li className="flex gap-3 rounded-2xl border-2 border-line bg-card p-3">
    {trap ? (
      <Pastille trap={trap} className="mt-0.5 size-8 text-lg" />
    ) : (
      <span aria-hidden className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-sand text-muted">
        <Ear size={18} />
      </span>
    )}
    <div className="min-w-0 leading-relaxed">
      <p className="flex flex-wrap items-baseline justify-between gap-x-3">
        <b className="font-display text-lg leading-snug font-semibold">
          <Texte>{name}</Texte>
        </b>
        <span className="text-xl">
          <Arabic alwaysVowelled>{word.ar}</Arabic>
        </span>
      </p>
      <p>{children}</p>
    </div>
  </li>
)

/** Toutes les phrases sont écrites : l'histoire entière, et les pièges qui ont marché aujourd'hui. */
function Relue({ photos: { items }, dictation: { lines, traps, done }, where, revoir, copies, onRestart }: Pick<Props, 'photos' | 'dictation' | 'where' | 'revoir'> & { copies: Copie[]; onRestart: () => void }) {
  const { track } = useLivret()
  const telling = useSoundState().series === 'dictee/histoire'
  const caught = copies.flatMap(({ ecrit, papier, marques }, i) => {
    const line = lines[i]!
    const found = papier ? marques.flatMap((mot) => surPapier(line[mot]!, mot, Boolean(where))) : remarquesDe(line, compare(items[i]!.ar, ecrit), nomDe, Boolean(where))
    // Prise dans une histoire, la dictée n'a pas le son de chaque mot : on redonne la phrase.
    return found.map(({ mot, piege }) => ({ word: where ? items[i]! : line[mot]!, piege }))
  })
  const fooled = TRAPS.map((trap) => ({ trap, words: [...new Map(caught.flatMap(({ word, piege }) => (piege === trap ? [[word.ar, word] as const] : []))).values()] })).filter(({ words }) => words.length)
  return (
    <div>
      <div className="livre-recit livre-debut mt-4">
        {done.text.map((paragraph) => (
          <p key={paragraph}>
            <Texte>{paragraph}</Texte>
          </p>
        ))}
      </div>
      <p className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => (telling ? stop() : void play(items.map((item, i) => track(item, `dictee/album/${i}`)), { series: 'dictee/histoire' }))} className={primaryButton}>
          {telling ? <Square size={16} aria-hidden fill="currentColor" /> : <Play size={18} aria-hidden fill="currentColor" />} {telling ? 'Arrêter' : done.whole}
        </button>
        <button type="button" onClick={onRestart} className={ghostButton}>
          <RotateCcw size={18} aria-hidden /> Refaire la dictée
        </button>
      </p>
      <section aria-labelledby="pieges-pris" className="card mt-7 p-4 sm:p-5">
        <h4 id="pieges-pris" className="text-xl font-semibold">
          <Texte>{fooled.length ? done.caught : 'Les quatre pièges'}</Texte>
        </h4>
        {fooled.length ? (
          <ul className="mt-3 space-y-4">
            {fooled.map(({ trap, words }) => (
              <li key={trap} className="flex gap-3">
                <Pastille trap={trap} className="mt-0.5 size-8 text-lg" />
                <div className="min-w-0 flex-1">
                  <p className="leading-snug">
                    <b className="font-display text-lg font-semibold">
                      <Texte>{traps[trap].name}</Texte>
                    </b>
                    <span className="block text-sm text-muted">
                      <Texte>{`${where ?? 'Son signet est tout en haut du livre'} : ${traps[trap].tab}`}</Texte>
                    </span>
                  </p>
                  <p className="mt-2 flex flex-wrap gap-2">
                    {words.map(({ ar, tr }) => (
                      <Phrase key={ar} say={{ ar, tr }} id={`dictee/revoir/${trap}/${ar}`} />
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 leading-relaxed">
            <Texte>{done.clear}</Texte>
          </p>
        )}
        {revoir && (
          <a href={revoir.href} className="mt-4 flex min-h-12 items-center justify-between gap-4 rounded-2xl border-2 border-line bg-card px-4 py-2 transition-colors hover:border-teal">
            <span className="leading-snug">Revoir les quatre pièges, et le clavier</span>
            <VersLaPorte door={revoir.door} />
          </a>
        )}
      </section>
    </div>
  )
}
