/** Les images des mots de la porte 4. Même format que les autres : 100 × 100, posé sur y = 96. */
import type { ReactNode } from 'react'
import { Ane, Bureau, Chameau, Cheval, Mosquee } from '../livre/objets'
import { Buste, FIGURES, Personnage, type Look } from '../livre/personnages'
import { Datte, Eclat, Ombre } from './pieces'

const MAITRE: Look = { robe: '#e0895a', hair: '#2b2118', beard: '#3a2a20', skin: '#d79c72' }
const GRAND_PERE: Look = { robe: '#7f9c6a', long: true, cap: '#ffffff', beard: '#f1efe9', glasses: true, skin: '#eab48c' }
const ONCLE: Look = { robe: '#3f8f86', hair: '#2b2118', skin: '#e0a77c' }
const FRILEUX: Look = { ...FIGURES.yusuf, robe: '#5c7fae', messy: false }

const Monter = () => (
  <>
    <Cheval />
    <path d="M50 41 H73 L71 57 H53 Z" fill="#e11d74" />
    <path d="M52 53 H71" stroke="#ffd166" strokeWidth="2.6" />
    <clipPath id="porte-monter">
      <path d="M0 0 H100 V45 H0 Z" />
    </clipPath>
    <g clipPath="url(#porte-monter)">
      <Personnage look={FIGURES.yusuf} x={62} y={61} s={0.33} left="tendu" face="rire" still />
    </g>
    <path d="M41 27 Q34 34 27 30" stroke="#5b3a1e" strokeWidth="1.8" fill="none" />
    <path d="M62 45 L58 64" stroke={FIGURES.yusuf.pants} strokeWidth="7" strokeLinecap="round" />
    <path d="M58 68 h-6" stroke="#5b3a1e" strokeWidth="5" strokeLinecap="round" />
  </>
)

const Prosterner = () => (
  <>
    <path d="M6 84 H94 L99 97 H1 Z" fill="#b8374a" />
    <path d="M11 87 H89 L92.5 94 H7.5 Z" fill="none" stroke="#ffd98a" strokeWidth="1.8" strokeDasharray="5 3" />
    <ellipse cx="91" cy="88" rx="6" ry="3.6" fill="#d79c72" />
    <path d="M56 91 Q57 79 50 77 L38 82 Q30 76 36 69 Q50 49 72 48 Q88 49 88 69 Q95 78 92 87 Q90 91 84 91 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2" strokeLinejoin="round" />
    <path d="M82 68 Q66 74 61 90 M66 90 Q78 80 90 83" stroke="#e2d2b2" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <circle cx="25" cy="81" r="10" fill="#d79c72" />
    <path d="M17 88.5 Q11 78 19 72 Q28 66 35 74 Q32 84 17 88.5 Z" fill="#fff" stroke="#e2d2b2" strokeWidth="1.6" />
    <path d="M45 72 Q42 82 38 88" stroke="#d8c49c" strokeWidth="10.5" fill="none" strokeLinecap="round" />
    <path d="M45 72 Q42 82 38 88" stroke="#fff" strokeWidth="7.5" fill="none" strokeLinecap="round" />
    <ellipse cx="35" cy="91" rx="6" ry="2.8" fill="#d79c72" />
  </>
)

