import { illustration } from './Illustration'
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
 * Hors de l'écran, les animations s'arrêtent.
 */
export function Scene({ theme = 1, plan = 'groupe', open = false, accent, className = '', children }: { theme?: number; plan?: Plan | string; open?: boolean; accent?: string; className?: string; children?: ReactNode }) {
  const shot: Plan = plan === 'grande_soeur' || plan === 'porte' || plan === 'garcon' ? plan : 'groupe'
  const decor = themeOf(theme)
  // Les photos validées montrent la ruelle : elles ne remplacent que ce décor-là.
  const photo = decor.id === 'ruelle' && !open ? imageOf(MEDIA[shot]) : undefined
  const street = decor.id === 'ruelle' && (shot === 'porte' || shot === 'groupe' || open) ? imageOf('porte') : undefined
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
      {street ? (
        <Ruelle src={street} open={open} plan={shot} />
      ) : photo ? (
        <img src={photo} alt={slots[MEDIA[shot]].alt} loading="lazy" className="scene-layer -z-10 object-cover" style={{ '--depth': 1, scale: '1.02' } as React.CSSProperties} />
      ) : (
        <Stage theme={decor} plan={shot} open={open} accent={accent ?? decor.accent} />
      )}
      {children}
    </div>
  )
}

// Les battants sont deux fragments de la meme image, aux coordonnees de la porte.
function Ruelle({ src, open, plan }: { src: string; open: boolean; plan: Plan }) {
  const id = useId()
  const arch = 'M997 739 V389 A211 208 0 0 1 1419 389 L1422 739 Z'
  return (
    <div className="scene-camera absolute inset-0 -z-10" data-open={open}>
      <svg className="scene-layer" style={{ '--depth': 1, scale: '1.02' } as React.CSSProperties}
        viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" role="img"
        aria-label={plan === 'porte' ? slots.porte.alt : 'Les deux sœurs et le garçon devant la porte de la ruelle'}>
        <defs>
          <clipPath id={id}><path d={arch} /></clipPath>
          <radialGradient id={id + '-light'}>
            <stop stopColor="#fffef0" />
            <stop offset="0.74" stopColor="#ffe4a3" />
            <stop offset="1" stopColor="#dc852c" />
          </radialGradient>
        </defs>
        <image href={src} width="1672" height="941" />
        <g className="door" data-open={open} clipPath={`url(#${id})`}>
          <path className="door-light" d={arch} fill={`url(#${id}-light)`} />
          {[996, 1207].map((x, i) => (
            <g key={x} transform={`translate(${x} 180)`}>
              <g className={i ? 'door-leaf right' : 'door-leaf left'} style={{ transformBox: 'view-box', transformOrigin: i ? '216px 280px' : '0px 280px' }}>
                <svg width="216" height="560" overflow="hidden">
                  <image href={src} x={-x} y="-180" width="1672" height="941" />
                </svg>
              </g>
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}

const Layer = ({ depth, children }: { depth: number; children: ReactNode }) => (
  <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" className="scene-layer" style={{ '--depth': depth } as React.CSSProperties}>
    {children}
  </svg>
)

function Terrasse({ wood }: { wood: boolean }) {
  const id = useId()
  return (
    <g>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor={wood ? '#a2653a' : '#cda481'} />
        <stop offset=".35" stopColor={wood ? '#e5aa66' : '#fce5c5'} />
        <stop offset="1" stopColor={wood ? '#bc7541' : '#dfbf9e'} />
      </linearGradient>
      <rect x="-40" y="357" width="880" height="140" fill={`url(#${id})`} />
      {[358, 369, 386, 411, 446].map((y, i) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M-40 0 H840" stroke="#57361f" opacity=".54" strokeWidth="2" />
          <path d="M-40 2 H840" stroke="#fff4d8" opacity=".66" />
          {Array.from({ length: 6 }, (_, j) => (
            <path key={j} d={`M${j * 170 + (i % 2) * 85} 0 l${(j - 2) * 7} ${[11, 17, 25, 35, 40][i]}`} stroke="#5d3925" opacity=".4" />
          ))}
        </g>
      ))}
    </g>
  )
}

// Contours du cadre et des battants dans chaque vignette de 380 x 395.
function Porte3D({ theme, src, open }: { theme: Theme; src: string; open: boolean }) {
  const id = useId()
  const round = theme.door.shape === 'ronde'
  const flat = theme.door.shape === 'droite'
  const port = theme.id === 'port'
  const frame = round ? 'M190 42 A176 176 0 1 1 189.9 42Z'
    : flat ? (port ? 'M20 26 H360 V394 H20Z' : 'M33 31 H347 V394 H33Z')
    : 'M28 393 V180 Q31 88 190 13 Q349 88 352 180 V393Z'
  const opening = round ? 'M190 91 A126 127 0 1 1 189.9 91Z'
    : flat ? (port ? 'M58 62 H322 V391 H58Z' : 'M79 84 H301 V388 H79Z')
    : theme.id === 'oasis' ? 'M81 387 V187 A109 106 0 0 1 299 187 V387Z'
    : 'M81 389 V180 Q81 127 190 70 Q299 127 299 180 V389Z'
  return (
    <g transform="translate(446 145) scale(.6)" className="door" data-open={open}>
      <ellipse cx="190" cy="391" rx="177" ry="14" opacity=".28" fill="#331b12" />
      <defs>
        <clipPath id={id}><path d={frame} /></clipPath>
        <clipPath id={id + '-inside'}><path d={opening} /></clipPath>
        <radialGradient id={id + '-glow'}>
          <stop stopColor="#fffef2" />
          <stop offset="1" stopColor={theme.door.glow} />
        </radialGradient>
      </defs>
      <image href={src} width="380" height="395" clipPath={`url(#${id})`} />
      <g clipPath={`url(#${id}-inside)`}>
        <path className="door-light" d={opening} fill={`url(#${id}-glow)`} />
        {[0, 190].map(x => (
          <g key={x} transform={`translate(${x} 0)`}>
            <g className={x ? 'door-leaf right' : 'door-leaf left'} style={{ transformBox: 'view-box', transformOrigin: x ? '112px 240px' : '78px 240px', transform: open ? 'scaleX(.22)' : 'scaleX(1)' }}>
              <svg width="190" height="395" overflow="hidden">
                <image href={src} x={-x} width="380" height="395" />
              </svg>
            </g>
          </g>
        ))}
      </g>
    </g>
  )
}

/** Mémorisé : toucher une carte de l'atelier ne redessine pas tout le décor. */
const Stage = memo(function Stage({ theme, plan, open, accent }: { theme: Theme; plan: Plan; open: boolean; accent: string }) {
  const sky = useId()
  const { Far, Mid, Near, Motion } = theme
  const background = illustration('decor-' + theme.id)
  const door = illustration('porte-' + theme.id)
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
        {!background && <Far />}
      </Layer>
      <Layer depth={1}>
        {background ? (
          <image href={background} x="-10" y="-6" width="820" height="462" preserveAspectRatio="xMidYMid slice" />
        ) : <Mid />}
        {Motion && <Motion />}
      </Layer>
      <Layer depth={2}>
        {!background && <rect x="-60" y="372" width="920" height="140" fill={theme.ground[0]} />}
        {!background && <path d="M-60 372 H860 M-60 400 H860 M-60 430 H860" stroke={theme.ground[1]} strokeWidth="3" opacity="0.6" />}
        {['port', 'oasis', 'bibliotheque', 'medina', 'ciel'].includes(theme.id) && (
          <Terrasse wood={theme.id === 'port' || theme.id === 'oasis'} />
        )}
        {door ? <Porte3D src={door} theme={theme} open={open} /> : <Door x={560} style={theme.door} open={open} accent={accent} />}
        {theme.cast.map((kid, i) => {
          const role = kid.scarf ? 'fille' : 'garcon'
          const scene = theme.id === 'saisons' ? (kid.scarf ? 'bibliotheque' : 'ciel') : theme.id
          const second = i === 2 && (scene === 'soleil' || scene === 'medina')
          const src = illustration(`${role}-${scene}${second ? '-2' : ''}`)
          if (!src) return <Kid key={i} {...kid} cheer={open} delay={i * 0.35} />
          return (
            <g key={i} transform={`translate(${Math.max(kid.x, 138)} 384) scale(${kid.height ?? 1})`}>
              <ellipse rx="36" ry="6" fill="#341a0e" opacity=".27" />
              <g className={open ? 'jump' : 'breathe'} style={{ animationDelay: `${i * 0.35}s` }}>
                <image href={src} x="-50" y="-166" width="100" height="166" preserveAspectRatio="xMidYMax meet" />
              </g>
            </g>
          )
        })}
      </Layer>
      <Layer depth={3.4}>
        <Near />
      </Layer>
    </div>
  )
})

/** Images des mots-repères, pour le jeu d'association. */
export function WordPicture({ icon, className = 'size-16' }: { icon: WordIcon; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <image href={illustration(icon)} x="2" y="2" width="60" height="60" />
    </svg>
  )
}
