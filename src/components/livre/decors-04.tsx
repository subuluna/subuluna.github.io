/** Les lieux du chapitre 4, « La chambre en désordre » : le couloir, le retour, la chambre, l'écurie, la lessive et les photos. Mêmes illustrations que les chapitres 1 et 3, à la lumière des lampes. */
import { useId, type ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Vue } from './decors-01'
import { Halo, Horizon, Lanterne, LImam, Nuit, Robe, Tapis, Toit } from './decors-03'
import { Pierre } from './images'
import { BureauCasse, ChaiseCassee, PorteOuverte, QamisSale, StyloCasse } from './objets-04'

/** Un dessin de 100 × 100 posé dans le décor : (x, y), le milieu de sa base ; `h`, sa hauteur. */
export const Pose = ({ x, y, h, tilt = 0, children }: { x: number; y: number; h: number; tilt?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${h / 100}) translate(-50 -97)`}>{children}</g>
)

/** Un mur, une plinthe et un sol. */
export function Piece({ sol, haut, bas, children }: { sol: number; haut: string; bas: string; children: ReactNode }) {
  const id = useId()
  return (
    <>
      <linearGradient id={`${id}m`} x2="0" y2="1">
        <stop stopColor={haut} />
        <stop offset="1" stopColor={bas} />
      </linearGradient>
      <linearGradient id={`${id}s`} x2="0" y2="1">
        <stop stopColor="#c98f5c" />
        <stop offset="1" stopColor="#a66a3e" />
      </linearGradient>
      <rect width="800" height={sol} fill={`url(#${id}m)`} />
      <rect y={sol} width="800" height={450 - sol} fill={`url(#${id}s)`} />
      <path d={`M0 ${sol + 34} H800 M0 ${sol + 80} H800 M120 ${sol} L70 450 M330 ${sol} L310 450 M520 ${sol} L540 450 M700 ${sol} L756 450`} stroke="#8b5530" strokeWidth="2" opacity="0.45" />
      <rect y={sol - 12} width="800" height="14" fill="#fff4e0" />
      <rect y={sol} width="800" height="4" fill="#5e3418" opacity="0.3" />
      {children}
    </>
  )
}

/** Une fenêtre en arc sur la nuit, et son croissant. (x, y) : le milieu de l'appui. */
const Fenetre = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-62 0 V-86 a62 62 0 0 1 124 0 V0 Z" fill="#fff4e0" />
    <path d="M-52 -4 V-86 a52 52 0 0 1 104 0 V-4 Z" fill="#1b2560" />
    <path d="M-52 -34 h22 v-14 h24 v10 h26 v-18 h20 v14 h12 V-4 H-52 Z" fill="#3b3b7e" />
    {[[-34, -96], [-8, -120], [-30, -66], [34, -72], [4, -78]].map(([cx, cy]) => (
      <circle key={cx} cx={cx} cy={cy} r="1.8" fill="#fff" />
    ))}
    <path transform="translate(20 -98) rotate(-24) scale(0.62)" d="M8 -26 A27 27 0 1 0 8 26 A21 21 0 1 1 8 -26 Z" fill="#fff6d8" />
    <path d="M0 -138 V-4 M-52 -62 H52" stroke="#fff4e0" strokeWidth="5" />
    <rect x="-70" y="-6" width="140" height="12" rx="4" fill="#e6cfa8" />
  </g>
)

