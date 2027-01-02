/** Les lieux du chapitre 24, « As-tu un frère ? ». */
import type { ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Vue } from './decors-01'
import { Halo, Tapis } from './decors-03'
import { Piece } from './decors-04'
import { EnRue, Mot, Nous, Ob, Qui, scenes } from './lieux'
import { LeVoisin, Table } from './quartier'

const CompteurDessine = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <g>
    <LeVoisin x={x} y={y} h={h / 1.62} ton="#5b6472" ombre="#363d49" tete="portrait-roux" />
    <g transform={`translate(${x} ${y - h * 0.93}) scale(${h / 220})`}>
      <path d="M-46 -4 H46 V6 H-46 Z M-28 -40 H28 L32 -2 H-32 Z" fill="#363d49" />
      <path d="M-30 -12 H30 V-4 H-30 Z" fill="#c8274f" />
    </g>
    <g transform={`translate(${x + h * 0.23} ${y - h * 0.36}) rotate(8)`}>
      <rect x="-26" y="-34" width="52" height="68" rx="5" fill="#a9632f" />
      <rect x="-21" y="-26" width="42" height="56" fill="#fff" />
      <path d="M-14 -16 h28 M-14 -4 h20 M-14 8 h26 M-14 20 h16" stroke="#9aa3b2" strokeWidth="3" />
    </g>
  </g>
)
const Compteur = ({ x, y, h }: { x: number; y: number; h: number }) => (illustration('fuad') ? <Vue n="fuad" x={x} y={y} h={h * 1.06} ombre={h * 0.2} /> : <CompteurDessine x={x} y={y} h={h} />)

/** Un étage : le palier, son numéro et ses portes. */
export const Etage = ({ n, children, portes = [300, 640] }: { n: string; children?: ReactNode; portes?: number[] }) => (
  <Piece sol={334} haut="#f3e2c0" bas="#e0c391">
    {portes.map((x) => (
      <Vue key={x} n="porte" x={x} y={338} h={220} />
    ))}
    <Mot x={394} y={56} w={66} h={52} t={34}>
      {n}
    </Mot>
    {children}
  </Piece>
)

export const [DECORS_24, LIEUX_24] = scenes({
  planchette24: (
    <EnRue>
      <Vue n="maison" x={708} y={384} h={170} />
      <g>
        <path d="M250 384 V60 H470 V384 Z" fill="#f0c89d" />
        <path d="M240 44 H480 V64 H240 Z" fill="#c0693a" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M274 ${84 + i * 62} h40 v40 h-40 Z M340 ${84 + i * 62} h40 v40 h-40 Z M406 ${84 + i * 62} h40 v40 h-40 Z`} fill={i % 2 ? '#ffd86b' : '#78bfe0'} stroke="#fff" strokeWidth="4" />
        ))}
        <path d="M330 384 V338 a30 30 0 0 1 60 0 V384 Z" fill="#1f8a72" />
      </g>
      <Compteur x={580} y={440} h={218} />
      <Nous h={184} />
    </EnRue>
  ),
  premier24: (
    <Etage n="١">
      <Qui n="vendeur" x={640} y={430} h={222} z="grandpere" />
      <Compteur x={500} y={440} h={212} />
      <Qui n="faysal" x={360} y={438} h={130} z="garcon" />
      <Nous h={182} />
    </Etage>
  ),
  deuxieme24: (
    <Etage n="٢" portes={[290, 560]}>
      <Qui n="zaynab" x={330} y={432} h={206} />
      <Ob n="livre" x={392} y={370} h={50} />
      <Qui n="docteure" x={560} y={432} h={212} z="doctoresse" />
      <Qui n="infirmiere" x={690} y={436} h={208} z="infirmiere" />
      <Nous h={180} />
    </Etage>
  ),
  troisieme24: (
    <Etage n="٣">
      <Qui n="ali" x={600} y={432} h={214} z="frere" />
      <g transform="translate(478 250) rotate(-5)">
        <rect x="-58" y="-62" width="116" height="122" rx="6" fill="#fff" stroke="#e6cfa8" strokeWidth="3" />
        <rect x="-48" y="-52" width="96" height="84" fill="#bfe0ef" />
        <Vue n="portrait-mere" x={-16} y={32} h={76} />
      </g>
      <Ob n="bebe" x={502} y={284} h={54} />
      <Nous h={182} />
    </Etage>
  ),
  quatrieme24: (
    <Etage n="٤">
      <Table x={520} y={350} w={260} h={80} />
      <Vue n="the" x={480} y={352} h={62} />
      <Vue n="dattes" x={572} y={352} h={54} />
      <Qui n="maitresse" x={700} y={436} h={216} z="mere" />
      <Compteur x={344} y={440} h={210} />
      <Nous h={176} />
    </Etage>
  ),
  ascenseur24: (
    <Piece sol={334} haut="#e3cfa6" bas="#c9a873">
      <path d="M430 344 V70 H750 V344 Z" fill="#7a4320" />
      <path d="M446 344 V86 H734 V344 Z" fill="#ffe3a0" />
      <Halo x={590} y={170} r={150} force={0.8} />
      <path d="M446 86 h26 V344 h-26 Z M708 86 h26 V344 h-26 Z" fill="#9aa3b2" />
      <Tapis x={480} y={318} w={220} h={36} />
      <Vue n="lanterne" x={680} y={180} h={80} />
      <Ob n="livre" x={668} y={332} h={52} />
      <Ob n="cahier" x={520} y={334} h={48} />
      <Qui n="karim" x={596} y={352} h={166} z="garcon" />
      <Mot x={590} y={24} w={190} h={42} t={24}>مَكْتَبُ كَرِيمٍ</Mot>
      <Compteur x={352} y={440} h={206} />
      <Nous h={178} />
    </Piece>
  ),
}, {
  premier24: { grandpere: [78, 28, 142, 215], garcon: [142, 235, 168, 212] },
  deuxieme24: { livre: [20, 135, 232, 92], doctoresse: [548, 58, 112, 385], infirmiere: [655, 78, 132, 365] },
  troisieme24: { frere: [450, 110, 185, 338], bebe: [692, 228, 62, 84] },
  quatrieme24: { mere: [2, 95, 228, 300] },
  ascenseur24: { livre: [560, 356, 114, 44], cahier: [468, 364, 92, 30], garcon: [488, 212, 130, 150] },
})
