import { ArrowRight, Check, RotateCcw, Star, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { moveOn, play, prepare, sfx } from '../audio/soundEngine'
import { answerTrack, letterTrack, quizTrack, syllableTrack, wordTrack, type AudioTrack } from '../data/audioManifest'
import { allAdventures, iconOf, type Adventure, type Letter, type WordIcon } from '../data/adventures'
import { syllablesOf, type Syllable } from '../data/letters'
import type { Chapter, Question } from '../data/courses'
import { saveStars, useProgress } from '../lib/progress'
import { chapterHref } from '../lib/route'
import { Rich } from './Arabic'
import { Scene, WordPicture } from './Scene'
import { funButton, ghostButton, primaryButton, Stars } from './ui'

interface Choice {
  label: string
  icon?: WordIcon
  /** Ce qu'on entend en choisissant cette case. */
  sound?: AudioTrack
}

export interface Round {
  /** Une image à regarder avant de répondre. */
  picture?: ReactNode
  instruction: string
  /** Ce qu'il faut reconnaître : arabe ou texte riche ; vide si l'image suffit. */
  prompt: string
  choices: Choice[]
  answer: number
  /** Corrigé affiché aussitôt après la réponse. */
  explain: string
}

/** Mélange stable : même chapitre, même ordre, d'une visite à l'autre. */
function shuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items]
  let s = seed * 9301 + 49297
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280
    const j = Math.floor((s / 233280) * (i + 1))
    ;[copy[i], copy[j]] = [copy[j]!, copy[i]!]
  }
  return copy
}

function ask(instruction: string, prompt: string, right: Choice, wrong: Choice[], seed: number, explain: string): Round {
  const choices = shuffle([right, ...wrong.slice(0, 2)], seed)
  return { instruction, prompt, choices: choices.map((choice) => ({ ...choice, sound: choice.sound && quizTrack(choice.sound) })), answer: choices.indexOf(right), explain }
}

const syllableChoice = (letter: Letter, syllable: Syllable): Choice => ({ label: syllable.tr, sound: syllableTrack(letter, syllable) })

