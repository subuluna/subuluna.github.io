/**
 * Les grands dessins de la porte 9 : ce que rappellent ذ ص ض ظ, ce que Karîm a caché sous les six volets, le portrait derrière la fenêtre jaune, le dos de la carte.
 * La même mouche se pose sur le poteau et sur le tambour ; la bulle du ḍâd sort du savon du ṣâd. Sous les volets, le jour baisse : grand jour, soleil couchant, nuit.
 * Le coin en haut à gauche reste sans rien d'important : la page y pose le numéro du dessin, et sur un téléphone il couvre 90 × 90.
 */
import type { ReactNode } from 'react'
import { FIGURES, Personnage } from '../livre/personnages'
import { Chambre, Eclat, ENCRE, Trait } from './pieces'
import { AneCrayon, Crayon, Crayons, Echo, Feuille, PAPIER, Sol, Soleil, TONS } from './tableaux-04'
import { ChouetteCrayon, Interieur, Lampe, LivreCrayon, Nuit, YunusCrayon } from './tableaux-06'
import { Caisse, Enfant, OH, RIT } from './tableaux-08'

/* ---------- La lettre et ce qu'elle rappelle (320 × 240) : le vrai tracé, posé sur le dessin ---------- */

/** La mouche, autour du point de la lettre ; elle regarde à gauche. */
const MoucheNoire = ({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-16 16 L-23 24 L-21 34 M0 20 L-3 35 M16 16 L22 24 L20 34" stroke={ENCRE} strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M0 -16 Q-2 -46 24 -50 Q42 -44 18 -10 Z M12 -12 Q26 -40 54 -34 Q64 -20 24 -2 Z" fill="#e3f3fb" stroke="#8fc0da" strokeWidth="2.4" strokeLinejoin="round" />
    <ellipse cx="2" rx="35" ry="23" fill="#9aa4b8" />
    <path d="M24 -17 Q31 0 24 17 M32 -10 Q36 0 32 10" stroke="#717b90" strokeWidth="4.6" fill="none" strokeLinecap="round" />
    <path d="M-36 -16 L-43 -27 M-28 -17 L-28 -29" stroke={ENCRE} strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="-32" cy="-1" r="16" fill="#4c5466" />
    <circle cx="-36" cy="-5" r="8.8" fill="#d9483b" />
    <circle cx="-38.8" cy="-8" r="3" fill="#ffd9d2" />
    <path d="M-43 8 q6 4 11 0" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </g>
)

const BRAS_DE_BOIS = 'M152 108 Q191 123 190 158 Q164 174 122 174'
/** Le bras en bois du poteau est plié comme un dâl ; la mouche fait le point. */
const Mouche = () => (
  <>
    <path data-plein d="M-200 220 Q160 204 520 220 V240 H-200 Z" fill="#bfe3a4" />
    <path data-plein d="M-200 234 Q-20 214 130 222 Q330 230 520 224 V234 Q330 242 130 236 Q-20 230 -200 246 Z" fill="#f3dba6" />
    <path d="M262 222 q6 -22 12 0 M282 226 q5 -16 10 0 M216 220 q5 -16 10 0" stroke="#6cbb5c" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M140 100 H168 V230 H140 Z" fill="#8a5a33" />
    <path d="M140 100 H149 V230 H140 Z" fill="#a8703f" />
    <path d={BRAS_DE_BOIS} stroke="#a8622f" strokeWidth="55" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {/* La main montre la route. */}
    <path d="M118 149 H92 Q82 149 81 160 H38 Q27 161 27 170 Q27 180 38 180 H80 Q78 201 96 201 H118 Z" fill="#f0b883" stroke="#a8622f" strokeWidth="3.4" strokeLinejoin="round" />
    <path d="M81 180 H102 M83 190 H101 M84 161 Q96 158 100 168" stroke="#a8622f" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d={BRAS_DE_BOIS} stroke="#e29b60" strokeWidth="48" fill="none" strokeLinecap="butt" strokeLinejoin="round" />
    <path d="M152 108 a1 1 0 0 1 0.1 0" stroke="#e29b60" strokeWidth="48" strokeLinecap="round" />
    <path d="M150 92 Q206 108 206 160" stroke="#f3c08e" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M110 146 H128 V203 H110 Z" fill="#e2453a" />
    <path d="M110 146 H116 V203 H110 Z" fill="#ee6a5a" />
    <MoucheNoire x={155.6} y={51.5} />
    <Trait x={160} y={186} size={230}>
      ذ
    </Trait>
    <path d="M236 30 q14 -10 20 4 q4 14 18 8 q10 -6 18 2" stroke="#8d97ab" strokeWidth="4" strokeDasharray="0.5 9" fill="none" strokeLinecap="round" />
    <Echo
      text="dha"
      places={[
        [78, 106, 42],
        [44, 72, 30],
        [28, 46, 21],
      ]}
    />
  </>
)

/** Une bulle de savon. */
const Bulle = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#dff3fb" stroke="#7fbfdc" strokeWidth="2.4" />
    <path d={`M${x - r * 0.56} ${y - r * 0.12} a${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.46} ${-r * 0.46}`} stroke="#fff" strokeWidth={r * 0.26} fill="none" strokeLinecap="round" />
  </>
)

