import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Dialog } from './Dialog'

const links = [
  ['#bibliotheque', 'Bibliothèque'],
  ['#methode', 'Méthode'],
  ['#parcours', 'Parcours'],
  ['#a-propos', 'À propos'],
] as const

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <img src="/emblem.webp" alt="" width={144} height={176} className="h-14 w-auto" />
      <span className="font-serif text-2xl font-semibold">Subuluna</span>
      <span aria-hidden className="h-5 w-px bg-gold/40" />
      <span lang="ar" dir="rtl" className="text-xl text-gold-light">
        سُبُلُنَا
      </span>
    </span>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="sticky top-0 z-40 border-b border-gold/15 bg-night/70 backdrop-blur-xl">
      <div className="shell flex h-18 items-center justify-between">
        <a href="#accueil" aria-label="Subuluna, retour à l’accueil">
          <Logo />
        </a>
        <nav aria-label="Navigation principale" className="hidden gap-8 md:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="py-2 text-sm text-slate-soft transition-colors hover:text-gold-light">
              {label}
            </a>
          ))}
        </nav>
        <button type="button" onClick={() => setOpen(true)} aria-label="Ouvrir le menu" className="-mr-2 grid size-11 place-items-center md:hidden">
          <Menu aria-hidden />
        </button>
      </div>
      <Dialog open={open} onClose={close} label="Menu" className="h-dvh max-h-none w-full max-w-none bg-night md:hidden">
        <div className="shell flex h-18 items-center justify-between">
          <Logo />
          <button type="button" onClick={close} aria-label="Fermer le menu" className="-mr-2 grid size-11 place-items-center">
            <X aria-hidden />
          </button>
        </div>
        <nav aria-label="Navigation mobile" className="shell mt-8 flex flex-col">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={close} className="border-b border-gold/15 py-5 font-serif text-3xl">
              {label}
            </a>
          ))}
        </nav>
      </Dialog>
    </header>
  )
}
