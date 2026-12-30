/**
 * Les images des mots de la porte 11. Même format que les autres : 100 × 100, posé sur y = 96.
 * « et » met deux images côte à côte, la première à droite, comme on lit ; « puis » les met l'une après l'autre. Le fil rouge est celui du chat :
 * il tient les choses ensemble, et il entoure celui dont on parle quand le mot ne dit pas son nom.
 */
import { useId, type ComponentType, type ReactNode } from 'react'
import { Chat, Pose } from '../livre/objets'
import { FIGURES, Personnage } from '../livre/personnages'
import { IMAGES_04 } from './images-04'
import { IMAGES_05 } from './images-05'
import { IMAGES_06 } from './images-06'
import { IMAGES_07 } from './images-07'
import { IMAGES_08 } from './images-08'
import { IMAGES_09 } from './images-09'
import { ChatMarche } from './images-10'
import { Eclat, Ombre } from './pieces'

export const FIL = '#d42a45'
const OMBRE_FIL = '#a31a34'

/** Un brin de laine rouge. */
export const Brin = ({ d, w = 4 }: { d: string; w?: number }) => (
  <>
    <path d={d} stroke={OMBRE_FIL} strokeWidth={w + 1.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={FIL} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

/** Un tour de laine autour de quelqu'un, et le bout qui dépasse. */
const Autour = ({ x, y, rx, ry }: { x: number; y: number; rx: number; ry: number }) => (
  <Brin
    w={2.8}
    d={Array.from({ length: 46 }, (_, i) => {
      const [turn, wide] = [-1 - (i / 45) * 7, 0.94 + (i / 45) * 0.16]
      return `${i ? 'L' : 'M'}${(x + rx * wide * Math.cos(turn)).toFixed(1)} ${(y + ry * wide * Math.sin(turn)).toFixed(1)}`
    }).join(' ')}
  />
)

/** Une page écrite : un titre, des lignes qui se suivent, un numéro. */
const UnePage = () => (
  <>
    <Ombre rx={34} />
    <path d="M18 6 H82 V92 H18 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M38 16 H62" stroke="#0b7a79" strokeWidth="5" strokeLinecap="round" />
    <path d="M74 29 H26 M74 39 H30 M74 49 H26 M74 59 H34 M74 69 H26 M74 79 H52" stroke="#4a3a2a" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeDasharray="13 5 8 5 17 6" />
    <circle cx="50" cy="87" r="1.9" fill="#b9a88c" />
  </>
)

/** Il sort de sa bobine, et il a déjà fait un nœud. */
const UnFil = () => (
  <>
    <Ombre rx={30} cx={66} />
    <Brin d="M60 60 Q30 40 22 58 Q16 74 32 74 Q48 74 40 54 Q30 28 10 22 Q-2 18 4 6" w={4.6} />
    <path d="M52 40 H88 V88 H52 Z" fill={FIL} />
    <path d="M52 48 L88 44 M52 57 L88 53 M52 66 L88 62 M52 75 L88 71 M52 84 L88 80" stroke={OMBRE_FIL} strokeWidth="2.2" />
    <path d="M46 30 H94 q3 0 3 5 q0 6 -3 6 H46 q-3 0 -3 -6 q0 -5 3 -5 Z M46 84 H94 q3 0 3 5 q0 6 -3 6 H46 q-3 0 -3 -6 q0 -5 3 -5 Z" fill="#e0b070" stroke="#a8702f" strokeWidth="2" />
    <ellipse cx="70" cy="32.5" rx="6" ry="2" fill="#a8702f" />
  </>
)

/** Un livre ouvert, et ce qui en sort. */
const Histoire = () => (
  <>
    <path d="M0 0 H100 V72 Q50 50 0 72 Z" fill="#2b3f74" />
    <path d="M78 8 a11 11 0 1 0 9 18 a13 13 0 0 1 -9 -18 Z" fill="#ffe08a" />
    <Eclat x={16} y={14} r={5} />
    <Eclat x={52} y={12} r={4} />
    <Eclat x={34} y={26} r={3} />
    <path d="M10 66 V40 h7 v-6 h6 v6 h8 V28 l9 -12 l9 12 V40 h8 v-6 h6 v6 h7 V66 Z" fill="#f0a254" />
    <path d="M31 28 L40 14 L49 28 Z" fill="#e2453a" />
    <path d="M34 66 V54 a6 6 0 0 1 12 0 V66 Z" fill="#8a4b22" />
    <path d="M19 48 v7 M61 48 v7 M40 34 v6" stroke="#ffe7a3" strokeWidth="4" strokeLinecap="round" />
    <path d="M50 96 Q28 80 2 88 V66 Q28 58 50 72 Q72 58 98 66 V88 Q72 80 50 96 Z" fill="#0b7a79" />
    <path d="M50 91 Q30 76 7 83 V62 Q30 54 50 68 Z" fill="#fffdf4" />
    <path d="M50 91 Q70 76 93 83 V62 Q70 54 50 68 Z" fill="#fff6dc" />
    <path d="M14 68 Q30 64 42 72 M14 75 Q30 71 42 79 M86 68 Q70 64 58 72 M86 75 Q70 71 58 79" stroke="#b9a88c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </>
)

/** Deux choses, et un bout de fil qui les tient ; la première est à droite. */
const Ensemble = ({ un: Un, deux: Deux }: { un: ComponentType; deux: ComponentType }) => (
  <>
    <Brin d="M20 45 Q18 12 40 13 Q58 16 52 28 Q44 36 41 25 Q42 10 60 11 Q82 14 80 40" w={3.4} />
    <Pose x={74} y={94} s={0.56}>
      <Un />
    </Pose>
    <Pose x={26} y={94} s={0.56}>
      <Deux />
    </Pose>
  </>
)

/** D'abord en haut à droite, puis en bas à gauche. */
export function Puis({ un: Un, deux: Deux }: { un: ComponentType; deux: ComponentType }) {
  const id = useId()
  return (
    <>
      <clipPath id={id}>
        <rect width="100" height="100" rx="16" />
      </clipPath>
      {[
        { Case: Un, x: 45, y: 1, n: 1 },
        { Case: Deux, x: 1, y: 45, n: 2 },
      ].map(({ Case, x, y, n }) => (
        <g key={n} transform={`translate(${x} ${y}) scale(0.54)`}>
          <rect width="100" height="100" rx="16" fill="#fffaf0" />
          <g clipPath={`url(#${id})`}>
            <Case />
          </g>
          <rect width="100" height="100" rx="16" fill="none" stroke="#d8b98a" strokeWidth="4" />
        </g>
      ))}
      <path d="M38 10 Q14 10 14 34" stroke={FIL} strokeWidth="4.4" fill="none" strokeLinecap="round" />
      <path d="M6 28 L14 38 L23 29" stroke={FIL} strokeWidth="4.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

/** Lui, c'est le chat. Derrière, il y a une souris qui n'a peur de rien. */
const DerriereLui = () => (
  <>
    <path d="M0 86 H100 V100 H0 Z" fill="#dcb57a" />
    <Pose x={83} y={92} s={0.34}>
      <IMAGES_07.souris />
    </Pose>
    <ChatMarche x={37} y={91} s={0.76} />
    <Autour x={36} y={64} rx={31} ry={30} />
  </>
)

/** Karîm et son âne : l'un ne va pas sans l'autre. */
const AvecLui = () => (
  <>
    <path d="M0 86 H100 V100 H0 Z" fill="#a5dba0" />
    <Pose x={68} y={94} s={0.72}>
      <IMAGES_04.ane />
    </Pose>
    <Personnage look={FIGURES.karim} x={22} y={94} s={0.5} right="tendu" face="rire" still />
    <Autour x={69} y={62} rx={27} ry={30} />
  </>
)

/** Bien en vue. */
const DevantElle = () => (
  <>
    <path d="M0 86 H100 V100 H0 Z" fill="#dcb57a" />
    <Personnage look={FIGURES.layla} x={58} y={89} s={0.5} still />
    <Pose x={32} y={98} s={0.52}>
      <Chat />
    </Pose>
    <Autour x={58} y={22} rx={18} ry={18} />
  </>
)

/** Il se croit invisible. */
const DerriereElle = () => (
  <>
    <path d="M0 86 H100 V100 H0 Z" fill="#dcb57a" />
    <Pose x={70} y={88} s={0.6}>
      <Chat />
    </Pose>
    <Personnage look={FIGURES.layla} x={42} y={95} s={0.53} still />
    <Autour x={42} y={24} rx={19} ry={19} />
  </>
)

export const IMAGES_11 = {
  unepage: UnePage,
  fil: UnFil,
  histoire: Histoire,
  painmiel: () => <Ensemble un={IMAGES_08.pain} deux={IMAGES_08.miel} />,
  garconfille: () => <Ensemble un={IMAGES_05.enfant} deux={IMAGES_06.fille} />,
  chatsouris: () => <Ensemble un={IMAGES_08.chat} deux={IMAGES_07.souris} />,
  stylofeuille: () => <Ensemble un={IMAGES_06.stylo} deux={IMAGES_06.feuille} />,
  derrierelui: DerriereLui,
  aveclui: AvecLui,
  devantelle: DevantElle,
  derriereelle: DerriereElle,
  boirepuisdormir: () => <Puis un={IMAGES_07.boire} deux={IMAGES_06.dormir} />,
  rirepuispleurer: () => <Puis un={IMAGES_09.rire} deux={IMAGES_06.pleurer} />,
  mangerpuisboire: () => <Puis un={IMAGES_05.amange} deux={IMAGES_07.boire} />,
} satisfies Record<string, () => ReactNode>