function adventureRounds(adventure: Adventure, content: Chapter): Round[] {
  const rounds: Round[] = []
  const seed = adventure.n
  // 1-2. Reconnaître deux syllabes du chapitre (une lettre différente si possible), ou deux mots à lire.
  const letters = shuffle(adventure.letters, seed)
  if (letters.length) {
    for (let k = 0; k < 2; k++) {
      const letter = letters[k % letters.length]!
      const syllables = shuffle(syllablesOf(letter), seed + k * 3)
      const item = syllables.find((syllable) => syllable.kind === (k ? 'courte' : 'longue'))!
      // Le premier piège est toujours la même voyelle, plus courte ou plus longue.
      const twin = syllables.find((other) => other.family === item.family && other.kind === (k ? 'longue' : 'courte'))!
      const wrong = [twin, ...syllables.filter((other) => other !== item && other !== twin)].map((other) => syllableChoice(letter, other))
      rounds.push(ask('Comment se lit cette syllabe ?', item.ar, syllableChoice(letter, item), wrong, seed + k + 1, `${item.ar} se lit « ${item.tr} » : ${item.look}, ${item.beats === 2 ? 'deux temps' : 'un temps'}.`))
    }
  } else {
    shuffle(adventure.reading, seed)
      .slice(0, 2)
      .forEach((item, k) => {
        const others = shuffle(
          adventure.reading.filter((other) => other.tr !== item.tr),
          seed + k,
        ).map((other) => ({ label: other.tr, sound: wordTrack(other) }))
        rounds.push(ask('Comment se lit ce mot ?', item.ar, { label: item.tr, sound: wordTrack(item) }, others, seed + k + 1, `${item.ar} se lit « ${item.tr} ».`))
      })
  }
  // 3. Associer le mot magique à son image.
  const icon = iconOf(adventure.word.fr)
  if (icon) {
    const others = [...new Set(allAdventures.map((door) => iconOf(door.word.fr)).filter((other): other is WordIcon => !!other && other !== icon))]
    rounds.push(
      ask(
        'Quelle image va avec le mot magique ?',
        adventure.word.ar,
        { label: adventure.word.fr, icon, sound: wordTrack(adventure.word) },
        shuffle(others, seed).map((other) => {
          const { word } = allAdventures.find((door) => iconOf(door.word.fr) === other)!
          return { label: word.fr, icon: other, sound: wordTrack(word) }
        }),
        seed + 7,
        `${adventure.word.ar} se lit « ${adventure.word.tr} » : ${adventure.word.fr}.`,
      ),
    )
  }
  // 4. Le nom de la lettre.
  const letter = adventure.letters[0]
  if (letter) {
    const names = allAdventures.flatMap((door) => door.letters).filter((other) => other.tr !== letter.tr)
    rounds.push(ask('Comment s’appelle cette lettre ?', letter.ar, { label: letter.tr, sound: letterTrack(letter) }, shuffle(names, seed + 3).map((other) => ({ label: other.tr, sound: letterTrack(other) })), seed + 5, `${letter.ar} s’appelle ${letter.tr}.`))
  }
  // 5. Révision : une syllabe d'une porte déjà passée, pour ne pas oublier.
  const before = allAdventures.filter((door) => door.n < adventure.n).flatMap((door) => door.letters)
  const old = shuffle(before, seed * 5)[0]
  if (old) {
    const item = shuffle(syllablesOf(old), seed)[0]!
    const others = shuffle(before.filter((other) => other !== old), seed + 9).map((other) => syllableChoice(other, syllablesOf(other).find((syllable) => syllable.file === item.file)!))
    const wrong = others.length ? others : syllablesOf(old).filter((other) => other !== item).map((other) => syllableChoice(old, other))
    rounds.push(ask('Tu t’en souviens ? Comment se lit cette syllabe ?', item.ar, syllableChoice(old, item), wrong, seed + 13, `${item.ar} se lit « ${item.tr} » : c’est ${old.tr}.`))
  }
  // 6. Une question du QCM validé du chapitre.
  const extra = content.quiz.find((question) => question.kind === 'lecture') ?? content.quiz[0]
  if (extra) rounds.push(fromQuiz(extra, seed + 11, content, true))
  return rounds
}

const QUIZ_INSTRUCTIONS: Record<Question['kind'], string> = {
  sens: 'Que veut dire ce mot ?',
  arabe: 'Comment le dit-on en arabe ?',
  lecture: 'Quel mot arabe se lit ainsi ?',
}

function fromQuiz(question: Question, seed: number, content: Chapter, door: boolean): Round {
  const choices = question.choices.map((label, i): Choice => ({ label, sound: answerTrack(content, question, i, door) }))
  const right = choices[question.answer]!
  const wrong = choices.filter((choice) => choice !== right)
  return ask(QUIZ_INSTRUCTIONS[question.kind], question.prompt, right, shuffle(wrong, seed), seed + 1, `${question.prompt} : ${right.label}`)
}

const starsFor = (score: number, total: number) => (score >= total ? 3 : score >= total - 1 ? 2 : score >= Math.ceil(total / 2) ? 1 : 0)

/** Le mini-jeu d'un chapitre écrit comme un livre : ses questions, son titre et l'image de fin. */
export interface StoryGame {
  title: string
  kicker: string
  rounds: Round[]
  /** Sans image, la porte s'ouvre. */
  picture?: ReactNode
}

