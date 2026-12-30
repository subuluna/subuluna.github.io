/** Les grands dessins de la porte 5 : ce que rappellent ء و ي, les six pièces de la maison de Karîm, la grande feuille, la fenêtre éclairée. */
import type { ReactNode } from 'react'
import { FIGURES, Personnage } from '../livre/personnages'
import { Chambre, Eclat, Trait } from './pieces'
import { AneCrayon, Crayon, Echo, Feuille, KarimCrayon, PAPIER, Palmier, Soleil, Sol, TONS, type Ton } from './tableaux-04'

/* ---------- La lettre et ce qu'elle rappelle (320 × 240) : le vrai tracé, posé sur le dessin ---------- */

/** La hamza est l'oiseau ; le poteau est son alif. */
const Oiseau = () => (
  <>
    <ellipse cx="150" cy="233" rx="70" ry="6" fill="#000" opacity="0.13" />
    <path d="M132 122 H168 V233 H132 Z" fill="#d98a52" />
    <path d="M160 122 H168 V233 H160 Z" fill="#a85a26" />
    <path d="M122 113 H178 V126 H122 Z" fill="#8a4b22" />
    <path d="M196 66 Q232 60 246 34 Q252 72 200 98 Z" fill="#2f8fc4" />
    <path d="M144 108 v8 M170 108 v8" stroke="#e39a1c" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="156" cy="72" rx="50" ry="42" fill="#8ccbef" />
    <circle cx="114" cy="46" r="27" fill="#8ccbef" />
    <path d="M90 40 L62 48 L92 58 Z" fill="#f2b233" />
    <circle cx="106" cy="40" r="6.4" fill="#fff" />
    <circle cx="104.5" cy="40.5" r="3.4" fill="#2b2118" />
    <Trait x={161} y={106} size={212}>
      ء
    </Trait>
    <Trait x={149} y={231} size={146}>
      ا
    </Trait>
    <path d="M48 24 l-13 -8 M44 48 h-17 M50 72 l-13 8" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
  </>
)

/** Le ouistiti est assis sur sa branche ; sa queue part en bas et s'enroule : elle dessine le wâw. */
const Ouistiti = () => (
  <>
    <path d="M-6 212 Q130 200 326 214" stroke="#8a5a33" strokeWidth="15" fill="none" strokeLinecap="round" />
    <path d="M264 208 Q286 180 314 186 Q304 212 264 208 Z M20 204 Q2 176 -10 188 Q-6 206 20 204 Z" fill="#5cab4f" />
    <path d="M42 203 Q34 118 76 112 Q118 118 112 203 Z" fill="#a8764a" />
    <path d="M58 203 Q56 142 77 140 Q98 142 97 203 Z" fill="#ecd2a8" />
    <path d="M44 80 q-24 -10 -22 -32 q20 0 32 20 M110 80 q24 -10 22 -32 q-20 0 -32 20" fill="#fffaf0" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <circle cx="77" cy="88" r="34" fill="#a8764a" />
    <ellipse cx="77" cy="95" rx="24" ry="21" fill="#f3dcb8" />
    <circle cx="67" cy="89" r="4.4" fill="#2b2118" />
    <circle cx="87" cy="89" r="4.4" fill="#2b2118" />
    <circle cx="68.4" cy="87.6" r="1.4" fill="#fff" />
    <circle cx="88.4" cy="87.6" r="1.4" fill="#fff" />
    <ellipse cx="77" cy="105" rx="5" ry="6" fill="#7a2a2a" />
    <path d="M48 202 h20 M86 202 h20" stroke="#7a4d2a" strokeWidth="12" strokeLinecap="round" />
    <path d="M104 190 L126 188" stroke="#a8764a" strokeWidth="17" strokeLinecap="round" />
    <text x="194" y="138" textAnchor="middle" fontSize="256" fontFamily="Amiri" fill="#a8764a" stroke="#a8764a" strokeWidth="13" strokeLinejoin="round">
      و
    </text>
    <Trait x={194} y={138} size={256}>
      و
    </Trait>
    <Echo
      text="w"
      places={[
        [262, 116, 42],
        [288, 92, 32],
        [308, 72, 24],
      ]}
    />
  </>
)