/** La bassine de Yûnus, et sa savonnette au bord du banc. */
const Lavoir = () => (
  <>
    <ellipse cx="164" cy="214" rx="146" ry="7" fill="#000" opacity="0.13" />
    <path d="M280 136 h17 v77 h-17 z M196 136 h15 v77 h-15 z" fill="#a8622f" />
    <path d="M160 124 H314 V140 H160 Z" fill="#d98a52" />
    <path d="M160 124 H314 V129.6 H160 Z" fill="#eeb07c" />
    <path d="M28 112 Q34 206 84 211 H132 Q182 206 188 112 Z" fill="#6fb3dd" />
    <path d="M28 112 Q34 206 84 211 H102 Q60 200 54 112 Z" fill="#9ad0ee" />
    <ellipse cx="108" cy="112" rx="80" ry="15" fill="#4f97c6" />
    <ellipse cx="108" cy="113.6" rx="71" ry="10.4" fill="#dff3fb" />
    <path d="M176 94 Q176 62 208 60 H250 Q282 62 282 94 Q282 125 250 125 H208 Q176 125 176 94 Z" fill="#e57f9f" />
    <path d="M176 90 Q176 57 208 56 H250 Q282 57 282 88 Q282 118 250 118 H208 Q176 118 176 90 Z" fill="#f9b3c8" />
    <path d="M188 78 Q192 66 210 66" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
  </>
)

/** La boucle est une savonnette, le creux est la bassine. */
const Savon = () => (
  <>
    <Lavoir />
    <Bulle x={36} y={98} r={8} />
    <Bulle x={52} y={103} r={6} />
    <Bulle x={290} y={116} r={7} />
    <Bulle x={300} y={104} r={4.4} />
    <Trait x={160} y={140} size={200}>
      ص
    </Trait>
    {/* Elle glisse. */}
    <path d="M292 74 h18 M294 90 h12 M254 40 q14 0 22 8" stroke="#f97316" strokeWidth="5" fill="none" strokeLinecap="round" />
    <Echo
      text="ṣa"
      places={[
        [116, 64, 46],
        [66, 40, 33],
        [32, 22, 23],
      ]}
    />
  </>
)

/** Le même savon, et sa bulle : le point est au milieu, elle éclate. */
const BulleEclate = () => (
  <>
    <g transform="translate(0 16)">
      <Lavoir />
    </g>
    <Bulle x={34} y={114} r={8} />
    <Bulle x={50} y={119} r={6} />
    <Bulle x={291} y={132} r={7} />
    <Bulle x={258} y={58} r={6.4} />
    <Bulle x={274} y={36} r={9} />
    <Bulle x={298} y={62} r={4.6} />
    <circle cx="203.6" cy="47.6" r="25" fill="#dff3fb" />
    <circle cx="203.6" cy="47.6" r="25" fill="none" stroke="#5db4e6" strokeWidth="4" strokeDasharray="15.6 10.6" strokeLinecap="round" />
    <path d="M203.6 14 V5 M175 23 L168 16 M232 23 L239 16 M170 48 H161 M237 48 H246 M177 71 L171 77" stroke="#5db4e6" strokeWidth="4.6" strokeLinecap="round" />
    <Trait x={160} y={156} size={200}>
      ض
    </Trait>
    <Echo
      text="ḍa !"
      places={[
        [108, 84, 42],
        [56, 54, 30],
        [26, 32, 21],
      ]}
    />
  </>
)

/** Le tambour de la porte 8, et la mouche du premier tournant. */
const TambourMouche = () => (
  <>
    <Caisse />
    <MoucheNoire x={193.4} y={86.4} s={0.76} flip />
    <Trait x={160} y={184} size={200}>
      ظ
    </Trait>
    <path d="M44 128 q-12 10 -10 24 M30 116 q-18 16 -14 40 M280 128 q12 10 10 24 M294 116 q18 16 14 40" stroke="#f97316" strokeWidth="5" fill="none" strokeLinecap="round" />
    <Echo
      text="ẓa"
      places={[
        [92, 100, 48],
        [62, 66, 35],
        [38, 40, 25],
      ]}
    />
  </>
)

export const MEMOS_09 = { mouche: Mouche, savon: Savon, bulle: BulleEclate, tambourmouche: TambourMouche } satisfies Record<string, () => ReactNode>

/* ---------- Ce que cachent les six volets (400 × 300), au crayon de couleur ---------- */

interface Bonhomme {
  x: number
  y: number
  s?: number
  /** Vu de dos. */
  dos?: boolean
  bras?: string
  jambes?: string
  bouche?: string
}

/** Yûnus debout, les pieds sur (0, 0), haut de 160. */
export const YunusDebout = ({ x, y, s = 1, dos = false, bras = 'M-16 -98 L-34 -58 M16 -98 L34 -58', jambes = 'M-10 -46 L-12 -4 h-9 M10 -46 L12 -4 h9', bouche = 'M-7 -122 Q0 -115 7 -122' }: Bonhomme) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d={jambes} ton="brun" w={9} />
    <Crayon d="M-17 -108 H17 L22 -42 H-22 Z" ton="bleu" w={3.6} plein />
    <Crayon d={bras} ton="peau" w={8} />
    <Crayon d="M0 -154 a22 22 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />
    {dos ? (
      <>
        <Crayon d="M-21 -128 Q-28 -160 0 -160 Q28 -160 21 -128 Q17 -115 0 -114 Q-17 -115 -21 -128 Z" w={3} plein />
        <Crayon d="M-24 -133 q-5 4 -1 9 M24 -133 q5 4 1 9" ton="peau" w={4} />
      </>
    ) : (
      <>
        <Crayon d="M-23 -132 Q-26 -160 0 -160 Q26 -160 23 -132 Q14 -146 2 -144 Q-12 -148 -23 -132 Z" w={3} plein />
        <circle cx="-8" cy="-133" r="2.8" fill={TONS.noir} />
        <circle cx="8" cy="-133" r="2.8" fill={TONS.noir} />
        <Crayon d={bouche} ton={bouche.endsWith('Z') ? 'rouge' : 'noir'} w={2.6} plein={bouche.endsWith('Z') ? true : undefined} />
      </>
    )}
  </g>
)

