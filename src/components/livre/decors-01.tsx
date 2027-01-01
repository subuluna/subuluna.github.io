/** Les lieux du chapitre 1, « Le départ » : l'aéroport, le café, la photo de Karîm, la porte 17 et l'avion. Les personnages et les objets sont ceux de `assets/illustrations`. */
import { useId, type ReactNode } from 'react'
import { illustration } from '../Illustration'

/** Une illustration posée au sol : (x, y) est le milieu de ses pieds. */
export const Vue = ({ n, x, y, h, w = h, flip = false, ombre = 0 }: { n: string; x: number; y: number; h: number; w?: number; flip?: boolean; ombre?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    {ombre > 0 && <ellipse cx="0" cy="-3" rx={ombre} ry={ombre * 0.16} fill="#3a2414" opacity="0.24" />}
    <g transform={flip ? 'scale(-1 1)' : undefined}>
      <image href={illustration(n)} x={-w / 2} y={-h} width={w} height={h} preserveAspectRatio="xMidYMax meet" />
    </g>
  </g>
)

/** Jaddî jusqu'à la taille, pris dans son portrait en pied, sans l'enfant qu'il tient par la main. `y` : où la table ou le bord de l'image le coupe. */
export const Jaddi = ({ x, y, h }: { x: number; y: number; h: number }) => {
  const id = useId()
  return (
    <g transform={`translate(${x - h * 0.4} ${y - h * 0.53})`}>
      <clipPath id={id}>
        <path d={`M0 0 H${h * 0.58} V${h * 0.53} H0 Z`} />
      </clipPath>
      <image href={illustration('grandpere')} width={h} height={h} clipPath={`url(#${id})`} />
    </g>
  )
}

const Valise = ({ x, y, s = 1, tons }: { x: number; y: number; s?: number; tons: [string, string] }) => {
  const id = useId()
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <linearGradient id={id} x2="1" y2="1">
        <stop stopColor={tons[0]} />
        <stop offset="1" stopColor={tons[1]} />
      </linearGradient>
      <ellipse cy="1" rx="36" ry="6" fill="#3a2414" opacity="0.24" />
      <path d="M-12 -84 V-112 q0 -6 6 -6 H6 q6 0 6 6 V-84" stroke="#8b8f96" strokeWidth="4" fill="none" />
      <rect x="-29" y="-88" width="58" height="82" rx="11" fill={`url(#${id})`} />
      <path d="M-15 -78 V-16 M0 -78 V-16 M15 -78 V-16" stroke="#fff" strokeWidth="3" opacity="0.24" strokeLinecap="round" />
      <path d="M-24 -78 Q-22 -84 -14 -84 H12" stroke="#fff" strokeWidth="3" opacity="0.55" fill="none" strokeLinecap="round" />
      <circle cx="-19" cy="-3" r="5" fill="#3b3b42" />
      <circle cx="19" cy="-3" r="5" fill="#3b3b42" />
    </g>
  )
}

/** Le grand tableau des départs ; la ligne de Médine est allumée. */
const Tableau = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fontFamily="var(--font-display)" fontWeight="600">
    <path d="M40 -60 V4 M200 -60 V4" stroke="#8d7a68" strokeWidth="5" />
    <rect width="240" height="112" rx="12" fill="#1d2b45" />
    <rect x="3" y="3" width="234" height="106" rx="10" fill="none" stroke="#51658c" strokeWidth="2" />
    {['Lisbonne', 'Médine', 'Dakar'].map((ville, i) => (
      <g key={ville} transform={`translate(0 ${i * 32 + 9})`} fill={i === 1 ? '#2a1a00' : '#c6d3ea'} fontSize="18">
        <rect x="9" width="222" height="29" rx="6" fill={i === 1 ? '#ffc94d' : '#2a3b5c'} />
        <text x="20" y="21">{ville}</text>
        <text x="220" y="21" textAnchor="end">{['4', 'Porte 17', '9'][i]}</text>
      </g>
    ))}
  </g>
)

const Montants = ({ xs, y1, y2 }: { xs: number[]; y1: number; y2: number }) => (
  <>
    {xs.map((x) => (
      <g key={x}>
        <rect x={x - 5} y={y1} width="10" height={y2 - y1} fill="#e9dcc8" />
        <rect x={x + 3} y={y1} width="3" height={y2 - y1} fill="#b7a28a" />
      </g>
    ))}
  </>
)

