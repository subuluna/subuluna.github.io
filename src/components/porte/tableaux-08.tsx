/**
 * Les grands dessins de la porte 8 : ce que rappellent ز ط ع غ, les six dessins de Karîm au fond des plis, les pas dans l'herbe, le jardin en papier.
 * Les oreilles de l'âne dépassent dans les six dessins, sans exception : c'est la dernière question de la page.
 * Le coin en haut à gauche reste sans rien d'important : la page y pose le numéro du dessin, et sur un téléphone il couvre 90 × 90.
 */
import type { ReactNode } from 'react'
import { FIGURES, Personnage } from '../livre/personnages'
import { Chambre, ENCRE, Trait } from './pieces'
import { Crayon, Echo, Feuille, KarimCrayon, PAPIER, Sol, Soleil, TONS, type Ton } from './tableaux-04'

/* ---------- La lettre et ce qu'elle rappelle (320 × 240) : le vrai tracé, posé sur le dessin ---------- */

/** Le corps de la lettre est un brin d'herbe, son point est une abeille. */
const Zigzag = () => (
  <>
    <path data-plein d="M-200 218 Q160 190 520 218 V240 H-200 Z" fill="#bfe3a4" />
    <path d="M34 226 Q38 190 22 168 Q50 188 50 226 Z M58 228 Q66 200 84 184 Q82 208 74 228 Z M226 226 Q222 184 240 158 Q246 192 242 226 Z M250 228 Q262 198 284 184 Q276 210 268 228 Z M282 228 Q284 206 300 196 Q300 214 296 228 Z" fill="#6cbb5c" />
    <path d="M196 228 Q188 204 200 184 Q210 206 210 228 Z M12 228 Q14 212 4 200 Q22 210 24 228 Z" fill="#4fa85c" />
    {/* Le brin d'herbe penché, pointu au bout. */}
    <path d="M78 194 Q112 240 162 228 Q218 206 212 148 Q204 106 166 84 Q146 108 156 130 Q172 152 162 172 Q142 194 112 192 Q94 190 78 194 Z" fill="#5cab4f" />
    <path d="M78 194 Q112 240 162 228 Q218 206 212 148 Q204 106 166 84 Q204 122 200 158 Q194 204 150 220 Q112 226 78 194 Z" fill="#46983f" />
    {/* Le chemin de l'abeille. */}
    <path d="M14 58 L38 92 L58 50 L82 88 L100 58 L112 66" stroke="#f59e0b" strokeWidth="4" strokeDasharray="1 9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M146 40 Q120 2 142 0 Q160 2 158 38 Z M164 40 Q170 4 190 10 Q200 24 172 44 Z" fill="#dff1fa" stroke="#8fc0da" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M118 62 L108 58 L117 54 Z" fill={ENCRE} />
    <ellipse cx="152" cy="61" rx="36" ry="24" fill="#ffc933" />
    <path d="M132 41 Q124 61 132 81 M174 42 Q182 61 174 80" stroke={ENCRE} strokeWidth="7" fill="none" />
    <circle cx="190" cy="60" r="15" fill={ENCRE} />
    <path d="M194 47 Q196 34 206 34 M200 50 Q206 40 215 43" stroke={ENCRE} strokeWidth="2.8" fill="none" strokeLinecap="round" />
    <circle cx="194" cy="56" r="4.6" fill="#fff" />
    <circle cx="195.6" cy="56.6" r="2.2" fill={ENCRE} />
    <path d="M190 66 q6 4 11 -1" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <Trait x={160} y={172} size={210}>
      ز
    </Trait>
    <Echo
      text="z"
      places={[
        [238, 100, 44],
        [266, 76, 34],
        [289, 56, 25],
      ]}
    />
  </>
)

/** Le tambour, sa baguette et la main qui la tient, sans la lettre. */
export const Caisse = () => (
  <>
    <ellipse cx="162" cy="231" rx="98" ry="7" fill="#000" opacity="0.13" />
    <path d="M62 156 V190 Q68 231 162 231 Q256 231 262 190 V156 Z" fill="#e2453a" />
    <path d="M62 156 V190 Q64 216 106 226 Q94 204 94 168 Z" fill="#ee6a5a" />
    <path d="M66 184 L93 222 L118 192 L143 229 L166 196 L189 229 L211 192 L234 220 L258 184" stroke="#ffe3a6" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="162" cy="156" rx="102" ry="44" fill="#c23a30" />
    <ellipse cx="162" cy="154" rx="96" ry="40" fill="#fff3dc" />
    <path d="M82 142 Q104 122 148 118" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
    {/* La main tient la baguette tout en haut, au-dessus de la lettre. */}
    <path d="M136 6 L150 154" stroke="#d79a52" strokeWidth="17" strokeLinecap="round" />
    <path d="M330 -20 Q250 -2 180 20" stroke="#4f9fd0" strokeWidth="32" fill="none" strokeLinecap="round" />
    <path d="M188 1 L200 30" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    <path d="M150 6 Q168 -2 186 6 Q196 22 186 34 Q168 42 146 34 Z" fill="#f2c29b" />
    <path d="M130 8 q-2 -8 6 -8 h20 M130 19 q-2 -8 6 -8 h20 M132 30 q-2 -8 6 -8 h18" stroke="#f2c29b" strokeWidth="10" fill="none" strokeLinecap="round" />
    <path d="M132 6 h22 M133 17 h21" stroke="#d99a6c" strokeWidth="1.8" strokeLinecap="round" />
  </>
)

/** La boucle est la peau du tambour, le bâton est sa baguette. */
const Tambour = () => (
  <>
    <Caisse />
    <Trait x={160} y={184} size={200}>
      ط
    </Trait>
    <path d="M44 128 q-12 10 -10 24 M30 116 q-18 16 -14 40 M280 128 q12 10 10 24 M294 116 q18 16 14 40" stroke="#f97316" strokeWidth="5" fill="none" strokeLinecap="round" />
    <Echo
      text="ṭa"
      places={[
        [92, 100, 48],
        [62, 66, 35],
        [38, 40, 25],
      ]}
    />
  </>
)

