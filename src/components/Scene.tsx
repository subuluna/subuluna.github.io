import type { ReactNode } from 'react'
import { imageOf, slots, type SlotId } from '../assets/media/manifest'
import type { WordIcon } from '../data/adventures'

/**
 * La ruelle du conte, dessinée en SVG : ciel, palmiers, lanternes, la grande porte et les enfants.
 * Si une image validée a été déposée dans src/assets/media/, elle remplace le dessin.
 */
export type Plan = 'groupe' | 'grande_soeur' | 'porte' | 'garcon'

const MEDIA: Record<Plan, SlotId> = { groupe: 'conteur', grande_soeur: 'soeurs', porte: 'porte', garcon: 'garcon' }

export function Scene({ plan = 'groupe', open = false, accent = '#0ea5a4', className = '', children }: { plan?: Plan | string; open?: boolean; accent?: string; className?: string; children?: ReactNode }) {
  const shot: Plan = plan === 'grande_soeur' || plan === 'porte' || plan === 'garcon' ? plan : 'groupe'
  const photo = imageOf(MEDIA[shot])
  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      {photo ? (
        <img src={photo} alt={slots[MEDIA[shot]].alt} className="absolute inset-0 -z-10 size-full object-cover" />
      ) : (
        <Alley plan={shot} open={open} accent={accent} />
      )}
      {children}
    </div>
  )
}

