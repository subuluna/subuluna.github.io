/** La deuxième partie, « Le quartier » : la même rue de jour, ses maisons et ses habitants, pour les chapitres 11 à 17. */
import type { ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Vue } from './decors-01'
import { Horizon, Robe } from './decors-03'
import { Matin } from './decors-05'
import { Aube } from './objets-12'

/** Une maison de jour. (x, y) : le coin de son toit. */
export const Maison = ({ x, y, w, h, ton, porte = '#1f8a72', fenetres = 2, ouverte = false }: { x: number; y: number; w: number; h: number; ton: string; porte?: string; fenetres?: number; ouverte?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} fill={ton} />
    <rect x={w * 0.72} width={w * 0.28} height={h} fill="#3a2414" opacity="0.07" />
    <rect x="-7" y="-10" width={w + 14} height="17" rx="4" fill={ton} />
    <rect x="-7" y="-10" width={w + 14} height="17" rx="4" fill="#3a2414" opacity="0.16" />
    <rect x="-7" y="-10" width={w + 14} height="6" rx="3" fill="#fff" opacity="0.5" />
    {Array.from({ length: fenetres }, (_, i) => (
      <g key={i} transform={`translate(${((i + 1) * w) / (fenetres + 1)} 42)`}>
        <path d="M-18 46 V6 a18 18 0 0 1 36 0 V46 Z" fill="#fff8ea" />
        <path d="M-12 41 V7 a12 12 0 0 1 24 0 V41 Z" fill="#7fc3e2" />
        <path d="M-12 41 V7 a12 12 0 0 1 7 -11 V41 Z" fill="#fff" opacity="0.4" />
        <path d="M0 -5 V41 M-12 18 H12" stroke="#fff8ea" strokeWidth="2.6" />
        <rect x="-21" y="44" width="42" height="6" rx="2" fill="#c9803f" />
      </g>
    ))}
    <g transform={`translate(${w / 2} ${h})`}>
      <path d="M-36 0 V-84 a36 36 0 0 1 72 0 V0 Z" fill="#8b4a22" />
      <path d="M-29 0 V-82 a29 29 0 0 1 58 0 V0 Z" fill={ouverte ? '#ffe9b8' : porte} />
      {ouverte ? (
        <path d="M-29 0 V-82 a29 29 0 0 1 12 -24 L-46 -92 V8 Z" fill={porte} />
      ) : (
        <>
          <path d="M0 -110 V0 M-29 -60 H29 M-29 -28 H29" stroke="#000" strokeWidth="2" opacity="0.18" />
          <circle cx="8" cy="-46" r="4" fill="#ffcf70" />
        </>
      )}
    </g>
  </g>
)

/** La rue, le matin. `y` : le bord du trottoir. */
export const Rue = ({ y = 376, children }: { y?: number; children: ReactNode }) => (
  <>
    <Matin />
    <rect y={y} width="800" height={450 - y} fill="#e3bd87" />
    <rect y={y} width="800" height="11" fill="#f7e0b8" />
    <path d={`M0 ${y + 12} H800`} stroke="#a9794a" strokeWidth="2.6" opacity="0.5" />
    {children}
  </>
)

/** Laylâ, Yûsuf et Ibrâhîm. (x, y) : les pieds de Laylâ. */
export const Trio = ({ x, y, h, sauf }: { x: number; y: number; h: number; sauf?: 'layla' | 'yusuf' | 'ibrahim' }) => (
  <>
    {sauf !== 'layla' && <Vue n="fille-oasis" x={x} y={y} h={h} flip ombre={h * 0.2} />}
    {sauf !== 'yusuf' && <Vue n="garcon-soleil" x={x + h * 0.48} y={y + 2} h={h * 1.02} flip ombre={h * 0.2} />}
    {sauf !== 'ibrahim' && <Vue n="ibrahim" x={x + h * 0.95} y={y + 4} h={h * 0.84} ombre={h * 0.18} />}
  </>
)

type Pieds = { x: number; y: number; h: number }
const PereDeFamille = () => (
  <svg x="-32" y="-151" width="64" height="60" viewBox="190 0 190 146" preserveAspectRatio="xMidYMax meet">
    <image href={illustration('famille')} width="720" height="720" />
  </svg>
)
const Tete = ({ n, l = 72 }: { n: string; l?: number }) => <image href={illustration(n)} x={-l / 2} y={-90 - l * 1.05} width={l} height={l * 1.05} preserveAspectRatio="xMidYMax meet" />

/** Un voisin : son portrait dès qu'il existe parmi les illustrations, sinon le père de famille. */
const Visage = ({ n }: { n: string }) => (illustration(n) ? <Tete n={n} l={70} /> : <PereDeFamille />)