/** Deux yoyos pendent sous le yâʾ : ses deux points. */
const Yoyos = () => (
  <>
    <path d="M138 168 V194 M176 168 V194" stroke="#8a6a4a" strokeWidth="3" />
    {[138, 176].map((x, i) => (
      <g key={x}>
        <circle cx={x} cy="208" r="18" fill={['#e2453a', '#17a3a0'][i]} />
        <circle cx={x} cy="208" r="11" fill="none" stroke="#fff" strokeWidth="2.6" opacity="0.7" />
      </g>
    ))}
    <Trait x={156} y={146} size={200}>
      ى
    </Trait>
    <circle cx="138" cy="208" r="7" fill="#3a2b1d" />
    <circle cx="176" cy="208" r="7" fill="#3a2b1d" />
    <path d="M108 200 q-8 8 0 16 M206 200 q8 8 0 16" stroke="#f97316" strokeWidth="4.6" fill="none" strokeLinecap="round" />
    <Echo
      text="y"
      places={[
        [250, 92, 42],
        [278, 70, 32],
        [300, 52, 24],
      ]}
    />
  </>
)

export const MEMOS_05 = { oiseau: Oiseau, ouistiti: Ouistiti, yoyos: Yoyos } satisfies Record<string, () => ReactNode>

/* ---------- Les six pièces de la maison (400 × 300), au crayon de couleur ---------- */

/** Une pièce : son mur, à peine teinté, et son sol. */
const Piece = ({ mur, sol = 'beige', y = 240 }: { mur: Ton; sol?: Ton; y?: number }) => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill={TONS[mur]} opacity="0.17" />
    <Crayon d={`M-6 ${y} H406 V306 H-6 Z`} ton={sol} w={3} plein />
  </>
)

/** Un adulte, les pieds sur (0, 0), haut de 150 ; `foulard` ou `barbe`. */
export const Adulte = ({ x, y, s = 1, habit, foulard, barbe = false, bras, mains = [], bouche = 'M-7 -118 Q0 -112 7 -118', regard = 0 }: { x: number; y: number; s?: number; habit: Ton; foulard?: Ton; barbe?: boolean; bras?: string; mains?: [x: number, y: number][]; bouche?: string; /** De combien les yeux se baissent. */ regard?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d="M-15 -104 H15 Q24 -60 29 -4 H-29 Q-24 -60 -15 -104 Z" ton={habit} w={3.4} plein />
    {foulard && <Crayon d="M0 -152 Q-27 -152 -27 -122 Q-27 -98 0 -94 Q27 -98 27 -122 Q27 -152 0 -152 Z" ton={foulard} w={3.2} plein />}
    <Crayon d="M0 -144 a20 20 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />
    {foulard && <Crayon d="M-20 -126 Q-17 -145 0 -146 Q17 -145 20 -126 Q0 -140 -20 -126 Z" ton={foulard} w={2.6} plein />}
    {!foulard && <Crayon d="M-21 -124 Q-23 -148 0 -149 Q23 -148 21 -124 Q12 -137 0 -136 Q-12 -137 -21 -124 Z" w={3} plein />}
    {barbe && <Crayon d="M-20 -121 Q-18 -98 0 -97 Q18 -98 20 -121 Q10 -113 0 -115 Q-10 -113 -20 -121 Z" w={2.6} plein />}
    <circle cx="-7" cy={-126 + regard} r="2.6" fill={TONS.noir} />
    <circle cx="7" cy={-126 + regard} r="2.6" fill={TONS.noir} />
    <Crayon d={barbe ? 'M-6 -110 Q0 -104 6 -110' : bouche} ton={barbe ? 'rouge' : 'noir'} w={2.6} />
    {bras && <Crayon d={bras} ton={habit} w={9} />}
    {mains.map(([cx, cy]) => (
      <circle key={cx} cx={cx} cy={cy} r="5.6" fill={TONS.peau} />
    ))}
  </g>
)

const Table = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <>
    <Crayon d={`M${x + 14} ${y + 14} V${y + 74} M${x + w - 14} ${y + 14} V${y + 74}`} ton="brun" w={8} />
    <Crayon d={`M${x} ${y} H${x + w} V${y + 15} H${x} Z`} ton="brun" w={3.6} plein />
  </>
)