/** Une feuille de cahier. */
const Papier = ({ x, y, r = 0, s = 1, plat = 1 }: { x: number; y: number; r?: number; s?: number; plat?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * plat}) rotate(${r})`}>
    <path d="M-15 -20 H15 Q17 0 14 20 H-15 Q-13 0 -15 -20 Z" fill="#fffdf4" stroke="#d9c9a6" strokeWidth="1.4" />
    <path d="M-9 -12 H9 M-9 -5 H10 M-8 2 H9 M-8 9 H4" stroke="#7d92c4" strokeWidth="1.8" strokeLinecap="round" />
  </g>
)

const Casserole = () => (
  <g>
    <path d="M-44 -46 H44 V-6 Q44 0 36 0 H-36 Q-44 0 -44 -6 Z" fill="#8f9bb0" />
    <path d="M-44 -46 H-20 V0 H-36 Q-44 0 -44 -6 Z" fill="#c3ccda" />
    <ellipse cy="-46" rx="44" ry="9" fill="#dfe6ef" />
    <ellipse cy="-45" rx="37" ry="6" fill="#7fc4e6" />
    <path d="M44 -36 H72" stroke="#4a3428" strokeWidth="9" strokeLinecap="round" />
    <path d="M-18 -62 q-8 -12 0 -22 q8 -10 0 -22 M4 -62 q-8 -12 0 -22 q8 -10 0 -22 M26 -62 q-8 -12 0 -22 q8 -10 0 -22" stroke="#fff" strokeWidth="6" opacity="0.75" fill="none" strokeLinecap="round" />
  </g>
)

/** L'ombre d'un âne sur un mur : la seule trace du visiteur. */
const OmbreAne = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <g style={{ filter: 'brightness(0)' }} opacity="0.3">
    <Vue n="ane" x={x} y={y} h={h} />
  </g>
)

const Couloir = () => (
  <Piece sol={352} haut="#6f5a94" bas="#a98aa6">
    <Halo x={200} y={150} r={210} force={0.55} />
    <OmbreAne x={690} y={352} h={230} />
    <Pose x={470} y={372} h={330}>
      <PorteOuverte />
    </Pose>
    <Papier x={470} y={392} r={28} plat={0.6} s={1.2} />
    <Papier x={552} y={414} r={-34} plat={0.6} s={1.3} />
    <Papier x={632} y={386} r={70} plat={0.6} s={1.1} />
    <Papier x={594} y={236} r={24} />
    <Vue n="garcon-soleil" x={286} y={424} h={234} ombre={48} />
    <Vue n="fille-oasis" x={166} y={430} h={230} flip ombre={48} />
    <Vue n="ibrahim" x={74} y={436} h={188} ombre={42} />
    <Lanterne x={366} y={432} h={84} />
  </Piece>
)

/** La rue du retour : la maison tout près, la mosquée au fond. */
function Retour() {
  const id = useId()
  return (
    <Nuit lune={[400, 60]}>
      <Horizon y={206} />
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#8a7bb0" />
        <stop offset="1" stopColor="#b8948c" />
      </linearGradient>
      <Halo x={180} y={214} r={130} force={0.5} />
      <Vue n="mosquee" x={180} y={258} h={170} />
      <Toit x={300} y={196} w={90} h={62} ton="#a487a4" />
      <Toit x={0} y={210} w={72} h={48} ton="#8f7fae" />
      <path d="M0 256 H800 V450 H0 Z" fill={`url(#${id})`} />
      <path d="M150 256 L60 450 M212 256 L420 450" stroke="#fff" strokeWidth="3" opacity="0.22" />
      <Halo x={640} y={270} r={230} force={0.5} />
      <Vue n="maison" x={640} y={376} h={330} />
      <Vue n="garcon-soleil" x={300} y={426} h={190} flip ombre={40} />
      <Vue n="fille-oasis" x={196} y={430} h={186} flip ombre={40} />
      <Vue n="ibrahim" x={424} y={436} h={164} ombre={36} />
      <Lanterne x={486} y={438} h={70} />
    </Nuit>
  )
}

const Desordre = () => (
  <Piece sol={316} haut="#ffe9c6" bas="#f3cb98">
    <Fenetre x={292} y={202} s={0.98} />
    <Pose x={104} y={330} h={270}>
      <PorteOuverte fond="#3a2b57" />
    </Pose>
    <Vue n="lit" x={690} y={352} h={210} w={230} />
    <Papier x={196} y={96} r={-22} />
    <Papier x={404} y={70} r={18} />
    <Papier x={520} y={120} r={-40} s={0.9} />
    <Pose x={454} y={370} h={214}>
      <BureauCasse />
    </Pose>
    <g transform="translate(410 210) rotate(9)">
      <Papier x={24} y={24} r={82} plat={0.45} s={1.3} />
      <Papier x={24} y={18} r={96} plat={0.45} s={1.3} />
      <g transform="translate(2 -22) scale(0.42)">
        <Pierre />
      </g>
    </g>
    <Pose x={262} y={420} h={152}>
      <ChaiseCassee />
    </Pose>
    <Vue n="livre" x={654} y={420} h={64} />
    <Pose x={556} y={436} h={76}>
      <StyloCasse />
    </Pose>
    <Papier x={356} y={412} r={30} plat={0.6} s={1.2} />
    <Papier x={166} y={424} r={-52} plat={0.6} s={1.2} />
    <Papier x={742} y={402} r={64} plat={0.6} s={1.2} />
  </Piece>
)

