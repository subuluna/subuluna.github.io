import { Check, RotateCcw, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { moveOn, play, prepare } from '../audio/soundEngine'
import type { Glyph } from '../data/adventures'
import { answerTrack, quizTrack, type AudioTrack } from '../data/audioManifest'
import type { Chapter, Flashcard, Question } from '../data/courses'
import { saveScore, useProgress } from '../lib/progress'
import { plural } from '../lib/text'
import { Arabic, Rich } from './Arabic'
import { Chip, ghostButton, primaryButton } from './ui'

const panel = 'flex min-h-80 flex-col rounded-3xl border-2 border-line bg-card p-6 md:p-8'

type Content = Pick<Chapter, 'cards' | 'quiz' | 'examples' | 'vocabulary'>
/** Le chapitre a une porte ; si elle est écrite comme un livre, voici le son de chacun de ses mots. */
type Door = boolean | ((item: Glyph) => AudioTrack)

/** À monter avec une `key` par chapitre : tout l'état repart alors de zéro. */
export function Review({ course, chapter, content, door }: { course: string; chapter: number; content: Content; door: Door }) {
  const { cards, quiz } = content
  const [tab, setTab] = useState<'quiz' | 'cards'>(quiz.length ? 'quiz' : 'cards')
  const [round, setRound] = useState(0)
  const best = useProgress().best[`${course}/${chapter}`]
  if (!cards.length && !quiz.length) return null
  const restart = () => setRound(round + 1)
  return (
    <section id="revision" tabIndex={-1} aria-labelledby="revision-titre" className="mt-14 scroll-mt-36 outline-none">
      <h2 id="revision-titre" className="text-3xl font-semibold">
        Révision rapide
      </h2>
      <div className="my-5 flex flex-wrap items-center gap-2">
        {quiz.length > 0 && (
          <Chip active={tab === 'quiz'} onClick={() => setTab('quiz')}>
            {`QCM (${quiz.length})`}
          </Chip>
        )}
        {cards.length > 0 && (
          <Chip active={tab === 'cards'} onClick={() => setTab('cards')}>
            {`Cartes mémoire (${cards.length})`}
          </Chip>
        )}
        {best !== undefined && <span className="ml-1 text-sm text-muted">Meilleur score : {best} %</span>}
      </div>
      {tab === 'quiz' ? (
        <Quiz key={round} content={content} door={door} onDone={(percent) => saveScore(course, chapter, percent)} onRestart={restart} />
      ) : (
        <Cards key={round} cards={cards} sound={typeof door === 'function' ? door : undefined} onRestart={restart} />
      )}
    </section>
  )
}

const instructions: Record<Question['kind'], string> = {
  sens: 'Que signifie ce mot ou cette phrase ?',
  arabe: 'Comment le dit-on en arabe ?',
  lecture: 'Quel texte arabe se lit ainsi ?',
}

function Quiz({ content, door, onDone, onRestart }: { content: Content; door: Door; onDone: (percent: number) => void; onRestart: () => void }) {
  const questions = content.quiz
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const question = questions[index]
  const sounds = useMemo(() => {
    const tracks = question?.choices.map((_, i) => answerTrack(content, question, i, door)) ?? []
    return tracks.map((track) => track && quizTrack(track))
  }, [content, question, door])
  useEffect(() => prepare(sounds), [sounds])

  if (!question) {
    return (
      <div className={`${panel} items-center justify-center text-center`} role="status">
        <p className="text-5xl font-semibold text-teal-deep ">
          {score} / {questions.length}
        </p>
        <p className="mt-3 text-muted">{score === questions.length ? 'Sans faute.' : 'Relire les points manqués, puis recommencer.'}</p>
        <button type="button" onClick={onRestart} className={`${ghostButton} mt-6`}>
          <RotateCcw size={16} aria-hidden />
          Recommencer
        </button>
      </div>
    )
  }

  const pick = (choice: number) => {
    // Choisir une case, c'est l'entendre aussitôt ; la réponse donnée, on peut toucher chaque case pour comparer.
    const sound = sounds[choice]
    if (sound) void play(sound, { quiet: picked === null })
    if (picked !== null) return
    setPicked(choice)
    if (choice === question.answer) setScore(score + 1)
  }
  const advance = () => {
    moveOn()
    if (index + 1 === questions.length) onDone(Math.round((score / questions.length) * 100))
    setIndex(index + 1)
    setPicked(null)
  }
  const right = picked === question.answer

  return (
    <div className={panel}>
      <p className="text-sm text-muted">
        Question {index + 1} sur {questions.length}. {instructions[question.kind]}
      </p>
      <p className="my-6 text-center text-2xl">
        <Rich alwaysVowelled>{question.prompt}</Rich>
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {question.choices.map((choice, i) => {
          const state =
            picked === null
              ? 'border-line hover:border-teal'
              : i === question.answer
                ? 'border-garden bg-garden/12'
                : i === picked
                  ? 'border-rose bg-rose/10'
                  : 'border-line opacity-55'
          return (
            <button key={`${index}-${i}`} type="button" aria-disabled={picked !== null && !sounds[i]} onClick={() => pick(i)} className={`flex min-h-14 items-center justify-center gap-2 rounded-2xl border px-4 py-2 transition-colors ${state}`}>
              <span>
                <Rich alwaysVowelled>{choice}</Rich>
              </span>
              {picked !== null && i === question.answer && <Check size={18} className="shrink-0 text-garden" aria-label="bonne réponse" />}
              {picked === i && !right && <X size={18} className="shrink-0 text-rose" aria-label="réponse choisie" />}
            </button>
          )
        })}
      </div>
      <div className="mt-6 flex min-h-11 flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm">
          {picked !== null && (right ? 'Bonne réponse.' : 'Ce n’est pas la bonne réponse. Elle est indiquée en vert.')}
        </p>
        {picked !== null && (
          <button type="button" onClick={advance} className={primaryButton}>
            {index + 1 === questions.length ? 'Voir le score' : 'Question suivante'}
          </button>
        )}
      </div>
    </div>
  )
}

function Cards({ cards, sound, onRestart }: { cards: Flashcard[]; sound?: (item: Glyph) => AudioTrack; onRestart: () => void }) {
  // Une carte « à revoir » repart en fin de pile, une carte sue en sort.
  const [queue, setQueue] = useState(cards)
  const [flipped, setFlipped] = useState(false)
  const card = queue[0]

  if (!card) {
    return (
      <div className={`${panel} items-center justify-center text-center`} role="status">
        <p className="text-3xl">Toutes les cartes sont sues.</p>
        <button type="button" onClick={onRestart} className={`${ghostButton} mt-6`}>
          <RotateCcw size={16} aria-hidden />
          Reprendre les cartes
        </button>
      </div>
    )
  }
  const flip = () => {
    setFlipped(!flipped)
    if (sound && !flipped) void play(quizTrack(sound({ ar: card.ar, tr: card.term })), { quiet: true })
  }
  const next = (known: boolean) => {
    moveOn()
    setQueue(known ? queue.slice(1) : [...queue.slice(1), card])
    setFlipped(false)
  }
  return (
    <div className={panel}>
      <p className="text-sm text-muted">{plural(queue.length, 'carte')} à voir</p>
      <button type="button" onClick={flip} aria-label={flipped ? undefined : `${card.ar}. Retourner la carte`} className="my-4 flex flex-1 flex-col items-center justify-center rounded-2xl py-4 text-center">
        <span className="text-3xl">
          <Arabic>{card.ar}</Arabic>
        </span>
        {flipped ? (
          <span role="status" className="mt-2 block">
            <span className="block text-muted italic">{card.term}</span>
            <span className="mt-1 block text-2xl text-teal-deep">
              <Rich>{card.fr}</Rich>
            </span>
          </span>
        ) : (
          <span className="mt-4 block text-sm text-muted">Toucher pour retourner</span>
        )}
      </button>
      <div className="flex flex-wrap justify-center gap-3">
        {flipped ? (
          <>
            <button type="button" onClick={() => next(false)} className={ghostButton}>
              À revoir
            </button>
            <button type="button" onClick={() => next(true)} className={primaryButton}>
              Je sais
            </button>
          </>
        ) : (
          <button type="button" onClick={flip} className={ghostButton}>
            Voir la réponse
          </button>
        )}
      </div>
    </div>
  )
}