/** Le hall : une grande baie vitrée sur la piste, un sol qui brille. */
function Hall({ children, nuit = false }: { children: ReactNode; nuit?: boolean }) {
  const id = useId()
  return (
    <>
      <defs>
        <linearGradient id={`${id}s`} x2="0" y2="1">
          <stop stopColor={nuit ? '#7d6aa8' : '#8fcdf0'} />
          <stop offset="1" stopColor={nuit ? '#ffb98a' : '#fff1d6'} />
        </linearGradient>
        <linearGradient id={`${id}g`} x2="0" y2="1">
          <stop stopColor="#f3e2c8" />
          <stop offset="1" stopColor="#c99f73" />
        </linearGradient>
        <linearGradient id={`${id}m`} x2="0" y2="1">
          <stop stopColor="#fff8ec" />
          <stop offset="1" stopColor="#f2ddbe" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill={`url(#${id}m)`} />
      <rect y="44" width="800" height="262" fill={`url(#${id}s)`} />
      <Vue n="nuage" x={330} y={132} h={74} w={110} />
      <Vue n="nuage" x={712} y={118} h={58} w={90} />
      <path d="M0 262 Q200 246 420 258 T800 252 V306 H0 Z" fill="#9db98a" />
      <rect y="272" width="800" height="34" fill="#b9b4ad" />
      <path d="M0 290 H800" stroke="#fff" strokeWidth="3" strokeDasharray="30 22" opacity="0.85" />
      <Vue n="avion" x={520} y={304} h={150} w={230} />
      <Montants xs={[4, 204, 404, 604, 798]} y1={44} y2={306} />
      <rect y="38" width="800" height="9" fill="#d9c5a8" />
      <rect y="304" width="800" height="13" fill="#e6d3b7" />
      <rect y="315" width="800" height="135" fill={`url(#${id}g)`} />
      <path d="M0 318 H800" stroke="#a5835c" strokeWidth="2" opacity="0.5" />
      <path d="M100 318 L20 450 M250 318 L210 450 M400 318 V450 M550 318 L590 450 M700 318 L780 450 M0 352 H800 M0 398 H800" stroke="#fff" strokeWidth="2" opacity="0.4" />
      <path d="M430 318 H595 L640 450 H410 Z" fill="#fff" opacity="0.15" />
      {children}
    </>
  )
}

/** Deux battants de verre, sous leur numéro. `ecart` : de combien ils ont glissé. */
const PorteVitree = ({ x, y, ecart = 0, numero }: { x: number; y: number; ecart?: number; numero: string }) => (
  <g transform={`translate(${x} ${y})`} fontFamily="var(--font-display)" fontWeight="600">
    <rect x="-94" y="-262" width="188" height="264" rx="8" fill="#e8d6ba" />
    <rect x="-80" y="-206" width="160" height="206" fill={ecart ? '#fff3cf' : '#dcecf0'} />
    {[-1, 1].map((side) => (
      <g key={side} transform={`translate(${side * ecart} 0)`}>
        <rect x={side < 0 ? -80 : 1} y="-206" width="79" height="206" fill="#a9d8e4" opacity="0.72" />
        <path d={side < 0 ? 'M-68 -40 L-22 -190' : 'M14 -40 L60 -190'} stroke="#fff" strokeWidth="10" opacity="0.4" />
        <rect x={side < 0 ? -78 : 3} y="-204" width="75" height="202" fill="none" stroke="#5f7f8c" strokeWidth="5" />
        <rect x={side < 0 ? -18 : 11} y="-118" width="6" height="40" rx="3" fill="#3f5a66" />
      </g>
    ))}
    <rect x="-94" y="-262" width="188" height="50" rx="8" fill="#0b7a79" />
    <text y="-228" textAnchor="middle" fontSize="28" fill="#fff">
      {numero}
    </text>
  </g>
)

const Depart = () => (
  <Hall>
    <Tableau x={36} y={34} s={0.9} />
    <Vue n="grandpere" x={318} y={430} h={312} ombre={96} />
    <Vue n="fille-oasis" x={530} y={428} h={232} ombre={52} />
    <Valise x={650} y={424} tons={['#3fa6b8', '#176074']} />
    <Valise x={724} y={434} s={0.86} tons={['#f0915b', '#b4472c']} />
  </Hall>
)

