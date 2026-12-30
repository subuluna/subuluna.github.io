import { useRef, type PointerEvent } from 'react'

/** La police des modèles à tracer. */
const FONT = 'Amiri'

/**
 * Écrire au doigt, au stylet ou à la souris sur un canevas de `width` × `height`.
 * `onStroke` reçoit les pixels dessinés après chaque trait.
 */
export function useStylet({ width, height, pen, onStroke }: { width: number; height: number; pen: number; onStroke: (ink: Uint8ClampedArray) => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const point = useRef<{ x: number; y: number } | null>(null)
  const context = () => ref.current?.getContext('2d', { willReadFrequently: true })

  const at = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    return { x: ((event.clientX - box.left) / box.width) * width, y: ((event.clientY - box.top) / box.height) * height }
  }
  const draw = (event: PointerEvent<HTMLCanvasElement>) => {
    const ctx = context()
    if (!ctx || !point.current) return
    const next = at(event)
    ctx.strokeStyle = '#0ea5a4'
    ctx.lineWidth = pen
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
    const ink = context()?.getImageData(0, 0, width, height).data
    if (ink) onStroke(ink)
  }

  return {
    ref,
    clear: () => context()?.clearRect(0, 0, width, height),
    handlers: {
      onPointerDown: (event: PointerEvent<HTMLCanvasElement>) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        point.current = at(event)
        draw(event)
      },
      onPointerMove: draw,
      onPointerUp: finish,
      onPointerCancel: finish,
    },
  }
}

/**
 * Dessine le modèle au milieu du canevas, réduit s'il est trop large, et rend les pixels à couvrir (un sur quatre dans chaque sens).
 * Attend la police : sinon le modèle serait tracé avec une autre écriture.
 */
export async function drawModel(canvas: HTMLCanvasElement | null, ar: string, size: number, current: () => boolean): Promise<number[]> {
  await document.fonts.load(`${size}px ${FONT}`, ar)
  const ctx = canvas?.getContext('2d', { willReadFrequently: true })
  if (!current() || !canvas || !ctx) return []
  const { width, height } = canvas
  ctx.clearRect(0, 0, width, height)
  ctx.textAlign = 'center'
  ctx.direction = 'rtl'
  ctx.fillStyle = '#000'
  ctx.font = `${size}px ${FONT}`
  ctx.font = `${Math.min(size, (size * width * 0.9) / ctx.measureText(ar).width)}px ${FONT}`
  // Centre le tracé visible, quelle que soit la place des lettres par rapport à la ligne.
  const box = ctx.measureText(ar)
  ctx.fillText(ar, width / 2, height / 2 + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2)
  const { data } = ctx.getImageData(0, 0, width, height)
  const target: number[] = []
  for (let row = 0; row < height; row += 4) for (let col = 0; col < width; col += 4) if (data[(row * width + col) * 4 + 3]! > 128) target.push((row * width + col) * 4 + 3)
  return target
}

/** Part du modèle déjà couverte, en pour cent. */
export const coverage = (target: number[], ink: Uint8ClampedArray) => (target.length ? Math.round((target.filter((i) => ink[i]! > 0).length / target.length) * 100) : 0)
