import { illustration } from '../Illustration'
/** Une image par mot, pour les portes écrites comme un livre. Même format que celles des histoires : 100 × 100, posé sur y = 96. */
import type { ReactNode } from 'react'
import { Chien, Coq, Lit, Livre, Maison, Porte, Qamis } from '../livre/objets'
import { Buste, DeDos, FIGURES, Personnage, type Look } from '../livre/personnages'
import { Palm } from '../scenes/parts'
import { IMAGES_01 } from './images-01'
import { IMAGES_02 } from './images-02'
import { IMAGES_04 } from './images-04'
import { IMAGES_05 } from './images-05'
import { IMAGES_06 } from './images-06'
import { IMAGES_07 } from './images-07'
import { IMAGES_08 } from './images-08'
import { IMAGES_09 } from './images-09'
import { IMAGES_10 } from './images-10'
import { IMAGES_11, Puis } from './images-11'
import { IMAGES_12 } from './images-12'
import { IMAGES_13 } from './images-13'
import { IMAGES_14 } from './images-14'
import { IMAGES_15 } from './images-15'
import { IMAGES_16 } from './images-16'
import { Datte, Eclat, Ombre } from './pieces'

const PERE = FIGURES.papa
const ECRIVAIN: Look = { robe: '#7c5aa6', hair: '#4a3a30', beard: '#4a3a30', glasses: true, skin: '#e0a77c' }

const Mure = ({ x, y, s = 1, tone = '#6d2a5e' }: { x: number; y: number; s?: number; tone?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -20 Q-1 -27 3 -31" stroke="#5f8f3f" strokeWidth="3" fill="none" strokeLinecap="round" />
    {[
      [-6, -15], [6, -15], [0, -17], [-10, -7], [0, -8], [10, -7], [-10, 2], [0, 1], [10, 2], [-6, 10], [6, 10], [0, 16],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r="6.6" fill={i % 3 ? tone : '#83407a'} />
        <circle cx={cx! - 2} cy={cy! - 2.2} r="1.7" fill="#d9a5cf" opacity="0.8" />
      </g>
    ))}
  </g>
)

const Mures = () => (
  <>
    <Ombre rx={32} />
    <path d="M8 22 Q44 12 92 26" stroke="#8a5a33" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    <path d="M64 21 Q74 2 94 8 Q90 26 64 21 Z" fill="#5cab4f" />
    <path d="M66 20 Q78 12 92 9" stroke="#3f8a3a" strokeWidth="1.8" fill="none" />
    <path d="M22 18 Q10 2 2 8 Q4 22 22 18 Z" fill="#6cbb5c" />
    <Mure x={28} y={56} />
    <Mure x={68} y={58} s={1.02} tone="#5a2050" />
    <Mure x={48} y={74} s={1.1} tone="#74305f" />
  </>
)

const Papa = () => (
  <>
    <Ombre rx={40} />
    <Personnage look={PERE} x={38} y={95} s={0.55} face="rire" still />
    <Personnage look={FIGURES.yusuf} x={74} y={95} s={0.33} left="leve" face="rire" still />
  </>
)

const Ecrire = () => (
  <>
    <Ombre rx={36} />
    <path d="M14 22 L70 12 L84 84 L28 94 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M30 34 L64 28 M32 46 L67 40" stroke="#8cc3e8" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M70 52 q-4 6 -8 1 q-4 6 -8 2 q-3 6 -9 2 q-3 5 -8 2" stroke="#2b2118" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(36 60) rotate(38)">
      <path d="M-5 -12 L0 0 L5 -12 Z" fill="#f6e2c2" />
      <path d="M-1.8 -4.5 L0 0 L1.8 -4.5 Z" fill="#2b2118" />
      <path d="M-5 -12 V-58 q0 -5 5 -5 q5 0 5 5 V-12 Z" fill="#e2674a" />
      <path d="M-5 -50 H5 V-45 H-5 Z" fill="#ffd166" />
      <path d="M-1.5 -40 V-17" stroke="#f3a48f" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  </>
)

const Ecrivain = () => (
  <>
    <Buste look={ECRIVAIN} />
    <path d="M0 78 H100 V100 H0 Z" fill="#a85a26" />
    <path d="M0 78 H100 V83 H0 Z" fill="#c97a3d" />
    <path d="M22 74 L66 74 L74 92 L16 92 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2" strokeLinejoin="round" />
    <path d="M58 80 H34 M62 86 H44" stroke="#2b2118" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M86 98 Q82 80 64 76" stroke={ECRIVAIN.robe} strokeWidth="11" fill="none" strokeLinecap="round" />
    <circle cx="58" cy="75" r="6.5" fill={ECRIVAIN.skin} />
    <path d="M43 86 L62 58" stroke="#2f6f9e" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M42 87.5 L45 83" stroke="#2b2118" strokeWidth="3" strokeLinecap="round" />
  </>
)

