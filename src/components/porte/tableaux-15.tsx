/**
 * Les dessins de la porte 15. Le salon, le soir où les lunettes ont disparu ; les repères des signes ; les six images du vieux livre de lecture de Jaddî ; et le mouchoir.
 * Un Coran ouvert n'y montre jamais un vrai texte, seulement des traits, et personne de sacré n'y est dessiné.
 */
import type { ReactNode } from 'react'
import { FIGURES, Personnage, type Look } from '../livre/personnages'
import { ChatRond, TeteChat } from './images-10'
import { Medaille } from './images-15'
import { Eclat, Trait } from './pieces'

/** Jaddî, comme sur l'image de la porte 4, mais sans ses lunettes. */
const JADDI: Look = { robe: '#7f9c6a', long: true, cap: '#ffffff', beard: '#f1efe9', skin: '#eab48c' }
const OR = '#d9a03c'
const VERT = '#0b6b57'

const Lunettes = ({ x, y, s = 1, a = 0 }: { x: number; y: number; s?: number; a?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M-31 -2 Q-44 -8 -46 -20 M31 -2 Q44 -8 46 -20" stroke="#7c4a24" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M-4 0 Q0 -5 4 0" stroke="#8a5630" strokeWidth="4.4" fill="none" strokeLinecap="round" />
    <circle cx="-18" r="13" fill="#d5f0fa" stroke="#a86a34" strokeWidth="5" />
    <circle cx="18" r="13" fill="#d5f0fa" stroke="#a86a34" strokeWidth="5" />
    <path d="M-25 0 Q-24 -7 -18 -8 M11 0 Q12 -7 18 -8" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
  </g>
)

/** Un Coran ouvert, vu de face, autour de (0, 0) : des traits, un cadre, le nom en haut de la page de droite. */
const Ouvert = ({ x, y, s = 1, a = 0 }: { x: number; y: number; s?: number; a?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M0 40 Q-50 24 -104 34 V-44 Q-50 -54 0 -38 Q50 -54 104 -44 V34 Q50 24 0 40 Z" fill={VERT} />
    <path d="M0 34 Q-48 18 -98 27 V-42 Q-48 -50 0 -36 Z" fill="#fffdf4" />
    <path d="M0 34 Q48 18 98 27 V-42 Q48 -50 0 -36 Z" fill="#fff8e6" />
    <path d="M-8 24 Q-48 12 -90 19 V-34 Q-48 -41 -8 -30 Z M8 24 Q48 12 90 19 V-34 Q48 -41 8 -30 Z" fill="none" stroke={OR} strokeWidth="2.6" />
    <path d="M18 -23 Q48 -31 80 -27 V-17 Q48 -21 18 -13 Z" fill="#0ea5a4" />
    <path d="M60 -22 Q50 -23 38 -20" stroke="#fff3cf" strokeWidth="3" strokeLinecap="round" fill="none" />
    <path d="M80 -9 Q48 -13 18 -5 M80 1 Q48 -3 18 5 M80 11 Q48 7 18 15 M-18 -20 Q-48 -28 -80 -24 M-18 -10 Q-48 -18 -80 -14 M-18 0 Q-48 -8 -80 -4 M-18 10 Q-48 2 -80 6" stroke="#4a3a2a" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeDasharray="12 4 7 4 16 5" />
    <path d="M0 -36 V34" stroke="#d8c49c" strokeWidth="2.6" />
  </g>
)

/** Le Coran de Jaddî, fermé sur son support, au bas de la page d'avant. */
export const LivreFerme = () => (
  <>
    <ellipse cx="160" cy="184" rx="112" ry="8" fill="#000" opacity="0.13" />
    <path d="M92 104 L206 182 M228 104 L114 182" stroke="#6b3a18" strokeWidth="17" strokeLinecap="round" />
    <path d="M92 104 L206 182 M228 104 L114 182" stroke="#a8672f" strokeWidth="9" strokeLinecap="round" />
    <path d="M102 26 H224 Q232 26 232 34 V132 Q232 140 224 140 H102 Z" fill="#fff3d6" stroke="#d8c49c" strokeWidth="2" />
    <path d="M94 20 H218 Q226 20 226 28 V128 Q226 136 218 136 H94 Z" fill={VERT} />
    <path d="M213 20 H218 Q226 20 226 28 V128 Q226 136 218 136 H213 Z" fill="#07503f" />
    <path d="M104 30 H203 V126 H104 Z" fill="none" stroke={OR} strokeWidth="3.4" />
    <path d="M104 50 L124 30 M183 30 L203 50 M203 106 L183 126 M124 126 L104 106" stroke={OR} strokeWidth="2.8" />
    <path d="M153.500 50 L163 66 L181 78 L163 90 L153.500 106 L144 90 L126 78 L144 66 Z" fill="none" stroke={OR} strokeWidth="3.4" strokeLinejoin="round" />
    <circle cx="153.500" cy="78" r="8.500" fill={OR} />
    <path d="M118 136 L114 160 L121 155 L128 161 L128 136 Z" fill="#e11d74" />
    <Eclat x={250} y={40} r={9} />
    <Eclat x={70} y={58} r={6} />
  </>
)

/* ---------- La couverture ---------- */

/** Le salon, le soir : tout le monde cherche, sauf le chat. */
export const Fauteuil = () => (
  <>
    <path d="M0 0 H800 V450 H0 Z" fill="#e9d3b0" />
    {Array.from({ length: 11 }, (_, i) => (
      <path key={i} d={`M${20 + i * 76} 0 V352`} stroke="#e1c89f" strokeWidth="12" />
    ))}
    <path d="M56 30 H226 V224 H56 Z" fill="#fff" />
    <path d="M68 42 H214 V212 H68 Z" fill="#26365f" />
    <path d="M176 74 A25 25 0 1 0 184 114 A20 20 0 0 1 176 74 Z" fill="#ffe08a" />
    <path d="M92 70 h.1 M118 104 h.1 M96 134 h.1 M196 142 h.1 M136 62 h.1" stroke="#fff3cf" strokeWidth="6" strokeLinecap="round" />
    <path d="M68 180 H98 V160 L118 144 L138 160 V180 H168 V166 H200 V180 H214 V212 H68 Z" fill="#18254a" />
    <path d="M112 166 h12 v12 h-12 z M178 184 h10 v10 h-10 z" fill="#ffd98a" />
    <path d="M141 42 V212 M68 128 H214" stroke="#fff" strokeWidth="7" />
    <path d="M44 220 H238 V234 H44 Z" fill="#c99a5c" />
    <path d="M0 352 H800 V450 H0 Z" fill="#c4935a" />
    <path d="M0 352 H800 V360 H0 Z" fill="#a87542" />
    <path d="M150 384 H662 L716 442 H92 Z" fill="#8f2f45" />
    <path d="M168 392 H644 L684 434 H124 Z" fill="none" stroke="#ffd98a" strokeWidth="4" strokeDasharray="12 8" />
    {/* La lampe, et le rond de lumière où l'on lit. */}
    <circle cx="634" cy="128" r="150" fill="#ffe7a8" opacity="0.34" />
    <circle cx="634" cy="128" r="92" fill="#fff0c0" opacity="0.42" />
    <path d="M634 150 V392" stroke="#7a5230" strokeWidth="9" />
    <path d="M600 396 q34 -18 68 0 z" fill="#7a5230" />
    <path d="M604 70 H664 L686 150 H582 Z" fill="#ffd166" />
    <path d="M604 70 H664 L667 82 H601 Z M584 140 H684 L686 150 H582 Z" fill="#e2674a" />
    {/* Le fauteuil. */}
    <path d="M330 206 Q330 132 402 132 H456 Q528 132 528 206 V366 H330 Z" fill="#2f7f86" />
    <path d="M350 214 Q350 152 408 152 H450 Q508 152 508 214 V330 H350 Z" fill="#3b959c" />
    <Personnage look={JADDI} x={429} y={424} s={1.52} left="bas" right="bas" face="surpris" still />
    {/* Assis : la robe passe sur ses genoux. */}
    <path d="M388 300 Q429 288 470 300 L484 352 H374 Z" fill="#8caa76" />
    <path d="M376 340 H482 L478 408 H434 L429 366 L424 408 H380 Z" fill="#7f9c6a" />
    <path d="M388 410 h32 M438 410 h32" stroke="#5b3a1e" strokeWidth="12" strokeLinecap="round" />
    <path d="M330 262 Q304 262 304 288 V392 H348 V288 Q348 262 330 262 Z M528 262 Q554 262 554 288 V392 H510 V288 Q510 262 528 262 Z" fill="#256a70" />
    <path d="M312 290 Q312 274 328 272 M546 290 Q546 274 530 272" stroke="#5fb3b9" strokeWidth="5" fill="none" strokeLinecap="round" />
    <Ouvert x={429} y={312} s={0.58} />
    {/* Il tapote sa poche, et il touche son nez. */}
    <path d="M396 246 Q372 262 384 286" stroke="#7f9c6a" strokeWidth="18" fill="none" strokeLinecap="round" />
    <circle cx="386" cy="292" r="10" fill={JADDI.skin} />
    <path d="M462 248 Q500 262 480 230 Q466 214 447 222" stroke="#7f9c6a" strokeWidth="18" fill="none" strokeLinecap="round" />
    <circle cx="443" cy="222" r="9.500" fill={JADDI.skin} />
    <path d="M574 262 q0 -16 -16 -14 V404" stroke="#8a4b22" strokeWidth="8" fill="none" strokeLinecap="round" />
    {/* Le sac en tissu, sur sa petite table : jamais par terre. */}
    <path d="M688 300 H792 V314 H688 Z" fill="#a8672f" />
    <path d="M700 314 L692 412 M780 314 L788 412" stroke="#8a5426" strokeWidth="9" strokeLinecap="round" />
    <path d="M708 300 V252 Q740 240 772 252 V300 Z" fill="#cdb98f" />
    <path d="M720 254 Q722 216 740 216 Q758 216 760 254" stroke="#b39c6c" strokeWidth="6" fill="none" />
    <path d="M740 262 L748 274 L740 286 L732 274 Z" fill={VERT} />
    {/* Yûsuf a la tête sous le tapis ; Laylâ soulève un coussin. */}
    <Personnage look={FIGURES.layla} x={272} y={412} s={1.28} right="leve" left="bas" face="surpris" still hold={<path d="M-24 -26 Q0 -34 24 -26 Q32 -4 24 16 Q0 24 -24 16 Q-32 -4 -24 -26 Z" fill="#f59e42" stroke="#c9752a" strokeWidth="2" />} />
    <Personnage look={FIGURES.yusuf} x={128} y={420} s={1.32} right="tendu" left="leve" face="surpris" still hold={<path d="M-2 -8 L26 -22 L34 -6 L8 10 Z" fill="#e2674a" stroke="#a8432c" strokeWidth="2" strokeLinejoin="round" />} />
    {/* Le chat a pris le haut du dossier. */}
    <ChatRond x={429} y={136} s={0.98} yeux="ouverts" />
  </>
)

/* ---------- Les repères des signes ---------- */

/** Un signe sans la lettre qui le porte : on ne garde que le haut de son dessin. */
const Haut = ({ x, y, size, children }: { x: number; y: number; size: number; children: string }) => (
  <svg x={x - size / 2} y={y - size / 2} width={size} height={size} viewBox="-35 -135 70 70">
    <Trait x={0} y={0} size={100} fill="#0b7a79">
      {children}
    </Trait>
  </svg>
)

/** Le livre s'ouvre par la droite. */
const LivreParLaDroite = () => (
  <>
    <ellipse cx="160" cy="214" rx="128" ry="9" fill="#000" opacity="0.12" />
    <Ouvert x={160} y={150} s={1.24} />
    <path d="M250 74 Q206 24 128 46" stroke="#f97316" strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M146 26 L122 48 L150 62" stroke="#f97316" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Medaille x={262} y={92} r={13} />
  </>
)

/** Debout, on l'entend ; couché entre deux rives, on marche dessus. */
const Planche = () => (
  <>
    <path data-plein d="M-60 0 H380 V240 H-60 Z" fill="#cfeaf8" />
    <path data-plein d="M-60 176 H380 V240 H-60 Z" fill="#5fb3d9" />
    <path d="M124 194 q9 -7 18 0 t18 0 t18 0 M112 220 q9 -7 18 0 t18 0 t18 0 t18 0" stroke="#d9f1fb" strokeWidth="4.500" fill="none" strokeLinecap="round" />
    <path data-plein d="M210 146 Q300 136 380 146 V240 H224 Q200 190 210 146 Z" fill="#8cc874" />
    <path data-plein d="M-60 146 Q30 136 108 146 Q118 190 96 240 H-60 Z" fill="#8cc874" />
    <path d="M84 138 H236 L230 152 H90 Z" fill="#0b7a79" />
    <path d="M84 138 H236" stroke="#07605f" strokeWidth="4" strokeLinecap="round" />
    <Personnage look={FIGURES.yusuf} x={172} y={138} s={0.7} flip left="tendu" right="tendu" face="rire" still />
    <Trait x={280} y={132} size={104} fill="#0b7a79">
      ٱ
    </Trait>
  </>
)

/** Le petit est monté sur les épaules du grand. */
const Epaules = () => (
  <>
    <g transform="translate(14 25) scale(0.89)">
      <ellipse cx="116" cy="226" rx="66" ry="9" fill="#000" opacity="0.13" />
      {/* Assis : ses jambes passent de chaque côté de la tête de Jaddî, qui cache celles qu'il a debout. */}
      <Personnage look={{ ...FIGURES.yusuf, pants: '#3a4a66' }} x={116} y={100} s={0.6} left="leve" right="leve" face="rire" still />
      <Personnage look={JADDI} x={116} y={224} s={0.98} right="leve" left="leve" face="rire" still />
      <path d="M105 69 Q80 74 83 114 M127 69 Q152 74 149 114" stroke="#3a4a66" strokeWidth="11" fill="none" strokeLinecap="round" />
      <path d="M83 119 h-7 M149 119 h7" stroke="#5b3a1e" strokeWidth="8" strokeLinecap="round" />
    </g>
    <Trait x={246} y={184} size={132} fill="#4a3a2a">
      ـٰ
    </Trait>
    <path d="M286 62 Q282 88 268 102" stroke="#f97316" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M283 101 L266 104 L268 87" stroke="#f97316" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

/** Le même chat, deux fois : roulé en boule, puis la queue de travers. Il dort pareil. */
const DeuxSiestes = () => (
  <>
    {[84, 236].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy="196" rx="70" ry="17" fill="#d9693f" />
        <ellipse cx={x} cy="190" rx="70" ry="17" fill="#f2a17c" />
        <ellipse cx={x} cy="188" rx="56" ry="11" fill="#f7c3a8" />
      </g>
    ))}
    <g transform="translate(84 146)">
      <circle r="35" fill="none" stroke="#f0a04b" strokeWidth="25" />
      <path d="M22 -26 l8 -9 M34 -9 l11 -3 M34 12 l11 4" stroke="#c9752a" strokeWidth="5" strokeLinecap="round" />
      <path d="M-3 35 Q-26 34 -34 14" stroke="#e08a35" strokeWidth="11" fill="none" strokeLinecap="round" />
      <TeteChat x={-24} y={26} s={0.68} yeux="fermes" tilt={-16} />
    </g>
    <g transform="translate(236 146)">
      <path d="M33 -14 Q22 -38 -6 -34 Q-36 -28 -34 6 Q-30 36 2 35 Q18 34 27 25" fill="none" stroke="#f0a04b" strokeWidth="25" strokeLinecap="round" />
      <path d="M2 -35 l2 -12 M-20 -28 l-7 -9 M-34 -8 l-11 -3" stroke="#c9752a" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 26 Q50 24 56 4" stroke="#e08a35" strokeWidth="11" fill="none" strokeLinecap="round" />
      <TeteChat x={-24} y={26} s={0.68} yeux="fermes" tilt={-16} />
    </g>
    <Haut x={84} y={52} size={118}>
      ـْ
    </Haut>
    <Haut x={236} y={52} size={118}>
      ـۡ
    </Haut>
  </>
)

/** La vague soulève la barque, et il lui faut plus longtemps pour passer. */
const Maree = () => (
  <>
    <path data-plein d="M-60 0 H380 V240 H-60 Z" fill="#d9eff8" />
    <circle cx="52" cy="50" r="22" fill="#ffd166" />
    <path data-plein d="M-60 176 Q20 180 70 150 Q128 104 184 136 Q226 160 262 142 Q296 124 326 150 T380 156 V240 H-60 Z" fill="#3f9cc9" />
    <path d="M30 166 Q62 160 88 138 Q132 104 180 136 Q226 160 264 142" stroke="#fff" strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M20 206 q12 -8 24 0 t24 0 t24 0 M150 190 q12 -8 24 0 t24 0 M226 212 q12 -8 24 0 t24 0" stroke="#bfe4f5" strokeWidth="4.500" fill="none" strokeLinecap="round" />
    <g transform="translate(132 112) rotate(-6)">
      <path d="M-42 -14 H42 L28 12 H-28 Z" fill="#c9573f" />
      <path d="M-42 -14 H42 L38 -6 H-38 Z" fill="#fff6e2" />
      <path d="M0 -14 V-74" stroke="#7a4a2c" strokeWidth="6" strokeLinecap="round" />
      <path d="M6 -72 Q44 -54 38 -22 H6 Z" fill="#fffaf0" stroke="#e2d2b2" strokeWidth="2.500" />
    </g>
    <Haut x={252} y={66} size={150}>
      ـٓ
    </Haut>
  </>
)

/** Un palier dans l'escalier : on souffle, puis on reprend. */
const Palier = () => (
  <>
    <path data-plein d="M-60 0 H380 V240 H-60 Z" fill="#f7e6c8" />
    <path d="M320 240 V190 H284 V166 H248 V142 H128 V118 H92 V94 H56 V70 H0 V240 Z" fill="#d9a873" />
    <path d="M320 190 H284 V166 H248 V142 H128 V118 H92 V94 H56 V70 H0" stroke="#a8703a" strokeWidth="6" fill="none" strokeLinejoin="round" />
    <path d="M134 142 H242 V134 H134 Z" fill="#8f2f45" />
    <Personnage look={{ ...JADDI, glasses: false }} x={184} y={134} s={0.74} flip left="bas" right="bas" face="sourire" still />
    <path d="M160 136 V92 q0 -9 9 -9 q8 0 8 7" stroke="#7a4220" strokeWidth="5" fill="none" strokeLinecap="round" />
    <circle cx="160" cy="96" r="5" fill={JADDI.skin} />
    <path d="M224 44 q10 -8 20 0 t20 0 M232 60 q8 -6 16 0 t16 0" stroke="#8cc3e8" strokeWidth="5" fill="none" strokeLinecap="round" />
    <Haut x={70} y={40} size={84}>
      ـۚ
    </Haut>
  </>
)

export const MEMOS_15 = { livreparladroite: LivreParLaDroite, planche: Planche, epaules: Epaules, deuxsiestes: DeuxSiestes, maree: Maree, palier: Palier } satisfies Record<string, () => ReactNode>

/* ---------- Le vieux livre de lecture : deux encres, et la couleur qui déborde un peu du trait ---------- */

const NOIR = '#3a2a20'
const ENCRES = { brique: '#c96a4a', pale: '#e7b596', gris: '#b9c0b4', sable: '#ecd7ac', blanc: '#fbf3de' }
type Encre = keyof typeof ENCRES

/** Une forme : la couleur, imprimée un peu de travers, puis le trait. */
const F = ({ d, c, w = 2.6 }: { d: string; c?: Encre; w?: number }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    {c && <path d={d} fill={ENCRES[c]} transform="translate(2.4 1.6)" />}
    <path d={d} fill="none" stroke={NOIR} strokeWidth={w} />
  </g>
)
const L = ({ d, w = 2.6 }: { d: string; w?: number }) => <path d={d} fill="none" stroke={NOIR} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
const Tache = ({ d, c }: { d: string; c: Encre }) => <path d={d} fill={ENCRES[c]} transform="translate(2.4 1.6)" />

/** Le papier jauni d'un livre qui a beaucoup servi, et son cadre. */
const Papier = ({ children }: { children: ReactNode }) => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#f4e4c2" />
    {children}
    <path d="M9 9 H391 V291 H9 Z" fill="none" stroke={NOIR} strokeWidth="3.4" />
    <path d="M15 15 H385 V285 H15 Z" fill="none" stroke={NOIR} strokeWidth="1.2" />
    <path d="M0 214 Q26 200 34 240 Q40 282 0 292 Z" fill="#c9a468" opacity="0.28" />
  </>
)

