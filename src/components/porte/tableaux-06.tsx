/**
 * Les grands dessins de la porte 6 : ce que rappellent ن ث ق ه et ى, les six dessins de la nuit de Yûnus, la fenêtre qui s'ouvre, le verre de Yûsuf.
 * Dans chacun des six dessins, la maison endormie a une fenêtre où quelqu'un aux cheveux bouclés garde les yeux ouverts : Karîm a tout vu.
 */
import type { ReactNode } from 'react'
import { FIGURES, Personnage } from '../livre/personnages'
import { Chambre, Eclat, Trait } from './pieces'
import { AneCrayon, Crayon, Crayons, Echo, PAPIER, TONS } from './tableaux-04'
import { Fenetre, Frotte } from './tableaux-05'

/* ---------- La lettre et ce qu'elle rappelle (320 × 240) : le vrai tracé, posé sur le dessin ---------- */

/** Étoile à cinq branches. */
const cinqBranches = (x: number, y: number, r: number) =>
  `M${Array.from({ length: 10 }, (_, i) => {
    const [angle, far] = [(i * Math.PI) / 5 - Math.PI / 2, i % 2 ? r * 0.48 : r]
    return `${(x + Math.cos(angle) * far).toFixed(1)} ${(y + Math.sin(angle) * far).toFixed(1)}`
  }).join(' L')} Z`

/** Le nid est le bol de la lettre ; l'œuf est son point. */
const Nid = () => (
  <>
    <ellipse cx="160" cy="231" rx="92" ry="6" fill="#000" opacity="0.13" />
    <path d="M70 122 Q66 228 160 228 Q256 228 252 116 Q236 158 160 160 Q92 160 70 122 Z" fill="#c4935a" />
    <path
      d="M76 140 Q110 176 160 174 Q220 174 248 134 M78 158 Q116 196 164 192 Q218 190 246 156 M88 182 Q124 214 166 210 Q208 208 236 180 M96 150 L74 172 M126 164 L98 204 M160 162 L142 222 M192 164 L206 220 M222 152 L238 190 M108 208 L150 186 M178 218 L228 172 M66 118 L96 138 M254 112 L226 134 M60 134 L92 150 M262 128 L230 150"
      stroke="#94652f"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
    <ellipse cx="156" cy="62" rx="27" ry="33" fill="#fffaf0" stroke="#d8c49c" strokeWidth="3" />
    <path d="M142 44 q4 -8 11 -10" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
    <circle cx="140" cy="74" r="2.6" fill="#c9a468" />
    <circle cx="171" cy="80" r="2.2" fill="#c9a468" />
    <circle cx="172" cy="46" r="2.4" fill="#c9a468" />
    <Trait x={160} y={186} size={230}>
      ن
    </Trait>
    <Echo
      text="n"
      places={[
        [246, 84, 42],
        [274, 62, 32],
        [296, 44, 24],
      ]}
    />
  </>
)

/** Le hamac est le bol de la lettre ; ses points sont les étoiles. */
const Hamac = () => (
  <>
    <ellipse cx="160" cy="233" rx="132" ry="5" fill="#000" opacity="0.13" />
    <path d="M38 62 V233 M282 62 V233" stroke="#8a5a33" strokeWidth="17" strokeLinecap="round" />
    <path d="M42 78 L88 118 M278 78 L238 108" stroke="#c9a468" strokeWidth="5" strokeLinecap="round" />
    <path d="M86 116 Q72 186 150 190 Q244 188 240 106" stroke="#17a3a0" strokeWidth="44" fill="none" strokeLinecap="round" />
    <path d="M70 124 Q62 202 150 206 Q256 202 256 112" stroke="#ffd98a" strokeWidth="5" fill="none" strokeDasharray="12 9" strokeLinecap="round" />
    {[[160, 60], [149, 90], [180, 84]].map(([x, y]) => (
      <path key={x} d={cinqBranches(x!, y!, 27)} fill="#fbbf24" />
    ))}
    <Eclat x={96} y={34} r={8} />
    <Eclat x={226} y={36} r={6} />
    <Trait x={160} y={176} size={210}>
      ث
    </Trait>
    <Echo
      text="th"
      places={[
        [66, 56, 32],
        [30, 32, 22],
      ]}
    />
  </>
)

