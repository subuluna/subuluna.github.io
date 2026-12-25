/** Pièces communes aux décors : porte, enfants, arbres, ciel. Une animation CSS remplace l'attribut `transform` : elle va toujours sur un groupe intérieur. */
import type { CSSProperties, ReactNode } from 'react'

export interface DoorStyle {
  shape: 'arche' | 'droite' | 'pointe' | 'ronde'
  wall: string
  frame: string
  leaf: [string, string]
  trim: string
  /** Couleur de la lumière derrière la porte. */
  glow: string
}

/** Contour d'une ouverture de demi-largeur `w`, du sol jusqu'à son sommet. */
function outline(shape: DoorStyle['shape'], w: number, top: number): string {
  switch (shape) {
    case 'droite':
      return `M${-w} 380 V${top + 12} q0 -12 12 -12 H${w - 12} q12 0 12 12 V380 Z`
    case 'pointe':
      return `M${-w} 380 V${top + 70} Q${-w} ${top + 28} 0 ${top} Q${w} ${top + 28} ${w} ${top + 70} V380 Z`
    case 'ronde':
      return `M${-w * 0.72} 380 A${w * 1.18} ${w * 1.4} 0 1 1 ${w * 0.72} 380 Z`
    default:
      return `M${-w} 380 V${top + w} a${w} ${w} 0 0 1 ${2 * w} 0 V380 Z`
  }
}

/** Porte à deux battants en perspective ; ouverte, elle éclaire la scène et lâche des étoiles. */
export function Door({ x, style, open, accent }: { x: number; style: DoorStyle; open: boolean; accent: string }) {
  const { shape, wall, frame, leaf, trim, glow } = style
  const id = `porte-${shape}`
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-125 380 V168 q0 -14 14 -14 H111 q14 0 14 14 V380 Z" fill={wall} />
      <path d="M-125 176 H125" stroke={trim} strokeWidth="6" opacity="0.55" />
      <g className="door" data-open={open}>
        <clipPath id={id}>
          <path d={outline(shape, 52, 184)} />
        </clipPath>
        <path d={outline(shape, 64, 168)} fill={frame} />
        <path d={outline(shape, 52, 184)} fill={glow} />
        <g clipPath={`url(#${id})`} className="door-light">
          <g className="spin" style={{ '--t': '18s' } as CSSProperties}>
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d="M0 290 L-16 90 H16 Z" fill="#fff" opacity="0.45" transform={`rotate(${i * 36} 0 290)`} />
            ))}
          </g>
        </g>
        {(['left', 'right'] as const).map((side, i) => (
          <g key={side} className={`door-leaf ${side}`}>
            <g clipPath={`url(#${id})`}>
              <rect x={i ? 0 : -60} y="160" width="60" height="230" fill={leaf[i]} />
              <rect x={i ? 9 : -43} y="312" width="34" height="56" rx="4" fill="none" stroke={trim} strokeWidth="3" />
              <rect x={i ? 9 : -43} y="238" width="34" height="62" rx="4" fill="none" stroke={trim} strokeWidth="3" />
              <circle cx={i ? 26 : -26} cy="269" r="7" fill={trim} />
            </g>
            <circle cx={i ? 7 : -7} cy="304" r="5" fill="#ffd166" />
          </g>
        ))}
        <path d={outline(shape, 70, 160)} fill="none" stroke={accent} strokeWidth="6" strokeLinejoin="round" />
      </g>
      {open &&
        Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`translate(0 270)`}>
            <path
              className="burst"
              d="M0 -9 L2.6 -2.6 9 0 2.6 2.6 0 9 -2.6 2.6 -9 0 -2.6 -2.6 Z"
              fill={['#ffd166', '#f97316', '#fff', accent][i % 4]}
              style={{ '--bx': `${Math.cos(i * 0.52) * (90 + (i % 3) * 40)}px`, '--by': `${Math.sin(i * 0.52) * 120 - 60}px`, animationDelay: `${(i % 4) * 0.12}s` } as CSSProperties}
            />
          </g>
        ))}
    </g>
  )
}

export interface KidLook {
  x: number
  robe: string
  height?: number
  /** Couleur du foulard ; sans foulard, l'enfant a les cheveux courts. */
  scarf?: string
  pants?: string
  skin?: string
  wave?: boolean
  /** Objet tenu à la main. */
  hold?: 'livre' | 'lanterne' | 'fleur' | 'ballon'
}

