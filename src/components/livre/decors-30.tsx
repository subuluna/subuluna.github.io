/** Les lieux du chapitre 30, « Je pars à sept heures ». */
import { Vue } from './decors-01'
import { Halo } from './decors-03'
import { LeSalon } from './decors-27'
import { Table } from './quartier'
import { EnRue, Chez, EnCuisine, DansLaNuit, Nous, Qui, Ob, Ici, scenes } from './lieux'

/** Une horloge aux chiffres arabes ; `h` : l'heure pile. */
export const Horloge30 = ({ x, y, r, h }: { x: number; y: number; r: number; h: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
    <circle r="100" fill="#fffdf6" stroke="#a9632f" strokeWidth="12" />
    {['١٢', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠', '١١'].map((c, i) => (
      <text key={c} x={74 * Math.sin((i * Math.PI) / 6)} y={-74 * Math.cos((i * Math.PI) / 6) + 10} textAnchor="middle" fontSize="28" fontFamily="Amiri" fill="#26346f">{c}</text>
    ))}
    <path d="M0 0 V-58" stroke="#26346f" strokeWidth="6" strokeLinecap="round" />
    <path d={`M0 0 L${38 * Math.sin((h * Math.PI) / 6)} ${-38 * Math.cos((h * Math.PI) / 6)}`} stroke="#c8274f" strokeWidth="9" strokeLinecap="round" />
    <circle r="7" fill="#26346f" />
  </g>
)

export const [DECORS_30, LIEUX_30] = scenes({
  aube30: (
    <DansLaNuit>
      <Ob n="mosquee" x={560} y={384} h={260} />
      <Qui n="papa" x={360} y={436} h={230} />
      <Horloge30 x={440} y={90} r={56} h={7} />
      <Nous h={182} />
    </DansLaNuit>
  ),
  horloge30: (
    <EnCuisine>
      <Horloge30 x={360} y={150} r={92} h={7} />
      <Qui n="papa" x={560} y={436} h={226} />
      <Ob n="poule" x={680} y={440} h={74} />
      <Nous h={182} />
    </EnCuisine>
  ),
  repas30: (
    <Chez mur="#fff0d6" bas="#f6d9ae" nuit>
      <Qui n="papa" x={360} y={420} h={222} />
      <Qui n="marwan" x={620} y={420} h={212} />
      <Qui n="maman" x={490} y={410} h={204} />
      <Table x={490} y={356} w={380} h={86} />
      <Ob n="pain" x={420} y={360} h={54} />
      <Vue n="manger" x={530} y={362} h={70} />
      <Nous h={178} />
    </Chez>
  ),
  dodo30: (
    <LeSalon soir>
      <Qui n="papa" x={430} y={400} h={214} />
      <Qui n="jaddi" x={590} y={398} h={196} />
      <path d="M640 170 h22 l-22 26 h22 M676 130 h30 l-30 34 h30" stroke="#5d4186" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Ici z="grandpere" x={590} y={344} w={140} h={150} />
      <Horloge30 x={480} y={350} r={34} h={10} />
      <Nous h={178} />
    </LeSalon>
  ),
  fajr30: (
    <DansLaNuit>
      <Ob n="mosquee" x={500} y={384} h={300} />
      <Vue n="lanterne" x={300} y={300} h={90} />
      <Halo x={300} y={260} r={110} force={0.6} />
      <Qui n="papa" x={330} y={438} h={224} />
      <Qui n="roux" x={680} y={438} h={210} z="garcon" />
      <Nous h={182} />
    </DansLaNuit>
  ),
  bus30: (
    <EnRue>
      <Ob n="bus" x={570} y={426} h={210} />
      <Qui n="papa" x={340} y={438} h={224} />
      <Horloge30 x={420} y={70} r={44} h={7} />
      <Qui n="maman" x={420} y={440} h={208} />
      <Nous h={178} />
    </EnRue>
  ),
}, {
  repas30: { pain: [145, 305, 190, 118] },
  dodo30: { grandpere: [15, 74, 345, 372] },
  fajr30: { mosquee: [348, 2, 160, 145], garcon: [512, 68, 192, 378] },
  bus30: { bus: [410, 2, 388, 445] },
  horloge30: { poule: [258, 320, 130, 130] },
})