const HallDesPortes = () => (
  <Hall>
    <Tableau x={36} y={30} />
    <PorteVitree x={680} y={330} numero="Porte 17" />
    <Vue n="garcon-soleil" x={388} y={436} h={208} flip ombre={46} />
    <Vue n="fille-oasis" x={512} y={438} h={206} flip ombre={46} />
    <Jaddi x={170} y={452} h={560} />
    <g transform="translate(262 384) rotate(-6)">
      <path d="M-46 -34 H44 V36 H-46 Z" fill="#fffdf6" stroke="#dccdb2" strokeWidth="2" />
      <g fontFamily="Amiri, serif" fontSize="17" fill="#2b2118" textAnchor="middle">
        <text y="-14">الْبَابُ</text>
        <text y="8">الْبَابَ</text>
        <text y="30">الْبَابِ</text>
      </g>
    </g>
  </Hall>
)

/** Le café : le cahier ouvert, ses deux dessins, le verre de lait. */
function Cafe() {
  const id = useId()
  return (
    <>
      <defs>
        <linearGradient id={`${id}m`} x2="0" y2="1">
          <stop stopColor="#f7dfbb" />
          <stop offset="1" stopColor="#e9b985" />
        </linearGradient>
        <linearGradient id={`${id}t`} x2="0" y2="1">
          <stop stopColor="#c98752" />
          <stop offset="1" stopColor="#8f5430" />
        </linearGradient>
        <radialGradient id={`${id}l`}>
          <stop stopColor="#fff6d2" />
          <stop offset="1" stopColor="#fff6d2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill={`url(#${id}m)`} />
      <path d="M0 158 H800" stroke="#c58f5e" strokeWidth="9" />
      {[60, 118, 176, 610, 668, 726].map((x, i) => (
        <g key={x} transform={`translate(${x} 154)`}>
          <path d="M-16 -36 H16 L12 0 H-12 Z" fill={['#0ea5a4', '#fffaf0', '#e2674a'][i % 3]} />
          <path d="M16 -28 q14 2 10 14 q-3 7 -12 6" stroke={['#0ea5a4', '#fffaf0', '#e2674a'][i % 3]} strokeWidth="5" fill="none" />
        </g>
      ))}
      {[250, 540].map((x) => (
        <g key={x}>
          <path d={`M${x} 0 V34`} stroke="#6b4a2f" strokeWidth="4" />
          <circle cx={x} cy="62" r="100" fill={`url(#${id}l)`} opacity="0.8" />
          <path d={`M${x - 34} 62 Q${x - 30} 32 ${x} 32 Q${x + 30} 32 ${x + 34} 62 Z`} fill="#0b7a79" />
          <ellipse cx={x} cy="62" rx="34" ry="6" fill="#fff3c4" />
        </g>
      ))}
      <Vue n="layla" x={172} y={322} h={218} />
      <Vue n="yusuf" x={630} y={322} h={214} />
      <Jaddi x={400} y={318} h={450} />
      <path d="M0 306 H800 V450 H0 Z" fill={`url(#${id}t)`} />
      <path d="M0 308 H800" stroke="#f0be8a" strokeWidth="5" opacity="0.8" />
      <path d="M0 352 Q300 340 800 356 M0 408 Q400 398 800 412" stroke="#6e3d20" strokeWidth="2" fill="none" opacity="0.32" />
      <ellipse cx="386" cy="432" rx="206" ry="13" fill="#3a1f0e" opacity="0.32" />
      <path d="M386 330 Q290 308 196 328 L176 428 Q290 408 386 428 Q482 408 596 428 L576 328 Q482 308 386 330 Z" fill="#fffdf4" stroke="#0b7a79" strokeWidth="6" strokeLinejoin="round" />
      <path d="M386 332 V426" stroke="#d7c8aa" strokeWidth="4" />
      <path d="M214 410 Q290 396 366 410 M406 410 Q480 396 556 410" stroke="#8cc3e8" strokeWidth="3" fill="none" />
      <Vue n="ane" x={284} y={402} h={78} w={96} />
      <Vue n="elephant" x={484} y={402} h={78} w={96} />
      <ellipse cx="680" cy="405" rx="46" ry="8" fill="#3a1f0e" opacity="0.3" />
      <Vue n="lait" x={680} y={408} h={118} w={100} />
      <g transform="translate(84 408)">
        <ellipse cy="0" rx="34" ry="6" fill="#3a1f0e" opacity="0.3" />
        <rect x="-24" y="-82" width="48" height="82" rx="8" fill="#b8323f" />
        <rect x="-16" y="-78" width="7" height="72" rx="3.5" fill="#fff" opacity="0.35" />
        <rect x="-25" y="-28" width="50" height="8" fill="#e8d5b0" />
        <path d="M-20 -82 V-102 q0 -5 5 -5 H15 q5 0 5 5 V-82 Z" fill="#d7dbe0" />
      </g>
    </>
  )
}