/** Le dessin en pied d'un voisin, dès qu'il existe parmi les illustrations ; sinon, le personnage dessiné ici. */
export const enPied = (n: string, Dessin: (p: Pieds) => ReactNode) => (p: Pieds) =>
  illustration(n) ? <Vue n={n} x={p.x} y={p.y} h={p.h * 1.62} ombre={p.h * 0.3} /> : <Dessin {...p} />

/** Le paysan et son chapeau de paille. */
export const Paysan = enPied('paysan', ({ x, y, h }: Pieds) => (
  <Robe x={x} y={y} h={h} ton="#8fa65a" ombre="#5d7434">
    <Visage n="portrait-paysan" />
    {!illustration('portrait-paysan') && (
    <>
    <ellipse cy="-134" rx="45" ry="9" fill="#c9983e" />
    <g transform="translate(0 5)">
    <path d="M-26 -140 Q-24 -166 0 -167 Q24 -166 26 -140 Q0 -132 -26 -140 Z" fill="#edc566" />
    <path d="M-26 -143 Q0 -135 26 -143 L25 -149 Q0 -141 -25 -149 Z" fill="#a8431f" />
    <path d="M-43 -140 Q0 -127 43 -140" stroke="#f7dc92" strokeWidth="3" fill="none" />
    </g>
    </>
    )}
  </Robe>
))

/** La docteure, sœur de l'ingénieur. */
export const LaDocteure = enPied('doctoresse', ({ x, y, h }: Pieds) => (
  <Robe x={x} y={y} h={h} ton="#ffffff" ombre="#c5d3dc">
    <path d="M-9 -99 L0 -72 L9 -99 Q0 -103 -9 -99 Z" fill="#5fb3c9" />
    <Tete n="portrait-maman" l={70} />
    <path d="M-13 -94 Q-15 -66 -4 -62 M13 -94 Q15 -72 11 -64" stroke="#39424f" strokeWidth="3" fill="none" strokeLinecap="round" />
    <circle cx="11" cy="-60" r="4.5" fill="#9aa3b2" stroke="#39424f" strokeWidth="1.6" />
  </Robe>
))

/** L'infirmière : blouse rose, croissant rouge. */
export const LInfirmiere = enPied('infirmiere', ({ x, y, h }: Pieds) => (
  <Robe x={x} y={y} h={h} ton="#f3a9b9" ombre="#c26d83">
    <Tete n="portrait-mere" l={70} />
    <circle cx="-13" cy="-74" r="8" fill="#fff" />
    <path d="M-10.5 -78.5 a5.5 5.5 0 1 0 0 9 a4.4 4.4 0 1 1 0 -9 Z" fill="#d8262f" />
  </Robe>
))

/** Tante Âmina. */
export const LaTante = enPied('perso-tante', ({ x, y, h }: Pieds) => (
  <Robe x={x} y={y} h={h} ton="#8d6bb8" ombre="#5d4186">
    <Tete n="portrait-maman" l={70} />
  </Robe>
))

/** ʿAlî, ou un autre voisin : on choisit sa couleur et son portrait. */
export const LeVoisin = ({ x, y, h, ton = '#7c93b8', ombre = '#4d6388', tete = 'portrait-ali' }: Pieds & { ton?: string; ombre?: string; tete?: string }) => (
  <Robe x={x} y={y} h={h} ton={ton} ombre={ombre}>
    <Visage n={tete} />
  </Robe>
)

/** Un vélo adossé ; `vieux` : la peinture passée. */
export const Velo = ({ x, y, h, vieux = false, flip = false }: Pieds & { vieux?: boolean; flip?: boolean }) => (
  <g style={vieux ? { filter: 'sepia(0.75) saturate(0.7) brightness(0.86)' } : undefined}>
    <Vue n="velo" x={x} y={y} h={h} flip={flip} ombre={h * 0.38} />
  </g>
)

/** Un détail du visage, pris de tout près. */
export const Detail = ({ vue }: { vue: [number, number, number, number] }) => (
  <svg x="4" y="4" width="92" height="92" viewBox={vue.join(' ')} style={{ borderRadius: 9 }}>
    <rect x={vue[0]} y={vue[1]} width={vue[2]} height={vue[3]} fill="#dff0ee" />
    <image href={illustration('portrait-brun')} width="1000" height="1000" />
  </svg>
)