/** La cour, devant l'écurie : le cheval, l'âne, et ce qu'ils ont laissé en chemin. */
const Suspects = () => (
  <Nuit lune={[84, 62]}>
    <Horizon y={190} />
    <Vue n="palmier" x={64} y={312} h={250} />
    <path d="M0 236 H470 V336 H0 Z" fill="#8f7598" />
    <path d="M0 228 H476 V244 H0 Z" fill="#b79bb4" />
    <path d="M0 330 H800 V450 H0 Z" fill="#a57d78" />
    <path d="M0 332 H800" stroke="#6d4a4c" strokeWidth="3" opacity="0.5" />
    <path d="M448 104 L620 44 L800 96 V350 H448 Z" fill="#7a4a30" />
    <path d="M500 96 V350 M556 96 V350 M612 96 V350 M668 96 V350 M724 96 V350 M780 96 V350" stroke="#613621" strokeWidth="4" />
    <path d="M424 100 L620 30 L800 84 V106 L620 54 L432 120 Z" fill="#9c5a34" />
    <Halo x={600} y={210} r={190} force={0.6} />
    <path d="M448 344 q90 -16 180 -4 t172 0 V356 H448 Z" fill="#e0b25a" />
    <Vue n="cheval" x={650} y={400} h={300} ombre={90} />
    <Vue n="ane" x={412} y={420} h={196} ombre={56} />
    {[[352, 428], [372, 436], [338, 440]].map(([x, y]) => (
      <ellipse key={x} cx={x} cy={y} rx="6" ry="3" fill="#6b2f18" />
    ))}
    {[[300, 372], [262, 390], [224, 376], [186, 396]].map(([x, y]) => (
      <path key={x} transform={`translate(${x} ${y}) scale(1 0.55)`} d="M-7 8 A10 10 0 1 1 7 8" stroke="#6d4a4c" strokeWidth="5" fill="none" strokeLinecap="round" />
    ))}
    <Vue n="fille-oasis" x={92} y={432} h={206} flip ombre={42} />
    <Pose x={196} y={446} h={120} tilt={-8}>
      <QamisSale />
    </Pose>
    <g transform="translate(262 378)">
      <image href={illustration('mouchoir')} width="66" height="66" />
      <path d="M18 24 q7 -6 12 1 q3 7 -5 9 q-10 1 -7 -10 Z M36 34 q8 -4 9 3 q0 7 -7 6 q-6 -2 -2 -9 Z" fill="#8a5a30" opacity="0.85" />
    </g>
    <Lanterne x={530} y={432} h={76} />
  </Nuit>
)

const Lessive = () => (
  <Piece sol={300} haut="#cfe9e2" bas="#f4e3c0">
    <path d="M0 200 H800 V288 H0 Z" fill="#fff" opacity="0.4" />
    <path d="M0 200 H800 M0 244 H800 M80 200 V288 M160 200 V288 M240 200 V288 M320 200 V288 M400 200 V288 M480 200 V288 M560 200 V288 M640 200 V288 M720 200 V288" stroke="#8fc0b8" strokeWidth="2" opacity="0.6" />
    <Fenetre x={400} y={180} s={0.86} />
    <path d="M40 60 Q200 96 330 58" stroke="#8b5530" strokeWidth="4" fill="none" />
    <Vue n="mouchoir" x={104} y={152} h={82} />
    <Vue n="qamis" x={236} y={262} h={196} />
    <rect x="560" y="232" width="200" height="120" rx="8" fill="#e9eef3" />
    <rect x="560" y="226" width="200" height="14" rx="5" fill="#5b6676" />
    <rect x="584" y="262" width="152" height="70" rx="8" fill="#39424f" />
    <rect x="594" y="272" width="132" height="50" rx="5" fill="#ffb14a" opacity="0.75" />
    <g transform="translate(636 228) scale(0.92)">
      <Casserole />
    </g>
    <ellipse cx="400" cy="432" rx="150" ry="14" fill="#3a2414" opacity="0.22" />
    <path d="M262 352 H538 L510 424 Q400 444 290 424 Z" fill="#c9803f" />
    <path d="M268 368 H532" stroke="#8b5530" strokeWidth="6" />
    <ellipse cx="400" cy="352" rx="138" ry="24" fill="#e2a35e" />
    <ellipse cx="400" cy="352" rx="124" ry="18" fill="#8fd3ee" />
    {[[310, 350, 11], [330, 342, 15], [354, 350, 12], [452, 344, 14], [476, 350, 17], [500, 352, 10], [420, 356, 9]].map(([x, y, r]) => (
      <g key={x}>
        <circle cx={x} cy={y} r={r} fill="#fff" opacity="0.88" />
        <circle cx={x! - r! * 0.3} cy={y! - r! * 0.3} r={r! * 0.25} fill="#bfe6f5" />
      </g>
    ))}
    <Vue n="garcon-soleil" x={222} y={440} h={206} flip ombre={42} />
    <Vue n="ibrahim" x={98} y={442} h={176} ombre={38} />
    <Vue n="fille-oasis" x={594} y={440} h={204} ombre={42} />
    <Vue n="lait" x={702} y={440} h={102} ombre={26} />
    <Vue n="savon" x={500} y={444} h={44} />
  </Piece>
)

