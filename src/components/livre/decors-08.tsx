/** Les lieux du chapitre 8, « Les objets trouvés » : la montagne du directeur, la voiture bleue, le stylo cassé, le bout du couloir et l'étagère d'en haut. */
import { useId, type ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Vue } from './decors-01'
import { Halo, Tapis } from './decors-03'
import { Piece, Pose } from './decors-04'
import { Etagere, Matin } from './decors-05'
import { Jour } from './decors-07'
import { ChaiseCassee, StyloCasse } from './objets-04'
import { Cahier } from './objets-05'
import { LeDirecteur, Maitre, Marche } from './objets-07'
import { LaFille, Sac } from './objets-08'

/** Tout ce qui s'est perdu en une semaine, posé en (x, y), le milieu de sa base. */
const Montagne = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Vue n="caisse" x={-92} y={4} h={92} />
    <Vue n="ballon" x={104} y={2} h={66} />
    <Vue n="ours" x={-18} y={2} h={96} />
    <Vue n="tunique" x={52} y={2} h={84} />
    <Pose x={-104} y={-70} h={62} tilt={-12}>
      <Cahier ton="#3c86c8" ombre="#275f96" etoile={false} />
    </Pose>
    <Vue n="parapluie" x={-54} y={-78} h={78} />
    <Pose x={14} y={-70} h={78} tilt={5}>
      <Sac />
    </Pose>
    <Pose x={74} y={-62} h={58} tilt={14}>
      <Cahier ton="#1f8a72" ombre="#14604f" etoile={false} />
    </Pose>
    <Vue n="lunettes" x={136} y={2} h={34} />
    <Vue n="cadeau" x={-42} y={-118} h={56} />
    <Vue n="livre" x={18} y={-136} h={62} />
  </g>
)

const Table = ({ x, w, y }: { x: number; w: number; y: number }) => (
  <>
    <path d={`M${x} ${y} h${w} v18 h${-w} Z`} fill="#e2a35e" />
    <path d={`M${x + 14} ${y + 18} h${w - 28} V438 h${28 - w} Z`} fill="#8b4a22" />
    <path d={`M${x + 34} ${y + 32} h${w - 68} V424 h${68 - w} Z`} fill="#a9632f" />
  </>
)

const Bureau = ({ children }: { children: ReactNode }) => (
  <Piece sol={330} haut="#dcefe6" bas="#f3ecd2">
    <Etagere x={24} y={96} w={196} />
    <Vue n="livre" x={64} y={98} h={56} />
    <Vue n="the" x={130} y={98} h={48} />
    <Vue n="cloche" x={188} y={98} h={52} />
    <Jour x={700} y={196} s={5} />
    {children}
  </Piece>
)

