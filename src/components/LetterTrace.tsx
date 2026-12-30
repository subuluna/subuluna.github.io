import { Eraser } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { sfx } from '../audio/soundEngine'
import { coverage, drawModel, useStylet } from './stylet'

const WIDTH = 640
const HEIGHT = 280
const GOAL = 80

/** Écriture guidée : la lettre en pointillé sur une réglure, à repasser au doigt. Facultative, elle ne bloque pas la porte. */
export function LetterTrace({ forms }: { forms: { label: string; ar: string }[] }) {
  const [index, setIndex] = useState(0)
  const [covered, setCovered] = useState(0)
  const model = useRef<HTMLCanvasElement>(null)
  const target = useRef<number[]>([])
  const { ar, label } = forms[index]!
  const ink = useStylet({
    width: WIDTH,
    height: HEIGHT,
    pen: 22,
    onStroke: (pixels) => {
      if (!target.current.length) return
      const percent = coverage(target.current, pixels)
      if (percent >= GOAL && covered < GOAL) sfx('success')
      setCovered(percent)
    },
  })

  const clear = () => {
    ink.clear()
    setCovered(0)
  }

  useEffect(() => {
    let current = true
    clear()
    void drawModel(model.current, ar, 190, () => current).then((pixels) => {
      if (current) target.current = pixels
    })
    return () => {
      current = false
    }
  }, [ar])

  return (
    <div className="card p-4 md:p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Forme à écrire">
        {forms.map((form, i) => (
          <button
            key={form.label}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`min-h-11 rounded-full border-2 px-4 font-display text-sm font-semibold ${i === index ? 'border-teal bg-teal text-white night:text-page' : 'border-line bg-card text-muted hover:border-teal'}`}
          >
            {form.label}
          </button>
        ))}
        <button type="button" onClick={clear} className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 font-display text-sm font-semibold text-muted hover:text-ink">
          <Eraser size={17} aria-hidden /> Effacer
        </button>
      </div>
      <div className="relative mx-auto aspect-[640/280] max-w-2xl overflow-hidden rounded-2xl border-2 border-line bg-[repeating-linear-gradient(to_bottom,transparent_0_calc(25%-2px),var(--sky)_calc(25%-2px)_25%)]">
        <canvas ref={model} width={WIDTH} height={HEIGHT} aria-hidden className="absolute inset-0 size-full opacity-20 night:invert" />
        <canvas
          ref={ink.ref}
          width={WIDTH}
          height={HEIGHT}
          role="img"
          aria-label={`Zone d’écriture, forme « ${label} »`}
          className="absolute inset-0 size-full cursor-crosshair touch-none opacity-75"
          {...ink.handlers}
        />
      </div>
      <p role="status" className="mt-3 text-center font-semibold text-muted">
        {covered >= GOAL ? <span className="text-garden">Bravo, tu as repassé toute la lettre !</span> : covered ? `${covered} % de la lettre repassés, continue.` : 'Repasse la lettre, puis ajoute ses points.'}
      </p>
    </div>
  )
}
