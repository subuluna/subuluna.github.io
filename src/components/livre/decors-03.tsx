/** Les lieux du chapitre 3, « Sur la terrasse » : le toit, le plateau, la ville d'en haut, les ombres, la pierre et le parvis. Mêmes illustrations que le chapitre 1, la nuit. */
import { useId, type ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Vue } from './decors-01'
import { Pierre } from './images'

const ETOILES = [[24, 40], [70, 96], [118, 28], [160, 74], [214, 44], [262, 108], [306, 24], [352, 78], [398, 38], [446, 92], [492, 22], [540, 66], [588, 112], [634, 34], [676, 84], [724, 26], [770, 72], [44, 150], [196, 142], [420, 146], [574, 160], [742, 134]] as const

/** Le ciel : dégradé, petites étoiles, et la lune en croissant. */
export function Nuit({ children, lune = [650, 78] }: { children: ReactNode; lune?: [number, number] }) {
  const id = useId()
  return (
    <>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#0b1440" />
        <stop offset="0.55" stopColor="#24357f" />
        <stop offset="1" stopColor="#7d6bb0" />
      </linearGradient>
      <rect width="800" height="450" fill={`url(#${id})`} />
      {ETOILES.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i % 3 ? 1.5 : 2.4} fill="#fff" opacity={i % 2 ? 0.7 : 1} />
      ))}
      <path transform={`translate(${lune[0]} ${lune[1]}) rotate(-24)`} d="M8 -26 A27 27 0 1 0 8 26 A21 21 0 1 1 8 -26 Z" fill="#fff6d8" />
      {children}
    </>
  )
}

export const Halo = ({ x, y, r, force = 0.7 }: { x: number; y: number; r: number; force?: number }) => {
  const id = useId()
  return (
    <>
      <radialGradient id={id}>
        <stop stopColor="#ffd985" stopOpacity={force} />
        <stop offset="1" stopColor="#ffd985" stopOpacity="0" />
      </radialGradient>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </>
  )
}

const LaEtoile = ({ x, y, h = 58 }: { x: number; y: number; h?: number }) => (
  <>
    <Halo x={x} y={y} r={h * 1.25} force={0.8} />
    <Vue n="etoile" x={x} y={y + h / 2} h={h} />
  </>
)

/** Une maison au toit plat, son muret et ses fenêtres allumées. (x, y) : le coin en haut à gauche. */
export const Toit = ({ x, y, w, h, ton = '#8f7fae', fenetres = 2 }: { x: number; y: number; w: number; h: number; ton?: string; fenetres?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} fill={ton} />
    <rect width={w} height={h} fill="#1a1c4d" opacity="0.18" />
    <rect x="-4" y="-7" width={w + 8} height="12" rx="3" fill={ton} />
    <rect x="-4" y="-7" width={w + 8} height="4" rx="2" fill="#fff" opacity="0.28" />
    {Array.from({ length: fenetres }, (_, i) => (
      <path key={i} transform={`translate(${((i + 1) * w) / (fenetres + 1)} 26)`} d="M-7 24 V6 a7 7 0 0 1 14 0 V24 Z" fill="#ffd27a" />
    ))}
  </g>
)

export const Horizon = ({ y }: { y: number }) => (
  <g fill="#4d4a8c">
    <path d={`M0 ${y} h60 v-22 h54 v14 h70 v-30 h48 v24 h66 v-12 h80 v22 h70 v-28 h56 v18 h64 v-14 h72 v24 h60 v-18 h100 V450 H0 Z`} />
  </g>
)

