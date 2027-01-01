/** Les lieux du chapitre 6, « Où est la montre ? » : la montre disparue, le seuil de la boutique, le plan de Laylâ, la maison ouverte, le cabinet et la chambre. */
import { useId, type ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Vue } from './decors-01'
import { Halo, Robe, Tapis } from './decors-03'
import { Piece, Pose } from './decors-04'
import { Etagere, Etal, Matin, Rouleaux } from './decors-05'
import { Boutique } from './objets-05'
import { Baignoire, Ecole, FenetreJour, Fourneau, Montre, Placards, Universite } from './objets-06'
import { Passant } from './objets-05'

/** Une tête de `portrait-…` sur une robe : les cousins et leur mère. */
const Parent = ({ tete, x, y, h, ton, ombre }: { tete: string; x: number; y: number; h: number; ton: string; ombre: string }) => (
  <Robe x={x} y={y} h={h} ton={ton} ombre={ombre}>
    <image href={illustration(tete)} x="-37" y="-168" width="74" height="78" preserveAspectRatio="xMidYMax meet" />
  </Robe>
)
const Muhammad = (p: { x: number; y: number; h: number }) => <Parent tete="portrait-roux" ton="#4fa06c" ombre="#2f7048" {...p} />
const Yasir = (p: { x: number; y: number; h: number }) => <Parent tete="portrait-brun" ton="#e2b13f" ombre="#ab7c1d" {...p} />
const Amina = (p: { x: number; y: number; h: number }) => <Parent tete="portrait-maman" ton="#8a5fa8" ombre="#5d3b78" {...p} />

const Jour = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <FenetreJour />
  </g>
)

/** La montre à laquelle tout le monde pense. */
const Disparue = () => (
  <>
    <Matin />
    <Vue n="maison" x={640} y={404} h={330} />
    <g fill="#fff">
      <circle cx="262" cy="196" r="9" />
      <circle cx="288" cy="172" r="14" />
      <path d="M318 154 Q286 148 296 112 Q288 74 330 72 Q344 28 392 40 Q430 10 462 42 Q508 40 504 84 Q536 108 506 138 Q500 178 454 168 Q420 194 386 170 Q344 188 318 154 Z" />
    </g>
    <Pose x={400} y={166} h={126} tilt={14}>
      <Montre />
    </Pose>
    <text x="462" y="124" fontSize="62" fontWeight="700" fontFamily="var(--font-display)" fill="#c8274f">?</text>
    <Vue n="fille-oasis" x={96} y={440} h={214} flip ombre={44} />
    <Vue n="garcon-soleil" x={218} y={440} h={220} flip ombre={44} />
    <Vue n="ibrahim" x={350} y={444} h={184} ombre={40} />
  </>
)

/** Dix heures, d'après le soleil et la lune. */
const Seuil = () => (
  <>
    <Matin />
    <g opacity="0.75">
      <Vue n="lune" x={250} y={92} h={58} />
    </g>
    <Etal />
    <Passant qui="abbas" x={712} y={432} s={0.92} />
    <Vue n="fille-oasis" x={84} y={440} h={206} flip ombre={42} />
    <Vue n="garcon-soleil" x={186} y={440} h={210} flip ombre={42} />
    <Vue n="ibrahim" x={278} y={444} h={174} ombre={38} />
  </>
)

/** La feuille de Laylâ, posée sur les marches. */
function Plan() {
  const id = useId()
  return (
    <>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#e9c594" />
        <stop offset="1" stopColor="#cf9f66" />
      </linearGradient>
      <rect width="800" height="450" fill={`url(#${id})`} />
      <path d="M0 96 H800 M0 330 H800" stroke="#b8854c" strokeWidth="5" opacity="0.5" />
      <g transform="rotate(-1.5 400 200)">
        <rect x="70" y="24" width="668" height="342" rx="6" fill="#5e3418" opacity="0.25" />
        <rect x="62" y="16" width="668" height="342" rx="6" fill="#fffdf4" />
        <path d="M62 60 H730 M62 104 H730 M62 148 H730 M62 192 H730 M62 236 H730 M62 280 H730 M62 324 H730" stroke="#cfe0f2" strokeWidth="2" />
        <path d="M110 214 Q250 176 392 212 T690 196 M392 212 Q372 290 300 332 M392 212 Q470 270 604 318" stroke="#e8b35a" strokeWidth="17" fill="none" strokeLinecap="round" opacity="0.8" />
        <path d="M110 214 Q250 176 392 212 T690 196 M392 212 Q372 290 300 332 M392 212 Q470 270 604 318" stroke="#fff" strokeWidth="2.5" fill="none" strokeDasharray="10 9" />
      </g>
      <Pose x={158} y={196} h={158}>
        <Universite />
      </Pose>
      <Vue n="mosquee" x={394} y={194} h={166} />
      <Pose x={632} y={190} h={158}>
        <Ecole />
      </Pose>
      <Pose x={262} y={346} h={124}>
        <Boutique />
      </Pose>
      <Vue n="maison" x={598} y={346} h={136} />
      <Passant qui="ahmad" x={250} y={204} s={0.36} />
      <Vue n="caisse" x={490} y={202} h={42} />
      <Parent tete="portrait-pere" x={722} y={200} h={50} ton="#7fb0a4" ombre="#4f8579" />
      <Vue n="layla" x={122} y={462} h={164} />
      <Vue n="yusuf" x={408} y={466} h={150} />
      <Vue n="ibrahim" x={724} y={560} h={266} />
      <g transform="translate(200 338) rotate(24)">
        <Vue n="stylo" x={0} y={40} h={74} />
      </g>
    </>
  )
}

