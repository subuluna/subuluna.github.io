import { illustration } from '../Illustration'
/** Les lieux de l'histoire, sur 800 × 450. Une chose qui a un nom arabe y a sa place dans `LIEUX`, pour qu'on puisse la toucher. */
import type { ReactNode } from 'react'
import { Bird, Cloud, Palm } from '../scenes/parts'
import { DECORS_01, LIEUX_01 } from './decors-01'
import { DECORS_03, LIEUX_03 } from './decors-03'
import { DECORS_04, LIEUX_04 } from './decors-04'
import { DECORS_05, LIEUX_05 } from './decors-05'
import { DECORS_06, LIEUX_06 } from './decors-06'
import { DECORS_07, LIEUX_07 } from './decors-07'
import { DECORS_08, LIEUX_08 } from './decors-08'
import { DECORS_09, LIEUX_09 } from './decors-09'
import { DECORS_10, LIEUX_10 } from './decors-10'
import { DECORS_11, LIEUX_11 } from './decors-11'
import { DECORS_12, LIEUX_12 } from './decors-12'
import { DECORS_13, LIEUX_13 } from './decors-13'
import { DECORS_14, LIEUX_14 } from './decors-14'
import { DECORS_15, LIEUX_15 } from './decors-15'
import { DECORS_16, LIEUX_16 } from './decors-16'
import { DECORS_17, LIEUX_17 } from './decors-17'
import { DECORS_18, LIEUX_18 } from './decors-18'
import { DECORS_19, LIEUX_19 } from './decors-19'
import { DECORS_20, LIEUX_20 } from './decors-20'
import { DECORS_21, LIEUX_21 } from './decors-21'
import { DECORS_22, LIEUX_22 } from './decors-22'
import { DECORS_23, LIEUX_23 } from './decors-23'
import { DECORS_24, LIEUX_24 } from './decors-24'
import { DECORS_25, LIEUX_25 } from './decors-25'
import { DECORS_26, LIEUX_26 } from './decors-26'
import { DECORS_27, LIEUX_27 } from './decors-27'
import { DECORS_28, LIEUX_28 } from './decors-28'
import { DECORS_29, LIEUX_29 } from './decors-29'
import { DECORS_30, LIEUX_30 } from './decors-30'
import { DECORS_31, LIEUX_31 } from './decors-31'
import { DECORS_32, LIEUX_32 } from './decors-32'
import { DECORS_33, LIEUX_33 } from './decors-33'
import { DECORS_34, LIEUX_34 } from './decors-34'
import { DECORS_35, LIEUX_35 } from './decors-35'
import { DECORS_36, LIEUX_36 } from './decors-36'
import { DECORS_37, LIEUX_37 } from './decors-37'
import { DECORS_38, LIEUX_38 } from './decors-38'
import { DECORS_39, LIEUX_39 } from './decors-39'
import { DECORS_40, LIEUX_40 } from './decors-40'
import { Bureau, Chaise, Chat, Chien, Cle, Coq, Livre, Maison, Mosquee, Mouchoir, Pose, Qamis, Stylo, TeteChameau, TeteCheval } from './objets'
import { Carnet, FIGURES, Livres, Personnage, Rouleau, Sacoche } from './personnages'

const Soleil = ({ x, y, r = 30 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.1} fill="#ffe7a3" opacity="0.35" />
    <circle cx={x} cy={y} r={r * 1.45} fill="#ffe08a" opacity="0.5" />
    <circle cx={x} cy={y} r={r} fill="#fff3c4" />
  </g>
)

