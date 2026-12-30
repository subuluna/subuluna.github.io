import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { getState, stop } from '../../audio/soundEngine'
import { setMark, useProgress } from '../../lib/progress'
import { funButton, ghostButton, primaryButton } from '../ui'

export interface Page {
  id: string
  /** Sur le signet. */
  tab: ReactNode
  title: string
  content: ReactNode
}

/**
 * Le livre lui-même : ses signets, sa page ouverte et de quoi la tourner. On passe d'une page à l'autre avec les boutons,
 * les signets ou les flèches du clavier ; un marque-page garde la dernière lue.
 */
export function Reliure({ course, chapter, pages, open, hidden, children }: { course: string; chapter: number; pages: Page[]; /** Page demandée par l'adresse. */ open?: string; /** L'autre onglet est affiché : le livre attend, à la même page. */ hidden: boolean; /** Sous le livre. */ children?: ReactNode }) {
  const last = pages.length - 1
  const mark = useProgress().marks[`${course}/${chapter}`] ?? 0
  // Livre fini : on le rouvre à la couverture.
  const [page, setPage] = useState(() => (mark > 0 && mark < last ? mark : 0))
  const [forward, setForward] = useState(true)
  const top = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  /** Une page vient d'être tournée : la nouvelle s'affiche en haut et reçoit le focus. */
  const turned = useRef(false)
  const current = pages[page]!

  const go = (to: number) => {
    if (to < 0 || to > last || to === page) return
    if (getState().id) stop()
    setForward(to > page)
    setPage(to)
    setMark(course, chapter, to)
    turned.current = true
  }

  useEffect(() => {
    if (!turned.current) return
    turned.current = false
    top.current?.scrollIntoView({ behavior: 'instant', block: 'start' })
    sheet.current?.focus({ preventScroll: true })
  }, [page])

  useEffect(() => {
    if (open) go(pages.findIndex(({ id }) => id === open))
  }, [open])

  useEffect(() => {
    const turn = (event: KeyboardEvent) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
      if (!step || hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.target instanceof Element && event.target.closest('input, select, textarea, dialog')) return
      go(page + step)
    }
    addEventListener('keydown', turn)
    return () => removeEventListener('keydown', turn)
  })

  return (
    <div ref={top} hidden={hidden} className="livre mt-5">
      <nav aria-label="Pages du livre" className="px-2 sm:px-4">
        <ol className="rail flex gap-1 overflow-x-auto">
          {pages.map(({ id, tab, title }, i) => (
            <li key={id} className="shrink-0">
              <button type="button" onClick={() => go(i)} aria-current={i === page ? 'page' : undefined} aria-label={title} title={title} className={`livre-signet ${i === page ? 'bg-(--papier) text-ink' : 'bg-sand text-muted hover:text-ink'}`}>
                {tab}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <div className="livre-ouvert">
        <motion.div key={current.id} ref={sheet} tabIndex={-1} aria-label={current.title} role="group" initial={{ opacity: 0, x: forward ? 28 : -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }} className="outline-none">
          {current.content}
        </motion.div>
        <div className="relative z-2 flex items-center justify-between gap-1 border-t-2 border-line bg-(--papier) px-3 py-4 sm:gap-3 sm:px-8">
          <button type="button" onClick={() => go(page - 1)} disabled={page === 0} className={`${ghostButton} px-4! disabled:invisible`}>
            <ArrowLeft size={18} aria-hidden /> <span className="max-sm:sr-only">Page précédente</span>
          </button>
          <p className="font-arabic text-lg whitespace-nowrap text-muted">
            <span className="sr-only">Page </span>
            {page + 1} / {pages.length}
          </p>
          <button type="button" onClick={() => go(page + 1)} disabled={page === last} className={`${page ? primaryButton : funButton} max-sm:px-4 disabled:invisible`}>
            {page ? 'Tourner la page' : 'Ouvrir le livre'} <ArrowRight size={18} aria-hidden />
          </button>
        </div>
      </div>
      {children}
    </div>
  )
}
