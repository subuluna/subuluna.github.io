/** Les images des mots de la porte 15. Même format que les autres : 100 × 100, posé sur y = 96. Aucune ne montre un vrai texte du Coran : des traits en tiennent la place. */
import type { ReactNode } from 'react'
import { FIGURES, Personnage, type Look } from '../livre/personnages'
import { Eclat, Ombre } from './pieces'

const BRUN = '#2b2118'
const OR = '#d9a03c'

/** Une ligne écrite : des traits de longueurs différentes, de droite à gauche. */
const Ecrit = ({ y, from = 82, to = 18, c = '#4a3a2a', w = 3 }: { y: number; from?: number; to?: number; c?: string; w?: number }) => <path d={`M${from} ${y} H${to}`} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray="13 6 8 6 17 6" />
/** Le rond au bout d'un verset, sans son numéro. */
export const Medaille = ({ x, y, r = 6 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#ffe7ad" stroke={OR} strokeWidth={r * 0.36} />
    <circle r={r * 0.36} fill="#0b7a79" />
  </g>
)

/** Un Coran fermé, debout : vert, avec son cadre doré. Il s'ouvre par la droite. */
const CoranFerme = () => (
  <>
    <Ombre rx={34} />
    <path d="M22 10 H76 Q82 10 82 16 V88 Q82 94 76 94 H22 Z" fill="#fff8e6" stroke="#d8c49c" strokeWidth="1.6" />
    <path d="M18 8 H74 Q80 8 80 14 V86 Q80 92 74 92 H18 Z" fill="#0b6b57" />
    <path d="M72 8 H74 Q80 8 80 14 V86 Q80 92 74 92 H72 Z" fill="#07503f" />
    <path d="M24 15 H66 V85 H24 Z" fill="none" stroke={OR} strokeWidth="2.6" />
    <path d="M24 26 L35 15 M55 15 L66 26 M66 74 L55 85 M35 85 L24 74" stroke={OR} strokeWidth="2.2" />
    <path d="M45 34 L51 44 L62 50 L51 56 L45 66 L39 56 L28 50 L39 44 Z" fill="none" stroke={OR} strokeWidth="2.6" strokeLinejoin="round" />
    <circle cx="45" cy="50" r="6" fill={OR} />
    <path d="M30 92 L28 99 L32 97 L36 99 L36 92 Z" fill="#e11d74" />
  </>
)

/** Une sourate : son nom dans un cadre, puis ses lignes. */
const Sourate = () => (
  <>
    <Ombre rx={36} />
    <path d="M14 6 H86 V94 H14 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M20 12 H80 V88 H20 Z" fill="none" stroke={OR} strokeWidth="2" />
    <path d="M24 17 H76 V33 H24 Z" fill="#0ea5a4" />
    <path d="M28 25 L33 20 H67 L72 25 L67 30 H33 Z" fill="#fff3cf" />
    <path d="M58 25 H42" stroke="#7a5320" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 4" />
    <Ecrit y={43} from={74} to={36} />
    <Medaille x={29} y={43} r={3.8} />
    <Ecrit y={55} from={74} to={26} />
    <Ecrit y={67} from={74} to={50} />
    <Medaille x={42} y={67} r={3.8} />
    <Ecrit y={67} from={33} to={27} />
    <Ecrit y={79} from={74} to={26} />
  </>
)

/** Un verset : une seule ligne en couleur, jusqu'à son rond. */
const Verset = () => (
  <>
    <Ombre rx={40} />
    <path d="M6 14 H94 V94 H6 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <Ecrit y={28} from={86} to={14} c="#cdbd9c" />
    <path d="M10 40 H90 Q93 40 93 43 V65 Q93 68 90 68 H10 Q7 68 7 65 V43 Q7 40 10 40 Z" fill="#ffd166" opacity="0.55" />
    <Ecrit y={54} from={85} to={36} w={5} />
    <Medaille x={21} y={54} r={9} />
    <Ecrit y={80} from={86} to={14} c="#cdbd9c" />
  </>
)

/** Cinq moments d'une même journée, de droite à gauche, au-dessus d'un tapis. */
const Prieres = () => (
  <>
    <Ombre rx={42} />
    <path d="M4 60 A46 46 0 0 1 96 60 Z" fill="#cfeaf8" />
    <path d="M4 60 A46 46 0 0 1 17 28 L50 60 Z" fill="#33406b" />
    <path d="M17 28 A46 46 0 0 1 38 15.6 L50 60 Z" fill="#f7a868" />
    <path d="M62 15.6 A46 46 0 0 1 83 28 L50 60 Z" fill="#a9dcf4" />
    <path d="M83 28 A46 46 0 0 1 96 60 H50 Z" fill="#fbd0b0" />
    <path d="M21 50 A7 7 0 1 1 15 39 A5.6 5.6 0 0 0 21 50 Z" fill="#ffe08a" />
    <circle cx="31" cy="32" r="5.6" fill="#e2543a" />
    <circle cx="50" cy="25" r="7.4" fill="#ffc53d" />
    <circle cx="69" cy="32" r="6" fill="#ffd23f" />
    <path d="M73 52 A8 8 0 0 1 89 52 Z" fill="#ff9d5c" />
    <path d="M12 64 H88 L95 92 H5 Z" fill="#8f2f45" />
    <path d="M18 69 H82 L87 87 H13 Z" fill="none" stroke="#ffd98a" strokeWidth="2.4" strokeDasharray="6 4" />
    <path d="M42 87 L44 77 Q50 69 56 77 L58 87 Z" fill="#ffd98a" />
  </>
)

/** Un bienfait : deux mains ouvertes, et ce qui y tombe fait pousser quelque chose. */
const Bienfait = () => (
  <>
    <Ombre rx={34} />
    <path d="M22 20 Q18 8 32 8 Q38 -1 50 4 Q62 -1 68 8 Q82 8 78 20 Q74 26 62 25 H36 Q25 27 22 20 Z" fill="#d9eff8" stroke="#a9cfe2" strokeWidth="1.8" />
    <path d="M34 33 v7 M50 31 v8 M66 33 v7" stroke="#4aa3cf" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M50 74 V52" stroke="#4d8f3a" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M50 60 Q34 60 34 46 Q49 46 50 60 Z M50 56 Q66 56 67 42 Q51 42 50 56 Z" fill="#6cbb5c" />
    <path d="M30 76 Q50 66 70 76 L64 84 H36 Z" fill="#8a5a33" />
    <path d="M8 66 Q6 60 11 59 Q15 59 17 65 L28 76 Q40 80 48 80 V94 H34 Q16 92 11 78 Z" fill="#e8b088" />
    <path d="M92 66 Q94 60 89 59 Q85 59 83 65 L72 76 Q60 80 52 80 V94 H66 Q84 92 89 78 Z" fill="#e8b088" />
    <path d="M28 76 Q38 82 48 82 M72 76 Q62 82 52 82" stroke="#c07f58" strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </>
)

/** Une épreuve : la feuille est encore blanche, le crayon est prêt, et le temps passe. */
const Epreuve = () => (
  <>
    <Ombre rx={42} />
    <path d="M8 12 H66 V94 H8 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    {[28, 47, 66].map((y) => (
      <g key={y}>
        <path d={`M48 ${y - 6} h11 v11 h-11 z`} fill="#fff8e6" stroke="#2f93c0" strokeWidth="2.4" strokeLinejoin="round" />
        <path d={`M40 ${y} H16`} stroke="#b9a98c" strokeWidth="3" strokeLinecap="round" strokeDasharray="9 5" />
      </g>
    ))}
    <path d="M50.4 27 L53 30.4 L58 22" stroke="#3f9d5a" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M40 82 H20" stroke="#b9a98c" strokeWidth="3" strokeLinecap="round" strokeDasharray="9 5" />
    <circle cx="78" cy="27" r="16" fill="#fffaf0" stroke="#e2453a" strokeWidth="4.4" />
    <path d="M78 27 V17 M78 27 L85 31" stroke={BRUN} strokeWidth="3" strokeLinecap="round" />
    <g transform="translate(74 74) rotate(38)">
      <path d="M-5 -26 H5 V12 L0 22 L-5 12 Z" fill="#f59e42" />
      <path d="M-5 -26 H5 V-19 H-5 Z" fill="#e8737a" />
      <path d="M-5 12 H5 L0 22 Z" fill="#fbe3c0" />
      <path d="M-1.8 18 H1.8 L0 22 Z" fill={BRUN} />
    </g>
  </>
)