/** La grenouille au fond du puits : ses deux yeux sont les deux points. */
const Grenouille = () => (
  <>
    <path data-plein d="M-200 0 H520 V240 H-200 Z" fill="#cfe6ea" />
    <path d="M-200 168 H520 V240 H-200 Z" fill="#7cbfd0" />
    {[0, 1, 2, 3, 4, 5].flatMap((row) =>
      [-1, 1].map((side) => {
        const inner = row % 2 ? 52 : 62
        return <path key={`${row}/${side}`} d={side < 0 ? `M-200 ${row * 41 + 2} H${inner} V${row * 41 + 39} H-200 Z` : `M520 ${row * 41 + 2} H${320 - inner} V${row * 41 + 39} H520 Z`} fill={row % 2 ? '#a9b0ba' : '#b9c0c9'} stroke="#8b939e" strokeWidth="3" strokeLinejoin="round" />
      }),
    )}
    <path d={[0, 1, 2, 3, 4, 5].map((row) => [-1, 1].map((side) => [0, 1, 2].map((i) => `M${160 + side * (168 + i * 66 + (row % 2) * 30)} ${row * 41 + 2} v37`).join(' ')).join(' ')).join(' ')} stroke="#8b939e" strokeWidth="3" />
    <path d="M76 196 Q66 120 122 98 Q160 74 214 86 Q256 104 250 190 Q240 226 162 226 Q88 226 76 196 Z" fill="#6cbf4f" />
    <path d="M100 206 Q110 176 162 176 Q214 176 228 202 Q212 222 162 222 Q112 222 100 206 Z" fill="#a6dc84" />
    <circle cx="177" cy="62" r="24" fill="#6cbf4f" />
    <circle cx="209" cy="57" r="24" fill="#6cbf4f" />
    <circle cx="177" cy="62" r="18.5" fill="#fffef2" />
    <circle cx="209" cy="57" r="18.5" fill="#fffef2" />
    <path d="M62 192 q16 -8 32 0 t32 0 M200 200 q16 -8 32 0 t32 0 M66 222 q16 -8 32 0 M214 224 q16 -8 32 0" stroke="#e6f6f8" strokeWidth="4.4" fill="none" strokeLinecap="round" />
    <Trait x={160} y={180} size={220}>
      ق
    </Trait>
    <Echo
      text="qâ"
      places={[
        [88, 92, 38],
        [84, 54, 29],
        [80, 25, 21],
      ]}
    />
  </>
)

/** Les deux yeux de la chouette sont ceux de la lettre, au début d'un mot. */
const ChouetteNuit = () => (
  <>
    <path data-plein d="M-200 0 H520 V240 H-200 Z" fill="#22335f" />
    <circle cx="34" cy="36" r="19" fill="#ffe7a3" />
    <Eclat x={290} y={112} r={6} />
    <Eclat x={24} y={104} r={5} />
    <path d="M48 246 Q30 74 78 42 L64 8 L112 28 Q160 14 208 28 L256 8 L242 42 Q290 74 272 246 Z" fill="#c4905c" />
    <path d="M48 246 Q38 150 56 92 Q84 150 74 246 Z M272 246 Q282 150 264 92 Q236 150 246 246 Z" fill="#a8764a" />
    <circle cx="124" cy="116" r="49" fill="#fff1d2" />
    <circle cx="198" cy="122" r="49" fill="#fff1d2" />
    <circle cx="124" cy="116" r="39" fill="#f5b52e" />
    <circle cx="198" cy="122" r="39" fill="#f5b52e" />
    <Trait x={160} y={190} size={330}>
      {'ه\u200D'}
    </Trait>
    <circle cx="135" cy="120" r="6.4" fill="#2b2118" />
    <circle cx="175" cy="133" r="6.4" fill="#2b2118" />
    <path d="M148 196 H174 L161 218 Z" fill="#e8862e" />
    <path d="M106 226 q8 9 16 0 M196 226 q8 9 16 0 M126 240 q8 -8 16 0 M178 240 q8 -8 16 0" stroke="#8a5a33" strokeWidth="4" fill="none" strokeLinecap="round" />
    <Echo
      text="hou"
      places={[
        [276, 70, 34],
        [292, 38, 24],
      ]}
    />
  </>
)

/** Les yoyos de la porte 5 ont cassé leur fil. */
const YoyosTombes = () => (
  <>
    <path data-plein d="M-200 216 Q160 204 520 216 V246 H-200 Z" fill="#e3cfa6" />
    <path d="M94 206 q22 -16 34 4 t26 2 M250 204 q-18 -14 -28 2 t-22 4" stroke="#8a6a4a" strokeWidth="3" fill="none" strokeLinecap="round" />
    {[[76, '#e2453a'], [268, '#17a3a0']].map(([x, fill], i) => (
      <g key={x} transform={`translate(${x} 204) rotate(${i ? 24 : -24})`}>
        <ellipse cy="19" rx="20" ry="4" fill="#000" opacity="0.15" transform={`rotate(${i ? -24 : 24})`} />
        <circle r="20" fill={String(fill)} />
        <circle r="12.4" fill="none" stroke="#fff" strokeWidth="2.8" opacity="0.7" />
        <circle r="6" fill="#3a2b1d" />
      </g>
    ))}
    <path d="M50 176 l-9 -9 M76 172 V159 M268 172 V159 M294 176 l9 -9" stroke="#f97316" strokeWidth="4.4" strokeLinecap="round" />
    <Trait x={156} y={146} size={200}>
      ى
    </Trait>
    <Echo
      text="aaah"
      places={[
        [272, 118, 32],
        [282, 82, 24],
        [290, 54, 18],
      ]}
    />
  </>
)

