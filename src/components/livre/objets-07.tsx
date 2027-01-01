/** Chapitre 7 : l'école, le marché, le globe et les drapeaux, chacun sur 100 × 100. */
import { useId, type ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Robe } from './decors-03'
import { LeProfesseur } from './decors-04'
import { Store } from './objets-05'

/** Le cheikh Bilâl, directeur de l'école depuis cette année. */
export const LeDirecteur = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <Robe x={x} y={y} h={h} ton="#f6eddc" ombre="#cdb993">
    <path d="M-22 -96 Q-32 -56 -28 -9 L-13 -7 Q-14 -60 -8 -98 Z M22 -96 Q32 -56 28 -9 L13 -7 Q14 -60 8 -98 Z" fill="#7a4a2c" />
    <path d="M-8 -98 Q-14 -60 -13 -7 M8 -98 Q14 -60 13 -7" stroke="#e0aa32" strokeWidth="2.4" fill="none" />
    <image href={illustration('portrait-sage')} x="-34" y="-162" width="68" height="70" preserveAspectRatio="xMidYMax meet" />
  </Robe>
)

const Fond = ({ mur, children }: { mur: string; children: ReactNode }) => {
  const id = useId()
  return (
    <>
      <clipPath id={id}>
        <rect x="4" y="4" width="92" height="92" rx="9" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x="4" y="4" width="92" height="92" fill={mur} />
        {children}
      </g>
    </>
  )
}

/** Le jeune professeur, devant son tableau. */
export const Maitre = () => (
  <Fond mur="#f7e3bd">
    <rect x="9" y="10" width="82" height="50" rx="3" fill="#b8652d" />
    <rect x="13" y="14" width="74" height="42" fill="#1f6f5c" />
    <text x="78" y="36" textAnchor="middle" fontSize="19" fontFamily="Amiri" fill="#fff">ا</text>
    <text x="22" y="36" textAnchor="middle" fontSize="19" fontFamily="Amiri" fill="#fff">ب</text>
    <LeProfesseur x={50} y={146} h={82} />
  </Fond>
)

export const Directeur = () => (
  <Fond mur="#dcefe6">
    <rect x="10" y="12" width="17" height="30" rx="2" fill="#c08a4a" />
    <path d="M13 16 h3 v22 h-3 Z M18 16 h3 v22 h-3 Z M23 18 h2 v20 h-2 Z" fill="#c8274f" />
    <rect x="74" y="12" width="17" height="22" rx="2" fill="#e0aa32" />
    <rect x="77" y="15" width="11" height="16" fill="#fff4e0" />
    <LeDirecteur x={50} y={140} h={80} />
    <rect x="4" y="80" width="92" height="16" fill="#8b4a22" />
    <rect x="4" y="78" width="92" height="5" fill="#e2a35e" />
    <rect x="30" y="80" width="40" height="13" rx="2" fill="#fff4e0" stroke="#e0aa32" strokeWidth="1.4" />
    <text x="50" y="90.5" textAnchor="middle" fontSize="12" fontFamily="Amiri" fill="#26346f">مُدِير</text>
  </Fond>
)

/** Un étal du marché, de (0, 0), le milieu de sa base ; 90 de large, 84 de haut. */
export const EtalMarche = ({ fruits, ton = 0 }: { fruits: [string, string, string]; ton?: number }) => (
  <g>
    <path d="M-40 0 V-72 M40 0 V-72" stroke="#7a4320" strokeWidth="4" />
    <path d="M-44 -34 H44 L38 0 H-38 Z" fill="#a9632f" />
    <path d="M-42 -24 H42 M-40 -12 H40" stroke="#7a4320" strokeWidth="1.8" />
    <rect x="-46" y="-37" width="92" height="5" rx="1.5" fill="#e2a35e" />
    {fruits.map((n, i) => (
      <g key={n}>
        <image href={illustration(n)} x={-43 + i * 29} y="-60" width="26" height="25" />
      </g>
    ))}
    <g transform={`translate(-47 -84) ${ton ? 'scale(1 1)' : ''}`}>
      <Store w={94} h={16} n={ton ? 7 : 9} />
    </g>
  </g>
)

export const Marche = () => (
  <Fond mur="#a9dcf5">
    <image href={illustration('soleil')} x="68" y="6" width="22" height="22" />
    <path d="M4 60 h14 v-14 h16 v8 h18 v-16 h16 v12 h28 V96 H4 Z" fill="#f0cf9f" />
    <rect x="4" y="82" width="92" height="14" fill="#d9ae78" />
    <g transform="translate(28 84) scale(0.56)">
      <EtalMarche fruits={['pomme', 'bananes', 'raisin']} />
    </g>
    <g transform="translate(66 93) scale(0.74)">
      <EtalMarche fruits={['pasteque', 'abricots', 'figues']} ton={1} />
    </g>
  </Fond>
)

/* ---------- Les drapeaux ---------- */

const Drapeau = ({ children }: { children: ReactNode }) => {
  const id = useId()
  return (
    <>
      <clipPath id={id}>
        <rect x="5" y="21" width="90" height="60" rx="5" />
      </clipPath>
      <rect x="7" y="25" width="90" height="60" rx="5" fill="#3a2414" opacity="0.2" />
      <g clipPath={`url(#${id})`}>
        {children}
        <path d="M5 21 h22 q-8 30 0 60 h-22 Z M50 21 h20 q-8 30 0 60 h-20 Z" fill="#fff" opacity="0.13" />
      </g>
      <rect x="5" y="21" width="90" height="60" rx="5" fill="none" stroke="#3a2414" strokeOpacity="0.25" strokeWidth="1" />
    </>
  )
}