/** Le sol de la terrasse et son muret. */
function Terrasse({ y, children }: { y: number; children?: ReactNode }) {
  const id = useId()
  return (
    <>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#c79f86" />
        <stop offset="1" stopColor="#8d6660" />
      </linearGradient>
      <rect y={y - 54} width="800" height="56" fill="#b58d80" />
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M${18 + i * 58} ${y - 8} v-20 a11 11 0 0 1 22 0 v20 Z`} fill="#5f4a6d" />
      ))}
      <rect y={y - 62} width="800" height="12" rx="4" fill="#e3bfa3" />
      <rect y={y} width="800" height={450 - y} fill={`url(#${id})`} />
      <path d={`M0 ${y + 2} H800`} stroke="#6d4a4c" strokeWidth="3" opacity="0.5" />
      {children}
    </>
  )
}

export const Tapis = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${w * 0.1} 0 H${w * 0.9} L${w} ${h} H0 Z`} fill="#a32c42" />
    <path d={`M${w * 0.125} ${h * 0.12} H${w * 0.875} L${w * 0.955} ${h * 0.86} H${w * 0.045} Z`} fill="none" stroke="#ffcf70" strokeWidth="5" />
    {[0.26, 0.42, 0.58, 0.74].map((t) => (
      <path key={t} transform={`translate(${w * t} ${h * 0.5})`} d={`M0 ${-h * 0.2} L${w * 0.045} 0 L0 ${h * 0.2} L${-w * 0.045} 0 Z`} fill="#1f8a8c" stroke="#ffcf70" strokeWidth="3" />
    ))}
  </g>
)

const Coussin = ({ x, y, ton }: { x: number; y: number; ton: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy="2" rx="50" ry="8" fill="#2b1420" opacity="0.3" />
    <path d="M-46 0 Q-52 -30 -42 -38 Q0 -48 42 -38 Q52 -30 46 0 Q0 8 -46 0 Z" fill={ton} />
    <path d="M-36 -31 Q0 -40 36 -31" stroke="#fff" strokeWidth="4" opacity="0.4" fill="none" strokeLinecap="round" />
  </g>
)

export const Lanterne = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <>
    <Halo x={x} y={y - h * 0.38} r={h * 1.5} force={0.6} />
    <Vue n="lanterne" x={x} y={y} h={h} ombre={h * 0.3} />
  </>
)

/** Une silhouette en longue robe, dont on ne change que la tête. (x, y) : ses pieds ; `h` : la hauteur de sa robe. */
export const Robe = ({ x, y, h, ton, ombre, children }: { x: number; y: number; h: number; ton: string; ombre: string; children: ReactNode }) => {
  const id = useId()
  return (
    <g transform={`translate(${x} ${y}) scale(${h / 100})`}>
      <linearGradient id={id} x2="1">
        <stop stopColor={ton} />
        <stop offset="1" stopColor={ombre} />
      </linearGradient>
      <ellipse cy="0" rx="40" ry="6" fill="#1a1230" opacity="0.32" />
      <path d="M-19 -9 h16 v10 h-20 q-3 -8 4 -10 Z M19 -9 h-16 v10 h20 q3 -8 -4 -10 Z" fill="#5a3a26" />
      <path d="M-20 -97 Q-38 -90 -43 -46 L-28 -42 L-20 -70 Z M20 -97 Q38 -90 43 -46 L28 -42 L20 -70 Z" fill={ton} stroke={ombre} strokeWidth="2" />
      <circle cx="-36" cy="-40" r="5.5" fill="#d99b70" />
      <circle cx="36" cy="-40" r="5.5" fill="#d99b70" />
      <path d="M-27 -9 Q-27 -70 -21 -96 Q0 -106 21 -96 Q27 -70 27 -9 Q0 -4 -27 -9 Z" fill={`url(#${id})`} />
      <path d="M0 -98 V-52" stroke={ombre} strokeWidth="2.5" />
      {children}
    </g>
  )
}

export const LImam = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <Robe x={x} y={y} h={h} ton="#fffaf0" ombre="#d8c6a6">
    <svg x="-32" y="-151" width="64" height="60" viewBox="190 0 190 146" preserveAspectRatio="xMidYMax meet">
      <image href={illustration('famille')} width="720" height="720" />
    </svg>
  </Robe>
)

const Couverture = () => (
  <Nuit lune={[690, 70]}>
    <LaEtoile x={270} y={76} h={70} />
    <Horizon y={262} />
    <Vue n="mosquee" x={610} y={300} h={170} />
    <Toit x={26} y={228} w={120} h={90} />
    <Toit x={410} y={246} w={96} h={80} ton="#a487a4" />
    <Terrasse y={334}>
      <Tapis x={90} y={352} w={600} h={88} />
      <Coussin x={596} y={394} ton="#1f8a8c" />
      <Lanterne x={530} y={426} h={92} />
      <Vue n="garcon-soleil" x={206} y={424} h={228} flip ombre={48} />
      <Vue n="fille-oasis" x={332} y={426} h={222} flip ombre={48} />
      <Vue n="ibrahim" x={440} y={430} h={186} ombre={42} />
    </Terrasse>
  </Nuit>
)