const Valise = ({ x, y, fill }: { x: number; y: number; fill: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="2" rx="30" ry="5" fill="#000" opacity="0.13" />
    <path d="M-9 -52 v-9 q0 -5 5 -5 h8 q5 0 5 5 v9" stroke="#5b3a1e" strokeWidth="4" fill="none" />
    <rect x="-27" y="-52" width="54" height="52" rx="7" fill={fill} />
    <path d="M-15 -52 V0 M15 -52 V0" stroke="#fff" strokeWidth="4" opacity="0.6" />
  </g>
)

/** La maison du docteur Ḥâmid, un soir : la porte est ouverte, Ibrâhîm attend. */
function Arrivee() {
  return (
    <>
      <path d="M0 0 H800 V450 H0 Z" fill="#ffd9a8" />
      <path d="M0 0 H800 V130 Q400 220 0 130 Z" fill="#ffb88a" opacity="0.7" />
      <Soleil x={150} y={150} r={34} />
      <Cloud x={330} y={70} s={0.8} fill="#fff3df" />
      <Cloud x={70} y={50} s={0.5} fill="#fff3df" />
      <Bird x={250} y={130} />
      <Bird x={286} y={112} s={0.7} />
      <path d="M0 262 H60 V226 H140 V250 H230 V210 H300 V262 H420 V372 H0 Z" fill="#f3c791" />
      <path d="M0 372 H800 V450 H0 Z" fill="#e3bd87" />
      <path d="M0 398 H800 M0 426 H800" stroke="#cfa267" strokeWidth="3" opacity="0.6" />
      <Palm x={385} y={382} s={0.95} />
      <path d="M440 92 H790 V372 H440 Z" fill="#fbe9c9" />
      <path d="M430 74 H800 V98 H430 Z M440 56 h26 v18 h-26 z M492 56 h26 v18 h-26 z M544 56 h26 v18 h-26 z M596 56 h26 v18 h-26 z M648 56 h26 v18 h-26 z M700 56 h26 v18 h-26 z M752 56 h26 v18 h-26 z" fill="#d98a52" />
      <path d="M440 112 H790" stroke="#ecd0a4" strokeWidth="6" />
      {[492, 738].map((x) => (
        <g key={x}>
          <path d={`M${x - 26} 236 V176 a26 26 0 0 1 52 0 V236 Z`} fill="#ffe7a3" stroke="#0ea5a4" strokeWidth="7" />
          <path d={`M${x} 152 V236 M${x - 26} 200 H${x + 26}`} stroke="#0ea5a4" strokeWidth="4" />
          <path d={`M${x - 34} 236 h68 v9 h-68 z`} fill="#c98d52" />
          <path d={`M${x - 24} 236 q6 -18 12 0 q6 -22 12 0 q6 -18 12 0 q6 -20 12 0`} fill="#e11d74" />
        </g>
      ))}
      <path d="M548 372 V222 a66 66 0 0 1 132 0 V372 Z" fill="#8a4b22" />
      <path d="M561 372 V223 a53 53 0 0 1 106 0 V372 Z" fill="#ffe08a" />
      <path d="M561 372 V223 a53 53 0 0 1 14 -36 L588 210 V372 Z" fill="#b8652d" />
      <path d="M561 372 L520 420 H708 L667 372 Z" fill="#ffe7a3" opacity="0.5" />
      <circle cx="614" cy="132" r="9" fill="#ffd166" />
      <path d="M614 112 V123" stroke="#8a4b22" strokeWidth="4" />
      <Personnage look={FIGURES.ibrahim} x={622} y={392} s={0.92} right="leve" left="leve" face="rire" />
      <Personnage look={FIGURES.yusuf} x={302} y={412} s={1.28} />
      <Personnage look={FIGURES.layla} x={196} y={416} s={1.22} hold={<Carnet />} />
      <Valise x={384} y={424} fill="#e2674a" />
      <Valise x={112} y={428} fill="#0b7a79" />
    </>
  )
}

/** Murs, fenêtre, porte et meubles : la même chambre le matin, plus tard, et le soir. */
function Piece({ nuit = false, children }: { nuit?: boolean; children: ReactNode }) {
  return (
    <>
      <path d="M0 0 H800 V340 H0 Z" fill={nuit ? '#c9b7c9' : '#fdedd0'} />
      <path d="M0 0 H800 V22 H0 Z" fill={nuit ? '#a896b4' : '#f3d9ae'} />
      <path d={Array.from({ length: 20 }, (_, i) => `M${i * 40} 22 h40 l-20 20 z`).join(' ')} fill={nuit ? '#b5a3bd' : '#f7e2bd'} />
      <path d="M0 326 H800 V342 H0 Z" fill={nuit ? '#8f7a94' : '#e8cfa0'} />
      <path d="M0 340 H800 V450 H0 Z" fill={nuit ? '#8d6a63' : '#dcae7b'} />
      <path d="M0 372 H800 M0 408 H800 M120 340 V372 M420 340 V372 M690 340 V372 M260 372 V408 M560 372 V408 M90 408 V450 M400 408 V450 M720 408 V450" stroke={nuit ? '#7a5852' : '#c8965f'} strokeWidth="3" opacity="0.7" />
      <path d="M42 340 V150 a53 53 0 0 1 106 0 V340 Z" fill="#7a4220" />
      <path d="M53 340 V151 a42 42 0 0 1 84 0 V340 Z" fill="#b8652d" />
      <path d="M74 118 V340 M95 109 V340 M116 118 V340" stroke="#9a5122" strokeWidth="3" />
      <path d="M53 168 H137 M53 296 H137" stroke="#7a4220" strokeWidth="8" />
      <circle cx="124" cy="236" r="7" fill="#ffd166" />
      <path d="M338 214 V122 a62 62 0 0 1 124 0 V214 Z" fill={nuit ? '#27345c' : '#bfe6f7'} />
      {nuit ? (
        <>
          {[[362, 130], [380, 168], [432, 178], [360, 196], [444, 128]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="2.4" fill="#fff3c4" />
          ))}
          <path d="M338 214 V200 h22 v-12 h30 v18 h34 v-10 h38 V214 Z" fill="#18213f" />
        </>
      ) : (
        <>
          <circle cx="372" cy="120" r="18" fill="#fff3c4" />
          <circle cx="372" cy="120" r="28" fill="#fff3c4" opacity="0.4" />
          <path d="M338 214 V196 h26 v-14 h34 v22 h28 v-12 h36 V214 Z" fill="#f3c791" />
        </>
      )}
      <path d="M338 214 V122 a62 62 0 0 1 124 0 V214 Z M400 60 V214 M338 150 H462" fill="none" stroke={nuit ? '#e8dcea' : '#fff'} strokeWidth="8" />
      <path d="M326 212 H474 V224 H326 Z" fill={nuit ? '#b5a3bd' : '#e8cfa0'} />
      {!nuit && <path d="M338 224 H462 L590 450 H380 Z" fill="#fff3c4" opacity="0.32" />}
      {children}
    </>
  )
}