/** Une réparation : le bol était en deux, la colle tient. */
const Reparation = () => (
  <>
    <Ombre rx={42} />
    <path d="M8 46 H70 Q68 84 48 88 H30 Q10 84 8 46 Z" fill="#4a9cc4" />
    <path d="M8 46 H70 L69 56 H9 Z" fill="#7cbfdd" />
    <ellipse cx="39" cy="46" rx="31" ry="7" fill="#2f7ba3" />
    <path d="M28 88 H50 V94 H28 Z" fill="#2f7ba3" />
    <path d="M44 52 L36 62 L46 70 L38 79 L42 88" stroke="#ffd166" strokeWidth="4.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M22 66 h.1 M58 64 h.1 M56 76 h.1" stroke="#d5f0fa" strokeWidth="5" strokeLinecap="round" />
    <path d="M74 58 H92 Q95 58 95 61 V91 Q95 94 92 94 H74 Q71 94 71 91 V61 Q71 58 74 58 Z" fill="#fff8e6" stroke="#d8c49c" strokeWidth="2" />
    <path d="M71 68 H95 V82 H71 Z" fill="#e2674a" />
    <path d="M78 58 L80 44 H86 L88 58 Z" fill="#f59e42" />
    <path d="M83 44 V34 Q83 26 72 24 L50 30" stroke="#ffd166" strokeWidth="4" fill="none" strokeLinecap="round" />
    <Eclat x={20} y={26} r={7} />
  </>
)