export const MEMOS_06 = { nid: Nid, hamac: Hamac, grenouille: Grenouille, chouette: ChouetteNuit, yoyostombes: YoyosTombes } satisfies Record<string, () => ReactNode>

/* ---------- Les six dessins de la nuit (400 × 300) : crayon sur papier bleu nuit ---------- */

/** Le papier de nuit ; `sombre` : quand la lanterne est éteinte. */
export const Nuit = ({ sombre = false, children }: { sombre?: boolean; children: ReactNode }) => (
  <>
    <Crayons />
    <path d="M0 0 H400 V300 H0 Z" fill={sombre ? '#121c3a' : '#1b2a4e'} />
    {children}
    <Frotte />
  </>
)

/** La maison endormie, et sa fenêtre où l'on ne dort pas ; les pieds du mur sur (0, 0). */
const Guetteur = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-46 0 V-56 H46 V0 Z" fill="#2b3d6b" />
    <path d="M-58 -52 L0 -92 L58 -52 Z" fill="#3b2e5a" />
    <path d="M-27 -48 H27 V-7 H-27 Z" fill="#5a72b0" stroke="#8296c8" strokeWidth="3.4" strokeLinejoin="round" />
    <g transform="translate(0 -7) scale(1.2) translate(0 12)">
    <path d="M-13 -12 V-24 a5 5 0 0 1 -1 -9 a6 6 0 0 1 8 -7 a7 7 0 0 1 12 0 a6 6 0 0 1 8 7 a5 5 0 0 1 -1 9 V-12 Z" fill="#141a33" />
    <circle cx="-5.6" cy="-26" r="4.8" fill="#fff" />
    <circle cx="5.6" cy="-26" r="4.8" fill="#fff" />
    <circle cx="-5.2" cy="-26" r="2" fill="#141a33" />
    <circle cx="5.2" cy="-26" r="2" fill="#141a33" />
    </g>
  </g>
)

