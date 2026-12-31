/** Les images des mots de la porte 13. Même format que les autres : 100 × 100, posé sur y = 96. */
import type { ReactNode } from 'react'
import { Buste, Personnage, TeteDeDos, type Look } from '../livre/personnages'
import { Eclat, Ombre } from './pieces'

const PEAU = '#d79c72'
const BRUN = '#2b2118'
export const RASHID: Look = { robe: '#6fa05a', pants: '#5a4632', hair: BRUN, messy: true, skin: PEAU }
const FATIMA: Look = { robe: '#9a5f93', long: true, scarf: '#f7e3c4', skin: PEAU }
const MERE: Look = { robe: '#c9827f', long: true, scarf: '#f6e6c0', skin: PEAU }
const PERE: Look = { robe: '#e4cf9f', long: true, scarf: '#f7e3c4', beard: '#3a2a20', skin: PEAU }
const MAITRE: Look = { robe: '#9fa5ae', long: true, cap: '#ffffff', beard: '#8d8a84', skin: PEAU }
const ELEVE: Look = { robe: '#e08a4e', pants: '#46556e', hair: BRUN, curly: true, skin: '#bd7f55' }
const ANCIEN: Look = { robe: '#f3ead9', long: true, cap: '#ffffff', beard: '#f1efe9', skin: '#a8724a' }

const Encre = ({ d, w = 3.4, c = BRUN }: { d: string; w?: number; c?: string }) => <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />

/** Fâṭima : une tresse de tissu, et un crayon sur l'oreille. */
export const Fille = ({ x, y, s, left, right, face }: { x: number; y: number; s: number } & Pick<Parameters<typeof Personnage>[0], 'left' | 'right' | 'face'>) => (
  <>
    <Personnage look={FATIMA} x={x} y={y} s={s} left={left} right={right} face={face} still />
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Encre d="M-18 -128 q-8 9 -4 17 q-7 7 -2 16 q-5 7 0 14" c="#d59ac7" w={9} />
      <Encre d="M-28 -84 h9" w={5} c="#e02d3c" />
      <Encre d="M15 -148 L42 -157" w={6.5} c="#f59e42" />
      <Encre d="M43 -157.4 L49 -159.4" w={3.6} />
    </g>
  </>
)

/** Un œuf, puis un poussin ; ce qui est entouré vient avant l'autre, ou après. */
const Oeuf = ({ entoure }: { entoure: 'oeuf' | 'poussin' }) => (
  <>
    <g opacity={entoure === 'oeuf' ? 1 : 0.42}>
      <path d="M73 32 Q90 40 90 60 Q90 78 73 78 Q56 78 56 60 Q56 40 73 32 Z" fill="#fff3df" stroke="#e0c596" strokeWidth="2.4" />
      <path d="M65 44 Q61 51 61 60" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M52 72 Q73 90 95 72 L90 84 Q73 93 57 84 Z" fill="#b5793a" />
      <path d="M56 78 l12 5 M91 78 l-14 6 M66 88 l16 -3" stroke="#8a5426" strokeWidth="2.2" strokeLinecap="round" />
    </g>
    <g opacity={entoure === 'poussin' ? 1 : 0.42}>
      <path d="M20 80 v7 h-5 M31 80 v7 h-5" stroke="#e39a1c" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 62 Q8 80 26 81 Q44 80 43 60 Q46 58 47 53 Q40 56 36 52 Q37 36 23 36 Q9 37 10 50 Q8 55 8 62 Z" fill="#ffd166" />
      <path d="M22 62 Q30 72 39 60 Q34 58 22 62 Z" fill="#f2b84b" />
      <circle cx="17" cy="48" r="2.6" fill={BRUN} />
      <path d="M10 50 L2 54 L10 57 Z" fill="#f97316" />
    </g>
    <path d="M69 18 Q48 3 29 18 M30 7 L28 19 L40 20" stroke="#0b7a79" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx={entoure === 'oeuf' ? 73 : 25} cy="60" rx="24" ry="33" fill="none" stroke="#f97316" strokeWidth="4.4" />
  </>
)

/** Une fenêtre sur un paysage, aux coins ronds. */
export const Paysage = ({ ciel, children }: { ciel: string; children: ReactNode }) => (
  <svg x="3" y="6" width="94" height="90" viewBox="0 0 94 90">
    <path d="M12 0 H82 Q94 0 94 12 V78 Q94 90 82 90 H12 Q0 90 0 78 V12 Q0 0 12 0 Z" fill={ciel} />
    {children}
  </svg>
)

const Eleve = () => (
  <>
    <Ombre rx={42} />
    <svg width="100" height="80">
      <Personnage look={ELEVE} x={44} y={114} s={0.62} right="leve" face="rire" still />
    </svg>
    <path d="M6 68 H94 V77 H6 Z" fill="#a85a26" />
    <path d="M13 77 H87 V96 H13 Z" fill="#c97a3d" />
    <path d="M52 68 Q44 60 32 63 L27 68 Z M52 68 Q60 60 72 63 L77 68 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2" strokeLinejoin="round" />
  </>
)