const Tapis = ({ x, w }: { x: number; w: number }) => (
  <>
    <ellipse cx={x} cy="408" rx={w} ry="30" fill="#0b7a79" />
    <ellipse cx={x} cy="406" rx={w} ry="29" fill="#0ea5a4" />
    <ellipse cx={x} cy="406" rx={w - 22} ry="21" fill="none" stroke="#ffd98a" strokeWidth="4" strokeDasharray="10 8" />
  </>
)

/** Un grand lit vu de côté ; qui s'y assoit passe derrière la couverture. */
const GrandLit = ({ children, nuit = false }: { children?: ReactNode; nuit?: boolean }) => (
  <>
    <ellipse cx="668" cy="396" rx="130" ry="9" fill="#000" opacity="0.13" />
    <path d="M776 208 q0 -10 10 -10 q10 0 10 10 V394 H776 Z" fill="#8a4b22" />
    <path d="M556 310 H780 V344 H556 Z" fill="#fff" />
    <rect x="700" y="262" width="72" height="50" rx="20" fill="#fff" stroke="#e2d2b2" strokeWidth="3" />
    {/* Le matelas cache les jambes. */}
    <clipPath id="livre-lit">
      <path d="M0 0 H800 V318 H0 Z" />
    </clipPath>
    <g clipPath="url(#livre-lit)">{children}</g>
    <path d="M552 300 Q630 270 734 296 Q742 320 734 350 H552 Z" fill={nuit ? '#3d5a8a' : '#0ea5a4'} />
    <path d="M552 300 Q630 270 734 296 Q738 304 738 312 Q640 286 552 318 Z" fill={nuit ? '#6f8fc0' : '#cdeff0'} />
    <path d="M546 344 H782 V366 H546 Z" fill="#a85a26" />
    <path d="M546 298 q0 -9 9 -9 q9 0 9 9 V394 H546 Z" fill="#8a4b22" />
  </>
)