/** Yûnus comme à la porte 5 : une tunique bleue. (0, 0) est le milieu de ses hanches. */
export const YunusCrayon = ({ x, y, s = 1, bras, dort = false, bouche = 'M-7 -80 Q0 -73 7 -80', tete = 0, children }: { x: number; y: number; s?: number; bras?: string; dort?: boolean; bouche?: string; /** La tête, penchée. */ tete?: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d="M-17 -66 H17 L22 0 H-22 Z" ton="bleu" w={3.6} plein />
    <g transform={`rotate(${tete} 0 -66)`}>
      <Crayon d="M0 -112 a22 22 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />
      <Crayon d="M-23 -90 Q-26 -118 0 -118 Q26 -118 23 -90 Q14 -104 2 -102 Q-12 -106 -23 -90 Z" w={3} plein />
      {dort ? (
        <path d="M-12 -90 q4 4 8 0 M4 -90 q4 4 8 0" stroke={TONS.noir} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      ) : (
        <>
          <circle cx="-8" cy="-91" r="2.8" fill={TONS.noir} />
          <circle cx="8" cy="-91" r="2.8" fill={TONS.noir} />
        </>
      )}
      <Crayon d={bouche} ton={bouche.endsWith('Z') ? 'rouge' : 'noir'} w={2.6} plein={bouche.endsWith('Z') ? true : undefined} />
    </g>
    {children}
    {bras && <Crayon d={bras} ton="peau" w={8} />}
  </g>
)

const LIVRE_OUVERT = 'M-36 -36 Q-16 -44 0 -32 Q16 -44 36 -36 V-6 Q16 -14 0 -2 Q-16 -14 -36 -6 Z'
/** Le livre rouge, ouvert, autour de (0, -20). */
export const LivreCrayon = () => (
  <>
    <Crayon d={LIVRE_OUVERT} ton="rouge" w={5} vide />
    <path d="M0 -31 V-3" stroke={TONS.rouge} strokeWidth="2.6" />
    <path d="M-28 -30 q10 -3 20 2 M-28 -23 q10 -3 20 2 M-28 -16 q10 -3 20 2 M28 -30 q-10 -3 -20 2 M28 -23 q-10 -3 -20 2 M28 -16 q-10 -3 -20 2" stroke={TONS.noir} strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </>
)

/** La lanterne de la cabane, pendue à (0, 0). */
export const Lampe = ({ eteinte = false }: { eteinte?: boolean }) => (
  <>
    <path d="M0 0 V14" stroke="#c9a468" strokeWidth="3" />
    {!eteinte && <circle cx="0" cy="34" r="40" fill="#fff3c4" opacity="0.5" />}
    <Crayon d="M-13 20 Q0 4 13 20 Z" ton="orange" w={3} plein />
    <path d="M-12 21 H12 L15 47 H-15 Z" fill={eteinte ? '#4a5475' : '#fffbe0'} stroke={TONS.orange} strokeWidth="3" strokeLinejoin="round" />
    {eteinte ? <path d="M0 40 V34" stroke="#1b2a4e" strokeWidth="3" strokeLinecap="round" /> : <path d="M0 26 Q8 36 0 43 Q-8 36 0 26 Z" fill={TONS.orange} />}
    <Crayon d="M-18 48 H18" ton="orange" w={5} />
  </>
)

/** La cabane, de près : ses planches, son toit, sa grande ouverture (142 à 350, 88 à 222), et ce qu'on y voit. */
export const Interieur = ({ fond, children }: { fond: string; children: ReactNode }) => (
  <>
    <path d="M206 236 Q216 268 204 300 H292 Q280 268 288 236 Z" fill="#4a3328" />
    <circle cx="116" cy="66" r="58" fill="#1d443a" />
    <circle cx="380" cy="70" r="60" fill="#17372f" />
    <path d="M112 66 H380 V236 H112 Z" fill="#7a5434" />
    <path d="M112 96 H380 M112 126 H380 M112 156 H380 M112 186 H380 M112 214 H380" stroke="#5f3f26" strokeWidth="3" />
    <path d="M142 88 H350 V222 H142 Z" fill={fond} />
    {children}
    <path d="M142 88 H350 V222 H142 Z" fill="none" stroke="#4a2f22" strokeWidth="7" strokeLinejoin="round" />
    <path d="M84 74 L246 -6 L408 74 Z" fill="#5a3947" />
    <path d="M96 236 H396 V250 H96 Z" fill="#5b3f2c" />
  </>
)

const Lit = () => (
  <Nuit>
    <Eclat x={24} y={78} r={7} />
    <Eclat x={60} y={112} r={5} />
    <Eclat x={22} y={150} r={4} />
    <path d="M-6 284 Q200 274 406 284 V306 H-6 Z" fill="#0f1a35" />
    <Interieur fond="#ffdf8a">
      <circle cx="186" cy="134" r="44" fill="#fff3c4" opacity="0.6" />
      <path d="M284 100 H338 V130 H284 Z" fill={PAPIER} stroke={TONS.jaune} strokeWidth="5" strokeLinejoin="round" />
      <Trait x={311} y={122} size={21} fill={TONS.noir}>
        يُونُسُ
      </Trait>
      <g transform="translate(180 92)">
        <Lampe />
      </g>
      <YunusCrayon x={258} y={206} s={0.92} bouche="M-7 -82 Q0 -68 8 -82 Z" bras="M-16 -56 L-37 -24 M16 -56 L37 -24">
        <Crayon d="M-20 0 Q-44 16 -10 14 H10 Q44 16 20 0 Z" ton="brun" w={3.4} plein />
        <LivreCrayon />
      </YunusCrayon>
    </Interieur>
    <path d="M96 250 L142 222 H350 L396 250 Z" fill="#ffd166" opacity="0.12" />
    <AneCrayon x={62} y={296} s={1.12} flip />
    <Guetteur x={353} y={300} s={0.78} />
  </Nuit>
)

/** Une feuille arrachée par le vent. */
const Envol = ({ x, y, tilt, ton }: { x: number; y: number; tilt: number; ton: 'vert' | 'orange' | 'jaune' }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <Crayon d="M-13 0 Q0 -11 13 0 Q0 11 -13 0 Z" ton={ton} w={2.6} plein />
  </g>
)

const CourantAir = () => (
  <Nuit sombre>
    <path d="M-6 284 Q200 274 406 284 V306 H-6 Z" fill="#0b1329" />
    <Interieur fond="#26304f">
      <g transform="translate(184 92) rotate(26)">
        <Lampe eteinte />
        <path d="M0 26 Q14 18 6 6 Q0 -4 12 -12" stroke="#a7b3d0" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      </g>
      <YunusCrayon x={266} y={206} s={0.92} bouche="M0 -86 a5 6.4 0 1 1 -0.1 0 Z" bras="M-16 -56 L-30 -14 M16 -56 L30 -14" tete={8}>
        <Crayon d="M-20 0 Q-44 16 -10 14 H10 Q44 16 20 0 Z" ton="brun" w={3.4} plein />
        <Crayon d="M-26 -42 H26 V-6 H-26 Z" ton="rouge" w={3.6} plein />
      </YunusCrayon>
    </Interieur>
    {/* Il fait noir : tout s'éteint, sauf deux yeux. */}
    <path d="M0 0 H400 V300 H0 Z" fill="#0b1433" opacity="0.46" />
    <path d="M-6 128 H122 q26 0 26 -24 q0 -20 -20 -20 q-17 0 -17 15 M-6 160 H236 q30 0 30 26 q0 20 -20 20 q-16 0 -16 -14 M-6 196 H84 q22 0 22 20 q0 17 -17 17" stroke="#a9c8ea" strokeWidth="6" fill="none" strokeLinecap="round" />
    <Envol x={82} y={104} tilt={-24} ton="orange" />
    <Envol x={168} y={142} tilt={18} ton="vert" />
    <Envol x={300} y={150} tilt={-14} ton="jaune" />
    <Envol x={40} y={176} tilt={30} ton="vert" />
    <Envol x={206} y={236} tilt={-32} ton="orange" />
    <circle cx="352" cy="38" r="15" fill="#f5b52e" />
    <circle cx="384" cy="38" r="15" fill="#f5b52e" />
    <circle cx="352" cy="38" r="7" fill="#0b1329" />
    <circle cx="384" cy="38" r="7" fill="#0b1329" />
    <Guetteur x={48} y={300} s={0.8} />
  </Nuit>
)

/** La lune, avec l'anneau que Karîm lui a dessiné, pour qu'on puisse l'accrocher. */
const LuneLanterne = () => (
  <Nuit>
    <Eclat x={374} y={190} r={6} />
    <Eclat x={176} y={26} r={5} />
    <circle cx="280" cy="118" r="118" fill="#ffe7a3" opacity="0.14" />
    <path d="M280 -4 V20" stroke="#c9a468" strokeWidth="4" />
    <Crayon d="M262 36 Q280 8 298 36 Z" ton="orange" w={4} plein />
    <Crayon d="M280 36 a82 82 0 1 1 -0.1 0 Z" ton="jaune" w={5} plein />
    <path d="M244 92 a13 13 0 1 0 0.1 0 Z M306 130 a17 17 0 1 0 0.1 0 Z M258 156 a8 8 0 1 0 0.1 0 Z" fill={TONS.orange} opacity="0.35" />
    <path d="M-6 268 Q200 256 406 268 V306 H-6 Z" fill="#142244" />
    {/* La cabane, plus loin, et la planche où il est assis. */}
    <path d="M56 270 Q68 220 58 172 H104 Q96 220 112 270 Z" fill="#4a3328" />
    <circle cx="16" cy="96" r="44" fill="#1d443a" />
    <circle cx="86" cy="44" r="46" fill="#1d443a" />
    <path d="M12 84 H126 V168 H12 Z" fill="#7a5434" />
    <path d="M12 104 H126 M12 126 H126 M12 148 H126" stroke="#5f3f26" strokeWidth="2.6" />
    <path d="M-6 90 L68 40 L142 90 Z" fill="#5a3947" />
    <path d="M34 98 H86 V148 H34 Z" fill="#26304f" stroke="#4a2f22" strokeWidth="5" />
    <g transform="translate(114 98) scale(0.62)">
      <Lampe eteinte />
    </g>
    <path d="M-6 168 H196 V180 H-6 Z" fill="#6b4a34" />
    <Crayon d="M150 168 L172 178 L170 212 M136 168 L148 182 L146 216" ton="brun" w={9} />
    <YunusCrayon x={148} y={170} s={0.72} bouche="M-7 -82 Q0 -68 8 -82 Z" bras="M16 -56 L58 -74 M-16 -56 L-28 -20" />
    <g transform="translate(152 176) scale(0.6)">
      <LivreCrayon />
    </g>
    <AneCrayon x={262} y={290} s={0.94} flip />
    <Guetteur x={352} y={290} s={0.78} />
  </Nuit>
)

/** La chouette, perchée sur (0, 0). */
export const ChouetteCrayon = ({ x, y, s = 1, regard = 0 }: { x: number; y: number; s?: number; /** Où elle regarde : à gauche ou à droite. */ regard?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d="M-26 -78 L-32 -98 L-12 -86 M26 -78 L32 -98 L12 -86" ton="brun" w={4} plein />
    <Crayon d="M-32 -40 Q-34 -86 0 -86 Q34 -86 32 -40 Q32 0 0 0 Q-32 0 -32 -40 Z" ton="brun" w={4} plein />
    <Crayon d="M-18 -30 Q0 -40 18 -30 Q18 -6 0 -5 Q-18 -6 -18 -30 Z" ton="beige" w={2.6} plein />
    <path d="M-9 -24 l4.5 4 l4.5 -4 l4.5 4 l4.5 -4 M-7 -14 l3.5 3 l3.5 -3 l3.5 3 l3.5 -3" stroke={TONS.brun} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Crayon d="M-30 -52 Q-42 -28 -28 -8 M30 -52 Q42 -28 28 -8" ton="brun" w={5} />
    {[-13, 13].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="-60" r="13" fill={PAPIER} stroke={TONS.brun} strokeWidth="2.4" />
        <circle cx={cx} cy="-60" r="9" fill={TONS.jaune} />
        <circle cx={cx + regard * 3} cy="-60" r="5" fill={TONS.noir} />
      </g>
    ))}
    <Crayon d="M-5 -51 H5 L0 -42 Z" ton="orange" w={2.6} plein />
    <Crayon d="M-12 0 v7 M-6 0 v7 M6 0 v7 M12 0 v7" ton="orange" w={3.4} />
  </g>
)

