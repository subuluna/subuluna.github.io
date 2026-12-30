/** Les images des mots de la porte 14. Même format que les autres : 100 × 100, posé sur y = 96. */
import type { ReactNode } from 'react'
import { Personnage } from '../livre/personnages'
import { Fille, Paysage, RASHID } from './images-13'
import { Eclat, Ombre } from './pieces'

const PEAU = '#d79c72'
const BRUN = '#2b2118'

const autour = (n: number, r: number, from = 0) => Array.from({ length: n }, (_, i) => ((i * 360) / n + from) * (Math.PI / 180)).map((a) => [Math.cos(a) * r, Math.sin(a) * r] as const)

/** Cinq pétales et un cœur, autour de (0, 0). */
const Fleur = ({ x, y, s = 1, tone = '#f58cae' }: { x: number; y: number; s?: number; tone?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {autour(5, 5, -90).map(([dx, dy]) => (
      <circle key={dx} cx={dx} cy={dy} r="4.2" fill={tone} />
    ))}
    <circle r="3.2" fill="#ffd23f" />
  </g>
)
const Rayons = ({ x, y, r, n = 8, tone = '#ffb02e', w = 3.4 }: { x: number; y: number; r: number; n?: number; tone?: string; w?: number }) => (
  <path d={autour(n, 1).map(([dx, dy]) => `M${(x + dx * r * 1.3).toFixed(1)} ${(y + dy * r * 1.3).toFixed(1)} L${(x + dx * r * 1.68).toFixed(1)} ${(y + dy * r * 1.68).toFixed(1)}`).join(' ')} stroke={tone} strokeWidth={w} strokeLinecap="round" />
)
const Flocon = ({ x, y, r = 7, tone = '#fff', w = 2.4 }: { x: number; y: number; r?: number; tone?: string; w?: number }) => <path d={autour(3, r, 30).map(([dx, dy]) => `M${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)} L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`).join(' ')} stroke={tone} strokeWidth={w} strokeLinecap="round" />
const COEUR = 'M0 9 Q-13 0 -12 -7 Q-10 -14 -4 -13 Q-1 -12 0 -8 Q1 -12 4 -13 Q10 -14 12 -7 Q13 0 0 9 Z'
const Coeur = ({ x, y, s = 1, tone = '#e02d3c' }: { x: number; y: number; s?: number; tone?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={COEUR} fill={tone} />
    <path d="M-8 -6 Q-7.4 -9.6 -4.6 -9.8" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
  </g>
)

/** Une roue : quatre saisons, et douze points autour. */
const Annee = () => (
  <>
    <circle cx="50" cy="50" r="47" fill="#fffaf0" />
    <path d="M50 50 V13 A37 37 0 0 1 87 50 Z" fill="#fbd0dc" />
    <path d="M50 50 H87 A37 37 0 0 1 50 87 Z" fill="#bfe3a4" />
    <path d="M50 50 V87 A37 37 0 0 1 13 50 Z" fill="#f7bf82" />
    <path d="M50 50 H13 A37 37 0 0 1 50 13 Z" fill="#bcdcf0" />
    <path d="M50 13 V87 M13 50 H87" stroke="#fffaf0" strokeWidth="4" />
    <Fleur x={67} y={33} s={1.15} />
    <circle cx="67" cy="67" r="7" fill="#ffc53d" />
    <Rayons x={67} y={67} r={7} w={2.6} />
    <path d="M22 77 Q19 60 33 57 Q42 56 42 58 Q43 72 32 76 Q27 77 25 75 Z" fill="#d9632a" />
    <path d="M22 79 L36 63 M29 71 V64 M29 71 H36" stroke="#8a3f16" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <Flocon x={33} y={33} r={10} w={3} />
    {autour(12, 42.4, 15).map(([dx, dy]) => (
      <circle key={dx + dy} cx={50 + dx} cy={50 + dy} r="2.7" fill="#0b7a79" />
    ))}
  </>
)

/** La même page que pour « un jour », et cette fois tout est entouré. */
const Mois = () => (
  <>
    <Ombre rx={40} />
    <path d="M11 17 H89 V94 H11 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M11 17 H89 V36 H11 Z" fill="#e2453a" />
    <path d="M30 8 V26 M70 8 V26" stroke="#5b3a1e" strokeWidth="5" strokeLinecap="round" />
    <path d="M52 20 A7.4 7.4 0 1 0 57.4 30 A6.4 6.4 0 0 1 52 20 Z" fill="#ffe08a" />
    {Array.from({ length: 30 }, (_, i) => (
      <rect key={i} x={20.4 + (i % 6) * 10.6} y={44.4 + Math.floor(i / 6) * 8.8} width="6.6" height="5.6" rx="1.4" fill="#ffc53d" />
    ))}
    <rect x="15.4" y="40" width="69.2" height="48.6" rx="8" fill="none" stroke="#f97316" strokeWidth="4" />
  </>
)

const Printemps = () => (
  <Paysage ciel="#cfeaf8">
    <path d="M0 64 Q30 55 94 64 V78 Q94 90 82 90 H12 Q0 90 0 78 Z" fill="#8fd06c" />
    <path d="M40 80 Q45 60 42 40 M43 62 L25 42 M44 56 L63 36" stroke="#8a5426" strokeWidth="6.4" fill="none" strokeLinecap="round" />
    <path d="M11 46 Q2 32 17 26 Q19 10 36 12 Q48 1 58 12 Q76 10 75 27 Q86 36 74 46 Q66 55 55 48 Q43 58 31 49 Q18 55 11 46 Z" fill="#f9b4ca" />
    {[
      [22, 33], [36, 24], [52, 22], [65, 33], [45, 37], [30, 42], [58, 43],
    ].map(([x, y]) => (
      <Fleur key={x} x={x!} y={y!} s={0.84} tone="#fff" />
    ))}
    <path d="M74 82 V68 M84 84 V72 M14 84 V74" stroke="#4d8f3a" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M69 60 L71.6 63 L74 59 L76.6 63 L79 60 V67 Q74 72 69 67 Z" fill="#e02d3c" />
    <path d="M79 65 L81.6 68 L84 64 L86.6 68 L89 65 V72 Q84 77 79 72 Z" fill="#f59e42" />
    <path d="M9 67 L11.6 70 L14 66 L16.6 70 L19 67 V74 Q14 79 9 74 Z" fill="#a55bc4" />
  </Paysage>
)

const Ete = () => (
  <Paysage ciel="#86d0ef">
    <circle cx="20" cy="20" r="11" fill="#ffc53d" />
    <Rayons x={20} y={20} r={11} tone="#ffc53d" />
    <path d="M0 48 H94 V70 H0 Z" fill="#2f93c0" />
    <path d="M6 55 q5 -4 10 0 t10 0 M56 54 q5 -4 10 0 t10 0" stroke="#cbe9f8" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M0 63 Q36 56 94 65 V78 Q94 90 82 90 H12 Q0 90 0 78 Z" fill="#f8dc95" />
    <path d="M56 26 L64 82" stroke="#b5793a" strokeWidth="4" strokeLinecap="round" />
    <path d="M25 40 Q26 12 53 9 Q82 8 90 33 Q80 29 73 34 Q64 28 57 35 Q48 30 41 37 Q32 34 25 40 Z" fill="#e2453a" />
    <path d="M53 9 Q38 16 41 37 Q48 30 57 35 Q58 20 53 9 Z M53 9 Q72 15 73 34 Q80 29 90 33 Q82 8 53 9 Z" fill="#fff6e2" />
    <path d="M12 74 A15 15 0 0 0 42 74 Z" fill="#3f9d5a" />
    <path d="M15 74 A12 12 0 0 0 39 74 Z" fill="#f05a5a" />
    <path d="M21 77.6 h.1 M27 80 h.1 M33 77.6 h.1" stroke={BRUN} strokeWidth="2.6" strokeLinecap="round" />
  </Paysage>
)

/** Plus une feuille : de la neige sur chaque branche, et un oiseau qui gonfle ses plumes. */
const Hiver = () => (
  <Paysage ciel="#a9c6de">
    <path d="M0 68 Q34 56 94 67 V78 Q94 90 82 90 H12 Q0 90 0 78 Z" fill="#fff" />
    <path d="M48 82 Q52 60 48 40 M49 60 L24 38 M34 47 L33 30 M49 52 L74 28 M62 40 L63 22 M48 42 L42 16 M64 38 L82 36" stroke="#6b4a33" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M46 56 L25 37.4 M35 41 L34 30 M52 47 L73 26.6 M63.6 32 L63.6 21.6 M46.6 34 L42.4 15 M67 35.6 L82 34" stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    <path d="M74 22 Q71 10 82 9 Q91 10 90 20 L95 25 Q84 32 77 28 Q74 26 74 22 Z" fill="#c4604a" transform="translate(-4 4)" />
    <circle cx="75.6" cy="18" r="1.7" fill={BRUN} />
    <path d="M71 20 L66 22 L71 24 Z" fill="#f2a33c" />
    <Flocon x={14} y={18} r={6} />
    <Flocon x={16} y={58} r={5} />
    <Flocon x={84} y={52} r={5.4} />
    <Flocon x={26} y={10} r={3.6} w={1.8} />
    <path d="M10 80 h14 M66 80 h16" stroke="#d3e3ee" strokeWidth="2.8" strokeLinecap="round" />
  </Paysage>
)

/** Sept cases, et un soleil dans chacune. */
const SeptJours = () => (
  <>
    <Ombre rx={42} />
    <path d="M6 14 Q6 8 12 8 H88 Q94 8 94 14 V88 Q94 94 88 94 H12 Q6 94 6 88 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2.4" />
    <path d="M6 20 V14 Q6 8 12 8 H88 Q94 8 94 14 V20 Z" fill="#0ea5a4" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const x = i < 4 ? 11.5 + i * 20 : 21.5 + (i - 4) * 20
      const y = i < 4 ? 27 : 59
      return (
        <g key={i}>
          <rect x={x} y={y} width="17" height="27" rx="5" fill={['#fde2ae', '#fbd0dc', '#d9ecc8', '#cfeaf5', '#e4d6f2', '#fbd9b5', '#d3efe6'][i]} />
          <circle cx={x + 8.5} cy={y + 13.5} r="4.6" fill="#ffb02e" />
          <Rayons x={x + 8.5} y={y + 13.5} r={4.2} w={1.9} />
        </g>
      )
    })}
  </>
)

