/** Les images des mots de la porte 12. Même format que les autres : 100 × 100, posé sur y = 96. */
import type { ReactNode } from 'react'
import { Ombre } from './pieces'

/** Un puits, son toit, sa corde et son seau. */
const Puits = () => (
  <>
    <Ombre rx={42} />
    <path d="M20 24 h7 v44 h-7 z M73 24 h7 v44 h-7 z" fill="#8a4b22" />
    <path d="M17 38 H83 V44 H17 Z" fill="#a8622f" />
    <path d="M83 41 h9 v11 h5" stroke="#6b3a18" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M42 36 h16 v10 h-16 z" fill="#d9b27c" />
    <path d="M42 39.5 h16 M42 43 h16" stroke="#b58a4e" strokeWidth="1.6" />
    <path d="M6 28 L50 3 L94 28 L88 33 L50 12 L12 33 Z" fill="#c9573f" />
    <path d="M12 33 L50 12 L88 33 Z" fill="#e2765c" />
    <path d="M50 46 V52" stroke="#b58a4e" strokeWidth="3" />
    <path d="M41 60 Q50 44 59 60" stroke="#7b8493" strokeWidth="2.4" fill="none" />
    <path d="M12 66 H88 V88 Q50 100 12 88 Z" fill="#a9b0bd" />
    <ellipse cx="50" cy="66" rx="38" ry="9" fill="#c3c9d3" />
    <ellipse cx="50" cy="66" rx="29" ry="6" fill="#24405c" />
    <path d="M40 58 H60 L57.5 71 H42.5 Z" fill="#c97a3d" />
    <path d="M40.5 62 H59.5" stroke="#8a4b22" strokeWidth="2.4" />
    <path d="M14 81 Q50 91 86 81 M30 76 v9 M50 78.5 v9 M70 76 v9 M20 84 v7 M40 88 v6 M60 88 v6 M80 84 v7" stroke="#8790a0" strokeWidth="2.2" fill="none" />
  </>
)

/** Un bruit : une cuillère sur une casserole. */
const Bruit = () => (
  <>
    <Ombre rx={32} cx={46} />
    <path d="M72 50 q16 -4 24 -2" stroke="#46556e" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M18 46 H76 L72 88 Q47 97 22 88 Z" fill="#5f8fb4" />
    <path d="M18 46 H40 L38 92 Q29 91 22 88 Z" fill="#7fabcc" />
    <ellipse cx="47" cy="46" rx="30" ry="7" fill="#3f6b8d" />
    <ellipse cx="47" cy="46" rx="24" ry="4.6" fill="#2f5371" />
    <g transform="rotate(38 60 28)">
      <path d="M56 -10 h7 v36 h-7 z" fill="#b5743a" />
      <ellipse cx="59.5" cy="32" rx="8.5" ry="11" fill="#c98d52" />
      <ellipse cx="59.5" cy="33" rx="5" ry="7" fill="#b5743a" />
    </g>
    <path d="M34 34 L24 20 M20 40 L6 34 M16 56 L4 60 M46 30 L44 14" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
    <path d="M80 62 q8 8 2 18 M88 56 q13 14 3 31" stroke="#f97316" strokeWidth="3.6" fill="none" strokeLinecap="round" />
  </>
)

/** Une question, dans une bulle. */
const Question = () => (
  <>
    <Ombre rx={26} />
    <path d="M50 6 C78 6 92 20 92 42 C92 64 78 76 52 77 L30 94 L33 74 C16 69 8 58 8 42 C8 20 22 6 50 6 Z" fill="#fff" stroke="#e8d6b4" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M37 31 Q38 17 51 17 Q65 18 65 31 Q65 40 56 44 Q51 47 51 54" stroke="#f97316" strokeWidth="8.5" fill="none" strokeLinecap="round" />
    <circle cx="51" cy="66" r="5" fill="#f97316" />
  </>
)

/** Une aiguille, son fil et trois points déjà cousus. */
const Aiguille = () => (
  <>
    <path d="M4 66 Q50 56 96 66 V96 H4 Z" fill="#9fdcd6" />
    <path d="M4 66 Q50 56 96 66" stroke="#5fb8b0" strokeWidth="2.6" fill="none" />
    <path d="M12 82 h12 M32 82 h12 M52 82 h8" stroke="#d42a45" strokeWidth="4" strokeLinecap="round" />
    <path d="M60 82 Q92 84 92 58 Q92 38 78 28 Q70 22 73 13" stroke="#d42a45" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    <path d="M74 3 Q81 1 82 9 Q81 18 76 24 L31 72 Q28 74 29 70 L66 13 Q70 5 74 3 Z" fill="#aeb8c4" />
    <path d="M74 3 Q81 1 82 9 Q81 18 76 24 L31 72 L72 18 Q76 10 74 3 Z" fill="#8792a1" />
    <path d="M73 8 Q77 6 76.5 11 L70 20 Q68 20 69 16 Z" fill="#f5e8d3" />
    <path d="M73 13 Q70 17 66 15" stroke="#d42a45" strokeWidth="3.2" fill="none" strokeLinecap="round" />
  </>
)

export const IMAGES_12 = { puits: Puits, bruit: Bruit, question: Question, aiguille: Aiguille } satisfies Record<string, () => ReactNode>
