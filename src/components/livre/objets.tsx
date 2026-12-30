/** Objets et animaux des histoires, dans le style du site. Chaque dessin tient dans 100 × 100 et se pose sur y = 96. */
import type { ReactNode } from 'react'

const Ombre = ({ rx = 34, cx = 50 }: { rx?: number; cx?: number }) => <ellipse cx={cx} cy="96" rx={rx} ry="4" fill="#000" opacity="0.13" />

export const Qamis = () => (
  <>
    <path d="M40 5 L27 10 Q20 14 18 24 L9 60 L20 64 L31 36 L25 95 H75 L69 36 L80 64 L91 60 L82 24 Q80 14 73 10 L60 5 Q50 13 40 5 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M10.5 54 L22 58.5 M89.5 54 L78 58.5" stroke="#0ea5a4" strokeWidth="2.6" />
    <path d="M31 36 L32 24 M69 36 L68 24" stroke="#d8c49c" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M40 5 Q50 13 60 5 Q58 18 50 18 Q42 18 40 5 Z" fill="#efe2c6" />
    <path d="M50 18 V50" stroke="#d8c49c" strokeWidth="2.2" />
    {[25, 33, 41].map((y) => (
      <circle key={y} cx="54" cy={y} r="1.8" fill="#0ea5a4" />
    ))}
    <path d="M37 60 L35 91 M63 60 L65 91 M50 58 V92" stroke="#efe2c6" strokeWidth="3" strokeLinecap="round" />
  </>
)

export const Cle = () => (
  <g transform="rotate(-32 50 50)">
    <circle cx="23" cy="50" r="15" fill="none" stroke="#d98a12" strokeWidth="10" />
    <path d="M38 45 H94 V55 H38 Z M71 55 h7 v14 h-7 z M83 55 h7 v11 h-7 z" fill="#d98a12" />
    <path d="M42 48.5 H90 M14 41 A13 13 0 0 1 24 36.5" stroke="#ffd98a" strokeWidth="2.6" strokeLinecap="round" fill="none" />
  </g>
)

export const Livre = () => (
  <>
    <Ombre rx={30} />
    <path d="M24 12 Q24 6 30 6 H76 V88 H30 Q24 88 24 94 Z" fill="#0b7a79" />
    <path d="M27 91 Q27 84 32 84 H78 V94 H32 Q27 96 27 91 Z" fill="#fff8ea" />
    <path d="M32 87.5 H76 M31 91 H76" stroke="#d8c49c" strokeWidth="1.2" />
    <path d="M32 6 H78 V84 H32 Z" fill="#0ea5a4" />
    <path d="M38 13 H72 V77 H38 Z" fill="none" stroke="#ffd98a" strokeWidth="2.2" />
    <path d="M55 30 L59 41 L70 45 L59 49 L55 60 L51 49 L40 45 L51 41 Z" fill="#ffd98a" />
  </>
)

export const Porte = () => (
  <>
    <Ombre rx={36} />
    <path d="M18 96 V38 a32 32 0 0 1 64 0 V96 Z" fill="#7a4220" />
    <path d="M25 96 V39 a25 25 0 0 1 50 0 V96 Z" fill="#b8652d" />
    <path d="M37 18 V96 M50 14 V96 M63 18 V96" stroke="#9a5122" strokeWidth="2" />
    <path d="M25 46 H75 M25 78 H75" stroke="#7a4220" strokeWidth="4" />
    <circle cx="67" cy="62" r="4" fill="#ffd166" />
    <path d="M67 66 v5" stroke="#ffd166" strokeWidth="2.6" strokeLinecap="round" />
  </>
)

export const Bureau = () => (
  <>
    <Ombre rx={42} />
    <path d="M12 49 h9 V96 h-9 z" fill="#8a4b22" />
    <path d="M50 49 H90 V96 H50 Z" fill="#a85a26" />
    <path d="M54 54 H86 V70 H54 Z M54 74 H86 V91 H54 Z" fill="#c97a3d" />
    <circle cx="70" cy="62" r="2.6" fill="#ffd166" />
    <circle cx="70" cy="82" r="2.6" fill="#ffd166" />
    <path d="M4 41 H96 V50 H4 Z" fill="#b8652d" />
    <path d="M18 41 V37 H34 V41 Z" fill="#0b7a79" />
    <path d="M26 37 L20 22 L34 12" stroke="#0b7a79" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M28 4 L44 14 L37 25 L23 15 Z" fill="#0ea5a4" />
    <path d="M27 18 L38 25 L48 41 H22 Z" fill="#ffe7a3" opacity="0.45" />
    <path d="M58 33 H88 V37 H58 Z M61 28 H85 V33 H61 Z" fill="#e2674a" />
    <path d="M61 28 H85 V30 H61 Z M58 33 H88 V35 H58 Z" fill="#fff" opacity="0.35" />
  </>
)