/** Une lanterne, et le croissant qui commence le mois. */
const Ramadan = () => (
  <>
    <path d="M9 96 V48 Q10 12 50 3 Q90 12 91 48 V96 Z" fill="#24406e" stroke="#e0a83c" strokeWidth="4" strokeLinejoin="round" />
    <path d="M36 25 A15 15 0 1 0 46 46 A13 13 0 0 1 36 25 Z" fill="#ffe08a" />
    <Eclat x={26} y={66} r={4.6} fill="#ffe08a" />
    <Eclat x={42} y={78} r={3.4} fill="#ffe08a" />
    <circle cx="68" cy="62" r="23" fill="#ffd166" opacity="0.28" />
    <path d="M68 9 V34" stroke="#e0a83c" strokeWidth="2.6" />
    <path d="M58 46 Q59 35 68 33 Q77 35 78 46 Z M58 78 H78 L74 87 H62 Z" fill="#d98a12" />
    <path d="M56 46 H80 L83 61 L78 78 H58 L53 61 Z" fill="#ffe9a8" stroke="#d98a12" strokeWidth="3" strokeLinejoin="round" />
    <path d="M64 47 L62 61 L65 77 M72 47 L74 61 L71 77" stroke="#d98a12" strokeWidth="2" fill="none" />
    <path d="M68 54 Q74 62 68 69 Q62 62 68 54 Z" fill="#f97316" />
  </>
)