/** Il tient la porte à quelqu'un. */
const Poli = () => (
  <>
    <Ombre rx={44} />
    <path d="M12 96 V14 Q12 8 18 8 H60 Q66 8 66 14 V96 Z" fill="#ffe7a3" />
    <path d="M10 96 V12 Q10 5 17 5 H61 Q68 5 68 12 V96" stroke="#8a4b22" strokeWidth="5" fill="none" />
    <path d="M68 8 L94 2 V99 L68 96 Z" fill="#c97a3d" />
    <path d="M73 17 L89 13.5 V46 L73 47 Z M73 55 L89 55 V89 L73 87 Z" fill="none" stroke="#8a4b22" strokeWidth="2.4" strokeLinejoin="round" />
    <Personnage look={ANCIEN} x={37} y={95} s={0.47} still />
    <path d="M17 68 Q17 62 22 63 V95" stroke="#8a4b22" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <Personnage look={RASHID} x={70} y={96} s={0.37} right="tendu" face="rire" still />
  </>
)

const Ablutions = () => (
  <>
    <Ombre rx={34} cx={56} />
    <path d="M22 76 H92 Q90 95 74 96 H40 Q24 95 22 76 Z" fill="#c97a3d" />
    <ellipse cx="57" cy="76" rx="35" ry="6.4" fill="#8cd0ee" />
    <path d="M100 9 H66 Q54 9 54 20 V27 H66 V21 H100 Z" fill="#9aa4b2" />
    <path d="M78 4 h10 v5 h-10 z M73 4 h20" fill="#7b8493" stroke="#7b8493" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M56 27 H64 Q63 52 66 76 H52 Q57 52 56 27 Z" fill="#8cd0ee" />
    <path d="M59 28 Q59 50 58 73" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.8" />
    <path d="M-2 50 Q20 48 44 52" stroke="#6fa05a" strokeWidth="17" fill="none" />
    <path d="M18 50 Q34 49 48 52" stroke={PEAU} strokeWidth="14" fill="none" strokeLinecap="round" />
    <path d="M42 46 Q58 40 72 50 Q75 54 70 56 Q56 64 42 59 Z" fill={PEAU} />
    <path d="M54 48 Q64 47 70 52 M52 54 Q60 55 66 55" stroke="#b97d54" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M44 38 q-4 6 0 8 q4 -2 0 -8 Z M78 40 q-4 6 0 8 q4 -2 0 -8 Z M82 58 q-4 6 0 8 q4 -2 0 -8 Z M40 64 q-3 5 0 7 q3 -2 0 -7 Z" fill="#4ba3cf" />
  </>
)

/** Quelqu'un debout sur son tapis, vu de dos. */
const Prier = () => (
  <>
    <path d="M26 76 H74 L88 97 H12 Z" fill="#c9443f" />
    <path d="M31 79.5 H69 L79 93.5 H21 Z" fill="none" stroke="#ffd98a" strokeWidth="2" />
    <g transform="translate(50 90) scale(0.52)">
      <path d="M-17 -2 h15 M2 -2 h15" stroke={PEAU} strokeWidth="7" strokeLinecap="round" />
      {[-1, 1].map((side) => (
        <path key={side} transform={`scale(${side} 1)`} d="M21 -100 Q42 -86 36 -74 Q30 -68 14 -72" stroke="#e8dcc2" strokeWidth="12" fill="none" strokeLinecap="round" />
      ))}
      <path d="M-22 -12 H22 q6 0 5 -6 Q27 -110 2 -118 h-4 Q-27 -110 -27 -18 q-1 6 5 6 Z" fill="#f8f0de" stroke="#e2d2b2" strokeWidth="2" />
      <path d="M0 -106 V-24 M-12 -40 Q-14 -28 -13 -16 M12 -40 Q14 -28 13 -16" stroke="#e0d0ac" strokeWidth="2" fill="none" strokeLinecap="round" />
      <TeteDeDos skin={PEAU} hair={BRUN} />
    </g>
  </>
)