/** Une petite maison de crayon, large de 60. */
const PetiteMaison = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d="M-25 -30 H25 V0 H-25 Z" ton="orange" w={3} plein="jaune" />
    <Crayon d="M-32 -29 L0 -54 L32 -29 Z" ton="rouge" w={3} plein />
    <Crayon d="M-6 0 V-18 H6 V0 Z" ton="bleu" w={2.6} plein />
  </g>
)

/** Karîm dessine la maison ; au mur, le cadre et son mot. */
const Dessine = () => (
  <Feuille>
    <Piece mur="bleu" />
    <path d="M40 30 H142 V104 H40 Z" fill={PAPIER} stroke={TONS.jaune} strokeWidth="8" strokeLinejoin="round" />
    <path d="M48 38 H134 V96 H48 Z" fill="none" stroke={TONS.orange} strokeWidth="2" />
    <Trait x={90} y={84} size={35} fill={TONS.noir}>
      أَحَدٌ
    </Trait>
    <Crayon d="M296 26 H368 V104 H296 Z" ton="turquoise" w={5} plein="bleu" />
    <Crayon d="M332 26 V104 M296 65 H368" ton="turquoise" w={4} />
    <KarimCrayon x={206} y={252} s={1.62} assis bras="M-13 -58 L-32 -44" bouche="M-8 -78 Q0 -66 9 -78 Z" />
    <Table x={76} y={206} w={270} />
    <path d="M146 176 L282 176 L298 208 H130 Z" fill={PAPIER} stroke={TONS.noir} strokeWidth="3" strokeLinejoin="round" />
    <PetiteMaison x={212} y={204} s={0.5} />
    <circle cx="156" cy="184" r="7.5" fill={TONS.peau} />
    <Crayon d="M226 160 Q258 158 264 178" ton="peau" w={10} />
    <Crayon d="M274 156 L246 198" ton="rouge" w={7} />
    <circle cx="264" cy="178" r="7.5" fill={TONS.peau} />
    <Crayon d="M92 200 l18 -5 M98 189 l15 7" ton="vert" w={6} />
    <Crayon d="M334 199 l-16 -7" ton="bleu" w={6} />
  </Feuille>
)

const EcritLettre = () => (
  <Feuille>
    <Piece mur="rose" />
    <Crayon d="M34 58 H126 V66 H34 Z" ton="brun" w={3.4} plein />
    <Crayon d="M42 56 V24 H53 V56 Z" ton="rouge" w={3} plein />
    <Crayon d="M57 56 V18 H69 V56 Z" ton="vert" w={3} plein />
    <Crayon d="M73 56 V28 H84 V56 Z" ton="bleu" w={3} plein />
    <Crayon d="M92 55 L100 24 L111 27 L104 56 Z" ton="orange" w={3} plein />
    {/* Une lampe. */}
    <path d="M286 74 L346 74 L390 200 H240 Z" fill={TONS.jaune} opacity="0.2" />
    <Crayon d="M316 -4 V38" w={3} />
    <Crayon d="M296 38 H336 L350 74 H282 Z" ton="orange" w={3.6} plein="jaune" />
    <Adulte x={206} y={276} s={1.36} habit="turquoise" foulard="orange" />
    <Table x={70} y={198} w={280} />
    <path d="M148 164 H262 L272 199 H138 Z" fill={PAPIER} stroke={TONS.noir} strokeWidth="3" strokeLinejoin="round" />
    <Crayon d="M250 174 q-7 6 -14 0 t-14 0 t-14 0 t-14 0 M250 186 q-7 6 -14 0 t-14 0" ton="bleu" w={2.8} />
    <Crayon d="M170 142 Q150 160 176 184" ton="turquoise" w={11} />
    <Crayon d="M242 142 Q272 156 258 178" ton="turquoise" w={11} />
    <circle cx="178" cy="186" r="7" fill={TONS.peau} />
    <circle cx="258" cy="180" r="7" fill={TONS.peau} />
    <Crayon d="M212 188 L190 160" ton="noir" w={5} />
    <Crayon d="M92 170 H128 V198 H92 Z M92 170 L110 186 L128 170" ton="rouge" w={3} vide />
  </Feuille>
)