const cleAuMur = (
  <>
    <circle cx="188" cy="112" r="9" fill="#e8cfa0" />
    <path d="M188 106 V122" stroke="#7a4220" strokeWidth="6" strokeLinecap="round" />
    <Pose x={150} y={134} s={0.98} tilt={122}>
      <Cle />
    </Pose>
  </>
)

/** « Un drôle de réveil » : Ibrâhîm tend le qamîṣ, Yûsuf ouvre un œil. */
const Reveil = () => (
  <Piece>
    {cleAuMur}
    <Pose x={402} y={372} s={1.42}>
      <Bureau />
    </Pose>
    <Pose x={418} y={300} s={0.86}>
      <Livre />
    </Pose>
    <GrandLit>
      <Personnage look={{ ...FIGURES.yusuf, robe: '#8cc3e8' }} x={664} y={392} s={1.12} face="endormi" />
    </GrandLit>
    <Tapis x={250} w={150} />
    <Personnage look={FIGURES.ibrahim} x={196} y={408} s={1.02} right="tendu" face="rire" />
    <path d="M264 296 V304" stroke="#7a4220" strokeWidth="4" />
    <Pose x={286} y={406} s={1.16} tilt={-3}>
      <Qamis />
    </Pose>
  </Piece>
)

/** « Les pièges » : la chaise, le stylo, le mouchoir. Yûsuf porte déjà son qamîṣ. */
const Pieges = () => (
  <Piece>
    {cleAuMur}
    <GrandLit />
    <Pose x={492} y={392} s={1.36}>
      <Chaise />
    </Pose>
    <Personnage look={{ ...FIGURES.yusuf, robe: '#ffffff', long: true }} x={646} y={428} s={1.3} face="rire" />
    <Tapis x={290} w={150} />
    <Personnage look={FIGURES.layla} x={214} y={412} s={1.24} hold={<Carnet />} />
    <Personnage
      look={FIGURES.ibrahim}
      x={352}
      y={412}
      s={1.02}
      right="leve"
      hold={
        <g transform="translate(6 -22) scale(0.62) translate(-50 -50)">
          <Stylo />
        </g>
      }
      holdLeft={
        <g transform="translate(-4 26) scale(0.62) translate(-50 -50)">
          <Mouchoir />
        </g>
      }
    />
  </Piece>
)

/** « La dernière page » : le livre d'images, et la vraie étoile à la fenêtre. */
const Soir = () => (
  <Piece nuit>
    <circle cx="418" cy="118" r="34" fill="#ffe7a3" opacity="0.18" />
    <path d="M418 96 L423.5 110 L438 112 L427 122 L430 137 L418 129 L406 137 L409 122 L398 112 L412.5 110 Z" fill="#ffe08a" />
    <Pose x={250} y={372} s={1.3}>
      <Bureau />
    </Pose>
    <path d="M238 262 L330 372 H150 L206 262 Z" fill="#ffe7a3" opacity="0.18" />
    <GrandLit nuit>
      <Personnage look={{ ...FIGURES.yusuf, robe: '#ffffff', long: true }} x={694} y={398} s={1.16} flip right="leve" face="surpris" />
      <Personnage look={FIGURES.ibrahim} x={600} y={384} s={0.98} />
    </GrandLit>
    <g transform="translate(612 306) rotate(-4)">
      <path d="M0 0 Q-24 -14 -52 -8 V34 Q-24 28 0 42 Q24 28 52 34 V-8 Q24 -14 0 0 Z" fill="#fffaf0" stroke="#e2674a" strokeWidth="5" strokeLinejoin="round" />
      <path d="M0 0 V42" stroke="#e2674a" strokeWidth="3" />
      <path d="M-44 -2 Q-22 -6 -6 4 V32 Q-22 22 -44 26 Z" fill="#27345c" />
      <path d="M-26 2 L-23.5 8 L-17 9 L-22 13 L-20.5 20 L-26 16 L-31.5 20 L-30 13 L-35 9 L-28.5 8 Z" fill="#ffd166" />
      <path d="M12 8 Q28 2 44 4 M12 16 Q28 10 44 12 M12 24 Q28 18 44 20" stroke="#d8c49c" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  </Piece>
)