const PetitDejeuner = () => (
  <>
    <circle cx="20" cy="20" r="10" fill="#ffc53d" />
    <path d="M20 4 V1 M20 39 V36 M4 20 H1 M39 20 H36 M9 9 L7 7 M31 9 L33 7 M9 31 L7 33 M31 31 L33 33" stroke="#ffc53d" strokeWidth="3.4" strokeLinecap="round" />
    <Ombre rx={46} />
    <path d="M4 88 Q50 80 96 88 V93 Q50 100 4 93 Z" fill="#5fb8b0" />
    <path d="M5 74 Q8 50 36 50 Q63 51 65 74 Q60 88 35 88 Q9 88 5 74 Z" fill="#e0a04a" />
    <path d="M9 71 Q14 55 36 55 Q57 56 61 71 Q48 80 35 80 Q20 80 9 71 Z" fill="#f2c274" />
    <path d="M22 66 q3 -4 7 -1 M38 63 q4 -4 8 0 M30 73 q4 -3 8 0" stroke="#c98338" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M65 38 H93 L89 86 Q79 90 69 86 Z" fill="#dff1f7" />
    <path d="M66.6 50 Q79 55 91.8 50 L88.8 85 Q79 88 69.2 85 Z" fill="#fff" />
    <path d="M65 38 H93" stroke="#a9d3e2" strokeWidth="3" strokeLinecap="round" />
    <path d="M36 82 H70 Q68 97 53 97 Q38 97 36 82 Z" fill="#e2674a" />
    {[42, 50, 58, 65].map((x, i) => (
      <ellipse key={x} cx={x} cy={i % 2 ? 78.5 : 80.5} rx="5" ry="4.4" fill={i % 2 ? '#6b8f3c' : '#4d6b2b'} />
    ))}
    <path d="M34.5 82.5 H71.5" stroke="#b9452c" strokeWidth="3" strokeLinecap="round" />
  </>
)

/** Un sac ouvert, un cahier qui y descend, et des chaussures lacées. */
const SePreparer = () => (
  <>
    <Ombre rx={42} />
    <path d="M37 36 Q39 22 50 22 Q61 22 63 36" stroke="#a83f28" strokeWidth="5" fill="none" />
    <g transform="rotate(9 48 26)">
      <path d="M34 8 H62 V52 H34 Z" fill="#3b82b8" />
      <path d="M40 16 H56 V24 H40 Z" fill="#fff" />
      <path d="M34 8 h5 V52 h-5 Z" fill="#2f6d9a" />
    </g>
    <path d="M65 10 l7 1 l-4 40 l-7 -1 Z" fill="#ffd166" />
    <path d="M68 17 l3 .4 M67.4 23 l3 .4 M66.8 29 l3 .4" stroke="#b5791f" strokeWidth="1.8" />
    <path d="M20 46 Q50 36 80 46 V84 Q80 94 70 94 H30 Q20 94 20 84 Z" fill="#e2674a" />
    <path d="M20 46 Q50 56 80 46 V52 Q50 63 20 52 Z" fill="#a83f28" />
    <path d="M33 66 H67 V86 Q67 90 63 90 H37 Q33 90 33 86 Z" fill="#f08a6c" />
    <path d="M33 72 H67" stroke="#a83f28" strokeWidth="2.6" />
    <path d="M46 69 h8 v7 h-8 z" fill="#ffd166" />
    <path d="M14 14 Q22 18 22 31 M16 26 L22.4 32.4 L28 25" stroke="#0b7a79" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M72 80 h9 q2 6 11 7 q5 1 5 9 H72 Z" fill="#5b3a1e" />
    <path d="M71 94 H98 V97 H71 Z" fill="#f3e3c4" />
    <path d="M81 84 l5 -3 M84 88 l5 -3" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
  </>
)

const Energie = () => (
  <>
    <path d="M50 2 L58 16 L72 6 L73 23 L90 20 L82 35 L98 43 L83 51 L92 66 L75 65 L75 82 L61 73 L50 87 L41 73 L26 82 L25 65 L8 66 L17 51 L2 43 L18 35 L10 20 L27 23 L28 6 L42 16 Z" fill="#ffe08a" />
    <Ombre rx={18} />
    <Personnage look={RASHID} x={50} y={76} s={0.43} left="leve" right="leve" face="rire" still />
    <path d="M41 89 v-6 M50 91 v-7 M59 89 v-6" stroke="#d98a12" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M91 72 L83 84 H89 L84 96 L97 80 H90 L95 72 Z M9 70 L3 82 H8 L4 94 L17 78 H11 L15 70 Z" fill="#f97316" />
  </>
)

/** Un escargot sous une horloge. */
const EnRetard = () => (
  <>
    <circle cx="50" cy="31" r="29" fill="#fff" stroke="#46556e" strokeWidth="5" />
    <path d="M50 31 V8 A23 23 0 0 1 72 37 Z" fill="#f8b4a6" />
    <path d="M50 7 v4 M50 51 v4 M26 31 h4 M70 31 h4" stroke="#46556e" strokeWidth="3" strokeLinecap="round" />
    <path d="M50 31 V13" stroke="#46556e" strokeWidth="4" strokeLinecap="round" />
    <path d="M50 31 L63 34.6" stroke="#e02d3c" strokeWidth="4.6" strokeLinecap="round" />
    <circle cx="50" cy="31" r="3.4" fill="#46556e" />
    <Ombre rx={42} />
    <path d="M10 88 Q8 78 14 73 Q20 71 22 78 Q26 84 40 84 H78 Q92 86 95 95 H16 Q11 94 10 88 Z" fill="#d9b27c" />
    <path d="M14 74 L9 62 M19 73 L20 61" stroke="#d9b27c" strokeWidth="3.4" strokeLinecap="round" />
    <circle cx="9" cy="61" r="2.6" fill={BRUN} />
    <circle cx="20" cy="60" r="2.6" fill={BRUN} />
    <path d="M12 85 q3 2 6 0" stroke={BRUN} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <circle cx="58" cy="72" r="20" fill="#c97a3d" />
    <path d="M58 72 a5 5 0 0 1 6 6 a10 10 0 0 1 -17 -4 a13 13 0 0 1 24 -7 a16 16 0 0 1 -4 19" stroke="#8a4b22" strokeWidth="3.4" fill="none" strokeLinecap="round" />
  </>
)

