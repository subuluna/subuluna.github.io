/** Les lieux du chapitre 13, « Celle-ci, celle-là » : la terrasse, la place en fête, l'œuf, la voiture bleue. */
import type { ReactNode } from 'react'
import { Vue } from './decors-01'
import { Halo } from './decors-03'
import { Pose } from './decors-04'
import { Montre } from './objets-06'
import { Marmite } from './objets-11'
import { Passant } from './objets-05'
import { LeDirecteur } from './objets-07'
import { Portiere } from './objets-13'
import { Fanions, LaDocteure, LaVoisine, LInfirmiere, LeVoisin, Maison, Rue, Table, Trio } from './quartier'

const Terrasse = ({ children }: { children?: ReactNode }) => (
  <Rue y={300}>
    <Maison x={470} y={96} w={170} h={204} ton="#f2c9a0" porte="#c0693a" />
    <Maison x={660} y={120} w={170} h={180} ton="#f7dcb4" />
    <Fanions y={70} creux={36} />
    {children}
    <path d="M0 392 H470 V450 H0 Z" fill="#d9935c" />
    <path d="M0 384 H478 V400 H0 Z" fill="#f3c896" />
  </Rue>
)

const DeLaHaut = () => (
  <Terrasse>
    <LaVoisine tete="portrait-fille" ton="#4a9fa8" ombre="#27707a" x={560} y={420} h={92} />
    <Table x={690} y={360} w={150} h={64} />
    <Trio x={70} y={386} h={190} />
  </Terrasse>
)

const QuatreVoisines = () => (
  <Terrasse>
    <LaDocteure x={530} y={410} h={92} />
    <LInfirmiere x={614} y={404} h={90} />
    <LaVoisine tete="portrait-maman" ton="#4f8a5b" ombre="#2f6040" x={696} y={422} h={122} />
    <LaVoisine tete="portrait-mere" ton="#e0a53c" ombre="#a86f1a" x={764} y={420} h={66} />
    <Trio x={70} y={386} h={190} />
  </Terrasse>
)

const Place = ({ children }: { children: ReactNode }) => (
  <Rue>
    <Maison x={-20} y={122} w={230} h={254} ton="#f7dcb4" porte="#3c62a8" />
    <Maison x={596} y={116} w={230} h={260} ton="#f2c9a0" />
    <Fanions y={44} creux={40} />
    {children}
  </Rue>
)

const Festin = () => (
  <Place>
    <LaVoisine tete="portrait-fille" ton="#e07b39" ombre="#a34d18" x={356} y={398} h={122} />
    <LaVoisine tete="portrait-mere" ton="#d1678a" ombre="#94395a" x={452} y={398} h={122} />
    <LeVoisin x={724} y={436} h={132} />
    <Passant qui="hamid" x={614} y={438} s={0.98} flip />
    <Table x={404} y={362} w={270} h={76} />
    <Pose x={316} y={361} h={66}>
      <Marmite />
    </Pose>
    <Vue n="dattes" x={496} y={362} h={52} />
    <Pose x={388} y={362} h={44}>
      <Montre />
    </Pose>
    <Pose x={432} y={362} h={44}>
      <g style={{ filter: 'hue-rotate(150deg)' }}>
        <Montre />
      </g>
    </Pose>
    <Trio x={60} y={444} h={186} />
  </Place>
)

const Oeuf = () => (
  <Place>
    <Vue n="arbre" x={396} y={384} h={250} />
    <Halo x={456} y={414} r={90} force={0.8} />
    <Trio x={64} y={442} h={188} />
    <Vue n="oeuf" x={456} y={436} h={48} ombre={18} />
    <Vue n="coq" x={616} y={438} h={128} ombre={36} />
    <Vue n="poule" x={724} y={440} h={110} ombre={36} />
  </Place>
)

const Bleue = () => (
  <Place>
    <g style={{ filter: 'hue-rotate(75deg) saturate(0.9)' }}>
      <Vue n="voiture" x={334} y={404} h={148} w={212} ombre={90} />
    </g>
    <Vue n="voiture" x={560} y={424} h={184} w={264} ombre={112} />
    <Vue n="canard" x={420} y={440} h={62} ombre={20} />
    <LeDirecteur x={742} y={440} h={150} />
    <Trio x={56} y={444} h={176} />
  </Place>
)

const Couveuse = () => (
  <Place>
    <g transform="translate(436 436)">
      <Portiere />
    </g>
    <Trio x={54} y={446} h={176} sauf="ibrahim" />
    <LeDirecteur x={748} y={444} h={150} />
  </Place>
)

export const DECORS_13 = { hauteur: DeLaHaut, voisines: QuatreVoisines, festin: Festin, oeuf13: Oeuf, bleue: Bleue, couveuse: Couveuse }

export const LIEUX_13: Partial<Record<keyof typeof DECORS_13, Record<string, [number, number, number, number]>>> = {
  voisines: { doctoresse: [530, 158, 118, 288], infirmiere: [650, 178, 126, 268] },
  festin: { marmite: [222, 278, 224, 102], montre: [600, 62, 52, 62] },
  oeuf13: { oeuf: [326, 333, 106, 114], coq: [600, 123, 198, 146], poule: [580, 263, 158, 172] },
  bleue: { voiture: [552, 2, 246, 446], canard: [548, 116, 164, 158], directeur: [160, 2, 206, 136] },
  couveuse: { canard: [588, 190, 154, 148], oeuf: [540, 338, 186, 66], directeur: [45, 2, 288, 152] },
}