const ChouetteLayla = () => (
  <Nuit>
    <circle cx="82" cy="74" r="60" fill="#ffe7a3" opacity="0.16" />
    <Crayon d="M82 32 a42 42 0 1 1 -0.1 0 Z" ton="jaune" w={4} plein />
    <Eclat x={184} y={30} r={6} />
    <Eclat x={26} y={164} r={5} />
    <Eclat x={150} y={118} r={4} />
    <path d="M-6 276 Q200 266 406 276 V306 H-6 Z" fill="#142244" />
    <circle cx="392" cy="40" r="66" fill="#1d443a" />
    <circle cx="330" cy="14" r="48" fill="#17372f" />
    <Crayon d="M406 196 Q300 178 150 198 M300 186 Q276 214 250 220" ton="brun" w={13} />
    <Crayon d="M168 192 Q150 172 128 180 Q142 202 168 192 Z M356 178 Q372 156 394 164 Q382 186 356 178 Z M252 222 Q234 214 222 228 Q238 240 252 222 Z" ton="vert" w={3} plein />
    <ChouetteCrayon x={262} y={184} s={1.36} />
    {/* Son étiquette, nouée à la branche. */}
    <path d="M300 188 Q284 206 290 226" stroke={PAPIER} strokeWidth="2.6" fill="none" />
    <g transform="translate(324 240) rotate(-5)">
      <path d="M-42 -26 H42 V28 H-42 Z" fill={PAPIER} stroke={TONS.rouge} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="-33" cy="-17" r="3" fill="#1b2a4e" />
      <Trait x={3} y={15} size={33} fill={TONS.noir}>
        لَيْلَى
      </Trait>
    </g>
    <Guetteur x={78} y={288} s={0.92} />
  </Nuit>
)