/** Un tableau, et trois tables devant. */
const Classe = () => (
  <>
    <path d="M10 6 H90 V50 H10 Z" fill="#2f6b57" stroke="#a85a26" strokeWidth="5" strokeLinejoin="round" />
    <circle cx="27" cy="23" r="6" fill="none" stroke="#fffdf3" strokeWidth="2.6" />
    <path d="M27 12 v-1 M38 23 h1 M16 23 h-1 M35 15 l1 -1 M19 15 l-1 -1 M50 42 H82 M66 42 V26 M66 33 q-10 -1 -10 -9 q10 0 10 9 q0 -10 10 -11 q0 10 -10 11" stroke="#fffdf3" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M42 52 h16 v5 h-16 z" fill="#8a4b22" />
    {[
      [27, 62, 0.8], [73, 62, 0.8], [50, 74, 1.15],
    ].map(([x, y, s]) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-22 0 H22 L25 6 H-25 Z" fill="#e0a45c" />
        <path d="M-21 6 h5 V19 h-5 z M16 6 h5 V19 h-5 z" fill="#8a4b22" />
        <path d="M-12 3 L-10 -2 H1 L0 3 Z" fill="#fff" />
        <path d="M6 2 h9 v-3 h-9 z" fill="#3b82b8" />
      </g>
    ))}
  </>
)

const Maitre = () => (
  <>
    <path d="M44 6 H97 V56 H44 Z" fill="#2f6b57" stroke="#a85a26" strokeWidth="4" strokeLinejoin="round" />
    <path d="M70 44 H90 M80 44 V28 M80 35 q-9 -1 -9 -8 q9 0 9 8 q0 -9 9 -10 q0 9 -9 10" stroke="#fffdf3" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <Personnage look={MAITRE} x={36} y={139} s={0.78} right="tendu" hold={<path d="M-2 -5 h6 v-13 h-6 z" fill="#fff" stroke="#d8c49c" strokeWidth="1.6" />} still />
  </>
)

/** Il suit des yeux, et il ne lâche pas. */
const Attention = () => (
  <>
    <path d="M72 4 H99 V40 H72 Z" fill="#2f6b57" stroke="#a85a26" strokeWidth="3.4" strokeLinejoin="round" />
    <path d="M79 32 H93 M86 32 V20 M86 25 q-7 -1 -7 -7 q7 0 7 7 q0 -7 7 -8 q0 7 -7 8" stroke="#fffdf3" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <Personnage look={RASHID} x={38} y={142} s={0.8} still />
    <path d="M32.4 34 a3.4 3.6 0 1 0 0.1 0 Z M43.6 34 a3.4 3.6 0 1 0 0.1 0 Z" fill={PEAU} />
    <path d="M34.4 30.6 a2.8 3.1 0 1 0 0.1 0 Z M45.6 30.6 a2.8 3.1 0 1 0 0.1 0 Z" fill={BRUN} />
    <path d="M55 31 L68 24" stroke="#f97316" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="0.1 6.6" />
    <path d="M12 22 L4 17 M10 34 H1 M20 11 L15 3" stroke="#ffb02e" strokeWidth="4" strokeLinecap="round" />
  </>
)

const Comprendre = () => (
  <>
    <Personnage look={RASHID} x={34} y={148} s={0.76} face="rire" still />
    <g transform="translate(8 6) scale(0.9)">
      <circle cx="74" cy="28" r="25" fill="#fff0b8" />
      <path d="M74 8 Q91 9 91 26 Q90 35 83 40 V46 H65 V40 Q58 35 57 26 Q57 9 74 8 Z" fill="#ffd23f" />
      <path d="M64 24 Q65 15 73 14" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <path d="M69 42 L68 29 L74 33 L80 29 L79 42" stroke="#d98a12" strokeWidth="2.4" fill="none" strokeLinejoin="round" />
      <path d="M65 47 H83 M66.5 52 H81.5 M70 57 H78" stroke="#7b8493" strokeWidth="4" strokeLinecap="round" />
      <path d="M74 1 V-3 M97 27 h4 M91 9 l3 -3 M57 9 l-3 -3" stroke="#ffb02e" strokeWidth="3.4" strokeLinecap="round" />
    </g>
    <path d="M58 60 h.1 M54 67 h.1" stroke="#ffb02e" strokeWidth="4.6" strokeLinecap="round" />
  </>
)