/** « Au coin de la rue » : une maison, une mosquée, et quatre personnes du quartier. */
const Rue = () => (
  <>
    <path d="M0 0 H800 V380 H0 Z" fill="#c9ebf8" />
    <path d="M0 200 H800 V380 H0 Z" fill="#fff3df" opacity="0.75" />
    <Soleil x={262} y={66} r={26} />
    <Cloud x={600} y={60} s={0.7} />
    <Cloud x={60} y={44} s={0.5} />
    <path d="M0 250 H90 V214 H190 V246 H290 V206 H360 V250 H560 V222 H640 V250 H800 V380 H0 Z" fill="#f3d9ae" />
    <path d="M0 366 H800 V450 H0 Z" fill="#e3c294" />
    <path d="M0 392 H800 M0 422 H800" stroke="#cda671" strokeWidth="3" opacity="0.6" />
    <Pose x={118} y={372} s={2.3}>
      <Maison />
    </Pose>
    <Pose x={402} y={372} s={2.9}>
      <Mosquee />
    </Pose>
    <path d="M566 190 H704 V372 H566 Z" fill="#f7e3c4" />
    <path d="M578 246 H692 V372 H578 Z" fill="#7a4a35" />
    {[590, 616, 642, 668].map((x, i) => (
      <rect key={x} x={x} y="262" width="18" height="70" rx="8" fill={['#0ea5a4', '#ffd166', '#e2674a', '#8b6fd6'][i]} />
    ))}
    <path d="M574 330 H696 V372 H574 Z" fill="#b8652d" />
    {Array.from({ length: 7 }, (_, i) => (
      <path key={i} d={`M${558 + i * 22} 206 h22 v26 a11 11 0 0 1 -22 0 z`} fill={i % 2 ? '#fff' : '#e11d74'} />
    ))}
    <path d="M556 196 H714 V210 H556 Z" fill="#a85a26" />
    <path d="M722 168 H800 V372 H722 Z" fill="#fffaf0" />
    <path d="M714 156 H800 V172 H714 Z" fill="#0b7a79" />
    <path d="M746 372 V262 a27 27 0 0 1 54 0 V372 Z" fill="#0ea5a4" />
    <circle cx="762" cy="202" r="15" fill="#fff" stroke="#0b7a79" strokeWidth="4" />
    <path d="M762 193 V202 L769 206" stroke="#2b2118" strokeWidth="3" fill="none" strokeLinecap="round" />
    <Personnage look={FIGURES.hamid} x={186} y={420} s={1.14} left="leve" hold={<Sacoche />} />
    <Personnage look={FIGURES.ahmad} x={404} y={428} s={1.06} right="tendu" face="surpris" holdLeft={<Livres />} />
    <Personnage look={FIGURES.abbas} x={592} y={420} s={1.12} right="tendu" hold={<Rouleau />} />
    <Personnage look={FIGURES.bilal} x={748} y={424} s={1.12} />
  </>
)

