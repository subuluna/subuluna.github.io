/**
 * Les grands dessins de la porte 12 : les quatre pièges, l'histoire de Bilâl dans le carnet de Laylâ, l'appel, et les pages qui sèchent.
 * Laylâ dessine pendant que Yûsuf écrit : elle n'a que la voix de Bilâl, alors on ne le voit que de dos, comme toujours.
 */
import type { ReactNode } from 'react'
import { Pose } from '../livre/objets'
import { DeDos, FIGURES, Personnage } from '../livre/personnages'
import { Cloud, Palm } from '../scenes/parts'
import { IMAGES_04 } from './images-04'
import { IMAGES_12 } from './images-12'
import { Chambre, Eclat, ENCRE, Trait } from './pieces'
import { AneCrayon, BilalCrayon, Crayon, Echo, Palmier, Sol, Soleil, TONS } from './tableaux-04'
import { Goutte, RoseCrayon } from './tableaux-05'
import { Carnet } from './tableaux-07'

/* ---------- Les quatre pièges (320 × 240) : le vrai tracé, posé sur le dessin ---------- */

/** Une coquille ronde sous le ة ; `sorti` : l'escargot est en route, et il dit « t ». */
const EscargotTa = ({ x, y, sorti }: { x: number; y: number; sorti: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="2" rx={sorti ? 58 : 40} ry="5" fill="#000" opacity="0.13" />
    {sorti ? (
      <>
        <path d="M-46 -44 L-56 -62 M-34 -46 L-30 -64" stroke="#d9a066" strokeWidth="5" strokeLinecap="round" />
        <path d="M-58 -34 Q-58 -50 -40 -50 Q-24 -50 -24 -32 Q-24 -12 0 -12 H44 Q58 -10 64 0 H-32 Q-46 0 -46 -18 Q-58 -20 -58 -34 Z" fill="#e8b780" />
        <circle cx="-57" cy="-65" r="6.4" fill="#fff" />
        <circle cx="-29" cy="-67" r="6.4" fill="#fff" />
        <circle cx="-59" cy="-65" r="3" fill={ENCRE} />
        <circle cx="-31" cy="-67" r="3" fill={ENCRE} />
        <path d="M-55 -31 q5 6 11 2" stroke={ENCRE} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </>
    ) : (
      <path d="M-26 -8 Q0 6 30 -8 Q34 0 26 0 H-24 Q-32 0 -26 -8 Z" fill="#e8b780" />
    )}
    <circle cx="6" cy="-34" r="34" fill="#e2765c" />
    <path d="M6 -68 a34 34 0 0 1 28 53 a34 34 0 0 0 -28 -53 Z" fill="#c9573f" />
    <path d="M-20 -34 a26 26 0 0 1 26 -26" stroke="#f4a48f" strokeWidth="5" fill="none" strokeLinecap="round" />
  </g>
)

/** Un des deux points du ت, avec des yeux : c'est un passager, et il est assis pour de bon. */
const Passager = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx="-3.6" cy="-1.5" r="3.4" fill="#fff" />
    <circle cx="3.6" cy="-1.5" r="3.4" fill="#fff" />
    <circle cx="-4.4" cy="-1.2" r="1.7" fill={ENCRE} />
    <circle cx="2.8" cy="-1.2" r="1.7" fill={ENCRE} />
    <path d="M-2.6 4.4 q2.6 2.4 5.2 0" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </g>
)

const Escargot = () => (
  <>
    <path data-plein d="M-200 206 q10 -9 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V240 H-200 Z" fill="#8fcdea" />
    <EscargotTa x={88} y={108} sorti />
    <Trait x={94} y={103} size={128}>
      ة
    </Trait>
    <Echo text="t" places={[[14, 90, 36]]} />
    <path d="M160 74 H188 M178 63 L190 74 L178 85" stroke="#f97316" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <EscargotTa x={246} y={108} sorti={false} />
    <Trait x={252} y={103} size={128}>
      ة
    </Trait>
    <path d="M92 172 Q160 198 228 172 Q222 222 190 224 H130 Q98 222 92 172 Z" fill="#c98d52" />
    <path d="M92 172 Q160 198 228 172 L226 184 Q160 208 94 184 Z" fill="#dda66c" />
    <Trait x={160} y={214} size={176}>
      ت
    </Trait>
    <Passager x={150.5} y={141} />
    <Passager x={170.5} y={136} />
    <path d="M52 226 q8 -7 16 0 t16 0 M210 228 q8 -7 16 0 t16 0 t16 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />
  </>
)

