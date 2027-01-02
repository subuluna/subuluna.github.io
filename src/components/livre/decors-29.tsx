/** Les lieux du chapitre 29, « Qui est sorti ? ». */
import { Vue } from './decors-01'
import { EnClasse, EnCour, EnRue, Nous, Qui, Ob, Ici, scenes } from './lieux'

export const [DECORS_29, LIEUX_29] = scenes({
  cloche29: (
    <EnCour>
      <Qui n="papa" x={410} y={432} h={228} z="pere" />
      <Qui n="saad" x={300} y={438} h={150} z="garcon" />
      <Qui n="anas" x={520} y={440} h={158} />
      <Qui n="saida" x={600} y={436} h={156} />
      <Vue n="ballon" x={666} y={300} h={44} />
      <Vue n="cloche" x={420} y={92} h={70} />
      <Nous h={178} />
    </EnCour>
  ),
  sortie29: (
    <EnCour>
      <Ob n="arbre" x={730} y={394} h={230} />
      <Qui n="saad" x={420} y={436} h={164} z="garcon" />
      <Qui n="zaynab" x={560} y={430} h={210} z="professeur" />
      <Qui n="papa" x={326} y={436} h={224} />
      <Nous h={180} />
    </EnCour>
  ),
  femmes29: (
    <EnRue>
      <Ob n="maison" x={620} y={392} h={250} />
      <Qui n="directrice" x={530} y={434} h={214} />
      <Qui n="papa" x={380} y={436} h={226} />
      <Ob n="carnet" x={440} y={344} h={42} />
      <Nous h={182} sauf="layla" />
    </EnRue>
  ),
  ambulance29: (
    <EnRue>
      <Ob n="hopital" x={680} y={384} h={250} />
      <g style={{ filter: 'grayscale(1) brightness(1.15)' }}><Vue n="voiture" x={500} y={428} h={150} ombre={80} /></g>
      <Ici z="voiture" x={500} y={428} w={210} h={130} />
      <Vue n="portrait-docteur" x={478} y={348} h={52} />
      <Vue n="layla" x={530} y={350} h={64} />
      <Qui n="papa" x={320} y={436} h={224} z="pere" />
      <Nous h={178} sauf="layla" />
    </EnRue>
  ),
  grille29: (
    <EnRue mosquee>
      <Ici z="mosquee" x={330} y={378} w={250} h={250} />
      <Qui n="papa" x={420} y={446} h={190} z="pere" />
      <path d="M340 430 H760 V450 H340 Z" fill="#c9b089" />
      <Qui n="isa" x={560} y={436} h={214} z="garcon" />
      <Vue n="dattes" x={490} y={432} h={40} />
      <Nous h={178} sauf="layla" />
    </EnRue>
  ),
  devant29: (
    <EnClasse mot="مَنِ الْفَتَاةُ ؟">
      <Vue n="chaise" x={620} y={436} h={130} />
      <Qui n="maman" x={616} y={430} h={196} z="mere" />
      <path d="M600 396 h34 v14 h-34 Z" fill="#fff" stroke="#b9c7d1" strokeWidth="2" />
      <Qui n="khadija" x={500} y={438} h={176} />
      <Qui n="papa" x={390} y={438} h={224} />
      <Nous h={178} />
    </EnClasse>
  ),
}, {
  sortie29: { arbre: [4, 2, 280, 160], professeur: [652, 31, 130, 245], garcon: [382, 233, 180, 216] },
  femmes29: { carnet: [185, 305, 118, 82], maison: [610, 60, 188, 275] },
  ambulance29: { hopital: [400, 2, 398, 150], pere: [10, 63, 212, 380], voiture: [330, 151, 468, 295] },
  grille29: { pere: [20, 12, 220, 260], mosquee: [645, 2, 118, 150], garcon: [440, 42, 290, 400] },
  devant29: { mere: [275, 110, 270, 336] },
})