/** Un enfant articulé : il respire, cligne des yeux, salue, et saute quand la porte s'ouvre. */
export function Kid({ x, robe, height = 1, scarf, pants = '#6b3f22', skin = '#f2c29b', wave = false, hold, cheer = false, delay = 0 }: KidLook & { cheer?: boolean; delay?: number }) {
  const late: CSSProperties = { animationDelay: `${delay}s` }
  const hem = scarf ? -20 : -48
  return (
    <g transform={`translate(${x} 384) scale(${height})`}>
      <ellipse cx="0" cy="2" rx="32" ry="6" fill="#000" opacity="0.14" />
      <g className={cheer ? 'jump' : 'breathe'} style={late}>
        {[-15, 3].map((leg) => (
          <g key={leg}>
            <rect x={leg} y={hem - 4} width="12" height={-hem + 2} rx="5" fill={scarf ? skin : pants} />
            <path d={`M${leg - 2} -2 h15`} stroke="#5b3a1e" strokeWidth="6" strokeLinecap="round" />
          </g>
        ))}
        <g className="arm" style={late}>
          <path d="M-22 -98 Q-38 -78 -33 -60" stroke={robe} strokeWidth="11" fill="none" strokeLinecap="round" />
          <circle cx="-33" cy="-55" r="6" fill={skin} />
        </g>
        <path d={`M-22 ${hem} H22 q6 0 5 -6 Q27 -110 2 -118 h-4 Q-27 -110 -27 ${hem - 6} q-1 6 5 6 Z`} fill={robe} />
        <path d={`M-26 ${hem - 9} H26`} stroke="#fff" strokeWidth="3" opacity="0.55" />
        <g className={wave || cheer ? 'arm waving' : 'arm right'} style={late}>
          {wave || cheer ? (
            <>
              <path d="M22 -98 Q42 -114 41 -138" stroke={robe} strokeWidth="11" fill="none" strokeLinecap="round" />
              <circle cx="41" cy="-143" r="6" fill={skin} />
            </>
          ) : (
            <>
              <path d="M22 -98 Q38 -78 33 -60" stroke={robe} strokeWidth="11" fill="none" strokeLinecap="round" />
              <circle cx="33" cy="-55" r="6" fill={skin} />
              {hold && <Held item={hold} />}
            </>
          )}
        </g>
        {scarf && <path d="M-28 -134 a28 30 0 0 1 56 0 v16 q-28 24 -56 0 z" fill={scarf} />}
        <circle cx="0" cy="-136" r="20" fill={skin} />
        {scarf ? <path d="M-22 -140 a22 23 0 0 1 44 0 q-22 -15 -44 0 z" fill={scarf} /> : <path d="M-22 -138 q0 -22 22 -22 q22 0 22 22 q-8 -12 -20 -10 q-14 -2 -24 10 z" fill="#2b2118" />}
        <g className="blink" style={{ animationDelay: `${delay * 2}s` }}>
          <circle cx="-7" cy="-135" r="2.8" fill="#2b2118" />
          <circle cx="7" cy="-135" r="2.8" fill="#2b2118" />
        </g>
        <circle cx="-12" cy="-128" r="3.5" fill="#f2777a" opacity="0.5" />
        <circle cx="12" cy="-128" r="3.5" fill="#f2777a" opacity="0.5" />
        <path d={cheer ? 'M-6 -128 q6 10 12 0 z' : 'M-6 -127 q6 6 12 0'} stroke="#2b2118" strokeWidth="2.2" fill={cheer ? '#7a2a2a' : 'none'} strokeLinecap="round" />
      </g>
    </g>
  )
}

function Held({ item }: { item: NonNullable<KidLook['hold']> }) {
  return (
    <g transform="translate(35 -50)">
      {item === 'livre' && <path d="M-9 -9 Q0 -14 9 -9 V9 Q0 4 -9 9 Z M0 -11 V6" fill="#0ea5a4" stroke="#fff" strokeWidth="1.5" />}
      {item === 'lanterne' && (
        <>
          <circle r="18" cy="12" fill="#ffd166" opacity="0.4" className="twinkle" />
          <path d="M0 -4 V2 M-6 3 h12 l3 7 v9 l-3 5 h-12 l-3 -5 v-9 z" fill="#ffcf5a" stroke="#5b3a1e" strokeWidth="2" />
        </>
      )}
      {item === 'fleur' && (
        <>
          <path d="M0 6 V-22" stroke="#3f9d5a" strokeWidth="3" />
          {[0, 72, 144, 216, 288].map((angle) => (
            <circle key={angle} cx="0" cy="-32" r="5" fill="#f472b6" transform={`rotate(${angle} 0 -26)`} />
          ))}
          <circle cy="-26" r="4" fill="#ffd166" />
        </>
      )}
      {item === 'ballon' && (
        <>
          <path d="M0 0 Q6 -30 0 -62" stroke="#6e5d4c" strokeWidth="1.5" fill="none" />
          <ellipse cy="-80" rx="15" ry="19" fill="#f97316" />
          <ellipse cx="-5" cy="-87" rx="4" ry="6" fill="#fff" opacity="0.5" />
        </>
      )}
    </g>
  )
}

