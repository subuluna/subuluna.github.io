/** Les images des mots de la porte 7. Même format que les autres : 100 × 100, posé sur y = 96. Un mot et le même avec « le » partagent leur dessin. */
import type { ReactNode } from 'react'
import { Buste, FIGURES } from '../livre/personnages'
import { IMAGES_04 } from './images-04'
import { IMAGES_06 } from './images-06'
import { Eclat, Ombre } from './pieces'

const ENCRE = '#2b2118'

const Fromage = () => (
  <>
    <Ombre rx={42} />
    <path d="M7 62 L66 32 Q90 36 95 58 Z" fill="#ffe9ac" />
    <path d="M7 62 L95 58 V88 Q95 94 89 94 H13 Q7 94 7 88 Z" fill="#fbc02d" />
    <path d="M7 62 L95 58 V64 L7 69 Z" fill="#ffd45e" />
    <ellipse cx="66" cy="45" rx="8" ry="3.6" fill="#f2cc66" />
    <ellipse cx="43" cy="54" rx="5" ry="2.2" fill="#f2cc66" />
    {[[27, 81, 8], [51, 77, 5], [73, 82, 9], [87, 72, 4], [47, 89, 3]].map(([x, y, r]) => (
      <g key={x}>
        <circle cx={x} cy={y} r={r} fill="#dd9412" />
        <path d={`M${x! - r! * 0.86} ${y! + r! * 0.5} A${r} ${r} 0 0 0 ${x! + r! * 0.86} ${y! + r! * 0.5} A${r! * 1.1} ${r! * 1.1} 0 0 1 ${x! - r! * 0.86} ${y! + r! * 0.5} Z`} fill="#f0ae2a" />
      </g>
    ))}
  </>
)

const VERRE = 'M26 20 H74 L67 91 Q66.5 96 61 96 H39 Q33.5 96 33 91 Z'
const VerreVide = () => (
  <>
    <Ombre rx={28} />
    <path d={VERRE} fill="#e4f3fa" />
    <path d="M32.4 85 H67.6 L67 91 Q66.5 96 61 96 H39 Q33.5 96 33 91 Z" fill="#bfdeec" />
    <path d="M35 29 L39.6 78" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    <path d="M65 30 L63 52" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    <path d={VERRE} fill="none" stroke="#9cc3d8" strokeWidth="4" strokeLinejoin="round" />
    <Eclat x={85} y={28} r={8} />
    <Eclat x={15} y={48} r={6} />
  </>
)

/** Une cruche de terre, et un verre bien épais qui a débordé. */
const Laban = () => (
  <>
    <Ombre rx={44} />
    <path d="M44 40 Q60 38 57 54 Q55 64 48 66" stroke="#a8502b" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M9 90 Q1 66 14 52 Q19 46 18 33 H42 Q41 46 46 52 Q59 66 51 90 Q50 96 44 96 H16 Q10 96 9 90 Z" fill="#cf7443" />
    <path d="M9 90 Q1 66 14 52 Q19 46 18 33 H25 Q26 48 20 56 Q12 68 18 92 Q19 96 22 96 H16 Q10 96 9 90 Z" fill="#e08e5e" />
    <path d="M7 70 q5 -6 10 0 t10 0 t10 0 t10 0 t7 0" stroke="#ffe3c2" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M15 27 H45 V35 H15 Z" fill="#b85f33" />
    <path d="M18 27 Q30 21 42 27 Z" fill="#fffef8" />
    <path d="M38 27 V41 a3.4 3.4 0 0 0 6.8 0 V27 Z" fill="#fffef8" />
    <path d="M57 46 H93 L88.6 91 Q88 96 83 96 H67 Q62 96 61.4 91 Z" fill="#e4f3fa" />
    <path d="M58 53 q4 -9 10 -4 q5 -7 11 -1 q7 -5 13 4 L88.3 91 Q88 94 83 94 H67 Q62 94 61.7 91 Z" fill="#fffef8" />
    <path d="M57 46 H93 L88.6 91 Q88 96 83 96 H67 Q62 96 61.4 91 Z" fill="none" stroke="#9cc3d8" strokeWidth="3.4" strokeLinejoin="round" />
    <path d="M85 44 q8 0 7 9 l-1 13 a3.6 3.6 0 0 1 -7 0 V52 Z" fill="#fffef8" stroke="#dbe6ea" strokeWidth="1.6" />
    <path d="M72 45 Q58 38 60 24 Q74 27 74 44 Z" fill="#4fa85c" />
    <path d="M74 45 Q74 26 88 23 Q91 38 76 46 Z" fill="#6cbb5c" />
    <path d="M64 30 Q70 35 73 43 M84 29 Q78 35 75 43" stroke="#2f7d43" strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </>
)

