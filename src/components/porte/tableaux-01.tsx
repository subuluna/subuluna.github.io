/** Les dessins de la porte 1 : le grenier et sa petite porte bleue, le bateau du bâʾ et tout ce qui l'entoure, les étiquettes. */
import type { ReactNode } from 'react'
import { FIGURES, Personnage } from '../livre/personnages'
import { Carnet } from '../livre/personnages'
import { ENCRE, Trait } from './pieces'

const BLEU = '#4f9fd0'
const NUIT = '#1f4e79'

/** Une étiquette jaunie, autour de (0, 0). */
export const Etiquette = ({ x, y, tilt = 0, s = 1, children }: { x: number; y: number; tilt?: number; s?: number; children: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M-44 -29 H44 V27 H-44 Z" fill="#000" opacity="0.15" transform="translate(3 4)" />
    <path d="M-44 -29 H44 V27 H-44 Z" fill="#fff1c9" stroke="#e0c88f" strokeWidth="2" />
    <path d="M-14 -37 H14 V-26 H-14 Z" fill="#fff" opacity="0.75" />
    <Trait x={0} y={11} size={32}>
      {children}
    </Trait>
  </g>
)

/* ---------- Les repères (320 × 240) ---------- */

const MER = '#bfe3f5'
const Mer = ({ y = 168 }: { y?: number }) => (
  <>
    <path data-plein="" d="M-400 -10 H720 V250 H-400 Z" fill="#eaf6fb" />
    <path data-plein="" d={`M-400 ${y} H720 V250 H-400 Z`} fill={MER} />
    <path d={Array.from({ length: 9 }, (_, i) => `M${-6 + i * 38} ${y + 6} q9 -8 19 0 q9 8 19 0`).join(' ')} stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

/** La coque, vue de côté, largeur 100 autour de (0, 0) : elle suit la courbe du bâʾ. */
const Coque = ({ x, y, s = 1, children }: { x: number; y: number; s?: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-52 -14 Q-46 20 -20 22 H20 Q46 20 52 -14 Q0 2 -52 -14 Z" fill="#e2674a" />
    <path d="M-47 0 Q-38 21 -20 22 H20 Q38 21 47 0 Q0 13 -47 0 Z" fill="#b34a32" />
    {children}
  </g>
)

const Mouette = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-22 6 Q-12 -12 0 0 Q12 -12 22 -10" stroke="#5a6f86" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="2" cy="-1" r="4.5" fill="#5a6f86" />
  </g>
)
const Poisson = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(-14) scale(${s})`}>
    <path d="M-20 0 Q-4 -13 14 0 Q-4 13 -20 0 Z M12 0 L26 -9 V9 Z" fill="#f59e42" />
    <circle cx="-11" cy="-2" r="2.2" fill={ENCRE} />
  </g>
)
const Fumee = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-14 16 Q2 14 8 2 Q12 -10 2 -12 Q-8 -12 -5 -2 Q-1 6 14 2" stroke="#8d8a92" strokeWidth="6" fill="none" strokeLinecap="round" />

export const Fleche = ({ d }: { d: string }) => <path d={d} stroke="#f97316" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />

/** Le doigt part de la droite. */
const Sens = () => (
  <>
    <path data-plein="" d="M-400 -10 H720 V250 H-400 Z" fill={BLEU} />
    <path d="M20 -10 V250 M120 -10 V250 M220 -10 V250 M320 -10 V250" stroke="#3a86b8" strokeWidth="4" />
    <Etiquette x={160} y={108} tilt={-3} s={2.3}>
      بَابٌ
    </Etiquette>
    <Fleche d="M246 192 H84 M102 178 L82 192 L102 206" />
    <circle cx="258" cy="192" r="11" fill="#fff" stroke="#f97316" strokeWidth="6" />
  </>
)

/** Le vrai tracé du ب, posé sur la coque ; son point est l'ancre. */
const Bateau = () => (
  <>
    <Mer y={118} />
    <path d="M160 116 V26" stroke="#8a4b22" strokeWidth="7" strokeLinecap="round" />
    <path d="M168 34 Q212 58 216 92 H168 Z" fill="#fffaf0" stroke="#e8d6b4" strokeWidth="2.4" />
    <path d="M160 20 L130 31 L160 42 Z" fill="#ffd166" />
    <path d="M94 88 Q160 118 232 92 V126 H140 Q98 124 94 88 Z" fill="#e2674a" />
    <path d="M160 158 V190" stroke="#8a5a2e" strokeWidth="4" strokeDasharray="7 5" />
    <Trait x={160} y={142} size={210}>
      ب
    </Trait>
  </>
)

const Trois = ({ double = false }: { double?: boolean }) => {
  const d = double ? 9 : 0
  return (
    <>
      <Mer y={154} />
      {[268, 160, 52].map((x) => (
        <Coque key={x} x={x} y={148} s={0.84} />
      ))}
      <Mouette x={268} y={98 - d} s={0.8} />
      {double && <Mouette x={268} y={101 + d} s={0.8} />}
      <Poisson x={160} y={191 - d} s={0.85} />
      {double && <Poisson x={160} y={193 + d} s={0.85} />}
      <path d="M46 136 V118 H60 V136 Z" fill="#46556e" />
      <Fumee x={double ? 40 : 56} y={96} s={0.8} />
      {double && <Fumee x={72} y={90} s={0.8} />}
      {([[268, double ? 'بً' : 'بَ'], [160, double ? 'بٍ' : 'بِ'], [52, double ? 'بٌ' : 'بُ']] as const).map(([x, text]) => (
        <text key={x} x={x} y={62} textAnchor="middle" fontSize="32" fontFamily="Amiri" fill={ENCRE}>
          {text}
        </text>
      ))}
    </>
  )
}
const Flotte = () => <Trois />
const Flottes = () => <Trois double />

/** Un élastique : court, puis tiré. */
const Elastique = () => (
  <>
    {[
      { y: 70, x: 128, w: 64, text: 'بَ' },
      { y: 170, x: 42, w: 236, text: 'بَا' },
    ].map(({ y, x, w, text }) => (
      <g key={text}>
        <rect x={x} y={y - 38} width={w} height="76" rx="34" fill="none" stroke="#e11d74" strokeWidth={w > 100 ? 8 : 13} />
        <Trait x={x + w / 2} y={y + 16} size={56}>
          {text}
        </Trait>
      </g>
    ))}
    <g fill="#f2c29b" stroke="#cf9068" strokeWidth="2.4">
      <rect x="22" y="150" width="34" height="44" rx="16" />
      <rect x="264" y="150" width="34" height="44" rx="16" />
    </g>
    <Fleche d="M62 122 H22 M34 111 L21 122 L34 133 M258 122 H298 M286 111 L299 122 L286 133" />
  </>
)

/** Trois bâʾ attachés : la remorque du début, celle du milieu, et la coque entière au bout. */
const Remorque = () => (
  <>
    <Mer y={150} />
    <Trait x={160} y={140} size={118}>
      ببب
    </Trait>
    <Trait x={272} y={52} size={36} fill="#5a6f86">
      بـ
    </Trait>
    <Trait x={186} y={52} size={36} fill="#5a6f86">
      ـبـ
    </Trait>
    <Trait x={84} y={52} size={36} fill="#5a6f86">
      ـب
    </Trait>
  </>
)

export const MEMOS_01 = { etiquette: Sens, bateau: Bateau, flotte: Flotte, elastique: Elastique, flottes: Flottes, remorque: Remorque }

/* ---------- Les étiquettes retournées (400 × 300) ---------- */

/** Le dessin d'enfant : un grand bonhomme à moustache. */
export const Bonhomme = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#fffdf4" />
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6">
      <circle cx="318" cy="56" r="26" stroke="#f5b73c" />
      <path d="M318 14 V4 M360 56 H372 M348 26 L358 16 M288 26 L278 16 M348 86 L358 96" stroke="#f5b73c" />
      <path d="M14 270 Q110 256 200 268 T388 264" stroke="#4caf72" />
      <circle cx="176" cy="92" r="52" stroke={ENCRE} fill="#fdf0e2" />
      <path d="M130 66 Q150 30 176 42 Q206 28 224 68" stroke="#4a2f1c" />
      <path d="M176 104 Q150 88 128 112 Q152 124 176 108 Q200 124 224 112 Q202 88 176 104 Z" stroke="#4a2f1c" fill="#6b4a2f" />
      <path d="M160 128 Q176 138 192 128" stroke="#e2674a" />
      <path d="M140 146 L126 226 H228 L212 146 Z" stroke="#4f9fd0" fill="#cfe7f5" />
      <path d="M136 164 L76 190 M216 164 L282 136 M152 228 V264 H138 M202 228 V264 H218" stroke={ENCRE} />
      <path d="M282 136 l12 -12 M282 136 l16 0 M282 136 l10 11 M76 190 l-13 -6 M76 190 l-14 6 M76 190 l-6 13" stroke={ENCRE} />
    </g>
    <circle cx="156" cy="82" r="5.5" fill={ENCRE} />
    <circle cx="196" cy="82" r="5.5" fill={ENCRE} />
  </>
)

/** La petite porte bleue ; (x, y) est le milieu de son seuil, 150 de large pour s = 1. */
const PetitePorte = ({ x, y, s = 1, envers = false, children }: { x: number; y: number; s?: number; envers?: boolean; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-86 0 V-150 a86 78 0 0 1 172 0 V0 Z" fill={envers ? '#8a4b22' : NUIT} />
    <path d="M-74 0 V-148 a74 67 0 0 1 148 0 V0 Z" fill={envers ? '#c8935a' : BLEU} />
    <path d="M-37 -204 V0 M0 -214 V0 M37 -204 V0" stroke={envers ? '#a87340' : '#3a86b8'} strokeWidth="4" />
    <path d="M-74 -138 H74 M-74 -30 H74" stroke={envers ? '#8a4b22' : NUIT} strokeWidth="10" />
    <circle cx={envers ? -56 : 56} cy="-84" r="8" fill="#ffd166" />
    {children}
  </g>
)

const Planches = ({ w, h, fill = '#d9b27c', line = '#c49a62' }: { w: number; h: number; fill?: string; line?: string }) => (
  <>
    <path d={`M0 0 H${w} V${h} H0 Z`} fill={fill} />
    <path d={Array.from({ length: Math.ceil(h / 44) }, (_, i) => `M0 ${i * 44 + 30} H${w}`).join(' ')} stroke={line} strokeWidth="4" />
  </>
)

const PhotoPetitePorte = () => (
  <>
    <Planches w={400} h={300} />
    <path d="M0 262 H400 V300 H0 Z" fill="#a8703a" />
    <PetitePorte x={200} y={264} s={1.08}>
      <Etiquette x={0} y={-88} tilt={-3} s={1.06}>
        بَابٌ
      </Etiquette>
    </PetitePorte>
  </>
)

/** Vue de la cabane : la porte grande ouverte, son envers en bois clair, et la lampe. */
const PhotoEnvers = () => (
  <>
    <Planches w={400} h={300} fill="#8a6a4c" line="#775839" />
    <path d="M0 262 H400 V300 H0 Z" fill="#6b4a2f" />
    <circle cx="66" cy="112" r="96" fill="#ffe08a" opacity="0.28" />
    <path d="M66 0 V84" stroke="#46556e" strokeWidth="4" />
    <path d="M40 112 L52 82 H80 L92 112 Z" fill="#e2674a" />
    <circle cx="66" cy="116" r="11" fill="#fff3c4" />
    <PetitePorte x={236} y={264} s={1.08} envers>
      <Etiquette x={4} y={-84} tilt={4} s={1.06}>
        بَابِي
      </Etiquette>
    </PetitePorte>
    <path d="M18 262 h84 v-12 h-80 v-12 h76 v-12 h-70 v-12 h62" fill="none" stroke="#ffd98a" strokeWidth="9" strokeLinejoin="round" />
    <path d="M22 250 h76 M28 226 h66" stroke="#4caf72" strokeWidth="7" />
  </>
)

export const PHOTOS_01 = { bonhomme: Bonhomme, petiteporte: PhotoPetitePorte, envers: PhotoEnvers }

/** La maison en carton de Papa, posée vers y = 266 : 300 de large. */
export const MaisonCarton = () => (
  <>
    <path d="M84 122 H320 V262 H84 Z" fill="#dcb380" />
    <path d="M320 122 L346 108 V242 L320 262 Z" fill="#b98a58" />
    <path d="M66 126 L112 46 H300 L364 108 L338 126 Z" fill="#d9483b" />
    <path d="M66 126 L112 46 H124 L86 126 Z" fill="#b8352b" />
    <path d="M108 154 h48 v42 h-48 z M248 154 h48 v42 h-48 z" fill="#5b4632" />
    <path d="M132 154 v42 M108 175 h48 M272 154 v42 M248 175 h48" stroke="#dcb380" strokeWidth="5" />
    <path d="M178 262 V200 a24 24 0 0 1 48 0 V262 Z" fill="#5b4632" />
    <path d="M226 262 V198 L248 208 V270 Z" fill="#c8935a" />
  </>
)

/** La trouvaille : une boîte à chaussures devenue maison. */
export const Carton = () => (
  <>
    <Planches w={400} h={300} fill="#b98a58" line="#a87848" />
    <path d="M0 214 L60 196 H340 L400 214 V300 H0 Z" fill="#c9573f" />
    <path d="M14 232 H386 M8 282 H392" stroke="#ffd98a" strokeWidth="5" strokeDasharray="14 9" />
    <ellipse cx="204" cy="264" rx="138" ry="11" fill="#000" opacity="0.18" />
    <MaisonCarton />
    <Etiquette x={206} y={90} tilt={-4} s={0.98}>
      دَارٌ
    </Etiquette>
  </>
)

/* ---------- La couverture (800 × 450) ---------- */

/** Dimanche au grenier : le toit en pente, la pluie à la lucarne, la petite porte, son panneau et ses étiquettes. */
export const Grenier = () => (
  <>
    <path d="M0 0 H800 V450 H0 Z" fill="#7a5638" />
    <path d="M0 210 L250 0 H560 L800 200 V380 H0 Z" fill="#d9b27c" />
    <path d="M70 380 V151 M150 380 V84 M230 380 V17 M310 380 V0 M390 380 V0 M470 380 V0 M550 380 V0 M630 380 V58 M710 380 V125" stroke="#c49a62" strokeWidth="5" />
    <path d="M-10 222 L254 0 M556 -4 L810 208" stroke="#5e3f26" strokeWidth="22" />
    <path d="M0 372 H800 V450 H0 Z" fill="#a8703a" />
    <path d="M0 398 H800 M0 426 H800 M180 372 V398 M460 398 V426 M640 372 V398 M300 426 V450" stroke="#8a5a2e" strokeWidth="4" />
    <path d="M98 128 L176 62 L212 104 L134 170 Z" fill="#fff" />
    <path d="M110 130 L174 76 L200 106 L136 158 Z" fill="#8fa9bd" />
    <path d="M132 124 l-5 14 M152 106 l-5 14 M172 92 l-5 14 M160 124 l-5 14 M182 106 l-5 14 M142 142 l-3 8" stroke="#dcebf5" strokeWidth="3.4" strokeLinecap="round" />
    {/* Le vieux vélo, sans ses roues. */}
    <g fill="none" stroke="#4a8a6a" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M46 344 L92 270 H146 L108 344 Z M92 270 L84 250 M146 270 L166 344 M146 270 L140 240" />
      <path d="M72 250 H96 M126 238 q18 -8 28 8" stroke="#46556e" />
    </g>
    <path d="M34 344 H180 V372 H34 Z" fill="#8a5a2e" />
    <path d="M34 344 H180 V352 H34 Z" fill="#a8703a" />
    {/* La lampe sans ampoule, et les valises. */}
    <path d="M730 372 V262" stroke="#46556e" strokeWidth="7" />
    <path d="M702 262 L716 214 H746 L760 262 Z" fill="#ffd98a" />
    <path d="M702 368 H760 V376 H702 Z" fill="#46556e" />
    <path d="M590 316 H702 V376 H590 Z" fill="#b34a32" />
    <path d="M600 274 H694 V316 H600 Z" fill="#0b7a79" />
    <path d="M614 316 V376 M678 316 V376 M620 274 V316 M674 274 V316" stroke="#ffd98a" strokeWidth="6" />
    <path d="M632 274 q0 -14 15 -14 q15 0 15 14" stroke="#075655" strokeWidth="6" fill="none" />
    <PetitePorte x={398} y={378} s={1.12}>
      <path d="M-34 -206 L0 -232 L34 -206" stroke="#5e3f26" strokeWidth="4" fill="none" />
      <g transform="translate(0 -176) rotate(-5)">
        <path d="M-66 -30 H66 V24 H-66 Z" fill="#f1d5a2" stroke="#b98a58" strokeWidth="3" />
        <text textAnchor="middle" y="-9" fontSize="17" fontFamily="var(--font-display)" fontWeight="700" fill="#b8352b">
          DÉFENSE
        </text>
        <text textAnchor="middle" y="6" fontSize="13" fontFamily="var(--font-display)" fontWeight="600" fill={ENCRE}>
          d’entrer
        </text>
        <text textAnchor="middle" y="19" fontSize="11.5" fontFamily="var(--font-display)" fontWeight="600" fill={ENCRE}>
          sans savoir lire
        </text>
      </g>
      <Etiquette x={0} y={-90} tilt={3} s={0.96}>
        بَابٌ
      </Etiquette>
    </PetitePorte>
    {/* Le dessin d'enfant, et son étiquette. */}
    <g transform="translate(518 118) rotate(4)">
      <path d="M0 0 H92 V69 H0 Z" fill="#000" opacity="0.15" transform="translate(4 5)" />
      <g transform="scale(0.23)">
        <Bonhomme />
      </g>
      <circle cx="46" cy="3" r="4" fill="#e11d74" />
    </g>
    <Etiquette x={562} y={216} tilt={-3} s={0.8}>
      بَابَا
    </Etiquette>
    <Personnage look={FIGURES.yusuf} x={254} y={440} s={1.42} left="tendu" face="surpris" />
    <Personnage look={FIGURES.layla} x={654} y={442} s={1.42} right="offre" face="rire" hold={<Carnet />} />
  </>
)
