import { Check, RotateCcw, X } from 'lucide-react'
import { useState } from 'react'
import type { Flashcard, Question } from '../data/courses'
import { saveScore, useProgress } from '../lib/progress'
import { plural } from '../lib/text'
import { Arabic, Rich } from './Arabic'
import { Chip, ghostButton, primaryButton } from './ui'

const panel = 'flex min-h-80 flex-col rounded-2xl border border-gold/18 bg-panel/70 p-6 md:p-8'

/** À monter avec une `key` par chapitre : tout l'état repart alors de zéro. */
export function Review({ course, chapter, cards, quiz }: { course: string; chapter: number; cards: Flashcard[]; quiz: Question[] }) {
  const [tab, setTab] = useState<'quiz' | 'cards'>(quiz.length ? 'quiz' : 'cards')
  const [round, setRound] = useState(0)
  const best = useProgress().best[`${course}/${chapter}`]
  if (!cards.length && !quiz.length) return null
  const restart = () => setRound(round + 1)
  return (
    <section id="revision" tabIndex={-1} aria-labelledby="revision-titre" className="mt-14 scroll-mt-36 outline-none">
      <h2 id="revision-titre" className="font-serif text-3xl font-semibold">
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
        {best !== undefined && <span className="ml-1 text-sm text-slate-soft">Meilleur score : {best} %</span>}
      </div>
      {tab === 'quiz' ? (
        <Quiz key={round} questions={quiz} onDone={(percent) => saveScore(course, chapter, percent)} onRestart={restart} />
      ) : (
        <Cards key={round} cards={cards} onRestart={restart} />
      )}
    </section>
  )
}

const instructions: Record<Question['kind'], string> = {
  sens: 'Que signifie ce mot ou cette phrase ?',
  arabe: 'Comment le dit-on en arabe ?',
  lecture: 'Quel texte arabe se lit ainsi ?',
}

function Quiz({ questions, onDone, onRestart }: { questions: Question[]; onDone: (percent: number) => void; onRestart: () => void }) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const question = questions[index]

  if (!question) {
    return (
      <div className={`${panel} items-center justify-center text-center`} role="status">
        <p className="font-serif text-5xl font-semibold text-gold-light lining-nums">
          {score} / {questions.length}
        </p>
        <p className="mt-3 text-slate-soft">{score === questions.length ? 'Sans faute.' : 'Relisez les points manqués, puis recommencez.'}</p>
        <button type="button" onClick={onRestart} className={`${ghostButton} mt-6`}>
          <RotateCcw size={16} aria-hidden />
          Recommencer
        </button>
      </div>
    )
  }

  const pick = (choice: number) => {
    setPicked(choice)
    if (choice === question.answer) setScore(score + 1)
  }
  const advance = () => {
    if (index + 1 === questions.length) onDone(Math.round((score / questions.length) * 100))
    setIndex(index + 1)
    setPicked(null)
  }
  const right = picked === question.answer

  return (
    <div className={panel}>
      <p className="text-sm text-slate-soft">
        Question {index + 1} sur {questions.length}. {instructions[question.kind]}
      </p>
      <p className="my-6 text-center text-2xl">
        <Rich alwaysVowelled>{question.prompt}</Rich>
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {question.choices.map((choice, i) => {
          const state =
            picked === null
              ? 'border-gold/20 hover:border-gold-light/70'
              : i === question.answer
                ? 'border-emerald-400/70 bg-emerald-400/12'
                : i === picked
                  ? 'border-rose-400/70 bg-rose-400/12'
                  : 'border-gold/10 opacity-55'
          return (
            <button key={`${index}-${i}`} type="button" aria-disabled={picked !== null} onClick={() => picked === null && pick(i)} className={`flex min-h-14 items-center justify-center gap-2 rounded-xl border px-4 py-2 transition-colors ${state}`}>
              <span>
                <Rich alwaysVowelled>{choice}</Rich>
              </span>
              {picked !== null && i === question.answer && <Check size={18} className="shrink-0 text-emerald-300" aria-label="bonne réponse" />}
              {picked === i && !right && <X size={18} className="shrink-0 text-rose-300" aria-label="votre réponse" />}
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

function Cards({ cards, onRestart }: { cards: Flashcard[]; onRestart: () => void }) {
  // Une carte « à revoir » repart en fin de pile, une carte sue en sort.
  const [queue, setQueue] = useState(cards)
  const [flipped, setFlipped] = useState(false)
  const card = queue[0]

  if (!card) {
    return (
      <div className={`${panel} items-center justify-center text-center`} role="status">
        <p className="font-serif text-3xl">Toutes les cartes sont sues.</p>
        <button type="button" onClick={onRestart} className={`${ghostButton} mt-6`}>
          <RotateCcw size={16} aria-hidden />
          Reprendre les cartes
        </button>
      </div>
    )
  }
  const next = (known: boolean) => {
    setQueue(known ? queue.slice(1) : [...queue.slice(1), card])
    setFlipped(false)
  }
  return (
    <div className={panel}>
      <p className="text-sm text-slate-soft">{plural(queue.length, 'carte')} à voir</p>
      <button type="button" onClick={() => setFlipped(!flipped)} aria-label={flipped ? undefined : `${card.ar}. Retourner la carte`} className="my-4 flex flex-1 flex-col items-center justify-center rounded-xl py-4 text-center">
        <span className="text-3xl">
          <Arabic>{card.ar}</Arabic>
        </span>
        {flipped ? (
          <span role="status" className="mt-2 block">
            <span className="block text-slate-soft italic">{card.term}</span>
            <span className="mt-1 block font-serif text-2xl text-gold-light">
              <Rich>{card.fr}</Rich>
            </span>
          </span>
        ) : (
          <span className="mt-4 block text-sm text-slate-soft">Toucher pour retourner</span>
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
          <button type="button" onClick={() => setFlipped(true)} className={ghostButton}>
            Voir la réponse
          </button>
        )}
      </div>
    </div>
  )
}
