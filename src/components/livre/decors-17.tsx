/** Les lieux du chapitre 17, « L'appel de l'aube » : l'arrivée le soir, le dortoir, la salle de bain, le petit tapis, l'entrée et le chemin. */
import type { ReactNode } from 'react'
import { Vue } from './decors-01'
import { Halo, Horizon, Lanterne, Nuit, Tapis } from './decors-03'
import { LeProfesseur, Piece } from './decors-04'
import { Nocturne } from './decors-10'
import { Aube } from './objets-12'
import { ManteauPendu, TapisDePriere } from './objets-17'
import { DocteurSaid, LaVoisine, LeCommercant, Maison, Trio, VieilOncle } from './quartier'

const Arrivee = () => (
  <Nuit lune={[380, 66]}>
    <Horizon y={200} />
    <g style={{ filter: 'brightness(0.74) hue-rotate(-14deg)' }}>
      <Maison x={470} y={110} w={310} h={266} ton="#dfe8e2" porte="#3c62a8" fenetres={3} ouverte />
    </g>
    <rect y="372" width="800" height="78" fill="#80657a" />
    <rect y="372" width="800" height="10" fill="#b896a4" />
    <Halo x={600} y={340} r={190} force={0.65} />
    <DocteurSaid x={600} y={438} h={132} />
    <Vue n="garcon-port" x={508} y={440} h={150} ombre={30} />
    <Vue n="fille-port" x={694} y={440} h={142} ombre={28} />
    <Vue n="garcon-oasis" x={758} y={444} h={104} ombre={22} />
    <Trio x={70} y={442} h={188} />
  </Nuit>
)

/** Une chambre avant le jour : la même pièce, éteinte. */
const Pénombre = ({ children, fenetre }: { children: ReactNode; fenetre: number }) => (
  <Piece sol={324} haut="#46518f" bas="#5d5a95">
    <rect y="324" width="800" height="126" fill="#2b2f63" opacity="0.55" />
    <Nocturne x={fenetre} y={236} />
    {children}
  </Piece>
)

const Dortoir = () => (
  <Pénombre fenetre={620}>
    <path d="M668 118 q22 -14 44 0 M660 96 q32 -22 62 0 M654 74 q42 -28 80 0" stroke="#ffe08a" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.85" />
    <Halo x={620} y={170} r={170} force={0.35} />
    {[
      ['layla', 130, '#c8274f'],
      ['yusuf', 340, '#3c62a8'],
      ['ibrahim', 550, '#e08a2c'],
    ].map(([qui, x, ton]) => (
      <g key={qui} transform={`translate(${x} 0)`}>
        <rect x="-92" y="352" width="186" height="76" rx="14" fill="#f4ead8" />
        <rect x="-70" y="334" width="140" height="40" rx="16" fill="#fff" />
        <Vue n={qui as string} x={0} y={qui === 'ibrahim' ? 430 : 388} h={qui === 'ibrahim' ? 146 : 122} />
        <path d="M-96 378 Q0 356 98 378 V428 Q98 438 88 438 H-86 Q-96 438 -96 428 Z" fill={ton as string} />
        <path d="M-96 378 Q0 356 98 378 V390 Q0 368 -96 390 Z" fill="#fff" opacity="0.75" />
      </g>
    ))}
    <path d="M664 400 Q672 362 716 362 Q762 362 768 400 V430 H664 Z" fill="#1f8a72" />
    <path d="M700 364 q4 -20 18 -16 q16 -6 18 18 Z" fill="#2b2118" />
  </Pénombre>
)

const Lavabo = () => (
  <Piece sol={330} haut="#d8eef0" bas="#b5dbe0">
    <path d="M300 0 V330 M400 0 V330 M500 0 V330 M600 0 V330 M700 0 V330 M100 0 V330 M200 0 V330 M0 60 H800 M0 140 H800 M0 220 H800 M0 300 H800" stroke="#fff" strokeWidth="3" opacity="0.8" />
    <rect x="560" y="70" width="150" height="130" rx="16" fill="#c9803f" />
    <rect x="570" y="80" width="130" height="110" rx="10" fill="#eaf8fb" />
    <path d="M590 170 L660 92 M620 176 L686 104" stroke="#fff" strokeWidth="9" />
    <path d="M616 236 V218 q0 -14 14 -14 h16" stroke="#9aa3b2" strokeWidth="10" fill="none" strokeLinecap="round" />
    <path d="M646 212 q-2 20 0 44" stroke="#5fb8e0" strokeWidth="7" strokeLinecap="round" fill="none" />
    <path d="M536 252 H752 Q744 312 690 318 H600 Q546 312 536 252 Z" fill="#fff" />
    <path d="M620 318 H668 V400 H620 Z" fill="#dfe7ec" />
    <path d="M530 246 H758 V260 H530 Z" fill="#dfe7ec" />
    <Vue n="savon" x={722} y={250} h={36} />
    <Vue n="garcon-port" x={500} y={440} h={200} ombre={40} />
    <path d="M556 306 q8 -12 8 -2 q0 8 -8 2 M578 328 q8 -12 8 -2 q0 8 -8 2 M540 340 q8 -12 8 -2 q0 8 -8 2" fill="#5fb8e0" stroke="#5fb8e0" strokeWidth="3" />
    <Trio x={66} y={442} h={178} />
  </Piece>
)

