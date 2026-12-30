/**
 * Les grands dessins de la porte 7 : ce que rappellent ش, ف et le lâm qui se tait, les six dessins de la journée de Yûsuf, le septième, la couverture.
 * Laylâ dessine sur son carnet à carreaux. Depuis le petit déjeuner, Yûsuf porte une moustache de lait : elle est dans tous les dessins, sauf le premier.
 */
import type { ReactNode } from 'react'
import { FIGURES, Personnage } from '../livre/personnages'
import { Chambre, Eclat, ENCRE, Trait } from './pieces'
import { AneCrayon, Crayon, Crayons, Echo, PAPIER, Sol, TONS } from './tableaux-04'

const MAUVE = '#a8527a'

/* ---------- La lettre et ce qu'elle rappelle (320 × 240) : le vrai tracé, posé sur le dessin ---------- */

/** Un chapeau melon, posé sur (0, 0). */
const Melon = ({ x, y, ruban, tilt = 0 }: { x: number; y: number; ruban: string; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d="M-14 -2 Q-16 -25 0 -25 Q16 -25 14 -2 Z" fill={ENCRE} />
    <path d="M-14.4 -9 H14.4 L14 -2 H-14 Z" fill={ruban} />
    <path d="M-22 -4 Q0 6 22 -4 Q22 5 0 5 Q-22 5 -22 -4 Z" fill={ENCRE} />
    <path d="M-7 -20 Q-9 -16 -9 -12" stroke="#8a7a6a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
  </g>
)

/** Le serpent de la porte 3, et ses trois points. */
const Chapeaux = () => (
  <>
    <ellipse cx="156" cy="224" rx="112" ry="9" fill="#e8cb94" />
    <g transform="translate(16 46) scale(0.88)">
      <clipPath id="porte-serpent-7">
        <text x="152" y="146" textAnchor="middle" fontSize="230" fontFamily="Amiri">
          س
        </text>
      </clipPath>
      <Trait x={152} y={146} size={230} fill="#2f8f4e">
        س
      </Trait>
      <g clipPath="url(#porte-serpent-7)" stroke="#9bd88f" strokeWidth="7">
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M${20 + i * 22} 40 l-34 170`} />
        ))}
      </g>
      <path d="M234 98 Q228 44 252 40 Q282 34 288 50 Q288 64 270 68 Q257 71 252 86 Q249 102 240 110 Z" fill="#2f8f4e" />
      <circle cx="262" cy="49" r="6.4" fill="#fff" />
      <circle cx="264" cy="49" r="3.2" fill={ENCRE} />
      <path d="M285 54 q10 4 16 -1 M301 53 l8 -5 M301 53 l8 5" stroke="#e11d74" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M272 61 q6 2 11 -2" stroke={ENCRE} strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
    <Melon x={161} y={88} ruban="#e2453a" tilt={-6} />
    <Melon x={207} y={82} ruban="#17a3a0" tilt={5} />
    <Melon x={183} y={49} ruban="#fbbf24" />
    <Echo
      text="ch"
      places={[
        [258, 60, 34],
        [283, 37, 25],
        [299, 20, 17],
      ]}
    />
  </>
)

/** Le corps couché de la lettre est celui du phoque ; son point est un ballon. */
const Phoque = () => (
  <>
    <ellipse cx="160" cy="222" rx="124" ry="9" fill="#bfe0ee" />
    <path d="M84 126 Q58 104 44 110 Q50 122 60 128 Q42 132 40 144 Q58 150 78 140 Z" fill="#7f9db6" />
    <path d="M70 120 Q62 208 150 214 Q226 216 262 170 Q282 138 266 92 Q252 58 220 70 Q196 82 200 116 Q204 140 176 144 Q104 154 92 118 Q82 104 70 120 Z" fill="#a9c4d8" />
    <path d="M78 150 Q86 206 150 210 Q220 212 256 172 Q220 192 156 190 Q100 188 78 150 Z" fill="#e6f0f6" />
    <path d="M206 186 Q196 214 222 220 Q240 216 232 188 Z" fill="#7f9db6" />
    <path d="M206 84 Q190 74 196 62 Q208 54 222 66 Z" fill="#a9c4d8" />
    <ellipse cx="197" cy="62" rx="7" ry="5.4" fill={ENCRE} transform="rotate(-30 197 62)" />
    <path d="M202 82 L178 90 M204 88 L184 102" stroke="#5f7d96" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="195" cy="33" r="25" fill="#fff" />
    <path d="M195 33 L195 8 A25 25 0 0 1 216.6 20.5 Z M195 33 L216.6 45.5 A25 25 0 0 1 195 58 Z M195 33 L173.4 45.5 A25 25 0 0 1 173.4 20.5 Z" fill="#e2453a" />
    <circle cx="195" cy="33" r="25" fill="none" stroke="#b9322a" strokeWidth="2.4" />
    <Trait x={160} y={190} size={230}>
      ف
    </Trait>
    <circle cx="226" cy="104" r="5.4" fill="#fff" />
    <circle cx="224.6" cy="103" r="2.8" fill={ENCRE} />
    <Echo
      text="f"
      places={[
        [134, 92, 46],
        [108, 66, 35],
        [86, 44, 26],
      ]}
    />
  </>
)

/** Le jour, il se cache et se tait ; la nuit, il sort et on l'entend. */
const Parasol = () => (
  <>
    <path data-plein d="M-200 0 H160 V240 H-200 Z" fill="#c4e8f8" />
    <path data-plein d="M160 0 H520 V240 H160 Z" fill="#22335f" />
    <path d="M-200 196 Q0 186 160 198 V240 H-200 Z" fill="#f0d59a" />
    <path d="M160 198 Q340 188 520 198 V240 H160 Z" fill="#16244a" />
    <circle cx="26" cy="30" r="23" fill="#ffd166" />
    <path d={Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; return `M${(26 + Math.cos(a) * 30).toFixed(1)} ${(30 + Math.sin(a) * 30).toFixed(1)} L${(26 + Math.cos(a) * 41).toFixed(1)} ${(30 + Math.sin(a) * 41).toFixed(1)}` }).join(' ')} stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="82" cy="216" rx="66" ry="9" fill="#c9a25e" opacity="0.6" />
    <Trait x={108} y={194} size={108} fill="#8f8a86">
      ل
    </Trait>
    <path d="M46 214 L88 66" stroke="#8a5a33" strokeWidth="7" strokeLinecap="round" />
    <path d="M12 104 Q20 40 96 42 Q152 48 154 88 Q140 78 126 90 Q110 80 96 94 Q80 84 66 98 Q50 90 38 102 Q24 94 12 104 Z" fill="#fff" />
    <path d="M12 104 Q20 40 96 42 Q50 56 38 102 Q24 94 12 104 Z M66 98 Q70 58 96 42 Q100 64 96 94 Q80 84 66 98 Z M126 90 Q120 58 96 42 Q152 48 154 88 Q140 78 126 90 Z" fill="#e2453a" />
    <circle cx="96" cy="39" r="6" fill="#fbbf24" />
    <circle cx="262" cy="38" r="25" fill="#ffe7a3" />
    <circle cx="272" cy="32" r="21" fill="#22335f" />
    <Eclat x={186} y={30} r={7} />
    <Eclat x={204} y={70} r={5} />
    <Eclat x={304} y={30} r={6} />
    <Trait x={218} y={186} size={140} fill="#fff3cf">
      ل
    </Trait>
    <Echo
      text="l"
      places={[
        [270, 140, 44],
        [288, 112, 33],
        [303, 88, 24],
      ]}
    />
  </>
)

export const MEMOS_07 = { chapeaux: Chapeaux, phoque: Phoque, parasol: Parasol } satisfies Record<string, () => ReactNode>

/* ---------- Les six dessins de la journée (400 × 300), sur le carnet de Laylâ ---------- */

/** Une page du carnet, et sa signature. */
export const Carnet = ({ signe: [x, y], children }: { signe: [x: number, y: number]; children: ReactNode }) => (
  <>
    <Crayons />
    <pattern id="carnet-layla" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M0 0 H20 M0 0 V20" stroke="#c4d9ea" strokeWidth="1.8" fill="none" />
    </pattern>
    <path d="M0 0 H400 V300 H0 Z" fill={PAPIER} />
    <path d="M0 0 H400 V300 H0 Z" fill="url(#carnet-layla)" />
    {children}
    <Trait x={x} y={y} size={27} fill={MAUVE}>
      لَيْلَى
    </Trait>
  </>
)

/** Du lait, en blanc, avec un bord gris pour qu'on le voie. */
const Lait = ({ d, w = 2 }: { d: string; w?: number }) => <path d={d} fill="#fff" stroke={TONS.gris} strokeWidth={w} strokeLinejoin="round" />

const RIRE = 'M-8 11 Q0 23 8 11 Z'
/** Sa tête, autour de (0, 0), de rayon 18. */
const Tete = ({ lait = true, dort = false, bouche = 'M-6 13 Q0 18 6 13' }: { lait?: boolean; dort?: boolean; bouche?: string }) => (
  <>
    <Crayon d="M0 -18 a18 18 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />
    <Crayon d="M-18.6 0 Q-24 -17 -12 -18 L-14.5 -24 L-6.4 -20 L-1.7 -25.5 L1.7 -20 L9.3 -24.5 L8.7 -18.6 Q24 -17 18.6 0 Q15 -10 6.4 -11 L1.7 -6.5 L-3 -11 L-8 -6.5 L-11.6 -10.4 Q-16 -8 -18.6 0 Z" ton="brun" w={2.6} plein />
    {dort ? (
      <path d="M-11 0 q4 4 8 0 M3 0 q4 4 8 0" stroke={TONS.noir} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    ) : (
      <>
        <circle cx="-7" cy="-1.6" r="2.6" fill={TONS.noir} />
        <circle cx="7" cy="-1.6" r="2.6" fill={TONS.noir} />
      </>
    )}
    <Crayon d={bouche} ton={bouche.endsWith('Z') ? 'rouge' : 'noir'} w={2.4} plein={bouche.endsWith('Z') ? true : undefined} />
    {lait && <Lait d="M0 5 Q-5 0.6 -11 4 Q-14 6 -17 3 Q-16 11.6 -9 11.6 Q-3 11.4 0 8.4 Q3 11.4 9 11.6 Q16 11.6 17 3 Q14 6 11 4 Q5 0.6 0 5 Z" w={1.3} />}
  </>
)

/** Yûsuf en entier, les pieds sur (0, 0), haut de 108 ; `bras` : une main de chaque côté. */
const YusufCrayon = ({ x, y, s = 1, bras = 'M-13 -58 L-30 -40 M13 -58 L30 -40', bouche, assis = false }: { x: number; y: number; s?: number; bras?: string; bouche?: string; assis?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {!assis && <Crayon d="M-8 -28 L-9 -3 h-7 M8 -28 L9 -3 h7" w={7} />}
    <Crayon d="M-13 -64 H13 L19 -27 H-19 Z" ton="bleu" w={3.4} plein />
    <g transform="translate(0 -83)">
      <Tete bouche={bouche} />
    </g>
    <Crayon d={bras} ton="peau" w={6} />
  </g>
)

/** Le premier dessin, le seul où l'on voit le soleil, et le seul sans moustache. */
const SoleilHaut = () => (
  <Carnet signe={[34, 112]}>
    <path d="M0 0 H400 V280 H0 Z" fill="url(#crayon-bleu)" opacity="0.32" />
    <Crayon d={Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; const far = i % 2 ? 58 : 66; return `M${(292 + Math.cos(a) * 46).toFixed(1)} ${(74 + Math.sin(a) * 46).toFixed(1)} L${(292 + Math.cos(a) * far).toFixed(1)} ${(74 + Math.sin(a) * far).toFixed(1)}` }).join(' ')} ton="orange" w={5} />
    <Crayon d="M292 38 a36 36 0 1 1 -0.1 0 Z" ton="jaune" w={4.4} plein />
    <circle cx="281" cy="70" r="3.4" fill={TONS.noir} />
    <circle cx="303" cy="70" r="3.4" fill={TONS.noir} />
    <Crayon d="M279 82 Q292 95 305 82" w={3} />
    <g transform="translate(38 -4) scale(0.72)">
      <Crayon d="M40 58 q-15 -2 -13 -14 q2 -11 15 -8 q6 -13 20 -7 q13 -4 17 7 q15 -2 14 11 q-2 11 -16 11 Z" ton="bleu" w={4.6} vide />
    </g>
    <Sol y={276} />
    {/* Sa maison, ouverte comme une maison de poupée. */}
    <Crayon d="M26 278 V150 H240 V278 Z" ton="orange" w={4.4} plein="beige" />
    <Crayon d="M8 152 L133 82 L258 152 Z" ton="rouge" w={4.4} plein />
    <path d="M46 166 H220 V264 H46 Z" fill="#fff8e2" stroke={TONS.brun} strokeWidth="5" strokeLinejoin="round" />
    <Crayon d="M190 178 a14 14 0 1 1 -0.1 0 Z" ton="gris" w={2.6} vide />
    <path d="M190 192 V183 M190 192 L183 188" stroke={TONS.noir} strokeWidth="2.6" strokeLinecap="round" />
    <Crayon d="M58 262 V206 M212 262 V232" ton="brun" w={7} />
    <Crayon d="M64 244 Q60 222 76 218 H108 Q120 220 116 246 Z" ton="gris" w={2.8} vide />
    <g transform="translate(92 222) rotate(-12) scale(1.12)">
      <Tete lait={false} dort bouche="M-3 10 q3 3 6 0" />
    </g>
    <Crayon d="M62 262 Q60 246 84 243 Q112 240 128 230 Q160 216 206 234 Q214 244 212 262 Z" ton="turquoise" w={3.6} plein />
    <Crayon d="M106 252 h0.1 M134 242 h0.1 M160 250 h0.1 M182 238 h0.1 M190 254 h0.1" ton="jaune" w={8} />
    <path d="M118 206 h13 l-13 14 h13 M138 188 h10 l-10 11 h10 M154 174 h7 l-7 8 h7" stroke={TONS.bleu} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {/* Le coq a tout essayé. */}
    <g transform="translate(133 84)">
      <Crayon d="M-14 -4 Q-34 -14 -30 -36 Q-20 -30 -14 -20 Q-4 -14 4 -24 L6 -38 Q14 -46 20 -36 L18 -14 Q12 0 -2 0 Z" ton="orange" w={2.8} plein />
      <Crayon d="M6 -40 q0 -8 5 -5 q3 -7 6 0 q6 -2 4 5" ton="rouge" w={4} />
      <Crayon d="M21 -34 l10 -5 l-9 -2 M21 -31 l9 3" ton="jaune" w={3} />
      <circle cx="14" cy="-35" r="1.9" fill={TONS.noir} />
      <path d="M38 -44 l9 -7 M40 -34 h11 M37 -25 l9 6" stroke={TONS.rouge} strokeWidth="3" strokeLinecap="round" />
    </g>
    <g transform="translate(330 278)">
      <Crayon d="M-7 0 L-5 -46 H5 L8 0 Z" ton="brun" w={3.4} plein />
      <Crayon d="M0 -38 Q-34 -34 -36 -62 Q-38 -84 -16 -86 Q-4 -106 16 -92 Q40 -92 38 -66 Q38 -38 0 -38 Z" ton="vert" w={4} plein />
    </g>
  </Carnet>
)

/** Un peu de lait est resté au fond ; le reste est ailleurs. */
const GrandVerre = () => (
  <Carnet signe={[368, 40]}>
    <YusufCrayon x={172} y={282} s={1.86} bouche={RIRE} bras="M-13 -58 L-31 -40 M13 -58 L41 -76" />
    <g transform="translate(262 122) rotate(38)">
      <path d="M-27 -42 H27 L20 40 H-20 Z" fill="#fffef8" opacity="0.9" />
      <Lait d="M-24 -10 Q-12 -4 -2 -12 Q12 -18 23 -6 L20 40 H-20 Z" w={1.6} />
      <path d="M-21 24 Q0 18 21 24 L20 40 H-20 Z" fill="#fff" />
      <Crayon d="M-27 -42 H27 L20 40 H-20 Z" ton="turquoise" w={4.4} />
    </g>
    <Crayon d="M296 60 l12 -10 M306 80 l15 -4 M282 46 l5 -14" ton="orange" w={4} />
    <circle cx="249" cy="152" r="9.5" fill={PAPIER} />
    <Crayon d="M249 142 a10 10 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />
    <Crayon d="M-6 214 H406 V240 H-6 Z" ton="brun" w={4.4} plein />
    <Crayon d="M28 242 V306 M372 242 V306" ton="brun" w={13} />
    {/* La cruche dit ce qu'il y avait dedans. */}
    <g transform="translate(330 214)">
      <Crayon d="M34 -66 Q62 -64 56 -40 Q52 -24 36 -22" ton="orange" w={6} />
      <Crayon d="M-30 0 Q-46 -40 -24 -62 Q-18 -68 -20 -82 H20 Q18 -68 24 -62 Q46 -40 30 0 Z" ton="orange" w={4.4} plein />
      <path d="M-28 -54 H28 V-12 H-28 Z" fill={PAPIER} stroke={TONS.brun} strokeWidth="3" strokeLinejoin="round" />
      <Trait x={0} y={-22} size={26} fill={TONS.noir}>
        لَبَنٌ
      </Trait>
      <Lait d="M-21 -82 Q0 -92 21 -82 L18 -74 q-4 10 -8 0 q-8 6 -16 0 q-6 4 -14 0 Z" w={1.8} />
    </g>
    <g transform="translate(72 214)">
      <Crayon d="M-44 0 H44" ton="gris" w={6} />
      <Crayon d="M-32 -4 L22 -42 L34 -4 Z" ton="orange" w={3.6} plein="jaune" />
      <Crayon d="M2 -14 h0.1 M18 -24 h0.1 M-12 -9 h0.1 M22 -10 h0.1" ton="orange" w={8} />
    </g>
    <path d="M128 210 h0.1 M140 207 h0.1 M150 211 h0.1 M214 210 h0.1 M224 207 h0.1" stroke={TONS.brun} strokeWidth="5" strokeLinecap="round" />
  </Carnet>
)

/** L'éléphant de bois, tourné vers la gauche ; (0, 0) est le milieu de son ventre. */
const ElephantCrayon = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d="M58 -8 Q76 0 70 24" ton="gris" w={4} />
    <Crayon d="M71 21 q-6 8 -1 13 q6 -4 5 -12 Z" w={2.4} plein />
    <Crayon d="M-16 24 V56 H4 V24 Z M36 18 V56 H56 V8 Z" ton="gris" w={3} plein />
    <Crayon d="M-52 8 Q-54 -38 0 -40 Q58 -40 60 -4 Q60 26 42 32 H-34 Q-50 28 -52 8 Z" ton="gris" w={3.6} plein />
    <Crayon d="M-42 20 V60 H-20 V22 Z M14 22 V60 H36 V22 Z" ton="gris" w={3} plein />
    <Crayon d="M-100 -20 Q-116 12 -132 -2 Q-142 -16 -136 -46 L-120 -44 Q-126 -22 -120 -16 Q-114 -14 -104 -40 Z" ton="gris" w={3.2} plein />
    <Crayon d="M-78 -54 a31 31 0 1 1 -0.1 0 Z" ton="gris" w={3.6} plein />
    <Crayon d="M-62 -56 Q-28 -68 -26 -26 Q-30 8 -54 4 Q-68 -20 -62 -56 Z" ton="gris" w={3.6} plein />
    <path d="M-56 -48 Q-36 -52 -34 -26 Q-38 -4 -52 -4 Q-60 -22 -56 -48 Z" fill={TONS.rose} opacity="0.7" />
    <circle cx="-88" cy="-30" r="3.8" fill={TONS.noir} />
    <Crayon d="M-96 -6 Q-86 2 -76 -4" w={2.8} />
    <Crayon d="M-39 57 h3 M-31 57 h3 M17 57 h3 M26 57 h3" ton="beige" w={5} />
  </g>
)

const Barre = ({ x, y1, y2 }: { x: number; y1: number; y2: number }) => (
  <>
    <path d={`M${x} ${y1} V${y2}`} stroke={TONS.jaune} strokeWidth="9" />
    <path d={`M${x} ${y1} V${y2}`} stroke={TONS.orange} strokeWidth="9" strokeDasharray="4 9" opacity="0.8" />
  </>
)

const Manege = () => (
  <Carnet signe={[374, 46]}>
    <g transform="translate(0 11)">
    <Barre x={328} y1={70} y2={262} />
    <Barre x={192} y1={70} y2={262} />
    <AneCrayon x={330} y={248} s={0.98} />
    <ElephantCrayon x={186} y={190} s={0.98} />
    <YusufCrayon x={192} y={178} s={0.86} assis bouche={RIRE} bras="M-13 -58 L-38 -74 M13 -58 L38 -74" />
    <Crayon d="M158 150 H224 V188 H158 Z" ton="rouge" w={3.6} plein />
    <Crayon d="M160 190 v6 M170 190 v6 M180 190 v6 M190 190 v6 M200 190 v6 M210 190 v6 M221 190 v6" ton="jaune" w={4.4} />
    <Crayon d="M182 152 L176 190 h-13" w={8} />
    {/* Le toit, ses festons, et la piste. */}
    <Crayon d="M36 66 Q200 -44 364 66 Z" ton="rouge" w={4.4} plein="jaune" />
    <Crayon d="M36 66 Q90 28 146 14 L118 66 Z M200 11 L172 66 H228 Z M364 66 Q310 28 254 14 L282 66 Z" ton="rouge" w={2.6} plein />
    <Crayon d="M34 66 H366 V74 q-15 15 -30 0 q-15 15 -30 0 q-15 15 -30 0 q-15 15 -30 0 q-15 15 -30 0 q-15 15 -30 0 q-15 15 -30 0 q-15 15 -30 0 q-15 15 -30 0 q-15 15 -30 0 q-16 15 -32 0 Z" ton="turquoise" w={3.4} plein />
    <Crayon d="M200 11 V-4 M201 -4 l20 7 l-20 6" ton="turquoise" w={3.4} />
    <Crayon d="M24 256 H376 L364 280 H36 Z" ton="orange" w={4.4} plein />
    <Crayon d="M56 268 h0.1 M96 268 h0.1 M136 268 h0.1 M176 268 h0.1 M216 268 h0.1 M256 268 h0.1 M296 268 h0.1 M336 268 h0.1" ton="jaune" w={10} />
    </g>
  </Carnet>
)

/** Une fleur du pré. */
const Fleur = ({ x, y, ton }: { x: number; y: number; ton: 'rouge' | 'rose' | 'orange' }) => (
  <g transform={`translate(${x} ${y})`}>
    <Crayon d="M0 0 Q4 -20 0 -40 M1 -14 q14 -4 16 -16 q-14 0 -16 16" ton="vert" w={3.6} />
    <Crayon d="M0 -56 a8 8 0 1 1 -0.1 0 Z M-13 -47 a8 8 0 1 1 -0.1 0 Z M13 -47 a8 8 0 1 1 -0.1 0 Z M-8 -34 a8 8 0 1 1 -0.1 0 Z M8 -34 a8 8 0 1 1 -0.1 0 Z" ton={ton} w={2.4} plein />
    <Crayon d="M0 -46 a6 6 0 1 1 -0.1 0 Z" ton="jaune" w={2.4} plein />
  </g>
)

/** De profil, le papillon au bout du nez : sa trompe goûte la moustache. */
const Papillonnez = () => (
  <Carnet signe={[362, 36]}>
    <Sol y={262} />
    <Crayon d="M196 306 Q196 236 246 216 H292 Q342 232 350 306 Z" ton="bleu" w={4} plein />
    <Crayon d="M246 196 H288 V222 Q266 234 246 222 Z" ton="peau" w={3.4} plein />
    <Crayon d="M208 128 Q180 136 178 150 Q182 164 210 164 Z" ton="peau" w={3.6} plein />
    <Crayon d="M264 72 a66 66 0 1 1 -0.1 0 Z" ton="peau" w={4} plein />
    <path d="M203 130 Q198 146 206 162" stroke="#e2c4a4" strokeWidth="7" fill="none" strokeLinecap="round" />
    <Crayon d="M206 112 Q194 78 222 70 L212 48 L242 60 L256 36 L272 58 L300 40 L300 66 Q348 82 336 152 Q328 186 306 198 Q316 158 300 136 L284 118 L266 126 L252 104 L234 114 L224 98 Q212 100 206 112 Z" ton="brun" w={4} plein />
    <Crayon d="M284 138 a12 14 0 1 1 -0.1 0 Z" ton="peau" w={3.4} plein />
    <circle cx="224" cy="134" r="11" fill={PAPIER} stroke={TONS.noir} strokeWidth="2.6" />
    <circle cx="217.6" cy="138" r="5.4" fill={TONS.noir} />
    <Crayon d="M212 112 q12 -9 25 -1" ton="brun" w={4} />
    <circle cx="244" cy="172" r="11" fill={TONS.rose} opacity="0.55" />
    <Crayon d="M214 190 Q226 202 242 190" w={3.4} />
    <Lait d="M214 166 Q196 160 184 172 Q174 182 160 176 Q166 194 188 192 Q212 190 226 176 Z" w={2.4} />
    <path d="M184 184 Q198 184 210 176" stroke={TONS.gris} strokeWidth="1.8" fill="none" opacity="0.7" />
    {/* Le papillon. */}
    <Crayon d="M138 126 Q128 70 158 34 Q186 60 170 104 Q162 122 150 132 Z" ton="rose" w={3.4} plein />
    <Crayon d="M130 124 Q74 104 62 50 Q104 40 132 84 Q142 104 142 128 Z" ton="orange" w={3.6} plein />
    <Crayon d="M124 122 Q82 118 70 148 Q96 166 128 136 Z" ton="jaune" w={3.4} plein />
    <Crayon d="M92 74 a8 8 0 1 1 -0.1 0 Z M96 136 a5 5 0 1 1 -0.1 0 Z" ton="rouge" w={2.4} plein />
    <Crayon d="M106 106 L152 142" w={8} />
    <circle cx="157" cy="145" r="8" fill={TONS.noir} />
    <circle cx="159" cy="143" r="2" fill="#fff" />
    <path d="M158 138 Q160 120 174 116 M162 140 Q170 128 184 130 M150 146 L178 146 M142 138 L176 142" stroke={TONS.noir} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M158 152 Q146 166 158 178 Q166 184 172 178" stroke={TONS.rouge} strokeWidth="3" fill="none" strokeLinecap="round" />
    <Fleur x={38} y={284} ton="rouge" />
    <Fleur x={92} y={292} ton="rose" />
    <Fleur x={150} y={286} ton="orange" />
  </Carnet>
)

/** Le portrait, avec son cadre. */
const Portrait = () => (
  <Carnet signe={[366, 282]}>
    <Crayon d="M66 8 H334 V256 H66 Z" ton="orange" w={4.4} plein />
    <Crayon d="M86 28 H314 V236 H86 Z" ton="orange" w={4.4} plein="turquoise" />
    <Crayon d="M76 18 h0.1 M324 18 h0.1 M76 246 h0.1 M324 246 h0.1 M200 18 h0.1 M76 132 h0.1 M324 132 h0.1" ton="jaune" w={12} />
    <Crayon d="M108 236 Q114 204 168 196 H232 Q286 204 292 236 Z" ton="bleu" w={4} plein />
    <g transform="translate(0 40)">
      <Crayon d="M134 86 a9 12 0 1 0 6 20 M266 86 a9 12 0 1 1 -6 20" ton="peau" w={4} plein />
      <Crayon d="M200 22 a62 62 0 1 1 -0.1 0 Z" ton="peau" w={4} plein />
      <Crayon d="M136 84 Q118 26 158 22 L150 2 L178 14 L194 -4 L206 14 L232 0 L230 20 Q282 26 264 84 Q252 48 222 46 L206 62 L190 46 L172 62 L160 48 Q144 56 136 84 Z" ton="brun" w={4} plein />
    </g>
    <circle cx="176" cy="114" r="5.8" fill={TONS.noir} />
    <circle cx="224" cy="114" r="5.8" fill={TONS.noir} />
    <Crayon d="M160 102 q14 -9 28 -3 M212 99 q14 -6 28 3" ton="brun" w={4} />
    <circle cx="154" cy="136" r="10" fill={TONS.rose} opacity="0.5" />
    <circle cx="246" cy="136" r="10" fill={TONS.rose} opacity="0.5" />
    <Crayon d="M196 118 Q184 136 200 138 Q206 138 208 134" ton="brun" w={3.4} />
    <Crayon d="M186 166 Q200 178 214 166" ton="rouge" w={4} />
    <Lait d="M200 148 Q184 132 162 143 Q148 151 134 134 Q128 164 156 167 Q184 169 200 156 Q216 169 244 167 Q272 164 266 134 Q252 151 238 143 Q216 132 200 148 Z" w={3} />
    <path d="M154 157 Q174 160 190 150 M246 157 Q226 160 210 150 M164 151 Q174 151 184 146 M236 151 Q226 151 216 146" stroke={TONS.gris} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
    <Crayon d="M200 214 L172 200 V228 Z M200 214 L228 200 V228 Z" ton="rouge" w={4} plein />
    <Crayon d="M200 214 h0.1" ton="rouge" w={13} />
    <Eclat x={118} y={64} r={13} />
    <Eclat x={286} y={76} r={10} />
    <Eclat x={112} y={150} r={8} />
    <Eclat x={292} y={164} r={12} />
    <path d="M138 262 H262 V294 H138 Z" fill={PAPIER} stroke={TONS.orange} strokeWidth="4.4" strokeLinejoin="round" />
    <Trait x={200} y={287} size={22} fill={TONS.noir}>
      يُوسُفُ
    </Trait>
  </Carnet>
)

const BoiteAuxLettres = () => (
  <Carnet signe={[34, 120]}>
    <Sol y={268} ton="gris" />
    <Crayon d="M288 270 V292 H312 V270 Z" ton="noir" w={4} plein />
    <Crayon d="M246 270 V112 Q246 84 274 84 H326 Q354 84 354 112 V270 Z" ton="orange" w={4.4} plein="jaune" />
    <path d="M264 122 H336 V136 H264 Z" fill={TONS.noir} />
    <Crayon d="M258 114 H342" ton="orange" w={5} />
    <Crayon d="M276 184 H324 V218 H276 Z M276 184 L300 204 L324 184" ton="bleu" w={3.4} vide />
    <path d="M276 184 L300 204 L324 184" stroke={TONS.bleu} strokeWidth="3.4" fill="none" strokeLinejoin="round" />
    {/* La route de l'enveloppe. */}
    <path d="M300 80 Q286 52 314 47 Q336 46 329 62 Q317 70 315 54 Q317 32 346 31" stroke={TONS.gris} strokeWidth="3.4" strokeDasharray="1 9" fill="none" strokeLinecap="round" />
    <Crayon d="M350 30 L380 20 Q390 18 388 24 L362 42 Z M367 26 L354 12 L362 10 L378 21 M369 36 L371 50 L377 46 L379 30" ton="turquoise" w={2.8} plein />
    <YusufCrayon x={122} y={280} s={1.66} bouche={RIRE} bras="M-13 -58 L-30 -36 M13 -58 L38 -66" />
    <g transform="translate(222 152) rotate(-9)">
      <path d="M-57 -31 H50 V31 H-57 Z" fill={PAPIER} stroke={TONS.brun} strokeWidth="3.6" strokeLinejoin="round" />
      <path d="M33 -26 h12 v14 h-12 z" fill={TONS.vert} />
      <Trait x={-3} y={13} size={27} fill={TONS.noir}>
        إِلَى كَرِيمٍ
      </Trait>
    </g>
    <Crayon d="M171 164 h0.1" ton="peau" w={14} />
    {/* Ce qu'il lui dit. */}
    <Crayon d="M170 62 Q168 34 200 32 Q234 32 234 58 Q234 82 200 84 Q188 84 182 80 L160 92 L172 72 Q170 68 170 62 Z" ton="gris" w={3} vide />
    <Crayon d="M201 72 Q180 56 190 46 Q198 42 201 51 Q205 42 213 46 Q222 56 201 72 Z" ton="rouge" w={3} plein />
  </Carnet>
)

export const PHOTOS_07 = { soleilhaut: SoleilHaut, grandverre: GrandVerre, manege: Manege, papillonnez: Papillonnez, portrait: Portrait, boiteauxlettres: BoiteAuxLettres } satisfies Record<string, () => ReactNode>

/* ---------- Le septième dessin (400 × 300) et la couverture (800 × 450) ---------- */

/** Laylâ par Yûsuf, qui dessine moins bien, mais qui n'oublie rien. */
export const Septieme = () => (
  <>
    <Crayons />
    <path d="M0 0 H400 V300 H0 Z" fill="#fffef9" />
    <path d="M0 38 H400 M0 76 H400 M0 114 H400 M0 152 H400 M0 190 H400 M0 228 H400 M0 266 H400" stroke="#d5e4f0" strokeWidth="2" />
    <Crayon d="M176 262 L170 290 h-17 M216 262 L224 290 h17" w={7} />
    <Crayon d="M172 166 Q198 156 226 168 L262 264 Q198 280 134 262 Z" ton="rose" w={5} plein />
    <Crayon d="M170 184 L112 206 M112 206 l-15 -5 M112 206 l-14 7 M112 206 l-4 14" ton="peau" w={6} />
    <Crayon d="M228 184 L290 158 M290 158 l6 -15" ton="peau" w={6} />
    <Crayon d="M194 20 Q268 14 276 92 Q280 162 236 178 Q198 190 160 176 Q118 158 124 88 Q132 26 194 20 Z" ton="orange" w={5} plein="beige" />
    <Crayon d="M200 46 Q250 48 250 100 Q246 154 198 154 Q150 152 150 98 Q154 48 200 46 Z" ton="peau" w={4.4} plein />
    <circle cx="178" cy="86" r="9" fill={PAPIER} stroke={TONS.noir} strokeWidth="3" />
    <circle cx="223" cy="83" r="11" fill={PAPIER} stroke={TONS.noir} strokeWidth="3" />
    <circle cx="180" cy="88" r="4.6" fill={TONS.noir} />
    <circle cx="221" cy="85" r="4.6" fill={TONS.noir} />
    <Crayon d="M166 70 l22 -4 M212 62 l24 5" w={4} />
    <Crayon d="M199 94 l-6 12 h10" ton="brun" w={3.6} />
    <Lait d="M199 118 Q178 98 152 114 Q134 124 116 104 Q110 144 148 146 Q182 148 200 130 Q222 148 254 144 Q288 138 282 100 Q268 122 250 112 Q222 98 199 118 Z" w={4} />
    <Crayon d="M184 144 Q200 154 216 143" ton="rouge" w={4} />
    <g transform="translate(306 104) rotate(9)">
      <Lait d="M-25 -20 Q0 -30 26 -20 L20 38 H-19 Z" w={2.4} />
      <Crayon d="M-29 -44 L30 -42 L21 40 L-20 38 Z" ton="bleu" w={5} />
    </g>
    <Crayon d="M346 46 l14 -13 M352 66 l19 -4 M330 34 l5 -18" ton="orange" w={5} />
    <g transform="rotate(-6 66 280)">
      <Trait x={66} y={284} size={43} fill={TONS.bleu}>
        يُوسُفُ
      </Trait>
    </g>
  </>
)

/** Un dessin pendu à la ficelle ; (x, y) est sa pince. */
const Pendu = ({ x, y, tilt, children }: { x: number; y: number; tilt: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d="M-58 4 H58 V92 H-58 Z" fill="#000" opacity="0.16" transform="translate(4 5)" />
    <path d="M-58 4 H58 V92 H-58 Z" fill="#fffdf8" />
    <svg x="-54" y="8" width="108" height="80" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
    <path d="M-4 -9 H4 V16 H-4 Z" fill="#d9a35c" stroke="#a8763a" strokeWidth="1.6" strokeLinejoin="round" />
  </g>
)

/** Une bande de papier, avec sa phrase. */
const Bande = ({ x, y, tilt, w = 150, children }: { x: number; y: number; tilt: number; w?: number; children: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d={`M${-w / 2} -15 H${w / 2} V15 H${-w / 2} Z`} fill="#000" opacity="0.14" transform="translate(3 4)" />
    <path d={`M${-w / 2} -15 H${w / 2} V15 H${-w / 2} Z`} fill="#fffdf4" stroke="#e3cfa6" strokeWidth="1.6" />
    <Trait x={0} y={8} size={22}>
      {children}
    </Trait>
  </g>
)

/** Le soir : six dessins à la ficelle, six bandes sur la table. Yûsuf lit la sienne d'un peu trop près pour qu'on voie sa bouche. */
export const Journee = () => (
  <>
    <Chambre />
    {/* La ficelle a pris la place de l'étagère. */}
    <path d="M580 40 H790 V124 H580 Z" fill="#f3e6cf" />
    <path d="M628 40 V124 M704 40 V124 M780 40 V124" stroke="#ead7b6" strokeWidth="12" />
    <path d="M0 0 H800 V450 H0 Z" fill="#f59e42" opacity="0.1" />
    <path d="M-10 26 Q400 66 810 26" stroke="#8a6a4a" strokeWidth="3" fill="none" />
    <Pendu x={76} y={34} tilt={-3}>
      <SoleilHaut />
    </Pendu>
    <Pendu x={206} y={41} tilt={2}>
      <GrandVerre />
    </Pendu>
    <Pendu x={336} y={45} tilt={-2}>
      <Manege />
    </Pendu>
    <Pendu x={466} y={45} tilt={3}>
      <Papillonnez />
    </Pendu>
    <Pendu x={596} y={41} tilt={-2}>
      <Portrait />
    </Pendu>
    <Pendu x={726} y={34} tilt={3}>
      <BoiteAuxLettres />
    </Pendu>
    <Personnage look={FIGURES.yusuf} x={270} y={456} s={1.6} left="leve" right="leve" still />
    <g transform="translate(270 456) scale(1.6)">
      <path d="M-46 -146 Q0 -117 46 -146 V-121 Q0 -92 -46 -121 Z" fill="#fffdf4" stroke="#e3cfa6" strokeWidth="1.2" />
      <g transform="translate(25 -119) rotate(-17)">
        <Trait x={0} y={0} size={16}>
          شُكْرًا
        </Trait>
      </g>
      <Trait x={1} y={-113} size={16}>
        يَا
      </Trait>
      <g transform="translate(-23 -119) rotate(17)">
        <Trait x={0} y={0} size={16}>
          كَرِيمُ
        </Trait>
      </g>
      <circle cx="-43" cy="-141" r="4" fill={FIGURES.yusuf.skin} />
      <circle cx="43" cy="-141" r="4" fill={FIGURES.yusuf.skin} />
    </g>
    <Personnage look={FIGURES.layla} x={560} y={452} s={1.54} left="tendu" face="rire" />
    <path d="M0 344 H800 V462 H0 Z" fill="#c98d52" />
    <path d="M0 344 H800 V356 H0 Z" fill="#dda66c" />
    <path d="M0 408 H800" stroke="#b0733b" strokeWidth="4" />
    {/* Le grand verre du matin, devenu pot à crayons. */}
    <g transform="translate(94 382)">
      <path d="M-20 -58 L-30 -116 L-20 -120 L-8 -60 Z" fill="#d63f33" />
      <path d="M-8 -58 L-10 -126 L1 -127 L4 -58 Z" fill="#2f86bd" />
      <path d="M6 -58 L18 -120 L28 -116 L18 -56 Z" fill="#3f9a4d" />
      <path d="M-30 -116 L-29 -130 L-20 -120 Z M-10 -126 L-5 -140 L1 -127 Z M18 -120 L27 -131 L28 -116 Z" fill="#f2d7a8" />
      <ellipse cx="0" cy="4" rx="40" ry="6" fill="#000" opacity="0.15" />
      <path d="M-34 -72 H34 L26 4 H-26 Z" fill="#e4f3fa" opacity="0.82" />
      <path d="M-34 -72 H34 L26 4 H-26 Z" fill="none" stroke="#9cc3d8" strokeWidth="4" strokeLinejoin="round" />
      <path d="M-24 -60 L-19 -8" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </g>
    {/* L'enveloppe, et le mot que Laylâ y glisse. */}
    <g transform="translate(690 392) rotate(4)">
      <path d="M-76 -46 H76 V46 H-76 Z" fill="#000" opacity="0.14" transform="translate(4 5)" />
      <path d="M-54 -78 H46 V0 H-54 Z" fill="#fffdf4" stroke="#e3cfa6" strokeWidth="1.6" transform="rotate(-7)" />
      <path d="M-42 -62 H30 M-42 -50 H22" stroke={MAUVE} strokeWidth="3" strokeLinecap="round" opacity="0.7" transform="rotate(-7)" />
      <path d="M-76 -46 L0 12 L76 -46 V46 H-76 Z" fill="#fbf1dc" stroke="#e3cfa6" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M-76 46 L-12 0 M76 46 L12 0" stroke="#e3cfa6" strokeWidth="2.4" />
    </g>
    <Bande x={222} y={378} tilt={-3} w={176}>
      شَرِبَ يُوسُفُ لَبَنًا
    </Bande>
    <Bande x={424} y={384} tilt={4} w={182}>
      رَأَى يُوسُفُ فَرَاشَةً
    </Bande>
    <Bande x={262} y={428} tilt={2} w={182}>
      رَكِبَ يُوسُفُ فِيلًا
    </Bande>
    <Bande x={476} y={428} tilt={-3} w={200}>
      الشَّمْسُ فِي السَّمَاءِ
    </Bande>
  </>
)