/** Midi : l'assiette est vide, et le verre retourné. */
const Jeuner = () => (
  <>
    <circle cx="50" cy="23" r="12" fill="#ffc53d" />
    <Rayons x={50} y={23} r={12} n={10} />
    <Ombre rx={46} />
    <ellipse cx="37" cy="80" rx="34" ry="13.4" fill="#fff" stroke="#d8c49c" strokeWidth="2.6" />
    <ellipse cx="37" cy="78.6" rx="21" ry="7.2" fill="#fbf4e4" stroke="#e8d6b4" strokeWidth="2.2" />
    <path d="M73 52 H90 L95.4 90 Q81.5 96 67.6 90 Z" fill="#dff1f7" stroke="#9fcbdc" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M73 52 H90" stroke="#7fb5ca" strokeWidth="5" strokeLinecap="round" />
    <path d="M77.6 60 L75.4 84" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
  </>
)

/** Un toit, et ce qui le tient. */
const Pilier = () => (
  <>
    <Ombre rx={47} />
    <path d="M4 24 L50 4 L96 24 V34 H4 Z" fill="#d9b27c" />
    <path d="M4 24 H96 V34 H4 Z" fill="#c49356" />
    {[8, 74].map((x) => (
      <g key={x} opacity="0.75">
        <path d={`M${x + 2} 40 H${x + 16} V84 H${x + 2} Z`} fill="#efe0c2" />
        <path d={`M${x} 35 H${x + 18} V41 H${x} Z M${x} 83 H${x + 18} V89 H${x} Z`} fill="#dcc59a" />
      </g>
    ))}
    <path d="M40 41 H60 V84 H40 Z" fill="#19b5b1" />
    <path d="M46 43 V82 M54 43 V82" stroke="#0b7a79" strokeWidth="2.6" />
    <path d="M35 34 H65 L61 42 H39 Z M36 83 H64 V90 H36 Z" fill="#0b7a79" />
    <path d="M2 89 H98 V96 H2 Z" fill="#c49356" />
  </>
)