/** Quelqu'un, les pieds sur (0, 0), haut de 84 : une robe, une tête ronde, une calotte ou un voile. */
const Gens = ({ x, y, s = 1, flip = false, c = 'brique', voile = false, bras = 'M-9 -50 Q-20 -38 -18 -26 M9 -50 Q20 -38 18 -26', dos = false }: { x: number; y: number; s?: number; flip?: boolean; c?: Encre; voile?: boolean; bras?: string; dos?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <L d="M-6 -4 V0 h-6 M6 -4 V0 h6" />
    <L d={bras} w={6} />
    <F d="M-9 -55 Q0 -58 9 -55 L16 -4 Q0 0 -16 -4 Z" c={c} />
    {voile ? <F d="M0 -84 Q17 -82 15 -62 Q17 -52 10 -48 Q0 -44 -10 -48 Q-17 -52 -15 -62 Q-17 -82 0 -84 Z" c="blanc" /> : <F d="M0 -82 a12 12 0 1 1 -0.1 0 Z" c="blanc" />}
    {!voile && <F d="M-12 -72 Q-11 -85 0 -85 Q11 -85 12 -72 Q0 -76 -12 -72 Z" c={dos ? c : 'gris'} />}
    {voile && !dos && <F d="M0 -78 a9.500 9.500 0 1 1 -0.1 0 Z" c="blanc" w={2} />}
    {!dos && <L d="M-4 -68 v.1 M4 -68 v.1" w={3.4} />}
    {!dos && <L d="M-3.500 -63 q3.500 3 7 0" w={1.8} />}
  </g>
)

const Croissant = ({ x, y, r = 12, c = 'sable' }: { x: number; y: number; r?: number; c?: Encre }) => <F d={`M${x + r * 0.4} ${y - r} A${r} ${r} 0 1 0 ${x + r} ${y + r * 0.42} A${r * 0.82} ${r * 0.82} 0 0 1 ${x + r * 0.4} ${y - r} Z`} c={c} w={2.2} />
const Minaret = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <F d="M-11 0 V-92 H11 V0 Z" c="blanc" />
    <F d="M-16 -92 H16 V-101 H-16 Z" c="brique" />
    <F d="M-8 -101 V-122 H8 V-101 Z" c="blanc" />
    <F d="M-10 -122 Q-9 -138 0 -143 Q9 -138 10 -122 Z" c="brique" />
    <L d="M0 -143 V-153 M-4 -30 h8 M-4 -58 h8" />
  </g>
)