/** Yûsuf devant un miroir ; `children` : ce que fait sa bouche. */
const Glace = ({ x, id, children }: { x: number; id: string; children: ReactNode }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="-58" y="4" width="116" height="126" rx="54" fill="#d98a12" />
    <rect x="-49" y="13" width="98" height="108" rx="46" fill="#d9f0f7" />
    <clipPath id={id}>
      <rect x="-49" y="13" width="98" height="108" rx="46" />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      <path d="M-11 92 H11 V114 H-11 Z" fill="#e2ab80" />
      <path d="M-46 130 Q-42 107 -11 106 Q0 116 11 106 Q42 107 46 130 Z" fill={FIGURES.yusuf.robe} />
      <circle cx="-34" cy="66" r="8" fill="#e8b48a" />
      <circle cx="34" cy="66" r="8" fill="#e8b48a" />
      <circle cx="0" cy="64" r="35" fill={FIGURES.yusuf.skin} />
      <path d="M-36 60 Q-42 28 -22 28 L-26 18 L-11 25 L-3 14 L4 24 L18 16 L17 27 Q42 28 36 60 Q31 46 18 44 L8 52 L-2 43 L-13 52 L-21 44 Q-32 46 -36 60 Z" fill={FIGURES.yusuf.hair} />
      <circle cx="-22" cy="77" r="6" fill="#f2a08a" opacity="0.8" />
      <circle cx="22" cy="77" r="6" fill="#f2a08a" opacity="0.8" />
      <circle cx="-13" cy="63" r="4.2" fill={ENCRE} />
      <circle cx="13" cy="63" r="4.2" fill={ENCRE} />
      {children}
      <path d="M-41 50 L-18 24 M-42 68 L-6 28" stroke="#fff" strokeWidth="4.6" strokeLinecap="round" opacity="0.6" />
    </g>
  </g>
)

const Bouches = () => (
  <>
    <path data-plein d="M-200 231 H520 V240 H-200 Z" fill="#e8d6b4" />
    <Glace x={78} id="porte-glace-i">
      <path d="M-17 77 Q0 82 17 77 Q13 94 0 94 Q-13 94 -17 77 Z" fill="#fff" stroke={ENCRE} strokeWidth="2.6" strokeLinejoin="round" />
    </Glace>
    <Glace x={242} id="porte-glace-a">
      <ellipse cx="0" cy="84" rx="9.6" ry="11.4" fill="#7a2a2a" stroke={ENCRE} strokeWidth="2.6" />
      <path d="M-7 89 Q0 83 7 89 Q4 94.4 0 94.4 Q-4 94.4 -7 89 Z" fill="#f2777a" />
    </Glace>
    <Echo text="î" places={[[150, 60, 44]]} />
    <Echo text="â" places={[[170, 112, 44]]} />
    <Trait x={78} y={186} size={98}>
      ي
    </Trait>
    <Trait x={242} y={186} size={98}>
      ى
    </Trait>
    <path d="M214 220 l8 -8 l9 8 l-8 9 Z M262 222 l10 -6 l6 10 l-10 6 Z" fill={ENCRE} />
    <path d="M222 196 v9 M267 197 v11" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
  </>
)

/** L'oiseau de la porte 5, tombé de sa chaise. */
const OiseauParTerre = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="1" rx="26" ry="4.5" fill="#000" opacity="0.13" />
    <path d="M14 -18 Q28 -22 29 -36 Q34 -14 16 -8 Z" fill="#2f86c1" />
    <circle cx="0" cy="-22" r="22" fill="#8ecaf0" />
    <path d="M-16 -34 L-32 -30 L-17 -24 Z" fill="#f2b233" />
    <circle cx="-10" cy="-33" r="4.6" fill="#fff" />
    <circle cx="-11" cy="-33" r="2.3" fill={ENCRE} />
    <Trait x={4} y={-6} size={50}>
      ء
    </Trait>
  </g>
)

