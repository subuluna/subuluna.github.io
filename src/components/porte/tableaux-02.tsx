/** Les dessins de la porte 2 : la cuisine, la maison en carton et ses meubles minuscules, la tasse, le dos rond et la rampe. */
import type { ReactNode } from 'react'
import { FIGURES, Personnage } from '../livre/personnages'
import { Ver } from './images-02'
import { ENCRE, Trait } from './pieces'
import { Etiquette, MaisonCarton } from './tableaux-01'

/* ---------- Les repères (320 × 240) ---------- */

/** Le vrai tracé du ت : la coque est une tasse, et ses points sont deux sucres. */
const Tasse = () => (
  <>
    <path data-plein="" d="M-400 -10 H720 V250 H-400 Z" fill="#fdeedd" />
    <path data-plein="" d="M-400 186 H720 V250 H-400 Z" fill="#e8c79a" />
    <ellipse cx="162" cy="190" rx="112" ry="12" fill="#c9dbe6" />
    <ellipse cx="162" cy="187" rx="112" ry="11" fill="#fff" />
    <path d="M236 118 q44 -4 40 26 q-4 26 -48 22" stroke="#4f9fd0" strokeWidth="12" fill="none" />
    <path d="M82 116 H236 V152 Q232 186 200 186 H140 Q86 184 82 116 Z" fill="#4f9fd0" />
    <path d="M82 116 Q160 146 236 116 Z" fill="#7a4a26" />
    <Trait x={160} y={170} size={210}>
      ت
    </Trait>
    <g fill="none" stroke="#c9b79a" strokeWidth="4" strokeLinecap="round">
      <path d="M110 74 q-7 -8 0 -16 q7 -8 0 -16 M214 74 q-7 -8 0 -16 q7 -8 0 -16" />
    </g>
  </>
)

/** Le vrai tracé du د : un dos courbé, une tête, des pieds, bien assis sur la ligne. */
const DosRond = () => (
  <>
    <path data-plein="" d="M-400 -10 H720 V250 H-400 Z" fill="#e6f2ea" />
    <path data-plein="" d="M-400 178 H720 V250 H-400 Z" fill="#bcd9c4" />
    <path data-plein="" d="M-400 178 H720" stroke="#0b7a79" strokeWidth="4" />
    <circle cx="140" cy="62" r="27" fill="#f2c29b" />
    <path d="M113 60 Q112 32 142 33 Q170 36 167 66 Q156 46 113 60 Z" fill="#4a2f1c" />
    <circle cx="128" cy="66" r="3" fill={ENCRE} />
    <path d="M124 77 q6 4 11 0" stroke={ENCRE} strokeWidth="3" fill="none" strokeLinecap="round" />
    <Trait x={160} y={178} size={300}>
      د
    </Trait>
  </>
)

/** Le vrai tracé du ر : la rampe commence sur la ligne et finit dessous. */
const Rampe = () => (
  <>
    <path data-plein="" d="M-400 -10 H720 V250 H-400 Z" fill="#fbf0dc" />
    <path data-plein="" d="M720 95 H192 V119 H168 V143 H144 V167 H120 V191 H96 V250 H720 Z" fill="#ecd3a6" />
    <path data-plein="" d="M-400 150 H720" stroke="#0b7a79" strokeWidth="4" strokeDasharray="12 9" />
    <Trait x={150} y={150} size={210}>
      ر
    </Trait>
    <Personnage look={FIGURES.yusuf} x={218} y={95} s={0.42} left="leve" right="leve" face="rire" still />
  </>
)

export const MEMOS_02 = { tasse: Tasse, dosrond: DosRond, rampe: Rampe }

/* ---------- Les pièces de la maison (400 × 300) ---------- */

/** Un coin de la maison en carton : deux murs, un sol. */
const Piece = ({ children, mur = '#dcb380', sol = '#c8935a' }: { children: ReactNode; mur?: string; sol?: string }) => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill={mur} />
    <path d="M0 0 L64 26 V196 L0 236 Z" fill="#c99e69" />
    <path d="M0 236 L64 196 H400 V300 H0 Z" fill={sol} />
    <path d="M64 26 V196 H400" stroke="#b98a58" strokeWidth="3" fill="none" />
    {children}
  </>
)
const Boule = ({ x, y, r = 21 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#6d2a5e" />
    <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.22} fill="#b26ba3" />
    <path d={`M${x - r * 0.5} ${y + r * 0.35} q${r * 0.5} ${r * 0.35} ${r} 0`} stroke="#4a1a40" strokeWidth="2.4" fill="none" />
  </g>
)

const Bouchon = () => (
  <Piece>
    <ellipse cx="206" cy="252" rx="106" ry="12" fill="#000" opacity="0.16" />
    <Boule x={152} y={146} />
    <Boule x={196} y={138} />
    <Boule x={242} y={145} />
    <Boule x={174} y={110} r={19} />
    <Boule x={219} y={106} r={19} />
    <path d="M116 158 H292 L278 248 H130 Z" fill="#e2674a" />
    <path d="M136 160 L144 246 M160 160 L164 246 M184 160 L186 246 M208 160 V246 M232 160 L230 246 M256 160 L251 246 M278 160 L269 246" stroke="#b34a32" strokeWidth="5" />
    <Etiquette x={204} y={208} tilt={-3}>
      تُوتٌ
    </Etiquette>
  </Piece>
)