/** « zzz », en lettres de crayon. */
export const Dodo = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 h14 l-14 15 h14 M20 -20 h11 l-11 12 h11 M37 -36 h8 l-8 9 h8" stroke="#ffd98a" strokeWidth="4.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)

/** L'âne, couché au pied de l'arbre ; au-dessus, deux pieds qui se balancent. */
const AneDort = () => (
  <Nuit>
    <Eclat x={84} y={28} r={6} />
    <Eclat x={26} y={172} r={5} />
    <circle cx="58" cy="100" r="42" fill="#ffe7a3" opacity="0.16" />
    <Crayon d="M58 74 a26 26 0 1 1 -0.1 0 Z" ton="jaune" w={3.6} plein />
    <path d="M-6 236 Q200 224 406 236 V306 H-6 Z" fill="#1d3d3a" />
    <path d="M218 246 Q234 170 224 100 H318 Q306 170 330 246 Z" fill="#4a3328" />
    <path d="M248 128 Q252 170 243 220 M288 132 Q285 180 297 224" stroke="#38261d" strokeWidth="5" fill="none" strokeLinecap="round" />
    <circle cx="236" cy="16" r="44" fill="#1d443a" />
    <path d="M250 -6 H406 V96 H250 Z" fill="#7a5434" />
    <path d="M250 18 H406 M250 44 H406 M250 70 H406" stroke="#5f3f26" strokeWidth="2.6" />
    <path d="M284 -6 H376 V64 H284 Z" fill="#26304f" stroke="#4a2f22" strokeWidth="6" />
    <path d="M112 94 H406 V108 H112 Z" fill="#6b4a34" />
    <Crayon d="M156 102 L154 142 h-11 M186 102 L190 138 h-11" ton="brun" w={9} />
    <YunusCrayon x={171} y={96} s={0.74} bouche="M-7 -82 Q0 -68 8 -82 Z" bras="M-16 -56 L-36 -24 M16 -56 L36 -24">
      <LivreCrayon />
    </YunusCrayon>
    <ellipse cx="190" cy="284" rx="136" ry="10" fill="#0f1a35" opacity="0.6" />
    <Crayon d="M300 226 Q326 238 316 262" ton="gris" w={5} />
    <Crayon d="M317 258 q-9 6 -4 18 q12 -3 10 -16 Z" w={3} plein />
    <Crayon d="M128 246 Q128 200 188 196 H258 Q306 200 306 244 Q306 280 268 280 H164 Q128 280 128 246 Z" ton="gris" w={4} plein />
    <Crayon d="M170 280 Q150 292 128 282 Q136 268 168 268 Z M262 280 Q284 292 300 282 Q292 268 264 268 Z" ton="gris" w={3.6} plein />
    <Crayon d="M146 204 l8 6 l-2 8 l9 5 l-2 9 l10 4" w={5} />
    <Crayon d="M118 206 Q142 158 160 168 Q160 194 134 216 Z" ton="gris" w={3.6} plein />
    <Crayon d="M142 210 Q112 202 92 224 L54 252 Q40 268 58 278 Q82 284 106 268 Q140 264 150 240 Z" ton="gris" w={4} plein />
    <Crayon d="M104 210 Q82 170 98 158 Q118 172 122 206 Z" ton="gris" w={3.6} plein />
    <path d="M102 200 Q92 176 98 168 Q110 180 113 202 Z" fill={TONS.rose} opacity="0.85" />
    <path d="M58 278 Q40 268 54 252 L66 244 Q80 254 76 276 Q66 280 58 278 Z" fill={PAPIER} opacity="0.75" />
    <circle cx="56" cy="262" r="2.4" fill={TONS.noir} />
    <path d="M94 236 q8 8 17 0" stroke={TONS.noir} strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M62 274 q9 3 16 -3" stroke={TONS.noir} strokeWidth="3" fill="none" strokeLinecap="round" />
    <Dodo x={26} y={216} s={1.1} />
    <Guetteur x={353} y={296} s={0.8} />
  </Nuit>
)

