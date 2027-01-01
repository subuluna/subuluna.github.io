/** Les lieux du chapitre 9, « La ville, le soir » : la rue au crépuscule, la grille fermée, le banc, la voiture de ʿAbbâs, la ville d'en haut et la bonne porte. */
import type { ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Jaddi, Vue } from './decors-01'
import { Halo, Horizon, Lanterne, LImam, Nuit, Robe, Toit } from './decors-03'
import { LeProfesseur, Pose } from './decors-04'
import { Passant } from './objets-05'
import { Ecole } from './objets-06'
import { PetiteValise, Sandale } from './objets-09'

/** Une maison de la rue, ses fenêtres allumées. (x, y) : le coin de son toit. */
const Facade = ({ x, y, w, h, ton, porte, fenetres = 2 }: { x: number; y: number; w: number; h: number; ton: string; porte?: string; fenetres?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} fill={ton} />
    <rect width={w} height={h} fill="#26205a" opacity="0.2" />
    <rect x="-6" y="-9" width={w + 12} height="16" rx="3" fill={ton} />
    <rect x="-6" y="-9" width={w + 12} height="5" rx="2" fill="#fff" opacity="0.3" />
    {Array.from({ length: fenetres }, (_, i) => (
      <g key={i} transform={`translate(${((i + 1) * w) / (fenetres + 1)} 42)`}>
        <path d="M-17 44 V6 a17 17 0 0 1 34 0 V44 Z" fill="#6b4a5e" />
        <path d="M-12 40 V7 a12 12 0 0 1 24 0 V40 Z" fill="#ffd98a" />
        <path d="M0 -5 V40 M-12 18 H12" stroke="#c98f4a" strokeWidth="2.4" />
      </g>
    ))}
    {porte && (
      <g transform={`translate(${w / 2} ${h})`}>
        <path d="M-36 0 V-84 a36 36 0 0 1 72 0 V0 Z" fill="#5e3418" />
        <path d="M-29 0 V-82 a29 29 0 0 1 58 0 V0 Z" fill={porte} />
        <path d="M0 -110 V0" stroke="#000" strokeWidth="2" opacity="0.25" />
        <circle cx="8" cy="-46" r="4" fill="#ffcf70" />
      </g>
    )}
  </g>
)

const Lampadaire = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <>
    <Halo x={x} y={y - h * 0.88} r={h * 0.62} force={0.65} />
    <g transform={`translate(${x} ${y}) scale(${h / 100})`}>
      <path d="M0 0 V-80 M-6 0 H6" stroke="#2b2350" strokeWidth="4" strokeLinecap="round" />
      <path d="M-7 -80 L-10 -98 H10 L7 -80 Z" fill="#ffe7a0" stroke="#2b2350" strokeWidth="2.4" />
      <path d="M-12 -98 L0 -108 L12 -98 Z" fill="#2b2350" />
    </g>
  </>
)

const Rue = ({ y, children }: { y: number; children: ReactNode }) => (
  <>
    <rect y={y} width="800" height={450 - y} fill="#a3806f" />
    <rect y={y} width="800" height="12" fill="#d9b294" />
    <path d={`M0 ${y + 13} H800`} stroke="#5f4a5d" strokeWidth="3" opacity="0.5" />
    {children}
  </>
)

const Enfants = ({ x, y, h, flip = true }: { x: number; y: number; h: number; flip?: boolean }) => (
  <>
    <Vue n="fille-oasis" x={x} y={y} h={h} flip={flip} ombre={h * 0.2} />
    <Vue n="garcon-soleil" x={x + h * 0.48} y={y + 2} h={h * 1.02} flip={flip} ombre={h * 0.2} />
    <Vue n="ibrahim" x={x + h * 0.95} y={y + 4} h={h * 0.84} ombre={h * 0.18} />
  </>
)