const Podium = () => (
  <>
    <ellipse cx="128" cy="222" rx="126" ry="6" fill="#000" opacity="0.13" />
    {(
      [
        [10, 156, 'u', 'ؤ', '#b9c3cd', '#a3aeb9'],
        [90, 122, 'i', 'ئ', '#f2b233', '#dc9a1c'],
        [170, 182, 'a', 'أ', '#d9935c', '#c27a43'],
      ] as const
    ).map(([x, y, vowel, chair, fill, side]) => (
      <g key={vowel}>
        <path d={`M${x} ${y} h80 V222 h-80 z`} fill={fill} />
        <path d={`M${x} ${y} h80 v9 h-80 z`} fill={side} />
        <text x={x + 40} y={vowel === 'a' ? 217 : y + 50} textAnchor="middle" fontSize={vowel === 'a' ? 32 : 42} fontFamily="var(--font-display)" fontWeight="600" fill="#fff">
          {vowel}
        </text>
        <Trait x={x + 40} y={{ u: 132, i: 92, a: 178 }[vowel]} size={{ u: 100, i: 100, a: 96 }[vowel]}>
          {chair}
        </Trait>
      </g>
    ))}
    <OiseauParTerre x={284} y={222} />
    <Eclat x={76} y={24} r={8} />
    <Eclat x={186} y={34} r={6} />
  </>
)

/** Une clochette posée, son « n » qui s'éloigne ; et, sur la ligne, un nûn qu'on vient de gommer. */
const Clochette = () => (
  <>
    <ellipse cx="82" cy="97" rx="40" ry="5" fill="#000" opacity="0.13" />
    <path d="M77 6 q5 -6 10 0 V34 H77 Z" fill="#8a4b22" />
    <path d="M82 30 Q104 32 106 60 Q107 78 118 89 H46 Q57 78 58 60 Q60 32 82 30 Z" fill="#f2b233" />
    <path d="M69 42 Q64 58 65 78" stroke="#ffe08a" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M42 87 H122 V95 H42 Z" fill="#d98a12" />
    <Echo
      text="n"
      places={[
        [154, 76, 46],
        [194, 58, 37],
        [227, 42, 29],
        [255, 28, 22],
      ]}
    />
    <path data-plein d="M-200 112 H520 V240 H-200 Z" fill="#fffdf8" />
    <path data-plein d="M-200 112 H520" stroke="#e8d6b4" strokeWidth="3" />
    <path data-plein d="M-200 212 H520" stroke="#e8d6b4" strokeWidth="3" />
    <Trait x={198} y={206} size={78}>
      جَرَسٌ
    </Trait>
    <g opacity="0.16">
      <Trait x={100} y={206} size={78}>
        ن
      </Trait>
    </g>
    <path d="M70 226 l5 -3 M86 230 l4 2 M110 227 l5 -2 M124 231 l4 1" stroke="#d58fa0" strokeWidth="4" strokeLinecap="round" />
    <g transform="translate(48 190) rotate(-28)">
      <path d="M-20 -11 H20 V11 H-20 Z" fill="#f29bb0" />
      <path d="M2 -11 H20 V11 H2 Z" fill="#4f9fd0" />
    </g>
  </>
)

export const MEMOS_12 = { escargot: Escargot, bouches: Bouches, podium: Podium, clochette: Clochette } satisfies Record<string, () => ReactNode>

/* ---------- L'histoire de Bilâl (400 × 300), au crayon, dans le carnet de Laylâ ---------- */

