/** Les grands dessins de la porte 4 : ce que rappellent م, la shadda, ح, خ et ة, les six dessins de Karîm, l'enveloppe mordue. */
import type { ReactNode } from 'react'
import { FIGURES, Personnage } from '../livre/personnages'
import { Chambre, CorpsDeJarre, Olive, Timbre, Trait } from './pieces'

/* ---------- La lettre et ce qu'elle rappelle (320 × 240) : le vrai tracé, posé sur le dessin ---------- */

/** Un son qui s'éloigne : la même lettre latine, de plus en plus petite. */
export const Echo = ({ text, places }: { text: string; places: [x: number, y: number, size: number][] }) =>
  places.map(([x, y, size], i) => (
    <text key={i} x={x} y={y} textAnchor="middle" fontSize={size} fontFamily="var(--font-display)" fontWeight="600" fill="#f97316" opacity={1 - i * 0.22}>
      {text}
    </text>
  ))

const Micro = () => (
  <>
    <ellipse cx="150" cy="232" rx="58" ry="6" fill="#000" opacity="0.13" />
    <path d="M120 124 H172 L160 224 q-1 8 -9 8 H143 q-8 0 -9 -8 Z" fill="#17a3a0" />
    <path d="M160 126 H172 L160 224 q-1 8 -8 8 Z" fill="#0b7a79" />
    <rect x="150" y="150" width="11" height="20" rx="5.5" fill="#ffd166" />
    <circle cx="154" cy="78" r="56" fill="#c3ced8" />
    <clipPath id="porte-micro">
      <circle cx="154" cy="78" r="56" />
    </clipPath>
    <path d={Array.from({ length: 12 }, (_, i) => `M${60 + i * 18} 0 L${20 + i * 18} 150 M${20 + i * 18} 0 L${60 + i * 18} 150`).join(' ')} clipPath="url(#porte-micro)" stroke="#a9b7c3" strokeWidth="3" />
    <path d="M112 52 Q124 30 148 28" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M100 96 Q154 136 208 96 L204 118 Q154 146 104 118 Z" fill="#ffd166" />
    <Trait x={160} y={120} size={200}>
      م
    </Trait>
    <Echo
      text="m"
      places={[
        [238, 92, 44],
        [270, 70, 34],
        [294, 50, 25],
      ]}
    />
  </>
)

/** Yûsuf rebondit deux fois, et son trajet dessine la shadda. */
const Trampoline = () => (
  <>
    <ellipse cx="160" cy="234" rx="126" ry="5" fill="#000" opacity="0.13" />
    <path d="M42 196 L32 234 M278 196 L288 234 M78 200 L74 232 M242 198 L246 232" stroke="#3d4b54" strokeWidth="7" strokeLinecap="round" />
    <path d="M36 194 Q80 194 100 208 Q114 217 128 208 Q142 200 152 200 Q162 201 170 206 Q182 212 194 205 Q214 195 284 194" stroke="#2b4a7a" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M24 194 H52 M268 194 H296" stroke="#e2674a" strokeWidth="13" strokeLinecap="round" />
    <Trait x={160} y={734} size={640}>
      ـّ
    </Trait>
    <Personnage look={FIGURES.yusuf} x={98} y={102} s={0.52} left="leve" right="leve" face="rire" still />
    {[
      [181, 136, '1'],
      [117, 146, '2'],
    ].map(([x, y, n]) => (
      <g key={n}>
        <circle cx={x} cy={y} r="11.5" fill="#ffd166" stroke="#fff" strokeWidth="2" />
        <text x={x} y={Number(y) + 6} textAnchor="middle" fontSize="17" fontFamily="var(--font-display)" fontWeight="600" fill="#3a2b1d">
          {n}
        </text>
      </g>
    ))}
  </>
)

/** Un peu plus petite que celle du jîm : il se passe quelque chose au-dessus. */
const AuFond = ({ children }: { children: ReactNode }) => <g transform="translate(16 27) scale(0.9)">{children}</g>

const JarreVide = () => (
  <>
    <AuFond>
      <CorpsDeJarre />
      <Trait x={160} y={105} size={230}>
        ح
      </Trait>
    </AuFond>
    <path d="M140 50 q-10 -12 0 -23 q10 -11 0 -23 M172 50 q-10 -12 0 -23 q10 -11 0 -23 M204 50 q-10 -12 0 -23 q10 -11 0 -23" stroke="#8cc3e8" strokeWidth="6" fill="none" strokeLinecap="round" />
    <Echo
      text="ḥ"
      places={[
        [250, 50, 38],
        [276, 30, 29],
        [297, 16, 21],
      ]}
    />
  </>
)

