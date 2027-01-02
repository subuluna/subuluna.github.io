/** Les lieux du chapitre 34, « Elles sont sorties ». */
import { Vue } from './decors-01'
import { Etage } from './decors-24'
import { Table } from './quartier'
import { EnRue, Chez, SurLeToit, Qui, Ob, scenes } from './lieux'

/** Une paire de baskets, sous une blouse. */
const Baskets = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-34 0 q0 -16 14 -16 h12 v16 Z M8 0 v-16 h12 q14 0 14 16 Z" fill="#e0393e" />
    <path d="M-36 0 h30 v5 h-30 Z M6 0 h30 v5 h-30 Z" fill="#fff" stroke="#9aa3b2" />
  </g>
)
/** Un petit poste de radio. */
export const Poste = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M20 -60 L52 -104" stroke="#5b6472" strokeWidth="4" strokeLinecap="round" />
    <rect x="-46" y="-60" width="92" height="60" rx="8" fill="#8b93a3" stroke="#4b5363" strokeWidth="3" />
    <circle cx="-18" cy="-30" r="19" fill="#4b5363" /><circle cx="-18" cy="-30" r="10" fill="#c3c9d4" />
    <rect x="10" y="-48" width="28" height="12" rx="2" fill="#ffe7a8" /><circle cx="17" cy="-18" r="6" fill="#c8274f" /><circle cx="34" cy="-18" r="6" fill="#fff" />
  </g>
)

export const [DECORS_34, LIEUX_34] = scenes({
  baskets34: (
    <EnRue>
      <Ob n="hopital" x={420} y={384} h={270} />
      <Qui n="docteure" x={420} y={436} h={206} z="doctoresse" />
      <Qui n="infirmiere" x={520} y={440} h={204} z="infirmiere" />
      <Qui n="docteure" x={620} y={436} h={202} />
      <Qui n="infirmiere" x={716} y={440} h={204} />
      <Baskets x={420} y={436} /><Baskets x={520} y={440} /><Baskets x={620} y={436} /><Baskets x={716} y={440} />
      <Vue n="fille-oasis" x={160} y={440} h={186} ombre={32} />
    </EnRue>
  ),
  sortie34: (
    <EnRue>
      <Ob n="hopital" x={470} y={384} h={290} />
      <Qui n="docteur" x={360} y={432} h={214} />
      <Qui n="docteure" x={560} y={438} h={210} z="doctoresse" />
      <Baskets x={560} y={438} />
      <Qui n="infirmiere" x={690} y={436} h={206} z="infirmiere" />
      <Baskets x={690} y={436} />
      <Vue n="fille-oasis" x={160} y={440} h={186} ombre={32} />
    </EnRue>
  ),
  rue34: (
    <EnRue>
      <Ob n="porte" x={660} y={384} h={200} />
      <Qui n="docteure" x={560} y={438} h={210} z="doctoresse" />
      <Baskets x={560} y={438} />
      <Qui n="saida" x={320} y={438} h={164} z="fille" />
      <Qui n="fatima" x={396} y={440} h={166} />
      <Qui n="khadija" x={472} y={438} h={164} />
      <Vue n="fille-oasis" x={160} y={440} h={182} ombre={32} />
    </EnRue>
  ),
  visite34: (
    <Chez mur="#fbe6c4" bas="#e9c48e">
      <Ob n="canape" x={560} y={400} h={170} />
      <Qui n="tante" x={560} y={414} h={200} z="professeur" />
      <Qui n="docteure" x={390} y={436} h={214} z="doctoresse" />
      <Ob n="verre" x={690} y={420} h={52} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${330 + i * 84} ${100 + (i % 2) * 14})`}>
          <rect x="-32" y="-38" width="64" height="76" rx="4" fill="#fff" stroke="#c9803f" strokeWidth="4" />
          <Vue n={['portrait-fille', 'portrait-mere', 'portrait-maman', 'fille-ciel'][i]} x={0} y={32} h={58} />
        </g>
      ))}
      <Vue n="fille-oasis" x={160} y={440} h={186} ombre={32} />
    </Chez>
  ),
  filles34: (
    <Etage n="3">
      <Qui n="saida" x={420} y={438} h={176} z="fille" />
      <Qui n="fatima" x={510} y={436} h={164} />
      <Qui n="khadija" x={594} y={438} h={150} />
      <Qui n="docteure" x={710} y={436} h={210} />
      <Vue n="fille-oasis" x={200} y={440} h={184} ombre={32} />
    </Etage>
  ),
  toit34: (
    <SurLeToit>
      <Table x={430} y={366} w={170} h={70} />
      <Ob n="verre" x={390} y={368} h={42} />
      <Vue n="verrevide" x={432} y={368} h={42} />
      <Vue n="verrevide" x={474} y={368} h={42} />
      <Qui n="marwan" x={560} y={436} h={214} />
      <Qui n="docteure" x={320} y={436} h={208} />
      <Poste x={644} y={424} s={1} />
      <Vue n="fille-oasis" x={170} y={440} h={184} ombre={32} />
    </SurLeToit>
  ),
}, {
  sortie34: { hopital: [290, 2, 372, 385], doctoresse: [190, 118, 260, 328], infirmiere: [620, 80, 176, 358] },
  rue34: { porte: [10, 2, 105, 440], doctoresse: [50, 68, 170, 370], fille: [390, 115, 100, 232] },
  filles34: { fille: [38, 166, 165, 282] },
  visite34: { canape: [2, 372, 188, 78], doctoresse: [385, 158, 170, 292], professeur: [500, 20, 72, 142], verre: [526, 408, 54, 42] },
  toit34: { verre: [450, 357, 50, 62] },
})