/** « La cour aux animaux » : chacun se cache un peu. */
const Cour = () => (
  <>
    <path d="M0 0 H800 V330 H0 Z" fill="#bfe6f7" />
    <path d="M0 120 H800 V330 H0 Z" fill="#f2fbf4" opacity="0.6" />
    <Soleil x={92} y={64} r={26} />
    <Cloud x={520} y={54} s={0.8} />
    <Palm x={40} y={330} s={0.95} />
    <Palm x={470} y={330} s={0.8} tone="#4fb36a" />
    <Pose x={262} y={238} s={1.9}>
      <TeteChameau />
    </Pose>
    <path d="M0 206 H560 V350 H0 Z" fill="#efcf9f" />
    <path d="M0 198 H560 V214 H0 Z" fill="#d9a86c" />
    <path d="M40 240 h56 M150 262 h64 M330 246 h70 M60 300 h70 M240 312 h64 M420 292 h60" stroke="#ddb57c" strokeWidth="6" strokeLinecap="round" />
    <Pose x={420} y={203} s={1}>
      <Coq />
    </Pose>
    <path d="M552 122 H800 V350 H552 Z" fill="#c98d52" />
    <path d="M534 96 L800 60 V104 L534 138 Z" fill="#8a4b22" />
    <path d="M606 350 V196 q0 -14 14 -14 H742 q14 0 14 14 V350 Z" fill="#4a2a16" />
    <Pose x={664} y={330} s={1.62}>
      <TeteCheval />
    </Pose>
    <path d="M598 292 H764 V350 H598 Z" fill="#b8652d" />
    <path d="M598 292 H764 M598 350 L764 292 M598 292 L764 350" stroke="#8a4b22" strokeWidth="7" />
    <path d="M0 344 H800 V450 H0 Z" fill="#e6c794" />
    <path d="M0 376 H800 M0 414 H800" stroke="#d2ab72" strokeWidth="3" opacity="0.55" />
    <path d="M560 398 l26 -6 M590 408 l22 4 M500 420 l24 -5 M700 402 l24 5 M640 424 l20 -7" stroke="#f2c14e" strokeWidth="4" strokeLinecap="round" />
    <Pose x={396} y={404} s={1.24}>
      <Chat />
    </Pose>
    <path d="M300 344 H412 L398 420 H314 Z" fill="#d99a4e" />
    <path d="M294 334 H418 V350 H294 Z" fill="#b8722d" />
    <path d="M310 366 H402 M313 384 H399 M316 402 H396 M334 350 L340 420 M356 350 V420 M378 350 L372 420" stroke="#b8722d" strokeWidth="4" />
    <Pose x={140} y={430} s={1.66}>
      <Chien />
    </Pose>
  </>
)

/** Un puits et son seau, sans personne : la page de la sourate Yûsuf. */
const Puits = () => (
  <>
    <path d="M0 0 H800 V340 H0 Z" fill="#ffe3b8" />
    <path d="M0 0 H800 V120 Q400 200 0 120 Z" fill="#ffc98f" opacity="0.7" />
    <Soleil x={640} y={120} r={36} />
    <path d="M0 300 Q160 210 330 286 T640 270 T800 300 V450 H0 Z" fill="#eec48a" />
    <path d="M0 352 Q220 300 430 344 T800 340 V450 H0 Z" fill="#e0ae6c" />
    <Palm x={120} y={360} s={1} />
    <Palm x={182} y={372} s={0.72} tone="#4fb36a" />
    <ellipse cx="410" cy="414" rx="130" ry="14" fill="#000" opacity="0.12" />
    <path d="M316 398 V176 h14 V398 Z M490 398 V176 h14 V398 Z" fill="#8a4b22" />
    <path d="M296 168 L410 104 L524 168 L516 182 L410 124 L304 182 Z" fill="#a85a26" />
    <path d="M318 206 H502 V218 H318 Z" fill="#a85a26" />
    <path d="M396 200 h28 v24 h-28 z" fill="#d8b98a" />
    <path d="M410 222 V276" stroke="#d8b98a" strokeWidth="5" />
    <path d="M388 296 a22 22 0 0 1 44 0" stroke="#7a4220" strokeWidth="4" fill="none" />
    <path d="M384 294 H436 L430 338 H390 Z" fill="#b8652d" />
    <path d="M386 306 H434 M389 326 H431" stroke="#ffd98a" strokeWidth="4" />
    <path d="M300 330 H520 V404 q-110 26 -220 0 Z" fill="#cdbda6" />
    <ellipse cx="410" cy="330" rx="110" ry="22" fill="#e4d7c3" />
    <ellipse cx="410" cy="330" rx="88" ry="15" fill="#4a3a2c" />
    <path d="M384 294 H436 L431 334 Q410 340 389 334 Z" fill="#b8652d" />
    <path d="M386 306 H434 M388 324 H432" stroke="#ffd98a" strokeWidth="4" />
    <path d="M300 356 q110 26 220 0 M300 382 q110 26 220 0 M340 340 v26 M400 352 v26 M460 346 v26 M320 364 v24 M372 374 v26 M430 376 v26 M490 364 v24" stroke="#a8967c" strokeWidth="4" fill="none" />
  </>
)