/** L'oisillon de l'œuf du *nûn* : la tête de la lettre est son bec, le bas est son nid. `coquille` : il vient de naître. */
const Nid = ({ children, coquille = true }: { children: string; coquille?: boolean }) => (
  <>
    <ellipse cx="186" cy="240" rx="98" ry="6" fill="#000" opacity="0.13" />
    <path d="M150 92 Q88 108 100 178 Q112 222 186 222 Q258 216 252 160 Q236 104 170 92 Z" fill="#ffd166" />
    <path d="M190 132 Q238 128 244 168 Q214 184 184 164 Q180 146 190 132 Z" fill="#f2b632" />
    <path d="M198 146 q18 -2 30 10 M196 158 q16 2 28 10" stroke="#d99a1f" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <circle cx="112" cy="66" r="42" fill="#ffd166" />
    <path d="M78 92 Q68 60 86 38" stroke="#ffe39a" strokeWidth="7" fill="none" strokeLinecap="round" />
    {/* Le bec grand ouvert. */}
    <path d="M122 68 Q136 54 160 54 L184 52 L202 62 Q178 82 158 82 Q136 82 122 68 Z" fill="#a52a2a" />
    <path d="M140 76 Q156 66 176 70 Q164 82 150 82 Z" fill="#f2777a" />
    <path d="M106 66 Q106 20 152 18 Q188 20 198 52 Q174 60 158 58 Q138 58 126 67 Q138 76 158 76 Q180 74 200 52 Q214 48 216 60 Q186 104 144 108 Q108 100 106 66 Z" fill="#f58a2c" />
    <circle cx="94" cy="58" r="7.4" fill={ENCRE} />
    <circle cx="96.6" cy="55" r="2.6" fill="#fff" />
    {coquille && (
      <>
        <path d="M66 38 Q70 -4 108 -2 Q142 0 144 28 L132 22 L124 34 L112 22 L100 34 L88 24 L80 38 Z" fill="#fffaf0" stroke="#d8c49c" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="94" cy="14" r="2.6" fill="#c9a468" />
        <circle cx="118" cy="10" r="2.2" fill="#c9a468" />
      </>
    )}
    <path d="M84 168 Q86 238 186 238 Q284 238 290 164 Q250 188 186 186 Q122 186 84 168 Z" fill="#c4935a" />
    <path d="M88 184 Q130 210 186 206 Q246 206 284 180 M96 206 Q140 226 190 222 Q240 222 274 202 M120 186 L104 218 M152 190 L166 232 M206 190 L190 234 M240 184 L256 220 M78 162 L112 182 M296 158 L262 180" stroke="#94652f" strokeWidth="4" fill="none" strokeLinecap="round" />
    <Trait x={160} y={130} size={210}>
      {children}
    </Trait>
  </>
)

const NidEclos = () => (
  <>
    <Nid>ع</Nid>
    <path d="M222 178 Q222 146 252 144 Q280 146 280 176 L270 168 L260 180 L250 168 L240 180 L232 170 Z" fill="#fffaf0" stroke="#d8c49c" strokeWidth="3" strokeLinejoin="round" transform="rotate(168 252 164)" />
    <Echo
      text="ʿa !"
      places={[
        [252, 92, 44],
        [278, 56, 32],
        [296, 30, 22],
      ]}
    />
  </>
)

/** Le même, sous la pluie : le point est une goutte, juste au-dessus du bec. */
const Goutte = () => (
  <>
    <path data-plein d="M-200 0 H520 V240 H-200 Z" fill="#c6dbe9" />
    <path d="M40 26 l-7 20 M66 82 l-7 20 M22 104 l-7 20 M48 150 l-7 20 M214 14 l-7 20 M258 20 l-7 20 M302 60 l-7 20 M292 128 l-7 20 M90 6 l-7 20 M306 176 l-7 20" stroke="#8fb8d3" strokeWidth="5" strokeLinecap="round" />
    <g transform="translate(19 33) scale(0.88)">
      <Nid coquille={false}>غ</Nid>
      <path d="M143 -34 Q170 -8 167 6 Q161 23 142 23 Q122 23 117 6 Q116 -8 143 -34 Z" fill="#5db4e6" stroke="#3b93c8" strokeWidth="3" strokeLinejoin="round" />
      <path d="M124 6 q2 7 8 10" stroke="#d9f1fb" strokeWidth="4.4" fill="none" strokeLinecap="round" />
      <clipPath id="porte-goutte">
        <path d="M100 -40 H190 V21 H100 Z" />
      </clipPath>
      <g clipPath="url(#porte-goutte)">
        <Trait x={160} y={130} size={210}>
          غ
        </Trait>
      </g>
      <g fill="#e6f5fc" stroke="#5db4e6" strokeWidth="2.6">
        <circle cx="168" cy="62" r="6.4" />
        <circle cx="188" cy="58" r="4.6" />
        <circle cx="214" cy="38" r="8" />
        <circle cx="236" cy="54" r="5.4" />
      </g>
    </g>
    <Echo
      text="gh"
      places={[
        [250, 112, 42],
        [280, 80, 31],
        [299, 56, 22],
      ]}
    />
  </>
)

export const MEMOS_08 = { zigzag: Zigzag, tambour: Tambour, oisillon: NidEclos, goutte: Goutte } satisfies Record<string, () => ReactNode>

/* ---------- Les six dessins de Karîm (400 × 300), au crayon de couleur ---------- */