/** Mini-jeu de fin de chapitre : 3 à 6 questions rapides pour gagner des étoiles. */
export function MiniGame({ course, chapter, adventure, content, next, story }: { course: string; chapter: number; adventure?: Adventure; content: Chapter; next?: number; story?: StoryGame }) {
  const [all] = useState(() => story?.rounds ?? (adventure ? adventureRounds(adventure, content) : shuffle(content.quiz, chapter).slice(0, 4).map((question, i) => fromQuiz(question, chapter + i, content, false))))
  /** Questions de la partie : toutes, ou seulement celles à refaire. */
  const [rounds, setRounds] = useState(all)
  const [missed, setMissed] = useState<Round[]>([])
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [game, setGame] = useState(0)
  const best = useProgress().stars[`${course}/${chapter}`] ?? 0
  const round = rounds[index]
  useEffect(() => prepare(round?.choices.map((choice) => choice.sound) ?? []), [round])
  if (all.length < 3) return null

  const restart = (next = all) => {
    setRounds(next)
    setMissed([])
    setIndex(0)
    setPicked(null)
    setScore(0)
    setGame(game + 1)
  }

  return (
    <section id="jeu" tabIndex={-1} aria-labelledby="jeu-titre" className="scroll-mt-28 outline-none">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="kicker">{story?.kicker ?? 'Étape 4 · Mini-exercice'}</p>
          <h2 id="jeu-titre" className="text-3xl font-semibold md:text-4xl">
            {story?.title ?? 'Gagne tes étoiles !'}
          </h2>
        </div>
        <span className="flex items-center gap-2 font-display font-semibold text-muted">
          Ton record <Stars count={best} />
        </span>
      </div>

      {round ? (
        <div key={`${game}-${index}`} className="card mt-6 p-6 md:p-8">
          <div className={`flex items-center justify-between gap-3 ${story ? 'flex-wrap' : ''}`}>
            <p className="font-display text-lg font-semibold">{round.instruction}</p>
            <ol className={`flex gap-1.5 ${story ? 'min-w-0' : ''}`} aria-label={`Question ${index + 1} sur ${rounds.length}`}>
              {rounds.map((_, i) => (
                <li key={i} className={`h-3 w-6 rounded-full ${i < index ? 'bg-garden' : i === index ? 'bg-mango' : 'bg-sand'}`} />
              ))}
            </ol>
          </div>
          {round.picture && <div className="pop mt-5 flex justify-center">{round.picture}</div>}
          {round.prompt ? (
            <p className={`pop my-6 text-center ${story && (story.picture || round.prompt.includes(' ')) ? 'text-3xl' : 'text-5xl md:text-6xl'}`}>
              <Rich alwaysVowelled>{round.prompt}</Rich>
            </p>
          ) : (
            <div className="h-5" />
          )}
          <div className="grid gap-3 sm:grid-cols-3">
            {round.choices.map((choice, i) => {
              const state =
                picked === null
                  ? 'border-line hover:-translate-y-1 hover:border-teal'
                  : i === round.answer
                    ? 'border-garden bg-garden/12'
                    : i === picked
                      ? 'wiggle border-rose bg-rose/10'
                      : 'border-line opacity-50'
              return (
                <button
                  key={i}
                  type="button"
                  aria-disabled={picked !== null && !choice.sound}
                  onClick={() => {
                    // Choisir une case, c'est l'entendre aussitôt ; la réponse donnée, on peut toucher chaque case pour comparer.
                    const right = picked === null && i === round.answer
                    if (choice.sound) void play(choice.sound, { quiet: picked === null, finale: right ? 'success' : undefined })
                    else if (right) sfx('success')
                    if (picked !== null) return
                    setPicked(i)
                    if (right) setScore(score + 1)
                    else setMissed([...missed, round])
                  }}
                  aria-label={choice.icon ? choice.label : undefined}
                  className={`relative flex min-h-20 flex-col items-center justify-center gap-1 rounded-3xl border-4 bg-card px-4 py-3 font-display text-xl font-semibold transition ${state}`}
                >
                  {choice.icon ? <WordPicture icon={choice.icon} className="size-20" /> : <Rich alwaysVowelled>{choice.label}</Rich>}
                  {picked !== null && i === round.answer && <Check className="absolute top-2 right-2 text-garden" aria-label="bonne réponse" strokeWidth={3} />}
                  {picked === i && i !== round.answer && <X className="absolute top-2 right-2 text-rose" aria-label="ta réponse" strokeWidth={3} />}
                </button>
              )
            })}
          </div>
          <div className="mt-6 flex min-h-12 flex-wrap items-center justify-between gap-3">
            <p role="status" className="font-display text-lg font-semibold">
              {picked !== null && (picked === round.answer ? '🎉 Bravo !' : 'Presque ! La bonne réponse est en vert.')}
              {picked !== null && (
                <span className="block text-base font-medium text-muted">
                  <Rich alwaysVowelled>{round.explain}</Rich>
                </span>
              )}
            </p>
            {picked !== null && (
              <button
                type="button"
                className={primaryButton}
                onClick={() => {
                  moveOn()
                  // Refaire ses erreurs entraîne, mais seule la partie complète donne des étoiles.
                  if (index + 1 === rounds.length && rounds === all) saveStars(course, chapter, starsFor(score, rounds.length))
                  setIndex(index + 1)
                  setPicked(null)
                }}
              >
                {index + 1 === rounds.length ? 'Voir mes étoiles' : 'Question suivante'}
                <ArrowRight size={18} aria-hidden />
              </button>
            )}
          </div>
        </div>
      ) : (
        <Result score={score} total={rounds.length} missed={missed.length} full={rounds === all} onRestart={() => restart()} onRedo={() => restart(missed)} course={course} next={next} door={story ? !story.picture : adventure !== undefined} theme={chapter} picture={story?.picture} />
      )}
    </section>
  )
}