const Grand = () => (
  <>
    <path d="M0 90 Q50 82 100 90 V100 H0 Z" fill="#e8cb94" />
    <Palm x={62} y={94} s={0.3} />
    <Personnage look={FIGURES.yusuf} x={23} y={95} s={0.21} right="leve" left="leve" face="surpris" still />
    <path d="M90 92 V12 M85 17 L90 9 L95 17 M85 87 L90 95 L95 87" stroke="#f97316" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

/** De près : un doigt sur les lèvres, et plus un mot. */
const SeTaire = () => (
  <>
    <Personnage look={{ ...FIGURES.yusuf, robe: '#e0895a' }} x={46} y={196} s={1.06} still />
    <path d="M94 108 Q88 92 66 90" stroke="#c9743f" strokeWidth="21" fill="none" strokeLinecap="round" />
    <path d="M94 108 Q88 92 66 90" stroke="#e0895a" strokeWidth="18" fill="none" strokeLinecap="round" />
    <path d="M50 82 L46 57" stroke="#cf9068" strokeWidth="10.5" strokeLinecap="round" />
    <path d="M50 82 L46 57" stroke="#f2c29b" strokeWidth="8" strokeLinecap="round" />
    <rect x="41" y="75" width="24" height="19" rx="8.5" fill="#f2c29b" stroke="#cf9068" strokeWidth="1.4" />
    <path d="M55 81 h9 M56 87 h8" stroke="#cf9068" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M70 6 h22 q6 0 6 6 v12 q0 6 -6 6 h-10 l-9 8 l1 -8 h-4 q-6 0 -6 -6 v-12 q0 -6 6 -6 z" fill="#fff" stroke="#d8c49c" strokeWidth="1.8" />
    {[73, 81, 89].map((x) => (
      <circle key={x} cx={x} cy="18" r="2.4" fill="#b6ab9c" />
    ))}
  </>
)

const Piece = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="3.5" rx="15" ry="6" fill="#c98a12" />
    <ellipse cx="0" cy="0" rx="15" ry="6" fill="#ffd166" />
    <ellipse cx="0" cy="0" rx="10" ry="3.6" fill="none" stroke="#e39a1c" strokeWidth="1.6" />
  </g>
)

const Gagner = () => (
  <>
    <Ombre rx={42} />
    <path d="M30 34 Q8 58 14 82 Q18 95 40 95 Q62 95 66 82 Q72 58 50 34 Z" fill="#8a5a2e" />
    <path d="M30 34 Q18 24 24 16 Q32 22 40 16 Q48 22 56 16 Q62 24 50 34 Z" fill="#a8703a" />
    <path d="M27 35 H53" stroke="#ffd166" strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="40" cy="66" r="13" fill="#ffd166" stroke="#e39a1c" strokeWidth="2.4" />
    <path d="M40 57 L42.6 63 L49 63.6 L44.2 68 L45.7 74.5 L40 71 L34.3 74.5 L35.8 68 L31 63.6 L37.4 63 Z" fill="#e39a1c" />
    <Piece x={80} y={90} />
    <Piece x={78} y={82} />
    <Piece x={81} y={74} />
    <Eclat x={80} y={54} r={9} />
    <Eclat x={66} y={38} r={6} />
  </>
)

const Lecon = () => (
  <>
    <Ombre rx={40} />
    <path d="M24 66 L16 96 M76 66 L84 96" stroke="#8a4b22" strokeWidth="5" strokeLinecap="round" />
    <rect x="6" y="10" width="88" height="60" rx="5" fill="#b8652d" />
    <rect x="12" y="16" width="76" height="48" rx="2" fill="#1f6f5c" />
    {['ا', 'ب', 'ت'].map((letter, i) => (
      <text key={letter} x={74 - i * 25} y="48" textAnchor="middle" fontSize="26" fontFamily="Amiri" fill="#fff">
        {letter}
      </text>
    ))}
    <path d="M30 72 h14" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
  </>
)

