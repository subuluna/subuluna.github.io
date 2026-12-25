import { Eraser } from 'lucide-react'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { sfx } from '../audio/soundEngine'

const WIDTH = 640
const HEIGHT = 280
const PEN = 22
const GOAL = 80

/** Écriture guidée : la lettre en pointillé sur une réglure, à repasser au doigt. Facultative, elle ne bloque pas la porte. */
export function LetterTrace({ forms }: { forms: { label: string; ar: string }[] }) {
  const [index, setIndex] = useState(0)
  const [covered, setCovered] = useState(0)
  const model = useRef<HTMLCanvasElement>(null)
  const ink = useRef<HTMLCanvasElement>(null)
  /** Pixels du modèle à couvrir (un sur quatre dans chaque sens). */
  const target = useRef<number[]>([])
  const point = useRef<{ x: number; y: number } | null>(null)
  const { ar, label } = forms[index]!

  const clear = () => {
    ink.current?.getContext('2d')?.clearRect(0, 0, WIDTH, HEIGHT)
    setCovered(0)
  }

  useEffect(() => {
    let current = true
    clear()
    // Le dessin attend la police : sinon le modèle serait tracé avec une autre écriture.
    void document.fonts.load('190px Amiri', ar).then(() => {
      const ctx = model.current?.getContext('2d', { willReadFrequently: true })
      if (!current || !ctx) return
      ctx.clearRect(0, 0, WIDTH, HEIGHT)
      ctx.font = '190px Amiri'
      ctx.textAlign = 'center'
      ctx.direction = 'rtl'
      // Centre le tracé visible, quelle que soit la place de la lettre par rapport à la ligne.
      const box = ctx.measureText(ar)
      const y = HEIGHT / 2 + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2
      ctx.fillStyle = '#000'
      ctx.fillText(ar, WIDTH / 2, y)
      const { data } = ctx.getImageData(0, 0, WIDTH, HEIGHT)
      target.current = []
      for (let row = 0; row < HEIGHT; row += 4) for (let col = 0; col < WIDTH; col += 4) if (data[(row * WIDTH + col) * 4 + 3]! > 128) target.current.push((row * WIDTH + col) * 4 + 3)
    })
    return () => {
      current = false
    }
  }, [ar])

  const at = (event: PointerEvent<HTMLCanvasElement>) => {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    return { x: ((event.clientX - left) / width) * WIDTH, y: ((event.clientY - top) / height) * HEIGHT }
  }
  const draw = (event: PointerEvent<HTMLCanvasElement>) => {
    const ctx = ink.current?.getContext('2d', { willReadFrequently: true })
    if (!ctx || !point.current) return
    const next = at(event)
    ctx.strokeStyle = '#0ea5a4'
    ctx.lineWidth = PEN
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(point.current.x, point.current.y)
    ctx.lineTo(next.x, next.y)
    ctx.stroke()
    point.current = next
  }
  const finish = () => {
    if (!point.current) return
    point.current = null
    const data = ink.current?.getContext('2d', { willReadFrequently: true })?.getImageData(0, 0, WIDTH, HEIGHT).data
    if (!data || !target.current.length) return
    const percent = Math.round((target.current.filter((i) => data[i]! > 0).length / target.current.length) * 100)
    if (percent >= GOAL && covered < GOAL) sfx('success')
    setCovered(percent)
  }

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
          ref={ink}
          width={WIDTH}
          height={HEIGHT}
          role="img"
          aria-label={`Zone d’écriture, forme « ${label} »`}
          className="absolute inset-0 size-full cursor-crosshair touch-none opacity-75"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            point.current = at(event)
            draw(event)
          }}
          onPointerMove={draw}
          onPointerUp={finish}
          onPointerCancel={finish}
        />
      </div>
      <p role="status" className="mt-3 text-center font-semibold text-muted">
        {covered >= GOAL ? <span className="text-garden">Bravo, tu as repassé toute la lettre !</span> : covered ? `${covered} % de la lettre repassés, continue.` : 'Repasse la lettre, puis ajoute ses points.'}
      </p>
    </div>
  )
}