/** Une pièce de la maison ouverte, de (x, y), large de 392 et haute de 217. */
const Chez = ({ x, y, mur, sol, children }: { x: number; y: number; mur: string; sol: string; children: ReactNode }) => (
  <svg x={x} y={y} width="392" height="217" viewBox="0 0 392 217">
    <rect width="392" height="217" fill={mur} />
    <rect y="172" width="392" height="45" fill={sol} />
    <rect y="167" width="392" height="7" fill="#fff" opacity="0.85" />
    {children}
  </svg>
)

const Pieces = () => (
  <>
    <rect width="800" height="450" fill="#8b5a34" />
    <Chez x={5} y={5} mur="#ffe3b8" sol="#c98f5c">
      <Jour x={66} y={112} s={2.7} />
      <Vue n="lit" x={286} y={208} h={176} />
      <ellipse cx="116" cy="196" rx="88" ry="13" fill="#1f8a8c" />
      <Muhammad x={134} y={202} h={82} />
    </Chez>
    <Chez x={403} y={5} mur="#bfe6ee" sol="#8fbccb">
      <path d="M0 42 H392 M0 84 H392 M0 126 H392 M49 0 V168 M98 0 V168 M147 0 V168 M196 0 V168 M245 0 V168 M294 0 V168 M343 0 V168" stroke="#fff" strokeWidth="2" opacity="0.6" />
      <circle cx="78" cy="58" r="34" fill="#d6a63c" />
      <circle cx="78" cy="58" r="28" fill="#e9f7fc" />
      <path d="M62 64 L84 42" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d="M40 124 H116 Q112 150 92 152 V196 H64 V152 Q44 150 40 124 Z" fill="#fff" />
      <path d="M92 152 V196 H82 V150 Q108 148 116 124 H104 Q104 146 92 152 Z" fill="#c9d9e4" />
      <Vue n="savon" x={58} y={126} h={28} />
      <Yasir x={166} y={204} h={82} />
      <g transform="translate(298 200) scale(2.5)">
        <Baignoire />
      </g>
    </Chez>
    <Chez x={5} y={228} mur="#fff0cf" sol="#d8a56c">
      <g transform="translate(16 14) scale(2.5)">
        <Placards n={3} />
      </g>
      <Jour x={330} y={104} s={2.6} />
      <rect x="0" y="122" width="128" height="76" fill="#1f8a72" />
      <rect x="0" y="114" width="134" height="11" fill="#fff" />
      <Vue n="pain" x={30} y={118} h={44} />
      <Vue n="olives" x={78} y={117} h={40} />
      <g transform="translate(176 200) scale(2.2)">
        <Fourneau />
      </g>
      <Amina x={274} y={204} h={104} />
    </Chez>
    <Chez x={403} y={228} mur="#f6cfae" sol="#c08250">
      <Pose x={66} y={194} h={176}>
        <image href={illustration('porte')} x="3" y="3" width="94" height="94" />
      </Pose>
      <Tapis x={110} y={182} w={262} h={32} />
      <Vue n="fille-oasis" x={172} y={210} h={152} ombre={30} flip />
      <Vue n="garcon-soleil" x={252} y={210} h={154} ombre={30} />
      <Vue n="ibrahim" x={332} y={212} h={128} ombre={28} />
    </Chez>
  </>
)