const PetitCoin = () => (
  <Pénombre fenetre={190}>
    <Halo x={560} y={330} r={220} force={0.75} />
    <Tapis x={430} y={372} w={270} h={66} />
    <LaVoisine tete="portrait-fille" ton="#a86bb8" ombre="#6d3d80" x={565} y={424} h={112} />
    <path d="M498 428 Q498 392 565 392 Q632 392 632 428 Q632 438 565 438 Q498 438 498 428 Z" fill="#b87cc6" />
    <path d="M520 424 Q565 402 610 424" stroke="#6d3d80" strokeWidth="4" fill="none" />
    <Lanterne x={740} y={432} h={92} />
    <g transform="translate(690 190) scale(1.15)">
      <TapisDePriere />
    </g>
    <Trio x={66} y={442} h={178} />
  </Pénombre>
)

const Entree = () => (
  <Piece sol={330} haut="#ffe0ad" bas="#f0be86">
    <path d="M300 78 H560" stroke="#8b5a34" strokeWidth="12" strokeLinecap="round" />
    <g transform="translate(360 88)">
      <ManteauPendu />
    </g>
    <path d="M470 78 v16 M520 78 v16" stroke="#8b5a34" strokeWidth="7" strokeLinecap="round" />
    <path d="M630 330 V150 a62 62 0 0 1 124 0 V330 Z" fill="#8b4a22" />
    <path d="M640 330 V152 a52 52 0 0 1 104 0 V330 Z" fill="#24357f" />
    <circle cx="672" cy="140" r="2.4" fill="#fff" />
    <circle cx="712" cy="170" r="2.4" fill="#fff" />
    <circle cx="690" cy="206" r="2" fill="#fff" />
    <Halo x={470} y={190} r={190} force={0.35} />
    <DocteurSaid x={500} y={438} h={134} />
    <LaVoisine tete="portrait-maman" ton="#4f8a9b" ombre="#2d5e6c" x={736} y={436} h={122} />
    <Vue n="garcon-port" x={594} y={440} h={150} ombre={30} />
    <Vue n="fille-port" x={660} y={442} h={140} ombre={28} />
    <Vue n="garcon-oasis" x={428} y={444} h={106} ombre={22} />
    <Trio x={66} y={442} h={186} />
  </Piece>
)

const Chemin = () => (
  <Aube t={1}>
    <Horizon y={240} />
    <Vue n="mosquee" x={620} y={372} h={320} />
    <Halo x={620} y={320} r={190} force={0.55} />
    <path d="M0 372 H800 V450 H0 Z" fill="#a57a72" />
    <path d="M520 372 H720 L640 450 H120 Z" fill="#c79a86" />
    <LeProfesseur x={690} y={428} h={112} />
    <LeCommercant x={600} y={430} h={106} />
    <VieilOncle x={506} y={434} h={104} />
    <DocteurSaid x={400} y={440} h={122} />
    <Vue n="garcon-port" x={318} y={442} h={146} ombre={30} />
    <Trio x={56} y={444} h={166} />
  </Aube>
)

export const DECORS_17 = { arrivee17: Arrivee, dortoir: Dortoir, lavabo: Lavabo, coin17: PetitCoin, entree17: Entree, chemin17: Chemin }

export const LIEUX_17: Partial<Record<keyof typeof DECORS_17, Record<string, [number, number, number, number]>>> = {
  dortoir: { appel: [610, 6, 72, 128], lit: [540, 210, 258, 238] },
  lavabo: { salleDeBain: [2, 2, 496, 440] },
  entree17: { manteau: [20, 2, 132, 400], lunettes: [234, 23, 70, 38] },
  chemin17: { mosquee: [546, 2, 156, 192] },
}