/** Une étoile à cinq branches, de rayon 1. */
const BRANCHES = Array.from({ length: 10 }, (_, i) => {
  const [r, a] = [i % 2 ? 0.382 : 1, (i * Math.PI) / 5 - Math.PI / 2]
  return `${(r * Math.cos(a)).toFixed(3)} ${(r * Math.sin(a)).toFixed(3)}`
}).join(' L')
const Pointe = ({ x, y, r, tour = 0, ton }: { x: number; y: number; r: number; tour?: number; ton: string }) => <path d={`M${BRANCHES} Z`} transform={`translate(${x} ${y}) rotate(${tour}) scale(${r})`} fill={ton} />

export const Inde = () => (
  <Drapeau>
    <path d="M5 21 h90 v20 h-90 Z" fill="#ff9933" />
    <path d="M5 41 h90 v20 h-90 Z" fill="#fff" />
    <path d="M5 61 h90 v20 h-90 Z" fill="#138808" />
    <circle cx="50" cy="51" r="8.4" fill="none" stroke="#1a2f8f" strokeWidth="1.4" />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d="M50 43 V59" transform={`rotate(${i * 15} 50 51)`} stroke="#1a2f8f" strokeWidth="0.6" />
    ))}
    <circle cx="50" cy="51" r="1.6" fill="#1a2f8f" />
  </Drapeau>
)

export const Chine = () => (
  <Drapeau>
    <rect x="5" y="21" width="90" height="60" fill="#de2910" />
    <Pointe x={20} y={36} r={9} ton="#ffde00" />
    <Pointe x={35} y={27} r={3} tour={24} ton="#ffde00" />
    <Pointe x={41} y={33} r={3} tour={46} ton="#ffde00" />
    <Pointe x={41} y={42} r={3} ton="#ffde00" />
    <Pointe x={35} y={48} r={3} tour={22} ton="#ffde00" />
  </Drapeau>
)

export const Japon = () => (
  <Drapeau>
    <rect x="5" y="21" width="90" height="60" fill="#fff" />
    <circle cx="50" cy="51" r="18" fill="#bc002d" />
  </Drapeau>
)

export const France = () => (
  <Drapeau>
    <path d="M5 21 h30 v60 h-30 Z" fill="#1f3f94" />
    <path d="M35 21 h30 v60 h-30 Z" fill="#fff" />
    <path d="M65 21 h30 v60 h-30 Z" fill="#e1374a" />
  </Drapeau>
)

export const Philippines = () => (
  <Drapeau>
    <path d="M5 21 h90 v30 h-90 Z" fill="#0038a8" />
    <path d="M5 51 h90 v30 h-90 Z" fill="#ce1126" />
    <path d="M5 21 L57 51 L5 81 Z" fill="#fff" />
    <circle cx="22" cy="51" r="5.4" fill="#fcd116" />
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d="M22 43.5 V39" transform={`rotate(${i * 45} 22 51)`} stroke="#fcd116" strokeWidth="2.4" />
    ))}
    <Pointe x={10} y={30} r={3} tour={30} ton="#fcd116" />
    <Pointe x={10} y={72} r={3} tour={-20} ton="#fcd116" />
    <Pointe x={47} y={51} r={3} tour={18} ton="#fcd116" />
  </Drapeau>
)

/** Le vieux globe du docteur Ḥâmid. */
export const Globe = ({ cercle = false }: { cercle?: boolean }) => {
  const id = useId()
  return (
    <>
      <radialGradient id={id} cx="0.35" cy="0.3" r="0.8">
        <stop stopColor="#a6dcf4" />
        <stop offset="0.6" stopColor="#4d9fd0" />
        <stop offset="1" stopColor="#24628f" />
      </radialGradient>
      <clipPath id={`${id}c`}>
        <circle cx="50" cy="43" r="33" />
      </clipPath>
      <ellipse cx="50" cy="94" rx="27" ry="4" fill="#3a2414" opacity="0.25" />
      <path d="M46 78 h8 l3 10 h-14 Z" fill="#8b4a22" />
      <path d="M28 93 q2 -7 22 -7 t22 7 Z" fill="#a9632f" />
      <path d="M66 7 A40 40 0 1 1 34 79.5" stroke="#d6a63c" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="43" r="33" fill={`url(#${id})`} />
      <g clipPath={`url(#${id}c)`}>
        <path d="M30 30 Q26 24 33 22 L36 15 Q42 11 49 13 L58 10 Q72 8 82 18 L88 32 L80 38 L76 34 L72 40 L68 50 L64 42 L58 38 L53 41 L48 36 L44 32 L41 34 L38 30 Z" fill="#e6c76a" />
        <path d="M27 42 Q34 36 44 39 L51 42 L56 50 L52 60 L46 72 L40 70 L38 58 L27 54 Q22 48 27 42 Z" fill="#8fc27a" />
        <path d="M73 58 Q80 54 86 60 L84 68 L74 67 Z" fill="#e0995a" />
        <path d="M79 26 q4 4 1 9 M71 52 l5 2" stroke="#e6c76a" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M17 43 H83 M22 26 H78 M22 60 H78 M50 10 V76 M50 10 Q26 43 50 76 M50 10 Q74 43 50 76" stroke="#fff" strokeWidth="0.6" fill="none" opacity="0.5" />
      </g>
      {cercle && <ellipse cx="33" cy="27" rx="7" ry="5.6" fill="none" stroke="#c8274f" strokeWidth="1.7" />}
      <path d="M26 31 Q31 19 42 15" stroke="#fff" strokeWidth="3.6" opacity="0.55" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="8" r="2.4" fill="#d6a63c" />
    </>
  )
}