/** Le livre lui sert de toit ; la chouette attend qu'on reprenne. */
const YunusDort = () => (
  <Nuit>
    <Eclat x={66} y={30} r={5} />
    <Eclat x={66} y={176} r={5} />
    <circle cx="44" cy="96" r="34" fill="#ffe7a3" opacity="0.16" />
    <Crayon d="M44 74 a22 22 0 1 1 -0.1 0 Z" ton="jaune" w={3.4} plein />
    <path d="M-6 284 Q200 274 406 284 V306 H-6 Z" fill="#0f1a35" />
    <Interieur fond="#33477c">
      <path d="M142 88 H232 L320 222 H142 Z" fill="#ffe7a3" opacity="0.2" />
      <g transform="translate(316 92) scale(0.8)">
        <Lampe eteinte />
      </g>
      <Crayon d="M156 218 V160 Q158 144 178 146 Q198 150 200 168 L206 218 Z" ton="beige" w={3.4} plein />
      <g transform="rotate(-20 228 216)">
        <YunusCrayon x={228} y={216} s={0.88} dort bouche="M-4 -79 q4 3 8 0" tete={-10} />
      </g>
      <Crayon d="M200 220 Q202 186 236 182 Q270 174 300 182 Q336 186 342 220 Z" ton="turquoise" w={3.6} plein />
      <Crayon d="M214 210 q12 -6 24 0 M300 206 q12 -6 24 0 M252 212 q12 -6 24 0" ton="jaune" w={3} />
      <Crayon d="M240 192 L274 162 L312 192 L302 202 L274 178 L250 203 Z" ton="rouge" w={3.6} plein />
      <path d="M150 218 H346" stroke="#4a2f22" strokeWidth="4" />
    </Interieur>
    <Dodo x={236} y={134} s={0.9} />
    <ChouetteCrayon x={114} y={234} s={0.86} regard={1} />
    <Guetteur x={353} y={300} s={0.78} />
  </Nuit>
)

export const PHOTOS_06 = { litcabane: Lit, courantair: CourantAir, lunelanterne: LuneLanterne, chouettelayla: ChouetteLayla, anedort: AneDort, yunusdort: YunusDort } satisfies Record<string, () => ReactNode>

/* ---------- La fenêtre qui s'ouvre (800 × 450), et le verre de Yûsuf (400 × 300) ---------- */