/** Le téléphone de Jaddî : la maison de Karîm, sa mère devant la porte, et l'âne. */
function Photo() {
  const id = useId()
  return (
    <>
      <defs>
        <linearGradient id={`${id}f`} x2="1" y2="1">
          <stop stopColor="#f6dcb6" />
          <stop offset="1" stopColor="#dda56e" />
        </linearGradient>
        <linearGradient id={`${id}c`} x2="0" y2="1">
          <stop stopColor="#7cc6f0" />
          <stop offset="1" stopColor="#ffeccb" />
        </linearGradient>
        <linearGradient id={`${id}r`} x2="1">
          <stop stopColor="#a873bd" />
          <stop offset="1" stopColor="#6d417f" />
        </linearGradient>
        <clipPath id={`${id}e`}>
          <rect x="92" y="38" width="616" height="350" rx="20" />
        </clipPath>
      </defs>
      <rect width="800" height="450" fill={`url(#${id}f)`} />
      <rect x="64" y="22" width="684" height="392" rx="44" fill="#5b3416" opacity="0.25" />
      <rect x="58" y="14" width="684" height="398" rx="44" fill="#26262e" />
      <rect x="61" y="17" width="678" height="392" rx="41" fill="none" stroke="#6c6c78" strokeWidth="2" />
      <circle cx="75" cy="213" r="5" fill="#4d4d59" />
      <g clipPath={`url(#${id}e)`}>
        <rect x="92" y="38" width="616" height="350" fill={`url(#${id}c)`} />
        <Vue n="nuage" x={210} y={120} h={64} w={100} />
        <Vue n="soleil" x={640} y={118} h={66} />
        <path d="M92 306 Q240 280 410 300 T708 290 V388 H92 Z" fill="#e7c08a" />
        <path d="M92 344 Q300 326 708 348 V388 H92 Z" fill="#d5a566" />
        <Vue n="palmier" x={168} y={346} h={210} ombre={44} />
        <Vue n="maison" x={376} y={352} h={266} w={280} ombre={120} />
        <Vue n="ane" x={612} y={372} h={146} w={170} ombre={62} />
        <g transform="translate(494 366)">
          <ellipse cy="-2" rx="30" ry="5" fill="#3a2414" opacity="0.24" />
          <path d="M-27 0 Q-29 -58 -13 -76 H13 Q29 -58 27 0 Z" fill={`url(#${id}r)`} />
          <path d="M0 -74 V-2" stroke="#e6c78a" strokeWidth="3" />
          <path d="M14 -66 Q36 -76 38 -98" stroke="#8a5aa0" strokeWidth="11" fill="none" strokeLinecap="round" />
          <circle cx="38" cy="-104" r="6.5" fill="#eab48c" />
          <image href={illustration('portrait-mere')} x="-29" y="-128" width="58" height="62" />
        </g>
      </g>
    </>
  )
}

/** La porte 17 est ouverte ; Jaddî reste de ce côté. */
const Porte17 = () => (
  <Hall nuit>
    <PorteVitree x={612} y={336} ecart={62} numero="Porte 17" />
    <Vue n="garcon-soleil" x={566} y={420} h={186} ombre={42} />
    <Vue n="fille-oasis" x={664} y={424} h={190} ombre={42} />
    <Jaddi x={180} y={452} h={640} />
  </Hall>
)

