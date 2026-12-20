import { useEffect, useRef, type ReactNode } from 'react'

/** <dialog> natif : piège le focus, se ferme avec Échap et rend le focus à l'ouvreur. */
export function Dialog({ open, onClose, label, className = '', children }: { open: boolean; onClose: () => void; label: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className={`text-ivory ${className}`}
    >
      {children}
    </dialog>
  )
}