/** Un morceau de papier avec un nom : l'étiquette de Laylâ. */
const Etiquette = ({ x, y, tilt = 0 }: { x: number; y: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d="M-22 -11 H16 L26 0 L16 11 H-22 Z" fill="#fffdf4" stroke="#d9a03c" strokeWidth="2" />
    <circle cx="15" r="2.6" fill="#c8274f" />
    <path d="M-15 -4 H7 M-15 3 H2" stroke="#7d92c4" strokeWidth="2.2" strokeLinecap="round" />
  </g>
)

const Trouvailles = () => (
  <Bureau>
    <LeDirecteur x={330} y={424} h={196} />
    <Table x={226} w={378} y={304} />
    <Montagne x={452} y={308} />
    <Vue n="fille-oasis" x={92} y={440} h={212} flip ombre={42} />
    <Vue n="garcon-soleil" x={188} y={442} h={214} flip ombre={42} />
    <Vue n="ibrahim" x={690} y={444} h={182} ombre={38} />
    <Etiquette x={148} y={322} tilt={-10} />
  </Bureau>
)

const LaMontagne = () => (
  <Bureau>
    <LeDirecteur x={416} y={452} h={186} />
    <Table x={214} w={404} y={318} />
    <Montagne x={414} y={322} s={1.14} />
    <Etiquette x={300} y={300} tilt={-8} />
    <Vue n="layla" x={120} y={464} h={186} />
    <Vue n="yusuf" x={676} y={462} h={176} />
    <Vue n="ibrahim" x={764} y={536} h={236} />
    <Vue n="cle" x={566} y={320} h={56} />
  </Bureau>
)

const LaCle = () => (
  <>
    <Matin />
    <rect y="296" width="800" height="100" fill="#f6d9ab" />
    <rect y="288" width="800" height="12" fill="#c8274f" opacity="0.85" />
    <rect y="372" width="800" height="78" fill="#e3bd87" />
    <Vue n="arbre" x={654} y={396} h={350} />
    <Vue n="voiture" x={604} y={436} h={196} w={280} ombre={120} />
    <Vue n="fille-soleil" x={396} y={432} h={192} ombre={36} />
    <path d="M362 356 C300 470 494 470 430 356" stroke="#c8274f" strokeWidth="5" fill="none" strokeLinecap="round" />
    <Vue n="fille-oasis" x={74} y={440} h={212} flip ombre={42} />
    <Vue n="garcon-soleil" x={176} y={442} h={214} flip ombre={42} />
    <Vue n="ibrahim" x={276} y={446} h={178} ombre={38} />
    <Halo x={128} y={160} r={86} force={0.9} />
    <Vue n="cle" x={128} y={214} h={104} />
  </>
)

/** Un souvenir du premier jour. */
const Souvenir = ({ x, y, r, children }: { x: number; y: number; r: number; children: ReactNode }) => {
  const id = useId()
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle cx={r * 0.5} cy={r * 1.3} r="9" fill="#fff" />
      <circle cx={r * 0.72} cy={r * 1.62} r="5" fill="#fff" />
      <circle r={r + 6} fill="#fff" />
      <g clipPath={`url(#${id})`}>
        <g transform={`scale(${(r * 2.24) / 100}) translate(-50 -50)`}>{children}</g>
      </g>
    </g>
  )
}

const Crac = () => (
  <Piece sol={330} haut="#dcefe6" bas="#f3ecd2">
    <Jour x={400} y={186} s={5} />
    <Souvenir x={128} y={96} r={72}>
      <Maitre />
    </Souvenir>
    <Souvenir x={660} y={96} r={72}>
      <Marche />
    </Souvenir>
    <Vue n="fille-oasis" x={236} y={478} h={300} flip />
    <Vue n="garcon-soleil" x={410} y={484} h={300} />
    <Vue n="ibrahim" x={584} y={484} h={268} />
    <path d="M0 346 H800 V366 H0 Z" fill="#e2a35e" />
    <path d="M0 366 H800 V450 H0 Z" fill="#a9632f" />
    <ellipse cx="392" cy="352" rx="92" ry="11" fill="#27408b" />
    <circle cx="298" cy="354" r="7" fill="#27408b" />
    <circle cx="500" cy="350" r="5" fill="#27408b" />
    <Pose x={392} y={360} h={132}>
      <StyloCasse />
    </Pose>
    <g transform="translate(130 352)">
      <path d="M0 -34 Q-52 -48 -102 -38 L-116 10 Q-58 0 0 14 Z" fill="#fffdf4" />
      <path d="M0 -34 Q52 -48 102 -38 L116 10 Q58 0 0 14 Z" fill="#f8efdc" />
      <path d="M-86 -24 Q-50 -32 -16 -24 M-90 -12 Q-50 -20 -14 -11 M16 -24 Q50 -32 86 -24 M14 -11 Q50 -20 90 -12" stroke="#7d92c4" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M-116 10 Q-58 0 0 14 Q58 0 116 10 L117 18 Q58 8 0 23 Q-58 8 -117 18 Z" fill="#c8274f" />
    </g>
    <Pose x={690} y={358} h={86} tilt={4}>
      <Cahier />
    </Pose>
  </Piece>
)