export const DECORS = { arrivee: Arrivee, reveil: Reveil, pieges: Pieges, rue: Rue, cour: Cour, soir: Soir, puits: Puits, ...DECORS_01, ...DECORS_03, ...DECORS_04, ...DECORS_05, ...DECORS_06, ...DECORS_07, ...DECORS_08, ...DECORS_09, ...DECORS_10, ...DECORS_11, ...DECORS_12, ...DECORS_13, ...DECORS_14, ...DECORS_15, ...DECORS_16, ...DECORS_17, ...DECORS_18, ...DECORS_19, ...DECORS_20, ...DECORS_21, ...DECORS_22, ...DECORS_23, ...DECORS_24, ...DECORS_25, ...DECORS_26, ...DECORS_27, ...DECORS_28, ...DECORS_29, ...DECORS_30, ...DECORS_31, ...DECORS_32, ...DECORS_33, ...DECORS_34, ...DECORS_35, ...DECORS_36, ...DECORS_37, ...DECORS_38, ...DECORS_39, ...DECORS_40 }
export type Decor = keyof typeof DECORS

/** Où toucher, dans chaque décor : [x, y, largeur, hauteur], sur 800 × 450. */
export const LIEUX: Partial<Record<Decor, Record<string, [number, number, number, number]>>> = {
  reveil: { porte: [8, 42, 138, 294], lit: [544, 172, 242, 210], cle: [166, 64, 50, 92], bureau: [342, 256, 176, 110], livre: [404, 202, 50, 62], qamis: [242, 230, 106, 166] },
  pieges: { porte: [8, 40, 136, 296], cle: [166, 64, 50, 92], stylo: [396, 184, 40, 66], mouchoir: [278, 338, 62, 74], chaise: [432, 246, 104, 168], lit: [545, 176, 246, 206], qamis: [554, 222, 108, 192] },
  rue: { maison: [14, 102, 220, 214], mosquee: [264, 26, 262, 262], medecin: [104, 130, 134, 296], etudiant: [304, 184, 110, 242], commercant: [470, 154, 138, 272], professeur: [648, 154, 126, 272] },
  cour: { chameau: [168, 46, 172, 160], coq: [358, 82, 132, 126], cheval: [578, 110, 206, 150], chat: [250, 258, 236, 174], chien: [44, 260, 138, 180] },
  ...LIEUX_01,
  ...LIEUX_03,
  ...LIEUX_04,
  ...LIEUX_05,
  ...LIEUX_06,
  ...LIEUX_07,
  ...LIEUX_08,
  ...LIEUX_09,
  ...LIEUX_10,
  ...LIEUX_11,
  ...LIEUX_12,
  ...LIEUX_13,
  ...LIEUX_14,
  ...LIEUX_15,
  ...LIEUX_16,
  ...LIEUX_17,
  ...LIEUX_18,
  ...LIEUX_19,
  ...LIEUX_20,
  ...LIEUX_21,
  ...LIEUX_22,
  ...LIEUX_23,
  ...LIEUX_24,
  ...LIEUX_25,
  ...LIEUX_26,
  ...LIEUX_27,
  ...LIEUX_28,
  ...LIEUX_29,
  ...LIEUX_30,
  ...LIEUX_31,
  ...LIEUX_32,
  ...LIEUX_33,
  ...LIEUX_34,
  ...LIEUX_35,
  ...LIEUX_36,
  ...LIEUX_37,
  ...LIEUX_38,
  ...LIEUX_39,
  ...LIEUX_40,
  soir: { porte: [28, 34, 162, 376], bureau: [196, 300, 194, 128], lit: [424, 154, 376, 296], etoile: [396, 48, 64, 64], livre: [508, 248, 204, 96] },
}

