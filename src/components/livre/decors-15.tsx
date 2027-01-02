/** Les lieux du chapitre 15, « Cet homme » : la vieille porte au soir, la boutique, derrière l'école, chez le vieil homme, et l'échange. */
import type { ReactNode } from 'react'
import { Jaddi, Vue } from './decors-01'
import { Halo, Horizon, Lanterne, Nuit, Tapis } from './decors-03'
import { Piece } from './decors-04'
import { Etagere } from './decors-05'
import { Sandale } from './objets-09'
import { DocteurSaid, LeCommercant, Maison, Panier, Rue, Soir, Table, Trio } from './quartier'

/** La plus vieille maison de la rue : crépi tombé, planches de travers. */
const Masure = ({ x, y, h, ouverte = false }: { x: number; y: number; h: number; ouverte?: boolean }) => (
  <g>
    <Maison x={x} y={y} w={230} h={h} ton="#d3a679" porte="#8a6a48" fenetres={1} ouverte={ouverte} />
    <path d={`M${x + 14} ${y + 70} l26 -10 l14 16 l-10 22 l-26 -4 Z M${x + 170} ${y + 100} l30 -6 l12 24 l-24 14 l-20 -12 Z`} fill="#b98456" />
    <path d={`M${x + 18} ${y + 78} h28 M${x + 24} ${y + 90} h22 M${x + 174} ${y + 110} h30 M${x + 170} ${y + 122} h26 M${x + 150} ${y + 14} l-14 24 l12 18 l-8 22`} stroke="#93643c" strokeWidth="2.4" fill="none" />
  </g>
)

const Filature = () => (
  <Soir>
    <Maison x={-30} y={130} w={210} h={246} ton="#c98f6c" porte="#6f3d5c" />
    <Masure x={500} y={150} h={226} />
    <Trio x={56} y={442} h={176} />
    <LeCommercant x={420} y={436} h={136} />
    <g transform="translate(552 434) scale(1.05)">
      <Panier />
    </g>
  </Soir>
)

const VieillePorte = () => (
  <Soir>
    <Halo x={420} y={340} r={150} force={0.5} />
    <Masure x={390} y={110} h={266} />
    <Vue n="arbre" x={720} y={390} h={250} />
    <g transform="translate(430 432) scale(1.3)">
      <Panier />
    </g>
    <Trio x={74} y={442} h={196} />
  </Soir>
)

const DevantLaMosquee = () => (
  <Rue>
    <Vue n="mosquee" x={300} y={392} h={290} />
    <Maison x={530} y={120} w={290} h={256} ton="#f2c9a0" fenetres={3} />
    <path d="M520 262 h112 l14 30 h-140 Z" fill="#c8274f" />
    <path d="M543 262 h22 l-2 30 h-28 Z M588 262 h22 l6 30 h-26 Z" fill="#fff4e0" />
    <path d="M524 330 h104 v46 h-104 Z" fill="#8b5a34" />
    <Vue n="dattes" x={550} y={334} h={40} />
    <Vue n="pain" x={604} y={334} h={34} />
    <LeCommercant x={728} y={438} h={136} />
    <Trio x={66} y={444} h={184} />
  </Rue>
)

const DerriereLEcole = () => (
  <Rue>
    <g transform="translate(20 96)">
      <rect width="300" height="280" fill="#f7dcb4" />
      <rect x="-8" y="-12" width="316" height="20" rx="4" fill="#d9a35f" />
      <rect x="84" y="20" width="132" height="48" rx="8" fill="#1f6f5c" />
      <text x="150" y="54" textAnchor="middle" fontSize="25" fontFamily="Amiri" fill="#fff4e0">
        الْمَدْرَسَةُ
      </text>
      {[40, 122, 204].map((x) => (
        <g key={x}>
          <rect x={x} y="82" width="56" height="70" rx="5" fill="#7fc3e2" stroke="#fff8ea" strokeWidth="6" />
          <path d={`M${x + 28} 82 v70 M${x} 117 h56`} stroke="#fff8ea" strokeWidth="4" />
        </g>
      ))}
    </g>
    <Maison x={500} y={170} w={240} h={206} ton="#dfe8e2" porte="#3c62a8" />
    <g style={{ filter: 'grayscale(0.9) brightness(1.35)' }}>
      <Vue n="voiture" x={430} y={420} h={140} w={200} ombre={86} />
    </g>
    <DocteurSaid x={724} y={438} h={134} />
    <Trio x={60} y={444} h={176} />
  </Rue>
)