/** Deux oreilles, et c'est tout ; (x, y) est leur pied, que le dessin doit cacher. */
const Oreilles = ({ x, y, s = 1.5, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s}) translate(-34 -24)`}>
    <Crayon d="M35 25 Q35 2 46 1 Q51 14 41 29 Z" ton="gris" w={2.4} plein />
    <Crayon d="M27 26 Q13 8 22 -2 Q33 4 35 24 Z" ton="gris" w={2.4} plein />
    <path d="M28 19 Q21 9 24 4 Q30 10 31 20 Z M39 20 Q39 9 44 7 Q45 14 41 22 Z" fill={TONS.rose} opacity="0.85" />
    <Crayon d="M31 26 l1 -8 l3 5 l2 -6 l2 9" w={2.4} />
  </g>
)

type Ami = 'karim' | 'zaynab' | 'tariq' | 'aisha' | 'ghalib'
const HABITS: Record<Ami, Ton> = { karim: 'rouge', zaynab: 'jaune', tariq: 'orange', aisha: 'turquoise', ghalib: 'bleu' }

/** Une natte, de sa racine à son ruban, vers la droite. */
const Natte = () => (
  <>
    <Crayon d="M21 -2 a5.6 5.6 0 1 1 -0.1 0 Z M29 3 a5.4 5.4 0 1 1 -0.1 0 Z M36 9 a5 5 0 1 1 -0.1 0 Z" w={2.6} plein />
    <Crayon d="M41 19 l-3 9 M41 19 l7 6 M41 18 h0.1" ton="rouge" w={5} />
  </>
)

export const RIT = 'M-8 6 Q0 20 8 6 Z'
export const OH = 'M0 6 a4 5 0 1 1 -0.1 0 Z'

/** Une tête autour de (0, 0), de rayon 18 ; `regard` : où vont les yeux. */
const Tete = ({ ami, regard = [0, 0], bouche = 'M-7 7 Q0 15 8 6', rit = false }: { ami: Ami; regard?: [number, number]; bouche?: string; /** Les yeux fermés, de rire. */ rit?: boolean }) => (
  <>
    {ami === 'zaynab' && (
      <>
        <Natte />
        <g transform="scale(-1 1)">
          <Natte />
        </g>
      </>
    )}
    {ami === 'aisha' && <Crayon d="M0 -24 Q26 -22 24 4 Q24 26 0 28 Q-24 26 -24 4 Q-26 -22 0 -24 Z" ton="rose" w={3} plein />}
    {ami === 'aisha' ? <Crayon d="M0 -14 Q16 -13 16 2 Q16 18 0 19 Q-16 18 -16 2 Q-16 -13 0 -14 Z" ton="peau" w={2.6} plein /> : <Crayon d="M0 -18 a18 18 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />}
    {ami === 'karim' && <Crayon d="M-19 -3 q-7 -6 0 -11 q-3 -9 7 -10 q3 -9 12 -5 q9 -5 13 4 q9 1 6 10 q6 6 0 12 q-3 -8 -9 -7 q-4 -5 -10 -2 q-7 -4 -11 2 q-6 0 -8 7 Z" w={3} plein />}
    {ami === 'zaynab' && (
      <>
        <Crayon d="M-19 1 Q-22 -20 0 -21 Q22 -20 19 1 Q14 -9 0 -13 Q-14 -9 -19 1 Z" w={2.8} plein />
      </>
    )}
    {ami === 'tariq' && <Crayon d="M-19 -1 Q-22 -19 -6 -21 L-2 -26 L2 -21 Q22 -20 19 -1 Q15 -4 13 -10 Q0 -7 -13 -10 Q-15 -4 -19 -1 Z" ton="brun" w={2.8} plein />}
    {ami === 'ghalib' && (
      <>
        <Crayon d="M-18 1 q-3 -5 0 -8 M18 1 q3 -5 0 -8" w={4} />
        <Crayon d="M-20 -7 Q-21 -25 0 -25 Q21 -25 20 -7 Q0 -13 -20 -7 Z" ton="rouge" w={2.8} plein />
        <Crayon d="M4 -11 Q28 -12 34 -4 Q24 -2 6 -8 Z" ton="rouge" w={2.8} plein />
      </>
    )}
    {rit ? (
      <path d="M-11 -1 q4 -5 8 0 M3 -1 q4 -5 8 0" stroke={TONS.noir} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    ) : (
      <>
        <circle cx={-7 + regard[0]} cy={-2 + regard[1]} r="2.6" fill={TONS.noir} />
        <circle cx={7 + regard[0]} cy={-2 + regard[1]} r="2.6" fill={TONS.noir} />
      </>
    )}
    <Crayon d={bouche} ton={bouche.endsWith('Z') ? 'rouge' : 'noir'} w={2.6} plein={bouche.endsWith('Z') ? true : undefined} />
  </>
)

/** Un enfant en entier, les pieds sur (0, 0), haut de 112 ; `bras` : une main de chaque côté. */
export const Enfant = ({ ami, x, y, s = 1, flip = false, tilt = 0, bras = 'M-13 -58 L-30 -40 M13 -58 L30 -40', jambes, ...tete }: { ami: Ami; x: number; y: number; s?: number; flip?: boolean; tilt?: number; bras?: string; jambes?: string } & Omit<Parameters<typeof Tete>[0], 'ami'>) => {
  const robe = ami === 'zaynab' || ami === 'aisha'
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${flip ? -s : s} ${s})`}>
      <Crayon d={jambes ?? (robe ? 'M-8 -20 L-8 -3 h-7 M8 -20 L8 -3 h7' : 'M-8 -28 L-9 -3 h-7 M8 -28 L9 -3 h7')} ton={ami === 'karim' ? 'bleu' : ami === 'tariq' ? 'brun' : ami === 'ghalib' ? 'gris' : 'noir'} w={7} />
      <Crayon d={bras} ton="peau" w={6} />
      <Crayon d={robe ? 'M-12 -64 H12 L26 -20 Q0 -14 -26 -20 Z' : 'M-13 -64 H13 L20 -27 H-20 Z'} ton={HABITS[ami]} w={3.4} plein />
      <g transform="translate(0 -83)">
        <Tete ami={ami} {...tete} />
      </g>
    </g>
  )
}

/** Un mur de briques ; (x, y) est son coin du haut. */
const Mur = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => {
  const rangs = Math.max(2, Math.round(h / 20))
  const pas = h / rangs
  const joints = Array.from({ length: rangs }, (_, r) => {
    const haut = (y + r * pas).toFixed(1)
    const debout = Array.from({ length: Math.ceil(w / 44) }, (_, i) => x + i * 44 + (r % 2 ? 22 : 44)).filter((bx) => bx < x + w - 8)
    return `${r ? `M${x} ${haut} h${w} ` : ''}${debout.map((bx) => `M${bx} ${haut} v${pas.toFixed(1)}`).join(' ')}`
  }).join(' ')
  return (
    <>
      <Crayon d={`M${x} ${y} h${w} v${h} h${-w} Z`} ton="orange" w={4} plein />
      <Crayon d={joints} ton="orange" w={2.6} />
    </>
  )
}

const Arbre = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Crayon d="M-7 0 L-5 -46 H5 L8 0 Z" ton="brun" w={3} plein />
    <Crayon d="M0 -38 Q-34 -34 -36 -62 Q-38 -84 -16 -86 Q-4 -106 16 -92 Q40 -92 38 -66 Q38 -38 0 -38 Z" ton="vert" w={3.2} plein />
  </g>
)

