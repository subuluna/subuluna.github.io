/** Les lieux du chapitre 7, « Premier jour d’école » : la grille, la cour, la classe, la rue vue de l'école, le couloir et le vieux globe. */
import type { ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Vue } from './decors-01'
import { Halo, Tapis } from './decors-03'
import { LeProfesseur, Piece, Pose } from './decors-04'
import { Etagere, Matin } from './decors-05'
import { Boutique, Cahier, Passant } from './objets-05'
import { Ecole, FenetreJour } from './objets-06'
import { Chine, EtalMarche, France, Globe, Inde, Japon } from './objets-07'

export const Jour = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <FenetreJour />
  </g>
)

const Rentree = () => (
  <>
    <Matin />
    <Pose x={512} y={416} h={410}>
      <Ecole />
    </Pose>
    <path d="M322 300 h-300 M322 330 h-300 M800 330 H700 M800 300 H700" stroke="#8b5a34" strokeWidth="6" />
    <path d="M40 286 V392 M84 286 V392 M128 286 V392 M172 286 V392 M216 286 V392 M260 286 V392 M304 286 V392 M720 286 V392 M764 286 V392" stroke="#8b5a34" strokeWidth="7" strokeLinecap="round" />
    <Vue n="yunus" x={742} y={420} h={186} ombre={34} />
    <Vue n="fille-soleil" x={646} y={416} h={176} ombre={32} />
    <Vue n="fille-oasis" x={96} y={442} h={226} flip ombre={44} />
    <Vue n="garcon-soleil" x={214} y={442} h={230} flip ombre={44} />
    <Vue n="ibrahim" x={324} y={446} h={188} flip ombre={40} />
  </>
)

/** Ce que quelqu'un vient de répondre : son drapeau, dans une bulle. */
const Bulle = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-50 -46 h100 q14 0 14 14 v54 q0 14 -14 14 h-40 l-10 16 l-10 -16 h-40 q-14 0 -14 -14 v-54 q0 -14 14 -14 Z" fill="#fff" stroke="#e6cfa8" strokeWidth="2" />
    <g transform="translate(-50 -56)">{children}</g>
  </g>
)

const Recre = () => (
  <>
    <Matin />
    <rect y="296" width="800" height="100" fill="#f6d9ab" />
    <rect y="288" width="800" height="12" fill="#c8274f" opacity="0.85" />
    <rect y="372" width="800" height="78" fill="#e3bd87" />
    <Vue n="arbre" x={708} y={392} h={330} />
    <Vue n="fille-soleil" x={330} y={436} h={218} ombre={42} />
    <Vue n="fille-jardin" x={470} y={436} h={214} ombre={42} />
    <Vue n="yunus" x={612} y={438} h={218} ombre={40} />
    <Vue n="fille-oasis" x={62} y={440} h={214} flip ombre={40} />
    <Vue n="garcon-soleil" x={164} y={440} h={218} flip ombre={42} />
    <Vue n="ibrahim" x={246} y={444} h={176} ombre={36} />
    <Bulle x={164} y={150}>
      <France />
    </Bulle>
    <Bulle x={330} y={150}>
      <Inde />
    </Bulle>
    <Bulle x={470} y={150}>
      <Chine />
    </Bulle>
    <Bulle x={612} y={150}>
      <Japon />
    </Bulle>
  </>
)

