/** Les lieux du chapitre 18, « L'élève studieux ». */
import { Vue } from './decors-01'
import { Pupitre } from './decors-07'
import { AuCahier, Chez, EnClasse, EnCour, Nous, Ob, Qui, scenes } from './lieux'
import { Etal, Matin } from './decors-05'

const TableNeuve = ({ x = 400, y = 446 }: { x?: number; y?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-104 -72 H104 V-54 H-104 Z" fill="#ffd98f" />
    <path d="M-92 -54 H92 V4 H-92 Z" fill="#d99a4a" />
    <path d="M-80 -42 H80 V-8 H-80 Z" fill="#b97a30" />
    <path d="M-60 -84 l4 -12 4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 Z M64 -92 l3 -9 3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 Z" fill="#fff" />
  </g>
)

export const [DECORS_18, LIEUX_18] = scenes({
  cour18: (
    <EnCour>
      <Qui n="prof" x={560} y={436} h={214} />
      <TableNeuve x={420} />
      <Nous h={190} />
    </EnCour>
  ),
  rang18: (
    <EnClasse mot="مُجْتَهِدٌ">
      <Qui n="prof" x={694} y={420} h={222} />
      <Nous h={176} />
      <TableNeuve x={446} />
    </EnClasse>
  ),
  riche18: (
    <>
      <Matin />
      <Etal />
      <Qui n="abbas" x={490} y={430} h={236} z="commercant" />
      <Nous h={184} />
      <Ob n="pomme" x={392} y={440} h={62} />
      <Ob n="fruits" x={690} y={440} h={86} />
    </>
  ),
  moineau18: (
    <EnClasse mot="عُصْفُورٌ">
      <Ob n="oiseau" x={92} y={214} h={62} />
      <Vue n="ibrahim" x={190} y={440} h={176} flip ombre={34} />
      <Qui n="prof" x={330} y={420} h={218} />
      <Vue n="garcon-village" x={660} y={446} h={170} />
      <Pupitre x={640} y={452} w={190} />
      <Ob n="cahier" x={600} y={386} h={56} />
      <Vue n="oreiller" x={690} y={386} h={50} />
    </EnClasse>
  ),
  carte18: (
    <Chez mur="#fff0d6" bas="#f6d9ae" fenetre={90}>
      <g transform="rotate(-4 540 190)">
        <rect x="330" y="50" width="410" height="270" rx="8" fill="#3a2414" opacity="0.18" transform="translate(7 9)" />
        <rect x="330" y="50" width="410" height="270" rx="8" fill="#fffdf6" />
        <rect x="346" y="66" width="240" height="238" fill="#1b2560" />
        <Ob n="ville" x={466} y={296} h={218} />
        <path d="M604 130 H722 M604 160 H722 M604 190 H700" stroke="#9aa3b2" strokeWidth="4" strokeLinecap="round" />
        <rect x="676" y="66" width="48" height="50" fill="#c8274f" />
        <text x="664" y="262" textAnchor="middle" fontSize="28" fontFamily="Amiri" fill="#26346f" direction="rtl">
          لُغَةٌ جَمِيلَةٌ
        </text>
      </g>
      <Nous x={64} h={178} />
    </Chez>
  ),
  bulletin18: (
    <AuCahier titre="يُوسُفُ">
      <text x="230" y="208" textAnchor="middle" fontSize="40" fontFamily="Amiri" fill="#26346f" direction="rtl">
        طَالِبٌ
      </text>
      <path d="M96 246 H330" stroke="#c8274f" strokeWidth="5" strokeDasharray="14 10" strokeLinecap="round" />
      <Vue n="yusuf" x={150} y={410} h={136} />
      <Ob n="bulletin" x={582} y={260} h={190} />
      <Vue n="fille-oasis" x={500} y={414} h={140} />
      <Vue n="ibrahim" x={650} y={416} h={126} />
    </AuCahier>
  ),
}, {
  riche18: { commercant: [438, 2, 360, 290], pomme: [228, 331, 72, 80], fruits: [544, 274, 254, 174] },
  moineau18: { oiseau: [38, 186, 100, 96], cahier: [250, 412, 272, 36] },
  carte18: { ville: [152, 230, 266, 214] },
  bulletin18: { bulletin: [386, 264, 164, 170] },
})