/** Une voisine, avec le visage et la couleur qu'on veut. */
export const LaVoisine = ({ x, y, h, tete, ton, ombre }: Pieds & { tete: string; ton: string; ombre: string }) => (
  <Robe x={x} y={y} h={h} ton={ton} ombre={ombre}>
    <Tete n={tete} l={70} />
  </Robe>
)

/** Une table de fête et sa nappe. (x, y) : le milieu du plateau. */
export const Table = ({ x, y, w, h = 84, ton = '#fff4e0', bord = '#c8274f' }: { x: number; y: number; w: number; h?: number; ton?: string; bord?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy={h} rx={w * 0.54} ry="8" fill="#3a2414" opacity="0.2" />
    <path d={`M${-w / 2 + 14} 10 V${h} h12 V10 Z M${w / 2 - 26} 10 V${h} h12 V10 Z`} fill="#8b4a22" />
    <path d={`M${-w / 2} 0 H${w / 2} L${w / 2 + 8} 40 ${Array.from({ length: 8 }, () => `q${-(w + 16) / 16} 14 ${-(w + 16) / 8} 0`).join(' ')} Z`} fill={ton} />
    <path d={`M${-w / 2 - 5} 26 H${w / 2 + 5}`} stroke={bord} strokeWidth="5" strokeDasharray="10 7" />
    <rect x={-w / 2 - 4} y="-5" width={w + 8} height="10" rx="4" fill={ton} />
    <rect x={-w / 2 - 4} y="1" width={w + 8} height="4" rx="2" fill="#3a2414" opacity="0.12" />
  </g>
)

/** Une guirlande de fanions, d'un bord à l'autre. */
export const Fanions = ({ y = 60, creux = 70 }: { y?: number; creux?: number }) => (
  <g>
    <path d={`M0 ${y} Q400 ${y + creux * 2} 800 ${y}`} stroke="#8b5a34" strokeWidth="2.6" fill="none" />
    {Array.from({ length: 17 }, (_, i) => {
      const t = (i + 0.5) / 17
      return <path key={i} d={`M${800 * t - 15} ${y + creux * 4 * t * (1 - t)} h30 l-15 32 Z`} fill={['#c8274f', '#ffc24a', '#2f8f7c', '#3c62a8'][i % 4]} />
    })}
  </g>
)

/** Le commerçant, celui qui ne dit rien. */
export const LeCommercant = enPied('perso-commercant', (p: Pieds) => <LeVoisin {...p} ton="#a5683a" ombre="#6b3d1c" tete="portrait-commercant" />)

/** Le docteur Saʿîd, l'autre Saʿîd. */
export const DocteurSaid = enPied('docteur', (p: Pieds) => <LeVoisin {...p} ton="#ffffff" ombre="#b9c7d1" tete="portrait-docteur" />)

/** Un panier couvert d'un linge. (0, 0) : le milieu du bas ; 50 de haut. */
export const Panier = () => (
  <g>
    <ellipse cy="1" rx="32" ry="5" fill="#3a2414" opacity="0.22" />
    <path d="M-24 -28 Q-24 -56 0 -56 Q24 -56 24 -28" stroke="#9a5a2c" strokeWidth="5" fill="none" />
    <path d="M-30 -30 H30 L24 0 H-24 Z" fill="#c9883f" />
    <path d="M-29 -20 H29 M-27 -10 H27 M-16 -30 L-13 0 M0 -30 V0 M16 -30 L13 0" stroke="#8b5423" strokeWidth="2.4" />
    <path d="M-33 -30 Q-20 -44 0 -42 Q20 -44 33 -30 Q20 -20 12 -28 Q0 -18 -12 -28 Q-22 -18 -33 -30 Z" fill="#fff4e0" />
    <path d="M-20 -34 l8 -4 M-2 -35 l8 -3 M14 -34 l8 -1" stroke="#c8274f" strokeWidth="3" />
  </g>
)

/** La rue, quand le soleil vient de se coucher. */
export const Soir = ({ children }: { children: ReactNode }) => (
  <Aube t={1}>
    <Horizon y={210} />
    <rect y="376" width="800" height="74" fill="#a57a72" />
    <rect y="376" width="800" height="10" fill="#d6a893" />
    {children}
  </Aube>
)

/** Le vieil oncle de Ḥâmid, debout. */
export const OncleDessine = ({ x, y, h }: Pieds) => (
  <Robe x={x} y={y} h={h} ton="#7d8f5a" ombre="#51613a">
    <svg x="-34" y="-158" width="68" height="66" viewBox="146 0 490 476">
      <image href={illustration('grandpere')} width="1000" height="1000" />
    </svg>
  </Robe>
)
export const VieilOncle = enPied('perso-oncle', OncleDessine) // une sandale à la main : chapitre 17