/** Un pupitre, devant celui qui y travaille. */
export const Pupitre = ({ x, y, w = 128, children }: { x: number; y: number; w?: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${-w / 2 + 8} -60 h${w - 16} V6 h${-w + 16} Z`} fill="#a9632f" />
    <path d={`M${-w / 2 + 18} -46 h${w - 36} v34 h${-w + 36} Z`} fill="#8b4a22" />
    <rect x={-w / 2} y="-72" width={w} height="15" rx="4" fill="#e2a35e" />
    {children}
  </g>
)

const Livret = ({ x, ton }: { x: number; ton: string }) => (
  <g transform={`translate(${x} -72)`}>
    <path d="M-22 0 L-17 -10 H17 L22 0 Z" fill="#fffdf4" stroke={ton} strokeWidth="2.6" />
    <path d="M0 -10 V0" stroke="#d8c6a6" strokeWidth="1.6" />
  </g>
)

const Appel = () => (
  <Piece sol={322} haut="#ffe9c2" bas="#f7d59c">
    <rect x="150" y="34" width="372" height="196" rx="8" fill="#b8652d" />
    <rect x="164" y="48" width="344" height="168" fill="#1f6f5c" />
    <text x="336" y="124" textAnchor="middle" fontSize="52" fontFamily="Amiri" fill="#fff" direction="rtl">أَهْلًا وَسَهْلًا</text>
    <path d="M206 168 H466 M236 190 H436" stroke="#fff" strokeWidth="2.6" opacity="0.45" strokeDasharray="22 10 40 12" />
    <Jour x={72} y={218} s={4.6} />
    <rect x="600" y="70" width="156" height="266" rx="6" fill="#7a4320" />
    <rect x="612" y="82" width="132" height="254" fill="#fff3d6" />
    <rect x="640" y="150" width="66" height="138" rx="4" fill="#1f8a72" />
    <rect x="648" y="172" width="50" height="24" rx="3" fill="#fff4e0" />
    <text x="673" y="191" textAnchor="middle" fontSize="19" fontFamily="Amiri" fill="#26346f">مُدِير</text>
    <path d="M612 288 H744 V336 H612 Z" fill="#d8a56c" />
    <path d="M600 70 L562 92 V352 L600 336 Z" fill="#a9632f" />
    <circle cx="574" cy="222" r="5" fill="#ffcf70" />
    <LeProfesseur x={690} y={346} h={136} />
    <path d="M356 282 H540 V296 H356 Z" fill="#e2a35e" />
    <path d="M366 296 H530 V338 H366 Z" fill="#8b4a22" />
    <Pose x={420} y={286} h={56}>
      <Cahier ton="#1f8a72" ombre="#14604f" etoile={false} />
    </Pose>
    <Vue n="fille-soleil" x={78} y={468} h={186} />
    <Vue n="yunus" x={222} y={470} h={190} />
    <Vue n="layla" x={366} y={442} h={136} />
    <Vue n="yusuf" x={504} y={442} h={138} />
    <Vue n="ibrahim" x={636} y={486} h={190} flip />
    <Pupitre x={78} y={450}>
      <Livret x={0} ton="#c8274f" />
    </Pupitre>
    <Pupitre x={222} y={450}>
      <Livret x={-6} ton="#26346f" />
    </Pupitre>
    <Pupitre x={366} y={450}>
      <Livret x={4} ton="#d99a24" />
    </Pupitre>
    <Pupitre x={504} y={450}>
      <Livret x={-4} ton="#1f8a72" />
    </Pupitre>
  </Piece>
)

const Fenetre = () => (
  <>
    <Matin />
    <path d="M0 96 H268 V392 H0 Z" fill="#ffdfa8" />
    <path d="M0 84 H280 V104 H0 Z" fill="#c8274f" />
    <g transform="translate(196 392)">
      <path d="M-40 0 V-128 a40 40 0 0 1 80 0 V0 Z" fill="#8b4a22" />
      <path d="M-32 0 V-126 a32 32 0 0 1 64 0 V0 Z" fill="#5e3418" />
      <path d="M32 -152 L62 -140 V8 L32 0 Z" fill="#a9632f" />
    </g>
    <g>
      <path d="M8 288 V176 a69 58 0 0 1 138 0 V288 Z" fill="#fff" />
      <path d="M16 282 V178 a61 51 0 0 1 122 0 V282 Z" fill="#7a5236" />
      <svg x="50" y="196" width="56" height="86" viewBox="0 0 56 86">
        <Vue n="ibrahim" x={28} y={158} h={156} />
      </svg>
      <Vue n="layla" x={40} y={284} h={78} />
      <Vue n="yusuf" x={114} y={284} h={80} />
      <rect x="0" y="280" width="154" height="13" rx="3" fill="#e6cfa8" />
    </g>
    <g transform="translate(372 366) scale(1.5)">
      <EtalMarche fruits={['pasteque', 'bananes', 'figues']} ton={1} />
    </g>
    <g transform="translate(486 380) scale(1.62)">
      <EtalMarche fruits={['pomme', 'abricots', 'raisin']} />
    </g>
    <path d="M334 184 h200 v34 h-200 Z" fill="#26346f" />
    <text x="434" y="209" textAnchor="middle" fontSize="25" fontFamily="Amiri" fill="#ffcf70">السُّوق</text>
    <Pose x={704} y={398} h={218}>
      <Boutique />
    </Pose>
    <Vue n="garcon-jardin" x={300} y={440} h={176} ombre={38} />
    <Passant qui="abbas" x={612} y={440} s={0.8} />
    <Vue n="coq" x={528} y={442} h={74} />
  </>
)

const Reportage = () => (
  <Piece sol={322} haut="#ffe3b8" bas="#f7c98f">
    <Halo x={470} y={150} r={240} force={0.4} />
    <g transform="translate(362 338)">
      <path d="M-58 0 V-176 a58 58 0 0 1 116 0 V0 Z" fill="#8b4a22" />
      <path d="M-48 0 V-174 a48 48 0 0 1 96 0 V0 Z" fill="#c9e2ef" />
      <path d="M-48 -34 H48 V0 H-48 Z" fill="#c98f5c" />
      <Vue n="lit" x={6} y={-6} h={92} />
    </g>
    <g transform="translate(694 338)">
      <path d="M-58 0 V-176 a58 58 0 0 1 116 0 V0 Z" fill="#8b4a22" />
      <path d="M-48 0 V-174 a48 48 0 0 1 96 0 V0 Z" fill="#bfe6ee" />
      <path d="M-48 -130 H48 M-48 -92 H48 M-48 -54 H48 M-22 -200 V-30 M14 -200 V-30" stroke="#fff" strokeWidth="2.4" opacity="0.7" />
      <path d="M-48 -30 H48 V0 H-48 Z" fill="#8fbccb" />
      <circle cx="4" cy="-120" r="24" fill="#d6a63c" />
      <circle cx="4" cy="-120" r="19" fill="#e9f7fc" />
      <path d="M-24 -56 H32 Q28 -40 14 -38 V-6 H-6 V-38 Q-20 -40 -24 -56 Z" fill="#fff" />
    </g>
    <Tapis x={300} y={366} w={470} h={62} />
    <Passant qui="hamid" x={528} y={424} s={1.04} flip />
    <g transform="translate(506 204) rotate(8)">
      <path d="M-14 0 q14 -12 28 0 v66 h-28 Z" fill="#fff" />
      <path d="M-14 48 h28 v7 h-28 Z M-14 58 h28 v3 h-28 Z" fill="#7fc4e6" />
    </g>
    <Vue n="fille-oasis" x={66} y={436} h={206} flip ombre={40} />
    <Vue n="garcon-soleil" x={158} y={438} h={210} flip ombre={40} />
    <Vue n="ibrahim" x={258} y={442} h={182} flip ombre={38} />
    <g transform="translate(296 326) rotate(58)">
      <path d="M-4 -4 h8 v66 h-8 Z" fill="#c07a3c" />
      <ellipse cy="-16" rx="12" ry="18" fill="#d99a4e" />
      <ellipse cy="-16" rx="7" ry="12" fill="#a9632f" />
    </g>
  </Piece>
)

const LeGlobe = () => (
  <Piece sol={330} haut="#cfe3dc" bas="#eef0dc">
    <Etagere x={24} y={96} w={212} />
    <Etagere x={564} y={96} w={212} />
    <Vue n="livre" x={64} y={98} h={58} />
    <Vue n="remede" x={134} y={98} h={62} />
    <Vue n="lunettes" x={200} y={100} h={46} />
    <Vue n="livre" x={612} y={98} h={58} />
    <Vue n="miel" x={686} y={98} h={60} />
    <Vue n="lanterne" x={746} y={98} h={74} />
    <Halo x={400} y={180} r={210} force={0.55} />
    <Passant qui="hamid" x={588} y={458} s={1.2} flip />
    <Vue n="fille-oasis" x={150} y={452} h={262} flip />
    <Vue n="garcon-soleil" x={266} y={452} h={262} flip />
    <Vue n="ibrahim" x={714} y={456} h={236} />
    <path d="M40 366 H760 V386 H40 Z" fill="#e2a35e" />
    <path d="M56 386 H744 V450 H56 Z" fill="#8b4a22" />
    <path d="M56 386 H744 V394 H56 Z" fill="#5e3418" opacity="0.4" />
    <Pose x={412} y={372} h={286}>
      <Globe cercle />
    </Pose>
    <g transform="translate(166 366)">
      <image href={illustration('stylo')} x="-30" y="-52" width="60" height="56" />
    </g>
  </Piece>
)

export const DECORS_07 = { rentree: Rentree, recre: Recre, appel: Appel, fenetre: Fenetre, reportage: Reportage, globe: LeGlobe }

export const LIEUX_07: Partial<Record<keyof typeof DECORS_07, Record<string, [number, number, number, number]>>> = {
  recre: { inde: [340, 280, 104, 104], chine: [520, 274, 114, 98], japon: [666, 286, 116, 106] },
  appel: { maitre: [390, 5, 222, 330], directeur: [622, 17, 136, 224], classe: [4, 10, 382, 435] },
  fenetre: { ecole: [55, 18, 182, 256], marche: [604, 28, 168, 300], boutique: [492, 70, 108, 225], commercant: [338, 116, 152, 226] },
  reportage: { chambre: [266, 12, 130, 270], salleDeBain: [590, 4, 172, 350] },
  }
