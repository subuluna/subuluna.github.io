/** Les lieux du chapitre 33, « Les enfants de Muḥammad ». */
import { Vue } from './decors-01'
import { EnCour, EnRue, AuMarche, Nous, Qui, Ob, scenes } from './lieux'

/** Trois petits frères, du plus grand au plus petit. */
const Petits33 = ({ x, y }: { x: number; y: number }) => (
  <g>
    <Vue n="garcon-oasis" x={x} y={y} h={132} ombre={20} />
    <Vue n="garcon-oasis" x={x + 58} y={y} h={112} ombre={18} />
    <Vue n="garcon-oasis" x={x + 108} y={y} h={92} ombre={15} />
  </g>
)
const Fontaine = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-16 -60 h32 v-120 h-32 Z M-54 -180 h108 l-16 20 h-76 Z" fill="#e8d2ab" stroke="#c9a873" strokeWidth="3" />
    <path d="M0 -186 q-60 -40 -74 60 M0 -186 q60 -40 74 60 M0 -190 v-26" stroke="#6bb8dd" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M-170 -58 H170 L150 6 H-150 Z" fill="#e8d2ab" stroke="#c9a873" strokeWidth="4" />
    <ellipse cy="-58" rx="170" ry="18" fill="#6bb8dd" stroke="#c9a873" strokeWidth="6" />
  </g>
)

export const [DECORS_33, LIEUX_33] = scenes({
  fontaine33: (
    <EnRue>
      <Fontaine x={510} y={384} />
      <Petits33 x={450} y={438} />
      <Nous h={184} />
    </EnRue>
  ),
  peres33: (
    <AuMarche>
      <Qui n="vendeur" x={360} y={438} h={200} z="commercant" />
      <Qui n="epicier" x={450} y={440} h={206} />
      <Qui n="isa" x={540} y={438} h={202} />
      <Qui n="docteur" x={630} y={440} h={206} />
      <Qui n="roux" x={720} y={438} h={200} />
      <Nous h={178} />
    </AuMarche>
  ),
  indices33: (
    <EnRue>
      <Fontaine x={560} y={384} />
      <Petits33 x={490} y={438} />
      <Vue n="fille-oasis" x={370} y={440} h={170} />
      <Nous h={178} sauf="layla" />
    </EnRue>
  ),
  boutique33: (
    <EnRue>
      <Ob n="boutique" x={560} y={400} h={290} />
      <Qui n="ali" x={520} y={436} h={208} z="commercant" />
      <Qui n="isa" x={624} y={436} h={208} />
      <Petits33 x={290} y={440} />
      <Nous x={20} h={170} />
    </EnRue>
  ),
  filles33: (
    <EnCour>
      <Qui n="saida" x={460} y={438} h={170} z="fille" />
      <Qui n="fatima" x={540} y={436} h={172} />
      <Qui n="khadija" x={620} y={438} h={170} />
      <path d="M400 380 q150 90 300 0" stroke="#c8274f" strokeWidth="5" fill="none" />
      <Qui n="zaynab" x={720} y={436} h={206} z="soeur" />
      <Petits33 x={290} y={440} />
      <Nous x={20} h={170} />
    </EnCour>
  ),
  gardien33: (
    <EnCour>
      <Ob n="ecole" x={420} y={390} h={330} />
      <Qui n="ali" x={560} y={436} h={214} z="pere" />
      <Petits33 x={430} y={440} />
      <g transform="translate(690 210)">
        <rect x="-70" y="-60" width="140" height="120" rx="8" fill="#fffdf6" stroke="#a9632f" strokeWidth="6" />
        {[-36, 0, 36].map((k) => <g key={k}><circle cx={-44} cy={k} r="5" fill="#5b6472" /><rect x="-30" y={k - 12} width="86" height="24" rx="4" fill={k ? '#ffe7a8' : '#bfe0ef'} /></g>)}
      </g>
      <Nous h={178} />
    </EnCour>
  ),
}, {
  peres33: { commercant: [610, 178, 188, 265] },
  boutique33: { boutique: [85, 2, 214, 285], commercant: [304, 4, 218, 420] },
  gardien33: { ecole: [440, 28, 260, 80], pere: [8, 2, 200, 444] },
  filles33: { fille: [392, 1, 100, 160], soeur: [260, 120, 230, 325] },
})