/** Des noyaux partout : « une seule », dit-il. */
const MangeDattes = () => (
  <Feuille>
    <Piece mur="jaune" />
    <Crayon d="M42 32 H124 V112 H42 Z" ton="brun" w={5} plein="beige" />
    <Crayon d="M42 72 H124 M83 32 V112" ton="brun" w={3.4} />
    <Crayon d="M280 60 H372 M292 60 V84 M322 60 V92 M352 60 V84" ton="gris" w={4} />
    <Crayon d="M282 84 H302 V102 H282 Z M310 92 a12 12 0 1 0 24 0 Z M342 84 H362 V104 H342 Z" ton="rouge" w={3} plein />
    <Adulte x={200} y={284} s={1.42} habit="vert" barbe />
    <Table x={60} y={200} w={290} />
    <Crayon d="M150 142 Q128 164 146 182" ton="vert" w={11} />
    <Crayon d="M226 146 Q262 158 232 128" ton="vert" w={11} />
    <circle cx="148" cy="186" r="7.5" fill={TONS.peau} />
    <circle cx="230" cy="126" r="7.5" fill={TONS.peau} />
    <Crayon d="M221 121 l-6 2" ton="brun" w={10} />
    <Crayon d="M160 176 H244 Q240 200 224 200 H180 Q164 200 160 176 Z" ton="bleu" w={3.6} plein />
    <Crayon d="M174 170 l8 -2 M190 166 l8 1 M206 168 l8 -3 M222 170 l7 2 M184 158 l8 1 M202 157 l8 -2" ton="brun" w={10} />
    <Crayon d="M264 194 l4 -2 M276 196 l4 -3 M290 193 l4 1 M302 196 l4 -2 M282 186 l4 1 M298 185 l4 -2 M316 194 l4 -1 M270 186 l3 -1 M311 186 l3 1 M92 194 l4 -2 M106 196 l4 0 M118 193 l3 -2" ton="brun" w={5} />
  </Feuille>
)

export const Goutte = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path d={`M${x} ${y - 9 * s} Q${x + 8 * s} ${y + 3 * s} ${x} ${y + 6 * s} Q${x - 8 * s} ${y + 3 * s} ${x} ${y - 9 * s} Z`} fill={TONS.bleu} opacity="0.85" />

