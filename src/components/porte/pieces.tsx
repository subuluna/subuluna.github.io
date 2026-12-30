/** Ce que les dessins des portes ont en commun : une ombre au sol, une étincelle, de l'arabe à la plume, une jarre, la chambre de Yûsuf et Laylâ. */
import { Bird, Cloud } from '../scenes/parts'

export const ENCRE = '#3a2b1d'

export const Ombre = ({ rx = 34, cx = 50 }: { rx?: number; cx?: number }) => <ellipse cx={cx} cy="96" rx={rx} ry="4" fill="#000" opacity="0.13" />

/** Étincelle à quatre branches. */
export const Eclat = ({ x, y, r = 7, fill = '#fbbf24' }: { x: number; y: number; r?: number; fill?: string }) => <path d={`M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28} Z`} fill={fill} />

export const Datte = ({ x, y, tilt = 0 }: { x: number; y: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <ellipse rx="10" ry="6" fill="#7a3f1a" />
    <path d="M-6 -2 Q0 -4.5 5 -2.5" stroke="#c4834a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </g>
)

/** De l'arabe dans un dessin, dans la police du site ; (x, y) est le milieu de sa ligne. */
export const Trait = ({ x, y, size, fill = ENCRE, children }: { x: number; y: number; size: number; fill?: string; children: string }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontFamily="Amiri" fill={fill}>
    {children}
  </text>
)

/** La jarre des trois lettres ج ح خ, sans rien dedans. */
export const CorpsDeJarre = () => (
  <>
    <ellipse cx="172" cy="230" rx="84" ry="7" fill="#000" opacity="0.13" />
    <path d="M118 62 Q62 62 82 124 M228 62 Q284 62 264 124" stroke="#b5622f" strokeWidth="13" fill="none" strokeLinecap="round" />
    <path d="M126 58 Q124 76 104 92 Q66 122 74 166 Q84 216 132 228 H214 Q262 216 272 166 Q280 122 242 92 Q222 76 220 58 Z" fill="#dd9159" />
    <path d="M126 58 Q124 76 104 92 Q66 122 74 166 Q84 216 132 228 H154 Q104 210 98 164 Q96 124 128 96 Q146 80 144 58 Z" fill="#eaae7c" />
    <path d="M124 74 H222" stroke="#b5622f" strokeWidth="5" />
    <rect x="106" y="34" width="134" height="26" rx="13" fill="#eaae7c" />
  </>
)

/** Une olive et sa feuille, autour de (0, 0). */
export const Olive = () => (
  <>
    <ellipse rx="30" ry="25" fill="#93ad3a" />
    <ellipse cx="-12" cy="-11" rx="8" ry="4.5" fill="#dbe8a4" transform="rotate(-28 -12 -11)" />
    <path d="M27 -10 q14 -16 30 -10 q-6 16 -30 10 z" fill="#5cab4f" />
  </>
)

/** Chez Yûsuf et Laylâ : la fenêtre et l'étagère. `ouverte` : les deux battants sont rabattus dans la chambre. */
export const Chambre = ({ ouverte = false }: { ouverte?: boolean }) => (
  <>
    <path d="M0 0 H800 V450 H0 Z" fill="#f3e6cf" />
    {Array.from({ length: 11 }, (_, i) => (
      <path key={i} d={`M${20 + i * 76} 0 V330`} stroke="#ead7b6" strokeWidth="12" />
    ))}
    <path d="M40 34 H236 V238 H40 Z" fill="#fff" />
    <path d="M52 46 H224 V226 H52 Z" fill="#c4e6f5" />
    <Cloud x={104} y={86} s={0.62} />
    <Bird x={184} y={78} s={0.7} />
    <path d="M52 176 L104 136 L150 172 V226 H52 Z" fill="#fdf6e8" />
    <path d="M44 184 L104 132 L160 178 L152 184 L104 146 L52 190 Z" fill="#c9573f" />
    <path d="M150 226 V196 Q186 168 224 192 V226 Z" fill="#6cbb5c" />
    <path d="M94 170 h20 v22 h-20 z" fill="#8cc3e8" />
    {ouverte ? (
      <>
        <path d="M52 46 L18 26 V246 L52 226 Z M224 46 L258 26 V246 L224 226 Z" fill="#d9eff8" stroke="#fff" strokeWidth="8" strokeLinejoin="round" />
        <path d="M18 136 L52 136 M224 136 L258 136" stroke="#fff" strokeWidth="6" />
      </>
    ) : (
      <path d="M138 46 V226 M52 136 H224" stroke="#fff" strokeWidth="8" />
    )}
    <path d="M28 236 H248 V250 H28 Z" fill="#d9b27c" />
    <path d="M592 108 H772 V120 H592 Z" fill="#a85a26" />
    {['#e2674a', '#0ea5a4', '#ffd166', '#7c5aa6', '#4caf72', '#e11d74'].map((fill, i) => (
      <path key={fill} d={`M${604 + i * 19} ${56 + ((i * 7) % 13)} h16 V108 h-16 z`} fill={fill} />
    ))}
    <path d="M734 108 v-22 q0 -4 -4 -4 h-8 M722 108 h28 l-4 -22 h-20 z" fill="#d9693f" />
    <path d="M736 88 q-14 -16 -10 -30 q10 6 11 20 q4 -20 14 -22 q2 16 -12 32 z" fill="#4fa85c" />
  </>
)

/** Un timbre de Médine, avec son dôme vert et son cachet, autour de (0, 0). */
export const Timbre = () => (
  <>
    <path d="M-26 -30 H26 V30 H-26 Z" fill="#fff" stroke="#e2d2b2" strokeWidth="2" strokeDasharray="4 3" />
    <path d="M-20 -24 H20 V24 H-20 Z" fill="#d5f0fa" />
    <path d="M-13 24 V4 a13 14 0 0 1 26 0 V24 Z" fill="#2f9a5b" />
    <path d="M0 -10 V-15" stroke="#2f9a5b" strokeWidth="2" />
    <path d="M-4.4 -21 a4.6 4.6 0 0 0 8.8 0 a5.6 4 0 0 1 -8.8 0 Z" fill="#2f9a5b" />
    <path d="M-20 24 V10 H-13 V24 Z M13 24 V10 H20 V24 Z" fill="#fdf6e8" />
    <path d="M-44 14 q14 -10 26 0 q12 10 26 0 M-46 24 q14 -10 26 0 q12 10 26 0" stroke="#46556e" strokeWidth="2.6" fill="none" opacity="0.65" />
  </>
)
