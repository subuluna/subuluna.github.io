import { ArrowLeft, ArrowRight, RotateCcw, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { recommend, type Answers } from '../data/paths'
import { Dialog } from './Dialog'
import { funButton, ghostButton } from './ui'

const QUESTIONS: { key: keyof Answers; title: string; choices: [string, string, string][] }[] = [
  {
    key: 'who',
    title: 'C’est pour qui ?',
    choices: [
      ['moi', 'Pour moi', 'Ado ou adulte'],
      ['enfant', 'Pour un enfant', 'On joue et on répète ensemble'],
    ],
  },
  {
    key: 'level',
    title: 'Où en est la lecture de l’arabe ?',
    choices: [
      ['debutant', 'Je pars de zéro', 'Aucune lettre, ou presque'],
      ['lettres', 'Je connais des lettres', 'Mais je ne lis pas encore des mots'],
      ['voyelles', 'Je lis avec les voyelles', 'Lentement, c’est normal'],
      ['courant', 'Je lis sans les voyelles', 'Au moins des phrases simples'],
    ],
  },
  {
    key: 'goal',
    title: 'Quel est ton but ?',
    choices: [
      ['lire', 'Lire', 'Des mots, puis des textes'],
      ['parler', 'Comprendre et parler', 'La vie de tous les jours'],
      ['coran', 'Le Coran', 'Mieux lire et comprendre'],
      ['jouer', 'Jouer', 'Découvrir en s’amusant'],
    ],
  },
]

/** « Par où commencer ? » : trois questions, calcul dans le navigateur, rien n'est envoyé. */
export function Orientation({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onClose={onClose} label="Par où commencer ?" className="m-auto max-h-[92dvh] w-[min(94vw,40rem)] max-w-none overflow-y-auto rounded-3xl border border-line bg-page">
      {open && <Steps onClose={onClose} />}
    </Dialog>
  )
}

function Steps({ onClose }: { onClose: () => void }) {
  const [answers, setAnswers] = useState<Partial<Answers>>({})
  const [step, setStep] = useState(0)
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => title.current?.focus(), [step])
  const question = QUESTIONS[step]
  const stops = question ? [] : recommend(answers as Answers)
  return (
    <div className="p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <p className="font-display text-sm font-semibold tracking-wide text-mango uppercase">Par où commencer ? {question && `· ${step + 1} sur ${QUESTIONS.length}`}</p>
        <button type="button" onClick={onClose} aria-label="Fermer" className="-mt-2 -mr-2 grid size-11 place-items-center rounded-full text-muted hover:text-ink">
          <X aria-hidden />
        </button>
      </div>
      <h2 ref={title} tabIndex={-1} className="text-3xl font-semibold outline-none">
        {question ? question.title : 'Ton chemin conseillé'}
      </h2>
      {question ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {question.choices.map(([id, label, hint]) => (
            <button
              key={id}
              type="button"
              aria-pressed={answers[question.key] === id}
              onClick={() => {
                setAnswers({ ...answers, [question.key]: id })
                setStep(step + 1)
              }}
              className="rounded-3xl border-4 border-line bg-card p-5 text-left transition-transform hover:-translate-y-0.5 hover:border-teal aria-pressed:border-teal"
            >
              <span className="block font-display text-xl font-semibold">{label}</span>
              <span className="text-sm font-semibold text-muted">{hint}</span>
            </button>
          ))}
        </div>
      ) : (
        <ol data-parcours className="mt-5 space-y-3">
          {stops.map((stop, i) => (
            <li key={stop.title} className={`flex gap-4 rounded-3xl border-2 p-4 ${i ? 'border-line bg-card' : 'border-mango bg-mango/8'}`}>
              <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-mango font-display font-semibold text-white">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-semibold">
                  {stop.href && i ? (
                    <a href={stop.href} onClick={onClose} className="underline underline-offset-4 hover:text-teal-deep night:hover:text-teal">
                      {stop.title}
                    </a>
                  ) : (
                    stop.title
                  )}
                  {!stop.href && <span className="ml-2 rounded-full bg-sand px-2.5 py-0.5 text-xs text-muted">Bientôt</span>}
                </p>
                <p className="text-sm font-semibold text-muted">{stop.why}</p>
                {stop.href && !i && (
                  <a href={stop.href} onClick={onClose} className={`${funButton} mt-3`}>
                    Commencer ici <ArrowRight size={18} aria-hidden />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}
      {step > 0 && (
        <button type="button" onClick={() => setStep(question ? step - 1 : 0)} className={`${ghostButton} mt-6`}>
          {question ? <ArrowLeft size={18} aria-hidden /> : <RotateCcw size={18} aria-hidden />}
          {question ? 'Question précédente' : 'Recommencer'}
        </button>
      )}
    </div>
  )
}