/** Le carnet de Bilâl, ouvert, autour de (0, 0). */
const CarnetOuvert = ({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <Crayon d="M0 4 L-34 -2 V-32 L0 -24 L34 -32 V-2 Z" ton="turquoise" w={3} plein />
    <Crayon d="M0 -1 L-29 -6 V-33 L0 -25 L29 -33 V-6 Z M0 -25 V-1" ton="gris" w={2.2} vide />
    <Crayon d="M-24 -25 L-7 -21 M-24 -18 L-7 -14 M-24 -11 L-10 -8 M24 -25 L7 -21 M24 -18 L10 -15" w={2} />
  </g>
)
const StyloCrayon = ({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <Crayon d="M-3.5 -30 H3.500 V2 H-3.5 Z" ton="bleu" w={2.4} plein />
    <Crayon d="M-3.5 2 H3.500 L0 11 Z" w={2.2} plein />
  </g>
)
const Lunettes = ({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <Crayon d="M-11 -7 a8 8 0 1 0 0.1 0 Z M11 -7 a8 8 0 1 0 0.1 0 Z M-3 1 Q0 -3 3 1 M-19 0 L-25 -6 M19 0 L25 -6" w={2.6} />
  </g>
)

/** Bilâl jusqu'à la taille : le reste est caché par autre chose. */
const BilalBuste = ({ id, bras }: { id: string; bras?: string }) => (
  <>
    <clipPath id={id}>
      <path d="M-90 -160 H90 V-30 H-90 Z" />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      <BilalCrayon x={0} y={0} bras={bras} />
    </g>
    {/* Derrière chaque oreille, une branche de ses lunettes. */}
    <circle cx="-21" cy="-91" r="4.6" fill={TONS.peau} />
    <circle cx="21" cy="-91" r="4.6" fill={TONS.peau} />
    <Crayon d="M-20 -98 Q-29 -99 -28 -87 M20 -98 Q29 -99 28 -87" w={2.8} />
  </>
)

/** Assis par terre, de dos : la robe s'étale autour de lui. */
const BilalAssis = ({ x, y, s = 1, id, bras }: { x: number; y: number; s?: number; id: string; bras: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform="translate(0 26)">
      <BilalBuste id={id} />
    </g>
    <Crayon d="M-21 -36 Q-46 -26 -45 -4 Q0 8 45 -4 Q46 -26 21 -36 Q0 -28 -21 -36 Z" ton="beige" w={3} plein />
    <Crayon d={bras} ton="beige" w={11} />
  </g>
)

/** Le puits, vu de l'extérieur, la margelle à y = 0. */
const PuitsCrayon = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d="M-44 0 V-78 M44 0 V-78" ton="brun" w={8} />
    <Crayon d="M-58 -74 L0 -116 L58 -74 Z" ton="rouge" w={4} plein />
    <Crayon d="M-44 -52 H44 M0 -52 V-14" ton="brun" w={4} />
    <Crayon d="M-54 0 H54 V88 H-54 Z" ton="gris" w={4} plein />
    <Crayon d="M-54 30 H54 M-54 60 H54 M-18 0 V30 M18 0 V30 M-36 30 V60 M0 30 V60 M36 30 V60 M-18 60 V88 M18 60 V88" ton="gris" w={3} />
  </g>
)

/** À l'ombre, tranquille. Rien ne manque encore. */
const Dictee1 = () => (
  <Carnet signe={[44, 42]}>
    <Soleil />
    <Palmier x={296} y={258} s={1.6} dattes />
    <Sol y={252} ton="beige" />
    <BilalAssis x={176} y={266} s={1.3} id="porte-bilal-1" bras="M20 -44 Q40 -40 50 -30" />
    <CarnetOuvert x={262} y={262} s={1.05} tilt={-4} />
    <StyloCrayon x={246} y={226} s={1} tilt={18} />
    <circle cx="243" cy="226" r="8" fill={TONS.peau} />
    <Crayon d="M42 252 q4 -14 10 -2 q4 -16 11 0 M92 258 q3 -10 8 -1" ton="vert" w={3.4} />
    <Crayon d="M70 96 q8 -8 14 0 q7 -8 14 0 M110 74 q6 -6 11 0 q6 -6 11 0" w={3} />
  </Carnet>
)

/** L'idée paraissait bonne. */
const Dictee2 = () => (
  <Carnet signe={[44, 42]}>
    <Crayon d="M322 74 q-16 -2 -14 -15 q2 -12 16 -9 q6 -14 22 -8 q14 -4 18 8 q16 -2 15 12 q-2 12 -17 12 Z" ton="bleu" w={4} />
    {/* La maison, là-bas. */}
    <Crayon d="M18 184 H86 V246 H18 Z" ton="orange" w={3.4} plein />
    <Crayon d="M12 183 H92" ton="brun" w={6} />
    <Crayon d="M42 246 V218 a10 10 0 0 1 20 0 V246 Z" ton="brun" w={3} plein />
    <Crayon d="M26 196 h11 v12 h-11 Z M67 196 h11 v12 h-11 Z" ton="bleu" w={2.6} plein />
    <Palmier x={356} y={252} s={0.96} />
    <Sol y={248} ton="beige" />
    <Crayon d="M10 276 q24 -8 46 0 M96 284 q30 -8 60 0 M318 280 q24 -8 50 0" ton="brun" w={3} />
    <AneCrayon
      x={214}
      y={268}
      s={1.8}
      dos={
        <g transform="translate(66 72) scale(0.66)">
          <BilalBuste id="porte-bilal-2" bras="M18 -62 L44 -84" />
          <g transform="translate(58 -96) rotate(8)">
            <Crayon d="M-15 -17 H11 V17 H-15 Z" ton="turquoise" w={3} plein />
            <Crayon d="M-9 -8 H5 M-9 0 H5" w={2} />
            <StyloCrayon x={17} y={2} s={0.86} />
          </g>
          <circle cx="47" cy="-86" r="7" fill={TONS.peau} />
        </g>
      }
      flanc={<Crayon d="M48 47 Q66 56 82 47 L80 60 Q66 68 50 60 Z" ton="rouge" w={2.4} plein />}
    />
  </Carnet>
)

/** Dans sa tête, elle est immense. Dehors, elle est de taille normale. */
const Dictee3 = () => (
  <Carnet signe={[44, 42]}>
    <Sol y={256} ton="beige" />
    <RoseCrayon x={40} y={266} s={0.72} />
    <Crayon d="M104 136 q-30 -4 -26 -34 q-8 -26 18 -36 q2 -32 34 -36 q26 -24 52 -4 q32 -6 38 24 q24 12 12 38 q4 28 -26 32 q-14 22 -40 12 q-24 20 -62 4 Z" ton="gris" w={3} vide />
    <Crayon d="M150 158 a6 6 0 1 0 0.1 0 Z M160 176 a4 4 0 1 0 0.1 0 Z" ton="gris" w={2.6} vide />
    <RoseCrayon x={150} y={130} s={1.16} tilt={-5} />
    <g transform="rotate(-5 230 250)">
      <AneCrayon x={236} y={264} s={1.56} galop bouche={<Crayon d="M8 44 Q13 52 21 45 Z" ton="rouge" w={1.8} plein />} />
    </g>
    <g transform="translate(292 196) rotate(22) scale(0.86)">
      <BilalCrayon x={0} y={0} bras="M-18 -64 L-46 -92 M18 -64 L46 -92" />
      <circle cx="-49" cy="-96" r="7" fill={TONS.peau} />
      <circle cx="49" cy="-96" r="7" fill={TONS.peau} />
    </g>
    <CarnetOuvert x={360} y={196} s={0.72} tilt={28} />
    <StyloCrayon x={336} y={232} s={0.8} tilt={64} />
    <Lunettes x={262} y={48} s={0.9} tilt={-24} />
    <Crayon d="M322 268 q14 -18 30 -4 q18 -12 26 6 M310 246 h-16 M316 234 h-12" ton="gris" w={3.4} />
  </Carnet>
)

/** L'âne a trouvé ce qu'il cherchait. */
const Dictee4 = () => (
  <Carnet signe={[44, 42]}>
    <Soleil />
    <Sol y={246} ton="beige" />
    <AneCrayon x={46} y={252} s={0.88} flip bouche={<RoseCrayon x={6} y={50} s={0.46} tilt={-70} />} />
    <PuitsCrayon x={286} y={184} s={1.02} />
    {[
      [246, 158, 1.2],
      [262, 134, 1],
      [306, 134, 1.1],
      [326, 156, 1.3],
      [288, 118, 0.9],
    ].map(([x, y, s]) => (
      <Goutte key={x} x={x!} y={y!} s={s} />
    ))}
    <g transform="rotate(-9 188 88)">
      <text x="184" y="84" textAnchor="middle" fontSize="42" fontFamily="var(--font-display)" fontWeight="600" fill={TONS.turquoise}>
        plouf
      </text>
    </g>
    <BilalAssis x={164} y={280} s={1.08} id="porte-bilal-4" bras="M20 -44 Q44 -50 36 -66" />
    <circle cx="200" cy="205" r="8" fill={TONS.peau} />
    <Crayon d="M216 182 q9 7 5 18 M228 174 q13 11 7 30" ton="orange" w={3.4} />
  </Carnet>
)

/** Le puits coupé en deux : en haut, on se prend la tête ; en bas, tout y est, et deux yeux qui n'ont rien demandé. */
const Dictee5 = () => (
  <Carnet signe={[352, 284]}>
    <Crayon d="M-6 92 H100 V306 H-6 Z M300 92 H406 V306 H300 Z" ton="beige" w={3} plein />
    <Crayon d="M100 74 H122 V306 H100 Z M278 74 H300 V306 H278 Z" ton="gris" w={3.4} plein />
    <Crayon d="M100 112 H122 M100 150 H122 M100 188 H122 M100 226 H122 M100 264 H122 M278 112 H300 M278 150 H300 M278 188 H300 M278 226 H300 M278 264 H300" ton="gris" w={3} />
    <path d="M124 214 q9.500 -9 19 0 t19 0 t19 0 t19 0 t19 0 t19 0 t19 0 t19 0 V300 H124 Z" fill={TONS.bleu} opacity="0.55" />
    <Crayon d="M124 214 q9.500 -9 19 0 t19 0 t19 0 t19 0 t19 0 t19 0 t19 0 t19 0" ton="bleu" w={3.6} />
    <g transform="translate(54 95) scale(0.7)">
      <BilalCrayon x={0} y={0} bras="M-18 -62 L-40 -84 L-22 -104 M18 -62 L40 -84 L22 -104" />
      <circle cx="-20" cy="-106" r="6.4" fill={TONS.peau} />
      <circle cx="20" cy="-106" r="6.4" fill={TONS.peau} />
    </g>
    <AneCrayon x={346} y={95} s={0.8} bouche={<RoseCrayon x={8} y={48} s={0.46} tilt={-62} />} />
    <Crayon d="M176 20 V44 M200 12 V50 M224 20 V44" ton="jaune" w={4} />
    <CarnetOuvert x={214} y={224} s={1.18} tilt={-7} />
    <StyloCrayon x={256} y={254} s={0.92} tilt={64} />
    <Lunettes x={190} y={278} s={1.1} tilt={12} />
    <Crayon d="M134 208 a8 8 0 1 1 14 -2 a8 8 0 1 1 13 4 Q148 216 134 208 Z" ton="vert" w={2.8} plein />
    <circle cx="140" cy="203" r="2.6" fill={TONS.noir} />
    <circle cx="154" cy="204" r="2.6" fill={TONS.noir} />
    <Goutte x={186} y={166} />
    <Goutte x={222} y={140} s={0.9} />
  </Carnet>
)

export const PHOTOS_12 = { dictee1: Dictee1, dictee2: Dictee2, dictee3: Dictee3, dictee4: Dictee4, dictee5: Dictee5 } satisfies Record<string, () => ReactNode>

/* ---------- La couverture (800 × 450) et les pages qui sèchent (400 × 300) ---------- */

/** Un téléphone, debout, autour de (0, 0). */
const Mobile = ({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <rect x="-13" y="-24" width="26" height="48" rx="5" fill="#2f3646" />
    <rect x="-10" y="-19" width="20" height="36" rx="2" fill="#bfe6f5" />
    <path d="M-5 -4 v6 M0 -9 v16 M5 -6 v10" stroke="#0b7a79" strokeWidth="2.6" strokeLinecap="round" />
  </g>
)

/** D'un côté, la chambre et le bureau ; de l'autre, Médine, et un âne qui trouve ce téléphone très haut. Entre les deux, une voix. */
export const Appel = () => (
  <>
    <clipPath id="porte-ici">
      <path d="M0 0 H452 L372 450 H0 Z" />
    </clipPath>
    <path d="M0 0 H800 V450 H0 Z" fill="#f7c98b" />
    <path d="M380 0 H800 V200 H380 Z" fill="#f2a65e" />
    <circle cx="700" cy="196" r="44" fill="#fff0bd" />
    <path d="M420 262 Q520 214 600 246 Q690 214 800 250 V340 H400 Z" fill="#d98f52" />
    <path d="M380 318 Q600 296 800 318 V450 H360 Z" fill="#ecc98c" />
    <Palm x={762} y={344} s={1.1} />
    <Pose x={466} y={346} s={1.1}>
      <IMAGES_12.puits />
    </Pose>
    <DeDos look={FIGURES.bilal} x={544} y={422} s={1.34} />
    <Personnage look={FIGURES.karim} x={632} y={426} s={1.16} right="leve" face="rire" flip hold={<Mobile x={0} y={-22} s={1.1} tilt={-8} />} />
    <Pose x={744} y={436} s={1.3}>
      <IMAGES_04.ane />
    </Pose>
    <path d="M690 370 q-8 -4 -10 -13" stroke="#3f8a3a" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M682 358 q-11 3 -13 -7 q-1 -9 9 -8 q9 -4 11 4 q2 8 -7 11 Z" fill="#e11d5a" />
    <path d="M678 347 q6 -1 6 5" stroke="#a3124a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <g clipPath="url(#porte-ici)">
      <Chambre />
      <path d="M0 0 H452 V450 H0 Z" fill="#23315c" opacity="0.18" />
      <path d="M52 46 H224 V226 H52 Z" fill="#2b3f74" />
      <path d="M190 72 a18 18 0 1 0 14 30 a21 21 0 0 1 -14 -30 Z" fill="#ffe08a" />
      <circle cx="86" cy="84" r="2.6" fill="#fff" />
      <circle cx="120" cy="66" r="2" fill="#fff" />
      <circle cx="104" cy="126" r="2" fill="#fff" />
      <path d="M52 176 L104 136 L150 172 V226 H52 Z" fill="#8fa0c9" />
      <path d="M94 170 h20 v22 h-20 z" fill="#ffd98a" />
      <path d="M44 184 L104 132 L160 178 L152 184 L104 146 L52 190 Z" fill="#7a4a58" />
      <path d="M138 46 V226 M52 136 H224" stroke="#fff" strokeWidth="8" />
      <path d="M52 46 H224 V226 H52 Z" fill="none" stroke="#fff" strokeWidth="8" />
      <Personnage look={FIGURES.layla} x={86} y={478} s={1.42} face="sourire" />
      <Personnage look={FIGURES.yusuf} x={322} y={480} s={1.42} face="surpris" />
      <path d="M0 372 H440 V460 H0 Z" fill="#c98d52" />
      <path d="M0 372 H440 V384 H0 Z" fill="#dda66c" />
      <path d="M0 420 H440" stroke="#b0733b" strokeWidth="4" />
      <path d="M0 0 H452 V450 H0 Z" fill="#ffd98a" opacity="0.08" />
      <g transform="translate(198 372)">
        <path d="M-34 6 H34 L28 14 H-28 Z" fill="#8a4b22" />
        <Mobile x={0} y={-26} s={1.34} />
      </g>
      <path d="M244 391 H354 L362 446 H234 Z" fill="#000" opacity="0.14" transform="translate(5 5)" />
      <path d="M244 391 H354 L362 446 H234 Z" fill="#fffdf4" />
      <Trait x={298} y={428} size={30}>
        اكْتُبْ
      </Trait>
    </g>
    <path d="M452 0 L372 450" stroke="#fffaf0" strokeWidth="9" />
    <path d="M182 300 q16 -13 32 0 M168 286 q30 -25 60 0 M154 272 q44 -37 88 0" stroke="#f97316" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M574 186 q16 -13 32 0 M560 172 q30 -25 60 0 M546 158 q44 -37 88 0" stroke="#f97316" strokeWidth="6" fill="none" strokeLinecap="round" />
  </>
)

/** Une page pendue par ses deux coins ; `encre` : l'eau l'a fait couler un peu. */
const PagePendue = ({ x, y, tilt = 0, encre }: { x: number; y: number; tilt?: number; encre: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d="M-27 0 H27 L29 74 Q14 68 0 75 Q-14 81 -28 73 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="2" strokeLinejoin="round" />
    <path d="M-28 73 Q-14 81 0 75 Q14 68 29 74 L28 62 Q12 58 0 63 Q-14 69 -28 62 Z" fill="#cfe6ee" opacity="0.8" />
    <path d={encre} stroke="#4a5a86" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="11 5 7 5 15 6" />
    <path d="M12 34 q3 8 0 14" stroke="#4a5a86" strokeWidth="2" opacity="0.4" fill="none" strokeLinecap="round" />
    {[-19, 19].map((at) => (
      <path key={at} d={`M${at - 3.5} -11 h7 v20 h-7 z`} fill="#e2674a" stroke="#b1452c" strokeWidth="1.2" />
    ))}
  </g>
)

/** Il ne lit pas. Il attend. */
export const Sechoir = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#c4e6f5" />
    <circle cx="352" cy="40" r="26" fill="#ffe08a" />
    <circle cx="352" cy="40" r="40" fill="#fff3c4" opacity="0.5" />
    <Cloud x={120} y={36} s={0.5} />
    <path d="M0 196 Q90 168 180 188 Q290 166 400 190 V300 H0 Z" fill="#e2b878" />
    <path d="M0 226 Q200 208 400 226 V300 H0 Z" fill="#ecd09a" />
    <Palm x={26} y={262} s={1.5} />
    <Palm x={384} y={258} s={1.42} />
    <path d="M30 78 Q200 112 380 74" stroke="#8a6a3a" strokeWidth="3.6" fill="none" />
    <g transform="translate(76 86) rotate(8)">
      <path d="M-4 -8 h7 v18 h-7 z" fill="#0ea5a4" stroke="#0b7a79" strokeWidth="1.2" />
      <path d="M0 8 Q-22 12 -20 28 M0 8 Q22 12 20 28" stroke="#46556e" strokeWidth="2.6" fill="none" />
      <circle cx="-13" cy="38" r="11" fill="#e8f6fb" stroke="#46556e" strokeWidth="3" />
      <circle cx="13" cy="38" r="11" fill="#e8f6fb" stroke="#46556e" strokeWidth="3" />
    </g>
    <PagePendue x={138} y={96} tilt={2} encre="M20 14 H-19 M20 26 H-12 M20 38 H-20 M20 50 H-4" />
    <PagePendue x={204} y={98} encre="M20 14 H-14 M20 26 H-20 M20 38 H-8 M20 50 H-18" />
    <PagePendue x={270} y={96} tilt={-3} encre="M20 14 H-20 M20 26 H-16 M20 38 H-20" />
    <path d="M142 188 q4 7 0 10 q-4 -3 0 -10 Z M212 196 q4 7 0 10 q-4 -3 0 -10 Z M198 212 q4 7 0 10 q-4 -3 0 -10 Z M264 198 q4 7 0 10 q-4 -3 0 -10 Z" fill="#5fa8c9" />
    <Pose x={374} y={290} s={1.86}>
      <IMAGES_04.ane />
    </Pose>
    <g transform="translate(74 282)">
      <ellipse cx="0" cy="2" rx="32" ry="5" fill="#000" opacity="0.13" />
      <path d="M-22 -34 Q0 -66 22 -34" stroke="#7b8493" strokeWidth="3" fill="none" />
      <path d="M-11 -40 a8 8 0 1 1 8 4 h6 a8 8 0 1 1 8 -4 Q14 -30 0 -30 Q-14 -30 -11 -40 Z" fill="#6cbb5c" />
      <circle cx="-8" cy="-43" r="4" fill="#fff" />
      <circle cx="8" cy="-43" r="4" fill="#fff" />
      <circle cx="-7" cy="-43" r="2" fill={ENCRE} />
      <circle cx="9" cy="-43" r="2" fill={ENCRE} />
      <path d="M-26 -34 H26 L20 2 H-20 Z" fill="#c97a3d" />
      <path d="M-25 -28 H25 M-22 -8 H22" stroke="#8a4b22" strokeWidth="4" />
    </g>
  </>
)