/** Un village le matin, et ceux qui y habitent. */
const Ecole1 = () => (
  <Papier>
    <Tache d="M16 172 Q110 138 206 160 T384 150 V284 H16 Z" c="sable" />
    <F d="M270 96 a26 26 0 1 1 -0.1 0 Z" c="brique" />
    <L d="M270 82 V66 M308 94 L320 82 M232 94 L220 82 M322 124 H338 M218 124 H202" />
    <L d="M16 172 Q110 138 206 160 T384 150" />
    <Minaret x={104} y={186} s={0.94} />
    <F d="M122 186 V150 Q152 112 182 150 V186 Z" c="blanc" />
    <F d="M142 186 V168 Q152 156 162 168 V186 Z" c="brique" />
    <F d="M40 188 V154 H84 V188 Z" c="blanc" />
    <F d="M196 186 V152 H240 V186 Z M306 180 V146 H358 V180 Z" c="blanc" />
    <L d="M56 188 V170 H68 V188 M210 166 h12 v10 h-12 z M322 160 h10 v10 h-10 z M340 160 h8 v20" />
    <Gens x={222} y={270} s={0.94} dos />
    <Gens x={266} y={272} s={0.94} voile c="gris" dos />
    <Gens x={184} y={270} s={0.62} dos c="gris" />
    <Gens x={306} y={270} s={0.58} voile dos c="brique" />
    <L d="M96 274 q8 -6 16 0 M340 266 q8 -6 16 0" />
  </Papier>
)