export const Lit = () => (
  <>
    <Ombre rx={46} />
    <path d="M4 30 q0 -5 5 -5 q5 0 5 5 V96 H4 Z M88 50 q0 -4 4.5 -4 q4.5 0 4.5 4 V96 H88 Z" fill="#8a4b22" />
    <path d="M12 72 H90 V84 H12 Z" fill="#a85a26" />
    <path d="M13 58 H89 V74 H13 Z" fill="#fff" />
    <path d="M36 50 Q60 45 89 52 V76 H38 Q33 62 36 50 Z" fill="#0ea5a4" />
    <path d="M36 50 Q33 62 38 76 H47 Q42 62 45 49 Z" fill="#cdeff0" />
    <rect x="14" y="46" width="24" height="15" rx="7" fill="#fff" stroke="#d8c49c" strokeWidth="2" />
  </>
)

export const Chaise = () => (
  <>
    <Ombre rx={34} />
    <path d="M28 62 h7 V88 h-7 z M65 62 h7 V88 h-7 z" fill="#6e3a1a" />
    <path d="M26 8 q0 -4 4.5 -4 q4.5 0 4.5 4 V56 H26 Z M65 8 q0 -4 4.5 -4 q4.5 0 4.5 4 V56 H65 Z" fill="#8a4b22" />
    <path d="M35 11 H65 V20 H35 Z M35 27 H65 V36 H35 Z" fill="#c97a3d" />
    <path d="M27 50 H73 L82 62 H18 Z" fill="#e11d74" />
    <path d="M16 61 H84 V69 H16 Z" fill="#b8652d" />
    <path d="M18 69 h8 V96 h-8 z M74 69 h8 V96 h-8 z" fill="#8a4b22" />
  </>
)

export const Stylo = () => (
  <g transform="rotate(40 50 50)">
    <path d="M41 10 q0 -6 9 -6 q9 0 9 6 V72 H41 Z" fill="#3b82b8" />
    <path d="M41 26 H59 V32 H41 Z" fill="#ffd166" />
    <path d="M56 8 h5 q2 0 2 3 v26 h-4 V14 h-3 Z" fill="#ffd166" />
    <path d="M45 36 V68" stroke="#8cc3e8" strokeWidth="3" strokeLinecap="round" />
    <path d="M41 72 H59 L50 97 Z" fill="#f6e2c2" />
    <path d="M46.5 87 H53.5 L50 97 Z" fill="#2b2118" />
  </g>
)

