/** Les lieux du chapitre 23, « Ma maison, ta maison ». */
import { Vue } from './decors-01'
import { Halo } from './decors-03'
import { Piece } from './decors-04'
import { LeGrand } from './decors-20'
import { Vide } from './decors-22'
import { Mot, Nous, Ob, Qui, scenes } from './lieux'
import { Table } from './quartier'

const Carton = ({ x, y, s = 1, mot }: { x: number; y: number; s?: number; mot: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-56 -76 H56 V0 H-56 Z" fill="#c9975b" />
    <path d="M-56 -76 L-40 -92 H72 L56 -76 Z" fill="#e2b77c" />
    <path d="M56 -76 L72 -92 V-14 L56 0 Z" fill="#a97a42" />
    <path d="M-10 -76 H10 V-52 H-10 Z" fill="#f3e0b8" />
    <Mot x={0} y={-46} w={92} h={36} t={23} fond="#fffdf6" bord="#c8274f">
      {mot}
    </Mot>
  </g>
)

export const [DECORS_23, LIEUX_23] = scenes({
  bail23: (
    <Vide>
      <Ob n="porte" x={280} y={334} h={190} />
      <LeGrand x={500} y={432} h={152} />
      <Ob n="cle" x={420} y={190} h={62} />
      <Nous h={186} />
      <Carton x={690} y={436} mot="بَيْتِي" />
    </Vide>
  ),
  papier23: (
    <Vide>
      <Table x={470} y={330} w={230} h={96} />
      <g transform="translate(470 318) rotate(-4)">
        <path d="M-62 -92 H62 V6 H-62 Z" fill="#fff" stroke="#d8c6a6" strokeWidth="2" />
        <path d="M-46 -72 h50 M-46 -50 h34 M-46 -28 h60 M-46 -8 h42" stroke="#9aa3b2" strokeWidth="5" strokeLinecap="round" />
      </g>
      <LeGrand x={660} y={434} h={150} />
      <Ob n="maison" x={270} y={334} h={120} />
      <Nous h={182} />
    </Vide>
  ),
  etiquettes23: (
    <Vide>
      <Carton x={360} y={440} mot="بَيْتِي" />
      <Carton x={500} y={440} mot="أُمِّي" />
      <Carton x={430} y={350} s={0.96} mot="أَبِي" />
      <Carton x={640} y={440} mot="سَيَّارَتِي" />
      <Ob n="voiture" x={644} y={340} h={74} />
      <Qui n="ali" x={740} y={430} h={210} z="frere" />
      <Mot x={742} y={346} w={62} h={32} t={20} fond="#fffdf6" bord="#c8274f">أَخِي</Mot>
      <Nous h={182} />
    </Vide>
  ),
  palier23: (
    <Piece sol={334} haut="#f3e2c0" bas="#e0c391">
      <Ob n="porte" x={250} y={338} h={226} />
      <Mot x={420} y={90} w={74} h={56} t={36}>4</Mot>
      <Qui n="maitresse" x={560} y={430} h={214} z="mere" />
      <path d="M632 150 V404" stroke="#a9632f" strokeWidth="9" strokeLinecap="round" />
      <path d="M612 396 h40 l10 44 h-60 Z" fill="#e2b14a" />
      <Qui n="karim" x={710} y={438} h={156} z="garcon" />
      <Nous h={184} />
      <Mot x={330} y={316} w={76} h={36} t={24} fond="#fffdf6" bord="#c8274f">بَيْتُكِ</Mot>
    </Piece>
  ),
  noir23: (
    <>
      <rect width="800" height="450" fill="#1d2440" />
      <path d="M0 450 V330 H150 V360 H250 V390 H350 V420 H450 V450 Z" fill="#333d63" />
      <Halo x={620} y={250} r={230} force={0.75} />
      <path d="M470 450 V120 a150 150 0 0 1 300 0 V450 Z" fill="#46578f" />
      <Vue n="mosquee" x={650} y={330} h={150} />
      <Ob n="mosquee" x={650} y={330} h={150} />
      <path d="M470 330 h300 v120 h-300 Z" fill="#5c6da6" />
      <Qui n="marwan" x={560} y={438} h={214} />
      <path d="M606 330 L640 444" stroke="#f1d6b8" strokeWidth="7" strokeLinecap="round" />
      <Vue n="ibrahim" x={478} y={442} h={156} />
      <Vue n="fille-oasis" x={76} y={332} h={164} />
      <Vue n="garcon-soleil" x={186} y={362} h={164} />
      {[260, 340, 410].map((x, i) => (
        <g key={x} transform={`translate(${x} ${372 + i * 30}) rotate(${i * 14 - 16})`}>
          <rect x="-26" y="-13" width="52" height="24" rx="5" fill="#fffdf6" stroke="#c8274f" strokeWidth="2" />
        </g>
      ))}
    </>
  ),
  mur23: (
    <Piece sol={334} haut="#fdf3dc" bas="#f3e0b8">
      <Ob n="porte" x={330} y={338} h={210} />
      <Vue n="porte" x={490} y={338} h={210} />
      <Vue n="porte" x={660} y={338} h={234} />
      <Mot x={330} y={86} w={92} t={27} fond="#fffdf6" bord="#c8274f">بَيْتُهُ</Mot>
      <Mot x={490} y={86} w={92} t={27} fond="#fffdf6" bord="#c8274f">بَيْتُهَا</Mot>
      <g transform="translate(660 82)" stroke="#26346f" strokeWidth="4" fill="none" strokeLinecap="round">
        <circle cx="-18" cy="-26" r="10" /><path d="M-18 -16 V8 L-28 24 M-18 8 L-8 24 M-18 -8 L-32 2 M-18 -8 L0 2" />
        <circle cx="18" cy="-26" r="10" /><path d="M18 -16 V8 L8 24 M18 8 L28 24 M18 -8 L32 2 M18 -8 L0 2" />
      </g>
      <Qui n="karim" x={420} y={440} h={168} z="garcon" />
      <Nous h={182} />
    </Piece>
  ),
}, {
  bail23: { cle: [350, 32, 60, 106] },
  papier23: { maison: [462, 265, 215, 138] },
  etiquettes23: { frere: [245, 2, 265, 405], voiture: [272, 411, 118, 38] },
  palier23: { porte: [50, 2, 100, 210], mere: [108, 11, 262, 420], garcon: [56, 205, 88, 235] },
  noir23: { mosquee: [628, 10, 118, 110] },
  mur23: { porte: [112, 2, 205, 230], garcon: [306, 172, 248, 275] },
})