/** La course du soleil, de droite à gauche : l'aube, midi, l'après-midi, le couchant, la nuit. */
const Ecole2 = () => (
  <Papier>
    <path d="M16 16 H104 Q88 120 92 228 H16 Z" fill="#8d8f86" opacity="0.7" />
    <Tache d="M16 226 Q120 206 200 222 T384 216 V284 H16 Z" c="sable" />
    <path d="M352 210 Q330 62 206 54 Q96 56 70 160" fill="none" stroke={NOIR} strokeWidth="2.4" strokeDasharray="3 9" strokeLinecap="round" />
    <F d="M322 220 a26 26 0 0 1 52 0 Z" c="pale" />
    <L d="M348 184 V172 M322 194 L314 184 M374 194 L380 186" />
    <F d="M262 56 a22 22 0 1 1 -0.1 0 Z" c="sable" />
    <L d="M262 46 V34 M294 58 L303 49 M230 58 L221 49 M296 80 H309 M228 80 H215" />
    <F d="M176 54 a18 18 0 1 1 -0.1 0 Z" c="pale" />
    <L d="M176 44 V34 M202 72 H213 M150 72 H139" />
    <F d="M92 222 a22 22 0 0 1 44 0 Z" c="brique" />
    <Croissant x={48} y={78} r={19} c="blanc" />
    <L d="M78 44 v.1 M36 124 v.1 M74 128 v.1 M50 158 v.1" w={5} />
    <L d="M16 226 Q120 206 200 222 T384 216" />
    <Minaret x={222} y={262} s={0.72} />
    <F d="M236 262 V234 Q258 206 280 234 V262 Z" c="blanc" />
    <F d="M251 262 V248 Q258 240 265 248 V262 Z" c="brique" />
    <L d="M206 262 H294" />
  </Papier>
)