/** Le frère, plus grand que Karîm, un seau dans chaque main. */
const PorteEau = () => (
  <Feuille signe={352}>
    <Soleil />
    <Sol y={250} ton="beige" />
    {/* Le puits. */}
    <Crayon d="M36 156 V78 M124 156 V78" ton="brun" w={8} />
    <Crayon d="M22 82 L80 40 L138 82 Z" ton="rouge" w={4} plein />
    <Crayon d="M36 104 H124 M80 104 V150" ton="brun" w={4} />
    <Crayon d="M26 156 H134 V246 H26 Z" ton="gris" w={4} plein />
    <Crayon d="M26 186 H134 M26 216 H134 M62 156 V186 M98 156 V186 M44 186 V216 M80 186 V216 M116 186 V216 M62 216 V246 M98 216 V246" ton="gris" w={3} />
    <g transform="translate(244 262)">
      <Crayon d="M-10 -46 L-12 -4 h-9 M10 -46 L12 -4 h9" ton="brun" w={9} />
      <Crayon d="M-17 -108 H17 L22 -42 H-22 Z" ton="bleu" w={3.6} plein />
      <Crayon d="M-16 -98 L-42 -62 M16 -98 L42 -62" ton="peau" w={8} />
      <Crayon d="M0 -154 a22 22 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />
      <Crayon d="M-23 -132 Q-26 -160 0 -160 Q26 -160 23 -132 Q14 -146 2 -144 Q-12 -148 -23 -132 Z" w={3} plein />
      <circle cx="-8" cy="-133" r="2.8" fill={TONS.noir} />
      <circle cx="8" cy="-133" r="2.8" fill={TONS.noir} />
      <Crayon d="M-7 -122 H7" w={3} />
      {[-46, 46].map((x) => (
        <g key={x} transform={`translate(${x} -34)`}>
          <Crayon d="M-17 0 Q0 -44 17 0" ton="gris" w={3} />
          <Crayon d="M-20 0 H20 L15 32 H-15 Z" ton="orange" w={3.4} plein />
          <Crayon d="M-20 0 Q-10 -7 0 0 T20 0" ton="bleu" w={5} />
        </g>
      ))}
    </g>
    <Goutte x={176} y={216} />
    <Goutte x={168} y={250} s={1.2} />
    <Goutte x={312} y={214} />
    <Goutte x={322} y={250} s={1.1} />
    <Goutte x={150} y={270} />
  </Feuille>
)

