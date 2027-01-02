/** Les lieux du chapitre 39, « Et vous, les sœurs ? ». */
import { Vue } from './decors-01'
import { Tapis } from './decors-03'
import { Etage } from './decors-24'
import { Table } from './quartier'
import { Chez, Qui, Ob, Mot, Tableau, scenes } from './lieux'

export const [DECORS_39, LIEUX_39] = scenes({
  secret39: (
    <Etage n="2" portes={[]}>
      <path d="M400 338 V80 H700 V338 Z" fill="#7a4320" />
      <path d="M416 338 V96 H684 V338 Z" fill="#ffe7a8" />
      <Tableau x={450} y={110} w={210} h={100} mot="Bonjour" />
      <Qui n="maman" x={630} y={356} h={176} z="mere" />
      <Qui n="tante" x={470} y={376} h={150} />
      <Qui n="zaynab" x={548} y={380} h={146} />
      <Vue n="fille-oasis" x={300} y={440} h={194} ombre={32} />
    </Etage>
  ),
  chute39: (
    <Chez mur="#fbe6c4" bas="#e9c48e">
      <Tapis x={90} y={384} w={360} h={60} />
      <Qui n="maitresse" x={400} y={420} h={206} z="soeur" />
      <Qui n="docteure" x={500} y={424} h={208} />
      <Qui n="infirmiere" x={594} y={420} h={204} z="infirmiere" />
      <Qui n="tante" x={690} y={424} h={202} />
      <g transform="rotate(68 190 420)"><Vue n="fille-oasis" x={190} y={474} h={180} /></g>
      <Mot x={420} y={110} w={300} h={62} t={34}>مَنْ أَنْتُنَّ ؟</Mot>
    </Chez>
  ),
  tableau39: (
    <Chez mur="#fbe6c4" bas="#e9c48e" fenetre={-300}>
      <Tableau x={300} y={50} w={330} h={170} mot="Bonjour" dessous="صَبَاحَ الْخَيْرِ" />
      <Qui n="maman" x={690} y={428} h={228} z="mere" />
      <Qui n="tante" x={360} y={438} h={196} />
      <Qui n="zaynab" x={460} y={440} h={196} />
      <Qui n="maitresse" x={560} y={438} h={196} />
      <Vue n="fille-oasis" x={170} y={440} h={184} ombre={32} />
    </Chez>
  ),
  date39: (
    <Chez mur="#fbe6c4" bas="#e9c48e" fenetre={-300}>
      <Ob n="annee" x={440} y={236} h={190} />
      <Ob n="examen" x={620} y={236} h={150} />
      <Qui n="docteure" x={440} y={438} h={214} />
      <Qui n="maman" x={620} y={438} h={214} z="mere" />
      <Vue n="fille-oasis" x={190} y={440} h={188} ombre={32} />
    </Chez>
  ),
  retour39: (
    <Etage n="2" portes={[300]}>
      <Qui n="tante" x={440} y={436} h={208} />
      <Qui n="zaynab" x={540} y={440} h={206} />
      <Qui n="maitresse" x={640} y={436} h={208} />
      {[430, 536, 640].map((x) => <ellipse key={x} cx={x + 40} cy="336" rx="15" ry="12" fill="#ffd23e" stroke="#c08d10" strokeWidth="2" />)}
      <Vue n="fille-oasis" x={170} y={440} h={184} ombre={32} />
    </Etage>
  ),
  gateau39: (
    <Chez mur="#fbe6c4" bas="#e9c48e">
      {[330, 420, 510, 600].map((x) => <Vue key={x} n="chaise" x={x} y={360} h={112} />)}
      <Vue n="chaise" x={330} y={444} h={140} />
      <Table x={540} y={380} w={200} h={64} />
      <Ob n="the" x={490} y={382} h={54} />
      <Vue n="sucreries" x={580} y={382} h={60} />
      <Qui n="maman" x={710} y={438} h={216} z="mere" />
      <Vue n="fille-oasis" x={180} y={440} h={188} ombre={32} />
    </Chez>
  ),
}, {
  chute39: { infirmiere: [540, 120, 105, 290], soeur: [640, 120, 156, 312] },
  tableau39: { mere: [515, 68, 205, 380] },
  date39: { annee: [98, 298, 284, 152], examen: [378, 334, 186, 116], mere: [60, 1, 215, 292] },
  gateau39: { mere: [10, 52, 245, 250], the: [248, 304, 202, 88] },
})