const Plateau = () => (
  <Nuit lune={[708, 62]}>
    <LaEtoile x={420} y={74} h={80} />
    <Horizon y={210} />
    <Toit x={572} y={176} w={130} h={80} />
    <Terrasse y={274}>
      <Tapis x={44} y={300} w={716} h={144} />
      <Vue n="garcon-soleil" x={258} y={374} h={240} flip ombre={50} />
      <Vue n="ibrahim" x={122} y={398} h={214} ombre={50} />
      <Coussin x={520} y={334} ton="#1f8a8c" />
      <Coussin x={632} y={338} ton="#e08a3c" />
      <Lanterne x={422} y={364} h={92} />
      <ellipse cx="230" cy="420" rx="92" ry="17" fill="#8b5a20" />
      <ellipse cx="230" cy="415" rx="92" ry="17" fill="#f1c566" />
      <ellipse cx="230" cy="415" rx="78" ry="12" fill="#d79f3c" />
      <Vue n="sucre" x={214} y={420} h={62} />
      <Vue n="dattes" x={278} y={418} h={42} />
      <Vue n="lait" x={672} y={428} h={112} ombre={28} />
    </Terrasse>
  </Nuit>
)

/** Vu du muret : le toit d'en face et son lit, la place, l'imam, et tout au bout Muḥammad. */
function Toits() {
  const id = useId()
  return (
    <Nuit lune={[96, 62]}>
      <LaEtoile x={238} y={58} h={46} />
      <Horizon y={196} />
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#8a7bb0" />
        <stop offset="1" stopColor="#c2a093" />
      </linearGradient>
      <path d="M330 214 H800 V450 H250 Z" fill={`url(#${id})`} />
      <Toit x={712} y={176} w={88} h={92} ton="#a487a4" fenetres={1} />
      <Toit x={330} y={172} w={74} h={62} ton="#a487a4" fenetres={1} />
      <Halo x={560} y={210} r={150} force={0.45} />
      <Vue n="mosquee" x={560} y={262} h={214} />
      <Vue n="garcon-medina-2" x={436} y={262} h={44} ombre={10} />
      <LImam x={664} y={336} h={66} />
      <Toit x={0} y={256} w={300} h={194} ton="#b28f96" fenetres={0} />
      <path d="M0 256 H300 L322 276 H0 Z" fill="#d9b7a4" />
      <path d="M0 290 H300" stroke="#fff" strokeWidth="2" opacity="0.2" />
      <Vue n="lit" x={150} y={278} h={138} w={160} ombre={66} />
      <rect y="398" width="800" height="52" fill="#8d6660" />
      <Vue n="layla" x={432} y={412} h={150} />
      <Vue n="yusuf" x={556} y={412} h={146} />
      <rect y="392" width="800" height="16" rx="4" fill="#e3bfa3" />
      <Lanterne x={716} y={398} h={64} />
    </Nuit>
  )
}

/** La rue la nuit : le chat, le chien et la pierre ne sont presque que des ombres. */
const Ombres = () => (
  <Nuit lune={[676, 66]}>
    <LaEtoile x={128} y={64} h={44} />
    <Horizon y={176} />
    <path d="M0 330 H800 V450 H0 Z" fill="#4a4273" />
    <path d="M0 336 H800 M0 378 H800 M0 424 H800 M90 336 L30 450 M260 336 L226 450 M430 336 V450 M600 336 L634 450 M740 336 L800 450" stroke="#6b61a0" strokeWidth="2" opacity="0.6" />
    <path d="M0 198 H470 V334 H0 Z" fill="#6a5c92" />
    <path d="M0 190 H478 V204 H0 Z" fill="#8d7cb4" />
    <path d="M36 236 h56 M150 262 h64 M330 240 h70 M60 296 h70 M240 304 h64 M390 288 h50" stroke="#554a7c" strokeWidth="5" strokeLinecap="round" />
    <Toit x={560} y={170} w={240} h={164} ton="#7c6b9d" fenetres={3} />
    <g style={{ filter: 'brightness(0.42) saturate(0.55)' }}>
      <Vue n="chat" x={300} y={194} h={112} />
      <Vue n="chien" x={150} y={410} h={150} ombre={54} />
      <g transform="translate(494 312)">
        <Pierre />
      </g>
    </g>
  </Nuit>
)

