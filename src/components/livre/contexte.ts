import { createContext, useContext, type ComponentType } from 'react'
import type { AudioTrack } from '../../data/audioManifest'
import type { Glyph } from '../../data/adventures'
import type { Say } from '../../data/livres'
import { useProgress } from '../../lib/progress'

/** Un mot en image, et ce qu'on entend quand on le touche. */
export interface MotImage extends Glyph {
  fr: string
  say: Say
}

/** Ce que toutes les pages d'un livre partagent : ses sons, ses mots et ses dessins. */
export interface Ressources {
  /** `id` distingue deux répliques identiques sur la même page. */
  track: (say: Say, id: string) => AudioTrack
  textOf: (say: Say) => string
  word: (image: string) => MotImage
  Image: ComponentType<{ name: string; detail?: [number, number, number, number]; className?: string }>
}

export const Livret = createContext<Ressources | null>(null)

export function useLivret(): Ressources {
  const livret = useContext(Livret)
  if (!livret) throw new Error('Une page du livre est affichée hors du livre')
  return livret
}

/**
 * Les lettres françaises sous l'arabe. `habituelle` : partout, chaque page fait comme elle a toujours fait. À la porte 14, elles s'en vont peu à peu :
 * écrites sous chaque phrase avant même qu'on la touche, puis seulement une fois qu'on l'a touchée, puis plus du tout.
 */
export type Aide = 'habituelle' | 'dessous' | 'toucher' | 'jamais'
export const Bequille = createContext<Aide>('habituelle')

/** Ce que la page permet de montrer en lettres françaises. Le réglage du lecteur, dans l'en-tête, l'emporte toujours. */
export function useLettres() {
  const { translit } = useProgress()
  const aide = useContext(Bequille)
  return {
    /** `touched` : ce texte-là, on l'a déjà touché. */
    latin: (touched: boolean) => translit && aide !== 'jamais' && (aide !== 'toucher' || touched),
    /** Sous une phrase encore fermée, que les autres portes montrent toujours seule. */
    dessous: translit && aide === 'dessous',
    /** Le nom d'un bouton qui ne montre que de l'arabe, pour une voix qui lit l'écran. */
    nom: ({ ar, tr }: Glyph) => (aide === 'jamais' ? ar : tr),
  }
}
