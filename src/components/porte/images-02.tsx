/** Une image par mot nouveau de la porte 2 : 100 × 100, posé sur y = 96. */
import { FIGURES, Personnage } from '../livre/personnages'
import { Maison } from '../livre/objets'
import { Ombre } from './pieces'

/** Un ver de terre, autour de (0, 0), tourné vers la droite. */
export const Ver = ({ x, y, s = 1, tone = '#f0939b' }: { x: number; y: number; s?: number; tone?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-26 6 Q-18 -10 -8 0 Q2 12 11 1 Q15 -6 20 -9" stroke={tone} strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-17 -5 l-3 7 M-5 0 l-5 7 M6 3 l1 7" stroke="#d9707b" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="19" cy="-11" r="1.8" fill="#3a2b1d" />
    <path d="M19 -6 q3 1.6 5 -1" stroke="#3a2b1d" strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </g>
)

const Vers = () => (
  <>
    <Ombre rx={40} />
    <path d="M4 96 Q10 74 34 76 Q52 68 70 76 Q92 74 96 96 Z" fill="#8a5a33" />
    <Ver x={25} y={66} s={0.76} />
    <Ver x={73} y={62} s={0.76} tone="#f4a3a0" />
    <Ver x={48} y={36} s={0.8} tone="#ea8790" />
    <path d="M20 88 h5 M48 85 h5 M74 88 h5" stroke="#6f4626" strokeWidth="3" strokeLinecap="round" />
  </>
)

/** Une grosse mûre, et ce qui en sort. */
const AvecVers = () => (
  <>
    <Ombre rx={32} />
    <path d="M50 18 Q46 8 52 3" stroke="#3f8a3a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M50 19 Q30 6 22 18 Q36 27 50 19 Q66 6 76 17 Q64 28 50 19 Z" fill="#5cab4f" />
    <path d="M34 30 H68 L74 58 L54 88 H48 L28 58 Z" fill="#4a1a40" />
    {[[36, 33], [50, 30], [64, 33], [28, 46], [43, 45], [58, 45], [72, 46], [31, 61], [46, 60], [61, 60], [70, 61], [38, 75], [53, 75], [64, 74], [46, 87], [57, 87]].map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r="9.4" fill={i % 2 ? '#6d2a5e' : '#5a2050'} />
        <circle cx={x! - 3} cy={y! - 3} r="2.2" fill="#b26ba3" />
      </g>
    ))}
    <ellipse cx="62" cy="60" rx="9" ry="7" fill="#2f0f2a" />
    <path d="M61 61 Q74 66 80 54 Q84 46 90 45" stroke="#f0939b" strokeWidth="9" fill="none" strokeLinecap="round" />
    <circle cx="89" cy="43" r="1.8" fill="#3a2b1d" />
    <path d="M89 48 q3 1 4.4 -1.6" stroke="#3a2b1d" strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </>
)

/** « Ma maison » : la maison, et celui à qui elle est. */
const MaMaison = () => (
  <>
    <Ombre rx={44} />
    <g transform="translate(-3 24) scale(0.75)">
      <Maison />
    </g>
    <Personnage look={{ ...FIGURES.yusuf, robe: '#e0895a' }} x={80} y={95} s={0.42} right="coeur" face="rire" still />
  </>
)

/** La soupe oubliée : plus aucune vapeur, et une peau par-dessus. */
const Refroidi = () => (
  <>
    <Ombre rx={38} />
    <circle cx="74" cy="23" r="17" fill="#fff" stroke="#46556e" strokeWidth="4" />
    <path d="M74 12 V23 L82 28" stroke="#e2674a" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 54 H90 Q88 92 58 92 H42 Q12 92 10 54 Z" fill="#4f9fd0" />
    <path d="M36 90 h28 v5 h-28 z" fill="#3a86b8" />
    <ellipse cx="50" cy="54" rx="40" ry="9" fill="#3a86b8" />
    <ellipse cx="50" cy="54" rx="35" ry="6.6" fill="#d9822b" />
    <path d="M27 53 q8 -4 16 0 q8 4 16 0 q7 -3 13 0" stroke="#f3b36b" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M24 30 q-5 -5 0 -10 q5 -5 0 -10 M42 30 q-5 -5 0 -10 q5 -5 0 -10" stroke="#8fc3e2" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeDasharray="4 6" />
    <path d="M20 44 L46 8" stroke="#e2674a" strokeWidth="4.4" strokeLinecap="round" />
  </>
)

export const IMAGES_02 = { vers: Vers, avecvers: AvecVers, mamaison: MaMaison, refroidi: Refroidi }