const TroisVers = () => (
  <Piece>
    <path d="M-10 120 H70 L58 250 H-10 Z" fill="#e2674a" />
    <Boule x={20} y={106} />
    <Ver x={150} y={142} s={2} />
    <Ver x={282} y={128} s={1.9} tone="#f4a3a0" />
    <Ver x={214} y={74} s={1.7} tone="#ea8790" />
    <Etiquette x={216} y={226} tilt={2} s={1.25}>
      دُودٌ
    </Etiquette>
  </Piece>
)

const Frigo = () => (
  <Piece mur="#bfd9e6" sol="#a9bfcb">
    <ellipse cx="206" cy="268" rx="84" ry="11" fill="#000" opacity="0.18" />
    <path d="M132 30 H268 a8 8 0 0 1 8 8 V266 H124 V38 a8 8 0 0 1 8 -8 Z" fill="#f7fbfd" stroke="#8fa9bd" strokeWidth="4" />
    <path d="M124 104 H276" stroke="#8fa9bd" strokeWidth="5" />
    <path d="M142 62 V88 M142 124 V178" stroke="#8fa9bd" strokeWidth="8" strokeLinecap="round" />
    <path d="M276 46 L292 40 V256 L276 266 Z" fill="#c4513a" />
    <path d="M200 44 V88 M181 55 L219 77 M219 55 L181 77" stroke="#7cc0e4" strokeWidth="6" strokeLinecap="round" />
    <Etiquette x={208} y={166} tilt={-4} s={1.15}>
      بَارِدٌ
    </Etiquette>
    <path d="M150 268 v8 M250 268 v8" stroke="#46556e" strokeWidth="9" />
  </Piece>
)

const Table = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#fdeedd" />
    <path d="M0 214 H400 V300 H0 Z" fill="#b8652d" />
    <path d="M0 214 H400 M0 250 H400" stroke="#9a5122" strokeWidth="4" />
    <ellipse cx="206" cy="264" rx="140" ry="11" fill="#000" opacity="0.18" />
  </>
)
const Toit = () => (
  <>
    <Table />
    <MaisonCarton />
    <Etiquette x={208} y={88} tilt={-4} s={1.3}>
      دَارٌ
    </Etiquette>
  </>
)

/** De tout près : la petite porte ouverte, et sa longue étiquette. */
const Entree = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#dcb380" />
    <path d="M0 262 H400 V300 H0 Z" fill="#b8652d" />
    <path d="M0 0 H400 V22 H0 Z" fill="#b8352b" />
    <path d="M124 262 V140 a62 58 0 0 1 124 0 V262 Z" fill="#5b4632" />
    <path d="M124 262 L146 236 H226 L248 262 Z" fill="#8a6a4c" />
    <path d="M248 262 V138 L304 158 V280 Z" fill="#c8935a" stroke="#a87340" strokeWidth="4" />
    <circle cx="293" cy="218" r="5" fill="#ffd166" />
    <path d="M18 120 h70 v72 h-70 z" fill="#5b4632" />
    <path d="M53 120 v72 M18 156 h70" stroke="#dcb380" strokeWidth="7" />
    <g transform="translate(190 56) rotate(-2)">
      <path d="M-88 -32 H88 V32 H-88 Z" fill="#000" opacity="0.15" transform="translate(3 4)" />
      <path d="M-88 -32 H88 V32 H-88 Z" fill="#fff1c9" stroke="#e0c88f" strokeWidth="2" />
      <Trait x={0} y={10} size={38}>
        بَابُ دَارِي
      </Trait>
    </g>
  </>
)

/** Le petit tapis soulevé, et dessous l'étiquette cachée. */
const Plancher = () => (
  <Piece>
    <path d="M70 288 L112 206 H352 L390 288 Z" fill="#a8703a" />
    <path d="M92 246 H372 M160 206 L138 288 M232 206 V288 M304 206 L326 288" stroke="#8a5a2e" strokeWidth="3" />
    <Etiquette x={258} y={248} tilt={-3} s={1.2}>
      دَارِي
    </Etiquette>
    <path d="M64 290 L108 204 Q142 132 196 150 Q168 176 160 210 L118 292 Z" fill="#c9573f" />
    <path d="M196 150 Q168 176 160 210 L118 292" stroke="#ffd98a" strokeWidth="6" strokeDasharray="12 8" fill="none" />
    <path d="M196 150 Q210 154 214 168 Q188 172 160 210 Q168 176 196 150 Z" fill="#8f3a2a" />
    <path d="M284 90 h70 v72 h-70 z" fill="#8fc3e2" stroke="#b98a58" strokeWidth="6" />
    <path d="M319 90 v72 M284 126 h70" stroke="#b98a58" strokeWidth="5" />
  </Piece>
)