/** Une image est plus haute que son cadre : elle montre le haut, sauf si l'important est en bas. En unités du cadre, 70 au plus. */
const REMONTE: Partial<Record<Decor, number>> = { photo: 72, hublot: 15, pierre: 30, desordre: 45, plan: 60, pieces: 50, cabinet: 30, dodo: 50, recre: 20, appel: 35, reportage: 30, globe: 10, montagne: 50, cle: 50, crac: 50, labas: 30, enhaut: 10, banc: 40, souslavoiture: 38, illuminee: 10, bonneporte: 15, entree: 42, nouvelles: 35, prenoms: 65, plateau10: 25, assis: 50, trottoir: 40, atelier: 30, pre: 50, chute: 60, neuf11: 65, voitures12: 45, banquette: 40, panne: 50, piquenique: 50, lever: 20, voisines: 20, festin: 30, oeuf13: 35, bleue: 40, couveuse: 20, album14: 40, derniere14: 40, vieilleporte: 40, boutique15: 30, ecole15: 10, oncle15: 50, echange: 40, valise16: 8, chambre16: 15, couloir16: 20, fermiere16: 15, priere16: 20, entree17: 45, dortoir: 30, lavabo: 30, coin17: 45, chemin17: 30, rang18: 10, riche18: 44, moineau18: 10, carte18: 30, bulletin18: 30, classe19: 20, stylo19: 35, recre19: 40, four19: 20, mot19: 28, classe20: 20, portail20: 35, chaise20: 45, arriere20: 45, oeufs20: 35, telephone21: 20, deux21: 30, specialiste21: 40, conte21: 18, retour21: 50, immeuble22: 35, hasan22: 30, escalier22: 5, visite22: 45, appel22: 5, plafond22: 30, papier23: 15, etiquettes23: 36, palier23: 45, noir23: 20, mur23: 40, premier24: 40, deuxieme24: 30, troisieme24: 40, quatrieme24: 65, ascenseur24: 8, huit25: 60, directeur25: 30, peres25: 60, carte25: 3, mot25: 20, magasin26: 25, lits26: 8, salon26: 45, cuisine26: 18, corde26: 2, pieces26: 50, pret27: 8, terminal27: 10, fenetre27: 15, porte27: 45, vue27: 25, toit27: 45, dejeuner28: 52, salut28: 20, conte28: 45, vase28: 45, dame28: 12, liste28: 18, sortie29: 15, femmes29: 25, ambulance29: 15, grille29: 30, devant29: 30, repas30: 80, dodo30: 30, fajr30: 50, bus30: 40, tujjar31: 30, melons31: 12, gens31: 60, livres31: 30, retour31: 50, mains32: 10, riches32: 12, cour32: 60, fond32: 30, peres33: 12, boutique33: 20, gardien33: 30, sortie34: 50, rue34: 40, filles34: 20, horloge30: 55, bibli32: 30, indices33: 20, filles33: 45, visite34: 30, toit34: 55, bancs35: 20, savants35: 35, femmes35: 15, recit35: 55, nuit35: 30, conseil36: 15, taches36: 45, rose36: 60, vendredi36: 45, soir36: 55, valise37: 25, lits37: 30, soupe37: 15, cadre37: 30, porte37: 30, micro38: 15, sac38: 62, question38: 60, silence38: 35, lot38: 15, chute39: 35, tableau39: 20, date39: 30, retour39: 20, gateau39: 60, cartable40: 60, enquete40: 30, oreilles40: 75, minaret40: 22, nuit40: 52 }

export function Illustration({ decor, className = '' }: { decor: Decor; className?: string }) {
  const src = illustration('livre-' + decor)
  const Dessin = DECORS[decor]
  return (
    <svg viewBox="0 0 800 450" aria-hidden className={className}>
      {src ? <image href={src} y={-(REMONTE[decor] ?? 0)} width="800" height="900" preserveAspectRatio="xMidYMin meet" /> : <Dessin />}
    </svg>
  )
}