const Cabinet = () => (
  <Piece sol={330} haut="#cfe3dc" bas="#eef0dc">
    <Etagere x={30} y={104} w={236} />
    <Etagere x={30} y={204} w={236} />
    <Vue n="livre" x={74} y={106} h={62} />
    <Vue n="remede" x={146} y={106} h={66} />
    <Vue n="lunettes" x={222} y={108} h={52} />
    <Rouleaux x={44} y={204} n={4} />
    <Vue n="miel" x={206} y={206} h={66} />
    <Jour x={676} y={216} s={6} />
    <ellipse cx="430" cy="410" rx="190" ry="14" fill="#3a2414" opacity="0.2" />
    <path d="M262 246 H598 V262 H262 Z" fill="#e2a35e" />
    <path d="M262 260 H598 V268 H262 Z" fill="#7a4320" />
    <path d="M276 268 H370 V404 H276 Z M490 268 H584 V404 H490 Z" fill="#a9632f" />
    <path d="M370 268 H490 V312 H370 Z" fill="#8b4a22" />
    {[284, 498].map((x) => (
      <g key={x}>
        <path d={`M${x} 276 h78 v34 h-78 Z M${x} 318 h78 v34 h-78 Z M${x} 360 h78 v36 h-78 Z`} fill="#c07a3c" />
        {[293, 335, 378].map((y) => (
          <circle key={y} cx={x + 39} cy={y} r="5" fill="#ffcf70" />
        ))}
      </g>
    ))}
    <Vue n="livre" x={318} y={252} h={82} />
    <g transform="translate(426 250)">
      <path d="M-46 0 L-34 -30 H46 L42 0 Z" fill="#fffdf4" stroke="#d9c9a6" strokeWidth="1.6" />
      <path d="M-28 -22 H34 M-32 -14 H34 M-36 -7 H32" stroke="#7d92c4" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M-20 -18 l10 -6 l10 6 v10 h-20 Z" fill="#c8274f" opacity="0.8" />
    </g>
    <Vue n="stylo" x={538} y={252} h={76} />
    <Vue n="fille-oasis" x={196} y={436} h={208} flip ombre={42} />
    <Vue n="garcon-soleil" x={612} y={440} h={206} ombre={42} />
    <Vue n="ibrahim" x={724} y={440} h={176} ombre={38} />
  </Piece>
)

const Dodo = () => (
  <Piece sol={316} haut="#ffe3b8" bas="#ffd2a0">
    <Jour x={132} y={190} s={5} />
    <Halo x={520} y={210} r={200} force={0.55} />
    <Vue n="lit" x={540} y={432} h={380} w={440} />
    <Tapis x={20} y={360} w={330} h={76} />
    <g transform="translate(634 152) scale(0.86)">
      <Pose x={0} y={34} h={74} tilt={-6}>
        <Montre />
      </Pose>
      <path d="M-34 2 Q0 -10 36 2 L44 40 Q2 54 -42 40 Z" fill="#fff" />
      <path d="M-34 2 Q0 -10 36 2 L37 9 Q0 -3 -36 9 Z" fill="#7fc4e6" />
      <path d="M-20 14 q4 14 0 28 M16 12 q-2 14 4 28" stroke="#cfdbe6" strokeWidth="2" fill="none" />
    </g>
    <g fill="#fff" stroke="#26346f" strokeWidth="1.5" fontFamily="var(--font-display)" fontWeight="700">
      <text x="664" y="96" fontSize="24">z</text>
      <text x="686" y="72" fontSize="34">z</text>
    </g>
    <Vue n="fille-medina" x={322} y={432} h={150} ombre={30} />
    <Vue n="fille-oasis" x={92} y={438} h={212} flip ombre={42} />
    <Vue n="garcon-soleil" x={208} y={440} h={214} flip ombre={42} />
    <Vue n="ibrahim" x={742} y={442} h={178} ombre={38} />
  </Piece>
)

export const DECORS_06 = { disparue: Disparue, seuil: Seuil, plan: Plan, pieces: Pieces, cabinet: Cabinet, dodo: Dodo }

export const LIEUX_06: Partial<Record<keyof typeof DECORS_06, Record<string, [number, number, number, number]>>> = {
  seuil: { ciel: [470, 2, 135, 100], commercant: [84, 122, 200, 326], boutique: [2, 4, 418, 114], mosquee: [610, 34, 132, 108] },
  plan: { universite: [110, 145, 250, 95], mosquee: [418, 130, 232, 112], ecole: [298, 230, 200, 110], boutique: [72, 290, 215, 152], maison: [425, 315, 275, 127], stylo: [708, 216, 74, 160] },
  pieces: { chambre: [80, 8, 345, 220], salleDeBain: [438, 8, 285, 220], cuisine: [80, 252, 652, 194] },
  cabinet: { bureau: [4, 306, 792, 140], livre: [52, 270, 170, 122], papier: [280, 346, 218, 78], stylo: [454, 344, 106, 44] },
  dodo: { montre: [308, 222, 164, 170], lit: [5, 396, 640, 50] },
}