const Crepuscule = () => (
  <Nuit lune={[690, 66]}>
    <Horizon y={210} />
    <Vue n="mosquee" x={400} y={352} h={236} />
    <Facade x={-20} y={132} w={210} h={246} ton="#cf9a86" porte="#1f8a72" fenetres={3} />
    <Facade x={606} y={110} w={220} h={268} ton="#b98fb0" porte="#c0693a" fenetres={3} />
    <Rue y={376}>
      <Lampadaire x={226} y={392} h={190} />
      <Lampadaire x={578} y={392} h={190} />
      <Enfants x={306} y={438} h={196} />
    </Rue>
  </Nuit>
)

const Grilles = () => (
  <Nuit lune={[420, 64]}>
    <Horizon y={210} />
    <Halo x={640} y={250} r={220} force={0.6} />
    <Vue n="mosquee" x={640} y={396} h={320} />
    <path d="M622 396 V350 a18 18 0 0 1 36 0 V396 Z" fill="#ffe7a0" />
    <g style={{ filter: 'brightness(0.62) saturate(0.8)' }}>
      <Pose x={196} y={398} h={300}>
        <Ecole />
      </Pose>
    </g>
    <Rue y={384}>
      <path d="M26 404 V286 M66 404 V278 M106 404 V272 M146 404 V268 M186 404 V266 M226 404 V268 M266 404 V272 M306 404 V278 M346 404 V286 M20 316 H352 M20 384 H352" stroke="#2b2350" strokeWidth="6" strokeLinecap="round" />
      <path d="M150 340 q18 26 38 4 q18 26 40 -2" stroke="#d6dbe4" strokeWidth="7" fill="none" strokeDasharray="9 4" />
      <rect x="174" y="344" width="28" height="26" rx="4" fill="#e0aa32" />
      <path d="M180 344 v-8 a8 8 0 0 1 16 0 v8" stroke="#9aa3b2" strokeWidth="4" fill="none" />
      <Enfants x={330} y={440} h={180} />
      <Passant qui="ahmad" x={728} y={440} s={1.06} />
      <Vue n="pain" x={682} y={392} h={46} />
    </Rue>
  </Nuit>
)

const Banc = () => (
  <Nuit lune={[440, 60]}>
    <Horizon y={200} />
    <Facade x={18} y={116} w={190} h={256} ton="#cf9a86" porte="#1f8a72" />
    <Facade x={610} y={140} w={176} h={232} ton="#b98fb0" porte="#c0693a" />
    <Vue n="arbre" x={404} y={384} h={250} />
    <Rue y={372}>
      <Lampadaire x={246} y={390} h={186} />
      <LImam x={452} y={420} h={130} />
      <path d="M340 366 H562 V380 H340 Z" fill="#c07a3c" />
      <path d="M352 380 h12 v40 h-12 Z M538 380 h12 v40 h-12 Z" fill="#7a4320" />
      <Enfants x={80} y={440} h={178} />
      <Jaddi x={664} y={424} h={300} />
      <path d="M588 410 H756 V422 H588 Z" fill="#e2a35e" />
      <path d="M600 422 H744 V450 H600 Z" fill="#8b4a22" />
      <g transform="translate(626 410)">
        <Sandale />
      </g>
      <g transform="translate(676 410) scale(-1 1)">
        <Sandale />
      </g>
      <Vue n="lanterne" x={730} y={412} h={64} />
      <Halo x={730} y={384} r={76} force={0.6} />
    </Rue>
  </Nuit>
)

const SousLaVoiture = () => (
  <Nuit lune={[96, 60]}>
    <Horizon y={190} />
    <Facade x={516} y={104} w={250} h={262} ton="#cf9a86" porte="#1f8a72" fenetres={3} />
    <Facade x={-16} y={150} w={170} h={216} ton="#b98fb0" fenetres={2} />
    <Rue y={362}>
      <Lampadaire x={470} y={378} h={196} />
      {/* Rouge : la bleue est celle du directeur (chapitre 8). */}
      <g style={{ filter: 'hue-rotate(150deg) saturate(1.1)' }}>
        <Vue n="voiture" x={400} y={426} h={214} w={306} ombre={132} />
      </g>
      <Vue n="chien" x={520} y={444} h={88} ombre={26} />
      <Vue n="cle" x={548} y={424} h={36} />
      <Passant qui="abbas" x={620} y={430} s={0.86} flip />
      <Vue n="garcon-jardin" x={696} y={440} h={150} ombre={28} />
      <Vue n="garcon-oasis" x={764} y={444} h={148} ombre={28} />
      <Enfants x={48} y={440} h={184} />
    </Rue>
  </Nuit>
)