/** Un plateau : du pain, un poisson, une pomme, une carotte, du lait. */
const Nourriture = () => (
  <>
    <Ombre rx={47} />
    <path d="M70 26 Q70 20 74 18 V8 H86 V18 Q90 20 90 26 V74 H70 Z" fill="#fff" stroke="#cfdde4" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M73 6 H87 V13 H73 Z" fill="#3b9ab8" />
    <path d="M71 42 H89 V58 H71 Z" fill="#cfeaf5" />
    <path d="M10 62 Q8 34 38 34 Q68 34 66 62 Q60 72 38 72 Q16 72 10 62 Z" fill="#dd9a3e" />
    <path d="M22 42 q6 7 2 17 M36 38 q7 8 3 21 M50 41 q6 7 2 17" stroke="#fbe0ab" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M3 76 Q50 66 97 76 Q92 96 50 96 Q8 96 3 76 Z" fill="#a8672f" />
    <ellipse cx="50" cy="76" rx="47" ry="9" fill="#c98d52" />
    <path d="M42 76 Q54 64 70 74 L79 68 V83 L70 78 Q54 88 42 76 Z" fill="#6fa9c4" />
    <circle cx="50" cy="74.6" r="1.8" fill={BRUN} />
    <path d="M28 66 Q35 61 38 68 Q40 78 31 82 Q21 83 18 74 Q18 65 28 66 Z" fill="#e02d3c" />
    <path d="M28 66 Q28 60 32 57" stroke="#5b3a1e" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </>
)

/** De la tête aux pieds, avec le cœur au milieu. */
const Corps = () => (
  <>
    <Ombre rx={26} />
    <g transform="translate(3 6) scale(0.94)">
      <path d="M41 28 H59 Q66 28 70 34 L88 50 Q93 55 88.6 59 Q84 62 80 58.4 L66 48 V62 L71 89 Q72 96 64.6 96 Q59.6 96 58.4 91 L50 68 L41.6 91 Q40.4 96 35.4 96 Q28 96 29 89 L34 62 V48 L20 58.4 Q16 62 11.4 59 Q7 55 12 50 L30 34 Q34 28 41 28 Z" fill={PEAU} />
      <path d="M34 56 H66 L68.6 74 L54.4 77 L50 68 L45.6 77 L31.4 74 Z" fill="#3b82b8" />
      <circle cx="50" cy="16" r="13" fill={PEAU} />
      <path d="M36.6 15 Q35 1 50 1 Q65 1 63.4 15 Q58 8 50 8.4 Q41 8 36.6 15 Z" fill={BRUN} />
      <path d="M45 16.4 h.1 M55 16.4 h.1" stroke={BRUN} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M45.6 21.4 Q50 25 54.4 21.4" stroke={BRUN} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Coeur x={55} y={42} s={0.66} />
    </g>
  </>
)