function Result({ score, total, missed, full, onRestart, onRedo, course, next, door, theme, picture }: { score: number; total: number; missed: number; full: boolean; onRestart: () => void; onRedo: () => void; course: string; next?: number; door: boolean; theme: number; picture?: ReactNode }) {
  const stars = full ? starsFor(score, total) : 0
  const open = stars >= 2
  // Étoiles gagnées : petit arpège, une fois à l'affichage du résultat.
  useEffect(() => {
    if (stars > 0) sfx('reward')
  }, [stars])
  return (
    <div className="card mt-6 grid overflow-hidden p-0 md:grid-cols-2" role="status">
      {picture ?? <Scene theme={theme} plan="porte" open={open} className="aspect-[16/10] md:aspect-auto md:min-h-72" />}
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className={`flex gap-2 ${full ? '' : 'hidden'}`}>
          {[0, 1, 2].map((i) => (
            <Star key={i} size={52} aria-hidden className={`pop ${i < stars ? 'fill-sun text-sun' : 'text-line'}`} style={{ animationDelay: `${i * 180}ms` }} />
          ))}
        </div>
        <p className="mt-3 font-display text-3xl font-semibold">
          {score} / {total}
        </p>
        <p className="mt-1 text-lg font-semibold text-muted">
          {!full ? (missed ? 'Encore un essai sur celles qui restent.' : 'Tes erreurs sont corrigées. Rejoue pour gagner tes étoiles !') : stars === 3 ? (picture ? 'Parfait ! Chapitre réussi.' : 'Parfait ! La porte est grande ouverte.') : open ? (door ? 'Bravo, la porte s’ouvre !' : 'Bravo, chapitre réussi !') : picture ? 'Encore un petit effort : rejoue pour gagner tes étoiles.' : 'Encore un petit effort : rejoue pour ouvrir la porte.'}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {missed > 0 && (
            <button type="button" onClick={onRedo} className={primaryButton}>
              Refaire mes erreurs ({missed})
            </button>
          )}
          <button type="button" onClick={onRestart} className={ghostButton}>
            <RotateCcw size={18} aria-hidden />
            Rejouer
          </button>
          {open && next !== undefined && (
            <a href={chapterHref(course, next)} className={funButton}>
              {door ? 'Porte suivante' : 'Chapitre suivant'}
              <ArrowRight size={18} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
