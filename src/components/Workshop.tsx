import { Check, DoorOpen, Repeat, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { play, sfx } from '../audio/soundEngine'
import { useSoundState } from '../audio/useAudio'
import { letterTrack, syllableTrack, wordTrack, type AudioTrack } from '../data/audioManifest'
import { allAdventures, familyColor, iconOf, workshopKind, type Adventure, type FormPlace, type Letter, type Word } from '../data/adventures'
import { closeSounds, isHeavy, onTatweel, PHONETICS, sistersOf, syllablesOf, VOWEL_GROUPS, type Syllable } from '../data/letters'
import { goToSection } from '../lib/route'
import { useProgress } from '../lib/progress'
import { Rich } from './Arabic'
import { LetterTrace } from './LetterTrace'
import { RepeatBar } from './RepeatBar'
import { ListenButton } from './ListenButton'
import { Scene, WordPicture } from './Scene'
import { funButton } from './ui'

/** Les cinq étapes d'une lettre : une carte touchée dans chacune suffit pour ouvrir la porte. */
const STEPS = ['courte', 'longue', 'tanwin', 'forme', 'mot'] as const
type Step = (typeof STEPS)[number]

const PLACES: Record<FormPlace, string> = { isolee: 'Toute seule', debut: 'Au début', milieu: 'Au milieu', fin: 'À la fin' }

const readingKey = (word: Word) => `lecture/${word.ar}`

/** Atelier d'une porte : chaque lettre avec ses voyelles, ses formes et ses mots, ou la lecture de mots. */
export function Workshop({ adventure }: { adventure: Adventure }) {
  const lecture = workshopKind(adventure) === 'lecture'
  const { letters, reading, word } = adventure
  const [current, setCurrent] = useState(0)
  /** Cartes touchées, sous la forme `lettre/étape/carte`. */
  const [seen, setSeen] = useState<ReadonlySet<string>>(new Set())
  const [open, setOpen] = useState(false)
  const reveal = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(reveal.current), [])

  const touch = (key: string, tracks: AudioTrack | AudioTrack[]) => {
    setSeen((all) => new Set(all).add(key))
    sfx('tap')
    void play(tracks)
  }
  const stepDone = (letter: Letter, step: Step) => [...seen].some((key) => key.startsWith(`${letter.ar}/${step}/`))
  const stepsOf = (letter: Letter) => STEPS.filter((step) => stepDone(letter, step)).length

  const total = lecture ? reading.length : letters.length * STEPS.length
  const done = lecture ? reading.filter((item) => seen.has(readingKey(item))).length : letters.reduce((sum, letter) => sum + stepsOf(letter), 0)
  const ready = done >= total
  const icon = iconOf(word.fr)
  const letter = letters[current]

  const openDoor = () => {
    setOpen(true)
    sfx('reward')
    reveal.current = setTimeout(() => void play(wordTrack(word)), 650)
  }
  const onTabKey = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = (current + step + letters.length) % letters.length
    setCurrent(next)
    document.getElementById(`lettre-${next}`)?.focus()
  }

  return (
    <section id="atelier" tabIndex={-1} aria-labelledby="atelier-titre" className="scroll-mt-28 outline-none">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="kicker">Étape 2 · {lecture ? 'Atelier de lecture' : 'Atelier des lettres'}</p>
          <h2 id="atelier-titre" className="text-3xl font-semibold md:text-4xl">
            {lecture ? 'Touche chaque mot et lis-le à voix haute !' : 'Écoute, compare et ouvre la porte !'}
          </h2>
        </div>
        <p className="rounded-full bg-sand px-4 py-2 font-display font-semibold">
          {done} / {total} étapes
        </p>
      </div>

      {letters.length > 1 && (
        <div role="tablist" aria-label="Les lettres de la porte" onKeyDown={onTabKey} className="mt-6 flex flex-wrap gap-3">
          {letters.map((item, i) => (
            <button
              key={item.ar}
              id={`lettre-${i}`}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-controls="atelier-lettre"
              tabIndex={i === current ? 0 : -1}
              onClick={() => {
                setCurrent(i)
                sfx('tap')
                void play(letterTrack(item))
              }}
              className={`flex min-h-16 items-center gap-3 rounded-3xl border-4 px-5 transition-transform hover:-translate-y-0.5 ${i === current ? 'border-teal bg-teal/10' : 'border-line bg-card'}`}
            >
              <span lang="ar" dir="rtl" className="text-4xl leading-[1.6]!">
                {item.ar}
              </span>
              <span className="text-left font-display font-semibold">
                {item.tr}
                <span className="block text-xs text-muted">
                  {stepsOf(item)} / {STEPS.length}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      {letter && (
        <div id="atelier-lettre" role={letters.length > 1 ? 'tabpanel' : undefined} aria-labelledby={letters.length > 1 ? `lettre-${current}` : undefined}>
          <LetterLab key={letter.ar} letter={letter} seen={seen} onTouch={touch} />
        </div>
      )}
      {lecture && (
        <Block title="Les mots à lire" hint="Touche un mot pour l’entendre">
          <RepeatBar id="lecture" groups={[reading.map(wordTrack)]} className="mb-4" />
          <Words words={reading} seen={seen} keyOf={readingKey} onTouch={touch} />
        </Block>
      )}

      <div className="card mt-8 grid items-center gap-6 overflow-hidden p-0 md:grid-cols-[1fr_1.1fr]">
        <Scene theme={adventure.n} plan="porte" open={open} className="aspect-[16/10] w-full md:h-full" />
        <div className="p-6 md:p-8">
          {open ? (
            <div className="pop">
              <p className="flex items-center gap-2 font-display text-xl font-semibold text-garden">
                <Sparkles aria-hidden /> Bravo, la porte s’ouvre !
              </p>
              <div className="mt-3 flex items-center gap-4">
                {icon && <WordPicture icon={icon} className="size-20 shrink-0" />}
                <div>
                  <p lang="ar" dir="rtl" className="text-5xl leading-[1.8]!">
                    {word.ar}
                  </p>
                  <p className="font-semibold text-muted">
                    <i>{word.tr}</i> : « {word.fr} »
                  </p>
                  <ListenButton track={wordTrack(word)} label="Écouter le mot" className="mt-2" />
                </div>
              </div>
              <button type="button" onClick={() => goToSection('jeu')} className={`${funButton} mt-5`}>
                Gagner mes étoiles
              </button>
            </div>
          ) : (
            <>
              <p className="font-display text-xl font-semibold">Le mot magique est derrière la porte…</p>
              <p className="mt-2 text-muted">
                {ready
                  ? 'Tu as tout essayé : ouvre la porte !'
                  : lecture
                    ? 'Touche tous les mots pour l’ouvrir.'
                    : `Pour ${letters.length > 1 ? 'chaque lettre' : 'la lettre'}, touche au moins une voyelle courte, une longue, un tanwîn, une forme et un mot.`}
              </p>
              <button type="button" disabled={!ready} onClick={openDoor} className={`${funButton} mt-5 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none`}>
                <DoorOpen size={20} aria-hidden />
                Ouvrir la porte
              </button>
            </>
          )}
        </div>
      </div>

      {adventure.notions.map((notion) => (
        <aside key={notion.title} className="card mt-6 flex flex-wrap items-center gap-5 border-sun/50 bg-sun/8 p-6">
          <span lang="ar" dir="rtl" className="text-5xl leading-[1.8]!">
            {notion.items.map((item) => item.ar).join(' ')}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm font-semibold tracking-wide text-sun uppercase">Le petit secret · {notion.title}</p>
            <p className="mt-1 text-lg font-semibold">{notion.text}</p>
            <p className="text-muted italic">{notion.items.map((item) => item.tr).join(', ')}</p>
          </div>
          {notion.items[0] && <ListenButton track={wordTrack(notion.items[0])} />}
        </aside>
      ))}
    </section>
  )
}

interface LabProps {
  seen: ReadonlySet<string>
  onTouch: (key: string, tracks: AudioTrack | AudioTrack[]) => void
}

/** Lettres au son proche déjà rencontrées : une porte ne compare jamais avec une lettre à venir. */
function closeLetters(letter: Letter): Letter[] {
  const met = allAdventures.slice(0, allAdventures.findIndex((door) => door.letters.some((item) => item.ar === letter.ar)) + 1).flatMap((door) => door.letters)
  return closeSounds(letter.ar).flatMap((ar) => met.filter((item) => item.ar === ar))
}

/** L'atelier complet d'une lettre, le même pour toutes : voyelles, tanwîn, formes et mots. */
export function LetterLab({ letter, seen, onTouch }: LabProps & { letter: Letter }) {
  const syllables = syllablesOf(letter)
  const [selected, setSelected] = useState(0)
  const phonetics = PHONETICS[letter.ar]!
  const sisters = sistersOf(letter.ar)
  const close = closeLetters(letter)
  const key = (step: Step, id: string) => `${letter.ar}/${step}/${id}`
  const pick = (index: number) => {
    const syllable = syllables[index]!
    setSelected(index)
    onTouch(key(syllable.kind, syllable.file), syllableTrack(letter, syllable))
  }
  return (
    <div data-letter={letter.ar}>
      <div className="card mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 p-5">
        <span lang="ar" dir="rtl" className="text-7xl leading-[1.5]! text-teal-deep night:text-teal">
          {letter.ar}
        </span>
        <div className="min-w-52 flex-1">
          <p className="font-display text-2xl font-semibold">{letter.tr}</p>
          <p className="font-semibold text-muted">{phonetics.makhraj}</p>
          {phonetics.heavy && (
            <p className="mt-1 text-sm font-semibold text-sun">{phonetics.heavy === 'toujours' ? 'Lettre emphatique : on remplit la bouche.' : 'Bouche pleine avec a et u, légère avec i.'}</p>
          )}
        </div>
        {sisters.length > 0 && (
          <div className="rounded-2xl bg-sand px-4 py-2 text-center">
            <p className="text-xs font-bold tracking-wide text-muted uppercase">Ses sœurs : regarde les points</p>
            <p lang="ar" dir="rtl" className="text-4xl leading-[1.6]!">
              {sisters.join('  ')}
            </p>
          </div>
        )}
        <ListenButton track={letterTrack(letter)} label="Écouter son nom" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <RepeatBar id={`syllabes:${letter.ar}`} groups={VOWEL_GROUPS.map(({ kind }) => syllables.filter((item) => item.kind === kind).map((item) => syllableTrack(letter, item)))} />
          {VOWEL_GROUPS.map((group) => (
            <div key={group.kind} data-group={group.kind}>
              <h3 className="mb-2 flex flex-wrap items-baseline gap-x-3 font-display text-lg font-semibold">
                {group.label}
                <span className="text-sm font-medium text-muted">{group.hint}</span>
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {syllables.map(
                  (syllable, i) =>
                    syllable.kind === group.kind && (
                      <Tile
                        key={syllable.file}
                        id={syllable.file}
                        ar={syllable.ar}
                        tr={syllable.tr}
                        track={syllableTrack(letter, syllable)}
                        active={i === selected}
                        seen={seen.has(key(syllable.kind, syllable.file))}
                        tint={familyColor[syllable.family]}
                        onClick={() => pick(i)}
                      />
                    ),
                )}
              </div>
            </div>
          ))}
        </div>
        <Fiche letter={letter} syllables={syllables} selected={selected} />
      </div>

      {close.length > 0 && (
        <Block title="Ne confonds pas !" hint="Écoute les deux sons à la suite, puis répète" group="proches">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {close.map((other) => {
              const pair = [letter, other].map((item) => ({ item, syllable: syllablesOf(item)[0]! }))
              return (
                <button
                  key={other.ar}
                  type="button"
                  data-card={other.ar}
                  aria-label={`Comparer ${letter.tr} et ${other.tr}`}
                  onClick={() => void play(pair.map(({ item, syllable }) => syllableTrack(item, syllable)))}
                  className="flex items-center justify-around rounded-3xl border-4 border-line bg-card px-3 py-3 transition-transform hover:-translate-y-1 hover:border-teal active:scale-95"
                >
                  {pair.map(({ item, syllable }) => (
                    <span key={item.ar} className="text-center">
                      <span lang="ar" dir="rtl" className="block text-4xl leading-[1.7]!">
                        {syllable.ar}
                      </span>
                      <span className="text-sm font-semibold text-muted">
                        {item.tr} · {syllable.tr}
                      </span>
                    </span>
                  ))}
                </button>
              )
            })}
          </div>
        </Block>
      )}

      <Block title="Ses formes dans un mot" hint="La lettre change selon sa place" group="formes">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {letter.forms.map((form) => (
            <button
              key={form.place}
              type="button"
              data-card={form.place}
              onClick={() => onTouch(key('forme', form.place), form.word ? wordTrack(form.word) : letterTrack(letter))}
              className="relative rounded-3xl border-4 border-line bg-card px-3 pt-3 pb-4 text-center transition-transform hover:-translate-y-1 hover:border-teal active:scale-95"
            >
              <span className="font-display text-sm font-semibold text-muted">{PLACES[form.place]}</span>
              <span lang="ar" dir="rtl" className="block text-5xl leading-[1.8]!">
                {form.ar}
              </span>
              {form.word ? (
                <span className="block text-sm font-semibold">
                  <span lang="ar" dir="rtl" className="text-2xl leading-[1.6]!">
                    {form.word.ar}
                  </span>
                  <Translit>{form.word.tr}</Translit>
                </span>
              ) : (
                <span className="text-sm font-semibold text-muted">{letter.tr}</span>
              )}
              {seen.has(key('forme', form.place)) && <Seen />}
            </button>
          ))}
        </div>
        {letter.ar === 'ء' && (
          <p className="mt-3 font-semibold text-muted">
            <Rich alwaysVowelled>Au milieu ou à la fin, la hamza peut aussi s’asseoir sur un wâw ؤ ou un yâʾ sans points ئ.</Rich>
          </p>
        )}
      </Block>

      <Block title="J’écris la lettre" hint="Suis le modèle avec le doigt ou la souris, de droite à gauche" group="ecriture">
        <LetterTrace forms={letter.forms.map((form) => ({ label: PLACES[form.place], ar: form.ar }))} />
      </Block>

      <Block title="Des mots à lire" hint="Touche un mot pour l’entendre" group="mots">
        <Words words={letter.words} seen={seen} keyOf={(word) => key('mot', word.ar)} onTouch={onTouch} />
      </Block>
    </div>
  )
}

function Block({ title, hint, group, children }: { title: string; hint: string; group?: string; children: ReactNode }) {
  return (
    <div className="mt-8" data-group={group}>
      <h3 className="mb-3 flex flex-wrap items-baseline gap-x-3 font-display text-lg font-semibold">
        {title}
        <span className="text-sm font-medium text-muted">{hint}</span>
      </h3>
      {children}
    </div>
  )
}

const Seen = () => (
  <span className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full bg-teal text-white night:text-page">
    <Check size={14} strokeWidth={3} aria-hidden />
    <span className="sr-only">déjà touchée</span>
  </span>
)

/** Translittération, masquée par le réglage du lecteur. */
function Translit({ children }: { children: string }) {
  return useProgress().translit ? <span className="block text-sm font-semibold text-muted italic">{children}</span> : null
}

/** Carte dont le bord s'anime tant que sa piste se lit. */
function useLive(track: AudioTrack) {
  const { id, status } = useSoundState()
  return id === track.id && (status === 'playing' || status === 'loading')
}

function Tile({ id, ar, tr, track, active, seen, tint, onClick }: { id: string; ar: string; tr: string; track: AudioTrack; active: boolean; seen: boolean; tint: string; onClick: () => void }) {
  const live = useLive(track)
  return (
    <button
      type="button"
      data-card={id}
      onClick={onClick}
      aria-pressed={active}
      aria-label={`${ar}, se lit ${tr}`}
      className={`relative grid min-h-24 place-items-center rounded-3xl border-4 bg-card transition-transform hover:-translate-y-1 active:scale-95 ${active ? 'scale-105 shadow-lg' : 'soft-shadow'} ${live ? 'sounding' : ''}`}
      style={{ borderColor: active || live ? tint : 'var(--line)' }}
    >
      <span lang="ar" dir="rtl" className="text-5xl leading-[1.7]!" style={{ color: active ? tint : undefined }}>
        {ar}
      </span>
      {seen && <Seen />}
    </button>
  )
}

function Words({ words, seen, keyOf, onTouch }: LabProps & { words: Word[]; keyOf: (word: Word) => string }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {words.map((word) => (
        <WordCard key={word.ar} word={word} seen={seen.has(keyOf(word))} onClick={() => onTouch(keyOf(word), wordTrack(word))} />
      ))}
    </div>
  )
}

function WordCard({ word, seen, onClick }: { word: Word; seen: boolean; onClick: () => void }) {
  const live = useLive(wordTrack(word))
  return (
    <button
      type="button"
      data-card={word.tr}
      onClick={onClick}
      className={`relative rounded-3xl border-4 bg-card px-3 py-3 text-center transition-transform hover:-translate-y-1 hover:border-teal active:scale-95 ${live ? 'sounding border-mango' : 'border-line'}`}
    >
      <span lang="ar" dir="rtl" className="block text-4xl leading-[1.8]!">
        {word.ar}
      </span>
      <Translit>{word.tr}</Translit>
      {word.fr && <span className="block text-sm font-semibold">{word.fr}</span>}
      {seen && <Seen />}
    </button>
  )
}

function Fiche({ letter, syllables, selected }: { letter: Letter; syllables: Syllable[]; selected: number }) {
  const syllable = syllables[selected]!
  const tint = familyColor[syllable.family]
  const track = syllableTrack(letter, syllable)
  // La courte et la longue de la même famille, pour les comparer à l'oreille.
  const pair = syllables.filter((item) => item.family === syllable.family && item.kind !== 'tanwin')
  return (
    <div key={syllable.file} className="pop card flex flex-col items-center p-6 text-center lg:sticky lg:top-28 lg:self-start" aria-live="polite" style={{ borderColor: tint }}>
      <p className="font-display text-sm font-semibold tracking-wide uppercase" style={{ color: tint }}>
        {{ courte: 'Voyelle courte', longue: 'Voyelle longue', tanwin: 'Tanwîn' }[syllable.kind]}
      </p>
      <span lang="ar" dir="rtl" className="text-8xl leading-[1.8]!" style={{ color: tint }}>
        {syllable.ar}
      </span>
      <p className="font-display text-4xl font-semibold">« {syllable.tr} »</p>
      <ListenButton track={track} className="mt-3" />

      {syllable.kind !== 'tanwin' && (
        <div className="mt-4 w-full rounded-2xl bg-sand px-4 py-3">
          {pair.map((item) => (
            <div key={item.file} className="flex items-center gap-3 py-0.5">
              <span lang="ar" dir="rtl" className="w-12 text-2xl leading-[1.6]!">
                {item.ar}
              </span>
              <span aria-hidden className="h-3 rounded-full" style={{ width: item.beats === 2 ? '55%' : '27.5%', background: tint, opacity: item === syllable ? 1 : 0.45 }} />
              <span className="text-xs font-bold text-muted">{item.beats === 2 ? '2 temps' : '1 temps'}</span>
            </div>
          ))}
          <button type="button" onClick={() => void play(pair.map((item) => syllableTrack(letter, item)))} className="mt-2 inline-flex min-h-10 items-center gap-2 font-display text-sm font-semibold text-teal-deep night:text-teal">
            <Repeat size={16} aria-hidden /> Comparer courte et longue
          </button>
        </div>
      )}

      <dl className="mt-4 w-full space-y-2 text-left">
        <div className="rounded-2xl bg-sand px-4 py-2">
          <dt className="text-xs font-bold tracking-wide text-muted uppercase">Le signe</dt>
          <dd className="flex items-center justify-between font-display text-lg font-semibold">
            {syllable.sign}
            <span lang="ar" dir="rtl" className="text-2xl leading-[1.6]!">
              {onTatweel(syllable)}
            </span>
          </dd>
        </div>
        <div className="rounded-2xl bg-sand px-4 py-2">
          <dt className="text-xs font-bold tracking-wide text-muted uppercase">Je le reconnais</dt>
          <dd className="font-semibold">
            <Rich alwaysVowelled>{syllable.look}</Rich>
          </dd>
        </div>
        {isHeavy(letter.ar, syllable.family) && (
          <div className="rounded-2xl bg-sun/12 px-4 py-2 font-semibold">
            <dt className="sr-only">Prononciation</dt>
            <dd>Bouche pleine : le son est grave.</dd>
          </div>
        )}
      </dl>
    </div>
  )
}
