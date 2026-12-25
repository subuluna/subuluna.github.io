import { memo, useEffect, useId, useRef, type ReactNode } from 'react'
import { imageOf, slots, type SlotId } from '../assets/media/manifest'
import type { WordIcon } from '../data/adventures'
import { themeOf, type Theme } from './scenes/themes'
import { Door, Kid } from './scenes/parts'

/** Cadrage de la caméra : tous, les sœurs, la porte ou le garçon. */
export type Plan = 'groupe' | 'grande_soeur' | 'porte' | 'garcon'

const MEDIA: Record<Plan, SlotId> = { groupe: 'conteur', grande_soeur: 'soeurs', porte: 'porte', garcon: 'garcon' }

/**
 * Scène animée d'un chapitre : trois décors superposés qui glissent à des vitesses différentes (parallaxe),
 * une porte et des personnages. Le décor dépend de `theme`, le cadrage de `plan`.
 * Tout est dessiné en SVG : aucun fichier à télécharger. Hors de l'écran, les animations s'arrêtent.
 */
export function Scene({ theme = 1, plan = 'groupe', open = false, accent, className = '', children }: { theme?: number; plan?: Plan | string; open?: boolean; accent?: string; className?: string; children?: ReactNode }) {
  const shot: Plan = plan === 'grande_soeur' || plan === 'porte' || plan === 'garcon' ? plan : 'groupe'
  const decor = themeOf(theme)
  // Les photos validées montrent la ruelle : elles ne remplacent que ce décor-là.
  const photo = decor.id === 'ruelle' ? imageOf(MEDIA[shot]) : undefined
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = box.current
    if (!node) return
    const watcher = new IntersectionObserver(([entry]) => node.toggleAttribute('data-paused', !entry!.isIntersecting))
    watcher.observe(node)
    let frame = 0
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const { left, top, width, height } = node.getBoundingClientRect()
        node.style.setProperty('--px', String(((event.clientX - left) / width - 0.5) * 2))
        node.style.setProperty('--py', String(((event.clientY - top) / height - 0.5) * 2))
      })
    }
    const leave = () => {
      cancelAnimationFrame(frame)
      node.style.setProperty('--px', '0')
      node.style.setProperty('--py', '0')
    }
    node.addEventListener('pointermove', move)
    node.addEventListener('pointerleave', leave)
    return () => {
      watcher.disconnect()
      cancelAnimationFrame(frame)
      node.removeEventListener('pointermove', move)
      node.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div ref={box} data-theme-scene={decor.id} className={`scene relative isolate overflow-hidden ${className}`}>
      {photo ? (
        <img src={photo} alt={slots[MEDIA[shot]].alt} loading="lazy" className="absolute inset-0 -z-10 size-full object-cover" />
      ) : (
        <Stage theme={decor} plan={shot} open={open} accent={accent ?? decor.accent} />
      )}
      {children}
    </div>
  )
}

const Layer = ({ depth, children }: { depth: number; children: ReactNode }) => (
  <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" className="scene-layer" style={{ '--depth': depth } as React.CSSProperties}>
    {children}
  </svg>
)

/** Mémorisé : toucher une carte de l'atelier ne redessine pas tout le décor. */
const Stage = memo(function Stage({ theme, plan, open, accent }: { theme: Theme; plan: Plan; open: boolean; accent: string }) {
  const sky = useId()
  const { Far, Mid, Near } = theme
  return (
    <div className="scene-camera absolute inset-0 -z-10" data-plan={plan} data-open={open} aria-hidden>
      <Layer depth={0}>
        <defs>
          <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
            {theme.sky.map((stop, i) => (
              <stop key={i} offset={i / (theme.sky.length - 1)} stopColor={stop} />
            ))}
          </linearGradient>
        </defs>
        <rect x="-60" y="-60" width="920" height="570" fill={`url(#${sky})`} />
        <Far />
      </Layer>
      <Layer depth={1}>
        <Mid />
      </Layer>
      <Layer depth={2}>
        <rect x="-60" y="372" width="920" height="140" fill={theme.ground[0]} />
        <path d="M-60 372 H860 M-60 400 H860 M-60 430 H860" stroke={theme.ground[1]} strokeWidth="3" opacity="0.6" />
        <Door x={560} style={theme.door} open={open} accent={accent} />
        {theme.cast.map((kid, i) => (
          <Kid key={i} {...kid} cheer={open} delay={i * 0.35} />
        ))}
      </Layer>
      <Layer depth={3.4}>
        <Near />
      </Layer>
    </div>
  )
})