const JarreOlive = () => (
  <>
    <AuFond>
      <CorpsDeJarre />
      <g transform="translate(161 6) rotate(14) scale(0.86)">
        <Olive />
      </g>
      <Trait x={160} y={105} size={230}>
        خ
      </Trait>
    </AuFond>
    <path d="M126 46 l-12 -13 M134 30 l-13 -7 M196 46 l12 -13" stroke="#f97316" strokeWidth="4.6" strokeLinecap="round" />
    <Echo
      text="kh"
      places={[
        [252, 48, 34],
        [284, 28, 25],
        [304, 14, 18],
      ]}
    />
  </>
)

/** Une corde : son bord sombre, sa couleur, puis sa torsade. */
const Corde = ({ d, w }: { d: string; w: number }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke="#a8763a" strokeWidth={w} />
    <path d={d} stroke="#e3ba7c" strokeWidth={w - 4} />
    <path d={d} stroke="#c4935a" strokeWidth={w - 5} strokeLinecap="butt" strokeDasharray="3 8" />
  </g>
)
const Perle = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#17a3a0" />
    <circle cx={x - r * 0.35} cy={y - r * 0.4} r={r * 0.26} fill="#a5e6e2" />
  </>
)

const Noeud = () => (
  <>
    <g opacity="0.92">
      <Corde d="M26 112 Q14 150 54 158 Q98 160 104 136 Q108 118 100 104" w={18} />
      <Perle x={55} y={111} r={11} />
      <Perle x={72} y={105} r={11} />
      <Trait x={63} y={156} size={112}>
        ت
      </Trait>
    </g>
    <path d="M124 134 H152 M142 122 L155 134 L142 146" stroke="#f97316" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Corde d="M228 116 Q196 132 195 164 Q196 192 228 193 Q262 192 262 160 Q260 132 230 116" w={38} />
    <Corde d="M224 112 Q200 112 184 92 M232 112 Q256 110 272 94" w={19} />
    <Corde d="M217 112 Q228 103 241 112" w={23} />
    <Perle x={212} y={56} r={21} />
    <Perle x={242} y={47} r={21} />
    <Trait x={228} y={196} size={264}>
      ة
    </Trait>
  </>
)

export const MEMOS_04 = { micro: Micro, trampoline: Trampoline, jarrevide: JarreVide, jarreolive: JarreOlive, noeud: Noeud } satisfies Record<string, () => ReactNode>

/* ---------- Les six dessins de Karîm (400 × 300), au crayon de couleur ---------- */

export const TONS = { noir: '#43434d', gris: '#84848f', brun: '#8a4b22', beige: '#c9a468', jaune: '#eeb01f', orange: '#ea7a26', rouge: '#d63f33', rose: '#e58a97', peau: '#a9693f', vert: '#3f9a4d', bleu: '#2f86bd', turquoise: '#149a97' }
export type Ton = keyof typeof TONS

/** Les hachures de chaque crayon. Les six dessins les définissent à l'identique : peu importe lequel sert aux autres. */
export const Crayons = () => (
  <defs>
    {Object.entries(TONS).map(([ton, stroke]) => (
      <pattern key={ton} id={`crayon-${ton}`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)">
        <rect width="9" height="9" fill={stroke} opacity="0.42" />
        <path d="M0 2 H9 M0 6.6 H9" stroke={stroke} strokeWidth="3" opacity="0.62" />
      </pattern>
    ))}
  </defs>
)

/** Un trait de crayon, repassé une deuxième fois à côté ; `plein` : la surface est coloriée. */
export const Crayon = ({ d, ton = 'noir', w = 5, plein, vide = false }: { d: string; ton?: Ton; w?: number; plein?: Ton | true; /** Papier laissé blanc. */ vide?: boolean }) => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none" stroke={TONS[ton]}>
    {vide && <path d={d} fill={PAPIER} stroke="none" />}
    {plein && <path d={d} fill={PAPIER} stroke="none" />}
    {plein && <path d={d} fill={`url(#crayon-${plein === true ? ton : plein})`} stroke="none" />}
    <path d={d} strokeWidth={w} />
    <path d={d} strokeWidth={w * 0.45} opacity="0.55" transform={`translate(${w * 0.42} ${-w * 0.4})`} />
  </g>
)

export const PAPIER = '#fffdf4'

/** Une feuille de Karîm : le papier, le sol, le dessin, et sa signature. */
export const Feuille = ({ signe = 48, children }: { /** Où il a signé. */ signe?: number; children: ReactNode }) => (
  <>
    <Crayons />
    <path d="M0 0 H400 V300 H0 Z" fill={PAPIER} />
    {children}
    <Trait x={signe} y={285} size={23} fill={TONS.noir}>
      كَرِيمٌ
    </Trait>
  </>
)