const Bilal = () => (
  <>
    <path d="M10 100 V44 a40 40 0 0 1 80 0 V100 Z" fill="#0b7a79" />
    <path d="M18 100 V45 a32 32 0 0 1 64 0 V100 Z" fill="#17b3b0" />
    <path d="M50 13 V100 M18 60 H82" stroke="#0b7a79" strokeWidth="3" />
    <DeDos look={FIGURES.bilal} x={50} y={140} s={0.8} />
  </>
)

const Manger = () => (
  <>
    <Ombre rx={36} />
    <Datte x={34} y={50} tilt={-14} />
    <Datte x={52} y={44} tilt={10} />
    <Datte x={68} y={51} tilt={24} />
    <Datte x={44} y={56} />
    <Datte x={60} y={57} tilt={-8} />
    <path d="M12 58 H88 Q86 88 62 92 H38 Q14 88 12 58 Z" fill="#0ea5a4" />
    <path d="M12 58 H88 L87 65 H13 Z" fill="#cdeff0" />
    <path d="M24 76 h8 M42 80 h8 M60 78 h8" stroke="#ffd98a" strokeWidth="4" strokeLinecap="round" />
    <path d="M40 92 H60 V96 H40 Z" fill="#0b7a79" />
    <Datte x={50} y={18} tilt={-24} />
    <path d="M34 30 q3 -6 0 -12 M66 30 q-3 -6 0 -12" stroke="#f97316" strokeWidth="2.8" fill="none" strokeLinecap="round" />
  </>
)

const Montagne = () => (
  <>
    <circle cx="80" cy="22" r="10" fill="#ffd166" />
    <path d="M-2 96 L30 40 Q36 30 43 38 L52 50 L60 44 Q66 40 71 47 L102 96 Z" fill="#b8703a" />
    <path d="M-2 96 L30 40 Q36 30 43 38 L40 56 L30 62 L26 80 L10 96 Z" fill="#d1884f" />
    <path d="M60 44 Q66 40 71 47 L102 96 H78 L70 74 L62 66 Z" fill="#9a5a2b" />
    <path d="M37 34 L40 56 M54 50 L58 70 M46 66 L50 84" stroke="#8a4b22" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M-2 90 Q50 82 102 90 V100 H-2 Z" fill="#e8cb94" />
    <path d="M12 94 v-6 M12 88 q-5 -3 -8 0 M12 88 q5 -3 8 0 M12 88 q-2 -5 -6 -5 M12 88 q2 -5 6 -5" stroke="#3f9d5a" strokeWidth="2" fill="none" strokeLinecap="round" />
  </>
)

const Neuf = () => (
  <>
    <Ombre rx={40} />
    <g transform="translate(40 94) rotate(8)">
      <path d="M-9 -20 V-74 H9 V-20 Z" fill="#ffd166" />
      <path d="M-3 -20 V-74 H3 V-20 Z" fill="#ffe7a3" />
      <path d="M-9 -20 L0 0 L9 -20 Z" fill="#f6e2c2" />
      <path d="M-3 -7 L0 0 L3 -7 Z" fill="#2b2118" />
      <path d="M-9 -74 H9 V-81 H-9 Z" fill="#b9c4cc" />
      <path d="M-9 -81 q0 -9 9 -9 q9 0 9 9 Z" fill="#f2777a" />
    </g>
    <g transform="translate(78 95) rotate(-14)" opacity="0.75">
      <path d="M-7 -12 V-22 H7 V-12 Z" fill="#c9b37a" />
      <path d="M-7 -12 L0 0 L7 -12 Z" fill="#e2d2b2" />
      <path d="M-7 -22 L-3 -26 L1 -22 L5 -25 L7 -22 Z" fill="#a8946a" />
    </g>
    <Eclat x={72} y={24} r={11} />
    <Eclat x={86} y={46} r={7} />
    <Eclat x={18} y={30} r={8} />
    <Eclat x={16} y={62} r={6} />
  </>
)

const Cloche = () => (
  <>
    <Ombre rx={30} />
    <path d="M44 14 a6 6 0 1 1 12 0" stroke="#b8761a" strokeWidth="4.5" fill="none" />
    <circle cx="50" cy="86" r="7.5" fill="#b8761a" />
    <path d="M50 16 Q72 18 74 48 Q75 66 84 76 H16 Q25 66 26 48 Q28 18 50 16 Z" fill="#f2b233" />
    <path d="M36 28 Q30 42 32 62" stroke="#ffe08a" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M12 75 H88 V83 H12 Z" fill="#d98a12" />
    <path d="M10 36 q-6 10 0 20 M90 36 q6 10 0 20" stroke="#f97316" strokeWidth="3.2" fill="none" strokeLinecap="round" />
  </>
)