function Alley({ plan, open, accent }: { plan: Plan; open: boolean; accent: string }) {
  const doorX = plan === 'porte' || plan === 'garcon' ? 470 : 560
  return (
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full" aria-hidden>
      <defs>
        <linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9a8" />
          <stop offset="0.55" stopColor="#ffeed6" />
          <stop offset="1" stopColor="#fff8ee" />
        </linearGradient>
        <radialGradient id="soleil">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.5" stopColor="#ffd27a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lumiere">
          <stop offset="0" stopColor="#fff7d1" />
          <stop offset="1" stopColor="#ffc35c" />
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#ciel)" />
      <circle cx="640" cy="95" r="110" fill="url(#soleil)" className="float" />
      <g fill="#fff" opacity="0.8" className="float" style={{ animationDuration: '7s' }}>
        <ellipse cx="160" cy="70" rx="56" ry="16" />
        <ellipse cx="195" cy="58" rx="34" ry="16" />
        <ellipse cx="470" cy="48" rx="40" ry="11" />
      </g>
      <g stroke="#7a4a2a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.55">
        <path d="M90 110 q7 -7 14 0 q7 -7 14 0" />
        <path d="M128 95 q5 -5 10 0 q5 -5 10 0" />
      </g>

      {/* Maisons du fond */}
      <g fill="#f1d9b5">
        <rect x="-10" y="150" width="200" height="220" rx="8" />
        <rect x="200" y="120" width="170" height="250" rx="8" />
        <rect x="660" y="140" width="160" height="230" rx="8" />
      </g>
      <g fill="#e7c69a">
        <path d="M40 200 v-20 a22 22 0 0 1 44 0 v20 z" />
        <path d="M110 200 v-20 a22 22 0 0 1 44 0 v20 z" />
        <path d="M240 175 v-22 a24 24 0 0 1 48 0 v22 z" />
        <path d="M300 175 v-22 a24 24 0 0 1 48 0 v22 z" />
        <path d="M700 190 v-20 a22 22 0 0 1 44 0 v20 z" />
      </g>
      <g fill="#ffcf7a" opacity="0.75" className="twinkle" style={{ animationDuration: '3.5s' }}>
        <path d="M46 200 v-18 a16 16 0 0 1 32 0 v18 z" />
        <path d="M306 175 v-20 a18 18 0 0 1 36 0 v20 z" />
      </g>

      {/* Mur de la porte */}
      <rect x={doorX - 130} y="130" width="260" height="250" rx="10" fill="#f6e2c2" />
      <path d={`M${doorX - 130} 150 h260`} stroke="#e3c08f" strokeWidth="6" />
      <Palm x={doorX - 175} />
      <Palm x={doorX + 175} flip />
      <Lantern x={doorX - 90} />
      <Lantern x={doorX + 90} />

      {/* La porte */}
      <g className="door" data-open={open}>
        <path d={`M${doorX - 62} 380 v-150 a62 62 0 0 1 124 0 v150 z`} fill="#8a4b22" />
        <path d={`M${doorX - 52} 380 v-146 a52 52 0 0 1 104 0 v146 z`} fill="url(#lumiere)" className="door-light" />
        <g className="door-leaf left">
          <path d={`M${doorX - 52} 380 v-146 a52 52 0 0 1 52 -52 v198 z`} fill="#b8652d" />
          <path d={`M${doorX - 42} 370 v-60 h32 v60 z M${doorX - 42} 300 v-60 a34 40 0 0 1 32 -38 v98 z`} fill="none" stroke="#e8a04f" strokeWidth="3" />
          <circle cx={doorX - 10} cy="300" r="5" fill="#ffd166" />
        </g>
        <g className="door-leaf right">
          <path d={`M${doorX} 182 a52 52 0 0 1 52 52 v146 h-52 z`} fill="#a85a26" />
          <path d={`M${doorX + 10} 370 v-60 h32 v60 z M${doorX + 10} 202 a34 40 0 0 1 32 38 v60 h-32 z`} fill="none" stroke="#e8a04f" strokeWidth="3" />
          <circle cx={doorX + 10} cy="300" r="5" fill="#ffd166" />
        </g>
        <path d={`M${doorX - 70} 384 v-154 a70 70 0 0 1 140 0 v154`} fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Sol */}
      <path d="M0 370 H800 V450 H0 Z" fill="#ecd3ad" />
      <g stroke="#dcbb8c" strokeWidth="2">
        <path d="M0 395 H800 M0 422 H800" />
        <path d="M60 370 v25 M180 370 v25 M300 370 v25 M420 370 v25 M540 370 v25 M660 370 v25 M780 370 v25 M120 395 v27 M240 395 v27 M360 395 v27 M480 395 v27 M600 395 v27 M720 395 v27" />
      </g>
      <Flowers x={doorX - 120} />
      <Flowers x={doorX + 100} />

      {plan === 'groupe' && (
        <>
          <Kid x={150} robe="#e98aa6" scarf height={1.15} wave />
          <Kid x={250} robe="#4caf72" scarf height={0.85} />
          <Kid x={340} robe="#efe2cc" belt height={1} />
        </>
      )}
      {plan === 'grande_soeur' && (
        <>
          <Kid x={200} robe="#e98aa6" scarf height={1.25} wave />
          <Kid x={300} robe="#4caf72" scarf height={0.92} />
        </>
      )}
      {(plan === 'porte' || plan === 'garcon') && <Kid x={doorX + 140} robe="#efe2cc" belt height={1.1} wave={open} />}
    </svg>
  )
}

function Palm({ x, flip = false }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
      <path d="M0 380 C 6 300, -6 230, 8 150" stroke="#9b6a3c" strokeWidth="14" fill="none" strokeLinecap="round" />
      <g className="sway" fill="#3f9d5a">
        <path d="M8 150 C -30 130, -70 140, -90 165 C -60 150, -30 150, 8 158 Z" />
        <path d="M8 150 C 40 125, 85 130, 100 160 C 70 145, 40 148, 8 158 Z" />
        <path d="M8 150 C -10 110, -50 95, -75 100 C -40 112, -15 128, 6 156 Z" fill="#4fb36a" />
        <path d="M8 150 C 25 108, 60 92, 85 98 C 55 112, 30 128, 10 156 Z" fill="#4fb36a" />
        <path d="M8 150 C 4 120, 10 95, 22 80 C 18 105, 16 125, 12 154 Z" fill="#2f8a4b" />
      </g>
    </g>
  )
}

