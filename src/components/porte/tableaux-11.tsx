import { illustration } from '../Illustration'
/**
 * Les grands dessins de la porte 11 : les trois fils, la grande scène vue de la chaise de Yûsuf, la couverture, le pull des voisins.
 * Tout ce qui attache est en laine rouge. La scène montre le chat quatre fois : un chat par phrase, le long du même fil.
 */
import { useId, type ReactNode } from 'react'
import { Pose } from '../livre/objets'
import { ChatRond } from './images-10'
import { Brin, FIL } from './images-11'
import { Eclat, Trait } from './pieces'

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
  { cadre: [330, 40, 320, 240], qui: [376, 42, 170, 162], ou: [403, 220, 191, 42] },
  { cadre: [400, 10, 320, 240], qui: [551, 18, 134, 207], ou: [376, 42, 170, 162] },
  { cadre: [0, 0, 320, 240], qui: [39, 63, 106, 123], ou: [4, 4, 230, 190] },
  { cadre: [20, 190, 320, 240], qui: [44, 158, 102, 130], ou: [72, 290, 156, 132] },
  { cadre: [130, 130, 320, 240], qui: [138, 150, 182, 132], ou: [256, 220, 492, 222] },
  { cadre: [370, 90, 320, 240], qui: [434, 178, 150, 72], ou: [403, 220, 191, 42] },
]

/** La scène vue de la chaise de Yûsuf : un seul chat, quatre fois, le long du même fil. `montre` : la phrase touchée ; un voile clair tombe sur tout ce qu'elle ne dit pas. */
export function GrandeScene({ montre }: { montre?: number }) {
  const id = useId()
  const net = montre === undefined ? [] : [REGARDS[montre]!.qui, REGARDS[montre]!.ou]
  return (
    <>
      <image href={illustration('scene-page')} x="0" y="-31" width="800" height="532" />
      <mask id={id}>
        <path d="M0 0 H800 V450 H0 Z" fill="#fff" />
        {net.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="22" fill="#000" />)}
      </mask>
      <path d="M0 0 H800 V450 H0 Z" fill="#fbf3e4" mask={`url(#${id})`} opacity={montre === undefined ? 0 : 0.72} style={{ transition: 'opacity 0.35s' }} />
    </>
  )
}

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
    <image href={illustration('couverture-brouillon')} width="800" height="450" />
    <g transform="translate(31 0) scale(0.91 1)">
      <path d="M330 34 H612 V310 H330 Z" fill="#000" opacity="0.13" transform="translate(7 8)" />
      <path d="M330 34 H612 V310 H330 Z" fill={PAPIER} stroke={BORD} strokeWidth="3" strokeLinejoin="round" />
      <path d="M352 26 h46 v16 h-46 z M544 26 h46 v16 h-46 z" fill="#ffe08a" opacity="0.85" />
      <Pose x={548} y={142} s={0.92}>
        <image href={illustration('elephant')} width="100" height="100" />
      </Pose>
      <Pose x={376} y={196} s={0.7}>
        <image href={illustration('rose')} width="100" height="100" />
      </Pose>
      <Pose x={542} y={300} s={0.84}>
        <image href={illustration('ane')} width="100" height="100" />
      </Pose>
      <path d="M584 214 h10 l-10 11 h10 M598 198 h8 l-8 9 h8" stroke="#8a6fb0" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M444 92 q14 -20 30 -8 q12 12 -4 22 q-10 6 -10 16 M460 136 v1" stroke="#c4a878" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.55" />
    </g>
    <path d="M372 384 H598 L622 462 H344 Z" fill="#000" opacity="0.14" transform="translate(6 5)" />
    <path d="M372 384 H598 L622 462 H344 Z" fill={PAPIER} />
    <Trait x={485} y={414} size={27}>
      صَفْحَتِي الْأُولَى
    </Trait>
    <path d="M388 426 H584" stroke="#f3dcae" strokeWidth="3" strokeLinecap="round" />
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