/** Ghâlib sans sa casquette : dessous, il y avait des épis. Les pieds sur (0, 0), haut de 112. */
export const GhalibCrayon = ({ x, y, s = 1, dos = false, bras = 'M-13 -58 L-30 -40 M13 -58 L30 -40', jambes = 'M-8 -28 L-9 -3 h-7 M8 -28 L9 -3 h7', bouche = RIT }: Bonhomme) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d={jambes} ton="gris" w={7} />
    <Crayon d={bras} ton="peau" w={6} />
    <Crayon d="M-13 -64 H13 L20 -27 H-20 Z" ton="bleu" w={3.4} plein />
    <g transform="translate(0 -83)">
      <Crayon d="M0 -18 a18 18 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />
      {dos ? (
        <>
          <Crayon d="M-18 1 Q-23 -21 -11 -21 L-12 -29 L-3 -22 L1 -31 L5 -22 L14 -27 L11 -20 Q23 -20 18 1 Q14 13 0 14 Q-14 13 -18 1 Z" w={2.8} plein />
          <Crayon d="M-20 -3 q-4 4 -1 8 M20 -3 q4 4 1 8" ton="peau" w={3.4} />
        </>
      ) : (
        <>
          <Crayon d="M-19 -2 Q-23 -21 -11 -21 L-12 -29 L-3 -22 L1 -31 L5 -22 L14 -27 L11 -20 Q23 -20 19 -2 Q14 -12 0 -11 Q-14 -12 -19 -2 Z" w={2.8} plein />
          <circle cx="-7" cy="-2" r="2.6" fill={TONS.noir} />
          <circle cx="7" cy="-2" r="2.6" fill={TONS.noir} />
          <Crayon d={bouche} ton={bouche.endsWith('Z') ? 'rouge' : 'noir'} w={2.6} plein={bouche.endsWith('Z') ? true : undefined} />
        </>
      )}
    </g>
  </g>
)

/** La casquette, posée entre les deux oreilles de l'âne ; à glisser dans son `flanc`. */
export const SurLAne = () => (
  <g transform="translate(31 19) rotate(-16) scale(0.44)">
    <Crayon d="M-26 0 Q-29 -32 0 -34 Q29 -32 26 0 Q0 8 -26 0 Z" ton="rouge" w={5} plein />
    <Crayon d="M-14 1 Q-42 -8 -54 5 Q-36 14 -6 5 Z" ton="rouge" w={5} plein />
    <Crayon d="M0 -35 h0.1" ton="rouge" w={10} />
  </g>
)

/** Une bassine et son savon, larges de 70 autour de x = 0, posés sur y = 0. */
const Bassine = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d="M-34 -34 Q-32 0 -12 0 H12 Q32 0 34 -34 Z" ton="turquoise" w={3.6} plein />
    <Crayon d="M-30 -36 q5 -8 11 -2 q4 -9 12 -2 q6 -7 12 1 q7 -6 11 3" ton="bleu" w={3} vide />
    <Crayon d="M20 -44 h18 q6 0 6 5 q0 6 -6 6 h-18 q-6 0 -6 -6 q0 -5 6 -5 Z" ton="rose" w={3} plein />
  </g>
)

/** Des bulles dessinées au crayon. */
const Bulles = ({ places }: { places: [x: number, y: number, r: number][] }) =>
  places.map(([x, y, r]) => (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r={r} fill={PAPIER} stroke={TONS.bleu} strokeWidth="2.4" />
      <path d={`M${x - r * 0.5} ${y - r * 0.1} a${r * 0.55} ${r * 0.55} 0 0 1 ${r * 0.4} ${-r * 0.42}`} stroke={TONS.bleu} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
    </g>
  ))