/** Il serre un grand cœur dans ses bras. */
const Aimer = () => (
  <>
    <Coeur x={12} y={26} s={0.6} tone="#f58c9c" />
    <Coeur x={88} y={18} s={0.74} tone="#f58c9c" />
    <Coeur x={84} y={46} s={0.42} tone="#f7b1bc" />
    <Personnage look={RASHID} x={50} y={138} s={0.8} face="rire" still />
    <Coeur x={50} y={76} s={1.86} />
    <path d="M27 58 Q17 76 36 80 M73 58 Q83 76 64 80" stroke="#5c8f49" strokeWidth="9.6" fill="none" strokeLinecap="round" />
    <circle cx="39" cy="80.6" r="5.4" fill={PEAU} />
    <circle cx="61" cy="80.6" r="5.4" fill={PEAU} />
  </>
)

/** Une caisse à outils : on ne sait jamais. */
const Utile = () => (
  <>
    <Ombre rx={44} />
    <path d="M27 62 L22 20" stroke="#b5793a" strokeWidth="6.4" strokeLinecap="round" />
    <path d="M7 9 L31 6 Q38 8 38 16 L32 15.6 L33 20 L11 23 Q10 17 5 16 Z" fill="#7b8493" />
    <path d="M50 62 V34" stroke="#9aa4b2" strokeWidth="4.4" />
    <path d="M44 12 Q44 6 50 6 Q56 6 56 12 V32 Q56 36 50 36 Q44 36 44 32 Z" fill="#ffc53d" />
    <path d="M50 11 V30" stroke="#d98a12" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M72 62 L76 34" stroke="#9aa4b2" strokeWidth="8" />
    <path d="M71 36 Q62 27 69 15 L74 11 L73.6 21 L79 24.6 L86 19 L85 12 Q95 20 89 31 Q85 38 78 38 Z" fill="#9aa4b2" />
    <path d="M7 56 H93 V88 Q93 95 86 95 H14 Q7 95 7 88 Z" fill="#e2453a" />
    <path d="M7 56 H93 V67 H7 Z" fill="#a82e25" />
    <path d="M41 63 h18 v14 h-18 z" fill="#ffd166" />
    <path d="M46 69 h8" stroke="#a87b1e" strokeWidth="3" strokeLinecap="round" />
  </>
)

/** Il y avait quelque chose, là. Mais quoi ? */
const Oublier = () => (
  <>
    <Personnage look={RASHID} x={36} y={152} s={0.8} face="surpris" still />
    <path d="M76 4 Q98 4 98 24 Q98 43 76 43 Q54 43 54 24 Q54 4 76 4 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2.4" />
    <circle cx="70" cy="50" r="3.8" fill="#fff" stroke="#d8c49c" strokeWidth="2" />
    <circle cx="63" cy="56" r="2.4" fill="#fff" stroke="#d8c49c" strokeWidth="1.8" />
    <path d="M67 14 a7.4 7.4 0 1 0 0.1 0 Z M74 24.4 L90 30 M83 27.6 L81 34 M90 30 L88 36.4" stroke="#8f7f5f" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeDasharray="2.6 4.4" />
  </>
)

/** Tout ce qui tient dans une tête. */
const Esprit = () => (
  <>
    <path d="M28 97 V80 Q10 68 11 45 Q13 8 52 6 Q88 7 89 42 Q89 50 96 60 Q98 65 91 66 L90 77 Q88 84 77 82.6 L70 82 V97 Z" fill="#f0b58a" />
    <path d="M89 42 Q88 7 52 6 Q13 8 11 45 Q11 56 15 64 Q20 54 26 50 Q24 28 48 26 Q72 24 89 42 Z" fill="#5a3a22" />
    <circle cx="49" cy="44" r="25" fill="#fff6d6" />
    <path d="M49 45 a4 4 0 0 1 5 5 a8.6 8.6 0 0 1 -14 -3 a11.4 11.4 0 0 1 20 -7 a14.6 14.6 0 0 1 -5 21 a17 17 0 0 1 -21 -6" stroke="#0ea5a4" strokeWidth="3.6" fill="none" strokeLinecap="round" />
    <Eclat x={38} y={30} r={4.6} />
    <Eclat x={62} y={29} r={3.6} fill="#f97316" />
    <path d="M78 52 h.1" stroke={BRUN} strokeWidth="5" strokeLinecap="round" />
    <path d="M90 71 q-5 2 -9 0" stroke="#a8643a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </>
)