const Flocon = ({ x, y, r = 7 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`} stroke="#6fb4dc" strokeWidth="2" strokeLinecap="round">
    {[0, 60, 120].map((turn) => (
      <path key={turn} d={`M0 ${-r} V${r} M${-r * 0.32} ${-r * 0.86} L0 ${-r * 0.5} L${r * 0.32} ${-r * 0.86} M${-r * 0.32} ${r * 0.86} L0 ${r * 0.5} L${r * 0.32} ${r * 0.86}`} fill="none" transform={`rotate(${turn})`} />
    ))}
  </g>
)

const Froid = () => (
  <>
    <Flocon x={14} y={16} r={9} />
    <Flocon x={86} y={13} r={8} />
    <Flocon x={91} y={52} r={6} />
    <Flocon x={8} y={50} r={6} />
    <Buste
      look={FRILEUX}
      face="surpris"
      devant={
        <>
          <path d="M33 25 Q32 8 50 7 Q68 8 67 25 Z" fill="#e2453a" />
          <rect x="30" y="20" width="40" height="8" rx="4" fill="#fff3df" />
          <circle cx="50" cy="6" r="5" fill="#fff3df" />
          <circle cx="50" cy="34" r="2.8" fill="#f2777a" />
          <path d="M34 43 Q50 52 66 43 L68 52 Q50 62 32 52 Z" fill="#e2453a" />
          <path d="M55 54 L60 78 L49 78 L48 55 Z" fill="#c73a30" />
          <path d="M50 74 h9.4 M34 47 l3 6 M44 49.5 l2 6.4 M57 49.5 l-1 6.4 M65 47 l-2 6" stroke="#fff3df" strokeWidth="2.4" />
          <path d="M17 62 q-5 5 0 10 q5 5 0 10 M83 62 q5 5 0 10 q-5 5 0 10" stroke="#6fb4dc" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      }
    />
  </>
)

const REGIME: [number, number, number][] = [
  [20, 38, 74], [35, 43, 82], [50, 45, 90], [65, 43, 98], [80, 38, 106],
  [27, 57, 76], [42, 62, 86], [58, 62, 94], [73, 57, 104],
  [36, 77, 80], [50, 80, 90], [64, 77, 100],
]
const Dattes = () => (
  <>
    <Ombre rx={26} />
    <path d="M50 14 Q26 2 6 14 Q14 22 30 18 Q14 24 10 32 Q30 32 50 14 Z M50 14 Q74 2 94 14 Q86 22 70 18 Q86 24 90 32 Q70 32 50 14 Z" fill="#4fa85c" />
    <path d="M50 14 Q26 8 8 15 M50 14 Q74 8 92 15" stroke="#2f7d3f" strokeWidth="1.8" fill="none" />
    <path d="M50 4 V16 M50 16 Q28 18 20 32 M50 16 Q38 22 35 36 M50 16 V38 M50 16 Q62 22 65 36 M50 16 Q72 18 80 32" stroke="#e39a1c" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    {REGIME.map(([x, y, tilt]) => (
      <Datte key={`${x}/${y}`} x={x} y={y} tilt={tilt} />
    ))}
  </>
)

/** Une poignée de main : la main du devant passe ses doigts par-dessus l'autre. */
const Salam = () => (
  <>
    <Eclat x={50} y={18} r={9} />
    <Eclat x={30} y={26} r={5} />
    <Eclat x={70} y={26} r={5} />
    <path d="M100 56 L72 44 L61 70 L94 92 L100 90 Z" fill="#a8527a" />
    <path d="M72 44 L61 70" stroke="#fff3df" strokeWidth="5" strokeLinecap="round" />
    <path d="M73 50 Q58 35 48 41 L34 56 Q36 70 48 74 L64 69 Z" fill="#a8724a" />
    <path d="M64 46 Q58 52 59 62" stroke="#8a5636" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M0 56 L28 44 L39 70 L6 92 L0 90 Z" fill="#0ea5a4" />
    <path d="M28 44 L39 70" stroke="#fff3df" strokeWidth="5" strokeLinecap="round" />
    <path d="M30 49 Q42 38 52 45 L50 62 L38 68 Z" fill="#f2c29b" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} strokeLinecap="round">
        <path d={`M${42 - i * 0.6} ${50 + i * 5} L${58 - i * 2} ${53 + i * 5.2}`} stroke="#cf9068" strokeWidth="7.6" />
        <path d={`M${42 - i * 0.6} ${50 + i * 5} L${58 - i * 2} ${53 + i * 5.2}`} stroke="#f2c29b" strokeWidth="6" />
      </g>
    ))}
    <path d="M40 46 Q47 35 55 39" stroke="#cf9068" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M40 46 Q47 35 55 39" stroke="#f2c29b" strokeWidth="7.2" fill="none" strokeLinecap="round" />
  </>
)

/** De près, pour qu'on ne voie que le sourire. */
const Sourire = () => (
  <>
    <Personnage look={{ ...FIGURES.ibrahim, robe: '#4caf72' }} x={50} y={212} s={1.22} still />
    <path d="M35 55 Q50 74 65 55 Q50 62 35 55 Z" fill="#fff" stroke="#2b2118" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M31.5 52 q2 2.4 4.6 2.6 M68.5 52 q-2 2.4 -4.6 2.6" stroke="#2b2118" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M12 30 l-7 -4 M10 44 h-8 M88 30 l7 -4 M90 44 h8" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
  </>
)

const Professeur = () => (
  <Buste
    look={MAITRE}
    devant={
      <>
        <path d="M81 62 L90 30" stroke="#ffd98a" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M66 74 Q76 76 79 64" stroke={MAITRE.robe} strokeWidth="10" fill="none" strokeLinecap="round" />
        <circle cx="79.5" cy="60" r="5.6" fill={MAITRE.skin} />
      </>
    }
  >
    <rect x="2" y="6" width="96" height="66" rx="5" fill="#b8652d" />
    <rect x="7" y="11" width="86" height="56" rx="2" fill="#1f6f5c" />
    {[
      [78, 'ا'],
      [18, 'ب'],
    ].map(([x, letter]) => (
      <text key={x} x={x} y="36" textAnchor="middle" fontSize="22" fontFamily="Amiri" fill="#fff">
        {letter}
      </text>
    ))}
  </Buste>
)

const GrandPere = () => (
  <>
    <Ombre rx={42} />
    <Personnage look={GRAND_PERE} x={40} y={95} s={0.55} face="sourire" still />
    <path d="M22 95 V60 q0 -8 -7 -8 q-6 0 -6 6" stroke="#7a4220" strokeWidth="4" fill="none" strokeLinecap="round" />
    <circle cx="21.5" cy="65" r="3.8" fill={GRAND_PERE.skin} />
    <Personnage look={FIGURES.yusuf} x={77} y={95} s={0.33} left="leve" face="rire" still />
  </>
)

const Morceau = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#b4c6d0" strokeWidth="1.8" strokeLinejoin="round">
    <path d="M0 -17 L20 -8 L0 1 L-20 -8 Z" fill="#fff" />
    <path d="M-20 -8 L0 1 V23 L-20 14 Z" fill="#e8f0f4" />
    <path d="M20 -8 L0 1 V23 L20 14 Z" fill="#d3e0e7" />
  </g>
)

const Sucre = () => (
  <>
    <Ombre rx={42} />
    <Morceau x={28} y={70} />
    <Morceau x={72} y={70} />
    <Morceau x={50} y={42} />
    <Eclat x={80} y={24} r={9} />
    <Eclat x={18} y={32} r={6} />
    {[[10, 92], [48, 90], [54, 94], [92, 91]].map(([cx, cy]) => (
      <circle key={cx} cx={cx} cy={cy} r="1.8" fill="#fff" stroke="#b4c6d0" />
    ))}
  </>
)

const Echelle = () => (
  <>
    <Ombre rx={32} cx={44} />
    <path d={Array.from({ length: 7 }, (_, i) => `M${27 + i * 2.6} ${84 - i * 12} h36`).join(' ')} stroke="#d98a52" strokeWidth="6" strokeLinecap="round" />
    <path d="M24 95 L43.5 5 M60 95 L79.5 5" stroke="#8a4b22" strokeWidth="7.5" strokeLinecap="round" />
    <path d="M25.5 90 L43 9 M61.5 90 L79 9" stroke="#b8703a" strokeWidth="2.4" strokeLinecap="round" />
  </>
)

const Ours = () => (
  <>
    <Ombre rx={36} />
    <path d="M22 95 Q18 58 50 54 Q82 58 78 95 Z" fill="#8a5a33" />
    <path d="M36 95 Q34 68 50 66 Q66 68 64 95 Z" fill="#c99a63" />
    <path d="M23 68 Q12 74 15 85 M77 68 Q88 74 85 85" stroke="#7a4d2a" strokeWidth="11" fill="none" strokeLinecap="round" />
    <ellipse cx="35" cy="92" rx="11" ry="6" fill="#7a4d2a" />
    <ellipse cx="65" cy="92" rx="11" ry="6" fill="#7a4d2a" />
    <circle cx="29" cy="17" r="10" fill="#8a5a33" />
    <circle cx="71" cy="17" r="10" fill="#8a5a33" />
    <circle cx="29" cy="18" r="5" fill="#c99a63" />
    <circle cx="71" cy="18" r="5" fill="#c99a63" />
    <ellipse cx="50" cy="35" rx="28" ry="25" fill="#8a5a33" />
    <ellipse cx="50" cy="45" rx="14" ry="11" fill="#e2bf90" />
    <ellipse cx="50" cy="39.5" rx="5.6" ry="4" fill="#2b2118" />
    <path d="M50 43 V47 M43 48 Q47 52 50 47.5 Q53 52 57 48" stroke="#2b2118" strokeWidth="2.1" fill="none" strokeLinecap="round" />
    <circle cx="38" cy="30" r="3.2" fill="#2b2118" />
    <circle cx="62" cy="30" r="3.2" fill="#2b2118" />
    <circle cx="39" cy="29" r="1.1" fill="#fff" />
    <circle cx="63" cy="29" r="1.1" fill="#fff" />
  </>
)

/** Les bras chargés : deux caisses jusqu'au menton. */
const Porter = () => (
  <>
    <Ombre rx={32} />
    <Personnage look={{ ...FIGURES.homme, robe: '#d9863c', pants: '#46597a', long: false }} x={50} y={95} s={0.54} face="surpris" still />
    <path d="M32 60 Q20 62 24 74 M68 60 Q80 62 76 74" stroke="#d9863c" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M24 60 H76 V80 H24 Z" fill="#c99257" />
    <path d="M24 60 H76 V65 H24 Z" fill="#dda96c" />
    <path d="M32 41 H68 V60 H32 Z" fill="#dda96c" />
    <path d="M32 41 H68 V46 H32 Z" fill="#efc894" />
    <path d="M46 41 H54 V60 H46 Z M46 60 H54 V80 H46 Z" fill="#8a5a2e" opacity="0.45" />
    <ellipse cx="25" cy="76" rx="5" ry="4.2" fill={FIGURES.homme.skin} />
    <ellipse cx="75" cy="76" rx="5" ry="4.2" fill={FIGURES.homme.skin} />
    <path d="M22 18 q-4 6 0 8 q4 -2 0 -8 Z M80 24 q-4 6 0 8 q4 -2 0 -8 Z M15 32 q-3.4 5 0 7 q3.4 -2 0 -7 Z" fill="#6fb4dc" />
  </>
)

const Corde = () => (
  <>
    <Ombre rx={42} />
    <path d="M78 80 Q100 88 92 64 Q88 52 96 44" stroke="#d9ab68" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M78 80 Q100 88 92 64 Q88 52 96 44" stroke="#a8763a" strokeWidth="8" fill="none" strokeDasharray="2.4 5" />
    <ellipse cx="46" cy="42" rx="24" ry="8" fill="#8a5f2e" />
    {[80, 67, 54, 41].map((cy) => (
      <g key={cy} fill="none">
        <ellipse cx="46" cy={cy} rx="33" ry="11" stroke="#8a5f2e" strokeWidth="12.5" />
        <ellipse cx="46" cy={cy} rx="33" ry="11" stroke="#d9ab68" strokeWidth="10" />
        <ellipse cx="46" cy={cy} rx="33" ry="11" stroke="#a8763a" strokeWidth="9" strokeDasharray="2.4 5" />
      </g>
    ))}
    <path d="M15 40 Q12 20 34 16 Q50 14 52 26" stroke="#d9ab68" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M15 40 Q12 20 34 16 Q50 14 52 26" stroke="#a8763a" strokeWidth="8" fill="none" strokeDasharray="2.4 5" />
    <path d="M48 27 l3 8 M52 28 l1 8 M56 27 l1 7" stroke="#d9ab68" strokeWidth="2.4" strokeLinecap="round" />
  </>
)

const Mer = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#d5f0fa" />
    <circle cx="80" cy="18" r="10" fill="#ffd166" />
    <path d="M8 22 q5 -6 10 0 q5 -6 10 0 M30 12 q4 -5 8 0 q4 -5 8 0" stroke="#7f94a3" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <path d="M0 50 H100 V100 H0 Z" fill="#3aa0cf" />
    <path d="M52 20 V54" stroke="#8a4b22" strokeWidth="3" strokeLinecap="round" />
    <path d="M49 22 L30 48 H49 Z" fill="#fff" />
    <path d="M55 26 L72 48 H55 Z" fill="#f7a04a" />
    <path d="M28 53 H76 L68 65 H36 Z" fill="#b8652d" />
    <path d="M28 53 H76 L74 57 H31 Z" fill="#d98a52" />
    <path d="M0 63 q8 -8 17 0 q8 8 17 0 q8 -8 17 0 q8 8 17 0 q8 -8 17 0 q8 8 17 0 V100 H0 Z" fill="#2486b8" />
    <path d="M0 78 q8 -8 17 0 q8 8 17 0 q8 -8 17 0 q8 8 17 0 q8 -8 17 0 q8 8 17 0 V100 H0 Z" fill="#1a6f9e" />
    <path d="M12 71 q5 -4 10 0 M58 72 q5 -4 10 0 M30 88 q5 -4 10 0 M76 90 q5 -4 10 0" stroke="#bfe6f7" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </>
)

const Lait = () => (
  <>
    <Ombre rx={40} />
    <path d="M27 20 H45 V30 Q56 37 56 50 V89 q0 6 -6 6 H22 q-6 0 -6 -6 V50 Q16 37 27 30 Z" fill="#fff" stroke="#9fc3d6" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M24 9 H48 q2 0 2 2 V20 q0 2 -2 2 H24 q-2 0 -2 -2 V11 q0 -2 2 -2 Z" fill="#2f8fc4" />
    <path d="M22 13 H50" stroke="#8cc9ea" strokeWidth="2.4" />
    <path d="M16 58 H56 V78 H16 Z" fill="#8cc9ea" />
    <path d="M36 62 q9 -2 8 6 q-1 8 -8 8 q-7 0 -8 -8 q-1 -8 8 -6 Z M27 62 l-4 -3 M45 62 l4 -3" fill="#fff" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    <circle cx="33" cy="67" r="1.5" fill="#2b2118" />
    <circle cx="39" cy="67" r="1.5" fill="#2b2118" />
    <path d="M33 72 h6" stroke="#f2a3b4" strokeWidth="3" strokeLinecap="round" />
    <path d="M64 54 H92 L88.5 95 H67.5 Z" fill="#eaf5fa" stroke="#9fc3d6" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M66 64 Q78 60 90 64 L87.6 93 H68.4 Z" fill="#fff" />
    <path d="M66 64 Q78 60 90 64" stroke="#cfe0e8" strokeWidth="2" fill="none" />
  </>
)

const Sel = () => (
  <>
    <Ombre rx={40} cx={44} />
    <path d="M10 96 Q20 72 36 70 Q52 72 64 96 Z" fill="#fff" stroke="#b4c6d0" strokeWidth="2" strokeLinejoin="round" />
    <path d="M24 88 h2 M34 80 h2 M42 88 h2 M32 91 h2 M50 92 h2" stroke="#b4c6d0" strokeWidth="2.6" strokeLinecap="round" />
    <g transform="translate(64 36) rotate(-128) scale(0.88)">
      <path d="M-13 -8 H13 L17 34 q0 5 -5 5 H-12 q-5 0 -5 -5 Z" fill="#e4f1f7" stroke="#9fc3d6" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M-14.4 8 H14.4 L16.6 34 q0 4 -4.4 4 H-12.2 q-4.4 0 -4.4 -4 Z" fill="#fff" />
      <path d="M-15 -8 Q-15 -26 0 -26 Q15 -26 15 -8 Z" fill="#93a3ad" />
      <path d="M-15 -8 H15" stroke="#6d7f8a" strokeWidth="4" strokeLinecap="round" />
      {[[-6, -18], [0, -21], [6, -18], [0, -14]].map(([cx, cy]) => (
        <circle key={`${cx}/${cy}`} cx={cx} cy={cy} r="1.7" fill="#3d4b54" />
      ))}
    </g>
    {[[44, 50], [38, 56], [46, 60], [36, 64], [41, 44], [48, 53]].map(([cx, cy]) => (
      <circle key={`${cx}/${cy}`} cx={cx} cy={cy} r="2" fill="#fff" stroke="#b4c6d0" strokeWidth="1.2" />
    ))}
  </>
)

/** Une porte ouverte ; une flèche dit dans quel sens on la passe. */
const Passage = ({ out = false, children }: { out?: boolean; children: ReactNode }) => (
  <>
    <Ombre rx={46} />
    <path d="M44 6 H98 V96 H44 Z" fill="#f7dfb6" />
    <path d="M44 6 H98 V14 H44 Z" fill="#d98a52" />
    <path d="M52 96 V44 a19 19 0 0 1 38 0 V96 Z" fill="#0b7a79" />
    <path d="M57 96 V45 a14 14 0 0 1 28 0 V96 Z" fill={out ? '#5b4a6e' : '#ffe7a3'} />
    {children}
    <path d={out ? 'M42 20 H10 M20 9 L8 20 L20 31' : 'M6 20 H38 M28 9 L40 20 L28 31'} stroke="#f97316" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

/** Un enfant vu de dos. */
const Dos = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Personnage look={{ ...FIGURES.yusuf, backpack: undefined }} still />
    <path d="M-23 -132 Q-26 -160 0 -161 Q26 -160 23 -132 Q20 -114 0 -113 Q-20 -114 -23 -132 Z" fill={FIGURES.yusuf.hair} />
    <path d="M-16 -112 H16 Q20 -112 20 -106 V-70 Q20 -62 12 -62 H-12 Q-20 -62 -20 -70 V-106 Q-20 -112 -16 -112 Z" fill="#e2674a" />
    <path d="M-14 -84 H14 V-68 H-14 Z" fill="#c74f34" />
  </g>
)

const Entrer = () => (
  <Passage>
    <Dos x={71} y={95} s={0.36} />
  </Passage>
)

const Sortir = () => (
  <Passage out>
    <Personnage look={FIGURES.yusuf} x={29} y={95} s={0.37} left="tendu" face="rire" still />
  </Passage>
)

const Oncle = () => (
  <Buste
    look={ONCLE}
    face="rire"
    devant={
      <>
        <path d="M50 33.5 Q44 29.5 37 36 Q44 38.5 50 35.6 Q56 38.5 63 36 Q56 29.5 50 33.5 Z" fill="#2b2118" />
        <path d="M28 68 H72 V98 H28 Z" fill="#e11d74" />
        <path d="M25 62 H75 V71 H25 Z" fill="#f2447f" />
        <path d="M46 62 H54 V98 H46 Z" fill="#ffd166" />
        <path d="M50 62 Q34 60 38 51 Q46 47 50 62 Q54 47 62 51 Q66 60 50 62 Z" fill="none" stroke="#ffd166" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="25" cy="92" r="5.4" fill={ONCLE.skin} />
        <circle cx="75" cy="92" r="5.4" fill={ONCLE.skin} />
      </>
    }
  />
)

const Bague = () => (
  <>
    <Ombre rx={26} />
    <circle cx="50" cy="64" r="27" fill="none" stroke="#b8761a" strokeWidth="10" />
    <circle cx="50" cy="64" r="27" fill="none" stroke="#f2b233" strokeWidth="7" />
    <path d="M30 50 A24 24 0 0 0 29 74" stroke="#ffe7a3" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M36 38 L42 30 H58 L64 38 L56 44 H44 Z" fill="#d98a12" />
    <path d="M34 20 L42 8 H58 L66 20 L50 38 Z" fill="#17b3b0" />
    <path d="M34 20 H66 L50 38 Z" fill="#0b7a79" />
    <path d="M42 20 L50 8 L58 20 L50 38 Z" fill="#7fe0db" />
    <Eclat x={80} y={18} r={9} />
    <Eclat x={20} y={26} r={6} />
  </>
)

const Laitue = () => (
  <>
    <Ombre rx={34} />
    {[
      [27, 14, 9, '#3f9a4d', 0],
      [19, 12, 8, '#63b54f', 0.4],
      [11, 10, 6, '#97d163', 0],
      [4, 8, 4, '#cdeb95', 0.3],
    ].map(([ring, r, count, fill, turn]) =>
      Array.from({ length: Number(count) }, (_, i) => {
        const angle = (i / Number(count)) * Math.PI * 2 + Number(turn)
        return <circle key={`${ring}/${i}`} cx={50 + Math.cos(angle) * Number(ring)} cy={52 + Math.sin(angle) * Number(ring)} r={Number(r)} fill={String(fill)} />
      }),
    )}
    <path d="M50 88 Q46 70 28 60 M50 88 Q54 70 72 60 M50 88 V66 M50 88 Q44 60 34 40 M50 88 Q56 60 66 40" stroke="#eaf7cf" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M41 84 H59 L57 95 H43 Z" fill="#f4fae2" stroke="#c9dfa4" strokeWidth="1.6" strokeLinejoin="round" />
  </>
)

const Cerveau = () => (
  <>
    <path d="M52 70 Q58 84 54 95 H66 Q68 82 64 68 Z" fill="#e0a08c" />
    <path d="M58 66 Q80 62 84 72 Q84 84 68 82 Q58 80 58 66 Z" fill="#d9707f" />
    <path d="M64 71 Q74 69 80 73 M65 76 Q74 75 79 78" stroke="#f3a0ad" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M22 66 Q6 62 9 47 Q5 34 18 29 Q22 14 38 17 Q50 7 62 15 Q78 13 83 28 Q95 34 91 48 Q92 62 78 65 Q66 72 54 67 Q36 76 22 66 Z" fill="#f3a0ad" />
    <path d="M38 17 Q34 26 40 32 Q50 34 48 44 Q42 50 48 58 M18 29 Q26 32 26 40 Q22 48 30 52 Q38 54 36 64 M62 15 Q58 24 64 29 Q74 30 72 40 Q64 44 68 52 Q74 56 72 64 M83 28 Q78 36 84 42 M9 47 Q16 46 18 52 M50 22 Q54 26 54 32 M58 44 Q56 52 60 58" stroke="#d9707f" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M24 23 Q29 19 35 20 M64 19 Q71 18 76 23" stroke="#ffd5dc" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

const Ecole = () => (
  <>
    <Ombre rx={48} />
    <path d="M50 2 V22" stroke="#8a4b22" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M51 3 L68 8 L51 13 Z" fill="#f97316" />
    <path d="M6 46 H94 V96 H6 Z" fill="#ffe7c2" />
    <path d="M2 40 H98 V48 H2 Z" fill="#d9602b" />
    <path d="M30 40 L50 20 L70 40 V96 H30 Z" fill="#fff3df" />
    <path d="M26 42 L50 18 L74 42 L70 45 L50 25 L30 45 Z" fill="#d9602b" />
    <path d="M34 47 H66 V60 H34 Z" fill="#1f6f5c" />
    <text x="50" y="57" textAnchor="middle" fontSize="11" fontFamily="Amiri" fill="#fff">
      ا ب ت
    </text>
    <path d="M40 96 V72 a10 9 0 0 1 20 0 V96 Z" fill="#0ea5a4" />
    <path d="M50 64 V96" stroke="#0b7a79" strokeWidth="2.4" />
    <circle cx="47" cy="82" r="1.5" fill="#ffd166" />
    <circle cx="53" cy="82" r="1.5" fill="#ffd166" />
    {[10, 74].map((x) => (
      <g key={x}>
        <path d={`M${x} 56 h16 v18 h-16 z`} fill="#bfe6f7" stroke="#0ea5a4" strokeWidth="2.4" />
        <path d={`M${x + 8} 56 v18 M${x} 65 h16`} stroke="#0ea5a4" strokeWidth="1.8" />
      </g>
    ))}
    <path d="M6 90 H30 M70 90 H94" stroke="#ecd0a4" strokeWidth="3" />
  </>
)

const Courrier = () => (
  <>
    <Ombre rx={38} />
    <g transform="rotate(-7 50 54)">
      <path d="M8 26 H92 V84 H8 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M8 84 L42 54 M92 84 L58 54" stroke="#d8c49c" strokeWidth="2.2" />
      <path d="M8 26 L50 62 L92 26 Z" fill="#fbf1dc" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="50" cy="58" r="9" fill="#c73a30" />
      <circle cx="50" cy="58" r="5.4" fill="none" stroke="#f3a48f" strokeWidth="1.8" />
      <path d="M8 26 h9 l-9 8 Z M92 84 h-9 l9 -8 Z M8 84 h9 l-9 -8 Z M92 26 h-9 l9 8 Z" fill="#2f8fc4" />
    </g>
  </>
)

const Velo = () => (
  <>
    <Ombre rx={46} />
    {[24, 76].map((cx) => (
      <g key={cx} fill="none">
        <path d={[0, 45, 90, 135].map((a) => `M${cx + Math.cos((a * Math.PI) / 180) * 18} ${75 + Math.sin((a * Math.PI) / 180) * 18} L${cx - Math.cos((a * Math.PI) / 180) * 18} ${75 - Math.sin((a * Math.PI) / 180) * 18}`).join(' ')} stroke="#b9c4cc" strokeWidth="1.4" />
        <circle cx={cx} cy="75" r="18.5" stroke="#3d4b54" strokeWidth="5" />
      </g>
    ))}
    <path d="M24 75 L38 47 H66 L48 75 Z M38 47 L48 75 M66 47 L76 75" stroke="#e2453a" strokeWidth="5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M38 47 L35 37 M27 36 H43" stroke="#3d4b54" strokeWidth="5" strokeLinecap="round" />
    <path d="M66 47 L62 30 H54 M62 30 Q72 28 74 34" stroke="#3d4b54" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="48" cy="75" r="6" fill="#f2b233" />
    <path d="M48 75 L54 85 M50 86 h8" stroke="#3d4b54" strokeWidth="3" strokeLinecap="round" />
    <circle cx="70" cy="41" r="4" fill="#ffe08a" stroke="#d98a12" strokeWidth="1.6" />
  </>
)

const Poule = () => (
  <>
    <Ombre rx={34} />
    <path d="M44 78 V94 M56 78 V94 M44 94 h-7 M44 94 h4 M56 94 h-6 M56 94 h6" stroke="#e39a1c" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M22 26 Q24 14 34 15 Q44 17 45 32 Q52 44 66 42 Q76 30 88 32 Q92 40 86 48 Q90 78 56 82 Q26 82 25 54 Q25 40 22 26 Z" fill="#fffaf0" stroke="#d8c49c" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M42 54 Q58 46 72 56 Q68 72 54 70 Q43 67 42 54 Z" fill="#efdcb8" />
    <path d="M50 58 Q58 56 64 60 M51 63 Q57 63 61 65" stroke="#c9ab74" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <path d="M25 17 Q21 8 27 8 Q29 3 34 7 Q39 4 40 11 Q44 13 41 19 Q33 13 25 17 Z" fill="#e02d3c" />
    <path d="M23 24 L11 28 L24 32 Z" fill="#f2b233" />
    <path d="M23 32 Q19 40 24 41 Q29 40 28 33 Z" fill="#e02d3c" />
    <circle cx="31" cy="24" r="2.4" fill="#2b2118" />
    <ellipse cx="84" cy="88" rx="7" ry="8.5" fill="#fbe3c4" stroke="#d8b98a" strokeWidth="1.8" />
    <ellipse cx="14" cy="90" rx="5.6" ry="6.8" fill="#fbe3c4" stroke="#d8b98a" strokeWidth="1.8" />
  </>
)

const Pigeon = () => (
  <>
    <Ombre rx={28} cx={48} />
    <path d="M42 78 L40 94 M54 78 L55 94 M40 94 h-7 M40 94 h4 M55 94 h-6 M55 94 h6" stroke="#e8737a" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M62 56 L96 74 L92 84 L58 76 Z" fill="#6d7f92" />
    <path d="M88 71 L96 74 L92 84 L83 82 Z" fill="#43505f" />
    <path d="M20 24 Q22 12 33 12 Q44 13 45 26 Q46 38 60 46 Q76 56 68 72 Q58 84 42 82 Q22 78 22 56 Q22 40 20 24 Z" fill="#9fb0c0" />
    <path d="M22 34 Q32 42 46 33 Q50 41 56 44 Q42 56 23 48 Z" fill="#7a6aa8" />
    <path d="M22 41 Q34 48 51 41 Q53 43 56 44 Q42 56 23 48 Z" fill="#3f9a86" />
    <path d="M40 54 Q58 46 74 62 Q80 68 84 74 Q62 80 48 72 Q40 66 40 54 Z" fill="#c3ced8" />
    <path d="M60 57 Q62 66 58 74 M68 61 Q70 68 67 75" stroke="#43505f" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M21 22 L10 26 L21 29 Z" fill="#3d4b54" />
    <path d="M19 21.6 q2.4 -2 4 0 l-1 2 h-3 Z" fill="#e8eef3" />
    <circle cx="30" cy="22" r="3.4" fill="#f97316" />
    <circle cx="30" cy="22" r="1.7" fill="#2b2118" />
  </>
)

/** La Kaaba, couverte de noir et d'or, au milieu de son esplanade. */
const Mecque = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#cfeaf6" />
    <path d="M0 48 L20 34 L38 44 L62 30 L84 44 L100 36 V62 H0 Z" fill="#c99a63" />
    {[8, 92].map((x) => (
      <g key={x}>
        <path d={`M${x - 4} 24 h8 V70 h-8 z`} fill="#fffaf0" />
        <path d={`M${x - 6} 34 h12 v4 h-12 z M${x - 6} 48 h12 v4 h-12 z`} fill="#e8cfa0" />
        <path d={`M${x - 4} 24 L${x} 12 L${x + 4} 24 Z`} fill="#16a34a" />
      </g>
    ))}
    <path d="M0 58 H100 V70 H0 Z" fill="#fff3df" />
    <path d={Array.from({ length: 8 }, (_, i) => `M${3 + i * 12.5} 70 V65 a3.6 3.6 0 0 1 7.2 0 V70 Z`).join(' ')} fill="#d8c49c" />
    <path d="M0 70 H100 V100 H0 Z" fill="#f7f3ea" />
    <path d="M0 80 H100 M0 90 H100" stroke="#e6ddc9" strokeWidth="1.6" />
    <ellipse cx="52" cy="90" rx="36" ry="5" fill="#000" opacity="0.12" />
    <path d="M22 36 L58 42 V92 L22 84 Z" fill="#23262e" />
    <path d="M58 42 L82 35 V83 L58 92 Z" fill="#353a45" />
    <path d="M22 36 L47 31 L82 35 L58 42 Z" fill="#4a505d" />
    <path d="M22 46 L58 52.4 V60 L22 53.4 Z" fill="#e0a92e" />
    <path d="M58 52.4 L82 45 V52.4 L58 60 Z" fill="#c4901f" />
    <path d="M26 50.6 L54 55.6 M62 55 L78 50" stroke="#fff0bd" strokeWidth="1.6" strokeDasharray="4 2.4" />
    <path d="M42 64 L52 66 V84 L42 82 Z" fill="#e0a92e" />
    <path d="M45 67.6 L49 68.4 V80 L45 79.2 Z" fill="#fff0bd" />
  </>
)

export const IMAGES_04 = {
  monter: Monter,
  prosterner: Prosterner,
  froid: Froid,
  dattes: Dattes,
  karim: () => <Buste look={FIGURES.karim} face="rire" />,
  chameau: Chameau,
  mosquee: Mosquee,
  bureau: Bureau,
  salam: Salam,
  sourire: Sourire,
  professeur: Professeur,
  grandpere: GrandPere,
  sucre: Sucre,
  echelle: Echelle,
  ours: Ours,
  ane: Ane,
  porter: Porter,
  corde: Corde,
  mer: Mer,
  lait: Lait,
  sel: Sel,
  entrer: Entrer,
  sortir: Sortir,
  oncle: Oncle,
  bague: Bague,
  laitue: Laitue,
  cerveau: Cerveau,
  ecole: Ecole,
  courrier: Courrier,
  velo: Velo,
  poule: Poule,
  pigeon: Pigeon,
  mecque: Mecque,
} satisfies Record<string, () => ReactNode>