export const PHOTOS_02 = { bouchon: Bouchon, troisvers: TroisVers, frigo: Frigo, toit: Toit, entree: Entree, plancher: Plancher }

/** La trouvaille : un bouton de chemise à côté de la porte, et sa toute petite étiquette. */
export const Sonnette = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#dcb380" />
    <path d="M-20 300 V120 a92 84 0 0 1 184 0 V300 Z" fill="#a87340" />
    <path d="M-20 300 V126 a78 72 0 0 1 164 0 V300 Z" fill="#c8935a" />
    <circle cx="122" cy="206" r="8" fill="#ffd166" />
    <circle cx="278" cy="112" r="46" fill="#000" opacity="0.14" transform="translate(4 5)" />
    <circle cx="278" cy="112" r="46" fill="#fffaf0" stroke="#cfd8e0" strokeWidth="5" />
    <circle cx="278" cy="112" r="32" fill="none" stroke="#dfe6eb" strokeWidth="5" />
    <g fill="#8a6a4c">
      <circle cx="267" cy="101" r="5.5" />
      <circle cx="289" cy="101" r="5.5" />
      <circle cx="267" cy="123" r="5.5" />
      <circle cx="289" cy="123" r="5.5" />
    </g>
    <path d="M267 101 L289 123 M289 101 L267 123" stroke="#e2674a" strokeWidth="4" />
    <Etiquette x={280} y={212} tilt={3} s={1.1}>
      جَرَسٌ
    </Etiquette>
  </>
)

/* ---------- La couverture (800 × 450) ---------- */

/** La cuisine : la maison en carton sur la table, et tout le monde penché dessus. */
export const Cuisine = () => (
  <>
    <path d="M0 0 H800 V450 H0 Z" fill="#fbe6c8" />
    <path d="M0 0 H800 V92 H0 Z" fill="#0b7a79" />
    <path d="M0 84 H800 V96 H0 Z" fill="#075655" />
    <path d="M130 0 V84 M266 0 V84 M534 0 V84 M670 0 V84" stroke="#075655" strokeWidth="5" />
    <path d="M112 44 h8 M248 44 h8 M552 44 h8 M688 44 h8" stroke="#ffd98a" strokeWidth="7" strokeLinecap="round" />
    <path d="M320 112 H480 V214 H320 Z" fill="#bfe3f5" stroke="#fff" strokeWidth="10" />
    <path d="M400 112 V214 M320 163 H480" stroke="#fff" strokeWidth="7" />
    <path d="M336 148 q14 -16 30 -4 q16 -6 20 10 h-54 q-4 -4 4 -6 Z" fill="#fff" />
    {/* Le vrai frigo, avec un vrai aimant. */}
    <path d="M662 124 H786 V420 H662 Z" fill="#eef4f7" stroke="#b9cad6" strokeWidth="4" />
    <path d="M662 214 H786" stroke="#b9cad6" strokeWidth="5" />
    <path d="M678 166 V196 M678 234 V296" stroke="#9fb4c2" strokeWidth="8" strokeLinecap="round" />
    <path d="M728 150 l6 12 13 2 -9 9 2 13 -12 -6 -12 6 2 -13 -9 -9 13 -2 Z" fill="#ffd166" />
    <path d="M14 150 H112 V158 H14 Z" fill="#b8652d" />
    <path d="M24 122 h22 v28 h-22 z" fill="#e2674a" />
    <path d="M52 130 h20 v20 h-20 z" fill="#4f9fd0" />
    <path d="M80 116 h18 v34 h-18 z" fill="#6cbb5c" />
    <path d="M0 418 H800 V450 H0 Z" fill="#d9a066" />
    <Personnage look={FIGURES.papa} x={196} y={436} s={1.72} left="coeur" face="surpris" />
    <Personnage look={FIGURES.yusuf} x={336} y={420} s={1.3} left="leve" face="rire" />
    <Personnage look={FIGURES.layla} x={654} y={424} s={1.36} left="tendu" face="rire" />
    <path d="M150 340 H700 V366 H150 Z" fill="#b8652d" />
    <path d="M150 366 H700 V374 H150 Z" fill="#8a4b22" />
    <path d="M172 374 h20 v66 h-20 z M658 374 h20 v66 h-20 z" fill="#8a4b22" />
    <g transform="translate(352 172) scale(0.66)">
      <ellipse cx="204" cy="262" rx="138" ry="10" fill="#000" opacity="0.2" />
      <MaisonCarton />
      <Etiquette x={206} y={90} tilt={-4} s={1.1}>
        دَارٌ
      </Etiquette>
    </g>
    <g transform="translate(250 334) scale(1)">
      <path d="M-26 0 h20 v-14 h-20 z" fill="#e2674a" />
      <circle cx="-21" cy="-17" r="5" fill="#6d2a5e" />
      <circle cx="-11" cy="-17" r="5" fill="#6d2a5e" />
    </g>
  </>
)