/** À droite, on reçoit ; à gauche, il faut monter. */
const Ecole3 = () => (
  <Papier>
    <L d="M200 24 V276" />
    <Tache d="M208 24 H384 V276 H208 Z" c="sable" />
    <F d="M244 132 H344 V214 H244 Z" c="brique" />
    <F d="M236 110 H352 V136 H236 Z" c="blanc" />
    <F d="M286 110 H302 V214 H286 Z" c="blanc" />
    <F d="M294 110 Q262 104 264 84 Q284 76 294 110 Q304 76 324 84 Q326 104 294 110 Z" c="blanc" />
    <L d="M294 60 V46 M338 78 L350 66 M250 78 L238 66 M228 236 H360" />
    <Tache d="M16 284 V236 L66 176 L104 196 L156 70 L198 150 V284 Z" c="pale" />
    <L d="M16 236 L66 176 L104 196 L156 70 L198 150" />
    <path d="M44 282 Q104 262 74 236 Q56 216 112 206 Q150 196 124 168 Q112 150 150 132 Q162 120 156 92" fill="none" stroke={NOIR} strokeWidth="3" strokeDasharray="9 7" strokeLinecap="round" />
    <L d="M156 70 V38" />
    <F d="M156 38 L186 47 L156 57 Z" c="brique" />
    <Gens x={62} y={272} s={0.6} bras="M-9 -50 Q-20 -38 -18 -26 M9 -50 L24 -62" />
  </Papier>
)

