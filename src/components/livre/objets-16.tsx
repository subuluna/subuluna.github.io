/** Chapitre 16 : l'hôpital, la valise, l'horloge suisse, le miḥrâb. */

/** Une niche de mosquée, de (0, 0), le milieu du bas ; 230 de haut. */
export const Niche = () => (
  <g>
    <path d="M-86 0 V-150 Q-86 -214 0 -240 Q86 -214 86 -150 V0 Z" fill="#d9a03c" />
    <path d="M-76 0 V-148 Q-76 -204 0 -228 Q76 -204 76 -148 V0 Z" fill="#1f8a80" />
    <path d="M-52 0 V-128 Q-52 -174 0 -196 Q52 -174 52 -128 V0 Z" fill="#fff0cf" />
    <path d="M-52 0 V-128 Q-52 -174 0 -196 V0 Z" fill="#e9cf9c" />
    {[-64, 64].map((x) => [-20, -52, -84, -116].map((y) => <path key={`${x}${y}`} d={`M${x} ${y - 9} l8 9 l-8 9 l-8 -9 Z`} fill="#ffcf70" />))}
    <path d="M0 -186 V-154" stroke="#a8741a" strokeWidth="2.4" />
    <path d="M-10 -154 h20 l-4 22 h-12 Z" fill="#ffd45c" stroke="#a8741a" strokeWidth="2" />
  </g>
)

/** L'horloge ronde du couloir. */
export const Horloge = ({ r = 40 }: { r?: number }) => (
  <g>
    <circle r={r} fill="#c8274f" />
    <circle r={r * 0.86} fill="#fffdf6" />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={`M0 ${-r * 0.76} V${-r * 0.62}`} transform={`rotate(${i * 30})`} stroke="#26314a" strokeWidth={r * 0.07} />
    ))}
    <path d={`M0 0 V${-r * 0.56} M0 0 L${r * 0.36} ${r * 0.16}`} stroke="#26314a" strokeWidth={r * 0.1} strokeLinecap="round" />
    <circle r={r * 0.09} fill="#c8274f" />
  </g>
)

/** Un lit d'hôpital. (0, 0) : le pied du chevet ; 250 de long, oreiller à gauche. */
export const LitBlanc = ({ platre = false }: { platre?: boolean }) => (
  <g>
    <path d="M0 0 V-126 M250 0 V-84" stroke="#9fb0bd" strokeWidth="9" strokeLinecap="round" />
    <path d="M0 -40 H250" stroke="#9fb0bd" strokeWidth="10" />
    <rect x="4" y="-70" width="242" height="26" rx="10" fill="#fff" />
    <path d="M94 -72 Q140 -98 246 -80 V-44 H94 Z" fill="#7cc0d8" />
    <path d="M94 -72 Q140 -98 246 -80 V-70 Q140 -88 94 -62 Z" fill="#fff" />
    {platre && (
      <>
        <path d="M168 -84 L226 -122" stroke="#fff" strokeWidth="28" strokeLinecap="round" />
        <path d="M168 -72 L230 -110" stroke="#d3dde4" strokeWidth="3" />
        <path d="M190 -106 l4 9 M200 -112 l4 9 M210 -118 l4 9" stroke="#c8274f" strokeWidth="3" />
      </>
    )}
  </g>
)

export const Hopital = () => (
  <>
    <ellipse cx="50" cy="92" rx="42" ry="4" fill="#3a2414" opacity="0.2" />
    <path d="M10 34 H90 V90 H10 Z" fill="#f4f7f8" />
    <path d="M70 34 H90 V90 H70 Z" fill="#d5e0e6" />
    <path d="M30 12 H70 V34 H30 Z" fill="#fff" />
    <path d="M7 32 H93 V38 H7 Z M27 9 H73 V14 H27 Z" fill="#5fb3c9" />
    <path d="M55.5 16.5 a8 8 0 1 0 0 13 a6.4 6.4 0 1 1 0 -13 Z" fill="#d8262f" />
    <path d="M17 46 h13 v14 h-13 Z M70 46 h13 v14 h-13 Z M17 68 h13 v14 h-13 Z M70 68 h13 v14 h-13 Z M43 44 h14 v12 h-14 Z" fill="#7fc3e2" />
    <path d="M40 90 V66 a10 10 0 0 1 20 0 V90 Z" fill="#1f8a80" />
    <path d="M50 57 V90" stroke="#fff" strokeWidth="2" />
  </>
)

export const Mihrab = () => (
  <>
    <rect x="4" y="4" width="92" height="92" rx="9" fill="#f7e5c0" />
    <path d="M4 84 H96 V87 Q96 96 87 96 H13 Q4 96 4 87 Z" fill="#a81f3d" />
    <g transform="translate(50 86) scale(0.32)">
      <Niche />
    </g>
  </>
)
