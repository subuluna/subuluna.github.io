/** Les lieux du chapitre 35, « Ceux-ci, ceux-là ». */
import { Vue } from './decors-01'
import { Halo } from './decors-03'
import { EnRue, DansLaNuit, SurLeToit, Nous, Qui, Ob, Ici, scenes } from './lieux'

export const [DECORS_35, LIEUX_35] = scenes({
  toit35: (
    <SurLeToit>
      <Ob n="lune" x={620} y={110} h={64} />
      <Qui n="marwan" x={470} y={436} h={218} />
      <Qui n="jaddi" x={600} y={436} h={208} z="grandpere" />
      <Vue n="garcon-soleil" x={330} y={438} h={186} ombre={32} />
      <Vue n="ibrahim" x={220} y={440} h={140} ombre={24} />
    </SurLeToit>
  ),
  bancs35: (
    <DansLaNuit>
      <Ob n="mosquee" x={330} y={384} h={280} />
      <Vue n="lanterne" x={530} y={230} h={90} />
      <Halo x={530} y={200} r={120} force={0.5} />
      {(['anas', 'saad', 'khalid', 'nouveau', 'petit'] as const).map((n, i) => (
        <Qui key={n} n={n} x={440 + i * 70} y={436} h={150 - (i % 3) * 16} />
      ))}
      <Ici z="ami" x={580} y={436} w={330} h={150} />
      <circle cx="500" cy="440" r="7" fill="#3f7fd6" /><circle cx="560" cy="444" r="7" fill="#e0393e" /><circle cx="620" cy="440" r="7" fill="#3fa45c" />
    </DansLaNuit>
  ),
  savants35: (
    <DansLaNuit>
      <Ob n="mosquee" x={480} y={384} h={320} />
      <Qui n="ancien" x={400} y={432} h={210} z="homme" />
      <Qui n="oncle" x={510} y={436} h={204} />
      <Qui n="directeur" x={620} y={432} h={212} />
      <Qui n="ali" x={724} y={436} h={206} />
      <Ob n="livre" x={400} y={350} h={42} />
      <Vue n="livre" x={620} y={350} h={42} />
      <Vue n="garcon-soleil" x={170} y={440} h={180} ombre={32} />
    </DansLaNuit>
  ),
  femmes35: (
    <EnRue>
      <Qui n="maman" x={390} y={436} h={214} z="mere" />
      <Qui n="maitresse" x={500} y={438} h={212} />
      <Qui n="tante" x={620} y={434} h={206} />
      <Qui n="zaynab" x={720} y={438} h={204} />
      <Vue n="fruits" x={446} y={442} h={50} />
      <Vue n="garcon-soleil" x={170} y={440} h={180} ombre={32} />
    </EnRue>
  ),
  recit35: (
    <SurLeToit nuit>
      <Qui n="marwan" x={560} y={436} h={218} />
      <Vue n="lanterne" x={450} y={440} h={96} />
      <Halo x={450} y={400} r={130} force={0.7} />
      <Nous x={100} h={180} />
    </SurLeToit>
  ),
  nuit35: (
    <SurLeToit nuit>
      <Ob n="chat" x={540} y={318} h={82} />
      <Qui n="marwan" x={430} y={436} h={218} />
      <Vue n="garcon-soleil" x={250} y={440} h={186} ombre={32} />
    </SurLeToit>
  ),
}, {
  bancs35: { ami: [278, 28, 95, 155], mosquee: [488, 2, 165, 112] },
  savants35: { homme: [632, 105, 150, 345], livre: [280, 215, 60, 76], mosquee: [268, 1, 97, 118] },
  femmes35: { mere: [62, 141, 180, 309] },
  nuit35: { chat: [68, 112, 215, 148] },
})