export const Soleil = ({ x = 400, y = 0 }: { x?: number; y?: number }) => (
  <>
    <Crayon d={`M${x - 62} ${y} A62 62 0 0 0 ${x} ${y + 62} V${y} Z`} ton="jaune" plein />
    <Crayon d={`M${x - 80} ${y + 8} l-22 2 M${x - 74} ${y + 36} l-20 9 M${x - 54} ${y + 58} l-15 16 M${x - 26} ${y + 74} l-7 21`} ton="orange" />
  </>
)

export const Sol = ({ y = 262, ton = 'vert' }: { y?: number; ton?: Ton }) => <Crayon d={`M-6 ${y} Q100 ${y - 7} 200 ${y + 1} T406 ${y - 3} V306 H-6 Z`} ton={ton} plein />

/** L'âne, tourné vers la gauche, posé sur (0, 0) ; `dos` passe derrière lui, `flanc` devant. */
export const AneCrayon = ({ x, y, s = 2, flip = false, dos, flanc, bouche, galop = false }: { x: number; y: number; s?: number; flip?: boolean; dos?: ReactNode; flanc?: ReactNode; bouche?: ReactNode; /** Les quatre pattes en l'air. */ galop?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(-54 -96)`}>
    {dos}
    <Crayon d="M88 56 Q98 64 92 77" ton="gris" w={3} />
    <Crayon d="M91 75 q-5 9 0 13 q6 -4 2 -13 Z" w={2} plein />
    <Crayon d={galop ? 'M44 66 L18 82 L22 87 L50 74 Z M74 68 L102 80 L99 86 L70 74 Z' : 'M46 70 L45 94 H51 L53 70 Z M72 70 L73 94 H79 L80 68 Z'} ton="gris" w={2.4} plein />
    <Crayon d="M30 60 Q29 46 43 46 H78 Q90 48 88 61 Q86 76 72 74 H46 Q33 75 30 60 Z" ton="gris" w={2.4} plein />
    <Crayon d={galop ? 'M36 64 L8 72 L10 78 L42 74 Z M76 64 L108 68 L107 75 L72 73 Z' : 'M36 68 L35 95 H42 L44 70 Z M64 70 L65 95 H71 L73 70 Z'} ton="gris" w={2.4} plein />
    <Crayon d={galop ? 'M7 71 L9 79 M108 67 L107 76 M17 81 L21 88 M103 79 L99 87' : 'M35 96 H42 M65 96 H71 M46 95 H51 M73 95 H79'} w={4} />
    <Crayon d="M35 25 Q35 2 46 1 Q51 14 41 29 Z" ton="gris" w={2.4} plein />
    <Crayon d="M33 66 Q23 50 26 32 L42 29 Q45 42 56 48 L50 66 Z" ton="gris" w={2.4} plein />
    <Crayon d="M42 24 l4 3 l-1 4 l5 3 l-1 5 l6 2 l0 5" w={3} />
    <Crayon d="M27 26 Q13 8 22 -2 Q33 4 35 24 Z" ton="gris" w={2.4} plein />
    <path d="M28 19 Q21 9 24 4 Q30 10 31 20 Z M39 20 Q39 9 44 7 Q45 14 41 22 Z" fill={TONS.rose} opacity="0.85" />
    <Crayon d="M24 23 Q38 17 42 28 Q41 38 28 41 L16 49 Q6 51 5 42 Q7 35 15 32 Z" ton="gris" w={2.4} plein />
    <path d="M5 42 Q6 51 16 49 L22 45 Q20 35 11 35 Q6 37 5 42 Z" fill={PAPIER} opacity="0.75" />
    <circle cx="28" cy="29" r="4.6" fill={PAPIER} stroke={TONS.noir} strokeWidth="1.5" />
    <circle cx="26.6" cy="29.6" r="2.1" fill={TONS.noir} />
    <circle cx="10" cy="40.5" r="1.3" fill={TONS.noir} />
    {bouche ?? <Crayon d="M10 46.5 Q15 48.5 20 44" w={1.8} />}
    {flanc}
  </g>
)

/** Karîm par lui-même, les pieds sur (0, 0), haut de 112 ; `bras` : une main de chaque côté. */
export const KarimCrayon = ({ x, y, s = 1, flip = false, bras = 'M-13 -58 L-30 -40 M13 -58 L30 -40', bouche = 'M-7 -76 Q0 -68 8 -77', assis = false }: { x: number; y: number; s?: number; flip?: boolean; bras?: string; bouche?: string; assis?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {!assis && <Crayon d="M-8 -28 L-9 -3 h-7 M8 -28 L9 -3 h7" ton="bleu" w={7} />}
    <Crayon d={bras} ton="peau" w={6} />
    <Crayon d="M-13 -64 H13 L20 -27 H-20 Z" ton="rouge" w={3.4} plein />
    <Crayon d="M0 -101 a18 18 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />
    <Crayon d="M-19 -86 q-7 -6 0 -11 q-3 -9 7 -10 q3 -9 12 -5 q9 -5 13 4 q9 1 6 10 q6 6 0 12 q-3 -8 -9 -7 q-4 -5 -10 -2 q-7 -4 -11 2 q-6 0 -8 7 Z" w={3} plein />
    <circle cx="-7" cy="-85" r="2.6" fill={TONS.noir} />
    <circle cx="7" cy="-85" r="2.6" fill={TONS.noir} />
    <Crayon d={bouche} ton={bouche.endsWith('Z') ? 'rouge' : 'noir'} w={2.6} plein={bouche.endsWith('Z') ? true : undefined} />
  </g>
)
const CRI = 'M0 -80 a5 6 0 1 1 -0.1 0 Z'

/** Bilâl vu de dos, comme toujours : une robe, une calotte, le bord de sa barbe blanche. */
export const BilalCrayon = ({ x, y, s = 1, sourit = false, bras }: { x: number; y: number; s?: number; sourit?: boolean; bras?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {bras && <Crayon d={bras} ton="beige" w={13} />}
    <Crayon d="M-17 -72 Q0 -80 17 -72 Q27 -60 30 -4 H-30 Q-27 -60 -17 -72 Z" ton="beige" w={3} plein />
    <Crayon d="M0 -66 V-10" ton="beige" w={2.2} />
    <Crayon d="M-20 -92 Q-22 -70 0 -69 Q22 -70 20 -92 Z" ton="gris" w={2.4} vide />
    <Crayon d="M0 -114 a19 19 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />
    <Crayon d="M-19 -91 Q-16 -76 0 -75 Q16 -76 19 -91 Q0 -84 -19 -91 Z" ton="gris" w={2.2} vide />
    <Crayon d="M-21 -96 Q-22 -119 0 -119 Q22 -119 21 -96 Q0 -88 -21 -96 Z" ton="gris" w={2.8} vide />
    <path d="M-19 -100 Q0 -93 19 -100" stroke={TONS.gris} strokeWidth="1.8" strokeDasharray="3 3" fill="none" />
    {sourit && <Crayon d="M-27 -92 Q-33 -84 -26 -78 M27 -92 Q33 -84 26 -78 M-34 -96 Q-43 -84 -33 -74 M34 -96 Q43 -84 33 -74" ton="orange" w={3} />}
  </g>
)

export const Palmier = ({ x, y, s = 1, dattes = false }: { x: number; y: number; s?: number; dattes?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d="M-7 0 Q-3 -60 4 -112 L15 -110 Q11 -60 11 0 Z" ton="brun" w={3.4} plein />
    <Crayon d="M9 -112 Q-26 -140 -54 -104 Q-24 -114 9 -112 Z M9 -112 Q44 -142 74 -106 Q42 -116 9 -112 Z M9 -112 Q-14 -154 -46 -146 Q-12 -138 9 -112 Z M9 -112 Q30 -156 62 -148 Q28 -138 9 -112 Z" ton="vert" w={3.4} plein />
    {dattes && <Crayon d="M-6 -104 v8 m0 6 v1 M2 -100 v8 M-12 -92 v2 M20 -104 v8 M28 -98 v6 M22 -88 v2" ton="brun" w={8} />}
  </g>
)

const Panier = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d="M-13 -2 h2 M-7 -6 h2 M-1 -3 h2 M5 -7 h2 M11 -3 h2 M-10 1 h2 M-3 2 h2 M4 1 h2" ton="brun" w={5.6} />
    <Crayon d="M-17 3 H17 L13 25 H-13 Z" ton="orange" w={2.2} plein="beige" />
    <Crayon d="M-15 10 H15 M-14 17 H14 M-6 4 V24 M5 4 V24" ton="orange" w={1.5} />
  </g>
)

/** L'école, son enseigne et sa porte ouverte, large de 260 autour de x = 0. */
const EcoleCrayon = ({ porte }: { porte?: ReactNode }) => (
  <>
    <Crayon d="M-130 -148 H130 V0 H-130 Z" ton="orange" w={5} plein="jaune" />
    <Crayon d="M-144 -146 L0 -226 L144 -146 Z" ton="rouge" plein />
    <path d="M-62 -199 H62 V-150 H-62 Z" fill={PAPIER} stroke={TONS.brun} strokeWidth="4" strokeLinejoin="round" />
    <Trait x={0} y={-160} size={30} fill={TONS.noir}>
      مَدْرَسَةٌ
    </Trait>
    <Crayon d="M-48 0 V-126 H48 V0 Z" ton="brun" w={6} plein="bleu" />
    {porte}
  </>
)

const Monte = () => (
  <Feuille signe={352}>
    <Soleil />
    <Crayon d="M46 74 q-16 -2 -14 -15 q2 -12 16 -9 q6 -14 22 -8 q14 -4 18 8 q16 -2 15 12 q-2 12 -17 12 Z" ton="bleu" w={4} />
    <Palmier x={350} y={262} s={0.9} />
    <Sol />
    <AneCrayon x={218} y={264} s={1.95} dos={<KarimCrayon x={63} y={65} s={0.6} assis bras="M-13 -58 L-40 -74 M13 -58 L26 -40" bouche="M-8 -78 Q0 -66 9 -78 Z" />} flanc={<Crayon d="M61 48 L57 66 h-6" ton="bleu" w={4.6} />} />
    {/* Un escargot, qui les double. */}
    <path d="M34 252 L30 238 M41 251 L44 237" stroke={TONS.brun} strokeWidth="3" strokeLinecap="round" />
    <Crayon d="M28 264 Q26 248 38 248 Q46 249 48 259 H92 Q98 266 90 268 H34 Q28 268 28 264 Z" ton="brun" w={3.4} plein="rose" />
    <circle cx="36" cy="255" r="1.9" fill={TONS.noir} />
    <Crayon d="M68 224 a18 18 0 1 1 -0.1 0 Z" ton="brun" w={3.6} plein="orange" />
    <Crayon d="M68 251 a8.6 8.6 0 1 1 8 -9 q0 5 -5 5 q-4 -1 -3 -5" ton="brun" w={3} />
    <Crayon d="M108 254 h18 M112 243 h12" ton="gris" w={3.4} />
  </Feuille>
)

const Paniers = () => (
  <Feuille signe={352}>
    <Soleil />
    <Palmier x={336} y={262} s={1.24} dattes />
    <Sol />
    <AneCrayon
      x={206}
      y={264}
      s={1.72}
      dos={<Panier x={76} y={39} s={0.86} />}
      flanc={
        <>
          <Panier x={58} y={54} s={1.06} />
        </>
      }
    />
    <Crayon d="M92 206 Q108 222 136 190" ton="brun" w={3} />
    <KarimCrayon x={62} y={266} s={1.2} bras="M-13 -58 L-32 -76 M13 -58 L26 -50" bouche="M-8 -78 Q0 -66 9 -78 Z" />
  </Feuille>
)

const Fenetre = ({ x, y, children }: { x: number; y: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <Crayon d="M-23 -23 H23 V23 H-23 Z" ton="bleu" w={4} vide />
    {children ?? <Crayon d="M0 -23 V23 M-23 0 H23" ton="bleu" w={3} />}
  </g>
)
/** Un élève à sa fenêtre, bouche bée. */
const Curieux = ({ cheveux }: { cheveux: Ton }) => (
  <>
    <Crayon d="M0 -15 a14 14 0 1 1 -0.1 0 Z" ton="peau" w={2.6} plein />
    <Crayon d="M-14 -4 Q-14 -19 0 -19 Q14 -19 14 -4 Q0 -13 -14 -4 Z" ton={cheveux} w={2.6} plein />
    <circle cx="-5" cy="-1" r="2" fill={TONS.noir} />
    <circle cx="5" cy="-1" r="2" fill={TONS.noir} />
    <circle cy="7" r="3" fill={TONS.rouge} />
  </>
)

/** De l'âne, on ne voit plus que l'arrière. */
const Entre = () => (
  <Feuille signe={354}>
    <Soleil />
    <Sol />
    <g transform="translate(192 264)">
      <EcoleCrayon
        porte={
          <>
            <Crayon d="M-20 -92 Q-34 -124 -22 -134 Q-8 -124 -8 -96 Z M20 -92 Q34 -124 22 -134 Q8 -124 8 -96 Z" ton="gris" w={4} plein />
            <Crayon d="M-30 -36 L-29 6 H-12 L-11 -32 Z M30 -36 L29 6 H12 L11 -32 Z" ton="gris" w={4} plein />
            <Crayon d="M-29 8 H-12 M12 8 H29" w={6} />
            <Crayon d="M0 -98 Q38 -98 38 -58 Q38 -24 0 -24 Q-38 -24 -38 -58 Q-38 -98 0 -98 Z" ton="gris" w={5} plein />
            <Crayon d="M1 -88 Q14 -66 4 -42" w={5} />
            <Crayon d="M4 -46 q-13 14 -2 26 q14 -10 2 -26 Z" w={3} plein />
          </>
        }
      />
      <Fenetre x={-91} y={-84}>
        <Curieux cheveux="noir" />
      </Fenetre>
      <Fenetre x={91} y={-84}>
        <Curieux cheveux="brun" />
      </Fenetre>
      <Crayon d="M-66 -138 l-8 -9 M66 -138 l8 -9 M-54 -14 h-12 M54 -14 h12" ton="orange" w={4} />
    </g>
  </Feuille>
)

/** Un élève qui rit derrière sa table. */
const Rieur = ({ x, y, cheveux, habit }: { x: number; y: number; cheveux: Ton; habit: Ton }) => (
  <g transform={`translate(${x} ${y})`}>
    <Crayon d="M-14 -34 H14 L22 2 H-22 Z" ton={habit} w={3.4} plein />
    <Crayon d="M0 -76 a21 21 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />
    <Crayon d="M-22 -58 Q-23 -82 0 -82 Q23 -82 22 -58 Q12 -70 0 -69 Q-12 -70 -22 -58 Z" ton={cheveux} w={3} plein />
    <Crayon d="M-12 -57 q4 -5 8 0 M4 -57 q4 -5 8 0" w={2.6} />
    <Crayon d="M-10 -50 H10 Q8 -36 0 -36 Q-8 -36 -10 -50 Z" ton="rouge" w={2.6} plein />
  </g>
)

const Sourit = () => (
  <Feuille signe={352}>
    <Crayon d="M-6 214 H406 V306 H-6 Z" ton="beige" w={3} plein />
    {/* L'âne passe la tête par la fenêtre. */}
    <Crayon d="M20 40 H116 V150 H20 Z" ton="turquoise" w={6} plein="bleu" />
    <g clipPath="url(#fenetre-ane)">
      <AneCrayon x={77} y={196} s={1.5} flip />
    </g>
    <clipPath id="fenetre-ane">
      <path d="M23 -10 H162 V147 H23 Z" />
    </clipPath>
    <Crayon d="M12 152 H124" ton="turquoise" w={8} />
    <Rieur x={184} y={158} cheveux="noir" habit="vert" />
    <Rieur x={352} y={158} cheveux="brun" habit="bleu" />
    <Crayon d="M142 160 H226 V174 H142 Z M310 160 H394 V174 H310 Z" ton="brun" w={3.6} plein />
    <Crayon d="M152 176 V214 M216 176 V214 M320 176 V214 M384 176 V214" ton="brun" w={6} />
    <Crayon d="M172 66 l-6 -12 M186 62 v-13 M200 66 l7 -12 M338 66 l-6 -12 M352 62 v-13 M366 66 l7 -12" ton="orange" w={4} />
    <BilalCrayon x={268} y={306} s={1.72} sourit />
  </Feuille>
)

/** Il tend des dattes ; l'âne louche vers la feuille. */
const Offre = () => (
  <Feuille signe={350}>
    <g transform="translate(86 306) scale(-3 3) translate(-54 -96)">
      <Crayon d="M33 70 Q23 50 26 32 L42 29 Q48 44 74 52 L80 80 H36 Z" ton="gris" w={1.6} plein />
      <Crayon d="M35 25 Q35 5 45 5 Q50 15 41 29 Z" ton="gris" w={1.6} plein />
      <Crayon d="M42 24 l4 3 l-1 4 l5 3 l-1 5 l6 2 l0 5 l7 1 l1 5" w={2} />
      <Crayon d="M27 26 Q16 14 23 4 Q33 9 35 24 Z" ton="gris" w={1.6} plein />
      <path d="M28.6 20 Q23 13 25 9 Q30 13 31 21 Z M39 20 Q39 12 43.4 10 Q44.6 15 41 22 Z" fill={TONS.rose} opacity="0.85" />
      <Crayon d="M24 23 Q38 17 42 28 Q41 38 28 41 L16 49 Q6 51 5 42 Q7 35 15 32 Z" ton="gris" w={1.6} plein />
      <path d="M5 42 Q6 51 16 49 L22 45 Q20 35 11 35 Q6 37 5 42 Z" fill={PAPIER} opacity="0.75" />
      <circle cx="28" cy="29" r="4.8" fill={PAPIER} stroke={TONS.noir} strokeWidth="1" />
      <circle cx="27.4" cy="31.8" r="2.1" fill={TONS.noir} />
      <circle cx="10" cy="40.5" r="1.1" fill={TONS.noir} />
      <Crayon d="M10 46.5 Q15 48.5 20 44" w={1.2} />
    </g>
    <g transform="translate(-4 40)">
      <Crayon d="M322 84 Q360 72 408 76 V146 Q360 146 326 134 Z" ton="beige" w={5} plein />
      <Crayon d="M326 94 Q296 98 266 104 Q252 110 262 120 Q296 138 328 128 Z" ton="peau" w={4.4} plein />
      <Crayon d="M312 98 Q300 82 288 88" ton="peau" w={10} />
      <Crayon d="M268 97 l5 -1 M284 93 l5 -1 M299 91 l5 0 M276 82 l5 -1 M291 79 l5 0" ton="brun" w={13} />
    </g>
    <Crayon d="M-6 246 H406 V306 H-6 Z" ton="brun" w={5} plein />
    <g transform="translate(178 242) rotate(-4)">
      <path d="M-74 -26 H74 L86 44 H-86 Z" fill={PAPIER} stroke={TONS.noir} strokeWidth="3.4" strokeLinejoin="round" />
      <Trait x={14} y={6} size={29} fill={TONS.bleu}>
        دَرْسُ كَرِيمٍ
      </Trait>
      <Crayon d="M-66 22 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 M-30 36 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0" ton="gris" w={2.4} />
    </g>
  </Feuille>
)

const Sort = () => (
  <Feuille signe={352}>
    <Soleil />
    <Sol />
    <g transform="translate(96 262) scale(0.82)">
      <EcoleCrayon />
      <Fenetre x={-90} y={-84}>
        <Crayon d="M-16 22 Q-14 4 0 4 Q14 4 16 22 Z" ton="beige" w={2.6} plein />
        <Crayon d="M0 -16 a11 11 0 1 1 -0.1 0 Z" ton="peau" w={2.4} plein />
        <Crayon d="M-12 -5 Q-12 -19 0 -19 Q12 -19 12 -5 Q0 0 -12 -5 Z" ton="gris" w={2.4} vide />
      </Fenetre>
    </g>
    <KarimCrayon x={160} y={268} s={0.98} bras="M-13 -58 L-30 -88 M13 -58 L32 -88" bouche={CRI} />
    <AneCrayon
      x={288}
      y={266}
      s={1.55}
      flip
      bouche={
        <>
          <g transform="translate(8 50) rotate(-10)">
            <path d="M-14 -3 H13 L15 24 H-12 Z" fill={PAPIER} stroke={TONS.noir} strokeWidth="1.6" strokeLinejoin="round" />
            <g transform="scale(-1 1)">
              <text x="-1" y="9" textAnchor="middle" fontSize="11" fontFamily="Amiri" fill={TONS.bleu}>
                دَرْسُ
              </text>
            </g>
            <path d="M-8 14 H10 M-8 19 H8" stroke={TONS.gris} strokeWidth="1.4" />
          </g>
          <Crayon d="M8 47 Q15 49.5 21 44" w={2} />
        </>
      }
    />
    <Crayon d="M222 176 h-16 M218 246 h-22 M212 258 h-14" ton="gris" w={4} />
  </Feuille>
)

export const PHOTOS_04 = { monte: Monte, paniers: Paniers, entre: Entre, sourit: Sourit, offre: Offre, sort: Sort } satisfies Record<string, () => ReactNode>

/* ---------- L'enveloppe (800 × 450), et ce qui reste au fond ---------- */

/** Une petite phrase décollée, sur sa bande de papier. */
const Bande = ({ x, y, tilt, w = 62, children }: { x: number; y: number; tilt: number; w?: number; children: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d={`M${-w} -17 H${w} V17 H${-w} Z`} fill="#000" opacity="0.14" transform="translate(3 4)" />
    <path d={`M${-w} -17 H${w} V17 H${-w} Z`} fill="#fffaf0" stroke="#e8d6b4" strokeWidth="2" />
    <Trait x={0} y={7} size={22}>
      {children}
    </Trait>
  </g>
)

/** Les six dessins, pliés en accordéon : un pli sur deux est dans l'ombre. */
const Accordeon = () =>
  [Monte, Paniers, Entre, Sourit, Offre, Sort].map((Dessin, i) => (
    <g key={i} transform={`matrix(0.235 ${i % 2 ? -0.034 : 0.034} 0 0.29 ${118 + i * 94} ${i % 2 ? 303.6 : 290})`}>
      <Dessin />
      <path d="M0 0 H400 V300 H0 Z" fill="#3a2b1d" opacity={i % 2 ? 0.14 : 0} />
      <path d="M0 0 H400 V300 H0 Z" fill="none" stroke="#d8c49c" strokeWidth="6" />
    </g>
  ))

/** Un autre matin : la bande de Karîm est dépliée sur la table. */
export const Enveloppe = () => (
  <>
    <Chambre />
    <Personnage look={FIGURES.yusuf} x={262} y={434} s={1.6} left="leve" face="rire" holdLeft={<Papier />} />
    <Personnage look={FIGURES.layla} x={540} y={434} s={1.52} right="leve" face="surpris" hold={<Trouvee />} />
    <path d="M0 338 H800 V462 H0 Z" fill="#c98d52" />
    <path d="M0 338 H800 V350 H0 Z" fill="#dda66c" />
    <path d="M0 402 H800" stroke="#b0733b" strokeWidth="4" />
    <path d="M118 384 L212 394 L306 384 L400 394 L494 384 L588 394 L682 384 L690 392 H126 Z" fill="#000" opacity="0.16" />
    <Accordeon />
    <g transform="translate(70 398) rotate(-9)">
      <path d="M-62 -36 H24 q-2 8 6 10 q0 9 9 9 q0 9 10 9 q2 7 13 6 V38 H-62 Z" fill="#000" opacity="0.15" transform="translate(4 5)" />
      <path d="M-62 -36 H24 q-2 8 6 10 q0 9 9 9 q0 9 10 9 q2 7 13 6 V38 H-62 Z" fill="#fffaf0" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M-62 38 L-6 -2 L62 38" fill="none" stroke="#e2d2b2" strokeWidth="2.4" />
      <g transform="translate(-40 -12) scale(0.56)">
        <Timbre />
      </g>
    </g>
    <Bande x={218} y={407} tilt={-5} w={56}>
      تَبَسَّمَ بِلَالٌ
    </Bande>
    <Bande x={428} y={405} tilt={2} w={68}>
      خَرَجَ حِمَارُ كَرِيمٍ
    </Bande>
    <Bande x={712} y={404} tilt={7} w={76}>
      دَخَلَ حِمَارٌ مَدْرَسَةً
    </Bande>
    <Bande x={316} y={434} tilt={3} w={76}>
      رَكِبَ كَرِيمٌ حِمَارًا
    </Bande>
    <Bande x={566} y={430} tilt={-4} w={92}>
      حَمَلَ حِمَارُ كَرِيمٍ تَمْرًا
    </Bande>
  </>
)

/** La phrase que Laylâ vient de ramasser. */
const Trouvee = () => (
  <g transform="rotate(-6)">
    <path d="M-30 -22 H30 V-2 H-30 Z" fill="#fffaf0" stroke="#e8d6b4" strokeWidth="1.6" />
    <Trait x={0} y={-7} size={14}>
      كُلْ تَمْرًا
    </Trait>
  </g>
)

/** La lettre de Bilâl, tenue en l'air. */
const Papier = () => (
  <g transform="rotate(7)">
    <path d="M-17 -34 H17 V4 H-17 Z" fill="#fffaf0" stroke="#e8d6b4" strokeWidth="1.6" />
    <path d="M-11 -26 H11 M-11 -19 H11 M-11 -12 H11 M-1 -5 H11" stroke="#b9a47e" strokeWidth="2" strokeLinecap="round" />
  </g>
)

/** Un coin de page, mâché : deux mots y sont encore. */
export const Coin = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#c98d52" />
    <path d="M0 52 H400 M0 128 H400 M0 206 H400 M0 276 H400" stroke="#b0733b" strokeWidth="4" />
    <path d="M40 92 h40 M20 244 h36 M300 246 h50" stroke="#b0733b" strokeWidth="3" strokeLinecap="round" />
    <g transform="rotate(-6 200 150)">
      <path d={MORSURE} fill="#7a4a22" opacity="0.4" transform="translate(7 8)" />
      <path d={MORSURE} fill="#fffdf6" stroke="#e2d2b2" strokeWidth="2" strokeLinejoin="round" />
      <path d="M322 44 V232" stroke="#f2a0a8" strokeWidth="2.4" />
      <Trait x={228} y={104} size={47} fill="#2f86bd">
        دَرْسُ كَرِيمٍ
      </Trait>
      <path d="M178 134 H308" stroke="#ffd166" strokeWidth="5" strokeLinecap="round" />
      <path d="M310 162 q-9 8 -17 1 q-8 9 -17 1 q-8 9 -17 2 q-8 8 -16 1 M310 194 q-8 7 -15 1 q-8 8 -15 1" stroke="#3a2b1d" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
    <path d="M84 214 l16 6 l-9 11 Z M132 252 l14 -4 l2 12 Z M56 176 l9 -7 l5 11 Z" fill="#fffdf6" stroke="#e2d2b2" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M178 254 q-6 11 2 14 q8 -3 -2 -14 Z M226 262 q-5 9 1 12 q7 -3 -1 -12 Z" fill="#bfe3f5" />
  </>
)
/** Deux bords droits, et la marque de six dents. */
const MORSURE = 'M62 40 H346 V252 q-17 5 -25 -9 q-19 5 -26 -11 q-20 4 -27 -13 q-20 3 -26 -14 q-21 2 -26 -15 q-21 1 -25 -17 q-21 -1 -23 -18 q-20 -2 -20 -20 q-18 -4 -17 -20 q-17 -6 -13 -21 q-14 -8 -6 -20 q-9 -9 -2 -22 Z'