const LaBas = () => (
  <>
    <rect width="800" height="450" fill="#ffe9c2" />
    <path d="M0 450 L300 268 H500 L800 450 Z" fill="#c98f5c" />
    <path d="M0 0 L300 96 V268 L0 450 Z" fill="#f7d59c" />
    <path d="M800 0 L500 96 V268 L800 450 Z" fill="#f1c988" />
    <path d="M0 0 L300 96 H500 L800 0 Z" fill="#fff6df" />
    <path d="M200 390 L340 300 H460 L600 390 M100 450 L330 284 M700 450 L470 284" stroke="#a8713f" strokeWidth="2" opacity="0.5" fill="none" />
    <path d="M60 404 V118 L150 142 V350 Z M206 318 V156 L262 170 V286 Z" fill="#1f8a72" />
    <path d="M740 404 V118 L650 142 V350 Z M594 318 V156 L538 170 V286 Z" fill="#1f8a72" />
    <circle cx="138" cy="250" r="5" fill="#ffcf70" />
    <circle cx="662" cy="250" r="5" fill="#ffcf70" />
    <Halo x={400} y={200} r={150} force={0.8} />
    <Pose x={400} y={284} h={104}>
      <ChaiseCassee />
    </Pose>
    <LeDirecteur x={664} y={432} h={166} />
    <Vue n="fille-oasis" x={72} y={440} h={214} flip ombre={42} />
    <Vue n="garcon-soleil" x={172} y={442} h={216} flip ombre={42} />
    <Vue n="ibrahim" x={266} y={446} h={178} ombre={38} />
    <LaFille x={520} y={438} h={104} />
    <Pose x={568} y={442} h={62} tilt={-4}>
      <Sac />
    </Pose>
  </>
)

const EnHaut = () => (
  <Piece sol={330} haut="#dcefe6" bas="#f3ecd2">
    <Halo x={400} y={62} r={170} force={0.85} />
    <Etagere x={270} y={112} w={260} />
    <g transform="translate(400 116)">
      <Vue n="livre" x={0} y={-4} h={98} />
      <path d="M-46 -2 q46 12 92 0 v-16 q-46 12 -92 0 Z" fill="#8a2f4a" />
      <path d="M-46 -12 q46 12 92 0" stroke="#ffcf70" strokeWidth="3" fill="none" />
    </g>
    <Jour x={690} y={208} s={5.4} />
    <g transform="translate(690 206)">
      <Vue n="palmier" x={-20} y={-6} h={92} />
    </g>
    <Table x={256} w={288} y={318} />
    <image href={illustration('the')} x="370" y="266" width="58" height="56" />
    <LeDirecteur x={606} y={436} h={180} />
    <Tapis x={20} y={372} w={250} h={66} />
    <Vue n="fille-oasis" x={74} y={438} h={214} flip ombre={42} />
    <Vue n="garcon-soleil" x={174} y={440} h={216} flip ombre={42} />
    <Vue n="ibrahim" x={734} y={444} h={186} ombre={38} />
  </Piece>
)

export const DECORS_08 = { trouvailles: Trouvailles, montagne: LaMontagne, cle: LaCle, crac: Crac, labas: LaBas, enhaut: EnHaut }

export const LIEUX_08: Partial<Record<keyof typeof DECORS_08, Record<string, [number, number, number, number]>>> = {
  montagne: { livre: [46, 300, 262, 150], sac: [440, 250, 212, 152], cle: [298, 316, 192, 114] },
  cle: { cle: [366, 85, 78, 180], voiture: [645, 78, 153, 352] },
  crac: { stylo: [190, 374, 356, 74], maitre: [610, 2, 108, 244], marche: [80, 4, 282, 84] },
  labas: { directeur: [2, 10, 222, 436], fille: [234, 148, 206, 300], sac: [312, 254, 124, 154] },
  enhaut: { coran: [582, 8, 144, 126], directeur: [338, 88, 154, 238], bureau: [322, 330, 476, 116] },
}