/** Un tapis déplié près de la fenêtre, une lampe, et la nuit. Il n'y a personne sur l'image. */
const Ecole4 = () => (
  <Papier>
    <Tache d="M16 204 H384 V284 H16 Z" c="sable" />
    <L d="M16 204 H384" />
    <path d="M140 168 V86 Q140 34 200 34 Q260 34 260 86 V168 Z" fill="#8d8f86" transform="translate(2.4 1.6)" />
    <F d="M140 168 V86 Q140 34 200 34 Q260 34 260 86 V168 Z" />
    <F d="M128 168 H272 V180 H128 Z" c="brique" />
    <Croissant x={204} y={86} r={18} c="blanc" />
    <path d="M164 72 v.1 M236 60 v.1 M168 126 v.1 M232 132 v.1 M198 142 v.1" stroke="#fbf3de" strokeWidth="6" strokeLinecap="round" />
    <F d="M136 216 H264 L300 276 H100 Z" c="brique" />
    <F d="M150 224 H250 L276 268 H124 Z" c="blanc" w={1.8} />
    <F d="M182 268 L186 244 Q200 228 214 244 L218 268 Z" c="pale" w={1.8} />
    <L d="M136 216 l-5 -7 M160 216 v-7 M184 216 v-7 M216 216 v-7 M240 216 v-7 M264 216 l5 -7" w={1.8} />
    <L d="M336 16 V64" />
    <F d="M322 64 H350 L358 104 H314 Z" c="sable" />
    <F d="M326 104 H346 L340 114 H332 Z" c="brique" />
    <L d="M302 84 H292 M370 84 H380 M304 112 L296 120" />
    <F d="M44 204 V144 H96 V204 Z" c="blanc" />
    <L d="M44 164 H96 M44 184 H96 M54 164 V150 M62 164 V148 M70 164 V152 M58 184 V170 M68 184 V169 M80 184 V172" />
  </Papier>
)