/** Un pas dans la terre, qui avance vers le haut. */
const PasCrayon = ({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) scale(1 0.74) rotate(${tilt}) scale(${s})`}>
    <Crayon d="M0 -13 Q7 -13 6 -4 Q6 2 4 4 H-4 Q-6 2 -6 -4 Q-7 -13 0 -13 Z M-4 9 H4 Q5 14 0 14 Q-5 14 -4 9 Z" ton="brun" w={2} plein />
  </g>
)

/** Une échelle, de (x, y) en bas à (x + dx, y - h) en haut. */
const Echelle = ({ x, y, dx = 0, h, w = 34, n = 5 }: { x: number; y: number; dx?: number; h: number; w?: number; n?: number }) => (
  <>
    <Crayon d={Array.from({ length: n }, (_, i) => (i + 0.6) / n).map((t) => `M${(x + dx * t).toFixed(1)} ${(y - h * t).toFixed(1)} h${w}`).join(' ')} ton="beige" w={6} />
    <Crayon d={`M${x} ${y} L${x + dx} ${y - h} M${x + w} ${y} L${x + dx + w} ${y - h}`} ton="brun" w={6.6} />
  </>
)

/** Ils s'en vont, côte à côte. Karîm ne les a pas vus, il comptait. */
const CoteACote = () => (
  <Feuille signe={352}>
    <Soleil />
    <Crayon d="M-6 168 Q100 156 200 164 T406 158 V306 H-6 Z" ton="vert" plein />
    <Crayon d="M96 306 Q140 246 196 212 Q258 174 316 160 L342 162 Q300 196 292 232 Q284 268 300 306 Z" ton="beige" w={3} plein />
    {/* L'arbre où ils vont, tout au fond. */}
    <Crayon d="M322 164 L326 116 H340 L346 164 Z" ton="brun" w={3} plein />
    <Crayon d="M332 126 Q288 130 288 100 Q284 74 312 70 Q328 48 352 64 Q382 62 382 90 Q386 124 332 126 Z" ton="vert" w={3.4} plein />
    <path d="M326 84 H346 V102 H326 Z" fill={PAPIER} stroke={TONS.brun} strokeWidth="3.4" strokeLinejoin="round" />
    <Crayon d="M320 86 L336 72 L352 86" ton="rouge" w={4} />
    {/* La grille du jardin, avec son coin qui manque, et la casquette restée derrière. */}
    <Crayon d="M8 196 V286 M30 196 V286 M52 196 V262" ton="vert" w={7} />
    <Crayon d="M-6 212 H64 M-6 262 H50" ton="vert" w={7} />
    <Crayon d="M-14 290 Q-16 266 6 264 Q28 266 26 290 Q6 296 -14 290 Z M18 291 Q40 284 48 293 Q34 300 12 294 Z" ton="rouge" w={3.4} plein />
    <YunusDebout x={196} y={240} s={0.92} dos bras="M-16 -98 L-28 -62 M16 -98 L33 -56" />
    <g transform="translate(168 184) rotate(8)">
      <Crayon d="M-9 -14 H9 V13 H-9 Z" ton="rouge" w={3} plein />
    </g>
    <GhalibCrayon x={252} y={244} s={0.92} dos bras="M-13 -58 L-28 -56 M13 -58 L30 -84" />
    {(
      [
        [196, 262, 0.94, 14],
        [172, 268, 0.98, 16],
        [186, 284, 1.02, 18],
        [160, 290, 1.06, 20],
      ] as const
    ).map(([x, y, s, tilt]) => (
      <PasCrayon key={x} x={x} y={y} s={s} tilt={tilt} />
    ))}
    {(
      [
        [252, 260, 0.6, 8],
        [238, 266, 0.62, 10],
        [250, 277, 0.66, 8],
        [234, 284, 0.68, 12],
        [248, 294, 0.7, 8],
      ] as const
    ).map(([x, y, s, tilt]) => (
      <PasCrayon key={x} x={x} y={y} s={s} tilt={tilt} />
    ))}
  </Feuille>
)

/** La cabane de la porte 6, en plein jour. */
const PiedArbre = () => (
  <Feuille signe={352}>
    <Soleil />
    <Crayon d="M150 142 Q92 144 96 100 Q70 66 110 46 Q118 4 168 14 Q206 -18 246 12 Q300 0 306 46 Q340 70 312 104 Q312 144 262 142 Z" ton="vert" w={4} plein />
    <Crayon d="M118 74 q8 -10 17 -1 M286 58 q8 -10 17 -1 M108 116 q8 -10 17 -1 M180 14 q8 -10 17 -1" ton="vert" w={3} />
    <Sol y={258} />
    <Crayon d="M172 268 Q186 214 178 150 H232 Q226 214 244 268 Z" ton="brun" w={4} plein />
    <Crayon d="M196 176 q-4 30 2 58 M216 184 q3 24 -2 44" ton="brun" w={3} />
    {/* La chouette de Laylâ a gardé sa branche. */}
    <Crayon d="M184 176 Q120 178 42 164" ton="brun" w={10} />
    <Crayon d="M44 164 Q26 150 10 162 Q26 178 44 164 Z M112 170 Q106 150 86 152 Q90 172 112 170 Z" ton="vert" w={3} plein />
    <ChouetteCrayon x={62} y={162} s={0.62} regard={1} />
    <Crayon d="M132 78 H278 V148 H132 Z" ton="brun" w={4} plein="beige" />
    <Crayon d="M132 96 H278 M132 113 H278 M132 130 H278" ton="brun" w={2} />
    <Crayon d="M114 82 L205 22 L296 82 Z" ton="rouge" w={4.4} plein />
    <path d="M166 43 H244 V78 H166 Z" fill={PAPIER} stroke={TONS.brun} strokeWidth="3.6" strokeLinejoin="round" />
    <Trait x={205} y={70} size={22} fill={TONS.noir}>
      يُونُسُ
    </Trait>
    <path d="M150 92 H188 V130 H150 Z" fill={PAPIER} />
    <Crayon d="M150 92 H188 V130 H150 Z" ton="brun" w={4.6} plein="jaune" />
    <Crayon d="M169 92 V130 M150 111 H188" ton="brun" w={3} />
    <Crayon d="M226 148 V94 H262 V148 Z" ton="brun" w={4.6} plein="bleu" />
    <Crayon d="M254 122 h0.1" ton="jaune" w={6} />
    <Crayon d="M106 148 H310 V160 H106 Z" ton="brun" w={3.4} plein />
    <g transform="translate(122 160) scale(0.8)">
      <Lampe eteinte />
    </g>
    <Echelle x={300} y={268} dx={-14} h={116} n={6} />
    <Bassine x={274} y={278} s={0.72} />
    <Bulles places={[[292, 236, 4], [276, 226, 5.6]]} />
    <Enfant ami="karim" x={58} y={284} s={0.88} regard={[2, -3]} bras="M-13 -58 L-28 -38 M13 -58 L40 -80" bouche={RIT} />
  </Feuille>
)

/** Le soleil se couche ; Ghâlib montre ses mains à qui voudra les voir. */
const MainsPropres = () => (
  <Feuille signe={352}>
    <path d="M0 0 H400 V240 H0 Z" fill={TONS.orange} opacity="0.13" />
    <Crayon d="M40 178 a36 36 0 1 1 -0.1 0 Z" ton="orange" w={4} plein="jaune" />
    <Crayon d="M80 180 l12 -9 M8 176 l-10 -12 M40 160 V143 M62 164 l8 -15" ton="orange" w={3.6} />
    <Sol y={232} />
    {/* Le bas de la cabane. */}
    <Crayon d="M300 300 Q312 200 300 82 H372 Q364 200 384 300 Z" ton="brun" w={4} plein />
    <Crayon d="M326 130 q-6 50 2 110 M350 140 q5 44 -1 90" ton="brun" w={3} />
    <Crayon d="M184 -8 H410 V68 H184 Z" ton="brun" w={4} plein="beige" />
    <Crayon d="M184 14 H410 M184 32 H410 M184 50 H410" ton="brun" w={2} />
    <Crayon d="M140 68 H410 V84 H140 Z" ton="brun" w={3.6} plein />
    {/* Yûnus attend, son livre sur les genoux. */}
    <Crayon d="M331 80 L329 114 h-9 M351 80 L353 114 h9" ton="brun" w={7} />
    <YunusCrayon x={341} y={77} s={0.54} bouche="M-7 -82 Q0 -70 8 -82 Z" bras="M-16 -56 L-36 -26 M16 -56 L36 -26" />
    <g transform="translate(341 82) scale(0.5)">
      <LivreCrayon />
    </g>
    <Echelle x={212} y={286} h={212} w={56} n={7} />
    <GhalibCrayon x={236} y={228} s={1.24} jambes="M-9 -30 L-10 -5 h-8 M9 -30 L14 -24 L13 -20 h9" bras="M-13 -58 L-42 -92 M13 -58 L28 -76" />
    <Crayon d="M184 114 l-9 -12 M184 114 l-1 -15 M184 114 l8 -12 M184 114 l-13 -4" ton="peau" w={5.4} />
    <Eclat x={154} y={96} r={10} />
    <Eclat x={200} y={82} r={8} />
    <Eclat x={160} y={126} r={6} />
    <Eclat x={286} y={120} r={7} />
    <Bassine x={136} y={272} s={1.36} />
    <Bulles places={[[104, 204, 6], [124, 184, 4.6], [148, 198, 9], [166, 172, 5]]} />
    <Crayon d="M196 262 v6 M204 274 v5 M206 246 v5" ton="bleu" w={5} />
  </Feuille>
)

/** Une fenêtre jaune, et le reste dans le bleu. */
const CarreJaune = () => (
  <Nuit>
    <Eclat x={122} y={36} r={5} />
    <Eclat x={28} y={146} r={5} />
    <Eclat x={372} y={150} r={4} />
    <circle cx="346" cy="56" r="50" fill="#ffe7a3" opacity="0.14" />
    <Crayon d="M346 26 a30 30 0 1 1 -0.1 0 Z" ton="jaune" w={3.6} plein />
    <path d="M-6 244 Q200 230 406 246 V306 H-6 Z" fill="#142a38" />
    <path d="M204 252 Q220 190 212 134 H262 Q254 190 274 252 Z" fill="#33262b" />
    <path d="M176 156 Q108 158 112 110 Q84 72 126 50 Q136 6 186 18 Q226 -14 266 16 Q318 8 322 56 Q352 80 324 112 Q324 158 270 156 Z" fill="#173830" />
    <path d="M128 92 q10 -12 20 -1 M286 48 q10 -12 20 -1 M182 34 q10 -12 20 -1 M296 116 q10 -12 20 -1 M150 132 q10 -12 20 -1" stroke="#28594a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M178 142 V88 H276 V142 Z" fill="#3f2f2c" />
    <path d="M164 92 L227 46 L290 92 Z" fill="#3b2a3a" />
    <path d="M178 106 H276 M178 124 H276" stroke="#33262b" strokeWidth="2.4" />
    <path d="M154 142 H300 V152 H154 Z" fill="#33262b" />
    <circle cx="228" cy="114" r="52" fill="#ffe08a" opacity="0.16" />
    <circle cx="228" cy="114" r="34" fill="#ffe08a" opacity="0.24" />
    <path d="M213 99 H243 V129 H213 Z" fill="#ffd94f" stroke="#2a1d1a" strokeWidth="4.4" strokeLinejoin="round" />
    <path d="M286 152 L300 252 M306 152 L320 252 M289 172 h20 M292 192 h20 M295 212 h20 M298 232 h20" stroke="#4a3328" strokeWidth="4.6" strokeLinecap="round" />
    <Enfant ami="karim" x={104} y={284} s={1.04} regard={[3, -4]} bras="M-13 -58 L-32 -34 M13 -58 L31 -72 L15 -92" bouche="M-4 10 h9" />
    <path d="M60 176 q-2 -13 10 -13 q11 1 9 11 q-1 6 -9 9 v5 M70 198 v0.1" stroke="#ffd98a" strokeWidth="5" fill="none" strokeLinecap="round" />
    <AneCrayon x={222} y={290} s={1.02} flanc={<SurLAne />} />
  </Nuit>
)

/** Une tête d'âne en ombre : deux doigts font les oreilles, le reste fait le museau. Autour de (0, 0), haute de 150. */
const OMBRE_ANE = 'M-14 4 Q-34 -40 -25 -84 Q-2 -56 5 -7 Q12 -56 36 -84 Q46 -44 29 8 Q38 24 36 46 L41 68 H-8 Q-12 52 -20 47 Q-32 60 -52 58 Q-63 51 -58 40 Q-44 26 -27 17 Q-20 9 -14 4 Z M-14 24 a4 4 0 1 0 0.1 0 Z'

/** Derrière le rideau, deux oreilles immenses. */
const GrandeOmbre = () => (
  <Nuit>
    <path d="M-6 270 Q200 258 406 270 V306 H-6 Z" fill="#142a38" />
    <g transform="translate(-95 -58) scale(1.2)">
      <Interieur fond="#ffdd80">
        <ellipse cx="246" cy="155" rx="92" ry="66" fill="#fff3c4" opacity="0.7" />
        <path d="M168 90 Q162 150 170 220 M194 90 Q200 150 192 220 M300 90 Q294 150 302 220 M326 90 Q332 150 324 220" stroke="#efb63f" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />
        <path d={OMBRE_ANE} fillRule="evenodd" transform="translate(252 163) scale(0.86)" fill="#5a3f52" />
        <path d="M138 86 H354 V95 q-9 9 -18 0 q-9 9 -18 0 q-9 9 -18 0 q-9 9 -18 0 q-9 9 -18 0 q-9 9 -18 0 q-9 9 -18 0 q-9 9 -18 0 q-9 9 -18 0 q-9 9 -18 0 q-9 9 -18 0 q-9 9 -18 0 Z" fill="#d63f33" />
      </Interieur>
    </g>
    <AneCrayon x={72} y={296} s={1.06} flip flanc={<SurLAne />} bouche={<Crayon d="M9 46 q3 -3 5 0 q3 3 6 -1" w={1.8} />} />
    <path d="M22 214 q-7 6 -2 14 M12 220 q-6 5 -2 11 M134 252 q7 6 3 13 M144 248 q7 7 3 15" stroke="#a9c8ea" strokeWidth="3.6" fill="none" strokeLinecap="round" />
    <Enfant ami="karim" x={334} y={296} s={0.92} regard={[-3, -4]} bras="M-13 -58 L-31 -82 M13 -58 L31 -82" bouche={OH} />
    <path d="M300 196 l-9 -8 M366 196 l9 -8 M334 184 v-11" stroke="#ffd98a" strokeWidth="4" strokeLinecap="round" />
  </Nuit>
)

/** Le rideau s'ouvre : une lanterne, deux mains. */
const DeuxMains = () => (
  <Nuit>
    <path d="M0 0 H400 V300 H0 Z" fill="#7a5434" />
    <path d="M0 22 H400" stroke="#5f3f26" strokeWidth="4" />
    <path d="M22 40 H378 V244 H22 Z" fill="#ffdf8a" />
    <circle cx="112" cy="118" r="78" fill="#fff3c4" opacity="0.8" />
    {/* L'ombre, sur le mur du fond. */}
    <path d={OMBRE_ANE} fillRule="evenodd" transform="translate(286 132) scale(0.94)" fill="#c08a4a" opacity="0.75" />
    <g transform="translate(108 40) scale(1.36)">
      <Lampe />
    </g>
    <YunusCrayon x={326} y={253} s={0.86} bouche="M-8 -82 Q0 -66 9 -82 Z" bras="M-16 -56 L-37 -24 M16 -56 L37 -24">
      <LivreCrayon />
    </YunusCrayon>
    {/* Les deux mains, et Ghâlib dessous. */}
    <GhalibCrayon x={194} y={334} s={1.62} bras="M-13 -58 L-35 -80 L-22 -110 M13 -58 L34 -86 L-12 -115" />
    <g transform="translate(-4 -10)">
      <Crayon d="M160 146 Q150 118 158 92 Q170 104 172 130 Q176 104 188 90 Q198 116 186 146 L190 160 Q178 170 166 160 Q152 170 138 164 Q134 154 146 150 Z" ton="peau" w={4} plein />
      <path d="M166 160 Q170 152 184 154" stroke={TONS.brun} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </g>
    <path d="M0 244 H400 V300 H0 Z" fill="#7a5434" />
    <path d="M0 284 H400" stroke="#5f3f26" strokeWidth="4" />
    <path d="M22 40 H378 V244 H22 Z" fill="none" stroke="#4a2f22" strokeWidth="10" strokeLinejoin="round" />
    <Crayon d="M16 34 H56 Q52 150 30 250 H16 Z M384 34 H352 Q354 150 372 250 H384 Z" ton="rouge" w={4} plein />
    <path d="M30 44 Q30 150 22 236 M42 44 Q40 130 32 200 M364 44 Q366 150 376 236" stroke={TONS.rouge} strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M8 246 H392 V262 H8 Z" fill="#5b3f2c" />
  </Nuit>
)

export const PHOTOS_09 = { coteacote: CoteACote, piedarbre: PiedArbre, mainspropres: MainsPropres, carrejaune: CarreJaune, grandeombre: GrandeOmbre, deuxmains: DeuxMains } satisfies Record<string, () => ReactNode>

/* ---------- Derrière la petite fenêtre jaune (400 × 300), et le dos de la carte (800 × 450) ---------- */

/** Le septième volet, vu de tout près : Ghâlib par lui-même, au crayon rouge. */
export const Signature = () => (
  <>
    <Crayons />
    <path d="M0 0 H400 V300 H0 Z" fill="#1b2a4e" />
    <path d="M-10 210 Q-4 128 48 134 Q20 60 -10 70 Z M410 120 Q360 128 356 180 Q396 188 410 176 Z M410 236 Q372 232 360 268 Q392 292 410 286 Z M20 310 Q28 258 70 264 Q76 296 62 310 Z" fill="#1d443a" />
    {/* Le volet, relevé. */}
    <path d="M82 56 L100 4 H300 L318 56 Z" fill="#e5b52e" />
    <path d="M100 4 H300 L304 16 H96 Z" fill="#ffd94f" />
    <path d="M76 56 H324 V288 H76 Z" fill="#4a2f22" />
    <path d="M86 66 H314 V278 H86 Z" fill={PAPIER} />
    <path d="M86 66 H314 V76 H86 Z" fill="#000" opacity="0.1" />
    <g transform="translate(0 -3) rotate(-6 200 170)">
      <Crayon d="M150 150 Q152 104 200 104 Q250 106 250 152 Q250 200 202 200 Q152 200 150 150 Z" ton="rouge" w={5} />
      <Crayon d="M132 134 Q126 80 196 76 Q270 78 266 132 Q200 118 132 134 Z" ton="rouge" w={5} plein />
      <Crayon d="M250 128 Q302 120 312 142 Q284 152 246 142 Z" ton="rouge" w={5} plein />
      <Crayon d="M196 74 h0.1" ton="rouge" w={11} />
      <Crayon d="M182 150 h0.1 M220 148 h0.1" ton="rouge" w={9} />
      <Crayon d="M172 170 Q200 198 230 168" ton="rouge" w={5} />
      <Crayon d="M152 168 L118 184 M118 184 l-13 -5 M118 184 l-9 8 M118 184 l-1 12" ton="rouge" w={5} />
      <Trait x={202} y={247} size={49} fill={TONS.rouge}>
        أَنَا غَالِبٌ
      </Trait>
    </g>
  </>
)

/** Un volet en papier : sa charnière en haut, sa phrase, un coin qui se relève. */
const Volet = ({ x, y, w, h = 30, size = 18, tilt = 0, children }: { x: number; y: number; w: number; h?: number; size?: number; tilt?: number; children: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d={`M${-w / 2} 0 H${w / 2} V${h} H${-w / 2} Z`} fill="#000" opacity="0.22" transform="translate(2.4 3.4)" />
    <path d={`M${-w / 2} 0 H${w / 2} V${h} H${-w / 2} Z`} fill="#fffaf0" stroke="#e3cfa6" strokeWidth="1.4" />
    <path d={`M${-w / 2 + 3} 0.6 H${w / 2 - 3}`} stroke="#d63f33" strokeWidth="1.8" strokeDasharray="5 4" />
    <Trait x={0} y={h * 0.75} size={size}>
      {children}
    </Trait>
  </g>
)

/** Un pas, sur le chemin de la carte. */
const PasCarte = ({ x, y, s, tilt }: { x: number; y: number; s: number; tilt: number }) => (
  <path d="M0 -9 Q5 -9 4.6 -2.6 Q4.4 1 3 2.6 H-3 Q-4.4 1 -4.6 -2.6 Q-5 -9 0 -9 Z M-3 5 H3 Q3.6 9 0 9 Q-3.6 9 -3 5 Z" fill="#8a5a33" transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} />
)

/** Le dos de la carte : le chemin, les six volets, et la nuit qui commence à mi-hauteur. Yûsuf a déjà un ongle sous le premier. */
export const Chemin = () => (
  <>
    <Chambre />
    <Personnage look={FIGURES.yusuf} x={136} y={522} s={1.62} face="surpris" />
    <Personnage look={FIGURES.layla} x={668} y={468} s={1.56} face="rire" />
    <path d="M0 352 H800 V462 H0 Z" fill="#c98d52" />
    <path d="M0 352 H800 V364 H0 Z" fill="#dda66c" />
    <path d="M0 414 H800" stroke="#b0733b" strokeWidth="4" />
    {/* Le jardin aplati dépasse encore de tous les côtés. */}
    <g stroke="#fffdf6" strokeWidth="4" strokeLinejoin="round">
      <path d="M552 60 Q596 48 600 88 Q618 116 588 134 Q576 152 552 140 Z" fill="#4fb36a" />
      <path d="M244 96 Q204 82 206 112 Q176 120 196 142 Q188 172 220 168 Q226 188 244 180 Z" fill="#f684b1" />
    </g>
    <path d="M222 408 l-14 -7 l14 -7 Z M222 384 l-14 -7 l14 -7 Z M578 408 l14 -7 l-14 -7 Z M578 384 l14 -7 l-14 -7 Z M216 401 H240 M216 377 H240 M584 401 H560 M584 377 H560" fill="#1f9361" stroke="#1f9361" strokeWidth="5" strokeLinejoin="round" />
    <path d="M222 14 H578 V444 H222 Z" fill="#000" opacity="0.17" transform="translate(6 6)" />
    <path d="M222 14 H578 V444 H222 Z" fill="#fffdf4" />
    {/* En bas il fait jour, en haut il fait nuit. */}
    <path d="M230 230 L252 238 L274 228 L300 240 L326 230 L352 241 L380 231 L408 242 L436 232 L464 242 L492 231 L520 241 L546 230 L570 238 V436 H230 Z" fill="#e6f3cf" />
    <path d="M230 22 H570 V238 L546 230 L520 241 L492 231 L464 242 L436 232 L408 242 L380 231 L352 241 L326 230 L300 240 L274 228 L252 238 L230 230 Z" fill="#243a6b" />
    <circle cx="258" cy="96" r="15" fill="#ffe7a3" />
    <circle cx="265" cy="91" r="13" fill="#243a6b" />
    <Eclat x={340} y={84} r={4.6} />
    <Eclat x={286} y={128} r={3.6} />
    <Eclat x={556} y={82} r={4} />
    {/* Le titre, souligné deux fois. */}
    <path d="M268 22 H532 V73 H268 Z" fill="#fffdf4" />
    <Trait x={400} y={48} size={25}>
      مِنَ الْحَدِيقَةِ إِلَى الْبَيْتِ
    </Trait>
    <path d="M286 61 H514 M292 68 Q360 63 420 68 T508 64" stroke="#d63f33" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    {/* La rivière, le chemin, les pas. */}
    <path d="M230 306 Q300 282 372 304 T570 296 V312 Q470 334 372 320 Q300 300 230 324 Z" fill="#7cc7e8" />
    <path d="M394 436 Q400 400 352 384 Q288 364 316 334 Q340 312 400 304 Q460 294 470 262" stroke="#f3dba6" strokeWidth="24" fill="none" />
    <path d="M394 436 Q400 400 352 384 Q288 364 316 334 Q340 312 400 304 Q460 294 470 262" stroke="#8a7a6a" strokeWidth="1.6" strokeDasharray="6 5" fill="none" />
    <path d="M364 296 l8 26 M428 284 l10 26 M368 309 L433 297" stroke="#a8622f" strokeWidth="4" strokeLinecap="round" />
    {(
      [
        [324, 366, 1, 6],
        [312, 352, 1, 8],
        [322, 336, 1, 40],
        [340, 324, 1, 62],
        [386, 302, 1, 74],
        [408, 298, 1, 74],
        [446, 286, 1, 46],
        [456, 272, 1, 24],
      ] as const
    ).map(([x, y, s, tilt]) => (
      <PasCarte key={x} x={x} y={y} s={s} tilt={tilt} />
    ))}
    {(
      [
        [338, 368, 0.62, 4],
        [328, 356, 0.62, 10],
        [336, 344, 0.62, 44],
        [352, 334, 0.62, 66],
        [392, 313, 0.62, 74],
        [414, 308, 0.62, 74],
        [456, 294, 0.62, 44],
        [468, 280, 0.62, 20],
      ] as const
    ).map(([x, y, s, tilt]) => (
      <PasCarte key={x} x={x} y={y} s={s} tilt={tilt} />
    ))}
    {/* Le poteau du premier tournant, et la mouche. */}
    <path d="M262 372 V322" stroke="#8a5a33" strokeWidth="6" strokeLinecap="round" />
    <path d="M262 326 Q282 332 278 346 H296" stroke="#d98a52" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M292 341 l9 5 l-9 5 Z" fill="#d98a52" />
    <circle cx="262" cy="313" r="4.6" fill="#3a2b1d" />
    <path d="M258 311 l-8 -7 M266 311 l8 -7" stroke="#8fc0da" strokeWidth="3.6" strokeLinecap="round" />
    {/* L'arbre, la cabane dans les feuilles, l'échelle, la bassine. */}
    <path d="M462 266 Q472 226 466 184 H500 Q494 226 508 266 Z" fill="#6b4a34" />
    <path d="M432 206 Q378 206 384 164 Q364 132 398 118 Q408 78 452 90 Q486 62 520 90 Q562 88 560 130 Q576 158 552 180 Q548 208 506 204 Z" fill="#1d443a" />
    <path d="M400 146 q8 -10 16 -1 M530 116 q8 -10 16 -1 M430 104 q8 -10 16 -1 M536 164 q8 -10 16 -1" stroke="#2f6b57" strokeWidth="3.6" fill="none" strokeLinecap="round" />
    <path d="M438 180 V138 H522 V180 Z" fill="#4a3328" />
    <path d="M426 142 L480 104 L534 142 Z" fill="#5a3947" />
    <circle cx="482" cy="156" r="26" fill="#ffe08a" opacity="0.25" />
    <path d="M471 145 H493 V167 H471 Z" fill="#ffd94f" stroke="#2a1d1a" strokeWidth="3.4" strokeLinejoin="round" />
    <path d="M524 182 L538 266 M538 182 L552 266 M527 198 h14 M530 214 h14 M532 230 h14 M535 246 h14" stroke="#c98d52" strokeWidth="4" strokeLinecap="round" />
    <path d="M512 262 h22 q-1 14 -8 14 h-7 q-6 0 -7 -14 Z" fill="#6fb3dd" />
    <rect x="528" y="256" width="13" height="7" rx="3" fill="#f7a8c0" />
    <circle cx="530" cy="240" r="4" fill="#dff3fb" stroke="#7fbfdc" strokeWidth="1.4" />
    <Volet x={302} y={114} w={104} tilt={-2}>
      ظَهَرَ غَالِبٌ
    </Volet>
    <Volet x={306} y={154} w={132} tilt={1}>
      ظِلُّ الْحِمَارِ كَبِيرٌ
    </Volet>
    <Volet x={300} y={194} w={118} tilt={-1}>
      فِي الْبَيْتِ ضَوْءٌ
    </Volet>
    <Volet x={472} y={212} w={156} tilt={2}>
      صَعِدَ غَالِبٌ إِلَى الْبَيْتِ
    </Volet>
    <Volet x={492} y={272} w={112} tilt={-2}>
      هَذَا بَيْتُ أَخِي
    </Volet>
    {/* Les quelques lignes de Bilâl. */}
    <path d="M490 334 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 M494 344 q4 -4 8 0 t8 0 t8 0 t8 0 t8 0 M492 354 q4 -4 8 0 t8 0 t8 0" stroke="#6b7488" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <Volet x={400} y={386} w={272} h={42} size={29}>
      ذَهَبَ صَدِيقِي مَعَ أَخِي
    </Volet>
    {/* L'ongle de Yûsuf, et la main de Laylâ. */}
    <path d="M160 346 Q190 414 238 414" stroke={FIGURES.yusuf.robe} strokeWidth="21" fill="none" strokeLinecap="round" />
    <circle cx="246" cy="414" r="11" fill={FIGURES.yusuf.skin} />
    <path d="M250 412 L270 415" stroke={FIGURES.yusuf.skin} strokeWidth="8" strokeLinecap="round" />
    <path d="M628 330 Q604 392 566 402" stroke={FIGURES.layla.robe} strokeWidth="21" fill="none" strokeLinecap="round" />
    <path d="M560 403 Q540 400 520 404 M558 409 Q540 409 522 413" stroke={FIGURES.layla.skin} strokeWidth="8.6" fill="none" strokeLinecap="round" />
    <circle cx="556" cy="405" r="11.4" fill={FIGURES.layla.skin} />
  </>
)