/** Répète un motif en boucle horizontale, sans couture : `width` est le pas du motif. */
export function Drift({ width, seconds, children }: { width: number; seconds: number; children: ReactNode }) {
  return (
    <g className="drift" style={{ '--w': `${-width}px`, '--t': `${seconds}s` } as CSSProperties}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${i * width} 0)`}>
          {children}
        </g>
      ))}
    </g>
  )
}

export const Cloud = ({ x, y, s = 1, fill = '#fff' }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <ellipse rx="56" ry="17" />
    <circle cx="-20" cy="-12" r="19" />
    <circle cx="12" cy="-18" r="25" />
    <circle cx="38" cy="-7" r="14" />
  </g>
)

export function Palm({ x, y = 380, s = 1, tone = '#3f9d5a' }: { x: number; y?: number; s?: number; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C 6 -80, -6 -150, 8 -230" stroke="#9b6a3c" strokeWidth="14" fill="none" strokeLinecap="round" />
      <g className="sway" fill={tone}>
        <path d="M8 -230 C -30 -250, -70 -240, -90 -215 C -60 -230, -30 -230, 8 -222 Z M8 -230 C 40 -255, 85 -250, 100 -220 C 70 -235, 40 -232, 8 -222 Z" />
        <path d="M8 -230 C -10 -270, -50 -285, -75 -280 C -40 -268, -15 -252, 6 -224 Z M8 -230 C 25 -272, 60 -288, 85 -282 C 55 -268, 30 -252, 10 -224 Z" />
        <path d="M8 -230 C 4 -260, 10 -285, 22 -300 C 18 -275, 16 -255, 12 -226 Z" />
      </g>
    </g>
  )
}

export const Tree = ({ x, y = 380, s = 1, tone = '#4fb36a', dark = '#3f9d5a' }: { x: number; y?: number; s?: number; tone?: string; dark?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-7 0 L-4 -80 H4 L7 0 Z" fill="#8a5a33" />
    <g className="sway">
      <circle cx="-26" cy="-96" r="30" fill={dark} />
      <circle cx="26" cy="-98" r="30" fill={dark} />
      <circle cy="-120" r="38" fill={tone} />
    </g>
  </g>
)

/** Particules : poussière, neige, feuilles, étoiles. Positions fixes, pour un dessin stable d'un rendu à l'autre. */
export function Specks({ count, move, colors, size = 3, area = [0, 0, 800, 370], leaf = false }: { count: number; move: 'rise' | 'fall' | 'twinkle'; colors: string[]; size?: number; area?: [number, number, number, number]; leaf?: boolean }) {
  const [x0, y0, w, h] = area
  return Array.from({ length: count }, (_, i) => {
    const x = x0 + ((i * 137.5) % w)
    const y = y0 + ((i * 89.3 + 23) % h)
    const r = size * (0.6 + ((i * 7) % 5) / 6)
    const style: CSSProperties = { animationDelay: `${-((i * 1.7) % 9)}s`, animationDuration: `${move === 'twinkle' ? 2 + (i % 4) : 7 + (i % 5)}s` }
    return (
      <g key={i} transform={`translate(${x} ${y})`}>
        {leaf ? <path className={move} style={style} d={`M0 ${-r} Q${r * 1.3} 0 0 ${r} Q${-r * 1.3} 0 0 ${-r}`} fill={colors[i % colors.length]} /> : <circle className={move} style={style} r={r} fill={colors[i % colors.length]} />}
      </g>
    )
  })
}

export const Bird = ({ x, y, s = 1, tone = '#5b4a3a', delay = 0 }: { x: number; y: number; s?: number; tone?: string; delay?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="flap" style={{ animationDelay: `${-delay}s` }} d="M-16 -4 Q-8 -14 0 0 Q8 -14 16 -4" stroke={tone} strokeWidth="3" fill="none" strokeLinecap="round" />
  </g>
)

/** Maison simple, avec toit et fenêtres éclairées. */
export const House = ({ x, y = 380, w = 110, h = 120, wall, roof, flat = false }: { x: number; y?: number; w?: number; h?: number; wall: string; roof: string; flat?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx="5" fill={wall} />
    {flat ? <rect x={-w / 2 - 6} y={-h - 10} width={w + 12} height="14" rx="4" fill={roof} /> : <path d={`M${-w / 2 - 12} ${-h + 2} L0 ${-h - w * 0.45} L${w / 2 + 12} ${-h + 2} Z`} fill={roof} />}
    {[-0.26, 0.26].map((dx) => (
      <path key={dx} d={`M${dx * w - 10} ${-h * 0.45} v-18 a10 10 0 0 1 20 0 v18 z`} fill="#ffd98a" className="twinkle" style={{ animationDuration: `${5 + dx * 6}s` }} />
    ))}
  </g>
)