/** Un petit dessin de nuit, posé de travers. */
const Vignette = ({ x, y, tilt, children }: { x: number; y: number; tilt: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d="M-42 -32 H42 V32 H-42 Z" fill="#000" opacity="0.2" transform="translate(3 4)" />
    <path d="M-44 -34 H44 V34 H-44 Z" fill="#fffdf8" />
    <svg x="-40" y="-30" width="80" height="60" viewBox="0 0 400 300">
      {children}
    </svg>
  </g>
)

/** Le soir : la grande feuille est retournée, et Laylâ soulève la fenêtre de la cabane. */
export const Cabane = () => (
  <>
    <Chambre />
    <path d="M0 0 H800 V450 H0 Z" fill="#1b2a4e" opacity="0.42" />
    <circle cx="690" cy="92" r="150" fill="#ffd98a" opacity="0.2" />
    <Personnage look={FIGURES.yusuf} x={116} y={452} s={1.62} right="leve" face="surpris" />
    <path d="M208 26 H628 V346 H208 Z" fill="#000" opacity="0.22" transform="translate(6 7)" />
    <path d="M208 26 H628 V346 H208 Z" fill="#fffdf4" />
    <svg x="214" y="32" width="408" height="306" viewBox="0 0 400 300">
      <Fenetre />
    </svg>
    {/* Derrière le volet : la poche, et des dessins qui dépassent. */}
    <path d="M475 130 H547 V188 H475 Z" fill="#0b1329" />
    <path d="M482 188 L486 146 L512 150 L508 188 Z" fill="#2b4a7a" stroke="#fffdf8" strokeWidth="3" />
    <path d="M508 188 L516 138 L542 144 L536 188 Z" fill="#1d443a" stroke="#fffdf8" strokeWidth="3" />
    <path d="M547 130 V188 L600 206 V112 Z" fill="#ffdf8a" stroke="#4a2f22" strokeWidth="4" strokeLinejoin="round" />
    <path d="M475 130 H547 V188 H475 Z" fill="none" stroke="#4a2f22" strokeWidth="4" />
    <Personnage look={FIGURES.layla} x={660} y={424} s={1.56} left="leve" face="rire" />
    <path d="M0 372 H800 V462 H0 Z" fill="#4f7fae" />
    <path d="M0 372 Q100 360 200 372 T400 372 T600 372 T800 372 V390 Q700 402 600 390 T400 390 T200 390 T0 390 Z" fill="#cfe0ee" />
    <Vignette x={236} y={398} tilt={-7}>
      <CourantAir />
    </Vignette>
    <Vignette x={336} y={410} tilt={4}>
      <LuneLanterne />
    </Vignette>
    <Vignette x={438} y={400} tilt={-3}>
      <ChouetteLayla />
    </Vignette>
    <Vignette x={540} y={410} tilt={6}>
      <AneDort />
    </Vignette>
  </>
)

const VERRE = 'M142 82 H258 L246 268 H154 Z'

/** Yûsuf par Laylâ : le verre est plus grand que lui. Au dos d'une enveloppe. */
export const Verre = () => (
  <>
    <Crayons />
    <path d="M0 0 H400 V300 H0 Z" fill="#fbf1dc" />
    <path d="M0 0 L200 128 L400 0 M0 300 L150 170 M400 300 L250 170" stroke="#e3cfa6" strokeWidth="4" fill="none" />
    <Crayon d="M84 286 Q92 176 142 168 H258 Q308 176 316 286 Z" ton="bleu" w={4} plein />
    <g transform="translate(0 5)">
    <Crayon d="M200 22 a62 62 0 1 1 -0.1 0 Z" ton="peau" w={4} plein />
    <Crayon d="M136 84 Q118 26 158 22 L150 2 L178 14 L194 -4 L206 14 L232 0 L230 20 Q282 26 264 84 Q252 48 222 46 L206 62 L190 46 L172 62 L160 48 Q144 56 136 84 Z" ton="brun" w={4} plein />
    <circle cx="176" cy="67" r="5.4" fill={TONS.noir} />
    <circle cx="224" cy="67" r="5.4" fill={TONS.noir} />
    <Crayon d="M160 58 q14 -8 26 -2 M214 56 q14 -6 26 2" ton="brun" w={3.4} />
    </g>
    <path d={VERRE} fill="#fffef8" opacity="0.94" />
    <path d="M145 112 Q172 100 200 112 T255 112 L246 268 H154 Z" fill="#fff" stroke={TONS.gris} strokeWidth="2.4" />
    <Crayon d={VERRE} ton="turquoise" w={5} />
    <Crayon d="M164 138 L168 240" ton="turquoise" w={3} />
    <Crayon d="M80 262 Q84 196 140 180 L148 206 Q118 216 116 264 Z M320 262 Q316 196 260 180 L252 206 Q282 216 284 264 Z" ton="bleu" w={3.6} plein />
    <Crayon d="M136 178 Q160 172 167 187 Q166 206 143 208 Q133 194 136 178 Z M264 178 Q240 172 233 187 Q234 206 257 208 Q267 194 264 178 Z" ton="peau" w={3.4} plein />
    <Echo
      text="glou"
      places={[
        [330, 108, 34],
        [352, 74, 26],
        [366, 46, 19],
      ]}
    />
    <Trait x={52} y={280} size={30} fill="#a8527a">
      لَيْلَى
    </Trait>
  </>
)