/** À l'établi : la petite charrette n'avait plus que trois roues. */
const Ecole5 = () => (
  <Papier>
    <Tache d="M16 236 H384 V284 H16 Z" c="sable" />
    <L d="M16 236 H384" />
    <Gens x={122} y={244} s={1.7} bras="M-9 -50 Q-18 -40 2 -32 M9 -50 Q24 -46 34 -34" />
    <F d="M168 178 H364 V194 H168 Z" c="brique" />
    <L d="M184 194 V236 M348 194 V236" w={4} />
    <F d="M222 116 H322 L314 152 H230 Z" c="blanc" />
    <L d="M222 128 H319 M254 116 L257 152 M290 116 L287 152 M322 118 L350 104" />
    <F d="M296 142 a17 17 0 1 1 -0.1 0 Z" c="pale" />
    <L d="M296 142 V176 M279 159 H313 M284 147 L308 171 M308 147 L284 171" w={1.8} />
    <F d="M224 142 a17 17 0 1 1 -0.1 0 Z" c="brique" />
    <L d="M224 142 V176 M207 159 H241 M212 147 L236 171 M236 147 L212 171" w={1.8} />
    <g transform="translate(196 150) rotate(-38)">
      <F d="M-4 -34 H4 V14 H-4 Z" c="sable" w={2} />
      <F d="M-15 -46 H15 V-32 H-15 Z" c="gris" w={2.2} />
    </g>
    <L d="M246 132 l8 -8 M250 142 l11 -3 M242 122 l2 -11" />
    <F d="M300 40 H370 V84 H300 Z" c="blanc" />
    <L d="M312 40 V60 M312 60 l-5 8 h10 z M334 40 V66 M328 66 h12 M354 40 V56 M348 56 q6 12 12 0" />
  </Papier>
)