/** La cabine, la nuit : la lune et les nuages par les hublots, la serviette dépliée sur la tablette. */
function Hublot() {
  const id = useId()
  return (
    <>
      <defs>
        <linearGradient id={`${id}p`} x2="0" y2="1">
          <stop stopColor="#5a628c" />
          <stop offset="1" stopColor="#363c62" />
        </linearGradient>
        <linearGradient id={`${id}n`} x2="0" y2="1">
          <stop stopColor="#0f1a45" />
          <stop offset="1" stopColor="#4a5da5" />
        </linearGradient>
        <linearGradient id={`${id}d`} x2="0" y2="1">
          <stop stopColor="#2f7f96" />
          <stop offset="1" stopColor="#184b60" />
        </linearGradient>
        <linearGradient id={`${id}c`} x2="0" y2="1">
          <stop stopColor="#ee945f" />
          <stop offset="1" stopColor="#b3502f" />
        </linearGradient>
        <radialGradient id={`${id}l`}>
          <stop stopColor="#ffe9ae" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffe9ae" stopOpacity="0" />
        </radialGradient>
        {[400, 640].map((x) => (
          <clipPath key={x} id={`${id}${x}`}>
            <rect x={x - 74} y="46" width="148" height="186" rx="66" />
          </clipPath>
        ))}
      </defs>
      <rect width="800" height="450" fill={`url(#${id}p)`} />
      <path d="M0 0 H800 V22 Q400 34 0 22 Z" fill="#7a83ae" />
      {[400, 640].map((x, i) => (
        <g key={x}>
          <rect x={x - 88} y="32" width="176" height="214" rx="80" fill="#a3abce" />
          <rect x={x - 80} y="40" width="160" height="198" rx="72" fill="#6a739f" />
          <g clipPath={`url(#${id}${x})`}>
            <rect x={x - 74} y="46" width="148" height="186" fill={`url(#${id}n)`} />
            {[[-40, 74], [30, 66], [8, 104], [-54, 118], [52, 128]].map(([a, b], j) => (
              <circle key={j} cx={x + a!} cy={b! + i * 6} r={j % 2 ? 1.8 : 2.6} fill="#fff" />
            ))}
            {i === 0 && <Vue n="lune" x={x + 4} y={158} h={84} />}
            <Vue n="nuage" x={x - 34} y={254} h={86} w={128} />
            <Vue n="nuage" x={x + 48} y={262} h={82} w={126} />
          </g>
        </g>
      ))}
      <circle cx="180" cy="150" r="190" fill={`url(#${id}l)`} />
      <path d="M44 450 V146 Q48 96 104 96 H252 Q306 96 310 146 V450 Z" fill={`url(#${id}d)`} />
      <path d="M560 450 V262 Q564 214 616 214 H752 Q800 216 800 262 V450 Z" fill={`url(#${id}d)`} />
      <path d="M66 140 Q70 116 104 114 H240" stroke="#7fc4d4" strokeWidth="4" fill="none" opacity="0.7" strokeLinecap="round" />
      <Vue n="layla" x={180} y={390} h={260} />
      <g transform="rotate(12 684 330)">
        <image href={illustration('yusuf')} x="588" y="190" width="196" height="196" />
      </g>
      {/* La couverture remontée jusqu'au nez : il dort. */}
      <path d="M572 450 V306 Q606 274 654 264 Q706 258 756 280 Q794 296 800 318 V450 Z" fill={`url(#${id}c)`} />
      <path d="M586 322 Q664 278 796 336 M582 366 Q680 328 800 378 M584 410 Q690 376 800 420" stroke="#ffd0a6" strokeWidth="4" fill="none" opacity="0.7" />
      <path d="M36 378 H548 Q560 378 560 392 V404 H36 Z" fill="#d8dcea" />
      <path d="M36 404 H560 V416 H36 Z" fill="#8f97b8" />
      <g transform="translate(364 352)">
        <path d="M-112 30 L-96 -28 H98 L116 30 Z" fill="#fffdf6" stroke="#d9ccb0" strokeWidth="2" />
        <path d="M0 -28 V30" stroke="#e9dfc8" strokeWidth="2" />
        <text y="11" textAnchor="middle" fontFamily="Amiri, serif" fontSize="27" fill="#2b2118">
          حَمَلَ حِمَارُ كَرِيمٍ تَمْرًا
        </text>
      </g>
      <Vue n="dattes" x={512} y={386} h={62} w={80} />
    </>
  )
}

const Oasis = () => <image href={illustration('decor-oasis')} width="800" height="450" preserveAspectRatio="xMidYMid slice" />

export const DECORS_01 = { depart: Depart, hall: HallDesPortes, cafe: Cafe, photo: Photo, porte17: Porte17, hublot: Hublot, oasis: Oasis }

export const LIEUX_01: Partial<Record<keyof typeof DECORS_01, Record<string, [number, number, number, number]>>> = {
  hall: { avion: [33, 45, 285, 135], porte: [505, 4, 245, 126] },
  cafe: { ane: [190, 320, 175, 128], elephant: [405, 320, 195, 128], lait: [30, 292, 84, 150] },
  photo: { maison: [262, 178, 262, 264], mere: [393, 258, 125, 150], ane: [548, 262, 142, 165] },
  porte17: { porte: [165, 2, 395, 236], avion: [222, 114, 175, 125] },
  hublot: { lune: [622, 17, 102, 102], nuage: [588, 133, 160, 98], dattes: [578, 378, 132, 70] },
}
