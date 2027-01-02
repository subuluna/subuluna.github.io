/** Les lieux du chapitre 16, « À l'hôpital » : le départ du docteur, la façade, la chambre de ʿÎsâ, le couloir et la salle de prière. */
import type { ReactNode } from 'react'
import { Vue } from './decors-01'
import { Halo, Tapis } from './decors-03'
import { Piece } from './decors-04'
import { Jour } from './decors-07'
import { Passant } from './objets-05'
import { Hopital, Horloge, LitBlanc, Niche } from './objets-16'
import { VoitureVerte } from './objets-12'
import { LaDocteure, LInfirmiere, Maison, Paysan, Rue, Trio } from './quartier'

/** Une valise brune, de (0, 0), le milieu du bas ; 60 de haut. */
const Valise = () => (
  <g>
    <ellipse cy="1" rx="42" ry="5" fill="#3a2414" opacity="0.22" />
    <path d="M-13 -52 V-64 H13 V-52" stroke="#5b3320" strokeWidth="6" fill="none" />
    <rect x="-40" y="-53" width="80" height="52" rx="7" fill="#a5602f" />
    <path d="M-26 -53 V-1 M26 -53 V-1" stroke="#6b3d1c" strokeWidth="7" />
    <path d="M-30 -30 h8 M22 -30 h8" stroke="#ffcf70" strokeWidth="6" />
  </g>
)

const Devant = () => (
  <Rue>
    <g transform="translate(300 -26) scale(4.35)">
      <Hopital />
    </g>
    <Vue n="arbre" x={740} y={392} h={190} />
    <Trio x={70} y={442} h={190} />
    <Passant qui="ahmad" x={330} y={440} s={0.84} />
    <Vue n="poule" x={650} y={440} h={76} ombre={24} />
  </Rue>
)

const Valises = () => (
  <Rue>
    <Maison x={-20} y={112} w={250} h={264} ton="#f7dcb4" ouverte />
    <VoitureVerte x={646} y={424} h={184} w={262} />
    <Vue n="avion" x={560} y={130} h={104} />
    <Trio x={70} y={442} h={190} />
    <Passant qui="hamid" x={446} y={440} s={0.98} flip />
    <g transform="translate(358 440) scale(1.2)">
      <Valise />
    </g>
  </Rue>
)

const Chambre = ({ children }: { children?: ReactNode }) => (
  <Piece sol={330} haut="#e7f3f5" bas="#c5dfe5">
    {children}
  </Piece>
)

const Chambre7 = () => (
  <Chambre>
    <Jour x={690} y={186} s={5} />
    <Vue n="portrait-brun" x={470} y={352} h={112} />
    <path d="M426 392 Q428 352 460 344 H482 Q518 352 522 392 Z" fill="#8fb7d9" />
    <g transform="translate(420 436) scale(1.25)">
      <LitBlanc platre />
    </g>
    <Vue n="livre" x={546} y={352} h={52} />
    <Trio x={68} y={442} h={190} />
    <Passant qui="ahmad" x={334} y={440} s={0.84} />
  </Chambre>
)

const Couloir = () => (
  <Chambre>
    {[40, 560].map((x) => (
      <g key={x}>
        <path d={`M${x} 330 V130 h112 V330 Z`} fill="#fff" />
        <path d={`M${x + 8} 330 V138 h96 V330 Z`} fill="#6fb0bd" />
        <rect x={x + 32} y="156" width="48" height="50" rx="5" fill="#d9f0f5" />
        <circle cx={x + 90} cy="244" r="5" fill="#ffcf70" />
      </g>
    ))}
    <g transform="translate(400 116)">
      <Horloge r={60} />
    </g>
    <path d="M30 330 h700" stroke="#8cc1cb" strokeWidth="5" />
    <LInfirmiere x={530} y={440} h={134} />
    <Vue n="poule" x={680} y={440} h={96} ombre={30} />
    <path d="M610 424 h-22 M604 404 h-26 M612 384 h-18" stroke="#8b5a34" strokeWidth="4" strokeLinecap="round" />
    <Trio x={66} y={442} h={188} />
  </Chambre>
)

const Fermiere = () => (
  <Chambre>
    <Jour x={704} y={176} s={4.6} />
    <Vue n="portrait-fille" x={430} y={352} h={106} />
    <path d="M388 392 Q390 352 420 344 H442 Q476 352 480 392 Z" fill="#f3a9b9" />
    <g transform="translate(380 436) scale(1.25)">
      <LitBlanc />
    </g>
    <Vue n="poule" x={560} y={348} h={92} />
    <LaDocteure x={742} y={440} h={128} />
    <Trio x={64} y={442} h={186} />
  </Chambre>
)

const Priere = () => (
  <Piece sol={336} haut="#fff0cf" bas="#f1d6a2">
    <Halo x={520} y={220} r={220} force={0.6} />
    <g transform="translate(520 338) scale(1.18)">
      <Niche />
    </g>
    <Tapis x={330} y={362} w={400} h={74} />
    <Paysan x={520} y={420} h={112} />
    <path d="M452 424 Q452 388 520 388 Q588 388 588 424 Q588 434 520 434 Q452 434 452 424 Z" fill="#7d944a" />
    <path d="M474 420 Q520 398 566 420" stroke="#5d7434" strokeWidth="4" fill="none" />
    <Trio x={66} y={442} h={176} />
  </Piece>
)

export const DECORS_16 = { hopital16: Devant, valise16: Valises, chambre16: Chambre7, couloir16: Couloir, fermiere16: Fermiere, priere16: Priere }

export const LIEUX_16: Partial<Record<keyof typeof DECORS_16, Record<string, [number, number, number, number]>>> = {
  valise16: { avion: [655, 2, 112, 50], medecin: [280, 76, 242, 372], voiture: [540, 84, 258, 362] },
  chambre16: { lit: [70, 320, 728, 128], livre: [498, 347, 146, 68] },
  couloir16: { montre: [606, 2, 166, 172], infirmiere: [378, 2, 170, 446], poule: [584, 300, 170, 148] },
  fermiere16: { lit: [60, 365, 712, 84], doctoresse: [282, 1, 204, 364], poule: [320, 287, 130, 112] },
  priere16: { mihrab: [366, 2, 276, 284], paysan: [408, 92, 296, 356] },
}