/** Un buisson large de 130 autour de x = 0, posé sur y = 0. */
const Buisson = ({ x, y, s = 1, sy = s }: { x: number; y: number; s?: number; sy?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${sy})`}>
    <Crayon d="M-60 0 Q-78 -32 -48 -40 Q-42 -66 -12 -58 Q12 -76 32 -54 Q66 -54 60 -24 Q72 -8 62 0 Z" ton="vert" w={3.6} plein />
    <Crayon d="M-36 -22 q6 -8 13 -1 M2 -34 q6 -8 13 -1 M26 -14 q6 -8 13 -1 M-10 -10 q6 -8 13 -1" ton="vert" w={2.8} />
  </g>
)

/** Le nuage du jardin en papier pend au bout de son fil. */
const NuageAuFil = ({ x, y }: { x: number; y: number }) => (
  <>
    <path d={`M${x + 28} ${y + 2} V-4`} stroke={TONS.gris} strokeWidth="2" />
    <Crayon d={`M${x} ${y + 30} q-15 -2 -13 -14 q2 -11 15 -8 q6 -13 20 -7 q13 -4 17 7 q15 -2 14 11 q-2 11 -16 11 Z`} ton="bleu" w={4} vide />
  </>
)

const Pousse = ({ x, y, h = 30, ton }: { x: number; y: number; h?: number; ton: Ton }) => (
  <g transform={`translate(${x} ${y})`}>
    <Crayon d={`M0 0 Q3 ${-h / 2} 0 ${-h}`} ton="vert" w={3.4} />
    <g transform={`translate(0 ${-h})`}>
      <Crayon d="M0 -13 a6 6 0 1 1 -0.1 0 Z M-9 -6 a6 6 0 1 1 -0.1 0 Z M9 -6 a6 6 0 1 1 -0.1 0 Z M-5.4 4 a6 6 0 1 1 -0.1 0 Z M5.4 4 a6 6 0 1 1 -0.1 0 Z" ton={ton} w={2} plein />
      <Crayon d="M0 -4 a4.4 4.4 0 1 1 -0.1 0 Z" ton="jaune" w={2} plein />
    </g>
  </g>
)

/** Tout le monde est là, même celui que personne n'a invité. */
const TousDehors = () => (
  <Feuille signe={360}>
    <NuageAuFil x={214} y={22} />
    <Soleil />
    <Arbre x={44} y={252} s={2} />
    <Sol y={240} />
    <Oreilles x={366} y={187} s={1.6} tilt={4} />
    <Mur x={286} y={184} w={122} h={62} />
    <Pousse x={20} y={286} h={24} ton="rouge" />
    <Pousse x={128} y={292} h={20} ton="orange" />
    <Pousse x={262} y={294} h={20} ton="rose" />
    <Enfant ami="zaynab" x={82} y={270} s={0.98} bras="M-13 -58 L-32 -78 M13 -58 L32 -80" bouche={RIT} />
    <Enfant ami="tariq" x={142} y={264} s={0.98} bras="M-13 -58 L-28 -36 M13 -58 L32 -78" bouche={RIT} />
    <Enfant ami="karim" x={200} y={274} s={0.98} bras="M-13 -58 L-28 -92 M13 -58 L28 -92" bouche={RIT} />
    <Enfant ami="aisha" x={260} y={264} s={0.98} bras="M-13 -58 L-32 -78 M13 -58 L32 -40" bouche={RIT} rit />
    <Enfant ami="ghalib" x={318} y={272} s={0.98} bras="M-13 -58 L-32 -76 M13 -58 L30 -84" bouche={RIT} />
    <Crayon d="M194 98 a17 17 0 1 1 -0.1 0 Z" ton="rouge" w={3.6} plein="jaune" />
    <Crayon d="M178 110 Q194 122 210 110 M180 124 Q194 110 209 124" ton="rouge" w={3} />
    <Crayon d="M168 98 q-6 -9 -2 -18 M220 98 q6 -9 2 -18 M194 84 v-13" ton="orange" w={3.6} />
  </Feuille>
)

/** De dos, le nez contre le mur. Un œil regarde quand même. */
const KarimCompte = () => (
  <Feuille signe={352}>
    <Oreilles x={346} y={112} s={1.66} tilt={6} />
    <Mur x={146} y={108} w={264} h={160} />
    <Sol y={264} />
    {/* L'arbre et sa branche, qui essaie de ne pas rire. */}
    <Crayon d="M46 268 Q56 176 44 60 H2 Q12 176 -4 268 Z" ton="brun" w={4} plein />
    <Crayon d="M-10 -8 H238 Q268 6 254 30 Q240 52 214 42 Q196 66 170 52 Q144 72 116 54 Q88 76 62 60 Q28 84 -10 62 Z" ton="vert" w={4} plein />
    <Crayon d="M20 30 q8 -10 17 -1 M60 24 q8 -10 17 -1 M70 50 q8 -10 17 -1 M204 26 q8 -10 17 -1 M24 54 q8 -10 17 -1" ton="vert" w={3} />
    <Crayon d="M142 72 L136 104 h-9 M166 72 L166 104 h-9" w={7.6} />
    <Crayon d="M30 92 Q110 82 214 76 Q228 70 212 64 Q110 66 28 62 Z" ton="brun" w={3.6} plein />
    <g transform="translate(150 38) scale(1.24)">
      <Tete ami="aisha" rit bouche="M-3 10 h6" />
      <circle cx="-9" cy="6" r="4.6" fill={TONS.rouge} opacity="0.4" />
      <circle cx="9" cy="6" r="4.6" fill={TONS.rouge} opacity="0.4" />
      <Crayon d="M20 26 L3 12 M-4 9 L4 7 M-5 13 L3 12" ton="peau" w={5.4} />
    </g>
    <Crayon d="M116 60 q8 10 17 2 q8 9 17 1 q9 8 18 -1 q8 8 16 -2" ton="vert" w={5} />
    <Crayon d="M116 16 l-9 -6 M184 16 l9 -6 M112 32 h-10 M188 32 h10" ton="orange" w={3.4} />
    {/* Ses nombres, dans l'ordre où il les connaît. */}
    <Crayon d="M282 12 H380 Q393 12 393 28 Q393 44 380 44 H316 L266 108 L292 44 H282 Q269 44 269 28 Q269 12 282 12 Z" ton="gris" w={3} vide />
    <text x="331" y="35" textAnchor="middle" fontSize="19" fontFamily="var(--font-display)" fontWeight="600" fill={TONS.bleu}>
      1 2 3 10 20
    </text>
    <g transform="translate(226 272) scale(1.42)">
      <Crayon d="M-8 -28 L-9 -3 h-7 M8 -28 L9 -3 h7" ton="bleu" w={7} />
      <Crayon d="M-13 -60 L-33 -76 L-14 -98 M13 -60 L34 -74 L22 -98" ton="peau" w={6.4} />
      <Crayon d="M-13 -64 H13 L20 -27 H-20 Z" ton="rouge" w={3.4} plein />
      <Crayon d="M0 -101 a18 18 0 1 1 -0.1 0 Z" ton="peau" w={3} plein />
      <Crayon d="M4 -66 Q-14 -60 -19 -72 q-8 -5 -3 -12 q-6 -9 3 -13 q0 -9 10 -10 q5 -8 13 -3 q10 -4 13 5 q7 3 3 9 q-8 -1 -11 7 q-7 4 -5 12 q3 8 0 5 Z" w={3} plein />
      <Crayon d="M6 -85 a4 5 0 1 0 1 9" ton="peau" w={2.4} />
      <circle cx="13.6" cy="-86" r="3.4" fill={PAPIER} stroke={TONS.noir} strokeWidth="1.4" />
      <circle cx="15" cy="-86.6" r="1.7" fill={TONS.noir} />
      <Crayon d="M10 -74 Q13 -72 16 -76" w={2.2} />
    </g>
  </Feuille>
)

/** La plus grosse fleur du jardin, avec deux nattes et deux mains. */
const DeuxNattes = () => (
  <Feuille signe={48}>
    <NuageAuFil x={320} y={24} />
    <Sol y={258} />
    <Oreilles x={344} y={222} s={1.5} tilt={8} />
    <Buisson x={340} y={268} s={0.92} />
    <g transform="translate(200 270) scale(1.7)">
      <Crayon d="M-13 -20 L-13 -3 h-8 M13 -20 L13 -3 h8" w={6} />
      <Crayon d="M-14 -66 H14 L31 -20 Q0 -13 -31 -20 Z" ton="jaune" w={3} plein />
    </g>
    {[-1, 1].map((cote) => (
      <g key={cote} transform={`translate(200 128) scale(${cote} 1)`}>
        <Crayon d="M70 -14 a13 11 0 1 1 -0.1 0 Z M91 -9 a12 10.4 0 1 1 -0.1 0 Z M111 -2 a11 9.6 0 1 1 -0.1 0 Z M129 6 a10 9 0 1 1 -0.1 0 Z" w={3.4} plein />
        <Crayon d="M143 20 L157 8 L162 24 Z M143 20 L146 38 L160 34 Z" ton="rouge" w={3.4} plein />
        <Crayon d="M140 21 l14 11" w={5} />
      </g>
    ))}
    <Crayon d="M193 178 Q190 226 194 264 H207 Q205 226 206 178 Z" ton="vert" w={3.4} plein />
    <Crayon d="M194 254 Q150 258 134 222 Q176 214 194 254 Z M206 258 Q250 262 268 226 Q226 218 206 258 Z" ton="vert" w={3.4} plein />
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i} transform={`rotate(${i * 40} 200 118)`}>
        <Crayon d="M200 100 Q168 74 180 42 Q200 22 220 42 Q232 74 200 100 Z" ton={i % 2 ? 'rose' : 'rouge'} w={3.6} plein />
      </g>
    ))}
    <Crayon d="M200 88 a30 30 0 1 1 -0.1 0 Z" ton="orange" w={4} plein="jaune" />
    <Crayon d="M188 108 h0.1 M200 102 h0.1 M212 108 h0.1 M190 122 h0.1 M210 122 h0.1 M200 130 h0.1 M200 116 h0.1" ton="orange" w={6} />
    {/* Elle se tient à la tige. */}
    <Crayon d="M166 206 L190 214 M234 200 L210 206" ton="peau" w={11} />
    <Pousse x={96} y={282} h={34} ton="orange" />
    <Pousse x={262} y={290} h={24} ton="turquoise" />
  </Feuille>
)

/** Une part de pastèque, de face ; (0, 0) est le milieu de son bord droit. */
const Part = ({ x, y, s = 1, tilt = 0, mordue = false }: { x: number; y: number; s?: number; tilt?: number; mordue?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <Crayon d="M-44 0 H44 Q42 42 0 43 Q-42 42 -44 0 Z" ton="vert" w={4} plein />
    <path d="M-36 0 H36 Q34 34 0 35 Q-34 34 -36 0 Z" fill={PAPIER} />
    <Crayon d={mordue ? 'M-33 0 H-18 q4 9 10 4 q6 10 13 2 q8 6 11 -6 H33 Q31 29 0 30 Q-31 29 -33 0 Z' : 'M-33 0 H33 Q31 29 0 30 Q-31 29 -33 0 Z'} ton="rouge" w={2.6} plein />
    <Crayon d="M-20 10 v3 M-9 17 v3 M4 15 v3 M16 9 v3 M10 23 v2 M-14 23 v2" w={3.4} />
  </g>
)

/** Il croque, et les pépins disent où. */
const Pepins = () => (
  <Feuille signe={48}>
    <Soleil />
    <Sol y={244} />
    <Oreilles x={342} y={150} s={1.62} tilt={6} />
    <Buisson x={300} y={258} s={1.56} sy={1.86} />
    <KarimCrayon x={74} y={256} s={1.02} bras="M-13 -58 L-32 -44 M13 -58 L38 -30" bouche="M0 -77 a3.6 4 0 1 1 -0.1 0 Z" />
    <Crayon d="M118 232 l7 7 M112 240 l2 9" ton="orange" w={3.4} />
    {/* Ṭâriq, assis par terre, les joues pleines. */}
    <g transform="translate(276 274) scale(1.62)">
      <Crayon d="M-13 -58 L-32 -44 L-26 -62 M13 -58 L32 -44 L26 -62" ton="peau" w={6} />
      <Crayon d="M-14 -58 H14 L21 -10 H-21 Z" ton="orange" w={3.2} plein />
      <Crayon d="M-11 -10 L-34 -4 M11 -10 L34 -4" ton="brun" w={8.6} />
      <Crayon d="M-38 -2 V-12 M38 -2 V-12" w={7} />
      <g transform="translate(0 -80)">
        <Tete ami="tariq" rit bouche="M-2 11 h4" />
        <circle cx="-13" cy="6" r="5" fill={TONS.rouge} opacity="0.4" />
        <circle cx="13" cy="6" r="5" fill={TONS.rouge} opacity="0.4" />
      </g>
      <Part x={0} y={-69} s={0.72} mordue />
      <Crayon d="M-27 -62 h0.1 M27 -62 h0.1" ton="peau" w={8} />
    </g>
    <Part x={356} y={250} s={0.74} tilt={-8} />
    <path d={[[98, 282], [112, 270], [127, 279], [142, 267], [157, 277], [171, 265], [186, 275], [199, 263]].map(([x, y]) => `M${x} ${y} q3.4 -6 6.8 0 q-1 6.6 -3.4 6.6 q-3.4 0 -3.4 -6.6 Z`).join(' ')} fill={TONS.noir} />
  </Feuille>
)

/** Elle voit tout. On ne la voit pas. */
const Branche = () => (
  <Feuille signe={352}>
    <NuageAuFil x={330} y={22} />
    <Sol y={258} />
    <Oreilles x={80} y={202} s={1.6} tilt={-38} />
    <Crayon d="M72 266 Q88 190 80 96 H130 Q124 190 142 266 Z" ton="brun" w={4.4} plein />
    <Crayon d="M98 230 q-3 -24 2 -44 M116 244 q-4 -20 -1 -36 M106 170 q0 -12 3 -22" ton="brun" w={3} />
    <Crayon d="M120 122 Q214 134 330 112 Q344 116 332 124 Q220 152 124 150 Z" ton="brun" w={4} plein />
    <Crayon d="M96 116 Q38 124 24 86 Q-2 62 22 36 Q26 2 68 6 Q98 -20 136 4 Q180 -8 188 34 Q210 60 184 86 Q170 116 132 108 Q114 122 96 116 Z" ton="vert" w={4.4} plein />
    <Crayon d="M54 42 q8 -10 17 -1 M104 32 q8 -10 17 -1 M140 58 q8 -10 17 -1 M76 78 q8 -10 17 -1 M44 74 q8 -10 17 -1" ton="vert" w={3.2} />
    <Crayon d="M320 112 Q322 88 346 88 Q348 110 326 116 Z M332 120 Q356 112 368 130 Q350 144 332 124 Z M288 128 Q294 150 316 150 Q314 130 294 126 Z" ton="vert" w={3.4} plein />
    {/* Assise, les pieds dans le vide. */}
    <g transform="translate(236 134) scale(1.22)">
      <Crayon d="M-12 -46 H12 L24 -4 Q0 2 -24 -4 Z" ton="turquoise" w={3.2} plein />
      <Crayon d="M-11 -2 L-14 26 h-8 M9 -2 L9 26 h-8" w={7} />
      <Crayon d="M12 -40 L30 -18" ton="peau" w={6} />
      <g transform="translate(0 -65)">
        <Tete ami="aisha" regard={[1, 4]} bouche="M-6 7 Q0 13 6 7" />
      </g>
      <Crayon d="M-13 -40 L-27 -34 L-7 -53" ton="peau" w={5.6} />
    </g>
    <Crayon d="M196 44 l-10 -7 M208 28 l-5 -11 M264 28 l5 -11 M276 44 l10 -7" ton="orange" w={3.6} />
    <KarimCrayon x={296} y={276} s={0.96} bras="M-13 -58 L-30 -38 M13 -58 L33 -66 L17 -92" bouche="M-5 -75 h10" />
    <Crayon d="M254 250 h-16 M258 264 h-22" ton="gris" w={3.4} />
  </Feuille>
)

/** Une casquette posée par terre. */
export const Casquette = ({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <Crayon d="M-26 0 Q-29 -32 0 -34 Q29 -32 26 0 Q0 8 -26 0 Z" ton="rouge" w={3.4} plein />
    <Crayon d="M-1 -33 Q-7 -16 -5 3 M-24 -6 Q0 2 25 -6" ton="rouge" w={2.4} />
    <Crayon d="M16 1 Q44 -8 54 5 Q36 14 8 5 Z" ton="rouge" w={3.2} plein />
    <Crayon d="M0 -35 h0.1" ton="rouge" w={7} />
  </g>
)

/** Vu de derrière le mur : cinq curieux se penchent, dont un que l'on ne compte pas. */
const CasquetteSeule = () => (
  <Feuille signe={350}>
    <Soleil />
    <NuageAuFil x={150} y={14} />
    <Oreilles x={204} y={160} s={1.72} />
    {(
      [
        ['karim', 56, 128],
        ['zaynab', 136, 136],
        ['tariq', 272, 134],
        ['aisha', 346, 130],
      ] as const
    ).map(([ami, x, y]) => (
      <g key={ami} transform={`translate(${x} ${y}) scale(1.46)`}>
        <Crayon d="M-13 18 H13 L18 40 H-18 Z" ton={HABITS[ami]} w={3} plein />
        <Tete ami={ami} regard={[x < 200 ? 2 : -2, 4]} bouche={OH} />
      </g>
    ))}
    <Mur x={-6} y={164} w={412} h={62} />
    <Crayon d="M28 162 h11 M74 162 h11 M106 162 h11 M156 162 h11 M242 162 h11 M292 162 h11 M316 162 h11 M366 162 h11" ton="peau" w={11} />
    <Sol y={222} />
    <Casquette x={192} y={272} s={1.2} tilt={-4} />
    <Crayon d="M148 248 l-12 -8 M162 232 l-5 -12 M236 248 l12 -8 M222 232 l5 -12" ton="orange" w={4} />
  </Feuille>
)

export const PHOTOS_08 = { tousdehors: TousDehors, karimcompte: KarimCompte, deuxnattes: DeuxNattes, pepins: Pepins, branche: Branche, casquette: CasquetteSeule } satisfies Record<string, () => ReactNode>

/* ---------- Les pas dans l'herbe (400 × 300) et la couverture (800 × 450) ---------- */

/** Une semelle en creux, qui avance vers le haut. */
const Semelle = ({ x, y, tilt, s }: { x: number; y: number; tilt: number; s: number }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1 0.8) rotate(${tilt.toFixed(1)}) scale(${s.toFixed(2)})`}>
    <path d="M0 -13 Q7 -13 7 -4 Q7 1 5 4 H-5 Q-7 1 -7 -4 Q-7 -13 0 -13 Z M-5 7 H5 Q6 14 0 14 Q-6 14 -5 7 Z" fill="#c2e8ac" transform="translate(1 1.6)" />
    <path d="M0 -13 Q7 -13 7 -4 Q7 1 5 4 H-5 Q-7 1 -7 -4 Q-7 -13 0 -13 Z M-5 7 H5 Q6 14 0 14 Q-6 14 -5 7 Z" fill="#5f9f50" />
  </g>
)