const LIGNES = [24, 36, 48, 60, 72]
const Ecrit = ({ y }: { y: number }) => <Encre d={`M70 ${y} q-4 5 -8 0 q-4 6 -9 1 q-3 -6 -7 0 q-4 6 -9 1 q-4 -5 -9 0`} w={3} />
/** Une page, et ce qu'on y a déjà écrit. */
const Page = ({ lignes }: { lignes: number }) => (
  <>
    <path d="M16 6 H78 V90 H16 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M73 6 V90" stroke="#f2a3a0" strokeWidth="1.8" />
    {LIGNES.map((y, i) => (i < lignes ? <Ecrit key={y} y={y - 3} /> : <path key={y} d={`M24 ${y} H70`} stroke="#b9dcec" strokeWidth="2.4" strokeLinecap="round" />))}
  </>
)
const Finir = () => (
  <>
    <Ombre rx={36} cx={48} />
    <g transform="rotate(-4 48 50)">
      <Page lignes={5} />
    </g>
    <circle cx="74" cy="72" r="22" fill="#16a34a" stroke="#fff" strokeWidth="4" />
    <path d="M64 73 L71.5 80.5 L85 64" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)
const Commencer = () => (
  <>
    <Ombre rx={36} cx={48} />
    <Page lignes={0} />
    <Encre d="M70 21 q-4 5 -8 0 q-4 6 -9 1 q-3 -5 -6 0" />
    <g transform="translate(46 22) rotate(38)">
      <path d="M0 0 L12 -7 V7 Z" fill="#f6e2c2" />
      <path d="M0 0 L5 -3 V3 Z" fill={BRUN} />
      <path d="M12 -7 H52 V7 H12 Z" fill="#f59e42" />
      <path d="M12 -2 H52 V2.4 H12 Z" fill="#ffc27a" />
      <path d="M52 -7 h5 v14 h-5 z" fill="#aeb8c4" />
      <path d="M57 -7 h4 q4 0 4 7 q0 7 -4 7 h-4 z" fill="#e2674a" />
    </g>
  </>
)