/** Une valise bien pleine, un chapeau, des lunettes, et une bouée. */
const Vacances = () => (
  <>
    <Ombre rx={46} />
    <path d="M37 38 V28 Q37 24 41 24 H59 Q63 24 63 28 V38" stroke="#8a4b22" strokeWidth="4.6" fill="none" />
    <path d="M10 44 Q10 37 17 37 H77 Q84 37 84 44 V87 Q84 94 77 94 H17 Q10 94 10 87 Z" fill="#f2a63c" />
    <path d="M24 37 V94 M70 37 V94" stroke="#b86f1c" strokeWidth="5" />
    <path d="M32 49 H62 V74 H32 Z" fill="#9fdcee" stroke="#fff" strokeWidth="2.6" />
    <path d="M32 66 Q47 61 62 67 V74 H32 Z" fill="#f8dc95" />
    <circle cx="54" cy="56" r="4" fill="#ffc53d" />
    <path d="M41 68 Q42 60 40 55 M40 55 q-6 -2 -7 3 M40 55 q5 -5 9 -1 M40 55 q0 -4 -4 -4" stroke="#3f9d5a" strokeWidth="2" fill="none" strokeLinecap="round" />
    <ellipse cx="27" cy="30" rx="25" ry="6.4" fill="#f3d588" />
    <path d="M12 29 Q12 11 27 11 Q42 11 42 29 Q27 35 12 29 Z" fill="#fbe3a2" />
    <path d="M12.4 25 Q27 31 41.6 25 L42 29.4 Q27 35 12 29.4 Z" fill="#e02d3c" />
    <circle cx="80" cy="77" r="14" fill="none" stroke="#fff" strokeWidth="9" />
    <circle cx="80" cy="77" r="14" fill="none" stroke="#e02d3c" strokeWidth="9" strokeDasharray="11 11" />
    <circle cx="80" cy="77" r="18.8" fill="none" stroke="#c9b48c" strokeWidth="1.2" />
    <path d="M63 30 a6 6 0 1 0 12 0 l-1 -3 h-10 Z M77 30 a6 6 0 1 0 12 0 l-1 -3 h-10 Z M74 28 h4" fill="#2f3b52" stroke="#2f3b52" strokeWidth="1.8" strokeLinejoin="round" />
  </>
)

/** Un hamac entre deux arbres, et deux pieds qui dépassent. */
const Repos = () => (
  <Paysage ciel="#d5eefa">
    <path d="M0 70 Q40 62 94 70 V78 Q94 90 82 90 H12 Q0 90 0 78 Z" fill="#9fd57e" />
    <path d="M9 84 Q13 50 10 22 M85 84 Q81 50 84 22" stroke="#8a5426" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M-8 22 Q-6 2 14 2 Q34 2 34 18 Q28 30 12 28 Q-2 32 -8 22 Z M102 22 Q100 2 80 2 Q60 2 60 18 Q66 30 82 28 Q96 32 102 22 Z" fill="#4caf62" />
    <path d="M12 40 Q24 46 28 52 M82 40 Q70 46 66 52" stroke="#a87b42" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <circle cx="29" cy="46" r="8" fill={PEAU} />
    <path d="M20.6 47 Q19 36 29 37 Q35 37 37 42 Q30 40 25 47 Q23 52 20.6 47 Z" fill={BRUN} />
    <path d="M29 48.6 q2 1.8 4 .4" stroke={BRUN} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M62 50 L70 40 M67 53 L76 45" stroke={PEAU} strokeWidth="5" strokeLinecap="round" />
    <path d="M22 50 Q47 60 72 50 Q66 78 47 78 Q28 78 22 50 Z" fill="#f2a63c" />
    <path d="M29 62 Q47 70 65 62 M35 71 Q47 76 59 71" stroke="#fff3cf" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M40 34 h6 l-6 7 h6 M51 23 h7 l-7 8 h7" stroke="#5a7fb0" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Paysage>
)

