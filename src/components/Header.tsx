import { Menu, Moon, Star, Sun, Volume2, VolumeX, X } from 'lucide-react'
import { useState } from 'react'
import { setEnabled, sfx } from '../audio/soundEngine'
import { useSoundState } from '../audio/useAudio'
import { ADVENTURE_COURSE } from '../data/adventures'
import { allDoors } from '../data/portes'
import { contactHref } from '../lib/route'
import { update, useProgress } from '../lib/progress'
import { Dialog } from './Dialog'

const links = [
  ['#accueil', 'Accueil'],
  ['#chemins', 'Chemins'],
  ['#bibliotheque', 'Bibliothèque'],
  ['#a-propos', 'À propos'],
  [contactHref, 'Nous contacter'],
] as const

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/emblem.webp" alt="" width={277} height={182} className="h-10 w-auto shrink-0 drop-shadow-sm" />
      <span className="font-display text-2xl font-semibold text-ink max-[409px]:sr-only">Subuluna</span>
      <span lang="ar" dir="rtl" className="relative top-px hidden text-3xl leading-8 font-bold text-teal-deep sm:inline lg:max-xl:hidden night:text-teal">
        سُبُلُنَا
      </span>
    </span>
  )
}

/** Total d'étoiles gagnées dans les portes. */
function StarCount() {
  const { stars } = useProgress()
  const earned = allDoors.reduce((sum, door) => sum + (stars[`${ADVENTURE_COURSE}/${door.n}`] ?? 0), 0)
  return (
    <span className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-sun/15 px-3.5 font-display font-semibold text-sun" aria-label={`${earned} étoiles gagnées`}>
      <Star size={18} aria-hidden className="fill-sun" />
      {earned}
    </span>
  )
}

export function NightToggle() {
  const { night } = useProgress()
  return (
    <button
      type="button"
      aria-pressed={night}
      onClick={() => update(({ night }) => ({ night: !night }))}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line bg-card px-3.5 font-display text-sm font-semibold text-ink transition-colors hover:border-teal"
      title="Mode Nuit : couleurs plus calmes pour lire"
    >
      {night ? <Sun size={18} aria-hidden className="text-sun" /> : <Moon size={18} aria-hidden className="text-teal-deep" />}
      <span className="hidden sm:inline lg:max-xl:sr-only">{night ? 'Mode Soleil' : 'Mode Nuit'}</span>
      <span className="sr-only sm:hidden">Mode Nuit</span>
    </button>
  )
}

/** Son ON/OFF pour tout le site (voix, petits sons, vidéos), gardé dans ce navigateur. */
export function SoundToggle() {
  const { enabled } = useSoundState()
  return (
    <button
      type="button"
      aria-pressed={enabled}
      onClick={() => {
        setEnabled(!enabled)
        if (!enabled) sfx('tap')
      }}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line bg-card px-3.5 font-display text-sm font-semibold text-ink transition-colors hover:border-teal"
      title={enabled ? 'Couper le son' : 'Activer le son'}
    >
      {enabled ? <Volume2 size={18} aria-hidden className="text-teal-deep night:text-teal" /> : <VolumeX size={18} aria-hidden className="text-muted" />}
      <span className="hidden xl:inline">{enabled ? 'Son ON' : 'Son OFF'}</span>
      <span className="sr-only xl:hidden">Son</span>
    </button>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="sticky top-0 z-40 border-b-2 border-line/70 bg-page/85 backdrop-blur-xl">
      <div className="shell flex h-18 items-center justify-between gap-3">
        <a href="#accueil" aria-label="Subuluna, retour à l’accueil">
          <Logo />
        </a>
        <nav aria-label="Navigation principale" className="hidden lg:flex xl:gap-1">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="rounded-full px-3 py-2 font-display font-medium whitespace-nowrap xl:px-4 text-muted transition-colors hover:bg-sand hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <StarCount />
          <SoundToggle />
          <NightToggle />
          <button type="button" onClick={() => setOpen(true)} aria-label="Ouvrir le menu" className="-mr-2 grid size-11 place-items-center lg:hidden">
            <Menu aria-hidden />
          </button>
        </div>
      </div>
      <Dialog open={open} onClose={close} label="Menu" className="h-dvh max-h-none w-full max-w-none bg-page lg:hidden">
        <div className="shell flex h-18 items-center justify-between">
          <Logo />
          <button type="button" onClick={close} aria-label="Fermer le menu" className="-mr-2 grid size-11 place-items-center">
            <X aria-hidden />
          </button>
        </div>
        <nav aria-label="Navigation mobile" className="shell mt-8 flex flex-col gap-3">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={close} className="card px-6 py-5 font-display text-2xl font-semibold">
              {label}
            </a>
          ))}
        </nav>
      </Dialog>
    </header>
  )
}