const Cadre = ({ x, y, tilt, children }: { x: number; y: number; tilt: number; children: ReactNode }) => {
  const id = useId()
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <rect x="-104" y="-80" width="216" height="170" rx="8" fill="#2b1420" opacity="0.25" />
      <rect x="-110" y="-86" width="220" height="172" rx="8" fill="#a86a2c" />
      <rect x="-104" y="-80" width="208" height="160" rx="5" fill="#e0aa55" />
      <clipPath id={id}>
        <rect x="-96" y="-72" width="192" height="144" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x="-96" y="-72" width="192" height="144" fill="#f7e6c4" />
        <rect x="-60" y="-58" width="108" height="50" rx="3" fill="#b8652d" />
        <rect x="-55" y="-53" width="98" height="40" fill="#1f6f5c" />
        <rect x="-96" y="46" width="192" height="26" fill="#c98f5c" />
        {children}
      </g>
    </g>
  )
}

export const LeProfesseur = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <Robe x={x} y={y} h={h} ton="#7fb0a4" ombre="#4f8579">
    <image href={illustration('portrait-pere')} x="-31" y="-160" width="62" height="66" preserveAspectRatio="xMidYMax meet" />
  </Robe>
)

const Photos = () => (
  <Piece sol={330} haut="#5d4c86" bas="#8c73a0">
    <Fenetre x={404} y={250} s={1.4} />
    <Halo x={404} y={110} r={170} force={0.25} />
    <Vue n="lit" x={690} y={404} h={260} w={270} />
    <Tapis x={150} y={352} w={470} h={92} />
    <Cadre x={134} y={124} tilt={-4}>
      <Vue n="ibrahim" x={-44} y={96} h={124} />
      <path d="M-92 34 H2 V44 H-92 Z M-86 44 h8 v30 h-8 Z M-12 44 h8 v30 h-8 Z" fill="#8b4a22" />
      <LeProfesseur x={52} y={66} h={76} />
    </Cadre>
    <Cadre x={672} y={124} tilt={4}>
      <LImam x={-42} y={92} h={78} />
      <path d="M-92 40 H8 V50 H-92 Z M-86 50 h8 v24 h-8 Z M-6 50 h8 v24 h-8 Z" fill="#8b4a22" />
      <LeProfesseur x={56} y={66} h={76} />
    </Cadre>
    <Vue n="fille-oasis" x={300} y={430} h={206} flip ombre={42} />
    <Vue n="garcon-soleil" x={410} y={432} h={208} ombre={42} />
    <Vue n="ibrahim" x={512} y={436} h={172} ombre={38} />
    <Pose x={100} y={424} h={170}>
      <image href={illustration('chaise')} x="3" y="3" width="94" height="94" />
      <path d="M71 64 h8.5 M71.4 67.5 h8 M71.8 71 h7.4" stroke="#f1d9a4" strokeWidth="2.6" strokeLinecap="round" />
    </Pose>
  </Piece>
)

export const DECORS_04 = { couloir: Couloir, retour: Retour, desordre: Desordre, suspects: Suspects, lessive: Lessive, photos: Photos }

export const LIEUX_04: Partial<Record<keyof typeof DECORS_04, Record<string, [number, number, number, number]>>> = {
  retour: { mosquee: [4, 5, 178, 290], maison: [520, 10, 276, 340], lune: [343, 12, 58, 58] },
  desordre: { porte: [200, 4, 115, 180], stylo: [318, 374, 150, 56], chaise: [598, 186, 198, 202], bureau: [570, 65, 226, 118], livre: [4, 345, 234, 92], pierre: [484, 330, 104, 62], feuille: [598, 392, 128, 54] },
  suspects: { ane: [4, 120, 212, 322], cheval: [225, 3, 140, 185], qamis: [242, 275, 296, 170], mouchoir: [622, 325, 76, 120] },
  lessive: { mouchoir: [520, 106, 90, 132], qamis: [270, 374, 122, 74], eau: [158, 364, 108, 84], lait: [594, 206, 70, 70] },
  photos: { garcon: [175, 68, 82, 115], professeur: [260, 32, 92, 145], imam: [398, 20, 160, 208], lune: [742, 68, 54, 56], chaise: [326, 264, 185, 182] },
}