export const Rayons = ({ x, y, r, n = 12, long = 12, fill = '#f59e0b' }: { x: number; y: number; r: number; n?: number; long?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y})`} fill={fill}>
    {Array.from({ length: n }, (_, i) => (
      <path key={i} transform={`rotate(${(i * 360) / n})`} d={`M${-r * 0.17} ${-r - 4} L0 ${-r - 4 - (i % 2 ? long * 0.66 : long)} L${r * 0.17} ${-r - 4} Z`} strokeLinejoin="round" stroke={fill} strokeWidth="2" />
    ))}
  </g>
)

const Soleil = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#c9e9fa" />
    <circle cx="50" cy="50" r="46" fill="#fff" opacity="0.4" />
    <Rayons x={50} y={50} r={25} />
    <circle cx="50" cy="50" r="26" fill="#ffd166" />
    <path d="M30 44 Q34 30 47 27" stroke="#fff3cf" strokeWidth="4.6" fill="none" strokeLinecap="round" />
    <circle cx="41" cy="47" r="3.2" fill={ENCRE} />
    <circle cx="59" cy="47" r="3.2" fill={ENCRE} />
    <circle cx="34" cy="55" r="4" fill="#f2777a" opacity="0.55" />
    <circle cx="66" cy="55" r="4" fill="#f2777a" opacity="0.55" />
    <path d="M41 56 Q50 66 59 56" stroke={ENCRE} strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

const Arbre = () => (
  <>
    <path d="M0 90 Q50 80 100 90 V100 H0 Z" fill="#a6d98a" />
    <Ombre rx={30} />
    <path d="M42 94 Q47 76 45 56 H55 Q53 76 60 94 Z" fill="#8a5a33" />
    <path d="M48 66 Q38 60 33 50 M52 62 Q62 57 66 48" stroke="#8a5a33" strokeWidth="5" fill="none" strokeLinecap="round" />
    <circle cx="27" cy="46" r="19" fill="#3f9d5a" />
    <circle cx="73" cy="46" r="19" fill="#3f9d5a" />
    <circle cx="50" cy="54" r="16" fill="#3f9d5a" />
    <circle cx="36" cy="27" r="19" fill="#4fb36a" />
    <circle cx="63" cy="26" r="20" fill="#4fb36a" />
    <circle cx="50" cy="40" r="19" fill="#4fb36a" />
    <path d="M30 20 q6 -8 14 -6 M58 16 q7 -4 13 1 M40 40 q5 -5 11 -4 M20 46 q2 -7 8 -9 M70 42 q6 -3 11 2" stroke="#a5dca0" strokeWidth="3.4" fill="none" strokeLinecap="round" />
  </>
)

/** Une théière d'argent, et un petit verre de thé à la menthe. */
const The = () => (
  <>
    <Ombre rx={44} />
    <path d="M14 55 Q4 54 6 67 Q9 78 18 77" stroke="#8b97a5" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M50 74 Q62 70 60 52 Q59 45 66 44" stroke="#aab5c1" strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M12 74 Q12 50 32 48 Q52 50 52 74 Q52 92 40 93 H24 Q12 92 12 74 Z" fill="#c3ccd6" />
    <path d="M17 74 Q17 56 28 51 Q22 66 25 90 Q17 88 17 74 Z" fill="#e9eef3" />
    <path d="M13 72 H51" stroke="#8b97a5" strokeWidth="2.4" strokeDasharray="4 3" />
    <path d="M20 49 Q22 33 32 33 Q42 33 44 49 Z" fill="#aab5c1" />
    <circle cx="32" cy="29" r="4.4" fill="#e2453a" />
    <path d="M22 93 H42 V96 H22 Z" fill="#8b97a5" />
    <path d="M65 56 H93 L89 92 Q88.6 96 84 96 H74 Q69.4 96 69 92 Z" fill="#eaf5fa" />
    <path d="M66.2 66 H91.8 L89 92 Q88.6 95 84 95 H74 Q69.4 95 69 92 Z" fill="#d98a1f" />
    <path d="M66.2 66 H91.8 L91.2 71 H66.8 Z" fill="#edae4c" />
    <path d="M65 56 H93 L89 92 Q88.6 96 84 96 H74 Q69.4 96 69 92 Z" fill="none" stroke="#9cc3d8" strokeWidth="3" strokeLinejoin="round" />
    <path d="M66.8 80 H91" stroke="#ffd166" strokeWidth="3" strokeDasharray="3 3" />
    <path d="M80 66 Q72 60 76 50 Q86 52 82 66 Z" fill="#4fa85c" />
    <path d="M73 44 q-6 -7 0 -14 q6 -7 0 -14 M86 44 q-6 -7 0 -14 q6 -7 0 -14" stroke="#c9a98a" strokeWidth="3.6" fill="none" strokeLinecap="round" />
  </>
)

const Abricots = () => (
  <>
    <Ombre rx={42} />
    <path d="M47 36 Q46 22 58 16" stroke="#7a5230" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M50 26 Q62 8 84 14 Q78 32 52 30 Z" fill="#5cab4f" />
    <path d="M54 27 Q66 20 78 17" stroke="#3a7d3a" strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="40" cy="54" r="24" fill="#f79a3e" />
    <path d="M40 31 Q28 44 32 74 Q18 66 17 52 Q20 34 40 31 Z" fill="#fbb566" />
    <path d="M42 31 Q33 48 39 77" stroke="#d9702a" strokeWidth="3" fill="none" strokeLinecap="round" />
    <circle cx="55" cy="60" r="6" fill="#ee6a4c" opacity="0.4" />
    {/* L'autre est ouvert : on voit son noyau. */}
    <circle cx="70" cy="73" r="22" fill="#ee8630" />
    <circle cx="70" cy="73" r="18.4" fill="#ffc87d" />
    <ellipse cx="70" cy="74" rx="8.4" ry="10.6" fill="#8a4b22" />
    <path d="M67 67 q-2 6 0 13 M72.4 66.6 q3 6 1 14" stroke="#b97844" strokeWidth="2" fill="none" strokeLinecap="round" />
  </>
)

/** Le verre lui cache la bouche ; on ne voit plus que ses yeux qui rient. */
const Boire = () => (
  <Buste
    look={FIGURES.yunus}
    face="rire"
    devant={
      <>
        <path d="M35 36 H65 L61 70 Q60.6 73 57 73 H43 Q39.4 73 39 70 Z" fill="#e4f3fa" opacity="0.92" />
        <path d="M36.4 47 q7 -4 13.6 0 t13.6 0 L61 70 Q60.6 72 57 72 H43 Q39.4 72 39 70 Z" fill="#5db4e2" />
        <path d="M35 36 H65 L61 70 Q60.6 73 57 73 H43 Q39.4 73 39 70 Z" fill="none" stroke="#9cc3d8" strokeWidth="3" strokeLinejoin="round" />
        <path d="M26 100 Q20 76 36 64 M74 100 Q80 76 64 64" stroke="#2f6d94" strokeWidth="11" fill="none" strokeLinecap="round" />
        <path d="M36 57 a6.4 6.4 0 1 1 -0.1 0 Z M64 57 a6.4 6.4 0 1 1 -0.1 0 Z" fill="#bd7f55" />
        <path d="M15 40 q4 4 8 1 M14 50 q4 3 8 0 M85 40 q-4 4 -8 1 M86 50 q-4 3 -8 0" stroke="#f97316" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      </>
    }
  />
)

const Moustache = () => (
  <>
    <path d="M20 100 Q22 84 50 84 Q78 84 80 100 Z" fill="#6aa37c" />
    <circle cx="15" cy="48" r="7" fill="#d08f63" />
    <circle cx="85" cy="48" r="7" fill="#d08f63" />
    <path d="M16 44 Q16 8 50 8 Q84 8 84 44 Q84 90 50 90 Q16 90 16 44 Z" fill="#dfa477" />
    <path d="M14 42 Q8 4 50 4 Q92 4 86 42 Q78 22 50 22 Q22 22 14 42 Z" fill="#3a2a1c" />
    <path d="M27 34 q7 -5 14 -1 M59 33 q7 -4 14 1" stroke="#3a2a1c" strokeWidth="4" fill="none" strokeLinecap="round" />
    <circle cx="35" cy="43" r="3.4" fill={ENCRE} />
    <circle cx="65" cy="43" r="3.4" fill={ENCRE} />
    <path d="M46 42 Q44 54 41 56 Q42 61 50 60.6 Q58 61 59 56 Q56 54 54 42 Z" fill="#cb8a5d" />
    <path d="M50 62 Q43 56 33 61 Q20 67 11 56 Q9 76 30 77 Q43 77 50 69 Q57 77 70 77 Q91 76 89 56 Q80 67 67 61 Q57 56 50 62 Z" fill="#3a2a1c" />
    <path d="M20 70 q10 2 20 -4 M80 70 q-10 2 -20 -4" stroke="#7a5a40" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M43 81 q7 4 14 0" stroke="#8f4a34" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

const Elephant = () => (
  <>
    <Ombre rx={42} />
    <path d="M88 46 Q98 54 95 68" stroke="#8496a8" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M95 65 q-5 6 -1 11 q5 -4 4 -10 Z" fill="#5b6b7a" />
    <path d="M49 62 h13 v33 h-13 z M77 60 h12 v35 h-12 z" fill="#8496a8" />
    <path d="M34 60 Q30 28 62 27 Q92 28 91 60 Q90 74 80 76 H46 Q36 74 34 60 Z" fill="#a3b4c4" />
    <path d="M38 62 h13 v34 h-13 z M67 62 h13 v34 h-13 z" fill="#a3b4c4" />
    <path d="M39 94 h11 M68 94 h11" stroke="#eef3f7" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 5" />
    <path d="M13 44 Q12 22 32 21 Q50 22 50 42 Q48 60 32 60 Q18 60 13 44 Z" fill="#a3b4c4" />
    <path d="M17 48 Q7 58 9 72 Q10 84 19 83 Q26 82 24 74" stroke="#a3b4c4" strokeWidth="9.5" fill="none" strokeLinecap="round" />
    <path d="M8 62 q4 1 7 0 M8.4 70 q4 1 7 -1" stroke="#8496a8" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M22 56 Q22 66 13 66 Q17 62 16 56 Z" fill="#fffaf0" />
    <path d="M40 24 Q62 18 64 40 Q63 58 48 59 Q37 52 37 38 Q37 28 40 24 Z" fill="#8496a8" />
    <path d="M44 30 Q57 27 58 41 Q57 51 48 52 Q42 46 42 38 Z" fill="#eab8c4" />
    <circle cx="25" cy="38" r="3.4" fill={ENCRE} />
    <circle cx="24" cy="36.8" r="1.1" fill="#fff" />
    <path d="M21 30 q4 -3 8 -1" stroke="#5b6b7a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </>
)

/** Avec un petit bout du fromage. */
const Souris = () => (
  <>
    <Ombre rx={38} cx={54} />
    <path d="M78 90 Q100 90 95 70 Q91 56 97 44" stroke="#e79aa6" strokeWidth="4.4" fill="none" strokeLinecap="round" />
    <path d="M38 96 Q28 62 54 55 Q84 50 86 80 Q86 96 74 96 Z" fill="#a9b1bc" />
    <path d="M48 95 Q42 74 56 70 Q68 74 64 95 Z" fill="#e4e8ed" />
    <circle cx="34" cy="28" r="14" fill="#a9b1bc" />
    <circle cx="65" cy="29" r="14" fill="#a9b1bc" />
    <circle cx="34" cy="28" r="8.6" fill="#f0b3bd" />
    <circle cx="65" cy="29" r="8.6" fill="#f0b3bd" />
    <path d="M27 48 Q29 33 49 33 Q69 34 71 49 Q69 66 49 70 Q29 66 27 48 Z" fill="#bac1ca" />
    <circle cx="41" cy="47" r="3.6" fill={ENCRE} />
    <circle cx="58" cy="47" r="3.6" fill={ENCRE} />
    <circle cx="39.8" cy="45.8" r="1.2" fill="#fff" />
    <circle cx="56.8" cy="45.8" r="1.2" fill="#fff" />
    <ellipse cx="49.5" cy="57" rx="4.2" ry="3.2" fill="#e2687c" />
    <path d="M36 56 L20 53 M36 60 L21 63 M63 56 L79 53 M63 60 L78 63" stroke="#7d8793" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M45 62 q4.5 4 9 0" stroke={ENCRE} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M42 78 L62 74 L63 86 L44 88 Z" fill="#fbc02d" />
    <circle cx="56" cy="80.6" r="2.4" fill="#dd9412" />
    <path d="M43 83 a4 4 0 1 1 -0.1 0 Z M64 80 a4 4 0 1 1 -0.1 0 Z" fill="#f0b3bd" />
  </>
)

/** Une aile, et la même en face. */
export const Ailes = ({ haut = '#f97316', bas = '#e11d74', point = '#ffd166' }: { haut?: string; bas?: string; point?: string }) =>
  [1, -1].map((side) => (
    <g key={side} transform={`scale(${side} 1)`}>
      <path d="M3 6 Q20 6 27 20 Q30 36 18 38 Q6 34 3 14 Z" fill={bas} />
      <path d="M3 4 Q12 -34 36 -32 Q47 -20 38 -2 Q28 12 3 9 Z" fill={haut} />
      <path d="M10 -2 Q18 -22 32 -23 Q38 -15 31 -4 Q23 4 10 3 Z" fill={point} />
      <circle cx="17" cy="24" r="5" fill={point} />
      <circle cx="28" cy="-14" r="4" fill={haut} />
    </g>
  ))

const Papillon = () => (
  <>
    <path d="M22 94 q14 -10 26 -4 M72 92 q-6 -8 -14 -5" stroke="#c9a98a" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="1 7" />
    <g transform="translate(50 50) rotate(8) scale(1.04)">
      <Ailes />
      <path d="M-1 -14 Q-6 -30 -15 -32 M1 -14 Q6 -30 15 -32" stroke={ENCRE} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <circle cx="-15" cy="-32" r="2.6" fill={ENCRE} />
      <circle cx="15" cy="-32" r="2.6" fill={ENCRE} />
      <path d="M0 -16 Q5 -14 4 0 Q4 24 0 30 Q-4 24 -4 0 Q-5 -14 0 -16 Z" fill={ENCRE} />
    </g>
  </>
)

const Pomme = () => (
  <>
    <Ombre rx={32} />
    <path d="M50 30 Q38 20 24 28 Q8 38 13 62 Q19 90 38 95 Q45 96 50 92 Q55 96 62 95 Q81 90 87 62 Q92 38 76 28 Q62 20 50 30 Z" fill="#e2453a" />
    <path d="M50 30 Q38 20 24 28 Q8 38 13 62 Q19 90 38 95 Q22 74 26 52 Q30 36 50 30 Z" fill="#ef6a5a" />
    <path d="M24 44 Q28 35 36 34" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.85" />
    <path d="M37 32 Q50 40 63 32" stroke="#a82a24" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M50 34 Q48 20 55 10" stroke="#7a4a24" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M54 20 Q64 2 86 8 Q80 26 56 24 Z" fill="#5cab4f" />
    <path d="M59 20 Q70 13 80 11" stroke="#3a7d3a" strokeWidth="2" fill="none" strokeLinecap="round" />
  </>
)

/** Il louche dessus. */
const Nez = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#f0bd95" />
    <path d="M-4 0 H104 V8 Q86 2 72 12 Q60 2 50 12 Q38 2 28 12 Q14 2 -4 10 Z" fill="#4a2f1c" />
    <circle cx="25" cy="32" r="12" fill="#fff" />
    <circle cx="75" cy="32" r="12" fill="#fff" />
    <circle cx="31" cy="36" r="5.4" fill={ENCRE} />
    <circle cx="69" cy="36" r="5.4" fill={ENCRE} />
    <circle cx="14" cy="66" r="9" fill="#f2777a" opacity="0.4" />
    <circle cx="86" cy="66" r="9" fill="#f2777a" opacity="0.4" />
    <path d="M43 28 Q43 48 32 56 Q24 66 33 72 Q41 74 50 78 Q59 74 67 72 Q76 66 68 56 Q57 48 57 28 Z" fill="#e39f72" />
    <path d="M46 32 Q46 50 41 60" stroke="#f9d5b8" strokeWidth="5" fill="none" strokeLinecap="round" />
    <ellipse cx="42" cy="70" rx="4.6" ry="3" fill="#8f4a34" />
    <ellipse cx="58" cy="70" rx="4.6" ry="3" fill="#8f4a34" />
    <path d="M34 88 Q50 98 66 88" stroke="#8f4a34" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

const Bouche = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#f0bd95" />
    <path d="M36 6 Q42 18 50 16 Q58 18 64 6" stroke="#d58f63" strokeWidth="5" fill="none" strokeLinecap="round" />
    <circle cx="8" cy="36" r="12" fill="#f2777a" opacity="0.35" />
    <circle cx="92" cy="36" r="12" fill="#f2777a" opacity="0.35" />
    <path d="M12 46 Q30 32 42 38 Q50 43 58 38 Q70 32 88 46 Q74 84 50 84 Q26 84 12 46 Z" fill="#d6455a" />
    <path d="M19 49 Q50 52 81 49 Q70 70 50 70 Q30 70 19 49 Z" fill="#7a2233" />
    <path d="M22 50 Q50 53 78 50 Q74 60 50 61 Q26 60 22 50 Z" fill="#fff" />
    <path d="M36 52 v7.6 M50 52.6 v8.2 M64 52 v7.6" stroke="#d9e2e8" strokeWidth="1.8" />
    <path d="M34 75 Q50 81 66 75" stroke="#f08a98" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M10 42 q-3 4 -1 9 M90 42 q3 4 1 9" stroke="#b86d48" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

export const IMAGES_07 = {
  fromage: Fromage,
  verrevide: VerreVide,
  laban: Laban,
  soleil: Soleil,
  arbre: Arbre,
  the: The,
  abricots: Abricots,
  boire: Boire,
  moustache: Moustache,
  elephant: Elephant,
  souris: Souris,
  papillon: Papillon,
  pomme: Pomme,
  nez: Nez,
  bouche: Bouche,
  lesoleil: Soleil,
  leciel: IMAGES_06.ciel,
  letoile: IMAGES_06.etoile,
  laneige: IMAGES_06.neige,
  lours: IMAGES_04.ours,
  lapomme: Pomme,
} satisfies Record<string, () => ReactNode>