/** Sa valise à la main, et un avion qui passe. */
const Voyager = () => (
  <Paysage ciel="#c4e6f5">
    <circle cx="16" cy="60" r="12" fill="#ffd166" />
    <path d="M0 62 Q34 50 94 62 V78 Q94 90 82 90 H12 Q0 90 0 78 Z" fill="#a9d28a" />
    <path d="M0 78 Q44 66 94 74 V84 Q50 78 0 88 Z" fill="#f3e2bd" />
    <g transform="translate(66 19) rotate(-14) scale(0.94)">
      <path d="M-20 2 Q-21 -5 -13 -5 H10 L18 -14 H23 L20 -2 Q20 4 14 4 H-14 Q-19 4 -20 2 Z" fill="#fff" stroke="#8fb3c6" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M-3 0 L9 14 H15 L10 0 Z" fill="#e2453a" />
      <path d="M-12 -1.4 h.1 M-6 -1.4 h.1 M0 -1.4 h.1" stroke="#3b82b8" strokeWidth="2.6" strokeLinecap="round" />
    </g>
    <Personnage look={RASHID} x={38} y={86} s={0.44} left="leve" face="rire" still />
    <path d="M45 66 q0 -4 4 -4 h5 q4 0 4 4" stroke="#8a4b22" strokeWidth="2.6" fill="none" />
    <path d="M42 66 H61 Q63 66 63 68 V81 Q63 83 61 83 H42 Q40 83 40 81 V68 Q40 66 42 66 Z" fill="#c9632f" />
    <path d="M46 66 V83 M57 66 V83" stroke="#8a3f16" strokeWidth="2.6" />
  </Paysage>
)

/** Une maison sur sa colline, et un cœur planté juste au-dessus. */
const Pays = () => (
  <>
    <Ombre rx={45} />
    <path d="M3 94 Q6 62 50 60 Q94 62 97 94 Z" fill="#8cc874" />
    <path d="M20 94 Q34 78 50 77 Q58 78 60 82 Q56 90 60 94 Z" fill="#f3e2bd" />
    <path d="M38 78 V62 L52 51 L66 62 V78 Z" fill="#fff6e2" />
    <path d="M33 64 L52 48 L71 64 L67 67.6 L52 55 L37 67.6 Z" fill="#c9573f" />
    <path d="M47 78 V68 a5 5 0 0 1 10 0 V78 Z" fill="#8a4b22" />
    <path d="M78 82 V68 M20 78 V68" stroke="#8a5426" strokeWidth="3.6" strokeLinecap="round" />
    <circle cx="78" cy="62" r="8.4" fill="#3f9d5a" />
    <circle cx="20" cy="63" r="7" fill="#3f9d5a" />
    <path d="M52 45 Q30 24 32 13 Q34 2 44 3 Q50 4 52 10 Q54 4 60 3 Q70 2 72 13 Q74 24 52 45 Z" fill="#e02d3c" />
    <path d="M38 14 Q39 8 44 7.6" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
    <circle cx="52" cy="19" r="5.4" fill="#fff" />
  </>
)

/** Une horloge : la grande aiguille a fait le tour. */
const Heure = () => (
  <>
    <Ombre rx={28} />
    <circle cx="50" cy="50" r="44" fill="#46556e" />
    <circle cx="50" cy="50" r="37" fill="#fff" />
    <path d={autour(12, 1).map(([dx, dy]) => `M${(50 + dx * 32.6).toFixed(1)} ${(50 + dy * 32.6).toFixed(1)} L${(50 + dx * 34).toFixed(1)} ${(50 + dy * 34).toFixed(1)}`).join(' ')} stroke="#46556e" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M58 25.4 A26 26 0 1 1 44 24.6" stroke="#f97316" strokeWidth="4.4" fill="none" strokeLinecap="round" />
    <path d="M36.6 21.6 L45.6 24.2 L40.4 32" stroke="#f97316" strokeWidth="4.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M50 50 V22" stroke="#46556e" strokeWidth="4.4" strokeLinecap="round" />
    <path d="M50 50 L64 58" stroke="#46556e" strokeWidth="6" strokeLinecap="round" />
    <circle cx="50" cy="50" r="4.4" fill="#e02d3c" />
  </>
)