/** Il a réussi : la coupe est à lui. */
const Reussir = () => (
  <>
    <Ombre rx={32} />
    <path d="M28 18 H12 Q10 42 32 46 M72 18 H88 Q90 42 68 46" stroke="#e39a1c" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M26 10 H74 Q76 52 50 58 Q24 52 26 10 Z" fill="#ffd166" />
    <path d="M34 16 Q34 40 44 48" stroke="#fff3cf" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M46 56 H54 V72 H46 Z" fill="#e39a1c" />
    <path d="M32 72 H68 V82 H32 Z" fill="#ffd166" />
    <path d="M24 82 H76 V94 H24 Z" fill="#8a5426" />
    <path d="M50 20 L53.6 28.4 L62.6 29 L55.6 34.6 L58 43.4 L50 38.6 L42 43.4 L44.4 34.6 L37.4 29 L46.4 28.4 Z" fill="#fffaf0" />
    <Eclat x={88} y={12} r={7} />
    <Eclat x={10} y={60} r={6} />
  </>
)

const PERDANT: Look = { ...FIGURES.yusuf, robe: '#8aa0b5', pants: '#5b6a7a', hair: BRUN, messy: false, skin: '#d79c72' }
/** Il a perdu : ses deux poches sont retournées, et il n'en tombe qu'un bouton. */
const Perdre = () => (
  <>
    <Ombre rx={34} />
    <Personnage look={PERDANT} x={50} y={95} s={0.56} left="tendu" right="tendu" still />
    {/* Le sourire que tous les personnages ont d'habitude disparaît sous une autre bouche. */}
    <ellipse cx="50" cy="25.6" rx="6.4" ry="3.4" fill={PERDANT.skin} />
    <path d="M45.6 27.4 Q50 23 54.4 27.4" stroke={BRUN} strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M41 14.6 L46.4 16.4 M59 14.6 L53.6 16.4" stroke={BRUN} strokeWidth="1.6" strokeLinecap="round" />
    <path d="M37 70 Q25 70 26 81 Q33 86 39 77 Z M63 70 Q75 70 74 81 Q67 86 61 77 Z" fill="#fffaf0" stroke="#d8c49c" strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="82" cy="91" r="4" fill="#e2674a" stroke="#a8432c" strokeWidth="1.4" />
    <path d="M80.8 91 h.1 M83.2 91 h.1" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
  </>
)

/** Arrête-toi : le même panneau qu'à la porte 12, au bord d'un chemin. */
const Arreter = () => (
  <>
    <Ombre rx={26} />
    <path d="M46 58 H54 V95 H46 Z" fill="#8a949c" />
    <path d="M34 4 H66 L88 26 V50 L66 72 H34 L12 50 V26 Z" fill="#fff" stroke="#c4a878" strokeWidth="1.6" />
    <path d="M36 9 H64 L83 28 V48 L64 67 H36 L17 48 V28 Z" fill="#d13b45" />
    <path d="M38 46 V28 a3 3 0 0 1 6 0 V22 a3 3 0 0 1 6 0 V21 a3 3 0 0 1 6 0 V26 a3 3 0 0 1 6 0 V44 Q62 58 50 58 Q42 58 36 48 L31 41 a3 3 0 0 1 5 -3 Z" fill="#fff" />
    <path d="M44 28 V38 M50 24 V38 M56 26 V38" stroke="#d13b45" strokeWidth="1.8" strokeLinecap="round" />
  </>
)

export const IMAGES_15 = {
  coranferme: CoranFerme,
  sourate: Sourate,
  verset: Verset,
  prieres: Prieres,
  bienfait: Bienfait,
  epreuve: Epreuve,
  reparation: Reparation,
  reussir: Reussir,
  perdre: Perdre,
  arreter: Arreter,
} satisfies Record<string, () => ReactNode>
