/** Les lieux du chapitre 36, « Jour de lessive ». */
import { Vue } from './decors-01'
import { LeSalon } from './decors-27'
import { LeVoisin } from './quartier'
import { EnRue, Chez, Nous, Qui, Ob, Ici, scenes } from './lieux'

/** La machine à laver. */
const Machine = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-50" y="-112" width="100" height="112" rx="7" fill="#fff" stroke="#b9c7d1" strokeWidth="3" />
    <path d="M-50 -88 H50" stroke="#b9c7d1" strokeWidth="3" />
    <circle cx="32" cy="-100" r="6" fill="#3c8fa0" /><rect x="-40" y="-105" width="36" height="10" rx="3" fill="#cfe3ee" />
    <circle cy="-44" r="33" fill="#9aa3b2" /><circle cy="-44" r="25" fill="#bfe4f2" />
    <path d="M-20 -40 q10 -14 20 0 t20 0 q-4 20 -20 21 q-16 -1 -20 -21 Z" fill="#f48fb1" />
  </g>
)
const Rose36 = ({ x, t }: { x: number; t: string }) => <LeVoisin x={x} y={438} h={134} ton="#f48fb1" ombre="#c2557d" tete={t} />

export const [DECORS_36, LIEUX_36] = scenes({
  linge36: (
    <Chez mur="#e6f1ea" bas="#cfe3d6">
      <Machine x={450} y={400} s={1.5} />
      <Qui n="papa" x={620} y={436} h={226} />
      <Ob n="vetements" x={336} y={440} h={92} />
      <Nous h={178} />
    </Chez>
  ),
  conseil36: (
    <Chez mur="#e6f1ea" bas="#cfe3d6">
      <Ob n="vetements" x={450} y={436} h={140} />
      <Vue n="poule" x={456} y={330} h={66} />
      <Qui n="maman" x={610} y={436} h={224} />
      <Nous h={186} />
    </Chez>
  ),
  taches36: (
    <LeSalon>
      <Qui n="jaddi" x={520} y={392} h={196} />
      <Ob n="livre" x={520} y={330} h={46} />
      <Qui n="papa" x={680} y={438} h={224} />
      <path d="M628 290 L604 424 M588 420 h34 l8 22 h-50 Z" stroke="#a9632f" strokeWidth="7" fill="#e8c26a" strokeLinecap="round" />
      <Ob n="savon" x={350} y={440} h={56} />
      <Ob n="fer" x={426} y={444} h={64} />
      <Nous h={178} />
    </LeSalon>
  ),
  rose36: (
    <Chez mur="#e6f1ea" bas="#cfe3d6">
      <Machine x={620} y={400} s={1.7} />
      <path d="M280 90 Q520 130 790 80" stroke="#a9632f" strokeWidth="4" fill="none" />
      {[330, 420, 510].map((x, i) => (
        <path key={x} d={`M${x - 30} 104 h60 l14 22 l-16 10 v52 h-56 v-52 l-16 -10 Z`} fill={['#f48fb1', '#f7a9c4', '#ee7ba3'][i]} stroke="#c8274f" strokeWidth="2" />
      ))}
      <Ici z="vetements" x={420} y={190} w={240} h={90} />
      <path d="M430 380 h24 v30 q22 4 22 20 h-46 Z" fill="#e0393e" stroke="#8f1519" strokeWidth="3" />
      <Nous h={184} />
    </Chez>
  ),
  vendredi36: (
    <EnRue mosquee>
      <Ici z="mosquee" x={330} y={378} w={250} h={250} />
      <Rose36 x={420} t="portrait-pere" />
      <Rose36 x={540} t="portrait-mere" />
      <Rose36 x={650} t="portrait-marchand" />
      <Rose36 x={746} t="portrait-brun" />
      <Nous h={178} />
    </EnRue>
  ),
  soir36: (
    <Chez mur="#e6f1ea" bas="#cfe3d6" nuit>
      <Machine x={590} y={400} s={1.7} />
      <Qui n="papa" x={440} y={436} h={220} />
      <Vue n="ibrahim" x={300} y={440} h={150} ombre={26} />
      <path d="M340 322 h18 v22 q16 3 16 15 h-34 Z" fill="#ee7ba3" stroke="#8f1519" strokeWidth="3" />
      <Ob n="savon" x={210} y={436} h={50} />
    </Chez>
  ),
}, {
  conseil36: { vetements: [115, 325, 340, 125] },
  taches36: { fer: [665, 231, 132, 108], livre: [180, 97, 124, 86], savon: [105, 419, 112, 31] },
  rose36: { vetements: [85, 170, 265, 270] },
  vendredi36: { mosquee: [545, 3, 175, 132] },
  soir36: { savon: [500, 397, 135, 53] },
})
