/** Les lieux du chapitre 32, « Ce sont mes amis ». */
import { Vue } from './decors-01'
import { Table } from './quartier'
import { EnClasse, ALaBiblio, AuParvis, Nous, Qui, Ob, Ici, scenes } from './lieux'

export const [DECORS_32, LIEUX_32] = scenes({
  classe32: (
    <EnClasse mot="هَؤُلَاءِ زُمَلَائِي" tables>
      <Qui n="papa" x={330} y={400} h={218} />
      <Qui n="anas" x={440} y={390} h={150} z="ami" />
      <Qui n="khadija" x={520} y={390} h={150} />
      <Qui n="khalid" x={600} y={390} h={150} />
      <Vue n="moineau" x={704} y={92} h={36} />
    </EnClasse>
  ),
  mains32: (
    <EnClasse mot="زُمَلَاءُ">
      <Qui n="papa" x={340} y={438} h={226} />
      <Qui n="anas" x={450} y={440} h={176} z="ami" />
      <Qui n="khadija" x={534} y={440} h={172} />
      <Qui n="nouveau" x={616} y={440} h={176} />
      <Qui n="khalid" x={700} y={440} h={176} />
      <Nous h={176} />
    </EnClasse>
  ),
  riches32: (
    <EnClasse mot="أَغْنِيَاءُ">
      <Table x={520} y={360} w={260} h={80} />
      {Array.from({ length: 15 }, (_, k) => (
        <circle key={k} cx={450 + (k % 6) * 28 + (k > 5 ? 14 : 0) + (k > 10 ? 14 : 0)} cy={352 - (k > 10 ? 40 : k > 5 ? 20 : 0)} r="14" fill="#8b4a24" stroke="#d99a24" strokeWidth="4" />
      ))}
      <Qui n="papa" x={340} y={438} h={226} />
      <Qui n="fatima" x={690} y={438} h={174} z="commercant" />
      <Nous h={178} />
    </EnClasse>
  ),
  cour32: (
    <AuParvis>
      <Qui n="papa" x={360} y={430} h={214} />
      {(['anas', 'saad', 'khalid', 'nouveau', 'petit'] as const).map((n, i) => (
        <Qui key={n} n={n} x={440 + i * 72} y={432} h={156 - (i % 3) * 14} />
      ))}
      <Nous h={178} />
    </AuParvis>
  ),
  bibli32: (
    <ALaBiblio>
      <Ici z="bibliotheque" x={515} y={290} w={520} h={270} />
      <Qui n="papa" x={340} y={438} h={226} />
      <Qui n="anas" x={520} y={436} h={164} z="ami" />
      <Qui n="khadija" x={610} y={436} h={164} />
      <Qui n="khalid" x={700} y={436} h={164} />
      <Vue n="garcon-soleil" x={210} y={442} h={180} ombre={30} />
    </ALaBiblio>
  ),
  fond32: (
    <EnClasse mot="طَالِبٌ جَدِيدٌ">
      <Qui n="prof" x={330} y={420} h={224} />
      <Qui n="jaddi" x={560} y={430} h={214} z="grandpere" />
      <Table x={560} y={372} w={170} h={72} />
      <Ob n="cahier" x={550} y={374} h={48} />
      <Ob n="stylo" x={612} y={372} h={36} />
      <Qui n="papa" x={710} y={438} h={220} />
      <Nous h={178} />
    </EnClasse>
  ),
}, {
  mains32: { ami: [402, 96, 134, 250] },
  riches32: { commercant: [514, 62, 284, 384] },
  fond32: { grandpere: [445, 110, 312, 220], cahier: [500, 332, 240, 38], stylo: [552, 266, 44, 66] },
  bibli32: { ami: [112, 122, 270, 275], bibliotheque: [320, 2, 260, 115] },
})
