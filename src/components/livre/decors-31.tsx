/** Les lieux du chapitre 31, « Un commerçant, des commerçants ». */
import { Vue } from './decors-01'
import { Etagere } from './decors-05'
import { LeGrand } from './decors-20'
import { Table } from './quartier'
import { AuMarche, Chez, EnCuisine, Nous, Qui, Ob, scenes } from './lieux'

export const [DECORS_31, LIEUX_31] = scenes({
  marche31: (
    <AuMarche>
      <Qui n="maman" x={390} y={440} h={220} z="mere" />
      <Qui n="vendeur" x={560} y={436} h={208} z="commercant" />
      <Ob n="fruits" x={690} y={444} h={76} />
      <Nous h={180} />
    </AuMarche>
  ),
  tujjar31: (
    <AuMarche>
      <Qui n="vendeur" x={440} y={400} h={196} z="commercant" />
      <Qui n="epicier" x={540} y={400} h={200} />
      <Qui n="ali" x={640} y={400} h={194} />
      <Qui n="paysan" x={736} y={404} h={196} />
      <Qui n="maman" x={330} y={442} h={214} z="mere" />
      <Nous h={178} />
    </AuMarche>
  ),
  melons31: (
    <AuMarche>
      <LeGrand x={440} y={432} h={150} />
      <Qui n="roux" x={680} y={436} h={156} />
      <Vue n="pasteque" x={540} y={440} h={96} />
      <Vue n="pasteque" x={612} y={442} h={56} />
      <Qui n="maman" x={326} y={442} h={208} />
      <Nous h={174} />
    </AuMarche>
  ),
  gens31: (
    <AuMarche>
      <Qui n="anas" x={420} y={440} h={176} z="ami" />
      <Qui n="khalid" x={500} y={440} h={176} />
      <Qui n="fatima" x={584} y={440} h={172} />
      <Qui n="saad" x={664} y={440} h={168} />
      <Qui n="maman" x={326} y={440} h={212} z="mere" />
      <Qui n="oncle" x={746} y={438} h={196} z="homme" />
      <Nous h={176} />
    </AuMarche>
  ),
  livres31: (
    <Chez mur="#f3e2c0" bas="#e0c391" fenetre={-300}>
      <Etagere x={330} y={120} w={430} />
      <Etagere x={330} y={214} w={430} />
      {Array.from({ length: 34 }, (_, k) => (
        <rect key={k} x={340 + (k % 17) * 24} y={(k < 17 ? 120 : 214) - 50 - ((k * 7) % 4) * 6} width="19" height={50 + ((k * 7) % 4) * 6} rx="2" fill={['#a81f3d', '#1f6f5c', '#26346f', '#d99a24', '#7a4320'][k % 5]} />
      ))}
      <Table x={540} y={350} w={260} h={90} />
      <Ob n="livre" x={500} y={352} h={62} />
      <Vue n="livre" x={584} y={352} h={52} />
      <Qui n="ancien" x={700} y={436} h={214} z="homme" />
      <Qui n="maman" x={340} y={440} h={216} z="mere" />
      <Nous h={178} />
    </Chez>
  ),
  retour31: (
    <EnCuisine nuit>
      <Table x={420} y={350} w={270} h={92} />
      <Ob n="livre" x={380} y={352} h={60} />
      <Ob n="stylo" x={470} y={350} h={48} />
      <Qui n="maman" x={620} y={436} h={224} z="mere" />
      <Nous h={184} />
    </EnCuisine>
  ),
}, {
  tujjar31: { commercant: [4, 146, 270, 266], mere: [378, 84, 205, 364] },
  gens31: { mere: [2, 32, 118, 250], homme: [532, 32, 250, 212] },
  livres31: { homme: [8, 20, 255, 272], mere: [388, 45, 170, 190], livre: [265, 170, 122, 82] },
  retour31: { mere: [215, 12, 212, 198], livre: [305, 212, 174, 98], stylo: [302, 152, 38, 84] },
})
