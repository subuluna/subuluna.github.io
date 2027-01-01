/** Les lieux du chapitre 5, « La boutique de ʿAbbâs » : la devanture, le comptoir, la balance, les étagères, le goûter et les comptes. */
import { useId, type ReactNode } from 'react'
import { Vue } from './decors-01'
import { Halo } from './decors-03'
import { Cahier, Passant, Store } from './objets-05'
import { LeProfesseur } from './decors-04'
import { StyloCasse } from './objets-04'

export const Etagere = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <g>
    <rect x={x} y={y} width={w} height="12" rx="3" fill="#c9803f" />
    <rect x={x} y={y + 9} width={w} height="6" fill="#4a2814" opacity="0.45" />
  </g>
)

export const Rouleaux = ({ x, y, n = 5 }: { x: number; y: number; n?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    {['#0ea5a4', '#e0aa32', '#a8527a', '#7c5cc4', '#3f8f5a', '#d9643b'].slice(0, n).map((ton, i) => (
      <g key={ton} transform={`translate(${i * 25} 0)`}>
        <rect y="-66" width="21" height="66" rx="5" fill={ton} />
        <rect x="3" y="-66" width="5" height="66" rx="2.5" fill="#fff" opacity="0.32" />
        <ellipse cx="10.5" cy="-65" rx="10.5" ry="4" fill="#fff" opacity="0.5" />
      </g>
    ))}
  </g>
)

/** Le bois du fond, et le comptoir devant : `haut`, la hauteur de son plateau. */
function Interieur({ haut, sol = 450, fond, children }: { haut?: number; sol?: number; fond?: ReactNode; children: ReactNode }) {
  const id = useId()
  return (
    <>
      <linearGradient id={`${id}m`} x2="0" y2="1">
        <stop stopColor="#8b4f28" />
        <stop offset="1" stopColor="#b5703a" />
      </linearGradient>
      <linearGradient id={`${id}c`} x2="0" y2="1">
        <stop stopColor="#9c5a2c" />
        <stop offset="1" stopColor="#6d3a1c" />
      </linearGradient>
      <rect width="800" height="450" fill={`url(#${id}m)`} />
      <path d="M100 0 V450 M200 0 V450 M300 0 V450 M400 0 V450 M500 0 V450 M600 0 V450 M700 0 V450" stroke="#6d3a1c" strokeWidth="3" opacity="0.35" />
      <Halo x={400} y={120} r={380} force={0.5} />
      {sol < 450 && (
        <>
          <rect y={sol} width="800" height={450 - sol} fill="#d8a56c" />
          <path d={`M0 ${sol + 40} H800 M110 ${sol} L60 450 M290 ${sol} L270 450 M510 ${sol} L530 450 M690 ${sol} L740 450`} stroke="#a8713c" strokeWidth="2" opacity="0.6" />
          <rect y={sol} width="800" height="5" fill="#4a2814" opacity="0.35" />
        </>
      )}
      {fond}
      {haut !== undefined && (
        <>
          <rect y={haut} width="800" height={450 - haut} fill={`url(#${id}c)`} />
          <rect y={haut - 8} width="800" height="22" rx="4" fill="#e2a35e" />
          <rect y={haut - 8} width="800" height="6" rx="3" fill="#fff" opacity="0.3" />
          <rect y={haut + 14} width="800" height="7" fill="#3a1d0c" opacity="0.35" />
        </>
      )}
      {children}
    </>
  )
}

const Petit = ({ x, y, h, tilt = 0, children }: { x: number; y: number; h: number; tilt?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${h / 100}) translate(-50 -94)`}>{children}</g>
)

/** La rue, un matin de soleil. */
export function Matin() {
  const id = useId()
  return (
    <>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#8fd0f2" />
        <stop offset="1" stopColor="#fff0d2" />
      </linearGradient>
      <rect width="800" height="392" fill={`url(#${id})`} />
      <Halo x={76} y={66} r={120} force={0.7} />
      <Vue n="soleil" x={76} y={112} h={92} />
      <path d="M0 262 h48 v-24 h70 v18 h64 v-30 h76 v26 h80 V392 H0 Z" fill="#f0cf9f" />
      <Vue n="mosquee" x={196} y={300} h={196} />
      <Vue n="palmier" x={36} y={352} h={232} />
      <path d="M0 296 H330 V392 H0 Z" fill="#ecc793" />
      <path d="M0 290 H330 V302 H0 Z" fill="#fbe3bd" />
      <rect y="380" width="800" height="70" fill="#d9ae78" />
    </>
  )
}

/** La boutique vue de la rue, sans personne. */
export const Etal = () => (
  <>
    <rect x="318" y="104" width="470" height="288" rx="8" fill="#a9632f" />
    <rect x="340" y="156" width="296" height="138" fill="#4a2814" />
    <Etagere x={340} y={216} w={296} />
    <Rouleaux x={350} y={216} n={6} />
    <Vue n="miel" x={532} y={218} h={48} />
    <Vue n="savon" x={584} y={218} h={36} />
    <Vue n="the" x={616} y={218} h={34} />
    <Vue n="pain" x={390} y={292} h={52} />
    <Vue n="sucre" x={466} y={290} h={48} />
    <Vue n="olives" x={540} y={292} h={52} />
    <Vue n="fromage" x={602} y={290} h={46} />
    <path d="M664 392 V198 a48 48 0 0 1 96 0 V392 Z" fill="#6d3a1c" />
    <path d="M672 392 V200 a40 40 0 0 1 80 0 V392 Z" fill="#ffd98f" />
    <path d="M330 294 H648 V310 H330 Z" fill="#e2a35e" />
    <path d="M338 310 H640 V392 H338 Z" fill="#8b4a22" />
    <g transform="translate(300 90)">
      <Store w={500} h={58} n={12} />
    </g>
    <path d="M0 392 H800 V450 H0 Z" fill="#e3bd87" />
    {[[372, 'pomme'], [460, 'abricots'], [548, 'raisin']].map(([x, n]) => (
      <g key={n}>
        <path d={`M${Number(x) - 40} 372 h80 l-7 44 h-66 Z`} fill="#c9803f" />
        <path d={`M${Number(x) - 37} 388 h74 M${Number(x) - 35} 402 h70`} stroke="#8b4a22" strokeWidth="3" />
        <Vue n={String(n)} x={Number(x) - 18} y={382} h={48} />
        <Vue n={String(n)} x={Number(x) + 18} y={382} h={48} />
      </g>
    ))}
  </>
)

const Devanture = () => (
  <>
    <Matin />
    <Etal />
    <Passant qui="abbas" x={712} y={432} s={0.92} />
    <Vue n="fille-oasis" x={90} y={440} h={212} flip ombre={44} />
    <Vue n="garcon-soleil" x={186} y={440} h={214} flip ombre={44} />
    <Vue n="ibrahim" x={274} y={444} h={174} ombre={38} />
  </>
)

const Comptoir = () => (
  <Interieur
    haut={330}
    fond={
      <>
        <Etagere x={20} y={104} w={350} />
        <Etagere x={20} y={204} w={350} />
        <Etagere x={470} y={104} w={310} />
        <Rouleaux x={36} y={104} n={6} />
        <Vue n="olives" x={228} y={106} h={62} />
        <Vue n="fromage" x={300} y={106} h={62} />
        <Vue n="miel" x={64} y={206} h={72} />
        <Vue n="pain" x={150} y={208} h={70} />
        <Vue n="savon" x={236} y={206} h={52} />
        <Vue n="sucre" x={318} y={206} h={64} />
        <Rouleaux x={484} y={104} n={4} />
        <Vue n="bananes" x={628} y={106} h={68} />
        <Vue n="figues" x={712} y={106} h={66} />
        <Passant qui="abbas" x={430} y={448} s={1.16} />
      </>
    }
  >
    <Vue n="pomme" x={70} y={332} h={64} />
    <Vue n="pomme" x={116} y={336} h={60} flip />
    <Vue n="the" x={576} y={332} h={56} />
    <LeProfesseur x={694} y={520} h={206} />
    <Vue n="layla" x={204} y={452} h={164} />
    <Vue n="yusuf" x={330} y={452} h={160} />
  </Interieur>
)

/** La vieille balance : le coq l'emporte du côté du soleil. */
const LaBalance = () => (
  <Interieur
    haut={356}
    fond={
      <>
        <Etagere x={0} y={80} w={210} />
        <Etagere x={590} y={80} w={210} />
        <Rouleaux x={16} y={80} n={6} />
        <Vue n="miel" x={640} y={82} h={62} />
        <Vue n="olives" x={726} y={82} h={60} />
        <Passant qui="abbas" x={404} y={520} s={1.3} />
      </>
    }
  >
    <path d="M322 352 H486 Q480 332 440 330 H368 Q328 332 322 352 Z" fill="#b98a3a" />
    <path d="M396 332 V116 H412 V332 Z" fill="#d9a948" />
    <circle cx="404" cy="112" r="14" fill="#f1c566" />
    <g transform="translate(404 128)">
      <path d="M-234 44 L0 -8 L234 -44 L234 -34 L0 8 L-234 54 Z" fill="#f1c566" />
      <circle r="11" fill="#b98a3a" />
    </g>
    <path d="M170 178 L92 300 M170 178 L248 300 M638 90 L560 212 M638 90 L716 212" stroke="#b98a3a" strokeWidth="4" />
    <Halo x={118} y={262} r={90} force={0.8} />
    <Vue n="soleil" x={122} y={304} h={92} />
    <Vue n="coq" x={204} y={306} h={170} />
    <path d="M78 298 H262 Q250 336 170 338 Q90 336 78 298 Z" fill="#e2b04a" />
    <path d="M78 298 H262 L258 308 H82 Z" fill="#fff" opacity="0.35" />
    <Vue n="lune" x={638} y={216} h={96} />
    <path d="M546 210 H730 Q718 248 638 250 Q558 248 546 210 Z" fill="#c9ced8" />
    <path d="M546 210 H730 L726 220 H550 Z" fill="#fff" opacity="0.5" />
    <Vue n="layla" x={564} y={452} h={150} />
    <Vue n="ibrahim" x={704} y={540} h={236} />
  </Interieur>
)

const Etageres = () => (
  <Interieur
    sol={372}
    fond={
      <>
        <Etagere x={30} y={92} w={330} />
        <Etagere x={30} y={190} w={330} />
        <Etagere x={30} y={288} w={330} />
        <Halo x={302} y={52} r={80} force={0.9} />
        <Petit x={302} y={92} h={78}>
          <Cahier />
        </Petit>
        <Rouleaux x={44} y={92} n={6} />
        <Petit x={74} y={190} h={74}>
          <Cahier ton="#3c86c8" ombre="#275f96" etoile={false} />
        </Petit>
        <Vue n="miel" x={162} y={192} h={74} />
        <Vue n="pain" x={250} y={194} h={70} />
        <Vue n="savon" x={326} y={192} h={50} />
        <Vue n="sucre" x={80} y={290} h={66} />
        <Vue n="olives" x={170} y={290} h={68} />
        <Vue n="fromage" x={256} y={290} h={64} />
        <Vue n="the" x={328} y={290} h={56} />
        <rect x="612" y="70" width="150" height="304" rx="8" fill="#6d3a1c" />
        <rect x="624" y="82" width="126" height="292" rx="4" fill="#ffe3a6" />
      </>
    }
  >
    <Vue n="fille-oasis" x={136} y={438} h={214} flip ombre={44} />
    <Vue n="ibrahim" x={244} y={442} h={178} ombre={38} />
    <Passant qui="hamid" x={452} y={440} s={1.26} flip />
    <Passant qui="ahmad" x={612} y={440} s={0.92} />
    <g transform="translate(613 291)">
      <ellipse cx="-1" cy="-29" rx="5" ry="3.6" fill="#e0483f" opacity="0.8" />
      <path d="M8 6 L22 3 L27 44 L13 47 Z" fill="#d79a24" />
      <path d="M-24 -8 Q0 6 24 -8 Q29 2 23 9 Q0 20 -23 9 Q-29 2 -24 -8 Z" fill="#e8b23a" />
      <path d="M-20 3 Q0 13 20 3" stroke="#fff" strokeWidth="2.4" opacity="0.5" fill="none" />
    </g>
  </Interieur>
)

const Gouter = () => (
  <Interieur
    haut={340}
    fond={
      <>
        <Etagere x={0} y={96} w={800} />
        <Rouleaux x={24} y={96} n={6} />
        <Vue n="miel" x={236} y={98} h={70} />
        <Vue n="bananes" x={330} y={98} h={70} />
        <Vue n="figues" x={426} y={98} h={66} />
        <Vue n="pain" x={522} y={100} h={70} />
        <Vue n="olives" x={616} y={98} h={66} />
        <Vue n="raisin" x={708} y={98} h={70} />
        <Vue n="yusuf" x={210} y={340} h={206} />
        <Passant qui="abbas" x={400} y={474} s={1.12} />
        <Vue n="ibrahim" x={596} y={462} h={270} />
      </>
    }
  >
    <ellipse cx="400" cy="414" rx="212" ry="28" fill="#7a4a1c" opacity="0.5" />
    <ellipse cx="400" cy="406" rx="212" ry="28" fill="#f1c566" />
    <ellipse cx="400" cy="405" rx="190" ry="21" fill="#d79f3c" />
    <Vue n="the" x={256} y={412} h={76} />
    <Vue n="sucre" x={352} y={416} h={78} />
    <Vue n="pomme" x={452} y={416} h={86} />
    <Vue n="the" x={544} y={412} h={76} />
    <Vue n="savon" x={84} y={420} h={66} />
    <Vue n="dattes" x={714} y={424} h={74} />
  </Interieur>
)

const Comptes = () => (
  <Interieur
    haut={318}
    fond={
      <>
        <Etagere x={0} y={90} w={300} />
        <Etagere x={500} y={90} w={300} />
        <Rouleaux x={24} y={90} n={6} />
        <Vue n="olives" x={236} y={92} h={64} />
        <Vue n="miel" x={552} y={92} h={68} />
        <Vue n="bananes" x={646} y={92} h={68} />
        <Vue n="pain" x={740} y={94} h={66} />
        <Vue n="coq" x={98} y={320} h={150} />
        <Passant qui="abbas" x={404} y={462} s={1.2} />
      </>
    }
  >
    <g transform="translate(392 356)">
      <path d="M0 -40 Q-62 -58 -122 -44 L-140 16 Q-70 2 0 22 Z" fill="#fffdf4" />
      <path d="M0 -40 Q62 -58 122 -44 L140 16 Q70 2 0 22 Z" fill="#f8efdc" />
      <path d="M-140 16 Q-70 2 0 22 Q70 2 140 16 L142 26 Q70 12 0 32 Q-70 12 -142 26 Z" fill="#1f6f5c" />
      <path d="M0 -40 V22" stroke="#d8c6a6" strokeWidth="3" />
      <path d="M22 -26 Q64 -38 106 -30" stroke="#26346f" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </g>
    <Vue n="stylo" x={530} y={352} h={74} />
    <Petit x={222} y={356} h={56}>
      <StyloCasse />
    </Petit>
    <Vue n="dattes" x={700} y={338} h={70} />
    <Petit x={612} y={336} h={76} tilt={6}>
      <Cahier />
    </Petit>
    <Vue n="yusuf" x={560} y={456} h={118} />
    <Vue n="layla" x={690} y={456} h={118} />
    <Vue n="ibrahim" x={112} y={540} h={220} />
  </Interieur>
)

export const DECORS_05 = { devanture: Devanture, comptoir: Comptoir, balance: LaBalance, etageres: Etageres, gouter: Gouter, comptes: Comptes }

export const LIEUX_05: Partial<Record<keyof typeof DECORS_05, Record<string, [number, number, number, number]>>> = {
  comptoir: { miel: [30, 310, 102, 135], pain: [157, 360, 162, 84], savon: [334, 380, 115, 62], sucre: [458, 340, 118, 94], pomme: [592, 310, 168, 125], commercant: [300, 62, 240, 265], homme: [650, 32, 146, 275] },
  balance: { soleil: [334, 285, 98, 106], coq: [666, 208, 130, 235], lune: [553, 283, 102, 108], commercant: [410, 15, 205, 195] },
  etageres: { cahier: [596, 20, 112, 138], etoile: [620, 48, 58, 58], miel: [502, 210, 150, 98], pain: [656, 216, 140, 92], savon: [480, 364, 130, 84], sucre: [614, 330, 170, 118], medecin: [4, 74, 152, 370], etudiant: [160, 80, 150, 365] },
  gouter: { sucre: [280, 246, 108, 148], pomme: [108, 308, 184, 92], savon: [204, 402, 136, 46], miel: [524, 332, 100, 116], pain: [628, 300, 98, 112], commercant: [560, 5, 190, 290] },
  comptes: { livre: [212, 362, 378, 84], stylo: [313, 264, 76, 110], dattes: [42, 398, 166, 50], cahier: [594, 380, 172, 68], commercant: [335, 78, 170, 184], coq: [184, 2, 118, 106], garcon: [6, 120, 202, 270] },
}