/** Le chemin des pas, de la casquette jusqu'au coin qui manque ; ils rapetissent en s'éloignant. */
const chemin = (t: number, ecart: number, taille: number) => {
  const p = [
    [116, 200],
    [160, 306],
    [330, 282],
    [252, 104],
  ] as const
  const u = 1 - t
  const sur = (k: 0 | 1) => u ** 3 * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t ** 3 * p[3][k]
  const vers = (k: 0 | 1) => 3 * u * u * (p[1][k] - p[0][k]) + 6 * u * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k])
  const angle = Math.atan2(vers(1), vers(0))
  const loin = 0.34 + (sur(1) - 96) / 250
  return { x: sur(0) - Math.sin(angle) * ecart * loin, y: sur(1) + Math.cos(angle) * ecart * loin, tilt: (angle * 180) / Math.PI + 90, s: taille * loin }
}

/** Le coin mordu de la grille : là où c'est noir, il n'y a plus rien. */
const Morsure = ({ id, x, y, s = 1, flip = false }: { id: string; x: number; y: number; s?: number; flip?: boolean }) => (
  <mask id={id} maskUnits="userSpaceOnUse" x="-50" y="-50" width="900" height="560">
    <path d="M-50 -50 H850 V510 H-50 Z" fill="#fff" />
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="#000">
      <circle cx="6" cy="4" r="22" />
      <circle cx="-17" cy="-2" r="11" />
      <circle cx="-10" cy="-18" r="11" />
      <circle cx="8" cy="-24" r="11" />
    </g>
  </mask>
)

