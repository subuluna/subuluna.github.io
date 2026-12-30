/** Les images des mots de la porte 8. Même format que les autres : 100 × 100, posé sur y = 96. */
import type { ReactNode } from 'react'
import { Chat, Cle } from '../livre/objets'
import { Eclat, Ombre } from './pieces'

const ENCRE = '#2b2118'
const PEAU = '#f2c29b'

/** Une petite fleur ronde et sa tige, posée sur (0, 0). */
const Fleurette = ({ x, y, h, fill }: { x: number; y: number; h: number; fill: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M0 0 Q2 ${-h / 2} 0 ${-h}`} stroke="#3f8f46" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <g transform={`translate(0 ${-h})`}>
      {[0, 72, 144, 216, 288].map((turn) => (
        <circle key={turn} cx="0" cy="-4.6" r="4" fill={fill} transform={`rotate(${turn})`} />
      ))}
      <circle r="3" fill="#ffd166" />
    </g>
  </g>
)

/** Un jardin et sa barrière blanche : un arbre, des fleurs, une allée. */
const Jardin = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#cbecfa" />
    <path d="M0 50 Q50 43 100 50 V100 H0 Z" fill="#8fd07a" />
    <path d="M0 38 H100 M0 48 H100" stroke="#fffdf6" strokeWidth="4" />
    {Array.from({ length: 9 }, (_, i) => (
      <path key={i} d={`M${2 + i * 12} 56 V33 l3.6 -4.6 l3.6 4.6 V56 Z`} fill="#fffdf6" stroke="#dccfae" strokeWidth="1.1" />
    ))}
    <path d="M38 100 Q32 85 45 75 Q55 67 48 57 H60 Q69 67 59 77 Q50 87 66 100 Z" fill="#f3dba6" />
    <path d="M17 82 Q21 64 18.6 44 H27 Q26 64 31 82 Z" fill="#8a5a33" />
    <circle cx="11" cy="37" r="13" fill="#3f9d5a" />
    <circle cx="34" cy="37" r="13" fill="#3f9d5a" />
    <circle cx="23" cy="24" r="17" fill="#4fb36a" />
    <path d="M14 19 q5 -7 12 -5 M8 34 q2 -5 7 -6" stroke="#a5dca0" strokeWidth="3" fill="none" strokeLinecap="round" />
    <Fleurette x={76} y={78} h={16} fill="#e2453a" />
    <Fleurette x={90} y={74} h={13} fill="#f0679e" />
    <Fleurette x={84} y={94} h={16} fill="#f97316" />
    <Fleurette x={14} y={97} h={12} fill="#7c5aa6" />
  </>
)

/** Une figue entière, une autre ouverte, et une feuille à cinq doigts. */
const Figues = () => (
  <>
    <Ombre rx={42} />
    <path d="M56 40 Q46 30 50 20 Q55 22 58 26 Q56 10 68 3 Q76 12 73 24 Q82 14 94 18 Q94 30 82 34 Q90 36 92 44 Q80 50 70 44 Z" fill="#5cab4f" />
    <path d="M58 40 Q68 32 68 12 M69 34 Q80 30 88 22 M66 38 Q78 40 86 42" stroke="#3a7d3a" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M36 20 Q35 13 40 8" stroke="#7a5230" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M36 17 Q42 28 54 48 Q66 80 36 88 Q4 90 9 60 Q14 40 36 17 Z" fill="#6d4180" />
    <path d="M36 17 Q28 32 25 52 Q22 74 32 88 Q4 88 9 60 Q14 40 36 17 Z" fill="#83559a" />
    <path d="M37 24 Q45 46 44 84 M33 28 Q28 52 32 84" stroke="#522d63" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M70 42 Q80 50 88 64 Q98 90 72 95 Q44 95 50 70 Q56 54 70 42 Z" fill="#6d4180" />
    <path d="M70 49 Q78 56 84 67 Q91 87 72 90 Q51 90 55.6 71 Q60 58 70 49 Z" fill="#f6e6c4" />
    <path d="M70 58 Q76 63 80 71 Q84 84 71.6 85.6 Q58 85.6 61 72 Q64 64 70 58 Z" fill="#e0566b" />
    <path d="M70 66 v2 M66 71 v2 M74 71 v2 M70 75 v2 M65.6 79 v1.6 M75 79 v1.6" stroke="#ffe3a6" strokeWidth="2.4" strokeLinecap="round" />
  </>
)

const Fleur = () => (
  <>
    <Ombre rx={24} />
    <path d="M50 94 Q46 74 50 46" stroke="#3f8f46" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M48 84 Q22 86 16 66 Q40 60 49 80 Z" fill="#5cab4f" />
    <path d="M49 76 Q60 54 84 60 Q80 82 50 82 Z" fill="#6cbb5c" />
    <path d="M22 70 Q36 72 46 82 M78 64 Q64 68 53 79" stroke="#3a7d3a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    {Array.from({ length: 8 }, (_, i) => (
      <ellipse key={i} cx="50" cy="16" rx="9.4" ry="14" fill={i % 2 ? '#f0679e' : '#f684b1'} transform={`rotate(${i * 45} 50 36)`} />
    ))}
    <circle cx="50" cy="36" r="11" fill="#ffd166" />
    <path d="M46 33 h0.1 M53 31 h0.1 M50 38 h0.1 M55 38 h0.1 M45 40 h0.1" stroke="#d98a1f" strokeWidth="3" strokeLinecap="round" />
  </>
)

const Bananes = () => (
  <>
    <Ombre rx={40} />
    <path d="M64 14 Q34 24 14 58 Q7 72 13 79 Q19 83 26 76 Q42 46 72 26 Z" fill="#e8ab1c" />
    <path d="M66 14 Q42 34 34 66 Q31 84 39 90 Q46 92 50 84 Q54 52 78 24 Z" fill="#ffc933" />
    <path d="M70 15 Q62 44 68 72 Q74 91 84 90 Q92 87 88 76 Q78 50 84 22 Z" fill="#ffd84f" />
    <path d="M60 24 Q34 42 20 70 M68 28 Q48 50 43 80 M77 26 Q71 50 79 78" stroke="#fff0b3" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M12 72 Q9 78 14 80 Q20 82 22 78 Z M36 84 Q36 91 42 91 Q48 90 48 85 Z M76 85 Q80 92 86 89.6 Q91 86 88 81 Z" fill="#6b4a24" />
    <path d="M62 16 L70 4 Q78 2 82 7 L84 24 Q74 30 64 22 Z" fill="#c98a16" />
    <path d="M70 4 Q78 2 82 7 L81 11 Q74 8 68 9 Z" fill="#6b4a24" />
  </>
)

/** Une miche, et la première tranche. */
const Pain = () => (
  <>
    <Ombre rx={44} />
    <path d="M6 72 Q4 34 46 32 Q90 32 92 70 Q93 90 78 92 H20 Q6 90 6 72 Z" fill="#c07a30" />
    <path d="M10 66 Q12 40 46 38 Q80 38 86 62 Q70 48 46 50 Q22 52 10 66 Z" fill="#dc9a4c" />
    <path d="M24 44 q12 6 9 24 M42 40 q12 7 9 26 M60 42 q11 6 9 20" stroke="#f8dfb0" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M50 66 Q48 52 62 52 H84 Q98 52 96 66 Q95 72 91 73 V91 Q91 95 87 95 H59 Q55 95 55 91 V73 Q51 72 50 66 Z" fill="#b56d2a" />
    <path d="M54.6 66 Q54 57 63 57 H83 Q92 57 91.4 66 Q90 69.6 86.4 70 V90 H59.6 V70 Q56 69.6 54.6 66 Z" fill="#fdebc8" />
    <path d="M66 66 h3 M78 63 h2 M72 76 h4 M81 80 h2 M66 84 h3" stroke="#e6c48c" strokeWidth="3.4" strokeLinecap="round" />
  </>
)

const Olives = () => (
  <>
    <Ombre rx={40} />
    <path d="M4 20 Q44 8 94 34" stroke="#7a5a33" strokeWidth="4.6" fill="none" strokeLinecap="round" />
    <path d="M20 17 Q22 -2 42 2 Q40 16 24 17 Z M54 16 Q62 -1 82 6 Q76 20 58 18 Z M14 19 Q2 32 8 46 Q20 38 18 20 Z M82 28 Q98 34 97 52 Q84 48 80 30 Z" fill="#7fa04a" />
    <path d="M26 14 Q32 7 38 5 M60 15 Q68 8 76 8 M15 24 Q12 34 11 41 M84 32 Q92 38 94 46" stroke="#5b7a33" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M34 16 Q32 26 30 34 M52 19 Q54 34 54 46 M70 24 Q74 34 74 42" stroke="#7a5a33" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <ellipse cx="29" cy="53" rx="15" ry="19" fill="#93ad3a" transform="rotate(8 29 53)" />
    <ellipse cx="76" cy="60" rx="15" ry="19" fill="#a8bf4a" transform="rotate(-10 76 60)" />
    <ellipse cx="53" cy="70" rx="17" ry="22" fill="#3f3547" />
    <path d="M22 47 q1 -8 7 -10 M69 53 q1 -8 6 -9" stroke="#e2edb0" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M44 63 q1 -9 8 -12" stroke="#8d7f9a" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

const Carotte = ({ x, y, tilt, s = 1 }: { x: number; y: number; tilt: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M0 0 Q-15 -10 -13 -26 M0 0 Q-4 -14 -2 -30 M0 0 Q9 -10 11 -25" stroke="#4fa85c" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M-12 4 Q-10 -5 0 -5 Q10 -5 12 4 Q11 34 0 60 Q-11 34 -12 4 Z" fill="#f58a2c" />
    <path d="M-12 4 Q-10 -5 -2 -5 Q-7 10 0 60 Q-11 34 -12 4 Z" fill="#fba656" />
    <path d="M4 10 h7 M-9 21 h6 M2 31 h6" stroke="#d2691a" strokeWidth="2.4" strokeLinecap="round" />
  </g>
)
const Carottes = () => (
  <>
    <Ombre rx={40} />
    <Carotte x={30} y={36} tilt={16} />
    <Carotte x={72} y={36} tilt={-16} />
    <Carotte x={51} y={33} tilt={0} s={1.04} />
    <path d="M34 26 Q51 34 68 26" stroke="#e2453a" strokeWidth="4.6" fill="none" strokeLinecap="round" />
  </>
)

/** Un pot de peinture qui a débordé, et la mer au bout du pinceau. */
const Bleu = () => (
  <>
    <Ombre rx={44} />
    <path d="M6 24 q9 -10 18 0 t18 0 t18 0" stroke="#2f86bd" strokeWidth="8" fill="none" strokeLinecap="round" />
    <g transform="rotate(28 70 24)">
      <path d="M58 16 H70 V31 H58 Q50 24 58 16 Z" fill="#2f86bd" />
      <path d="M69 15 H77 V32 H69 Z" fill="#c3ccd6" />
      <path d="M77 18 H100 Q104 23.5 100 29 H77 Z" fill="#d9693f" />
    </g>
    <path d="M22 50 H78 V88 Q78 96 70 96 H30 Q22 96 22 88 Z" fill="#dfe6ec" />
    <path d="M22 50 H34 V96 H30 Q22 96 22 88 Z" fill="#f4f7f9" />
    <ellipse cx="50" cy="50" rx="28" ry="7.6" fill="#b9c4ce" />
    <ellipse cx="50" cy="50.6" rx="23.6" ry="5.4" fill="#2f86bd" />
    <path d="M42 54 V72 a4.4 4.4 0 0 0 8.8 0 V64 a4 4 0 0 1 8 0 V80 a4.4 4.4 0 0 0 8.8 0 V53 Q56 58 42 54 Z" fill="#2f86bd" />
    <path d="M46 58 V70" stroke="#8cc8ea" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M22 60 Q8 74 22 84" stroke="#9aa7b4" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

/** Un tout-petit assis, sa tétine et son cube. */
const Petit = () => (
  <>
    <Ombre rx={40} />
    <path d="M30 60 Q50 50 70 60 Q78 82 72 93 H28 Q22 82 30 60 Z" fill="#17a3a0" />
    <path d="M44 62 H56 V74 H44 Z" fill="#ffd166" />
    <path d="M36 92 Q16 96 12 88 Q12 78 34 80 Z M64 92 Q84 96 88 88 Q88 78 66 80 Z" fill="#17a3a0" />
    <ellipse cx="12" cy="86" rx="6.6" ry="8.6" fill={PEAU} />
    <ellipse cx="88" cy="86" rx="6.6" ry="8.6" fill={PEAU} />
    <path d="M31 64 Q18 66 20 52 M69 64 Q82 68 80 76" stroke="#17a3a0" strokeWidth="9" fill="none" strokeLinecap="round" />
    <circle cx="20" cy="48" r="5.6" fill={PEAU} />
    <circle cx="25" cy="33" r="5.4" fill={PEAU} />
    <circle cx="75" cy="33" r="5.4" fill={PEAU} />
    <circle cx="50" cy="32" r="26" fill={PEAU} />
    <path d="M50 7 Q38 6 40 15 Q44 22 52 17 Q54 10 48 11" stroke="#6b4429" strokeWidth="4" fill="none" strokeLinecap="round" />
    <circle cx="40" cy="31" r="3.4" fill={ENCRE} />
    <circle cx="60" cy="31" r="3.4" fill={ENCRE} />
    <circle cx="32" cy="40" r="5" fill="#f2777a" opacity="0.5" />
    <circle cx="68" cy="40" r="5" fill="#f2777a" opacity="0.5" />
    <path d="M41 44 Q50 38 59 44 Q59 51 50 51 Q41 51 41 44 Z" fill="#fff" />
    <circle cx="50" cy="45.6" r="3.4" fill="#e2674a" />
    <path d="M72 70 h19 v18 h-19 Z" fill="#e2674a" />
    <path d="M75 73 h13 v12 h-13 Z" fill="#fff6e6" />
    <circle cx="81.5" cy="79" r="3.2" fill="#7c5aa6" />
  </>
)

const Canard = () => (
  <>
    <path d="M24 44 Q24 56 15 62 Q8 88 46 90 Q88 90 98 42 Q88 50 76 48 Q58 42 46 50 Q40 52 40 42 Z" fill="#c3ccd6" />
    <path d="M24 44 Q24 56 15 62 Q10 84 32 90 Q48 74 42 52 Q40 50 40 42 Z" fill="#9a5b36" />
    <path d="M46 60 Q62 46 88 56 Q80 76 58 75 Q45 73 46 60 Z" fill="#8b99a8" />
    <path d="M54 66 Q67 69 80 62 M53 59 Q65 61 77 56" stroke="#6c7a89" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M21 42 H42 V49 Q32 53 22 49 Z" fill="#fff" />
    <circle cx="32" cy="28" r="17" fill="#2f8f4e" />
    <path d="M22 18 Q30 11 40 16" stroke="#7cc98d" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M18 26 Q6 26 3 34 Q10 39 20 36 Z" fill="#f7a823" />
    <path d="M6 34 Q12 33 19 32" stroke="#c97a10" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <circle cx="27" cy="24" r="4.4" fill="#fff" />
    <circle cx="26" cy="24.6" r="2.3" fill={ENCRE} />
    <path d="M0 84 q8 -6 16.6 0 t16.6 0 t16.6 0 t16.6 0 t16.6 0 t17 0 V100 H0 Z" fill="#7cc7e8" />
    <path d="M8 93 q6 -4 12 0 M46 94 q6 -4 12 0 M78 92 q6 -4 12 0" stroke="#d9f1fb" strokeWidth="2.8" fill="none" strokeLinecap="round" />
  </>
)

const Pasteque = () => (
  <>
    <Ombre rx={46} />
    <ellipse cx="60" cy="48" rx="38" ry="34" fill="#3f9d4f" />
    <path d="M60 14 Q34 28 38 78 M60 14 Q54 40 60 82 M60 14 Q84 28 84 74 M60 14 Q100 30 96 56 M60 14 Q26 20 23 50" stroke="#1f6a35" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M60 15 Q60 6 68 4" stroke="#7a5a33" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M3 52 H79 Q78 95 41 95 Q4 95 3 52 Z" fill="#2f8f4e" />
    <path d="M8.6 52 H73.4 Q72 89 41 89 Q10 89 8.6 52 Z" fill="#eaf5d8" />
    <path d="M13 52 H69 Q67 84 41 84 Q15 84 13 52 Z" fill="#ef4f52" />
    <path d="M24 60 v4 M36 58 v4 M48 58 v4 M60 60 v4 M30 69 v4 M42 70 v4 M54 68 v4 M37 78 v3 M47 78 v3" stroke={ENCRE} strokeWidth="3.6" strokeLinecap="round" />
  </>
)

const Pluie = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#d3e2ec" />
    <path d="M22 52 Q4 52 6 37 Q8 25 21 26 Q26 8 46 10 Q62 8 68 23 Q88 18 94 34 Q98 52 78 52 Z" fill="#8398ab" />
    <path d="M24 46 Q12 46 12 37 Q14 29 24 31 Q28 15 46 16 Q58 16 63 27" stroke="#a9bac8" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M24 60 l-5 13 M42 60 l-5 13 M60 60 l-5 13 M78 60 l-5 13 M32 74 l-4 10 M51 74 l-4 10 M69 74 l-4 10 M86 72 l-4 10" stroke="#2f86bd" strokeWidth="4.6" strokeLinecap="round" />
    <ellipse cx="50" cy="94" rx="40" ry="5.6" fill="#7cb8dc" />
    <path d="M36 93 q5 -4 10 0 M58 95 q5 -4 10 0" stroke="#e6f4fb" strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </>
)

const Avion = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#bfe6f8" />
    <path d="M8 88 q-8 -1 -6 -9 q3 -8 12 -5 q6 -8 14 -2 q10 -2 10 8 q-1 8 -10 8 Z M74 22 q-6 0 -5 -7 q3 -6 9 -3 q5 -6 11 -1 q7 0 7 6 q-1 5 -7 5 Z" fill="#fff" />
    <g transform="rotate(-18 50 50)">
      <path d="M-14 47 H6 M-10 58 H4" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M46 44 L62 22 H70 L64 44 Z" fill="#8f9dab" />
      <path d="M10 46 L6 22 H20 L32 44 Z" fill="#e2453a" />
      <path d="M10 48 Q12 40 24 40 H76 Q96 42 99 54 Q92 64 74 64 H30 Q12 62 10 48 Z" fill="#fff" />
      <path d="M12 53 Q50 60 98 55 Q91 64 74 64 H30 Q15 62 12 53 Z" fill="#dfe6ec" />
      <path d="M84 45 Q94 47 97 52 H84 Z" fill="#4f9fd0" />
      {[34, 44, 54, 64, 74].map((x) => (
        <circle key={x} cx={x} cy="48.6" r="2.9" fill="#4f9fd0" />
      ))}
      <path d="M44 56 H64 L42 86 H32 Z" fill="#aab6c2" />
      <path d="M44 56 H64 L60 61.4 H42.6 Z" fill="#8f9dab" />
      <path d="M12 50 L2 60 H10 L24 52 Z" fill="#b9322a" />
    </g>
  </>
)

/** De tout près, comme le nez et la bouche. */
const Oeil = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#efbd94" />
    <path d="M10 26 Q48 2 92 22" stroke="#4a2f1c" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M6 58 Q48 16 95 58 Q50 94 6 58 Z" fill="#fff" />
    <clipPath id="porte-oeil">
      <path d="M6 58 Q48 16 95 58 Q50 94 6 58 Z" />
    </clipPath>
    <g clipPath="url(#porte-oeil)">
      <circle cx="51" cy="56" r="21" fill="#7a4a24" />
      <circle cx="51" cy="56" r="21" fill="none" stroke="#53300f" strokeWidth="4" />
      <circle cx="51" cy="56" r="10.6" fill={ENCRE} />
      <circle cx="58" cy="48" r="5.4" fill="#fff" />
      <circle cx="45" cy="64" r="2.6" fill="#fff" opacity="0.85" />
    </g>
    <path d="M6 58 Q48 16 95 58" stroke={ENCRE} strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M6 58 Q50 94 95 58" stroke="#c98a62" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M18 46 L9 38 M31 38 L25 28 M48 34 L47 23 M66 37 L71 27 M81 45 L90 37" stroke={ENCRE} strokeWidth="4" strokeLinecap="round" />
  </>
)

/** Un oisillon qui réclame, vu de face : le bec grand ouvert, en losange. */
const Oisillon = ({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M-10 4 L-12 34 H12 L10 4 Z" fill="#f2b632" />
    <path d="M-3 -12 q-2 -7 -7 -7 M1 -13 q0 -7 4 -10" stroke="#e8ab1c" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <circle r="13.4" fill="#ffd166" />
    <path d="M0 -9 L10.4 3 L0 15 L-10.4 3 Z" fill="#f58a2c" stroke="#f58a2c" strokeWidth="2" strokeLinejoin="round" />
    <path d="M0 -4.4 L6.4 3 L0 10.4 L-6.4 3 Z" fill="#9c2a2a" />
    <path d="M-3.4 6.4 Q0 3.6 3.4 6.4 L0 10.4 Z" fill="#f2777a" />
    <circle cx="-8.4" cy="-5" r="2.4" fill={ENCRE} />
    <circle cx="8.4" cy="-5" r="2.4" fill={ENCRE} />
  </g>
)
const Nichee = () => (
  <>
    <path d="M0 88 Q50 78 100 90" stroke="#8a5a33" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M84 84 Q86 66 99 66 Q98 82 84 84 Z" fill="#5cab4f" />
    <Oisillon x={23} y={37} s={0.98} tilt={-14} />
    <Oisillon x={77} y={37} s={0.98} tilt={14} />
    <Oisillon x={50} y={30} s={1.14} />
    <path d="M10 50 Q50 64 90 50 Q90 88 50 90 Q10 88 10 50 Z" fill="#c4935a" />
    <path d="M6 54 L30 60 M94 54 L70 60 M16 66 L44 70 M84 66 L56 72 M24 78 L48 82 M76 80 L54 84 M40 60 L34 74 M62 61 L68 76 M48 65 L54 80" stroke="#94652f" strokeWidth="3" strokeLinecap="round" />
    <path d="M8 50 Q50 66 92 50" stroke="#94652f" strokeWidth="4.6" fill="none" strokeLinecap="round" />
  </>
)

const Raisin = () => (
  <>
    <Ombre rx={28} />
    <path d="M50 24 Q48 12 56 4" stroke="#7a5230" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M52 20 Q40 18 38 8 Q28 14 20 8 Q18 18 8 20 Q16 28 14 38 Q26 34 34 40 Q36 30 52 26 Z" fill="#5cab4f" />
    <path d="M50 22 Q36 24 18 16 M36 23 Q28 28 20 33" stroke="#3a7d3a" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M56 14 q12 -8 14 2 q0 8 -7 5 q-3 -4 3 -6 q12 -2 14 8" stroke="#6cbb5c" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    {[
      [34, 40], [50, 36], [66, 40], [78, 48], [26, 52], [42, 52], [58, 52], [70, 60], [34, 65], [50, 66], [62, 72], [42, 78], [54, 83], [49, 90],
    ].map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r="9.4" fill={i % 3 ? '#7c4a9e' : '#8f5cb3'} stroke="#5f3580" strokeWidth="1.4" />
        <circle cx={x! - 3} cy={y! - 3.2} r="2.4" fill="#d9bdea" />
      </g>
    ))}
  </>
)

/** Un pot de miel, sa cuillère, et la patronne sur l'étiquette. */
const Miel = () => (
  <>
    <Ombre rx={42} />
    <path d="M14 40 Q14 34 20 34 H62 Q68 34 68 40 V86 Q68 96 58 96 H24 Q14 96 14 86 Z" fill="#f0a51e" />
    <path d="M14 40 Q14 34 20 34 H28 Q22 66 28 96 H24 Q14 96 14 86 Z" fill="#ffc94f" />
    <path d="M12 20 H70 V34 H12 Z" fill="#d9693f" />
    <path d="M12 20 H70 V25 H12 Z" fill="#ec8a5e" />
    <path d="M22 50 H60 V82 H22 Z" fill="#fff8ea" />
    <ellipse cx="42" cy="67" rx="11" ry="7.6" fill="#ffd166" />
    <path d="M38 60 V74 M44 60 V74" stroke={ENCRE} strokeWidth="3.4" />
    <circle cx="30.6" cy="66" r="4.4" fill={ENCRE} />
    <path d="M40 60 Q34 50 42 51 Q47 53 43 60 Z M46 60 Q46 50 53 53 Q56 57 47 61 Z" fill="#bfe2f3" stroke="#7fb4d0" strokeWidth="1.2" />
    <path d="M95 10 L84 46" stroke="#b9803e" strokeWidth="5" strokeLinecap="round" />
    <path d="M75 44 Q84 38 93 46 Q95 60 82 64 Q70 60 75 44 Z" fill="#d79a52" />
    <path d="M75 50 L92 53 M74 57 L89 60" stroke="#8a5a23" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M76 60 Q82 66 87 62 V80 a4 4 0 0 1 -8 0 Q80 70 76 60 Z" fill="#f0a51e" />
    <path d="M70 95 Q70 88 83 88 Q97 88 97 95 Z" fill="#f0a51e" />
  </>
)

/** Deux nattes et un sourire qui prend toute la place. */
const Content = () => (
  <>
    <path d="M22 100 Q24 82 50 82 Q76 82 78 100 Z" fill="#17a3a0" />
    <path d="M22 46 Q4 48 8 74 Q18 76 20 66 Q26 60 26 50 Z M78 46 Q96 48 92 74 Q82 76 80 66 Q74 60 74 50 Z" fill="#3a2a1c" />
    <circle cx="19" cy="51" r="4.6" fill="#ffd166" />
    <circle cx="81" cy="51" r="4.6" fill="#ffd166" />
    <circle cx="50" cy="52" r="31" fill="#d99b6c" />
    <path d="M18 52 Q14 16 50 16 Q86 16 82 52 Q76 34 50 30 Q24 34 18 52 Z" fill="#3a2a1c" />
    <path d="M50 17 V31" stroke="#5a4230" strokeWidth="1.8" />
    <path d="M30 50 q6 -8 12 0 M58 50 q6 -8 12 0" stroke={ENCRE} strokeWidth="3.6" fill="none" strokeLinecap="round" />
    <circle cx="28" cy="60" r="5.4" fill="#f2777a" opacity="0.6" />
    <circle cx="72" cy="60" r="5.4" fill="#f2777a" opacity="0.6" />
    <path d="M33 60 H67 Q65 79 50 79 Q35 79 33 60 Z" fill="#8e2b34" />
    <path d="M35.6 60 H64.4 V65 H35.6 Z" fill="#fff" />
    <path d="M41 74 Q50 67 59 74 Q55 79 50 79 Q45 79 41 74 Z" fill="#f2777a" />
    <path d="M13 26 q-5 -7 -9 -1 q-2 6 9 12 q10 -7 8 -12 q-4 -6 -8 1 Z M88 18 q-4 -6 -8 -1 q-1 5 8 10 q8 -6 7 -10 q-4 -5 -7 1 Z" fill="#e11d74" />
  </>
)

/** La main derrière l'oreille, et ce qui arrive par la droite. */
const Entendre = () => (
  <>
    <path d="M6 100 Q8 84 36 82 Q62 84 66 100 Z" fill="#2f6d94" />
    <path d="M28 74 H46 V86 Q37 92 28 86 Z" fill="#a96c43" />
    <path d="M80 72 L88 100" stroke="#2f6d94" strokeWidth="16" strokeLinecap="round" />
    <path d="M78 66 L73 34 M79 64 L81 33 M81 64 L88.4 38 M82 66 L93 48" stroke="#93592f" strokeWidth="8.6" strokeLinecap="round" />
    <path d="M78 66 L73 34 M79 64 L81 33 M81 64 L88.4 38 M82 66 L93 48" stroke="#c98a5e" strokeWidth="6" strokeLinecap="round" />
    <path d="M70 60 Q72 74 82 74 Q91 72 90 58 Q80 50 70 60 Z" fill="#c98a5e" />
    <circle cx="37" cy="48" r="31" fill="#bd7f55" />
    <path d="M6 48 Q3 13 37 14 Q71 13 68 46 Q62 30 38 30 Q14 30 6 48 Z" fill={ENCRE} />
    <ellipse cx="68" cy="53" rx="8.6" ry="11.4" fill="#bd7f55" stroke="#93592f" strokeWidth="2.2" />
    <path d="M66 47 q6 1 5 7 q-1 4 -4 5" stroke="#93592f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <circle cx="28" cy="49" r="6.4" fill="#fff" />
    <circle cx="48" cy="49" r="6.4" fill="#fff" />
    <circle cx="31" cy="49" r="3.4" fill={ENCRE} />
    <circle cx="51" cy="49" r="3.4" fill={ENCRE} />
    <path d="M21 38 q6 -5 12 -2 M42 36 q7 -3 12 2" stroke={ENCRE} strokeWidth="3" fill="none" strokeLinecap="round" />
    <ellipse cx="39" cy="66" rx="5" ry="6" fill="#7a2a2a" />
    <path d="M88 20 q5 -6 10 -7 M92 28 q4 -3 7 -3 M80 18 q2 -8 7 -13" stroke="#f97316" strokeWidth="3.8" fill="none" strokeLinecap="round" />
  </>
)

const Corbeau = () => (
  <>
    <path d="M4 90 Q50 82 98 92" stroke="#8a5a33" strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M46 76 V88 M58 76 V88 M40 89 h10 M52 90 h10" stroke="#5a6270" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M66 58 L98 80 L90 84 L95 90 L64 78 Z" fill="#1d2028" />
    <path d="M24 34 Q22 12 42 12 Q58 13 61 32 Q80 44 80 64 Q72 82 50 81 Q28 78 26 54 Z" fill="#2f333e" />
    <path d="M48 42 Q70 42 80 64 L88 76 Q64 80 52 66 Q46 54 48 42 Z" fill="#1d2028" />
    <path d="M56 54 q10 2 17 11 M54 62 q9 3 17 10" stroke="#59606f" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M26 22 Q12 16 2 24 Q14 27 26 30 Z" fill="#59606f" />
    <path d="M26 31 Q14 32 7 40 Q18 40 28 37 Z" fill="#434957" />
    <circle cx="37" cy="26" r="5" fill="#fff" />
    <circle cx="35.8" cy="26.6" r="2.6" fill={ENCRE} />
    <path d="M34 15 Q40 11 47 15" stroke="#59606f" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

const Gazelle = () => (
  <>
    <Ombre rx={38} />
    <g transform="translate(2 7) scale(0.93)">
      <path d="M43 60 V92 M70 60 Q76 74 72 92" stroke="#b67d3f" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M37 60 Q35 76 36 92 M79 58 Q86 74 82 92" stroke="#d8a05c" strokeWidth="5.4" fill="none" strokeLinecap="round" />
      <path d="M36 91 V94 M43 91 V94 M72 91 V94 M82 91 V94" stroke={ENCRE} strokeWidth="5.6" strokeLinecap="round" />
      <path d="M84 42 Q95 44 92 57 Q86 52 81 50 Z" fill="#6b4a2a" />
      <path d="M22 28 Q34 24 42 34 Q46 42 60 40 Q84 36 87 48 Q88 64 74 66 H44 Q30 66 30 52 Q30 42 22 36 Z" fill="#dda661" />
      <path d="M34 60 Q56 68 84 58 Q80 67 72 67 H44 Q37 66 34 60 Z" fill="#fff4de" />
      <path d="M37 56 Q58 62 84 54" stroke="#7a4f28" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M30 22 Q31 10 40 12 Q42 20 34 26 Z" fill="#c98c48" />
      <path d="M32 20 Q34 14 38 14.6 Q38 19 34 23 Z" fill="#f4c9a8" />
      <path d="M32 18 Q24 15 19 22 L8 32 Q6 38 13 39 Q24 39 32 33 Q37 26 32 18 Z" fill="#dda661" />
      <path d="M8 32 Q6 38 13 39 L18 37 Q16 31 12 29 Z" fill="#fff4de" />
      <path d="M20 23 L12 32" stroke="#7a4f28" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="9.4" cy="33.6" r="1.8" fill={ENCRE} />
      <circle cx="24" cy="25" r="2.7" fill={ENCRE} />
      <path d="M26 17 Q20 8 27 -1 M31 17 Q28 8 36 2" stroke="#4a3522" strokeWidth="3.6" fill="none" strokeLinecap="round" />
    </g>
  </>
)

/** Tout blanc, dans un ciel sans pluie. */
const Nuage = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#8fd0f0" />
    <path d="M22 76 Q3 76 5 59 Q8 45 23 47 Q24 24 47 24 Q65 24 70 40 Q92 36 96 56 Q97 76 77 76 Z" fill="#fff" />
    <path d="M22 76 Q3 76 5 59 Q12 69 27 66 Q46 74 62 66 Q82 71 95 55 Q97 76 77 76 Z" fill="#dff0f9" />
    <path d="M32 44 q3 -10 14 -10" stroke="#e9f5fb" strokeWidth="4.6" fill="none" strokeLinecap="round" />
    <path d="M60 16 q6 -6 11 0 q5 -6 11 0" stroke="#2f6d94" strokeWidth="2.8" fill="none" strokeLinecap="round" />
  </>
)

/** Des arbres serrés, et quelqu'un entre les troncs. */
const Foret = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#dcefe0" />
    <path d="M0 40 H100 V90 H0 Z" fill="#1f4a33" />
    <path d="M12 46 V92 M34 46 V92 M66 46 V92 M88 46 V92" stroke="#5a3d22" strokeWidth="8" />
    <circle cx="46" cy="68" r="3.6" fill="#ffd166" />
    <circle cx="56" cy="68" r="3.6" fill="#ffd166" />
    <circle cx="46.6" cy="68.4" r="1.5" fill={ENCRE} />
    <circle cx="56.6" cy="68.4" r="1.5" fill={ENCRE} />
    <path d="M23 2 L41 32 H34 L46 56 H0 L12 32 H5 Z" fill="#2f7d4a" />
    <path d="M78 0 L96 30 H90 L102 54 H54 L66 30 H60 Z" fill="#2f7d4a" />
    <path d="M50 10 L67 36 H60 L72 58 H28 L40 36 H33 Z" fill="#46a05e" />
    <path d="M50 10 L58 23 L50 21 L43 24 Z M23 2 L31 16 L23 14 L15 17 Z M78 0 L86 14 L78 12 L70 15 Z" fill="#8fd09a" />
    <path d="M0 88 Q26 80 50 87 T100 86 V100 H0 Z" fill="#7cbf6a" />
    <path d="M22 92 q3 -10 7 0 M74 94 q3 -10 7 0" stroke="#4fa85c" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

/** Deux bulles, deux écritures. */
const Parler = () => (
  <>
    <path d="M12 6 H60 Q70 6 70 16 V42 Q70 52 60 52 H34 L20 66 L22 52 H12 Q2 52 2 42 V16 Q2 6 12 6 Z" fill="#0ea5a4" />
    <text x="36" y="37" textAnchor="middle" fontSize="42" fontFamily="Amiri" fill="#fff">
      ع
    </text>
    <path d="M44 44 H88 Q98 44 98 54 V74 Q98 84 88 84 H80 L82 97 L68 84 H44 Q34 84 34 74 V54 Q34 44 44 44 Z" fill="#ffd166" stroke="#fff8ea" strokeWidth="3.4" strokeLinejoin="round" />
    <text x="66" y="76" textAnchor="middle" fontSize="32" fontFamily="var(--font-display)" fontWeight="600" fill="#3a2b1d">
      A
    </text>
  </>
)

/** Il était là. Il ne reste que son contour, et sa casquette. */
const Disparu = () => (
  <>
    <Ombre rx={30} />
    <path d="M50 10 a16 16 0 0 1 9 29 Q74 44 74 70 Q74 74 69 74 V92 H53 V78 H47 V92 H31 V74 Q26 74 26 70 Q26 44 41 39 A16 16 0 0 1 50 10 Z" fill="#fffdf6" opacity="0.75" />
    <path d="M50 10 a16 16 0 0 1 9 29 Q74 44 74 70 Q74 74 69 74 V92 H53 V78 H47 V92 H31 V74 Q26 74 26 70 Q26 44 41 39 A16 16 0 0 1 50 10 Z" fill="none" stroke="#a08a6c" strokeWidth="3.4" strokeDasharray="7 6" strokeLinecap="round" strokeLinejoin="round" />
    <text x="50" y="68" textAnchor="middle" fontSize="28" fontFamily="var(--font-display)" fontWeight="600" fill="#c4a878">
      ?
    </text>
    <path d="M66 95 Q64 78 80 78 Q95 79 94 95 Z" fill="#e2453a" />
    <path d="M56 95 Q58 89 68 90 V96 H58 Q55 96 56 95 Z" fill="#b9322a" />
    <circle cx="80" cy="78" r="2.4" fill="#b9322a" />
    <Eclat x={16} y={26} r={8} />
    <Eclat x={86} y={36} r={7} />
    <Eclat x={12} y={62} r={5} />
  </>
)

export const IMAGES_08 = {
  jardin: Jardin,
  cle: Cle,
  figues: Figues,
  fleur: Fleur,
  bananes: Bananes,
  pain: Pain,
  olives: Olives,
  carottes: Carottes,
  bleu: Bleu,
  petit: Petit,
  chat: Chat,
  canard: Canard,
  pasteque: Pasteque,
  pluie: Pluie,
  avion: Avion,
  oeil: Oeil,
  nichee: Nichee,
  raisin: Raisin,
  miel: Miel,
  content: Content,
  entendre: Entendre,
  corbeau: Corbeau,
  gazelle: Gazelle,
  nuage: Nuage,
  foret: Foret,
  parler: Parler,
  disparu: Disparu,
} satisfies Record<string, () => ReactNode>