/** Images des mots-repères, pour le jeu d'association. */
export function WordPicture({ icon, className = 'size-16' }: { icon: WordIcon; className?: string }) {
  const shapes: Record<WordIcon, ReactNode> = {
    porte: (
      <>
        <path d="M14 58 V26 a18 18 0 0 1 36 0 V58 Z" fill="#b8652d" />
        <path d="M32 8 v50" stroke="#8a4b22" strokeWidth="3" />
        <circle cx="27" cy="38" r="2.5" fill="#ffd166" />
        <circle cx="37" cy="38" r="2.5" fill="#ffd166" />
      </>
    ),
    maison: (
      <>
        <path d="M8 30 L32 10 L56 30 Z" fill="#f97316" />
        <rect x="14" y="30" width="36" height="26" rx="2" fill="#f6e2c2" />
        <rect x="27" y="38" width="10" height="18" rx="2" fill="#b8652d" />
      </>
    ),
    livre: (
      <>
        <path d="M32 16 C24 10 12 10 6 13 V52 C12 49 24 49 32 55 C40 49 52 49 58 52 V13 C52 10 40 10 32 16 Z" fill="#0ea5a4" />
        <path d="M32 16 V55" stroke="#fff" strokeWidth="2.5" />
      </>
    ),
    mosquee: (
      <>
        <path d="M18 34 a14 14 0 0 1 28 0 Z" fill="#16a34a" />
        <rect x="14" y="34" width="36" height="22" fill="#f6e2c2" />
        <rect x="52" y="16" width="6" height="40" fill="#f6e2c2" />
        <path d="M51 16 L55 8 L59 16 Z" fill="#16a34a" />
        <path d="M28 56 v-10 a4 4 0 0 1 8 0 v10 Z" fill="#b8652d" />
      </>
    ),
    palmier: (
      <>
        <path d="M32 58 C34 44 30 32 33 22" stroke="#9b6a3c" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M33 22 C22 14 10 16 6 24 C16 20 24 21 33 25 Z M33 22 C44 14 56 16 60 24 C50 20 42 21 33 25 Z M33 22 C28 12 20 8 14 9 C22 13 27 17 32 24 Z M33 22 C38 12 46 8 52 9 C44 13 39 17 34 24 Z" fill="#3f9d5a" />
      </>
    ),
    soleil: (
      <>
        <circle cx="32" cy="32" r="13" fill="#fbbf24" />
        <g stroke="#f97316" strokeWidth="4" strokeLinecap="round">
          <path d="M32 6 v8 M32 50 v8 M6 32 h8 M50 32 h8 M14 14 l6 6 M44 44 l6 6 M50 14 l-6 6 M14 50 l6 -6" />
        </g>
      </>
    ),
    avion: (
      <>
        <path d="M6 34 L58 22 L60 28 L10 40 Z" fill="#38bdf8" />
        <path d="M28 30 L22 12 L30 12 L40 28 Z M30 36 L26 52 L33 52 L40 34 Z" fill="#0ea5a4" />
        <path d="M8 36 L4 26 L10 26 L14 34 Z" fill="#0ea5a4" />
      </>
    ),
    caisse: (
      <>
        <rect x="10" y="18" width="44" height="36" rx="3" fill="#d97706" />
        <path d="M10 30 h44 M10 42 h44" stroke="#92400e" strokeWidth="3" />
        <path d="M14 22 L50 50" stroke="#92400e" strokeWidth="3" />
      </>
    ),
    annee: (
      <>
        <rect x="10" y="14" width="44" height="42" rx="5" fill="#fff" stroke="#e11d74" strokeWidth="3" />
        <rect x="10" y="14" width="44" height="11" rx="4" fill="#e11d74" />
        <path d="M20 10 v8 M44 10 v8" stroke="#2b2118" strokeWidth="4" strokeLinecap="round" />
        <g fill="#f97316">
          <circle cx="22" cy="34" r="3" />
          <circle cx="32" cy="34" r="3" />
          <circle cx="42" cy="34" r="3" />
          <circle cx="22" cy="45" r="3" />
          <circle cx="32" cy="45" r="3" />
        </g>
      </>
    ),
  }
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {shapes[icon]}
    </svg>
  )
}