const Commercant = () => (
  <Buste
    look={FIGURES.abbas}
    devant={
      <>
        <path d="M0 76 H100 V100 H0 Z" fill="#b8652d" />
        <path d="M0 76 H100 V81 H0 Z" fill="#d98a52" />
        {[14, 28, 42].map((x, i) => (
          <circle key={x} cx={x} cy="70" r="7.5" fill={['#f2843a', '#e2453a', '#f2843a'][i]} />
        ))}
        {[21, 35].map((x) => (
          <circle key={x} cx={x} cy="59" r="7" fill="#f7a04a" />
        ))}
        {[66, 78, 90].map((x) => (
          <circle key={x} cx={x} cy="71" r="6.5" fill="#7bb648" />
        ))}
      </>
    }
  >
    {Array.from({ length: 6 }, (_, i) => (
      <path key={i} d={`M${2 + i * 16} 0 h16 v12 a8 8 0 0 1 -16 0 z`} fill={i % 2 ? '#fff' : '#e11d74'} />
    ))}
  </Buste>
)

/** Assis de face sur une chaise : le buste descend, les genoux avancent. */
const Assis = () => (
  <>
    <Ombre rx={36} />
    <path d="M30 34 q0 -4 4 -4 q4 0 4 4 V70 H30 Z M62 34 q0 -4 4 -4 q4 0 4 4 V70 H62 Z M36 38 H64 V46 H36 Z" fill="#8a4b22" />
    <clipPath id="porte-assis">
      <path d="M0 0 H100 V70 H0 Z" />
    </clipPath>
    <g clipPath="url(#porte-assis)">
      <Personnage look={{ ...FIGURES.yusuf, robe: '#4caf72' }} x={50} y={99} s={0.56} still />
    </g>
    <path d="M24 66 H76 V73 H24 Z" fill="#c97a3d" />
    <path d="M27 73 h6 V96 h-6 z M67 73 h6 V96 h-6 z" fill="#8a4b22" />
    <path d="M37 66 h12 v24 h-12 z M51 66 h12 v24 h-12 z" fill="#3a4a66" />
    <rect x="36" y="62" width="13.5" height="12" rx="5" fill="#46597a" />
    <rect x="50.5" y="62" width="13.5" height="12" rx="5" fill="#46597a" />
    <path d="M36 93 h12 M52 93 h12" stroke="#5b3a1e" strokeWidth="5.5" strokeLinecap="round" />
  </>
)

export const IMAGES = {
  porte: Porte,
  papa: Papa,
  maison: Maison,
  mures: Mures,
  livre: Livre,
  ecrire: Ecrire,
  ecrivain: Ecrivain,
  coq: Coq,
  grand: Grand,
  lit: Lit,
  setaire: SeTaire,
  gagner: Gagner,
  lecon: Lecon,
  bilal: Bilal,
  vetement: Qamis,
  manger: Manger,
  chien: Chien,
  montagne: Montagne,
  neuf: Neuf,
  cloche: Cloche,
  commercant: Commercant,
  homme: () => <Buste look={FIGURES.homme} />,
  assis: Assis,
  yusuf: () => <Buste look={FIGURES.yusuf} face="rire" />,
  layla: () => <Buste look={FIGURES.layla} face="rire" />,
  ...IMAGES_01,
  ...IMAGES_02,
  ...IMAGES_04,
  ...IMAGES_05,
  ...IMAGES_06,
  ...IMAGES_07,
  ...IMAGES_08,
  ...IMAGES_09,
  ...IMAGES_10,
  ...IMAGES_11,
  ...IMAGES_12,
  ...IMAGES_13,
  ...IMAGES_14,
  ...IMAGES_15,
  ...IMAGES_16,
  ecrirepuislire: () => <Puis un={Ecrire} deux={IMAGES_06.lire} />,
} satisfies Record<string, () => ReactNode>

export type ImageName = keyof typeof IMAGES

/** `detail` : seulement un coin de l'image, [x, y, largeur, hauteur] sur 100 × 100. */
export function Image({ name, detail, className = 'size-20' }: { name: string; detail?: [number, number, number, number]; className?: string }) {
  const src = illustration(name)
  const Dessin = IMAGES[name as ImageName]
  return (
    <svg viewBox={detail?.join(' ') ?? '0 0 100 100'} aria-hidden className={`shrink-0 overflow-hidden ${className}`}>
      {src ? <image href={src} x="3" y="3" width="94" height="94" /> : <Dessin />}
    </svg>
  )
}