/** La pierre sur le tapis ; la cour juste sous le muret, et l'âne chez le voisin. */
const LaPierre = () => (
  <Nuit lune={[80, 60]}>
    <LaEtoile x={330} y={50} h={44} />
    <Horizon y={150} />
    <Toit x={640} y={124} w={160} h={120} ton="#a487a4" />
    <Vue n="ane" x={556} y={236} h={112} />
    <path d="M430 196 H800 V300 H430 Z" fill="#8f7598" />
    <path d="M424 188 H800 V202 H424 Z" fill="#b79bb4" />
    <path d="M0 236 H440 V300 H0 Z" fill="#5d5488" />
    <Vue n="palmier" x={40} y={330} h={210} />
    <Vue n="cheval" x={214} y={392} h={270} />
    <Terrasse y={348}>
      <Tapis x={150} y={358} w={620} h={88} />
      <Vue n="fille-oasis" x={384} y={414} h={196} flip ombre={42} />
      <Vue n="garcon-soleil" x={484} y={416} h={200} flip ombre={42} />
      <Vue n="ibrahim" x={690} y={424} h={176} ombre={40} />
      <g transform="translate(542 344)">
        <Pierre />
      </g>
      <Lanterne x={96} y={432} h={98} />
    </Terrasse>
  </Nuit>
)

/** Le parvis : la mosquée tout près, la maison et sa lanterne tout au fond. */
const Parvis = () => (
  <>
    <image href={illustration('decor-medina')} width="800" height="450" preserveAspectRatio="xMidYMid slice" />
    <LaEtoile x={470} y={62} h={44} />
    <Toit x={690} y={298} w={84} h={54} ton="#e0c39f" />
    <Lanterne x={732} y={292} h={32} />
    <LImam x={252} y={410} h={48} />
    <Vue n="garcon-soleil" x={596} y={438} h={172} ombre={36} />
    <Vue n="fille-oasis" x={508} y={440} h={170} flip ombre={36} />
    <Vue n="ibrahim" x={424} y={442} h={142} ombre={32} />
    <Robe x={338} y={442} h={124} ton="#f4e6cd" ombre="#cbb089">
      <image href={illustration('portrait-sage')} x="-31" y="-158" width="62" height="66" preserveAspectRatio="xMidYMax meet" />
    </Robe>
  </>
)

const Lutrin = () => <image href={illustration('decor-bibliotheque')} width="800" height="450" preserveAspectRatio="xMidYMid slice" />

export const DECORS_03 = { terrasse: Couverture, plateau: Plateau, toits: Toits, ombres: Ombres, pierre: LaPierre, parvis: Parvis, lutrin: Lutrin }

export const LIEUX_03: Partial<Record<keyof typeof DECORS_03, Record<string, [number, number, number, number]>>> = {
  plateau: { etoile: [565, 3, 56, 54], sucre: [328, 390, 106, 58], lait: [451, 322, 112, 126] },
  toits: { etoile: [418, 6, 60, 60], mosquee: [560, 10, 236, 186], imam: [694, 200, 58, 134], lit: [214, 98, 184, 104] },
  ombres: { chat: [336, 50, 82, 92], chien: [413, 130, 165, 130], pierre: [622, 176, 132, 106] },
  pierre: { cheval: [333, 2, 144, 128], ane: [508, 27, 96, 112], pierre: [346, 400, 84, 48] },
  parvis: { mosquee: [338, 3, 165, 184], imam: [535, 154, 168, 265], professeur: [707, 146, 88, 280], maison: [132, 64, 98, 60], etoile: [243, 12, 52, 52] },
}