const Dedans = ({ children }: { children?: ReactNode }) => (
  <Piece sol={330} haut="#f0cda0" bas="#dba46e">
    <Halo x={520} y={250} r={260} force={0.7} />
    <Etagere x={330} y={122} w={330} />
    {[370, 440, 510, 580].map((x, i) => (
      <g key={x} transform={`translate(${x + 14} 116) scale(${i % 2 ? -1.15 : 1.15} 1.15)`}>
        <Sandale />
      </g>
    ))}
    <Tapis x={300} y={366} w={440} h={72} />
    {children}
  </Piece>
)

const ChezLOncle = () => (
  <Dedans>
    <path d="M20 330 V170 a62 62 0 0 1 124 0 V330 Z" fill="#8b4a22" />
    <path d="M30 330 V172 a52 52 0 0 1 104 0 V330 Z" fill="#8fc4e0" />
    <path d="M134 330 V172 a52 52 0 0 0 -22 -42 L170 146 V346 Z" fill="#8a6a48" />
    <Lanterne x={704} y={326} h={90} />
    <Jaddi x={560} y={404} h={290} />
    <Table x={560} y={378} w={290} h={54} />
    <g transform="translate(480 376) scale(1.05)">
      <Panier />
    </g>
    <g transform="translate(560 374) scale(1.4)">
      <Sandale />
    </g>
    <g transform="translate(640 374) scale(1.4)">
      <Sandale />
    </g>
    <Trio x={84} y={444} h={186} />
  </Dedans>
)

const Echange = () => (
  <Nuit lune={[380, 70]}>
    <Horizon y={200} />
    <g style={{ filter: 'brightness(0.72) hue-rotate(-14deg)' }}>
      <Maison x={500} y={106} w={270} h={270} ton="#f2c9a0" fenetres={3} />
      <Maison x={-40} y={150} w={210} h={226} ton="#e0b08c" porte="#3c62a8" />
    </g>
    <rect y="372" width="800" height="78" fill="#80657a" />
    <rect y="372" width="800" height="10" fill="#b896a4" />
    <Halo x={600} y={410} r={150} force={0.7} />
    <Lanterne x={704} y={434} h={84} />
    <g transform="translate(588 424) scale(1.9)">
      <Sandale />
    </g>
    <g transform="translate(622 436) scale(1.9)">
      <Sandale />
    </g>
    <path d="M592 400 q-14 -16 -20 -4 q0 12 20 8 q20 4 20 -8 q-6 -12 -20 4 Z" fill="#c8274f" />
    <g transform="translate(476 436) scale(1.05)">
      <Panier />
    </g>
    <Trio x={76} y={442} h={188} />
  </Nuit>
)

export const DECORS_15 = { filature: Filature, vieilleporte: VieillePorte, boutique15: DevantLaMosquee, ecole15: DerriereLEcole, oncle15: ChezLOncle, echange: Echange }

export const LIEUX_15: Partial<Record<keyof typeof DECORS_15, Record<string, [number, number, number, number]>>> = {
  vieilleporte: { porte: [518, 22, 184, 290] },
  boutique15: { mosquee: [84, 2, 232, 164], commercant: [478, 50, 210, 218] },
  ecole15: { ecole: [100, 2, 470, 152], voiture: [2, 188, 546, 246], docteur: [552, 52, 166, 394] },
  oncle15: { porteOuverte: [2, 2, 116, 296] },
}