const BARRES = Array.from({ length: 8 }, (_, i) => 236 + i * 21.4)

/** Le jardin vu de derrière le petit mur : l'herbe est en papier, la table commence après la grille, et quelqu'un a marché là. Plusieurs, même. */
export const Pas = () => (
  <>
    <path d="M0 0 H400 V110 H0 Z" fill="#c98d52" />
    <path d="M0 44 H400" stroke="#b0733b" strokeWidth="3" />
    <path d="M-10 92 H410 V310 H-10 Z" fill="#8ecb79" stroke="#fffdf6" strokeWidth="7" />
    <path d="M-10 132 L410 146 M-10 188 L410 206 M-10 252 L410 274" stroke="#99d386" strokeWidth="15" />
    {/* Le petit mur, plié debout, et la casquette derrière. */}
    <path d="M16 148 H176 L188 160 H26 Z" fill="#000" opacity="0.14" />
    <path d="M10 70 H172 V150 H10 Z" fill="#e08a4e" stroke="#fffdf6" strokeWidth="4" strokeLinejoin="round" />
    <path d="M12 90 H170 M12 110 H170 M12 130 H170 M50 72 V90 M90 72 V90 M130 72 V90 M30 90 V110 M70 90 V110 M110 90 V110 M150 90 V110 M50 110 V130 M90 110 V130 M130 110 V130 M30 130 V148 M70 130 V148 M110 130 V148 M150 130 V148" stroke="#fbe3c4" strokeWidth="2.6" />
    <g transform="translate(58 186) rotate(-5) scale(1.12)">
      <ellipse cx="8" cy="4" rx="38" ry="6" fill="#000" opacity="0.16" />
      <path d="M-25 0 Q-28 -32 0 -34 Q28 -32 25 0 Q0 8 -25 0 Z" fill="#e2453a" />
      <path d="M-25 0 Q-28 -32 0 -34 Q-14 -18 -10 4 Z" fill="#ee6a5a" />
      <path d="M12 2 Q42 -8 52 5 Q34 14 6 5 Z" fill="#b9322a" />
      <circle cy="-34" r="3.4" fill="#b9322a" />
    </g>
    {Array.from({ length: 10 }, (_, i) => (
      <Semelle key={i} {...chemin(0.08 + i * 0.096, -24 + (i % 2 ? 8 : -8), 1)} />
    ))}
    {Array.from({ length: 8 }, (_, i) => (
      <Semelle key={i} {...chemin(0.05 + i * 0.128, 20 + (i % 2 ? 11 : -11), 1.56)} />
    ))}
    {/* La grille, vue de l'intérieur : la pancarte est de l'autre côté, et le coin qui manque aussi. */}
    <path d="M276 134 H400 V144 H288 Z" fill="#000" opacity="0.13" />
    <Morsure id="pas-morsure" x={236} y={136} s={1.36} flip />
    <path d="M250 58 H410 V92 H250 Z" fill="#fffdf4" />
    <g mask="url(#pas-morsure)">
      <path d={BARRES.map((x) => `M${x} 28 V136`).join(' ')} stroke="#1f9361" strokeWidth="8.4" strokeLinecap="round" />
      <path d="M228 46 H410 M228 118 H410" stroke="#1f9361" strokeWidth="9.6" strokeLinecap="round" />
      <path d={BARRES.map((x) => `M${x} 8 l8 16 h-16 Z`).join(' ')} fill="#1f9361" />
    </g>
    {/* Le doigt de Yûsuf, qui sent les creux. */}
    <g transform="translate(-26 46)">
      <path d="M60 320 L96 262" stroke="#4f9fd0" strokeWidth="52" strokeLinecap="round" />
      <path d="M78 300 L112 246" stroke="#f2c29b" strokeWidth="40" strokeLinecap="round" />
      <path d="M108 254 L139 206" stroke="#e0a77c" strokeWidth="21" strokeLinecap="round" />
      <path d="M108 254 L138.6 206.6" stroke="#f2c29b" strokeWidth="18" strokeLinecap="round" />
      <path d="M136 198 q7 1 8 8" stroke="#fde3cd" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M118 262 Q132 262 130 248 M108 272 Q124 276 126 262" stroke="#e0a77c" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </g>
  </>
)