export const RoseCrayon = ({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <Crayon d="M0 0 Q3 -24 0 -44" ton="vert" w={4.4} />
    <Crayon d="M1 -16 Q14 -30 22 -20 Q14 -10 1 -16 Z M0 -8 Q-14 -22 -21 -11 Q-13 -2 0 -8 Z" ton="vert" w={2.6} plein />
    <Crayon d="M0 -74 a16 16 0 1 1 -0.1 0 Z" ton="rouge" w={3.4} plein />
    <Crayon d="M0 -64 q9 1 6 9 q-6 6 -11 0 q-2 -6 4 -6" ton="rouge" w={3} />
  </g>
)

/** La rose est dans son dos : sa mère ne la voit pas. L'âne, si. */
const RoseOffrir = () => (
  <Feuille>
    <Piece mur="vert" />
    <path d="M30 40 H122 V240 H30 Z" fill={PAPIER} />
    <path d="M30 40 H122 V240 H30 Z" fill={TONS.bleu} opacity="0.32" />
    <clipPath id="porte-rose">
      <path d="M30 40 H122 V240 H30 Z" />
    </clipPath>
    <g clipPath="url(#porte-rose)">
      <Crayon d="M20 226 H130 V250 H20 Z" ton="vert" w={3} plein />
      <AneCrayon x={12} y={246} s={1.56} flip />
    </g>
    <Crayon d="M30 40 V240 M30 40 H122 V240" ton="brun" w={8} />
    <Crayon d="M30 40 L2 26 V256 L30 240 Z" ton="brun" w={4} plein="turquoise" />
    <Adulte x={322} y={266} s={1.32} habit="turquoise" foulard="orange" bras="M-15 -92 L-36 -66 M15 -92 L34 -66" mains={[[-37, -63], [35, -63]]} bouche="M-8 -119 Q0 -108 8 -119" />
    <RoseCrayon x={160} y={238} s={1.24} tilt={-20} />
    <KarimCrayon x={208} y={268} s={1.3} bras="M-13 -58 Q-36 -48 -35 -32 M13 -58 L28 -38" bouche="M-8 -78 Q0 -66 9 -78 Z" />
    <Crayon d="M246 106 q6 -10 12 0 q6 -10 12 0 q0 9 -12 17 q-12 -8 -12 -17 Z" ton="rouge" w={3} plein />
  </Feuille>
)

/** Karîm tend les bras, trop tard. */
const CroqueRose = () => (
  <Feuille signe={352}>
    <Soleil />
    <Palmier x={356} y={256} s={0.86} />
    <Sol y={250} />
    <AneCrayon
      x={246}
      y={266}
      s={1.95}
      bouche={
        <>
          <Crayon d="M20 45 L-4 48" ton="vert" w={2.6} />
          <Crayon d="M4 47 Q2 57 -6 55 Q-5 48 4 47 Z" ton="vert" w={1.6} plein />
          <Crayon d="M-10 39 a9 9 0 1 1 -0.1 0 Z" ton="rouge" w={2.2} plein />
          <Crayon d="M10 46.5 Q15 49.5 21 44" w={2} />
        </>
      }
    />
    <KarimCrayon x={56} y={268} s={1.24} bras="M-13 -58 L-30 -86 M13 -58 L33 -76" bouche="M0 -80 a5 6 0 1 1 -0.1 0 Z" />
    {/* Les pétales tombés. */}
    <Crayon d="M106 214 q6 -8 12 0 q-6 7 -12 0 Z M126 236 q5 -8 11 -1 q-5 7 -11 1 Z M98 246 q5 -6 9 0 q-4 6 -9 0 Z M118 264 q6 -7 11 0 q-5 6 -11 0 Z" ton="rouge" w={2.4} plein />
  </Feuille>
)

export const PHOTOS_05 = { dessine: Dessine, ecritlettre: EcritLettre, mangedattes: MangeDattes, porteeau: PorteEau, roseoffrir: RoseOffrir, croquerose: CroqueRose } satisfies Record<string, () => ReactNode>

/* ---------- La grande feuille (800 × 450), et la fenêtre éclairée ---------- */

/** Un matin, le rouleau est ouvert entre eux deux : un toit rouge, et six pièces sans leur mur ; la cour est en bas, de chaque côté de la porte. */
export const GrandeFeuille = () => (
  <>
    <Chambre />
    <Personnage look={FIGURES.yusuf} x={92} y={462} s={1.62} right="tendu" face="rire" />
    <Personnage look={FIGURES.layla} x={710} y={462} s={1.56} left="tendu" face="surpris" />
    <path d="M182 34 H618 V424 H182 Z" fill="#000" opacity="0.14" transform="translate(6 7)" />
    <path d="M182 34 H618 V424 H182 Z" fill={PAPIER} stroke="#d8c49c" strokeWidth="2.4" />
    <Crayon d="M492 114 V74 H518 V130" ton="brun" w={4.6} plein />
    <Crayon d="M505 66 q-10 -6 0 -11" ton="gris" w={3.4} />
    <Crayon d="M194 172 L400 66 L606 172 Z" ton="rouge" w={5} plein />
    <Crayon d="M400 104 a17 17 0 1 1 -0.1 0 Z M400 104 V138 M383 121 H417" ton="brun" w={3.6} plein="bleu" />
    {[Dessine, EcritLettre, MangeDattes, CroqueRose, RoseOffrir, PorteEau].map((Dessin, i) => (
      <svg key={i} x={199 + (i % 3) * 134} y={175 + Math.floor(i / 3) * 102} width="134" height="100.5" viewBox="0 0 400 300">
        <Dessin />
      </svg>
    ))}
    <Crayon d="M199 174 H601 V379 H199 Z M333 174 V379 M467 174 V379 M199 276 H601" ton="brun" w={5} />
    <Crayon d="M188 385 H612" ton="vert" w={8} />
    <path d="M170 22 H630 V44 H170 Z" fill="#efe0c0" stroke="#d8c49c" strokeWidth="2.4" />
    <path d="M170 408 H630 V432 H170 Z" fill="#efe0c0" stroke="#d8c49c" strokeWidth="2.4" />
    <path d="M174 29 H626 M174 415 H626" stroke="#fffaf0" strokeWidth="4" />
    {/* Leurs mains passent par-dessus le bord. */}
    <circle cx="192" cy="297" r="11" fill={FIGURES.yusuf.skin} />
    <circle cx="610" cy="302" r="11" fill={FIGURES.layla.skin} />
  </>
)

/** Le papier de nuit, frotté au crayon comme les autres dessins. */
export const Frotte = () => (
  <>
    <pattern id="crayon-nuit" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)">
      <path d="M0 2 H9 M0 6.6 H9" stroke="#fff" strokeWidth="2.4" opacity="0.075" />
    </pattern>
    <path d="M0 0 H400 V300 H0 Z" fill="url(#crayon-nuit)" />
  </>
)