/** Un petit sablier : le temps de se brosser les dents. */
const Minute = () => (
  <>
    <Ombre rx={30} />
    <path d="M28 14 H72 Q72 38 54 50 Q72 62 72 86 H28 Q28 62 46 50 Q28 38 28 14 Z" fill="#dff1f7" stroke="#9fcbdc" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M34 28 H66 Q63 38 52 45 H48 Q37 38 34 28 Z" fill="#f2b04a" />
    <path d="M50 44 V76" stroke="#f2b04a" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="3 3.6" />
    <path d="M32 84 Q36 68 50 67 Q64 68 68 84 Z" fill="#f2b04a" />
    <path d="M36 20 Q38 30 42 34" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M22 5 H78 Q81 5 81 8 V12 Q81 15 78 15 H22 Q19 15 19 12 V8 Q19 5 22 5 Z M22 85 H78 Q81 85 81 88 V92 Q81 95 78 95 H22 Q19 95 19 92 V88 Q19 85 22 85 Z" fill="#a85a26" />
    <path d="M22 15 V85 M78 15 V85" stroke="#c98d52" strokeWidth="3.6" />
  </>
)

/** Elle vient d'entrer : son sac est par terre, et elle ouvre les bras. */
const Venir = () => (
  <>
    <Ombre rx={44} />
    <path d="M18 96 V12 Q18 5 25 5 H67 Q74 5 74 12 V96 Z" fill="#bfe6f5" />
    <path d="M18 74 Q46 62 74 74 V96 H18 Z" fill="#9fd57e" />
    <circle cx="33" cy="22" r="8" fill="#ffc53d" />
    <path d="M16 96 V11 Q16 3 24 3 H68 Q76 3 76 11 V96" stroke="#8a4b22" strokeWidth="5" fill="none" />
    <path d="M76 4 L97 -1 V99 L76 96 Z" fill="#c97a3d" />
    <Fille x={46} y={94} s={0.52} left="tendu" right="tendu" face="rire" />
    <path d="M9 84 q0 -7 5.6 -7 q5.6 0 5.6 7" stroke="#8a4b22" strokeWidth="2.6" fill="none" />
    <path d="M4.6 83 H24.6 L26.6 97 H2.6 Z" fill="#e2674a" />
    <path d="M4.6 83 H24.6 L25.2 87.6 H4 Z" fill="#a83f28" />
  </>
)

/** Il a envoyé le ballon très haut. */
const Jouer = () => (
  <>
    <Ombre rx={26} cx={42} />
    <Personnage look={RASHID} x={40} y={96} s={0.54} left="leve" right="tendu" face="rire" still />
    <circle cx="80" cy="18" r="15.4" fill="#e2453a" />
    <path d="M67.4 9.6 Q80 21 92.6 9 M72 31 Q81 19 71.4 5.6 M89.6 30 Q81 18 87.6 4.8" stroke="#fff6e2" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M71 36 L68.4 41 M80 37 V44 M89 36 L91.6 41" stroke="#f97316" strokeWidth="3.4" strokeLinecap="round" />
  </>
)

/** Son crayon sur l'oreille, comme sur les sept feuilles. */
const Fatima = () => <Fille x={50} y={138} s={0.8} face="rire" />

export const IMAGES_14 = {
  annee: Annee,
  mois: Mois,
  printemps: Printemps,
  ete: Ete,
  hiver: Hiver,
  septjours: SeptJours,
  ramadan: Ramadan,
  jeuner: Jeuner,
  pilier: Pilier,
  nourriture: Nourriture,
  corps: Corps,
  aimer: Aimer,
  utile: Utile,
  oublier: Oublier,
  esprit: Esprit,
  vacances: Vacances,
  repos: Repos,
  voyager: Voyager,
  pays: Pays,
  heure: Heure,
  minute: Minute,
  venir: Venir,
  jouer: Jouer,
  fatima: Fatima,
} satisfies Record<string, () => ReactNode>
