/**
 * Les grands dessins de la porte 11 : les trois fils, la grande scène vue de la chaise de Yûsuf, la couverture, le pull des voisins.
 * Tout ce qui attache est en laine rouge. La scène montre le chat quatre fois : un chat par phrase, le long du même fil.
 */
import { useId, type ReactNode } from 'react'
import { Pose } from '../livre/objets'
import { FIGURES, Personnage, type Face } from '../livre/personnages'
import { IMAGES_04 } from './images-04'
import { IMAGES_05 } from './images-05'
import { IMAGES_07 } from './images-07'
import { ChatMarche, ChatRond, TeteChat } from './images-10'
import { Brin, FIL } from './images-11'
import { Chambre, Eclat, Trait } from './pieces'

const PAPIER = '#fffdf4'
const BORD = '#e0cda6'

/** Une feuille posée à plat autour de (0, 0), et ses lignes ; `ecrites` : combien ont déjà de l'encre. */
const Bande = ({ x, y, l = 96, h = 46, tilt = 0, children }: { x: number; y: number; l?: number; h?: number; tilt?: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d={`M${-l / 2} ${-h / 2} H${l / 2} V${h / 2} H${-l / 2} Z`} fill="#000" opacity="0.12" transform="translate(3 4)" />
    <path d={`M${-l / 2} ${-h / 2} H${l / 2} V${h / 2} H${-l / 2} Z`} fill={PAPIER} stroke={BORD} strokeWidth="2.2" strokeLinejoin="round" />
    {children}
  </g>
)

/** De l'écriture, vue de trop loin pour être lue. */
const Lignes = ({ d }: { d: string }) => <path d={d} stroke="#5a4a38" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="15 6 9 6 20 7" />

/** Un œillet : là où le fil entre dans le papier. */
const Trou = ({ x, y }: { x: number; y: number }) => (
  <>
    <circle cx={x} cy={y} r="5.4" fill="#d8b98a" />
    <circle cx={x} cy={y} r="2.8" fill="#7a5230" />
  </>
)

/* ---------- Les trois fils (320 × 240) ---------- */

/** Deux phrases sur deux bouts de papier, et le wâw qui les noue. */
const Noeud = () => (
  <>
    <Bande x={258} y={122} l={104} h={62} tilt={3}>
      <Lignes d="M42 -12 H-34 M42 10 H-18" />
    </Bande>
    <Bande x={62} y={122} l={104} h={62} tilt={-3}>
      <Lignes d="M42 -12 H-38 M42 10 H-8" />
    </Bande>
    <Trou x={215} y={120} />
    <Trou x={105} y={120} />
    <Brin w={6.4} d="M215 120 Q196 98 186 104" />
    <Brin w={6.4} d="M106 183 Q82 180 82 154 Q84 130 105 120" />
    <Trait x={156} y={146} size={196} fill="#a31a34">
      و
    </Trait>
    <g transform="translate(-1.6 -2.2)">
      <Trait x={156} y={146} size={196} fill={FIL}>
        و
      </Trait>
    </g>
    <Eclat x={158} y={36} r={9} />
    <Eclat x={196} y={54} r={6} />
    <Eclat x={122} y={52} r={6} />
  </>
)

/** Tout au bout du fil, une petite lettre ; à l'autre bout, celui qu'elle ne nomme pas. */
const Retour = () => (
  <>
    <ellipse cx="238" cy="206" rx="62" ry="7" fill="#000" opacity="0.12" />
    <ChatRond x={238} y={204} s={1.3} yeux="ouverts" />
    <Brin w={5.4} d="M196 198 Q170 218 154 196 Q140 170 160 164 Q180 162 172 184 Q158 214 128 210 Q104 206 102 188 Q100 176 92 173" />
    <Trait x={62} y={180} size={112} fill="#a31a34">
      ـه
    </Trait>
    <g transform="translate(-1.6 -2.2)">
      <Trait x={62} y={180} size={112} fill={FIL}>
        ـه
      </Trait>
    </g>
    <path d="M82 72 Q148 14 212 82" stroke="#f97316" strokeWidth="6" strokeDasharray="12 9" fill="none" strokeLinecap="round" />
    <path d="M189 82 L215 87 L217 61" stroke="#f97316" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

/** La gamelle, pleine ou vide. */
const Gamelle = ({ x, y, s = 1, pleine = false }: { x: number; y: number; s?: number; pleine?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {pleine && <path d="M-17 -15 q4 -11 11 -8 q5 -8 12 -1 q8 -3 11 9 Z" fill="#9b5a2c" />}
    <path d="M-20 -16 H20 L25 0 H-25 Z" fill="#3b8fc6" />
    <path d="M-20 -16 H20" stroke="#1f6a9c" strokeWidth="4" strokeLinecap="round" />
  </g>
)

/** En haut, côte à côte ; en bas, l'un après l'autre. */
const Suite = () => (
  <>
    <path data-plein d="M-200 0 H520 V112 H-200 Z" fill="#fff" opacity="0.45" />
    <Brin w={4.4} d="M118 86 Q128 54 152 64 Q172 78 160 86 Q146 90 152 72 Q168 50 198 86" />
    <ChatRond x={246} y={98} s={0.92} yeux="ouverts" />
    <Gamelle x={74} y={98} s={1.6} pleine />
    <Trait x={160} y={38} size={46} fill={FIL}>
      و
    </Trait>
    <ChatRond x={262} y={222} s={0.92} yeux="ouverts" />
    <Gamelle x={206} y={224} s={0.86} pleine />
    <ChatRond x={86} y={222} s={0.92} />
    <Gamelle x={30} y={225} s={0.62} />
    <path d="M178 200 H136" stroke={FIL} strokeWidth="7" strokeLinecap="round" />
    <path d="M149 187 L134 200 L149 213" stroke={FIL} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Trait x={160} y={164} size={50} fill={FIL}>
      ثم
    </Trait>
    <path d="M62 158 h12 l-12 13 h12 M82 142 h9 l-9 10 h9" stroke="#8a6fb0" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

export const MEMOS_11 = { noeudwaw: Noeud, retour: Retour, suite: Suite } satisfies Record<string, () => ReactNode>

/* ---------- La grande scène (800 × 450) ---------- */

export type Zone = [x: number, y: number, largeur: number, hauteur: number]

/** Ce qu'une phrase montre : le coin à regarder de près, celui qui agit, et ce que nomme le lieu (« derrière moi » : moi). */
export const REGARDS: { cadre: Zone; qui: Zone; ou: Zone }[] = [
  { cadre: [300, 130, 320, 240], qui: [402, 148, 96, 138], ou: [394, 290, 144, 60] },
  { cadre: [420, 110, 320, 240], qui: [576, 148, 112, 190], ou: [402, 148, 96, 138] },
  { cadre: [10, 60, 320, 240], qui: [104, 166, 104, 80], ou: [10, 16, 256, 238] },
  { cadre: [20, 210, 320, 240], qui: [44, 256, 80, 172], ou: [120, 342, 128, 94] },
  { cadre: [190, 180, 320, 240], qui: [216, 264, 124, 122], ou: [294, 284, 344, 86] },
  { cadre: [330, 190, 320, 240], qui: [476, 282, 106, 62], ou: [394, 290, 144, 60] },
]

const Rideau = () => (
  <>
    <path d="M250 18 Q286 90 262 250 H294 Q320 110 288 18 Z" fill="#e2674a" />
    <path d="M264 24 Q292 110 274 246 M278 24 Q304 110 286 246" stroke="#c44d33" strokeWidth="3" fill="none" />
    <path d="M14 10 H310 V20 H14 Z" fill="#a8622f" />
  </>
)

const Sol = () => (
  <>
    <path d="M0 330 H800 V450 H0 Z" fill="#d9a96a" />
    <path d="M0 324 H800 V336 H0 Z" fill="#f7ead0" />
    <path d="M0 376 H800 M0 418 H800" stroke="#c9965a" strokeWidth="3" />
  </>
)

/** Juste à côté, bien bordé, et personne ne dort dedans. */
const LitVide = () => (
  <>
    <path d="M716 250 q0 -12 10 -12 H812 V420 H716 Z" fill="#a85a26" />
    <path d="M726 300 H812 V372 H726 Z" fill="#fffaf0" />
    <path d="M738 306 q0 -22 26 -22 H812 V318 H738 Z" fill="#fff" stroke="#e2d2b2" strokeWidth="2.4" />
    <path d="M726 330 H812 V388 H726 Z" fill="#5fa8c9" />
    <path d="M726 344 H812 M726 362 H812" stroke="#8cc8e2" strokeWidth="5" />
  </>
)

const LaylaLit = () => (
  <>
    <Personnage look={FIGURES.layla} x={632} y={352} s={1.28} />
    <path d="M632 268 Q606 252 582 260 L586 226 Q610 220 632 234 Q654 220 678 226 L682 260 Q658 252 632 268 Z" fill="#e2674a" />
    <path d="M632 262 Q608 248 588 254 L591 230 Q611 226 632 239 Z M632 262 Q656 248 676 254 L673 230 Q653 226 632 239 Z" fill="#fffaf0" />
    <circle cx="592" cy="262" r="8" fill="#f2c29b" />
    <circle cx="672" cy="262" r="8" fill="#f2c29b" />
  </>
)

const YusufAssis = ({ face }: { face: Face }) => (
  <>
    <path d="M404 366 H496 V376 H404 Z M410 376 h9 v38 h-9 z M481 376 h9 v38 h-9 z" fill="#7a4220" />
    <Personnage look={FIGURES.yusuf} x={450} y={404} s={1.5} face={face} />
  </>
)

/** Le bureau, vu un peu d'en haut. */
const Table = () => (
  <>
    <path d="M322 360 h20 v78 h-20 z M590 360 h20 v78 h-20 z" fill="#8a4b22" />
    <path d="M330 288 H602 L634 350 H298 Z" fill="#c97a3d" />
    <path d="M298 350 H634 V366 H298 Z" fill="#8a4b22" />
    <path d="M322 304 H610 M312 326 H621" stroke="#b86c32" strokeWidth="2.6" />
  </>
)

/** Sa page, sur le bureau. */
const SaPage = () => (
  <>
    <path d="M414 296 H520 L532 344 H400 Z" fill={PAPIER} stroke={BORD} strokeWidth="2" strokeLinejoin="round" />
    <path d="M446 303 H488" stroke="#0b7a79" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M512 312 H424 M514 320 H438 M516 328 H420 M518 336 H430" stroke="#5a4a38" strokeWidth="2.4" fill="none" strokeDasharray="12 5 7 5 15 6" strokeLinecap="round" />
  </>
)

/** La laine : du bord de la fenêtre jusqu'au chat, puis du chat jusqu'à la feuille. */
const FilDerriere = () => <Brin w={5} d="M96 236 Q70 262 92 292 Q112 318 78 338 Q44 362 74 392 Q104 420 142 414" />
const FilDevant = () => <Brin w={5} d="M206 426 Q244 440 262 410 Q276 386 282 366 M330 300 Q352 282 380 312 Q404 336 440 330 Q470 326 486 332" />

/** Le même chat, qui va vers la droite. */
const VersLaDroite = ({ x, y, s, tilt = 0 }: { x: number; y: number; s: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(-1 1)`}>
    <ChatMarche x={0} y={0} s={s} />
  </g>
)

const ChatSaute = () => (
  <>
    <VersLaDroite x={286} y={360} s={1.08} tilt={-52} />
    {/* Le pot à crayons, en plein vol. */}
    <g transform="translate(352 250) rotate(-38)">
      <path d="M-6 -16 L-14 -46 M2 -16 L6 -50 M8 -14 L24 -40" stroke="#ffd166" strokeWidth="6" strokeLinecap="round" />
      <path d="M-14 -46 l-2 -7 M6 -50 l1 -7 M24 -40 l4 -6" stroke="#3a2b1d" strokeWidth="4" strokeLinecap="round" />
      <path d="M-17 -18 H17 L14 22 H-14 Z" fill="#0ea5a4" />
      <path d="M-16 -8 H16" stroke="#0b7a79" strokeWidth="5" />
    </g>
    <path d="M306 206 L324 216" stroke="#e2453a" strokeWidth="7" />
    <path d="M324 216 l7 4" stroke="#3a2b1d" strokeWidth="4" strokeLinecap="round" />
    <path d="M382 214 L394 196" stroke="#4caf72" strokeWidth="7" />
    <path d="M382 214 l-4 7" stroke="#3a2b1d" strokeWidth="4" strokeLinecap="round" />
    <path d="M322 262 l-10 5 M384 268 l9 7" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
  </>
)

const ChatDort = () => (
  <>
    <ChatRond x={526} y={338} s={1.08} />
    <path d="M534 268 h12 l-12 13 h12 M552 248 h10 l-10 11 h10 M568 231 h8 l-8 9 h8" stroke="#8a6fb0" strokeWidth="4.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

/** Ce qui reste net quand une phrase est touchée, dans l'ordre où cela se superpose. */
function Net({ phrase }: { phrase: number }) {
  const id = useId()
  if (phrase === 2)
    return (
      <>
        <clipPath id={id}>
          <path d="M0 0 H312 V254 H0 Z" />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <Chambre ouverte />
          <Rideau />
        </g>
        <VersLaDroite x={156} y={238} s={1.02} />
      </>
    )
  if (phrase === 3)
    return (
      <>
        <FilDerriere />
        <VersLaDroite x={174} y={426} s={1.16} />
      </>
    )
  return (
    <>
      {phrase === 1 && <LaylaLit />}
      {phrase < 2 && <YusufAssis face="sourire" />}
      <Table />
      {phrase !== 4 && <SaPage />}
      {phrase === 4 && <ChatSaute />}
      {phrase === 5 && <ChatDort />}
    </>
  )
}

/** La scène vue de la chaise de Yûsuf : un seul chat, quatre fois, le long du même fil. `montre` : la phrase touchée ; un voile clair tombe sur tout ce qu'elle ne dit pas. */
export const GrandeScene = ({ montre }: { montre?: number }) => (
  <>
    <Chambre ouverte />
    <Rideau />
    <Sol />
    <LitVide />
    <LaylaLit />
    <YusufAssis face="surpris" />
    <Table />
    <SaPage />
    <FilDerriere />
    <FilDevant />
    <VersLaDroite x={156} y={238} s={1.02} />
    <VersLaDroite x={174} y={426} s={1.16} />
    <ChatSaute />
    <ChatDort />
    <path d="M0 0 H800 V450 H0 Z" fill="#fbf3e4" opacity={montre === undefined ? 0 : 0.76} style={{ transition: 'opacity 0.35s' }} />
    {montre !== undefined && <Net phrase={montre} />}
  </>
)

/** Un coin de la scène, sur 400 × 300 : la même image, vue de plus près. */
const coin = (i: number) => () => {
  const [x, y, w] = REGARDS[i]!.cadre
  return (
    <g transform={`scale(${400 / w}) translate(${-x} ${-y})`}>
      <GrandeScene montre={i} />
    </g>
  )
}
export const PHOTOS_11 = { scene1: coin(0), scene2: coin(1), scene3: coin(2), scene4: coin(3), scene5: coin(4), scene6: coin(5) } satisfies Record<string, () => ReactNode>

/* ---------- La couverture (800 × 450) et le pull des voisins (400 × 300) ---------- */

/** Trois belles phrases, chacune dans son coin, et rien au milieu. Sur le bord de la fenêtre, deux oreilles. */
export const Brouillon = () => (
  <>
    <Chambre ouverte />
    <clipPath id="porte-rebord">
      <path d="M0 0 H400 V237 H0 Z" />
    </clipPath>
    <g clipPath="url(#porte-rebord)">
      <TeteChat x={112} y={262} s={1.05} />
    </g>
    <path d="M330 34 H612 V310 H330 Z" fill="#000" opacity="0.13" transform="translate(7 8)" />
    <path d="M330 34 H612 V310 H330 Z" fill={PAPIER} stroke={BORD} strokeWidth="3" strokeLinejoin="round" />
    <path d="M352 26 h46 v16 h-46 z M544 26 h46 v16 h-46 z" fill="#ffe08a" opacity="0.85" />
    <Pose x={548} y={142} s={0.92}>
      <IMAGES_07.elephant />
    </Pose>
    <Pose x={376} y={196} s={0.7}>
      <IMAGES_05.rose />
    </Pose>
    <Pose x={542} y={300} s={0.84}>
      <IMAGES_04.ane />
    </Pose>
    <path d="M584 214 h10 l-10 11 h10 M598 198 h8 l-8 9 h8" stroke="#8a6fb0" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M444 92 q14 -20 30 -8 q12 12 -4 22 q-10 6 -10 16 M460 136 v1" stroke="#c4a878" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.55" />
    <Personnage look={FIGURES.yusuf} x={264} y={470} s={1.52} right="tendu" face="rire" />
    <Personnage look={FIGURES.layla} x={694} y={470} s={1.5} left="leve" face="surpris" holdLeft={<path d="M-3 12 L3 12 L4 -28 L0 -38 L-4 -28 Z" fill="#e2453a" />} />
    <path d="M0 362 H800 V462 H0 Z" fill="#c98d52" />
    <path d="M0 362 H800 V374 H0 Z" fill="#dda66c" />
    <path d="M0 414 H800" stroke="#b0733b" strokeWidth="4" />
    <path d="M372 384 H598 L622 462 H344 Z" fill="#000" opacity="0.14" transform="translate(6 5)" />
    <path d="M372 384 H598 L622 462 H344 Z" fill={PAPIER} />
    <Trait x={485} y={414} size={27}>
      صَفْحَتِي الْأُولَى
    </Trait>
    <path d="M388 426 H584" stroke="#f3dcae" strokeWidth="3" strokeLinecap="round" />
    <g transform="translate(92 420)">
      <path d="M-14 -40 L-22 -78 M0 -40 L2 -84 M13 -40 L26 -74" stroke="#ffd166" strokeWidth="7" strokeLinecap="round" />
      <path d="M-22 -78 l-2 -8 M2 -84 v-8 M26 -74 l3 -7" stroke="#3a2b1d" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M-24 -46 H24 L20 10 H-20 Z" fill="#0ea5a4" />
      <path d="M-22 -32 H22" stroke="#0b7a79" strokeWidth="6" />
    </g>
  </>
)

/** Une manche et demie, et quelqu'un qui n'a rien fait. */
export const Pull = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#dfe9d2" />
    {Array.from({ length: 7 }, (_, i) => (
      <path key={i} d={`M${30 + i * 60} 0 V214`} stroke="#cfdcbd" strokeWidth="10" />
    ))}
    <path d="M0 214 H400 V300 H0 Z" fill="#c98d52" />
    <path d="M0 210 H400 V220 H0 Z" fill="#f7ead0" />
    <path d="M0 252 H400" stroke="#b67c42" strokeWidth="3" />
    <ellipse cx="196" cy="276" rx="104" ry="9" fill="#000" opacity="0.14" />
    <path d="M116 26 q0 -8 8 -8 q8 0 8 8 V274 H116 Z M260 26 q0 -8 8 -8 q8 0 8 8 V274 H260 Z" fill="#8a4b22" />
    <path d="M128 40 H264 V58 H128 Z" fill="#a85a26" />
    <path d="M104 182 H288 V198 H104 Z" fill="#a85a26" />
    {/* Le corps, l'encolure, la manche entière, puis l'autre. */}
    <path d="M138 50 Q166 66 196 66 Q226 66 254 50 L286 66 L268 104 V178 H124 V104 L106 66 Z" fill={FIL} />
    <path d="M162 56 Q196 84 230 56 L222 50 Q196 70 170 50 Z" fill="#a31a34" />
    <path d="M254 50 L286 66 Q318 110 316 172 L286 176 Q282 132 262 106 Z" fill="#c22540" />
    <path d="M284 164 L318 160 L318 178 L286 182 Z" fill="#a31a34" />
    <path d="M138 50 L106 66 Q86 90 80 116 l7 6 l3 -8 l7 8 l4 -8 l7 8 l5 -8 q8 -12 17 -14 Z" fill="#c22540" />
    <path d="M124 164 H268 V178 H124 Z" fill="#a31a34" />
    <path d="M124 112 H268 V128 H124 Z" fill="#fff" />
    <path d="M130 116 l7 8 l7 -8 l7 8 l7 -8 l7 8 l7 -8 l7 8 l7 -8 l7 8 l7 -8 l7 8 l7 -8 l7 8 l7 -8 l7 8 l7 -8 l7 8 l7 -8 l7 8" stroke={FIL} strokeWidth="3" fill="none" strokeLinejoin="round" />
    <Brin w={4.6} d="M83 118 Q70 142 88 154 Q104 162 92 178 Q74 198 84 220 Q96 242 66 246 Q30 250 40 270 Q52 288 20 284 Q4 282 -6 290" />
    <ChatRond x={324} y={272} s={1.24} yeux="ouverts" />
    <Brin w={4.6} d="M284 266 Q262 282 246 270 Q236 260 248 254" />
  </>
)