/** Un fil noué au doigt, pour ne pas oublier. */
const Rappeler = () => (
  <>
    <path d="M30 97 V68 Q24 62 25 54 Q26 47 33 48 L42 52 V16 Q42 8 49.5 8 Q57 8 57 16 V46 Q72 44 76 54 Q80 66 73 80 L70 97 Z" fill={PEAU} />
    <path d="M57 46 Q66 45 66 55 Q66 62 58 62 H50 M66 52 Q75 52 75 61 Q74 69 66 69 H54 M71 66 Q75 72 70 77 Q66 80 57 78" stroke="#b97d54" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M45 13 Q49.5 10 54 13 V20 Q49.5 23 45 20 Z" fill="#f3cbab" />
    <path d="M27 97 H73 V88 H27 Z" fill="#6fa05a" />
    <path d="M41 32 H58" stroke="#d42a45" strokeWidth="6" strokeLinecap="round" />
    <path d="M58 32 Q66 18 78 22 Q80 32 58 33 Q78 36 76 46 Q64 48 58 33 Z" fill="none" stroke="#d42a45" strokeWidth="5" strokeLinejoin="round" />
    <path d="M58 33 Q70 34 88 28 M58 33 Q74 40 84 58" stroke="#d42a45" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

/** Un cahier, trois choses à faire, aucune de faite. */
const Devoirs = () => (
  <>
    <Ombre rx={40} />
    <path d="M10 14 H72 Q78 14 78 20 V94 H16 Q10 94 10 88 Z" fill="#3b82b8" />
    <path d="M18 8 H80 V86 H18 Z" fill="#fff" stroke="#c9d8e4" strokeWidth="2" strokeLinejoin="round" />
    <path d="M18 8 h7 V86 h-7 Z" fill="#dcebf5" />
    {[25, 47, 69].map((y) => (
      <g key={y}>
        <path d={`M62 ${y - 7} h12 v12 h-12 z`} fill="#fff" stroke="#e2674a" strokeWidth="3" strokeLinejoin="round" />
        <path d={`M55 ${y} H32`} stroke="#46556e" strokeWidth="4.4" strokeLinecap="round" />
      </g>
    ))}
    <g transform="translate(58 92) rotate(-52)">
      <path d="M0 0 L11 -6 V6 Z" fill="#f6e2c2" />
      <path d="M0 0 L5 -2.7 V2.7 Z" fill={BRUN} />
      <path d="M11 -6 H44 V6 H11 Z" fill="#ffd166" />
      <path d="M11 -1.6 H44 V2 H11 Z" fill="#ffe7a3" />
      <path d="M44 -6 h9 q3 0 3 6 q0 6 -3 6 h-9 z" fill="#e2674a" />
    </g>
  </>
)

/** Une étagère : du plus grand au plus petit, et rien ne dépasse. */
const Ordre = () => (
  <>
    <Ombre rx={46} />
    {[
      ['#d9483b', 62], ['#f0913a', 55], ['#f2c53d', 48], ['#5cab4f', 41], ['#3b9ab8', 34], ['#7c5aa6', 27],
    ].map(([tone, h], i) => (
      <g key={tone}>
        <path d={`M${80 - i * 14} ${84 - (h as number)} h12 V84 h-12 z`} fill={tone as string} />
        <path d={`M${80 - i * 14} ${84 - (h as number) + 6} h12 M${80 - i * 14} 77 h12`} stroke="#fff" strokeWidth="2.4" opacity="0.65" />
      </g>
    ))}
    <path d="M2 84 H98 V91 H2 Z" fill="#a85a26" />
    <path d="M10 91 h7 v5 h-7 z M83 91 h7 v5 h-7 z" fill="#8a4b22" />
  </>
)

/** Un lac où rien ne bouge. */
const Calme = () => (
  <Paysage ciel="#cfeaf5">
    <circle cx="66" cy="22" r="10" fill="#ffe08a" />
    <path d="M0 48 L22 22 L40 42 L56 28 L78 48 Z" fill="#8fb8a8" />
    <path d="M0 46 H94 V78 Q94 90 82 90 H12 Q0 90 0 78 Z" fill="#7fc0dc" />
    <path d="M0 46 L22 66 L40 50 L56 61 L78 46 Z" fill="#a3cfc9" opacity="0.6" />
    <circle cx="66" cy="70" r="9" fill="#fff0b8" opacity="0.65" />
    <path d="M14 76 h20 M50 82 h16 M72 62 h12" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
    <path d="M84 90 V54 M89 90 V60 M79 90 V62" stroke="#5c8a4a" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M84 60 V48 M89 66 V56 M79 68 V58" stroke="#8a5a33" strokeWidth="5" strokeLinecap="round" />
    <path d="M24 72 Q28 80 42 78 Q50 76 50 70 L44 72 Q36 70 34 66 Q35 60 29 60 Q23 61 24 67 L18 69 Z" fill="#fff" />
    <path d="M25 66 q2 2 4 0" stroke={BRUN} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M24 67 L17 69 L24 71 Z" fill="#f2a33c" />
  </Paysage>
)

const Vapeur = ({ x, y }: { x: number; y: number }) => <path transform={`translate(${x} ${y})`} d="M-9 0 q-5 -6 0 -12 q5 -6 0 -12 M1 -2 q-5 -6 0 -12 q5 -6 0 -12 M11 0 q-5 -6 0 -12 q5 -6 0 -12" stroke="#b9a98d" strokeWidth="3" fill="none" strokeLinecap="round" />
const Plat = () => (
  <>
    <ellipse cx="0" cy="0" rx="22" ry="5.6" fill="#fff" stroke="#d8c49c" strokeWidth="2" />
    <path d="M-15 -1 Q-10 -15 0 -15 Q10 -15 15 -1 Q0 3 -15 -1 Z" fill="#e39a3c" />
    <path d="M-7 -8 q3 -3 6 0 M4 -6 q3 -2 5 1" stroke="#b9652a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </>
)
/** Elle tend une assiette. */
const Servir = () => (
  <>
    <Personnage look={MERE} x={32} y={135} s={0.7} right="tendu" face="rire" still />
    <g transform="translate(76 58)">
      <Plat />
    </g>
    <path d="M70 62 q7 6 13 0" stroke={PEAU} strokeWidth="6" fill="none" strokeLinecap="round" />
    <Vapeur x={76} y={36} />
  </>
)

/** Une voix, du haut d'un minaret. */
const Adhan = () => (
  <>
    <Ombre rx={24} />
    <path d="M37 96 V50 H63 V96 Z M40 50 V28 H60 V50 Z" fill="#fff3df" />
    <path d="M33 46 H67 V53 H33 Z M37 26 H63 V31 H37 Z" fill="#e8cfa0" />
    <path d="M40 26 Q41 12 50 6 Q59 12 60 26 Z" fill="#16a34a" />
    <path d="M50 6 V2.4" stroke="#d98a12" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M45 46 v-7 a5 5 0 0 1 10 0 v7 z" fill="#46556e" />
    <path d="M45 72 v-6 a5 5 0 0 1 10 0 v6 z M44 96 v-9 a6 6 0 0 1 12 0 v9 z" fill="#b8652d" />
    <path d="M37 60 H63 M37 78 H63" stroke="#ecd9b0" strokeWidth="2" />
    <path d="M70 32 q6 8 0 16 M79 26 q11 14 0 28 M88 20 q16 20 0 40 M30 32 q-6 8 0 16 M21 26 q-11 14 0 28 M12 20 q-16 20 0 40" stroke="#f97316" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

/** Le soleil descend. */
const Couchant = () => (
  <Paysage ciel="#f9b27a">
    <path d="M0 26 Q30 20 60 28 T94 24 V60 H0 Z" fill="#f58a5c" opacity="0.75" />
    <circle cx="47" cy="52" r="24" fill="#ffd166" />
    <circle cx="47" cy="52" r="24" fill="#e2502f" opacity="0.5" />
    <path d="M47 35 V47 M41 42 L47 48.5 L53 42" stroke="#fff" strokeWidth="4.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M0 58 Q24 52 47 56 T94 55 V78 Q94 90 82 90 H12 Q0 90 0 78 Z" fill="#7a4a63" />
    <path d="M0 72 Q30 64 94 72 V78 Q94 90 82 90 H12 Q0 90 0 78 Z" fill="#5a3450" />
    <path d="M78 74 Q76 52 79 38" stroke="#3a2036" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M79 38 Q66 28 58 40 Q69 35 79 38 Q70 20 60 22 Q72 27 79 38 Q82 20 93 24 Q84 28 79 38 Q90 32 95 44 Q88 38 79 38 Z" fill="#3a2036" />
  </Paysage>
)

const Famille = () => (
  <>
    <Ombre rx={46} />
    <Personnage look={PERE} x={30} y={94} s={0.55} face="rire" still />
    <Personnage look={MERE} x={64} y={94} s={0.52} face="rire" still />
    <Personnage look={RASHID} x={15} y={96} s={0.35} face="rire" still />
    <Fille x={84} y={96} s={0.33} />
  </>
)

const Diner = () => (
  <>
    <circle cx="50" cy="36" r="35" fill="#2f4a7a" />
    <path d="M70 10 A13 13 0 1 0 80 27 A11 11 0 0 1 70 10 Z" fill="#ffe08a" />
    <Eclat x={34} y={16} r={5} fill="#ffe08a" />
    <Eclat x={22} y={34} r={3.6} fill="#ffe08a" />
    <path d="M36 52 q-6 -7 0 -14 q6 -7 0 -14 M49 50 q-6 -7 0 -14 q6 -7 0 -14 M62 52 q-6 -7 0 -14 q5 -6 1 -12" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.85" />
    <Ombre rx={42} />
    <path d="M22 72 Q26 52 50 52 Q74 52 78 72 Z" fill="#e39a3c" />
    <path d="M34 62 q4 -4 8 0 M52 59 q4 -4 8 0 M44 67 q4 -4 8 0" stroke="#b9652a" strokeWidth="2.8" fill="none" strokeLinecap="round" />
    <path d="M58 56 q8 -5 9 3 q-5 4 -9 -3 Z M30 66 q2 -7 8 -3 q0 6 -8 3 Z" fill="#5cab4f" />
    <path d="M8 70 H92 Q90 90 70 94 H30 Q10 90 8 70 Z" fill="#0ea5a4" />
    <path d="M6 69 H94 V75 H6 Z" fill="#0b7a79" />
    <path d="M20 82 q5 -5 10 0 t10 0 t10 0 t10 0 t10 0 t10 0" stroke="#bdeceb" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </>
)

/** La fille, à côté de son frère : lui, on le voit à peine. */
const Soeur = () => (
  <>
    <Ombre rx={42} />
    <g opacity="0.34">
      <Personnage look={RASHID} x={27} y={95} s={0.5} still />
    </g>
    <Fille x={66} y={95} s={0.56} face="rire" />
  </>
)

const Tot = () => (
  <>
    <path d="M22 4 A13 13 0 1 0 32 21 A11 11 0 0 1 22 4 Z" fill="#7a86c2" />
    <Eclat x={88} y={12} r={6} fill="#7a86c2" />
    <Eclat x={94} y={34} r={3.6} fill="#7a86c2" />
    <Ombre rx={32} />
    <path d="M34 88 L28 96 M66 88 L72 96" stroke="#8a2f1f" strokeWidth="6" strokeLinecap="round" />
    <path d="M22 38 a11 11 0 0 1 17 -13 Z M78 38 a11 11 0 0 0 -17 -13 Z" fill="#ffd166" stroke="#d98a12" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M50 26 V18 M44 17 H56" stroke="#8a2f1f" strokeWidth="4" strokeLinecap="round" />
    <circle cx="50" cy="60" r="34" fill="#e2674a" />
    <circle cx="50" cy="60" r="26" fill="#fff" />
    <path d="M50 38 v3.4 M50 78.6 v3.4 M28 60 h3.4 M68.6 60 h3.4" stroke="#46556e" strokeWidth="3" strokeLinecap="round" />
    <path d="M50 60 V43" stroke="#46556e" strokeWidth="4" strokeLinecap="round" />
    <path d="M50 60 L56.5 71.5" stroke="#46556e" strokeWidth="5" strokeLinecap="round" />
    <circle cx="50" cy="60" r="3.4" fill="#e2674a" />
  </>
)

/** Elle écrit, un bout de langue dehors. */
const Appliquee = () => (
  <>
    <Ombre rx={44} />
    <svg width="100" height="80">
      <Fille x={48} y={120} s={0.68} />
    </svg>
    <path d="M45.5 35 Q48 43 51.6 35.4 Z" fill="#e0607a" />
    <path d="M4 74 H96 V82 H4 Z" fill="#a85a26" />
    <path d="M10 82 H90 V96 H10 Z" fill="#c97a3d" />
    <path d="M26 74 L33 65 H72 L77 74 Z" fill="#fff" stroke="#d8c49c" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M64 68.4 q-3 3 -6 0 q-3 3 -6 0 M66 71.6 h-20" stroke={BRUN} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M52 69 L68 47" stroke="#ffd166" strokeWidth="5" strokeLinecap="round" />
    <path d="M50.4 71 L53 67.6" stroke={BRUN} strokeWidth="3" strokeLinecap="round" />
    <circle cx="59" cy="61" r="5.4" fill={PEAU} />
  </>
)

/** À deux, le panier est moins lourd. */
const Aider = () => (
  <>
    <Ombre rx={46} />
    <Personnage look={MERE} x={20} y={95} s={0.54} face="rire" still />
    <Fille x={79} y={95} s={0.42} face="rire" />
    <path d="M48 62 q4 -14 11 -4 q5 -12 11 3 Z" fill="#5cab4f" />
    <path d="M44 64 q1 -9 8 -7 q6 2 4 9 Z" fill="#e02d3c" />
    <path d="M62 66 L73 51" stroke="#f0913a" strokeWidth="6" strokeLinecap="round" />
    <path d="M38 64 H74 L69 88 H43 Z" fill="#c98d4a" />
    <path d="M40 71 H72.4 M41.5 78 H71 M48 65 L50 87 M57 65 V87 M65 65 L63 87" stroke="#9a6328" strokeWidth="2.2" />
    <path d="M36 64 H76" stroke="#9a6328" strokeWidth="4.4" strokeLinecap="round" />
    <path d="M40 64 Q36 58 38 66 M73 64 Q74 66 71 73" stroke="#9a6328" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

/** Un chemin qui s'en va loin, et quelqu'un au départ. */
const Avenir = () => (
  <Paysage ciel="#bfe3f2">
    <path d="M0 30 H94 V60 H0 Z" fill="#fde2ae" />
    <circle cx="50" cy="42" r="15" fill="#ffc53d" />
    <path d="M50 21 V15 M32 28 L27 23 M68 28 L73 23" stroke="#ffc53d" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M0 44 Q24 36 47 43 T94 40 V78 Q94 90 82 90 H12 Q0 90 0 78 Z" fill="#8cc07a" />
    <path d="M0 62 Q40 50 94 62 V78 Q94 90 82 90 H12 Q0 90 0 78 Z" fill="#6fab5d" />
    <path d="M49 42 H52 Q60 48 46 54 Q32 60 58 68 Q78 76 72 90 H24 Q40 78 28 68 Q20 58 42 51 Q52 47 49 42 Z" fill="#f3e2bd" />
    <g transform="translate(50 88) scale(0.25)">
      <Personnage look={FATIMA} still />
      <ellipse cy="-136" rx="29" ry="33" fill="#f7e3c4" />
      <Encre d="M0 -122 q6 9 0 18 q-6 9 0 18" c="#d59ac7" w={11} />
      <Encre d="M-5 -84 h10" w={6} c="#e02d3c" />
    </g>
    <path d="M80 82 V58" stroke="#8a4b22" strokeWidth="4" strokeLinecap="round" />
    <path d="M88 54 H70 L64 60.5 L70 67 H88 Z" fill="#c97a3d" />
  </Paysage>
)

export const IMAGES_13 = {
  rashid: () => <Buste look={RASHID} face="rire" />,
  eleve: Eleve,
  poli: Poli,
  avantlheure: () => <Oeuf entoure="oeuf" />,
  ablutions: Ablutions,
  prier: Prier,
  aprescela: () => <Oeuf entoure="poussin" />,
  petitdejeuner: PetitDejeuner,
  sepreparer: SePreparer,
  energie: Energie,
  enretard: EnRetard,
  classe: Classe,
  maitre: Maitre,
  attention: Attention,
  comprendre: Comprendre,
  finir: Finir,
  rappeler: Rappeler,
  devoirs: Devoirs,
  ordre: Ordre,
  calme: Calme,
  servir: Servir,
  commencer: Commencer,
  adhan: Adhan,
  couchant: Couchant,
  famille: Famille,
  diner: Diner,
  soeur: Soeur,
  tot: Tot,
  appliquee: Appliquee,
  aider: Aider,
  avenir: Avenir,
} satisfies Record<string, () => ReactNode>