/** Une bande de papier, avec sa phrase. */
const Bande = ({ x, y, tilt, w, children }: { x: number; y: number; tilt: number; w: number; children: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d={`M${-w / 2} -15 H${w / 2} V15 H${-w / 2} Z`} fill="#000" opacity="0.14" transform="translate(3 4)" />
    <path d={`M${-w / 2} -15 H${w / 2} V15 H${-w / 2} Z`} fill="#fffdf4" stroke="#e3cfa6" strokeWidth="1.6" />
    <Trait x={0} y={8} size={22}>
      {children}
    </Trait>
  </g>
)

/** La lettre de Bilâl, encore pliée. */
const Lettre = () => (
  <g transform="rotate(-10)">
    <path d="M-21 -32 H21 V4 H-21 Z" fill="#fffdf4" stroke="#e3cfa6" strokeWidth="1.4" />
    <path d="M-21 -14 H21" stroke="#e3cfa6" strokeWidth="1.4" />
    <path d="M-14 -25 H14 M-14 -20 H8" stroke="#8a7a6a" strokeWidth="1.8" strokeLinecap="round" />
  </g>
)

const BARREAUX = Array.from({ length: 13 }, (_, i) => 272 + i * 21.4)

/** Le jardin déplié sur la table, sa grille fermée, et Yûsuf le menton au ras de la table. */
export const Papier = () => (
  <>
    <Chambre />
    <Personnage look={FIGURES.yusuf} x={142} y={536} s={1.62} face="surpris" />
    <Personnage look={FIGURES.layla} x={664} y={452} s={1.54} left="leve" face="rire" holdLeft={<Lettre />} />
    <path d="M0 344 H800 V462 H0 Z" fill="#c98d52" />
    <path d="M0 344 H800 V356 H0 Z" fill="#dda66c" />
    <path d="M0 408 H800" stroke="#b0733b" strokeWidth="4" />
    <path d="M100 347 h0.1 M184 347 h0.1" stroke={FIGURES.yusuf.skin} strokeWidth="19" strokeLinecap="round" />
    {/* La carte : une moitié debout, l'autre à plat. */}
    <path d="M250 412 L276 356 H548 L568 412 Z" fill="#000" opacity="0.15" transform="translate(4 4)" />
    <path d="M264 112 H540 V362 H264 Z" fill="#fffdf6" />
    <path d="M272 120 H532 V356 H272 Z" fill="#bfe6f6" />
    <path d="M272 296 Q340 254 408 288 T532 276 V356 H272 Z" fill="#b5dfa0" />
    <path d="M272 330 Q360 296 440 322 T532 316 V356 H272 Z" fill="#9ad288" />
    <path d="M250 406 L264 360 H540 L554 406 Z" fill="#8ecb79" stroke="#fffdf6" strokeWidth="6" strokeLinejoin="round" />
    {/* Le nuage, au bout de son fil. */}
    <path d="M420 104 V148" stroke="#8a7a6a" strokeWidth="2" />
    <path d="M394 176 q-16 -1 -14 -15 q3 -12 17 -9 q7 -14 23 -8 q15 -5 19 8 q17 -2 16 12 q-2 12 -18 12 Z" fill="#fff" stroke="#dbe9f0" strokeWidth="2" />
    {/* L'arbre, la grosse fleur et le petit mur, découpés, avec leur bord blanc. */}
    <g strokeLinejoin="round">
      <path d="M306 366 L312 268 H332 L340 366 Z" fill="#9a6236" stroke="#fffdf6" strokeWidth="4" />
      <path d="M322 284 Q278 288 280 250 Q264 222 292 204 Q296 172 328 180 Q362 172 366 206 Q388 226 370 252 Q366 288 322 284 Z" fill="#4fb36a" stroke="#fffdf6" strokeWidth="4" />
      <path d="M298 220 q8 -14 22 -12 M296 250 q3 -9 13 -10 M338 232 q9 -4 15 4" stroke="#a5dca0" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M480 368 Q476 320 482 268" stroke="#fffdf6" strokeWidth="13" fill="none" />
      <path d="M480 368 Q476 320 482 268" stroke="#3f8f46" strokeWidth="7" fill="none" />
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="484" cy="204" rx="17" ry="25" fill={i % 2 ? '#f0679e' : '#f684b1'} stroke="#fffdf6" strokeWidth="3.4" transform={`rotate(${i * 45} 484 240)`} />
      ))}
      <circle cx="484" cy="240" r="19" fill="#ffd166" stroke="#fffdf6" strokeWidth="3" />
      <path d="M364 250 H456 V340 H364 Z" fill="#e08a4e" stroke="#fffdf6" strokeWidth="4" />
      <path d="M366 266 H454 M366 282 H454 M366 298 H454 M366 314 H454 M396 252 V266 M426 252 V266 M381 266 V282 M411 266 V282 M441 266 V282 M396 282 V298 M426 282 V298 M381 298 V314 M411 298 V314 M441 298 V314" stroke="#fbe3c4" strokeWidth="2.4" />
    </g>
    {/* La grille, sa phrase, et le coin que quelqu'un a mangé. */}
    <Morsure id="papier-morsure" x={536} y={404} s={1.62} />
    <g mask="url(#papier-morsure)">
      <path d={BARREAUX.map((x) => `M${x} 310 V404`).join(' ')} stroke="#1f9361" strokeWidth="7" strokeLinecap="round" />
      <path d={BARREAUX.map((x) => `M${x} 294 l6.4 13 h-12.8 Z`).join(' ')} fill="#1f9361" />
      <path d="M264 318 H538 M264 390 H538" stroke="#1f9361" strokeWidth="8" strokeLinecap="round" />
      <path d="M266 326 H536 V371 H266 Z" fill="#14704a" />
      <path d="M269 329 H533 V368 H269 Z" fill="#fffdf4" />
    </g>
    <Trait x={400} y={358} size={28}>
      يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ
    </Trait>
    {/* La petite clé qui fait joli, et la chose violette. */}
    <path d="M252 318 H264 M252 318 V340" stroke="#8a7a6a" strokeWidth="2" fill="none" />
    <path d="M252 340 a7 7 0 1 1 -0.1 0 Z M252 354 V374 M252 366 h7 M252 373 h7" stroke="#d9a03c" strokeWidth="4" fill="none" strokeLinecap="round" />
    <g transform="translate(300 408) scale(1.05)">
      <path d="M0 -24 q0 -7 5 -9" stroke="#7a5230" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="-9" cy="-17" r="7" fill="#8f5cb3" />
      <circle cx="3" cy="-19" r="7" fill="#7c4a9e" />
      <circle cx="12" cy="-13" r="7" fill="#8f5cb3" />
      <circle cx="-4" cy="-8" r="7" fill="#7c4a9e" />
      <circle cx="7" cy="-5" r="7" fill="#7c4a9e" />
      <circle cx="1" cy="1" r="6.4" fill="#8f5cb3" />
    </g>
    <Bande x={104} y={384} tilt={-4} w={132}>
      كَرِيمٌ يَعُدُّ
    </Bande>
    <Bande x={130} y={428} tilt={2} w={196}>
      زَيْنَبُ خَلْفَ الزَّهْرَةِ
    </Bande>
    <Bande x={384} y={430} tilt={-1} w={208}>
      طَارِقٌ يَأْكُلُ بِطِّيخًا
    </Bande>
    <Bande x={634} y={426} tilt={-3} w={208}>
      عَائِشَةُ عَلَى الشَّجَرَةِ
    </Bande>
    <Bande x={694} y={382} tilt={4} w={128}>
      غَابَ غَالِبٌ
    </Bande>
  </>
)