/** La même maison, la nuit ; dans l'arbre, une cabane où quelqu'un tient un livre. */
export const Fenetre = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#1b2a4e" />
    <path d="M70 26 a26 26 0 1 0 24 40 a22 22 0 0 1 -24 -40 Z" fill="#ffe7a3" />
    <Eclat x={132} y={34} r={6} />
    <Eclat x={186} y={62} r={4.4} />
    <Eclat x={24} y={104} r={5} />
    <Eclat x={372} y={30} r={5} />
    <path d="M0 252 Q200 236 400 254 V300 H0 Z" fill="#0f1a35" />
    {/* La maison endormie. */}
    <path d="M22 150 H156 V258 H22 Z" fill="#26375f" />
    <path d="M10 154 L89 96 L168 154 Z" fill="#33284f" />
    {[[34, 166], [75, 166], [116, 166], [34, 212], [116, 212]].map(([x, y]) => (
      <path key={`${x}/${y}`} d={`M${x} ${y} h28 v26 h-28 z`} fill="#121f3f" stroke="#3b4f80" strokeWidth="3" />
    ))}
    <path d="M75 258 V212 h28 V258 Z" fill="#121f3f" stroke="#3b4f80" strokeWidth="3" />
    {/* L'arbre et sa cabane. */}
    <path d="M268 258 Q280 210 272 150 H308 Q302 210 318 258 Z" fill="#3a2a2c" />
    <circle cx="232" cy="96" r="42" fill="#17372f" />
    <circle cx="352" cy="100" r="42" fill="#17372f" />
    <circle cx="290" cy="56" r="52" fill="#1d443a" />
    <path d="M222 162 H360 V172 H222 Z" fill="#5b3f2c" />
    <path d="M234 86 H348 V162 H234 Z" fill="#7a5434" />
    <path d="M234 105 H348 M234 124 H348 M234 143 H348" stroke="#5f3f26" strokeWidth="2.4" />
    <path d="M222 90 L291 50 L360 90 Z" fill="#4a2f3c" />
    <path d="M256 96 H326 V152 H256 Z" fill="#ffdf8a" />
    <circle cx="291" cy="124" r="62" fill="#ffd166" opacity="0.14" />
    <clipPath id="porte-cabane">
      <path d="M256 96 H326 V152 H256 Z" />
    </clipPath>
    <g clipPath="url(#porte-cabane)">
      <path d="M266 156 Q268 136 291 134 Q314 136 316 156 Z" fill="#2b2f52" />
      <circle cx="291" cy="121" r="12" fill="#2b2f52" />
      <path d="M268 134 L291 140 L314 134 V150 L291 156 L268 150 Z" fill="#fff8e6" stroke="#8a4b22" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M291 140 V156" stroke="#8a4b22" strokeWidth="2.4" />
    </g>
    <path d="M256 96 H326 V152 H256 Z" fill="none" stroke="#4a2f22" strokeWidth="5" />
    <path d="M330 172 V256 M346 172 V256 M330 190 H346 M330 208 H346 M330 226 H346 M330 244 H346" stroke="#8a6a4a" strokeWidth="4" strokeLinecap="round" />
    <Frotte />
    <Trait x={208} y={279} size={29} fill="#ffe7a3">
      بَيْتُ أَخِي
    </Trait>
  </>
)