function Lantern({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 205)`}>
      <path d="M0 -25 v12" stroke="#5b3a1e" strokeWidth="3" />
      <circle r="22" fill="#ffd166" opacity="0.35" className="twinkle" />
      <path d="M-9 -13 h18 l5 10 v16 l-5 8 h-18 l-5 -8 v-16 z" fill="#ffcf5a" stroke="#5b3a1e" strokeWidth="3" />
    </g>
  )
}

function Flowers({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 372)`}>
      <ellipse cx="10" cy="2" rx="34" ry="12" fill="#4fb36a" />
      {[
        [-12, -6, '#f472b6'],
        [4, -10, '#fb923c'],
        [20, -5, '#fff'],
        [32, -8, '#f472b6'],
        [-2, 0, '#fff'],
      ].map(([cx, cy, fill], i) => (
        <circle key={i} cx={cx} cy={cy} r="5" fill={fill as string} />
      ))}
    </g>
  )
}

/** Un enfant de la ruelle, en formes simples. */
function Kid({ x, robe, height = 1, scarf = false, belt = false, wave = false }: { x: number; robe: string; height?: number; scarf?: boolean; belt?: boolean; wave?: boolean }) {
  return (
    // L'animation CSS remplacerait l'attribut transform : elle va sur un groupe intérieur.
    <g transform={`translate(${x} 380) scale(${height})`}>
      <g className="float" style={{ animationDuration: `${3 + height}s` }}>
      <ellipse cx="0" cy="2" rx="32" ry="6" fill="#000" opacity="0.1" />
      <rect x="-15" y={belt ? -52 : -24} width="12" height={belt ? 50 : 22} rx="5" fill={belt ? '#6b3f22' : '#f2c29b'} />
      <rect x="3" y={belt ? -52 : -24} width="12" height={belt ? 50 : 22} rx="5" fill={belt ? '#6b3f22' : '#f2c29b'} />
      <path d="M-18 -2 h16 M2 -2 h16" stroke="#7a4a2a" strokeWidth="5" strokeLinecap="round" />
      <path d={`M-22 ${belt ? -48 : -20} L-28 ${belt ? -48 : -20} Q-30 -110 -2 -118 h4 Q30 -110 28 ${belt ? -48 : -20} Z`} fill={robe} />
      {belt && <rect x="-28" y="-62" width="56" height="7" rx="3" fill="#8b5a2b" />}
      <path d="M-24 -100 Q-38 -78 -32 -60" stroke={robe} strokeWidth="11" fill="none" strokeLinecap="round" />
      <path
        d={wave ? 'M24 -100 Q42 -120 40 -140' : 'M24 -100 Q38 -78 32 -60'}
        stroke={robe}
        strokeWidth="11"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={wave ? 40 : 32} cy={wave ? -144 : -56} r="6" fill="#f2c29b" />
      {scarf ? (
        <path d="M-27 -132 a27 30 0 0 1 54 0 v14 q-27 22 -54 0 z" fill="#f4ead8" />
      ) : (
        <path d="M-23 -142 a23 24 0 0 1 46 0 q-6 -8 -23 -8 q-17 0 -23 8 z" fill="#2b2118" />
      )}
      <circle cx="0" cy="-136" r="20" fill="#f2c29b" />
      {scarf ? <path d="M-21 -142 a21 22 0 0 1 42 0 q-21 -14 -42 0 z" fill="#f4ead8" /> : <path d="M-21 -140 q4 -18 21 -18 q17 0 21 18 q-10 -10 -21 -8 q-11 -2 -21 8 z" fill="#2b2118" />}
      <circle cx="-7" cy="-135" r="2.6" fill="#2b2118" />
      <circle cx="7" cy="-135" r="2.6" fill="#2b2118" />
      <circle cx="-12" cy="-128" r="3.5" fill="#f59e9e" opacity="0.6" />
      <circle cx="12" cy="-128" r="3.5" fill="#f59e9e" opacity="0.6" />
      <path d="M-6 -127 q6 6 12 0" stroke="#2b2118" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </g>
    </g>
  )
}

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
