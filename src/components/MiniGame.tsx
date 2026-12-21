import { ArrowRight, Check, RotateCcw, Star, X } from 'lucide-react'
import { useState } from 'react'
import { allAdventures, iconOf, vowelCard, type Adventure, type WordIcon } from '../data/adventures'
import type { Question } from '../data/courses'
import { saveStars, useProgress } from '../lib/progress'
import { chapterHref } from '../lib/route'
import { Rich } from './Arabic'
import { Scene, WordPicture } from './Scene'
import { funButton, ghostButton, primaryButton, Stars } from './ui'

interface Choice {
  label: string
  icon?: WordIcon
}

interface Round {
  instruction: string
  /** Ce qu'il faut reconnaître : arabe ou texte riche. */
  prompt: string
  choices: Choice[]
  answer: number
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

function ask(instruction: string, prompt: string, right: Choice, wrong: Choice[], seed: number): Round {
  const choices = shuffle([right, ...wrong.slice(0, 2)], seed)
  return { instruction, prompt, choices, answer: choices.indexOf(right) }
}

function adventureRounds(adventure: Adventure, quiz: Question[]): Round[] {
  const rounds: Round[] = []
  const seed = adventure.n
  const items = adventure.workshop?.items ?? []
  // 1-2. Reconnaître la voyelle (ou le mot) : trois lectures proches.
  shuffle(items, seed)
    .slice(0, 2)
    .forEach((item, k) => {
      const others = shuffle(
        items.filter((other) => other.tr !== item.tr),
        seed + k,
      ).map((other) => ({ label: other.tr }))
      const card = vowelCard(item)
      rounds.push(ask(card ? 'Quelle voyelle entends-tu avec cette lettre ?' : 'Comment se lit ce mot ?', item.ar, { label: item.tr }, others, seed + k + 1))
    })
  // 3. Associer le mot magique à son image.
  const icon = iconOf(adventure.word.fr)
  if (icon) {
    const others = [...new Set(allAdventures.map((door) => iconOf(door.word.fr)).filter((other): other is WordIcon => !!other && other !== icon))]
    rounds.push(
      ask(
        'Quelle image va avec le mot magique ?',
        adventure.word.ar,
        { label: adventure.word.fr, icon },
        shuffle(others, seed).map((other) => ({ label: allAdventures.find((door) => iconOf(door.word.fr) === other)!.word.fr, icon: other })),
        seed + 7,
      ),
    )
  }
  // 4. Le nom de la lettre.
  const letter = adventure.letters[0]
  if (letter) {
    const names = allAdventures.flatMap((door) => door.letters).filter((other) => other.tr !== letter.tr)
    rounds.push(ask('Comment s’appelle cette lettre ?', letter.ar, { label: letter.tr }, shuffle(names, seed + 3).map((other) => ({ label: other.tr })), seed + 5))
  }
  // 5. Une question du QCM validé du chapitre.
  const extra = quiz.find((question) => question.kind === 'lecture') ?? quiz[0]
  if (extra) rounds.push(fromQuiz(extra, seed + 11))
  return rounds.slice(0, 5)
}

const QUIZ_INSTRUCTIONS: Record<Question['kind'], string> = {
  sens: 'Que veut dire ce mot ?',
  arabe: 'Comment le dit-on en arabe ?',
  lecture: 'Quel mot arabe se lit ainsi ?',
}

function fromQuiz(question: Question, seed: number): Round {
  const right = question.choices[question.answer]!
  const wrong = question.choices.filter((_, i) => i !== question.answer).map((label) => ({ label }))
  return ask(QUIZ_INSTRUCTIONS[question.kind], question.prompt, { label: right }, shuffle(wrong, seed), seed + 1)
}

const starsFor = (score: number, total: number) => (score >= total ? 3 : score >= total - 1 ? 2 : score >= Math.ceil(total / 2) ? 1 : 0)

/** Mini-jeu de fin de chapitre : 3 à 5 questions rapides pour gagner des étoiles. */
export function MiniGame({ course, chapter, adventure, quiz, next }: { course: string; chapter: number; adventure?: Adventure; quiz: Question[]; next?: number }) {
  const [rounds] = useState(() => (adventure ? adventureRounds(adventure, quiz) : shuffle(quiz, chapter).slice(0, 4).map((question, i) => fromQuiz(question, chapter + i))))
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [game, setGame] = useState(0)
  const best = useProgress().stars[`${course}/${chapter}`] ?? 0
  if (rounds.length < 3) return null
  const round = rounds[index]

  const restart = () => {
    setIndex(0)
    setPicked(null)
    setScore(0)
    setGame(game + 1)
  }

  return (
    <section id="jeu" tabIndex={-1} aria-labelledby="jeu-titre" className="scroll-mt-28 outline-none">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-display text-sm font-semibold tracking-wide text-mango uppercase">Mini-jeu</p>
          <h2 id="jeu-titre" className="text-3xl font-semibold md:text-4xl">
            Gagne tes étoiles !
          </h2>
        </div>
        <span className="flex items-center gap-2 font-display font-semibold text-muted">
          Ton record <Stars count={best} />
        </span>
      </div>

      {round ? (
        <div key={`${game}-${index}`} className="card mt-6 p-6 md:p-8">
          <div className="flex items-center justify-between gap-3">
            <p className="font-display text-lg font-semibold">{round.instruction}</p>
            <ol className="flex gap-1.5" aria-label={`Question ${index + 1} sur ${rounds.length}`}>
              {rounds.map((_, i) => (
                <li key={i} className={`h-3 w-6 rounded-full ${i < index ? 'bg-garden' : i === index ? 'bg-mango' : 'bg-sand'}`} />
              ))}
            </ol>
          </div>
          <p className="pop my-6 text-center text-5xl md:text-6xl">
            <Rich alwaysVowelled>{round.prompt}</Rich>
          </p>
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
                  aria-disabled={picked !== null}
                  onClick={() => {
                    if (picked !== null) return
                    setPicked(i)
                    if (i === round.answer) setScore(score + 1)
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
            </p>
            {picked !== null && (
              <button
                type="button"
                className={primaryButton}
                onClick={() => {
                  if (index + 1 === rounds.length) saveStars(course, chapter, starsFor(score, rounds.length))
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
        <Result score={score} total={rounds.length} onRestart={restart} course={course} next={next} adventure={adventure !== undefined} />
      )}
    </section>
  )
}

function Result({ score, total, onRestart, course, next, adventure }: { score: number; total: number; onRestart: () => void; course: string; next?: number; adventure: boolean }) {
  const stars = starsFor(score, total)
  const open = stars >= 2
  return (
    <div className="card mt-6 grid overflow-hidden p-0 md:grid-cols-2" role="status">
      <Scene plan="porte" open={open} className="aspect-[16/10] md:aspect-auto md:min-h-72" />
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <Star key={i} size={52} aria-hidden className={`pop ${i < stars ? 'fill-sun text-sun' : 'text-line'}`} style={{ animationDelay: `${i * 180}ms` }} />
          ))}
        </div>
        <p className="mt-3 font-display text-3xl font-semibold">
          {score} / {total}
        </p>
        <p className="mt-1 text-lg font-semibold text-muted">
          {stars === 3 ? 'Parfait ! La porte est grande ouverte.' : open ? (adventure ? 'Bravo, la porte s’ouvre !' : 'Bravo, chapitre réussi !') : 'Encore un petit effort : rejoue pour ouvrir la porte.'}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={onRestart} className={ghostButton}>
            <RotateCcw size={18} aria-hidden />
            Rejouer
          </button>
          {open && next !== undefined && (
            <a href={chapterHref(course, next)} className={funButton}>
              {adventure ? 'Porte suivante' : 'Chapitre suivant'}
              <ArrowRight size={18} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