/** Deux chemins : l'un monte vers la lumière, l'autre se perd dans le brouillard. */
const Ecole6 = () => (
  <Papier>
    <Tache d="M16 176 Q200 150 384 116 V284 H16 Z" c="sable" />
    <F d="M322 46 a24 24 0 1 1 -0.1 0 Z" c="brique" />
    <L d="M322 36 V26 M356 48 L364 40 M288 48 L280 40 M358 70 H370 M286 70 H274" />
    <L d="M214 172 Q300 158 384 116 M16 196 Q90 196 150 182" />
    <path d="M176 284 Q210 224 260 204 Q330 180 336 132 L354 128 Q360 196 288 226 Q250 244 240 284 Z" fill={ENCRES.blanc} />
    <L d="M176 284 Q210 224 260 204 Q330 180 336 132 M240 284 Q250 244 288 226 Q360 196 354 128" />
    <path d="M176 284 Q160 236 104 222 Q60 212 44 188 L64 182 Q82 204 122 208 Q190 218 214 244" fill={ENCRES.blanc} />
    <L d="M176 284 Q160 236 104 222 Q60 212 44 188 M64 182 Q82 204 122 208 Q176 216 200 238" />
    {[[60, 150, 1], [96, 126, 0.8], [40, 112, 0.9], [84, 176, 0.9]].map(([x, y, s]) => (
      <path key={y} d="M-30 8 Q-34 -6 -18 -8 Q-10 -20 4 -12 Q22 -18 26 -2 Q36 8 22 10 H-22 Q-30 10 -30 8 Z" transform={`translate(${x} ${y}) scale(${s})`} fill="#a9aca1" opacity="0.86" />
    ))}
    <L d="M206 214 V120" w={5} />
    <F d="M208 122 H262 L274 133 L262 144 H208 Z" c="brique" />
    <F d="M204 152 H154 L142 162 L154 172 H204 Z" c="gris" />
    <Gens x={210} y={280} s={0.78} dos bras="M-9 -50 Q-20 -38 -18 -26 M9 -50 Q18 -58 24 -48" />
  </Papier>
)

export const PHOTOS_15 = { ecole1: Ecole1, ecole2: Ecole2, ecole3: Ecole3, ecole4: Ecole4, ecole5: Ecole5, ecole6: Ecole6 } satisfies Record<string, () => ReactNode>

/* ---------- La trouvaille ---------- */

/** Il a sorti son mouchoir, et elles sont tombées dedans la première. */
export const Mouchoir = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#e9d3b0" />
    {Array.from({ length: 6 }, (_, i) => (
      <path key={i} d={`M${30 + i * 70} 0 V300`} stroke="#e1c89f" strokeWidth="12" />
    ))}
    <circle cx="318" cy="60" r="120" fill="#fff0c0" opacity="0.5" />
    <Personnage look={JADDI} x={284} y={352} s={1.76} left="tendu" right="bas" face="rire" still />
    <Personnage look={FIGURES.yusuf} x={66} y={372} s={1.5} right="bas" left="bas" face="surpris" still />
    {/* Le mouchoir à carreaux, tenu par un coin. */}
    <g transform="translate(166 174)">
      <path d="M0 -4 Q22 8 26 40 Q12 34 6 48 Q-6 36 -20 46 Q-22 14 0 -4 Z" fill="#d9483b" />
      <path d="M-6 6 Q2 26 -4 40 M8 6 Q14 22 14 36 M-15 20 Q4 24 22 20 M-19 34 Q2 32 24 32" stroke="#fff" strokeWidth="2.600" fill="none" />
    </g>
    <circle cx="168" cy="172" r="11" fill={JADDI.skin} />
    <Lunettes x={158} y={250} s={0.9} a={-18} />
    <path d="M120 214 q-6 8 -2 16 M196 220 q8 6 6 16 M156 214 v10" stroke="#7a5320" strokeWidth="4" fill="none" strokeLinecap="round" />
    <Eclat x={210} y={262} r={10} />
    <Eclat x={112} y={256} r={8} />
    <TeteChat x={368} y={296} s={0.86} yeux="ronds" />
  </>
)