const Illuminee = () => (
  <>
    <image href={illustration('decor-medina')} width="800" height="450" preserveAspectRatio="xMidYMid slice" />
    <path d="M0 404 H800 V450 H0 Z" fill="#b99a86" />
    <path d="M0 398 H800 V410 H0 Z" fill="#e3c7ac" />
    <Enfants x={446} y={440} h={176} />
    <Robe x={690} y={442} h={126} ton="#6f7fb8" ombre="#46548a">
      <image href={illustration('portrait-mere')} x="-37" y="-168" width="74" height="78" preserveAspectRatio="xMidYMax meet" />
    </Robe>
    <g transform="translate(758 444) scale(1.15)">
      <PetiteValise />
    </g>
  </>
)

const BonnePorte = () => (
  <Nuit lune={[90, 62]}>
    <Horizon y={200} />
    <Toit x={30} y={236} w={130} h={130} ton="#a487a4" />
    <Vue n="palmier" x={196} y={384} h={250} />
    <Facade x={300} y={70} w={430} h={306} ton="#d9a78a" fenetres={3} />
    <Rue y={372}>
      <g transform="translate(560 384)">
        <path d="M-66 0 V-140 a66 66 0 0 1 132 0 V0 Z" fill="#5e3418" />
        <path d="M-56 0 V-138 a56 56 0 0 1 112 0 V0 Z" fill="#ffe3a6" />
        <Halo x={0} y={-90} r={130} force={0.7} />
        <path d="M-56 0 V-138 a56 56 0 0 1 24 -46 L-84 -164 V12 Z" fill="#1f8a72" />
        <circle cx="-44" cy="-70" r="5" fill="#ffcf70" />
        <LeProfesseur x={26} y={-6} h={98} />
      </g>
      {[['سَعِيد', 262], ['خَالِد', 300]].map(([nom, y]) => (
        <g key={nom} transform={`translate(416 ${y})`}>
          <rect x="-46" y="-16" width="92" height="32" rx="6" fill="#fff4e0" stroke="#d9a03c" strokeWidth="3" />
          <text x="-6" y="9" textAnchor="middle" fontSize="23" fontFamily="Amiri" fill="#26346f">
            {nom}
          </text>
          <circle cx="32" r="7" fill="#c8274f" />
        </g>
      ))}
      <Vue n="ibrahim" x={276} y={444} h={158} ombre={34} />
      <Vue n="fille-oasis" x={76} y={440} h={190} flip ombre={38} />
      <Vue n="garcon-soleil" x={174} y={442} h={194} flip ombre={38} />
      <Robe x={536} y={436} h={76} ton="#e2b13f" ombre="#ab7c1d">
        <image href={illustration('portrait-boucle')} x="-39" y="-172" width="78" height="82" preserveAspectRatio="xMidYMax meet" />
      </Robe>
      <Vue n="pain" x={580} y={414} h={28} />
      <Lanterne x={690} y={436} h={86} />
    </Rue>
  </Nuit>
)

export const DECORS_09 = { crepuscule: Crepuscule, grilles: Grilles, banc: Banc, souslavoiture: SousLaVoiture, illuminee: Illuminee, bonneporte: BonnePorte }

export const LIEUX_09: Partial<Record<keyof typeof DECORS_09, Record<string, [number, number, number, number]>>> = {
  grilles: { mosquee: [568, 4, 228, 268], ecole: [55, 24, 362, 232] },
  banc: { maison: [600, 35, 198, 243], ruelle: [652, 280, 118, 168] },
  souslavoiture: { voiture: [445, 2, 353, 342], chien: [540, 346, 166, 102], commercant: [60, 2, 290, 148] },
  illuminee: { mosquee: [295, 4, 490, 205] },
  bonneporte: { maitre: [482, 55, 158, 392], porteOuverte: [345, 33, 128, 412] },
}