export const Mouchoir = () => (
  <>
    <path d="M12 20 Q32 10 52 17 T90 16 Q95 40 88 56 T90 86 Q66 95 48 88 T12 88 Q6 66 12 52 T12 20 Z" fill="#fff" stroke="#f2a3c2" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M20 28 Q36 20 52 25 T82 24 Q86 42 80 56 T82 79 Q64 86 48 80 T20 80 Q15 64 20 52 T20 28 Z" fill="none" stroke="#e11d74" strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />
    <path d="M90 86 Q76 82 70 70 Q80 74 89 66 Z" fill="#f9d3e1" />
    <path d="M36 44 q14 8 26 2 M34 60 q16 8 30 0" stroke="#efe2e8" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

export const Etoile = () => (
  <>
    <circle cx="50" cy="50" r="46" fill="#ffe7a3" opacity="0.45" />
    <path d="M50 10 L60.6 35.4 L88 37.6 L67.1 55.5 L73.5 82.4 L50 68 L26.5 82.4 L32.9 55.5 L12 37.6 L39.4 35.4 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="3" strokeLinejoin="round" />
    <path d="M44 33 L50 20 L55 32" stroke="#fff3c4" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

export const Maison = () => (
  <>
    <Ombre rx={44} />
    <path d="M12 34 H88 V96 H12 Z" fill="#f7e3c4" />
    <path d="M6 24 H94 V36 H6 Z M10 16 h10 v8 h-10 z M30 16 h10 v8 h-10 z M60 16 h10 v8 h-10 z M80 16 h10 v8 h-10 z" fill="#d98a52" />
    <path d="M40 96 V70 a10 10 0 0 1 20 0 V96 Z" fill="#b8652d" />
    <circle cx="55" cy="80" r="1.8" fill="#ffd166" />
    {[24, 76].map((x) => (
      <g key={x}>
        <path d={`M${x - 7} 64 V52 a7 7 0 0 1 14 0 V64 Z`} fill="#bfe6f7" stroke="#0ea5a4" strokeWidth="2.6" />
        <path d={`M${x} 45 V64`} stroke="#0ea5a4" strokeWidth="2" />
      </g>
    ))}
    <path d="M12 90 H88" stroke="#ecd0a4" strokeWidth="3" />
  </>
)

export const Mosquee = () => (
  <>
    <Ombre rx={46} />
    <path d="M78 26 H92 V96 H78 Z" fill="#fff3df" />
    <path d="M75 38 H95 V44 H75 Z" fill="#e8cfa0" />
    <path d="M77 26 Q85 6 93 26 Z" fill="#16a34a" />
    <path d="M85 14 V7" stroke="#d98a12" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M8 56 H72 V96 H8 Z" fill="#fff3df" />
    <path d="M16 56 Q14 26 40 18 Q66 26 64 56 Z" fill="#16a34a" />
    <path d="M24 52 Q23 32 38 24" stroke="#7ed3a0" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M40 18 V11" stroke="#d98a12" strokeWidth="2.4" />
    <path d="M43 1.5 a5 5 0 1 0 2.8 6.5 a4 4 0 1 1 -2.8 -6.5 Z" fill="#d98a12" />
    <path d="M5 53 H75 V60 H5 Z" fill="#e8cfa0" />
    <path d="M32 96 V78 a8 8 0 0 1 16 0 V96 Z" fill="#b8652d" />
    {[18, 62].map((x) => (
      <path key={x} d={`M${x - 5} 84 V74 a5 5 0 0 1 10 0 V84 Z`} fill="#bfe6f7" />
    ))}
    <path d="M82 58 v-6 a3 3 0 0 1 6 0 v6 z M82 76 v-6 a3 3 0 0 1 6 0 v6 z" fill="#bfe6f7" />
  </>
)

/* ---------- Animaux ---------- */

export const Chien = () => (
  <>
    <Ombre />
    <path d="M70 82 Q90 78 90 58" stroke="#b9773f" strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M28 95 Q24 60 50 55 Q76 60 72 95 Z" fill="#c98a4b" />
    <path d="M39 95 Q37 68 50 66 Q63 68 61 95 Z" fill="#f3dcb8" />
    <ellipse cx="38" cy="93" rx="9" ry="5" fill="#c98a4b" />
    <ellipse cx="62" cy="93" rx="9" ry="5" fill="#c98a4b" />
    <path d="M36 58 Q50 66 64 58 L63 64 Q50 71 37 64 Z" fill="#e11d74" />
    <circle cx="50" cy="69" r="3.6" fill="#ffd166" />
    <circle cx="50" cy="36" r="24" fill="#c98a4b" />
    <path d="M31 21 Q10 22 14 48 Q18 58 27 52 Q34 44 34 30 Z M69 21 Q90 22 86 48 Q82 58 73 52 Q66 44 66 30 Z" fill="#8a5a2e" />
    <ellipse cx="50" cy="46" rx="14" ry="11" fill="#f3dcb8" />
    <ellipse cx="50" cy="40" rx="5" ry="3.8" fill="#2b2118" />
    <path d="M47 51 h6 v5 a3 3 0 0 1 -6 0 z" fill="#f2777a" />
    <path d="M50 43 V48 M42 48 Q46 53 50 48 Q54 53 58 48" stroke="#2b2118" strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="41" cy="32" r="3" fill="#2b2118" />
    <circle cx="59" cy="32" r="3" fill="#2b2118" />
    <circle cx="42" cy="31" r="1" fill="#fff" />
    <circle cx="60" cy="31" r="1" fill="#fff" />
  </>
)

export const Chat = () => (
  <>
    <Ombre rx={30} />
    <path d="M66 90 Q94 92 88 66 Q86 56 80 60" stroke="#e08a35" strokeWidth="7.5" fill="none" strokeLinecap="round" />
    <path d="M30 95 Q27 62 50 57 Q73 62 70 95 Z" fill="#f0a04b" />
    <path d="M42 95 Q40 72 50 70 Q60 72 58 95 Z" fill="#fff1dc" />
    <ellipse cx="41" cy="93" rx="8" ry="4.5" fill="#f0a04b" />
    <ellipse cx="59" cy="93" rx="8" ry="4.5" fill="#f0a04b" />
    <path d="M28 10 L38 22 Q50 17 62 22 L72 10 L74 38 Q72 60 50 60 Q28 60 26 38 Z" fill="#f0a04b" strokeLinejoin="round" />
    <path d="M31 18 L36 25 L31 30 Z M69 18 L64 25 L69 30 Z" fill="#f7b9b0" />
    <path d="M50 21 V30 M42 23 V29 M58 23 V29 M27 44 L34 45 M73 44 L66 45" stroke="#c9752a" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="50" cy="49" rx="11" ry="8" fill="#fff1dc" />
    <ellipse cx="40" cy="38" rx="4.6" ry="5.4" fill="#cfe89a" />
    <ellipse cx="60" cy="38" rx="4.6" ry="5.4" fill="#cfe89a" />
    <ellipse cx="40" cy="38" rx="1.6" ry="4.4" fill="#2b2118" />
    <ellipse cx="60" cy="38" rx="1.6" ry="4.4" fill="#2b2118" />
    <path d="M47 45 H53 L50 48.5 Z" fill="#e8737a" />
    <path d="M50 48.5 V51 M44 51 Q47 55 50 51 Q53 55 56 51 M36 48 L20 45 M36 51 L21 53 M64 48 L80 45 M64 51 L79 53" stroke="#7a4a1e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </>
)

/** Tête de cheval ou d'âne tournée vers la gauche, pour la cour et pour l'animal entier. */
export const TeteCheval = () => (
  <>
    <path d="M58 100 Q54 66 36 58 L30 34 Q40 20 54 22 Q84 34 90 100 Z" fill="#a5602f" />
    <path d="M52 14 Q82 22 94 62 Q98 84 94 100 H80 Q86 62 64 40 Q50 30 46 20 Z" fill="#4a2a16" />
    <path d="M44 22 L48 4 L56 20 Z M54 22 L62 6 L64 26 Z" fill="#a5602f" />
    <path d="M47 18 L48.5 10 L52 18 Z" fill="#7a3f1a" />
    <path d="M40 20 Q56 22 56 42 Q52 60 34 72 Q22 82 14 78 Q4 74 8 62 Q16 40 40 20 Z" fill="#b8703a" />
    <path d="M36 24 Q28 38 22 54 L30 58 Q38 42 42 28 Z" fill="#fff3df" />
    <path d="M9 60 Q4 74 14 78 Q22 82 31 74 Q30 62 20 58 Q12 56 9 60 Z" fill="#8a4b22" />
    <circle cx="14" cy="67" r="2.2" fill="#2b2118" />
    <path d="M13 74 Q18 77 24 75" stroke="#2b2118" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <circle cx="42" cy="38" r="3.6" fill="#2b2118" />
    <circle cx="41" cy="37" r="1.1" fill="#fff" />
    <path d="M36 32 L46 32.5" stroke="#7a3f1a" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M40 20 Q46 10 56 14 Q50 22 48 32 Q44 26 40 20 Z" fill="#4a2a16" />
  </>
)

export const Cheval = () => (
  <>
    <Ombre rx={36} cx={54} />
    <path d="M84 50 Q100 56 94 84 Q88 78 86 64 Z" fill="#4a2a16" />
    <path d="M42 64 H50 L49 96 H42 Z M74 64 H82 L83 96 H76 Z" fill="#8a4b22" />
    <path d="M34 62 H43 L41 96 H34 Z M66 62 H76 L75 96 H68 Z" fill="#a5602f" />
    <path d="M34 90 H41 V96 H33 Z M42 90 H49 V96 H42 Z M68 90 H75 V96 H68 Z M76 90 H83 V96 H76 Z" fill="#3a2110" />
    <path d="M32 54 Q30 44 40 42 H76 Q88 44 87 58 Q86 72 72 71 H46 Q34 72 32 54 Z" fill="#a5602f" />
    <path d="M33 60 Q22 44 24 24 L38 18 Q44 34 54 44 L46 66 Z" fill="#a5602f" />
    <path d="M36 12 Q50 24 56 44 L46 42 Q36 34 32 20 Z" fill="#4a2a16" />
    <path d="M27 16 L28 5 L34 14 Z M33 14 L37 5 L40 17 Z" fill="#a5602f" />
    <path d="M24 14 Q36 10 39 20 Q38 28 26 32 L14 40 Q5 42 5 34 Q6 28 12 25 Z" fill="#b8703a" />
    <path d="M24 16 L13 30 L18 33 L28 19 Z" fill="#fff3df" />
    <path d="M5 34 Q5 42 14 40 L18 37 Q16 29 8 29 Q5 31 5 34 Z" fill="#8a4b22" />
    <circle cx="28" cy="21" r="1.9" fill="#2b2118" />
    <circle cx="8.5" cy="33.5" r="1.2" fill="#2b2118" />
  </>
)

export const Ane = () => (
  <>
    <Ombre rx={36} cx={54} />
    <path d="M85 54 Q93 62 90 76" stroke="#8d8d98" strokeWidth="3.6" fill="none" strokeLinecap="round" />
    <path d="M87 74 Q93 72 93 86 Q86 86 87 74 Z" fill="#4a4a54" />
    <path d="M42 66 H50 L49 96 H42 Z M74 66 H82 L82 96 H75 Z" fill="#83838e" />
    <path d="M34 66 H43 L42 96 H35 Z M66 66 H75 L74 96 H67 Z" fill="#a0a0ab" />
    <path d="M35 91 H42 V96 H34 Z M42 91 H49 V96 H42 Z M67 91 H74 V96 H67 Z M75 91 H82 V96 H75 Z" fill="#4a4a54" />
    <path d="M32 60 Q30 48 42 47 H76 Q88 48 87 60 Q86 75 72 74 H46 Q34 75 32 60 Z" fill="#a0a0ab" />
    <path d="M44 74 Q58 79 72 74 Q66 69 58 69 Q50 69 44 74 Z" fill="#e4e0da" />
    <path d="M34 64 Q22 50 25 32 L40 28 Q44 42 54 49 L47 68 Z" fill="#a0a0ab" />
    <path d="M39 22 Q48 34 58 48 H50 Q38 40 34 26 Z" fill="#5a5a66" />
    <path d="M26 24 Q14 8 22 0 Q32 4 33 22 Z M33 23 Q34 4 44 3 Q48 14 39 27 Z" fill="#a0a0ab" />
    <path d="M27 20 Q19 9 23 5 Q29 9 30 20 Z M36 22 Q37 10 42 8 Q43 15 38 23 Z" fill="#e9b9b0" />
    <path d="M24 22 Q38 18 40 28 Q39 36 27 40 L16 48 Q7 50 7 42 Q8 36 14 33 Z" fill="#a9a9b4" />
    <path d="M7 42 Q7 50 16 48 L22 44 Q20 35 11 36 Q7 38 7 42 Z" fill="#f1ece4" />
    <circle cx="28" cy="29" r="4" fill="#f1ece4" />
    <circle cx="28" cy="29" r="2.1" fill="#2b2118" />
    <circle cx="11" cy="41.5" r="1.3" fill="#2b2118" />
    <path d="M12 46 Q15 47 18 45" stroke="#2b2118" strokeWidth="1.3" fill="none" strokeLinecap="round" />
  </>
)

export const Coq = () => (
  <>
    <Ombre rx={26} />
    <path d="M44 74 L42 94 M56 74 L58 94 M42 94 L34 95 M42 94 L48 96 M58 94 L50 96 M58 94 L66 95" stroke="#e39a1c" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M60 60 Q98 70 96 34 Q90 44 78 44 Q96 28 84 10 Q82 26 70 32 Q76 16 62 8 Q66 30 54 46 Z" fill="#0b7a79" />
    <path d="M60 58 Q88 60 90 42 Q80 50 70 48 Q84 36 78 22 Q74 36 62 42 Z" fill="#16a34a" />
    <path d="M25 26 Q26 14 36 15 Q46 17 46 30 Q52 44 66 44 Q76 52 70 66 Q62 80 46 78 Q28 74 28 52 Q28 40 25 26 Z" fill="#d9602b" />
    <path d="M27 38 Q36 46 48 40 Q50 48 44 56 Q34 58 28 50 Z" fill="#f2b84b" />
    <path d="M42 54 Q56 46 66 56 Q62 70 50 69 Q42 66 42 54 Z" fill="#a8431a" />
    <path d="M48 58 Q56 56 61 60 M49 63 Q55 63 58 65" stroke="#f2b84b" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M27 17 Q22 6 29 7 Q30 0 36 5 Q42 0 43 8 Q50 8 45 18 Q36 12 27 17 Z" fill="#e02d3c" />
    <path d="M27 23 L13 27 L27 31 Z" fill="#f2b84b" />
    <path d="M25 31 Q19 42 26 43 Q32 42 30 32 Z" fill="#e02d3c" />
    <circle cx="33" cy="24" r="4" fill="#fff" />
    <circle cx="32.5" cy="24" r="2.1" fill="#2b2118" />
  </>
)

/** Tête et cou du chameau, tournés vers la gauche : ils dépassent aussi du mur de la cour. */
export const TeteChameau = () => (
  <>
    <path d="M44 100 Q38 64 44 40 L60 30 Q74 60 76 100 Z" fill="#d9a866" />
    <path d="M58 30 Q72 58 74 100 H80 Q80 58 64 28 Z" fill="#b8843f" />
    <path d="M56 18 Q60 8 66 12 Q66 22 58 26 Z" fill="#c9954f" />
    <path d="M58 14 Q66 22 62 38 Q54 52 38 48 L18 46 Q6 44 7 34 Q9 26 22 26 Q34 10 48 10 Q54 10 58 14 Z" fill="#e3b678" />
    <path d="M7 34 Q6 44 18 46 L24 46 Q28 38 24 27 Q9 26 7 34 Z" fill="#f1d3a0" />
    <path d="M10 39 Q17 43 25 40" stroke="#8a5a2e" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M12 31 q3 -2 4 1" stroke="#8a5a2e" strokeWidth="2" fill="none" strokeLinecap="round" />
    <ellipse cx="41" cy="24" rx="5" ry="4.6" fill="#fff" />
    <circle cx="40" cy="25" r="2.8" fill="#2b2118" />
    <path d="M35 22 Q41 16 47 21" stroke="#8a5a2e" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M44 9 Q48 2 54 6 Q58 8 56 14 Q50 10 44 9 Z" fill="#b8843f" />
    <path d="M47 62 Q58 66 70 58 L71 65 Q58 73 48 69 Z" fill="#e11d74" />
    {[51, 59, 67].map((x, i) => (
      <circle key={x} cx={x} cy={[71, 71.5, 67.5][i]} r="2.6" fill="#ffd166" />
    ))}
  </>
)

export const Chameau = () => (
  <>
    <Ombre rx={34} cx={56} />
    <path d="M86 54 Q94 60 90 74" stroke="#b8843f" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M44 62 H50 L49 96 H44 Z M76 62 H82 L82 96 H77 Z" fill="#b8843f" />
    <path d="M36 60 H43 L42 96 H37 Z M68 60 H76 L75 96 H70 Z" fill="#d9a866" />
    <path d="M34 54 Q36 42 48 42 Q54 18 66 38 Q70 44 80 44 Q90 48 88 58 Q86 68 74 67 H46 Q34 68 34 54 Z" fill="#d9a866" />
    <path d="M40 60 Q20 66 20 38 Q20 28 24 22" stroke="#d9a866" strokeWidth="11" fill="none" strokeLinecap="round" />
    <path d="M30 14 Q38 18 32 26 L14 29 Q4 29 5 22 Q7 16 16 17 Q22 11 30 14 Z" fill="#e3b678" />
    <path d="M28 13 Q30 7 34 9 Q35 15 31 17 Z" fill="#b8843f" />
    <circle cx="22" cy="19" r="1.9" fill="#2b2118" />
    <path d="M7 25 Q11 27 15 25.5" stroke="#8a5a2e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M46 44 Q52 22 62 33 Q67 41 74 44 L72 60 Q60 64 48 60 Z" fill="#e11d74" />
    <path d="M47 50 Q60 55 73 50" stroke="#ffd166" strokeWidth="3" fill="none" />
    <path d="M49 60 v4 M55 61.5 v4 M61 62 v4 M67 61 v4" stroke="#ffd166" strokeWidth="2.4" strokeLinecap="round" />
  </>
)

/** Un dessin de 100 × 100 posé dans une scène : `x` est son milieu, `y` le sol. */
export const Pose = ({ x, y, s = 1, flip = false, tilt = 0, children }: { x: number; y: number; s?: number; flip?: boolean; tilt?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${flip ? -s : s} ${s}) translate(-50 -96)`}>{children}</g>
)
