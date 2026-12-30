/**
 * Les dessins de la porte 13 : une encre un peu passée, des lavis pâles posés à côté du trait, comme on dessinait il y a longtemps.
 * Celle qui les a faits s'y est cachée : une longue natte, un crayon sur l'oreille. On la trouve sur les sept feuilles.
 */
import type { ReactNode } from 'react'
import { Pose } from '../livre/objets'
import { DeDos, FIGURES, Personnage, type Look } from '../livre/personnages'
import { Cloud, Palm } from '../scenes/parts'
import { IMAGES_04 } from './images-04'
import { Trait } from './pieces'

export const TRAIT = '#3c4460'
export const PAPIER = '#fbf1da'
export const LAVIS = {
  encre: '#4b5270', peau: '#dfa173', vert: '#9ab97f', prune: '#b583ab', ocre: '#e3b35a', orange: '#e39a62', rouge: '#d9705a', rose: '#e3a3a0', bleu: '#9cc0d6', nuit: '#7388b5', aube: '#f1c39a',
  jaune: '#f3d98c', brun: '#b98d61', creme: '#ecd9ae', gris: '#bdbcba', blanc: '#fffaf0', tableau: '#5f7a70',
}
export type Lavis = keyof typeof LAVIS

/** Une forme : le papier dessous, le lavis un peu à côté, puis le trait. */
export const Forme = ({ d, ton, w = 2.6, o = 0.82 }: { d: string; ton?: Lavis; w?: number; o?: number }) => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d={d} fill={PAPIER} />
    {ton && <path d={d} fill={LAVIS[ton]} opacity={o} transform={`translate(${w * 0.8} ${w * 0.6})`} />}
    <path d={d} stroke={TRAIT} strokeWidth={w} />
  </g>
)
export const Ligne = ({ d, w = 2.6, c = TRAIT, o }: { d: string; w?: number; c?: string; o?: number }) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
/** Une couleur sans trait : un mur, le soir qui tombe. */
export const Tache = ({ d, ton, o = 0.5 }: { d: string; ton: Lavis; o?: number }) => <path d={d} fill={LAVIS[ton]} opacity={o} />
/** Un bras ou une jambe : un trait épais, cerné d'encre. */
export const Membre = ({ d, ton, l = 7, w = 2.6 }: { d: string; ton: Lavis; /** Son épaisseur. */ l?: number; w?: number }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={TRAIT} strokeWidth={l + w * 1.8} />
    <path d={d} stroke={PAPIER} strokeWidth={l} />
    <path d={d} stroke={LAVIS[ton]} strokeWidth={l} opacity="0.82" />
  </g>
)

/* ---------- Ceux de l'histoire ---------- */

type Qui = 'rashid' | 'fatima' | 'salim' | 'amin' | 'mere' | 'pere' | 'maitre'
const GRANDS: Qui[] = ['mere', 'pere', 'maitre']
const HABITS: Record<Qui, Lavis> = { rashid: 'vert', fatima: 'prune', salim: 'orange', amin: 'bleu', mere: 'rose', pere: 'creme', maitre: 'gris' }

interface Visage {
  /** Où vont les yeux. */
  regard?: [number, number]
  bouche?: string
  yeux?: 'ouverts' | 'fermes' | 'rient'
  /** Vu de dos. */
  dos?: boolean
  /** Une calotte blanche, ou un voile, pour la prière. */
  coiffe?: boolean
}
export const PARLE = 'M-4 7 Q0 4 4 7 Q4 13 0 13 Q-4 13 -4 7 Z'
export const RIT = 'M-7 6 Q0 17 7 6 Z'

const Crayon = ({ w }: { w: number }) => (
  <g transform="translate(13 -9) rotate(-22)">
    <Forme d="M-3 -2.6 H20 L27 0 L20 2.6 H-3 Z" ton="orange" w={w * 0.8} o={1} />
    <Ligne d="M24 0 H27" w={w} />
  </g>
)
/** La natte : devant l'épaule, ou au milieu du dos. */
export const Natte = ({ w, dos }: { w: number; dos?: boolean }) => (
  <g transform={dos ? 'translate(0 15)' : 'translate(-15 9) rotate(6)'}>
    {[0, 8, 16, 24].map((y) => (
      <Forme key={y} d={`M-5 ${y} Q0 ${y - 4} 5 ${y} Q6 ${y + 7} 0 ${y + 10} Q-6 ${y + 7} -5 ${y} Z`} ton="encre" w={w} />
    ))}
    <Forme d="M-3 34 L3 34 L5 43 Q0 46 -5 43 Z" ton="encre" w={w} />
    <Ligne d="M-4 34.5 H4" w={w * 1.7} c={LAVIS.rouge} />
  </g>
)

/** Une tête autour de (0, 0), de rayon 18. */
export const Tete = ({ qui, w = 2.6, regard: [rx, ry] = [0, 0], bouche = 'M-6 7 Q0 12 6 7', yeux = 'ouverts', dos = false, coiffe = false }: Visage & { qui: Qui; w?: number }) => {
  const cheveux = {
    rashid: 'M-18 1 Q-23 -19 -6 -20 Q-3 -30 7 -28 Q2 -25 5 -20 Q22 -19 18 1 Q14 -9 3 -10 Q-12 -10 -18 1 Z',
    fatima: 'M-19 5 Q-24 -21 0 -21 Q24 -21 19 5 Q15 -7 1 -13 Q-14 -8 -19 5 Z',
    salim: 'M-19 0 q-6 -5 0 -10 q-3 -9 7 -10 q3 -7 12 -4 q9 -5 13 4 q9 1 6 10 q6 5 0 10 q-3 -7 -9 -6 q-4 -5 -10 -2 q-7 -4 -11 2 q-6 0 -8 6 Z',
    amin: 'M-19 -4 Q-20 -23 0 -23 Q20 -23 19 -4 Q0 -10 -19 -4 Z',
    mere: '',
    pere: 'M-18 0 Q-21 -20 0 -20 Q21 -20 18 0 Q13 -10 0 -11 Q-13 -10 -18 0 Z',
    maitre: 'M-18 -7 Q-18 -25 0 -25 Q18 -25 18 -7 Q0 -13 -18 -7 Z',
  }[qui]
  if (dos)
    return (
      <>
        <Forme d="M-17 0 a4 4 0 1 0 0.1 0 Z M17 0 a4 4 0 1 0 0.1 0 Z" ton="peau" w={w} />
        {coiffe && qui === 'fatima' ? (
          <Forme d="M0 -22 Q23 -20 22 4 Q26 22 34 32 Q0 44 -34 32 Q-26 22 -22 4 Q-23 -20 0 -22 Z" ton="blanc" w={w} />
        ) : (
          <>
            <Forme d={qui === 'rashid' && !coiffe ? 'M-3 -19 Q-2 -29 7 -28 Q2 -25 5 -19 Q19 -16 19 0 Q18 19 0 20 Q-18 19 -19 0 Q-19 -17 -3 -19 Z' : 'M0 -20 Q20 -19 19 1 Q18 19 0 20 Q-18 19 -19 1 Q-20 -19 0 -20 Z'} ton="encre" w={w} />
            {qui === 'salim' && <Forme d="M-19 8 q-7 -6 -1 -12 q-4 -9 6 -12 q3 -9 13 -6 q10 -4 14 5 q9 3 6 12 q6 6 0 12 q-2 10 -12 11 q-8 5 -15 0 q-10 0 -11 -10 Z" ton="encre" w={w} />}
            {(qui === 'amin' || coiffe) && <Forme d="M-20 -3 Q-20 -23 0 -23 Q20 -23 20 -3 Q0 3 -20 -3 Z" ton={coiffe ? 'blanc' : 'rouge'} w={w} />}
            {qui === 'fatima' && <Natte w={w} dos />}
          </>
        )}
        {qui === 'fatima' && !coiffe && <g transform="scale(-1 1)"><Crayon w={w} /></g>}
      </>
    )
  return (
    <>
      {qui === 'mere' && <Forme d="M0 -23 Q24 -21 22 4 Q24 24 0 28 Q-24 24 -22 4 Q-24 -21 0 -23 Z" ton="creme" w={w} />}
      {qui !== 'mere' && <Forme d="M-18 -2 a4 4 0 1 0 0.1 0 Z M18 -2 a4 4 0 1 0 0.1 0 Z" ton="peau" w={w} />}
      <Forme d={qui === 'mere' ? 'M0 -15 Q16 -14 16 2 Q15 18 0 19 Q-15 18 -16 2 Q-16 -14 0 -15 Z' : 'M0 -18 a18 18 0 1 1 -0.1 0 Z'} ton="peau" w={w} />
      {(qui === 'pere' || qui === 'maitre') && <Forme d={qui === 'pere' ? 'M-18 1 Q-18 21 0 23 Q18 21 18 1 Q11 9 5 4 Q0 2 -5 4 Q-11 9 -18 1 Z' : 'M-18 1 Q-19 24 -4 34 Q2 38 6 33 Q19 22 18 1 Q11 9 5 4 Q0 2 -5 4 Q-11 9 -18 1 Z'} ton={qui === 'pere' ? 'encre' : 'gris'} w={w} />}
      {cheveux && <Forme d={cheveux} ton={qui === 'amin' ? 'rouge' : qui === 'maitre' ? 'blanc' : 'encre'} w={w} />}
      {qui === 'fatima' && (
        <>
          <Natte w={w} />
          <Crayon w={w} />
        </>
      )}
      <Tache d="M-11 4 a3.6 3 0 1 0 0.1 0 Z M11 4 a3.6 3 0 1 0 0.1 0 Z" ton="rouge" o={0.4} />
      {yeux === 'ouverts' ? <path d={`M${-6.5 + rx} ${-4 + ry} a2.4 2.7 0 1 0 0.1 0 Z M${6.5 + rx} ${-4 + ry} a2.4 2.7 0 1 0 0.1 0 Z`} fill={TRAIT} /> : <Ligne d={yeux === 'rient' ? 'M-10 0 q3.6 -5 7 0 M3 0 q3.6 -5 7 0' : 'M-10 -2 q3.6 4 7 0 M3 -2 q3.6 4 7 0'} w={w} />}
      {bouche.endsWith('Z') ? <Forme d={bouche} ton="rouge" w={w * 0.9} /> : <Ligne d={bouche} w={w} />}
    </>
  )
}

/** Le bout d'un bras : là où s'arrête son trait. */
const bout = (d: string) => d.match(/-?[\d.]+/g)!.slice(-2).map(Number) as [number, number]

/** Quelqu'un, les pieds sur (0, 0) : un enfant fait 112 de haut, une grande personne 142. `bras` passe derrière le corps, `devant` par-dessus. */
export const Perso = ({ qui, x, y, s = 1, flip = false, tilt = 0, bras, devant = [], jambes, corps, tete: [tx, ty, tt] = [0, 0, 0], tenu, dos, ...visage }: Visage & { qui: Qui; x: number; y: number; s?: number; flip?: boolean; tilt?: number; bras?: string[]; devant?: string[]; jambes?: string; corps?: string; /** Un peu plus loin, un peu penchée. */ tete?: [number, number, number]; /** Ce qui se tient devant le corps, sous les mains. */ tenu?: ReactNode }) => {
  const grand = GRANDS.includes(qui)
  const w = 2.6 / s ** 0.75
  const habit = HABITS[qui]
  const robe = corps ?? (grand ? 'M-13 -100 Q0 -104 13 -100 L24 -4 Q0 1 -24 -4 Z' : qui === 'fatima' ? 'M-11 -66 Q0 -69 11 -66 L23 -18 Q0 -12 -23 -18 Z' : 'M-12 -66 Q0 -69 12 -66 L18 -26 Q0 -21 -18 -26 Z')
  const main = (d: string) => {
    const [hx, hy] = bout(d)
    return <Forme d={`M${hx} ${hy - 4.4} a4.4 4.4 0 1 0 0.1 0 Z`} ton="peau" w={w} />
  }
  const membres = (chemins: string[]) =>
    chemins.map((d) => (
      <g key={d}>
        <Membre d={d} ton={habit} w={w} />
        {main(d)}
      </g>
    ))
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${flip ? -s : s} ${s})`}>
      {!grand && <Membre d={jambes ?? 'M-8 -26 V-4 h-5 M8 -26 V-4 h5'} ton={qui === 'fatima' ? 'peau' : 'brun'} l={6} w={w} />}
      {membres(bras ?? (grand ? ['M-13 -93 Q-28 -76 -26 -54', 'M13 -93 Q28 -76 26 -54'] : ['M-12 -60 Q-23 -50 -22 -36', 'M12 -60 Q23 -50 22 -36']))}
      <Forme d={robe} ton={habit} w={w} />
      {!dos && !grand && <Ligne d="M-5 -66 Q0 -60 5 -66 M0 -62 V-50" w={w * 0.8} />}
      {grand && !dos && qui !== 'mere' && <Ligne d="M0 -98 V-66" w={w * 0.8} />}
      {tenu}
      <g transform={`translate(${tx} ${(grand ? -118 : -85) + ty}) rotate(${tt})`}>
        <Tete qui={qui} w={w} dos={dos} {...visage} />
      </g>
      {membres(devant)}
    </g>
  )
}

/* ---------- Ce qui les entoure ---------- */

/** Le papier, un mur, un sol ; `taches` : là où l'eau de l'abreuvoir a séché. */
const Fond = ({ mur, sol, y = 238, eau, children }: { mur?: Lavis; sol?: Lavis; y?: number; eau: [x: number, y: number, r: number]; children: ReactNode }) => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill={PAPIER} />
    {mur && <Tache d={`M8 12 Q120 4 220 9 T394 12 Q388 120 392 ${y} Q200 ${y + 5} 10 ${y - 1} Q14 120 8 12 Z`} ton={mur} o={0.42} />}
    {sol && <Tache d={`M8 ${y} Q200 ${y + 6} 394 ${y - 2} L390 291 Q260 297 160 291 T10 292 Z`} ton={sol} o={0.45} />}
    <Ligne d={`M4 ${y} Q120 ${y - 3} 210 ${y + 1} T397 ${y - 1}`} />
    {children}
    <g transform={`translate(${eau[0]} ${eau[1]}) scale(${eau[2] / 40})`}>
      <path d="M-36 -8 Q-30 -40 4 -38 Q44 -36 38 2 Q34 40 -4 37 Q-42 34 -36 -8 Z" fill="#d8b67a" opacity="0.16" />
      <path d="M-36 -8 Q-30 -40 4 -38 Q44 -36 38 2 Q34 40 -4 37 Q-42 34 -36 -8 Z" fill="none" stroke="#c39c5c" strokeWidth="2.6" opacity="0.36" />
    </g>
  </>
)

export const Astre = ({ x, y, r = 20 }: { x: number; y: number; r?: number }) => (
  <>
    <Forme d={`M${x} ${y - r} a${r} ${r} 0 1 0 0.1 0 Z`} ton="jaune" o={1} />
    {Array.from({ length: 9 }, (_, i) => {
      const a = (i * 40 * Math.PI) / 180
      const at = (k: number) => `${(x + Math.cos(a) * r * k).toFixed(1)} ${(y + Math.sin(a) * r * k).toFixed(1)}`
      return <Ligne key={i} d={`M${at(1.32)} L${at(1.7)}`} c={LAVIS.ocre} w={3} />
    })}
  </>
)
export const Croissant = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Forme d="M4 -15 A15 15 0 1 0 13 8 A13 13 0 1 1 4 -15 Z" ton="jaune" o={1} />
    <Ligne d="M22 -13 h0.1 M-22 -10 h0.1 M20 14 h0.1" w={4} c={LAVIS.ocre} />
  </g>
)

/** Une fenêtre : `ciel` est la couleur du dehors. */
export const Fenetre = ({ x, y, w = 86, h = 84, ciel, croix = true, children }: { x: number; y: number; w?: number; h?: number; ciel: Lavis; croix?: boolean; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <Forme d={`M0 0 H${w} V${h} H0 Z`} ton={ciel} o={0.9} />
    <svg width={w} height={h}>{children}</svg>
    {croix && <Ligne d={`M${w / 2} 0 V${h} M0 ${h * 0.46} H${w}`} />}
    <Ligne d={`M0 0 H${w} V${h} H0 Z`} w={4} />
    <Forme d={`M-7 ${h} H${w + 7} V${h + 8} H-7 Z`} ton="brun" />
  </g>
)

/** Une porte, son montant et son bouton ; `ouverte` : elle est poussée, et le noir est derrière. */
const PorteEntrouverte = ({ x, y, h = 150, children }: { x: number; y: number; h?: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <Forme d={`M0 0 V${-h} H64 V0 Z`} ton="encre" o={0.72} />
    {children}
    <Forme d={`M0 0 V${-h} L34 ${-h + 9} V10 Z`} ton="brun" />
    <Ligne d={`M7 ${-h + 16} L27 ${-h + 21} V${-h / 2 - 2} L7 ${-h / 2} Z M7 ${-h / 2 + 10} L27 ${-h / 2 + 8} V-8 L7 -12 Z`} w={1.8} />
    <Forme d="M26 -70 a3 3 0 1 0 0.1 0 Z" ton="ocre" />
    <Ligne d={`M-3 2 V${-h - 4} H67 V2`} w={4} />
  </g>
)

export const Balle = ({ x, y, r = 15 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 15})`}>
    <Forme d="M0 -15 a15 15 0 1 0 0.1 0 Z" ton="rouge" o={0.95} />
    <Ligne d="M-14 -4 Q0 6 14 -4 M-8 -12 Q-2 0 -7 13 M8 -12 Q3 0 8 13" w={2} />
  </g>
)

/** Un livre ouvert, vu de face ; (0, 0) est le bas de sa pliure. */
export const Ouvert = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Forme d="M0 0 Q-18 -11 -38 -5 V-30 Q-18 -36 0 -25 Q18 -36 38 -30 V-5 Q18 -11 0 0 Z" ton="blanc" />
    <Ligne d="M0 -25 V0 M-32 -24 Q-18 -28 -6 -21 M-32 -17 Q-18 -21 -6 -14 M-32 -10 Q-18 -14 -6 -7 M32 -24 Q18 -28 6 -21 M32 -17 Q18 -21 6 -14 M32 -10 Q18 -14 6 -7" w={1.6} />
  </g>
)

export const Cartable = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Ligne d="M-6 -30 Q0 -39 6 -30" w={3} />
    <Forme d="M-19 -30 H19 V0 H-19 Z" ton="brun" />
    <Forme d="M-19 -30 H19 V-15 Q0 -9 -19 -15 Z" ton="brun" />
    <Forme d="M-3 -15 h6 v8 h-6 Z" ton="ocre" />
  </g>
)

export const Tapis = ({ x, y, w = 84 }: { x: number; y: number; w?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${w / 84})`}>
    <Forme d="M-30 -30 H30 L44 6 H-44 Z" ton="rouge" />
    <Ligne d="M-22 -24 H22 L32 0 H-32 Z M0 -21 Q10 -16 12 -4 M0 -21 Q-10 -16 -12 -4" w={1.8} />
    <Ligne d="M-44 6 v6 M-33 6 v6 M-22 6 v6 M-11 6 v6 M0 6 v6 M11 6 v6 M22 6 v6 M33 6 v6 M44 6 v6" w={1.8} />
  </g>
)

/** Une lampe à huile, allumée ou non. */
export const Lampe = ({ x, y, s = 1, allumee = true }: { x: number; y: number; s?: number; allumee?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {allumee && <circle cx="0" cy="-32" r="46" fill={LAVIS.jaune} opacity="0.5" />}
    <Forme d="M-10 -20 Q-13 -40 0 -50 Q13 -40 10 -20 Z" ton={allumee ? 'jaune' : 'blanc'} o={0.9} />
    {allumee && <Forme d="M0 -40 Q7 -30 0 -23 Q-7 -30 0 -40 Z" ton="orange" o={1} w={1.8} />}
    <Forme d="M-13 -20 H13 L9 -10 H-9 Z M-15 0 Q-15 -10 0 -10 Q15 -10 15 0 Z" ton="ocre" />
  </g>
)

export const Minaret = ({ x, y, s = 1, ton = 'creme' }: { x: number; y: number; s?: number; ton?: Lavis }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Forme d="M-11 0 V-96 H11 V0 Z" ton={ton} />
    <Forme d="M-16 -62 H16 V-54 H-16 Z M-15 -96 H15 V-89 H-15 Z" ton={ton} />
    <Forme d="M-11 -96 Q-10 -114 0 -122 Q10 -114 11 -96 Z" ton="vert" />
    <Ligne d="M0 -122 V-130 M-4 -34 v-8 a4 4 0 0 1 8 0 v8 Z M-4 -72 v-8 a4 4 0 0 1 8 0 v8 Z" w={2} />
  </g>
)
/** La voix qui part de là-haut. */
const Voix = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Ligne d="M22 -10 q9 10 0 20 M34 -18 q16 18 0 36 M46 -26 q23 26 0 52 M-22 -10 q-9 10 0 20 M-34 -18 q-16 18 0 36 M-46 -26 q-23 26 0 52" c={LAVIS.orange} w={3.4} /></g>

/** Le tableau de la classe, et ce qu'on y a écrit à la craie. */
const Tableau = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <Forme d={`M0 0 H${w} V${h} H0 Z`} ton="tableau" o={0.95} />
    <Ligne d={`M-3 -3 H${w + 3} V${h + 3} H-3 Z`} w={5} c={LAVIS.brun} />
    <Forme d={`M-10 ${h + 5} H${w + 10} V${h + 12} H-10 Z`} ton="brun" />
    {children}
  </g>
)
const CRAIE = '#fffdf3'
/** La leçon neuve : un soleil, une graine, une pousse. */
const LeconNeuve = ({ s = 1 }: { s?: number }) => (
  <g transform={`scale(${s})`}>
    <Ligne d="M40 24 a11 11 0 1 0 0.1 0 Z M40 14 v-6 M58 35 h6 M22 35 h-6 M53 22 l4 -4 M27 22 l-4 -4" c={CRAIE} w={2.8} />
    <Ligne d="M82 84 H186 M100 84 q4 -8 10 0 M134 84 Q136 72 132 64 M132 66 q-10 -2 -10 -10 q10 0 10 10 q0 -10 11 -12 q0 11 -11 12 M170 84 Q172 58 168 40 M168 62 q-13 0 -14 -12 q13 0 14 12 q2 -13 15 -14 q0 13 -15 14 M168 40 q-8 -5 -5 -14 q9 2 5 14 q3 -11 12 -9 q-1 9 -12 9" c={CRAIE} w={2.8} />
    <Ligne d="M110 76 l8 -6 M118 70 l-1 5 M118 70 l-5 0 M146 66 l8 -6 M154 60 l-1 5 M154 60 l-5 0" c={CRAIE} w={2} />
  </g>
)

/** Un pupitre, vu du tableau : il cache le bas des élèves. */
const Pupitre = ({ x, y, w = 120, h = 46 }: { x: number; y: number; w?: number; h?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <Forme d={`M${-w / 2} 0 H${w / 2} L${w / 2 + 8} 12 H${-w / 2 - 8} Z`} ton="brun" />
    <Forme d={`M${-w / 2} 12 H${w / 2} V${h} H${-w / 2} Z`} ton="brun" o={0.6} />
    <Ligne d={`M${-w / 2 + 10} 22 H${w / 2 - 14} M${-w / 2 + 22} 32 H${w / 2 - 24}`} w={1.6} o={0.6} />
  </g>
)

export const Assiette = ({ x, y, s = 1, plein }: { x: number; y: number; s?: number; plein?: Lavis }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Forme d="M-24 0 Q0 -11 24 0 Q0 13 -24 0 Z" ton="blanc" />
    {plein ? <Forme d="M-15 -2 Q-9 -14 0 -13 Q10 -14 15 -2 Q0 6 -15 -2 Z" ton={plein} /> : <Ligne d="M-15 0 Q0 -6 15 0 Q0 7 -15 0 Z" w={1.6} />}
  </g>
)
const Vapeur = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Ligne d="M-12 0 q-7 -9 0 -17 q7 -9 0 -17 M2 -4 q-7 -9 0 -17 q7 -9 0 -17 M15 0 q-7 -9 0 -17 q7 -9 0 -17" w={2.2} o={0.55} /></g>
const Bulles = ({ at }: { at: [x: number, y: number, r: number][] }) => (
  <>
    {at.map(([x, y, r]) => (
      <g key={`${x}-${y}`}>
        <Forme d={`M${x} ${y - r} a${r} ${r} 0 1 0 0.1 0 Z`} ton="blanc" w={2} />
        <Ligne d={`M${x - r * 0.45} ${y} a${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.4} ${-r * 0.45}`} w={1.6} c={LAVIS.bleu} />
      </g>
    ))}
  </>
)

/** Un portrait dans son ovale, et le nom écrit dessous. */
const Medaillon = ({ ton, nom, children }: { ton: Lavis; nom: string; children: ReactNode }) => (
  <>
    <clipPath id={`medaillon-${ton}`}>
      <ellipse cx="200" cy="138" rx="112" ry="122" />
    </clipPath>
    <ellipse cx="200" cy="138" rx="112" ry="122" fill={LAVIS[ton]} opacity="0.5" />
    <g clipPath={`url(#medaillon-${ton})`}>{children}</g>
    <ellipse cx="200" cy="138" rx="112" ry="122" fill="none" stroke={TRAIT} strokeWidth="3" />
    <ellipse cx="200" cy="138" rx="118" ry="128" fill="none" stroke={TRAIT} strokeWidth="1.4" />
    <Forme d="M128 252 Q200 236 272 252 L266 288 Q200 274 134 288 Z" ton="creme" />
    <Trait x={200} y={276} size={30} fill={TRAIT}>
      {nom}
    </Trait>
  </>
)

/* ---------- Feuille 1 : avant le soleil ---------- */

/** Le portrait de Rashîd, une main sur le cœur. */
const Jour11 = () => (
  <Fond mur="creme" eau={[352, 60, 34]}>
    <Medaillon ton="vert" nom="رَشِيدٌ">
      <Perso qui="rashid" x={200} y={330} s={2.35} tete={[0, 0, 7]} bras={['M-12 -60 Q-24 -50 -23 -36']} devant={['M12 -60 Q24 -44 3 -45']} bouche="M-6 7 Q0 13 7 6" />
    </Medaillon>
    <Ligne d="M30 60 q14 -10 28 0 M34 74 q10 -7 20 0 M340 214 q14 -10 28 0 M344 228 q10 -7 20 0" o={0.35} />
  </Fond>
)

/** Il se réveille : la lune, un pied sur le tapis, et quelqu'un derrière la porte. */
const Jour12 = () => (
  <Fond mur="nuit" sol="brun" eau={[60, 40, 26]}>
    <PorteEntrouverte x={22} y={238}>
      <Perso qui="fatima" x={54} y={2} s={0.98} regard={[2, 0]} />
    </PorteEntrouverte>
    <Fenetre x={122} y={38} w={92} h={82} ciel="nuit">
      <Croissant x={24} y={24} s={0.86} />
      {/* Même le coq dort. */}
      <Forme d="M56 82 Q50 60 64 58 Q80 58 80 74 Q86 70 88 62 Q92 76 84 82 Z" ton="orange" />
      <Forme d="M58 60 q-2 -8 4 -6 q2 -6 6 -1 q5 -3 4 6 Z" ton="rouge" w={2} />
      <Ligne d="M60 68 q4 3 7 0" w={2} />
    </Fenetre>
    <Forme d="M222 214 H392 V246 H222 Z" ton="brun" />
    <Forme d="M222 200 H392 V222 H222 Z" ton="blanc" />
    <Forme d="M384 176 h10 v76 h-10 Z M216 190 h9 v62 h-9 Z" ton="brun" />
    <Forme d="M338 186 Q360 176 382 186 Q388 200 380 206 Q360 212 340 206 Q332 196 338 186 Z" ton="blanc" />
    <ellipse cx="268" cy="272" rx="66" ry="13" fill={LAVIS.rouge} opacity="0.6" />
    <Ligne d="M202 272 a66 13 0 1 0 132 0 a66 13 0 1 0 -132 0" />
    <Perso qui="rashid" x={288} y={272} s={1.32} jambes="M-9 -38 L-13 -4 h-6 M8 -40 L26 -46 L38 -46" corps="M-12 -74 Q0 -77 12 -74 L18 -38 Q0 -33 -18 -38 Z" tete={[0, -8, -5]} bras={['M-12 -68 Q-32 -80 -27 -104', 'M12 -68 Q34 -80 30 -106']} yeux="fermes" bouche={PARLE} />
    {/* La couverture est repoussée au pied du lit. */}
    <Forme d="M224 200 Q222 180 236 186 Q246 172 256 188 Q268 186 264 204 Q272 216 262 230 Q258 246 246 238 Q234 250 230 234 Q218 222 224 200 Z" ton="bleu" />
    <Ligne d="M234 200 q8 8 4 18 M250 198 q4 10 -2 22" w={2} />
  </Fond>
)

/** Les ablutions à droite, la prière à gauche. */
const Jour13 = () => (
  <Fond mur="nuit" sol="creme" eau={[200, 268, 24]}>
    <Fenetre x={42} y={34} w={76} h={74} ciel="aube">
      <Ligne d="M8 58 Q38 40 68 58" c={LAVIS.orange} w={3} />
    </Fenetre>
    <Tapis x={92} y={266} w={112} />
    <Perso qui="rashid" x={92} y={258} s={1.34} dos coiffe bras={['M-12 -60 Q-27 -52 -17 -42', 'M12 -60 Q27 -52 17 -42']} />
    <Ligne d="M204 20 Q200 150 204 288" w={2} o={0.55} />
    <Forme d="M392 92 H362 Q350 92 350 104 V116 H362 V106 H392 Z" ton="gris" />
    <path d="M356 118 Q353 160 356 208" stroke={LAVIS.bleu} strokeWidth="9" fill="none" opacity="0.9" />
    <Ligne d="M351 120 Q348 160 351 204 M361 120 Q358 160 361 204" w={1.8} />
    <Forme d="M316 206 H396 Q394 242 372 246 H340 Q318 242 316 206 Z" ton="ocre" />
    <Forme d="M316 206 Q356 194 396 206 Q356 218 316 206 Z" ton="bleu" />
    <Perso qui="rashid" x={272} y={266} s={1.34} tete={[3, 0, 6]} regard={[2.4, 2]} bras={['M-12 -60 Q-4 -40 34 -62']} devant={['M12 -60 Q30 -44 52 -66']} />
    <Ligne d="M344 186 l-6 -5 M369 188 l7 -6 M342 198 l-8 0 M372 198 l8 0" c={LAVIS.nuit} w={3} />
  </Fond>
)

/** Il récite, assis devant son livre. */
const Jour14 = () => (
  <Fond mur="aube" sol="brun" eau={[44, 236, 28]}>
    <Fenetre x={274} y={34} w={92} h={88} ciel="aube">
      <Ligne d="M22 22 l0 10 M17 27 h10" c={LAVIS.ocre} w={3} />
      <Ligne d="M6 74 Q46 52 86 74" c={LAVIS.orange} w={3} />
    </Fenetre>
    <Forme d="M40 208 H116 V216 H40 Z M50 216 V250 M106 216 V250" ton="brun" />
    <Lampe x={78} y={208} />
    <ellipse cx="204" cy="264" rx="112" ry="19" fill={LAVIS.rouge} opacity="0.55" />
    <Ligne d="M92 264 a112 19 0 1 0 224 0 a112 19 0 1 0 -224 0 M106 264 a98 14 0 1 0 196 0 a98 14 0 1 0 -196 0" w={2} />
    <Perso qui="rashid" x={204} y={268} s={1.62} jambes="M-10 -12 Q-34 -12 -30 -3 L14 -4 M10 -12 Q34 -12 30 -3 L-14 -4" corps="M-12 -54 Q0 -57 12 -54 L20 -8 Q0 -3 -20 -8 Z" tete={[0, 12, 0]} regard={[0, 3.4]} coiffe bouche={PARLE} bras={['M-12 -48 Q-28 -36 -20 -22', 'M12 -48 Q28 -36 20 -22']} />
    <Forme d="M176 282 L228 246 L234 252 L184 286 Z M232 282 L180 246 L174 252 L224 286 Z" ton="brun" />
    <Ouvert x={204} y={256} s={1.05} />
  </Fond>
)

/* ---------- Feuille 2 : le ballon ---------- */

/** Le petit déjeuner ; à la fenêtre, quelqu'un regarde. */
const Jour21 = () => (
  <Fond mur="jaune" sol="brun" eau={[356, 52, 30]}>
    <Fenetre x={34} y={44} w={104} h={98} ciel="bleu" croix={false}>
      <Tache d="M2 70 Q50 56 102 72 V96 H2 Z" ton="vert" o={0.8} />
      <Perso qui="fatima" x={54} y={142} s={1.02} bras={[]} regard={[3, 1]} />
      <Forme d="M22 92 q8 -8 16 0 v6 h-16 Z M68 92 q8 -8 16 0 v6 h-16 Z" ton="peau" w={2} />
    </Fenetre>
    <Perso qui="rashid" x={254} y={276} s={1.62} regard={[-1, 1]} bouche="M-6 7 Q-1 11 6 8" bras={['M-12 -60 Q-30 -46 -26 -44']} devant={['M12 -60 Q30 -58 14 -74']} />
    <Forme d="M276 142 q12 -8 18 2 q4 10 -8 13 q-14 0 -10 -15 Z" ton="ocre" w={2.2} />
    <Forme d="M124 206 H384 L394 224 H112 Z" ton="brun" />
    <Forme d="M126 224 h13 V286 h-13 Z M366 224 h13 V286 h-13 Z" ton="brun" />
    <Forme d="M142 208 Q138 180 170 178 Q204 178 202 208 Q172 216 142 208 Z" ton="ocre" />
    <Ligne d="M156 188 q6 8 3 16 M172 184 q6 9 3 20 M187 187 q5 8 2 16" w={2} />
    <Forme d="M302 200 Q300 180 303 170 H329 Q331 182 329 200 Q316 207 302 200 Z" ton="bleu" o={0.35} />
    <Forme d="M303.6 182 Q316 187 328.6 182 L328 199 Q316 204 304 199 Z" ton="blanc" w={1.8} />
    <Forme d="M344 192 H378 Q376 212 361 212 Q346 212 344 192 Z" ton="rose" />
    <Forme d="M349 192 a5 5 0 1 1 9 -4 a5 5 0 1 1 9 1 a5 5 0 1 1 7 3 Z" ton="vert" w={2} />
  </Fond>
)

/** Les dents : beaucoup de mousse, et une grimace. */
const Jour22 = () => (
  <Fond mur="bleu" eau={[48, 54, 30]} y={262}>
    <ellipse cx="200" cy="144" rx="128" ry="130" fill={LAVIS.blanc} opacity="0.9" />
    <Ligne d="M72 144 a128 130 0 1 0 256 0 a128 130 0 1 0 -256 0" w={5} c={LAVIS.brun} />
    <Ligne d="M66 144 a134 136 0 1 0 268 0 a134 136 0 1 0 -268 0" w={2.2} />
    <g transform="translate(200 142) scale(4.5)">
      <Tete qui="rashid" w={0.72} regard={[1.4, 1.6]} bouche="M-8 5 Q0 3 8 5 Q8 13 0 14 Q-8 13 -8 5 Z" />
      <Forme d="M-7 5.4 Q0 3.8 7 5.4 V8.6 Q0 10 -7 8.6 Z" ton="blanc" w={0.6} o={1} />
      <Ligne d="M-3.6 4.8 V9 M0 4.4 V9.4 M3.6 4.8 V9" w={0.5} />
      <Forme d="M-10 9 a3 3 0 1 1 5 2 a3.4 3.4 0 1 1 6 1 a3 3 0 1 1 5.4 -1.6 a2.4 2.4 0 1 1 3 2 a2.6 2.6 0 0 1 -4 2.6 a3 3 0 0 1 -5.4 1.6 a3 3 0 0 1 -5.4 -1 a2.8 2.8 0 0 1 -4.6 -3 Z" ton="blanc" w={0.62} o={1} />
    </g>
    <Membre d="M392 292 Q372 236 322 214" ton="vert" l={24} />
    <Forme d="M214 174 L320 206 L318 214 L212 182 Z" ton="rouge" />
    <Forme d="M206 164 L240 174 L237 183 L203 173 Z" ton="blanc" />
    <Forme d="M318 196 q16 -2 20 12 q0 16 -16 18 q-16 -2 -14 -16 q2 -10 10 -14 Z" ton="peau" />
    <Bulles at={[[112, 96, 8], [96, 128, 5], [304, 84, 7], [128, 214, 6], [268, 246, 7]]} />
  </Fond>
)

/** Le cartable sur le dos, la porte ouverte. */
const Jour23 = () => (
  <Fond mur="creme" sol="brun" eau={[366, 210, 28]}>
    <Forme d="M34 240 V60 H142 V240 Z" ton="jaune" o={0.7} />
    <Tache d="M36 170 Q88 150 140 168 V238 H36 Z" ton="vert" o={0.7} />
    <Forme d="M70 239 Q92 206 84 164 H94 Q108 206 122 239 Z" ton="creme" w={2} />
    <Astre x={70} y={96} r={13} />
    <Forme d="M142 240 V60 L178 46 V262 Z" ton="brun" />
    <Ligne d="M149 78 L171 70 V142 L149 144 Z M149 158 L171 158 V236 L149 226 Z" w={2} />
    <Forme d="M153 151 a4 4 0 1 0 0.1 0 Z" ton="ocre" />
    <Ligne d="M30 242 V56 H146" w={4} />
    <Ligne d="M318 60 H384 M334 60 v8 q0 8 8 6 M366 60 v8 q0 8 8 6" w={3.4} />
    <Forme d="M326 76 Q342 66 356 78 L362 136 Q342 144 322 136 Z" ton="bleu" />
    <Cartable x={262} y={206} s={1.62} />
    <Perso qui="rashid" x={262} y={270} s={1.62} tilt={-3} jambes="M-8 -26 L-13 -14 L-7 -8 M8 -26 V-4 h5" bras={['M-12 -60 Q-32 -66 -34 -88', 'M12 -60 Q32 -66 34 -88']} yeux="rient" bouche={RIT} />
    <Ligne d="M250 166 Q246 190 249 214 M275 166 Q279 190 276 214" w={5} c={LAVIS.brun} />
    <Ligne d="M284 254 l8 -5 M283 250 l9 4 M248 246 l8 -5 M247 242 l9 4" w={2} c={LAVIS.rouge} />
  </Fond>
)

/** L'école, sa grille et sa cloche. */
export const Ecole = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Forme d="M-52 0 V-60 H52 V0 Z" ton="creme" />
    <Forme d="M-60 -60 L0 -92 L60 -60 Z" ton="orange" />
    <Forme d="M-9 -76 a9 9 0 0 1 18 0 v7 h-18 Z" ton="ocre" w={2} />
    <Forme d="M-40 -46 h18 v20 h-18 Z M22 -46 h18 v20 h-18 Z" ton="bleu" w={2} />
    <Forme d="M-11 0 V-30 a11 11 0 0 1 22 0 V0 Z" ton="brun" w={2} />
  </g>
)
const Grille = ({ x, y, w = 120, h = 40 }: { x: number; y: number; w?: number; h?: number }) => <Ligne d={`M${x} ${y - h + 8} H${x + w} M${x} ${y - 9} H${x + w} ${Array.from({ length: Math.floor(w / 13) + 1 }, (_, i) => `M${x + i * 13} ${y} V${y - h}`).join(' ')}`} w={2.6} />

/** Le ballon, tout seul au milieu du chemin. */
const Jour24 = () => (
  <Fond mur="bleu" sol="vert" y={176} eau={[330, 260, 32]}>
    <Astre x={344} y={48} r={18} />
    <Ecole x={78} y={180} s={0.9} />
    <Forme d="M96 180 Q150 206 124 236 Q104 262 180 306 H410 V242 Q286 246 230 222 Q178 200 122 180 Z" ton="creme" />
    <Grille x={6} y={196} w={78} h={34} />
    <Grille x={124} y={190} w={52} h={30} />
    <Forme d="M352 214 Q356 160 362 128 L372 130 Q370 164 372 214 Z" ton="brun" />
    <Forme d="M366 130 Q336 108 318 132 Q344 124 366 130 Q344 96 324 102 Q352 108 366 130 Q372 96 396 100 Q374 110 366 130 Q388 112 399 134 Q382 126 366 130 Z" ton="vert" />
    <Cartable x={168} y={228} s={1.04} />
    <Perso qui="rashid" x={160} y={266} s={1.2} tilt={-4} jambes="M-7 -26 L-15 -5 h-6 M7 -26 L14 -8 h5" bras={['M-12 -60 Q-26 -50 -28 -38', 'M12 -60 Q24 -50 24 -38']} regard={[4, 1.6]} bouche="M-5 9 H5" />
    <ellipse cx="282" cy="268" rx="22" ry="5" fill={TRAIT} opacity="0.18" />
    <Balle x={282} y={250} r={18} />
    <Ligne d="M254 234 l-8 -6 M282 222 v-10 M308 234 l8 -6" c={LAVIS.ocre} w={3.4} />
  </Fond>
)

/* ---------- Feuille 3 : derrière la grille ---------- */

/** Ils entrent, et Rashîd s'est assis. */
const Jour31 = () => (
  <Fond mur="creme" sol="brun" eau={[196, 48, 30]}>
    <Forme d="M308 238 V62 H384 V238 Z" ton="jaune" o={0.7} />
    <Ligne d="M304 240 V58 H388 V240" w={4} />
    <Fenetre x={30} y={40} w={78} h={70} ciel="bleu" />
    <Ligne d="M146 58 H274 M146 58 v10 M178 58 v10 M210 58 v10 M242 58 v10 M274 58 v10" w={3} o={0.7} />
    <Forme d="M168 68 h20 v24 h-20 Z" ton="brun" w={2} />
    <Perso qui="salim" x={338} y={260} s={1.36} bras={['M-12 -60 Q-30 -66 -32 -88', 'M12 -60 Q23 -50 22 -36']} yeux="rient" bouche={RIT} />
    <Cartable x={232} y={204} s={1.2} />
    <Perso qui="amin" x={226} y={266} s={1.36} regard={[-3, 0]} jambes="M-7 -26 L-14 -5 h-6 M7 -26 L12 -7 h5" />
    <Forme d="M44 200 H164 V208 H44 Z M50 208 v52 M158 208 v52" ton="brun" />
    <Perso qui="rashid" x={104} y={254} s={1.42} bras={['M-12 -60 Q-26 -46 -20 -34', 'M12 -60 Q26 -46 20 -34']} regard={[2, 0]} />
    <Pupitre x={104} y={212} w={134} h={62} />
    <Ouvert x={104} y={216} s={0.6} />
  </Fond>
)

/** Le maître explique ; on regarde depuis le dernier rang. */
const Jour32 = () => (
  <Fond mur="creme" sol="brun" y={216} eau={[366, 44, 26]}>
    <Tableau x={40} y={26} w={216} h={122}>
      <LeconNeuve s={1.14} />
    </Tableau>
    <Perso qui="maitre" x={316} y={236} s={1.26} bras={['M-13 -93 Q-32 -94 -52 -108', 'M13 -93 Q28 -76 18 -62']} regard={[-1, 0]} bouche={PARLE} />
    <Forme d="M247 98 l-7 -4 l-2 4 l7 4 Z" ton="blanc" w={1.8} />
    <Perso qui="salim" x={92} y={310} s={1.12} dos />
    <Perso qui="rashid" x={184} y={312} s={1.12} dos />
    <Perso qui="amin" x={270} y={310} s={1.12} dos />
    <Forme d="M46 276 H312 V288 H46 Z" ton="brun" />
    <Perso qui="fatima" x={360} y={376} s={1.7} dos />
  </Fond>
)

/** Rashîd fait attention ; au fond, quelqu'un dessine. */
const Jour33 = () => (
  <Fond mur="creme" sol="brun" y={196} eau={[40, 42, 28]}>
    <Fenetre x={150} y={22} w={80} h={62} ciel="bleu" />
    <Perso qui="fatima" x={344} y={204} s={0.98} regard={[0, 3]} bras={['M-12 -60 Q-24 -48 -14 -36', 'M12 -60 Q24 -48 8 -34']} />
    <Pupitre x={344} y={170} w={82} h={36} />
    <Forme d="M326 166 h30 v7 h-30 Z" ton="blanc" w={1.8} />
    <Perso qui="salim" x={76} y={236} s={1.18} yeux="fermes" bouche={PARLE} tete={[-3, 2, -14]} bras={['M-12 -60 Q-28 -48 -16 -70', 'M12 -60 Q24 -48 14 -36']} />
    <Pupitre x={76} y={196} w={104} h={46} />
    <Perso qui="rashid" x={212} y={322} s={1.98} bras={['M-12 -60 Q-30 -46 -18 -36', 'M12 -60 Q30 -76 27 -104']} regard={[0, -1.4]} bouche="M-4 8 Q0 11 4 8" />
    <Pupitre x={212} y={254} w={220} h={60} />
    <Ouvert x={196} y={260} s={0.86} />
    <Ligne d="M160 128 l-13 -8 M158 152 h-14 M172 106 l-8 -13" c={LAVIS.ocre} w={4} />
  </Fond>
)

/* ---------- Feuille 4 : la main sur la porte ---------- */

/** Il a fini : la craie est posée. */
const Jour41 = () => (
  <Fond mur="creme" eau={[362, 250, 30]} y={284}>
    <Tableau x={16} y={20} w={252} h={150}>
      <LeconNeuve s={1.3} />
    </Tableau>
    <Forme d="M86 172 h26 v8 h-26 Z" ton="blanc" />
    <Perso qui="maitre" x={262} y={376} s={1.94} yeux="rient" bras={['M-13 -93 Q-36 -84 -62 -100']} devant={['M13 -93 Q34 -70 8 -62']} />
    <Ligne d="M118 160 l-9 -8 M128 154 l-4 -11 M140 154 l4 -10" c={LAVIS.gris} w={3.4} />
  </Fond>
)

/** Les devoirs, écrits au tableau. */
const Jour42 = () => (
  <Fond mur="creme" sol="brun" y={222} eau={[354, 262, 28]}>
    <Tableau x={36} y={24} w={204} h={136}>
      <Ligne d="M168 22 h16 v16 h-16 Z M168 60 h16 v16 h-16 Z M168 98 h16 v16 h-16 Z" c={CRAIE} w={2.8} />
      <Ligne d="M150 30 H92 M82 30 H52 M150 68 H104 M94 68 H40 M150 106 H76 M64 106 H46" c={CRAIE} w={4} />
    </Tableau>
    <Perso qui="maitre" x={306} y={250} s={1.34} bras={['M-13 -93 Q-34 -88 -50 -96', 'M13 -93 Q34 -100 28 -122']} regard={[-1, 1]} />
    <Perso qui="amin" x={62} y={322} s={1.3} dos />
    <Perso qui="salim" x={150} y={330} s={1.3} dos tete={[6, 6, 24]} bras={['M-12 -60 Q-24 -50 -22 -38', 'M12 -60 Q34 -56 21 -76']} />
    <Perso qui="rashid" x={238} y={322} s={1.3} dos />
    <Forme d="M22 284 H290 V296 H22 Z" ton="brun" />
    <Ligne d="M186 214 q8 -10 2 -16 M198 220 q9 -10 3 -17" w={2.4} o={0.6} />
  </Fond>
)

/** Une main sur la poignée, l'autre qui montre dehors. */
const Jour43 = () => (
  <Fond mur="creme" sol="brun" eau={[340, 52, 30]}>
    <Forme d="M36 240 V34 H138 V240 Z" ton="brun" />
    <Forme d="M50 52 H124 V120 H50 Z" ton="bleu" o={0.9} />
    <Astre x={104} y={72} r={9} />
    <Forme d="M56 118 q2 -22 14 -22 q14 0 14 22 Z" ton="vert" w={2} />
    <Ligne d="M87 52 V120 M50 134 H124 V224 H50 Z" w={2} />
    <Ligne d="M30 242 V28 H144 V242" w={4.4} />
    <Forme d="M118 146 h18 v7 h-18 Z" ton="ocre" />
    <Perso qui="maitre" x={210} y={262} s={1.46} bras={['M-13 -93 Q-34 -92 -56 -76', 'M13 -93 Q28 -76 26 -54']} regard={[1, 0]} />
    <Membre d="M193 130 Q170 116 152 100" ton="gris" l={10} />
    <Forme d="M150 92 q8 0 9 8 q-1 8 -8 8 q-7 -1 -8 -6 l-14 -7 q-3 -4 2 -5 l13 4 Z" ton="peau" w={2.2} />
    <Cartable x={344} y={222} s={1.1} />
    <Perso qui="rashid" x={340} y={280} s={1.28} regard={[-3, -1]} bouche="M-4 9 Q0 12 5 8" />
  </Fond>
)

/** Ils sortent l'un derrière l'autre. */
const Jour44 = () => (
  <Fond mur="bleu" sol="vert" y={214} eau={[60, 262, 30]}>
    <Astre x={52} y={46} r={18} />
    <Ecole x={326} y={220} s={1.12} />
    <Forme d="M-10 247 Q180 226 330 218 L352 220 Q300 262 410 291 V310 H-10 Z" ton="creme" />
    {(
      [
        ['fatima', 330, 0.98],
        ['salim', 252, 1.1],
        ['amin', 168, 1.2],
        ['rashid', 76, 1.3],
      ] as const
    ).map(([qui, x, s], i) => (
      <g key={qui}>
        <Cartable x={x + 10 * s} y={278 - 38 * s} s={s * 0.9} />
        <Perso qui={qui} x={x} y={280 + i * 2} s={s} jambes={qui === 'fatima' ? undefined : 'M-7 -26 L-14 -5 h-6 M7 -26 L12 -7 h5'} regard={[-2.4, 0]} yeux={qui === 'amin' ? 'fermes' : 'ouverts'} devant={qui === 'salim' ? ['M-12 -60 Q-22 -58 -3 -74'] : []} bras={qui === 'salim' ? ['M12 -60 Q23 -50 22 -36'] : undefined} />
      </g>
    ))}
  </Fond>
)

/* ---------- Feuille 5 : le retour ---------- */

const MaisonEncre = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Forme d="M-54 0 V-84 H54 V0 Z" ton="blanc" />
    <Forme d="M-60 -84 H60 V-94 H-60 Z M-52 -94 v-9 h12 v9 M-20 -94 v-9 h12 v9 M12 -94 v-9 h12 v9 M40 -94 v-9 h12 v9" ton="orange" />
    <Forme d="M-14 0 V-38 a14 14 0 0 1 28 0 V0 Z" ton="brun" />
    <Forme d="M-44 -40 v-18 a9 9 0 0 1 18 0 v18 Z M26 -40 v-18 a9 9 0 0 1 18 0 v18 Z" ton="bleu" w={2} />
  </g>
)

/** Il rentre, et le ballon aussi. */
const Jour51 = () => (
  <Fond mur="bleu" sol="vert" y={184} eau={[214, 44, 32]}>
    <Astre x={150} y={52} r={17} />
    <Ecole x={346} y={186} s={0.62} />
    <Forme d="M-10 263 Q150 262 238 226 Q300 206 336 186 L354 186 Q330 222 290 250 Q240 288 150 310 H-10 Z" ton="creme" />
    <MaisonEncre x={74} y={240} s={1.16} />
    <Cartable x={230} y={224} s={1.4} />
    <Perso qui="rashid" x={220} y={276} s={1.55} tilt={-3} jambes="M-7 -26 L-15 -5 h-6 M7 -26 L14 -8 h5" bras={['M-12 -60 Q-26 -52 -30 -40']} regard={[-2.4, 0]} />
    <Balle x={250} y={204} r={19} />
    <Membre d="M238 180 Q272 184 262 212" ton="vert" l={10} />
    <Forme d="M260 206 a7 7 0 1 0 0.1 0 Z" ton="peau" />
  </Fond>
)

/** Il salue sa mère, une main sur le cœur ; derrière elle, il y a quelqu'un. */
const Jour52 = () => (
  <Fond mur="creme" sol="brun" eau={[352, 48, 32]}>
    <Forme d="M26 238 V44 Q26 30 40 30 H176 Q190 30 190 44 V238 Z" ton="jaune" o={0.6} />
    <Ligne d="M20 240 V44 Q20 24 40 24 H176 Q196 24 196 44 V240" w={4.4} />
    <Perso qui="fatima" x={62} y={256} s={1.24} regard={[3, 0]} />
    <Perso qui="mere" x={126} y={262} s={1.42} yeux="rient" bras={['M-13 -93 Q-28 -76 -26 -54', 'M13 -93 Q34 -84 38 -66']} regard={[2, 0]} />
    <Perso qui="rashid" x={274} y={272} s={1.6} flip tilt={3} tete={[3, 2, 14]} bras={['M-12 -60 Q-23 -50 -22 -36']} devant={['M12 -60 Q24 -44 3 -45']} yeux="rient" bouche="M-6 7 Q0 13 7 6" />
    <Balle x={352} y={262} r={17} />
  </Fond>
)

/** Le savon s'échappe. */
const Jour53 = () => (
  <Fond mur="bleu" eau={[54, 48, 30]} y={268}>
    <Perso qui="rashid" x={196} y={318} s={2.1} tete={[2, 0, 8]} regard={[4, -2]} bouche={PARLE} bras={['M-12 -60 Q-34 -50 -14 -38', 'M12 -60 Q34 -50 14 -38']} />
    <Forme d="M92 232 H304 Q300 286 252 294 H146 Q96 286 92 232 Z" ton="ocre" />
    <Forme d="M92 232 Q198 212 304 232 Q198 254 92 232 Z" ton="bleu" />
    <Forme d="M162 226 q-6 -14 8 -16 q14 -8 22 4 q14 -10 24 2 q16 -2 14 12 q-34 12 -68 -2 Z" ton="peau" />
    <Bulles at={[[150, 222, 13], [174, 208, 11], [198, 220, 14], [222, 208, 11], [244, 224, 12], [130, 200, 6], [262, 196, 7], [118, 160, 5], [286, 166, 6]]} />
    <Forme d="M308 92 q4 -12 18 -9 l22 6 q12 4 9 16 q-4 12 -17 9 l-22 -6 q-13 -4 -10 -16 Z" ton="rose" />
    <Ligne d="M322 96 l22 6" w={2} />
    <Ligne d="M296 124 q-14 14 -22 36 M314 128 q-8 14 -12 30 M332 128 q-2 10 -4 18" w={3} o={0.55} />
  </Fond>
)

/** Une assiette bien remplie. */
const Jour54 = () => (
  <Fond mur="creme" sol="brun" eau={[58, 262, 28]}>
    <Fenetre x={288} y={34} w={80} h={76} ciel="aube">
      <Astre x={24} y={26} r={9} />
    </Fenetre>
    <Perso qui="mere" x={92} y={264} s={1.46} yeux="rient" bras={['M-13 -93 Q-28 -76 -24 -54']} />
    <Perso qui="rashid" x={270} y={274} s={1.62} regard={[-3, 2]} bouche={RIT} bras={['M-12 -60 Q-26 -44 -18 -38', 'M12 -60 Q26 -44 24 -38']} />
    <Forme d="M132 206 H384 L394 222 H122 Z" ton="brun" />
    <Forme d="M134 222 h12 V284 h-12 Z M368 222 h12 V284 h-12 Z" ton="brun" />
    <Assiette x={216} y={206} s={1.7} plein="orange" />
    <Vapeur x={214} y={174} s={1.05} />
    <Membre d="M112 130 Q140 136 160 156" ton="rose" l={11} />
    <Forme d="M160 148 a8 8 0 1 0 0.1 0 Z" ton="peau" />
    <Forme d="M162 152 L190 176 L186 181 L158 157 Z M186 172 q14 0 14 10 q-10 10 -20 2 Z" ton="gris" />
    <Forme d="M306 200 q8 -7 18 -2 h32 v5 h-32 q-10 5 -18 -3 Z" ton="gris" w={2} />
    <Balle x={258} y={266} r={16} />
  </Fond>
)

/* ---------- Feuille 6 : une assiette de plus ---------- */

const BureauEncre = ({ x, y, w = 200 }: { x: number; y: number; w?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <Forme d={`M${-w / 2} 0 H${w / 2} V12 H${-w / 2} Z`} ton="brun" />
    <Forme d={`M${-w / 2 + 8} 12 h12 V72 h-12 Z M${w / 2 - 58} 12 h50 V72 h-50 Z`} ton="brun" />
    <Ligne d={`M${w / 2 - 52} 40 h38 M${w / 2 - 36} 26 h6 M${w / 2 - 36} 56 h6`} w={2} />
  </g>
)

/** Il revoit ses leçons, le doigt sur la ligne. */
const Jour61 = () => (
  <Fond mur="aube" sol="brun" eau={[356, 252, 28]}>
    <Fenetre x={38} y={30} w={96} h={88} ciel="jaune">
      <Astre x={64} y={38} r={12} />
    </Fenetre>
    <Forme d="M286 188 h62 v10 h-62 Z M290 176 h54 v12 h-54 Z M294 166 h50 v10 h-50 Z" ton="rose" />
    <Perso qui="rashid" x={204} y={274} s={1.74} regard={[-1, 3.4]} bouche="M-4 8 H4" bras={['M-12 -60 Q-32 -48 -20 -78']} />
    <BureauEncre x={214} y={198} w={300} />
    <Ouvert x={206} y={204} s={1.5} />
    <Membre d="M228 172 Q256 186 236 186" ton="vert" l={11} />
    <Forme d="M236 178 q8 2 8 9 q-2 8 -10 7 l-14 -6 q-4 -4 2 -6 Z" ton="peau" w={2.2} />
    <Ligne d="M212 194 q3 -14 10 -22 M222 172 l-6 1 M222 172 l2 6" c={LAVIS.rouge} w={3} />
    <Balle x={160} y={262} r={16} />
  </Fond>
)

/** Le cahier est fermé : il a fini. */
const Jour62 = () => (
  <Fond mur="orange" sol="brun" eau={[350, 60, 28]}>
    <Fenetre x={30} y={26} w={126} h={118} ciel="aube" croix={false}>
      <Tache d="M2 78 Q60 62 124 80 V116 H2 Z" ton="orange" o={0.9} />
      <Forme d="M80 86 a18 18 0 0 1 36 0 Z" ton="rouge" o={0.9} w={2} />
      <Minaret x={42} y={118} s={0.72} />
      <Voix x={42} y={36} s={0.46} />
    </Fenetre>
    <Perso qui="rashid" x={246} y={274} s={1.74} tete={[-2, 0, -8]} regard={[-3, -1]} bouche="M-5 8 Q0 11 5 8" bras={['M-12 -60 Q-36 -62 -24 -86', 'M12 -60 Q30 -46 24 -38']} />
    <BureauEncre x={236} y={204} w={290} />
    <Forme d="M190 188 L268 184 L278 200 H182 Z" ton="bleu" />
    <Ligne d="M200 193 L262 190" w={2} />
    <Forme d="M212 184 L250 180 L257 182 L251 185 L213 189 Z" ton="orange" w={2} />
    <Forme d="M308 192 h50 v10 h-50 Z M312 181 h44 v11 h-44 Z M310 171 h46 v10 h-46 Z" ton="rose" />
  </Fond>
)

/** L'appel du couchant ; il part vers la mosquée. */
const Jour63 = () => (
  <Fond mur="orange" sol="brun" y={196} eau={[352, 250, 30]}>
    <Tache d="M10 120 Q200 96 392 124 V196 H10 Z" ton="rouge" o={0.36} />
    <Forme d="M262 196 a34 34 0 0 1 68 0 Z" ton="rouge" o={0.9} />
    <Ligne d="M250 172 l-12 -8 M270 152 l-7 -12 M296 144 V130 M322 152 l7 -12 M342 172 l12 -8" c={LAVIS.rouge} w={3.4} />
    <Forme d="M44 200 V140 H146 V200 Z" ton="creme" />
    <Forme d="M56 140 Q54 104 95 92 Q136 104 134 140 Z" ton="vert" />
    <Ligne d="M95 92 V82" />
    <Forme d="M84 200 V172 a11 11 0 0 1 22 0 V200 Z" ton="brun" w={2} />
    <Minaret x={164} y={200} s={1.12} />
    <Voix x={164} y={76} s={0.86} />
    <Forme d="M80 200 Q120 224 128 246 Q142 284 214 310 H410 V268 Q246 262 204 236 Q160 212 112 200 Z" ton="creme" />
    <Perso qui="amin" x={118} y={226} s={0.5} dos />
    <Perso qui="rashid" x={248} y={282} s={1.28} tilt={-3} coiffe jambes="M-7 -26 L-15 -5 h-6 M7 -26 L14 -8 h5" regard={[-2.6, -0.6]} bras={['M-12 -60 Q-26 -50 -28 -38', 'M12 -60 Q24 -50 24 -38']} />
  </Fond>
)

/** Le dîner : quatre assiettes, quatre personnes. */
const Jour64 = () => (
  <Fond mur="nuit" sol="brun" y={188} eau={[42, 50, 28]}>
    <circle cx="200" cy="62" r="84" fill={LAVIS.jaune} opacity="0.55" />
    <Ligne d="M200 8 V34" />
    <Forme d="M184 34 H216 L228 58 H172 Z" ton="ocre" />
    <Forme d="M192 58 q8 12 16 0 Z" ton="orange" o={1} w={2} />
    <Perso qui="pere" x={138} y={250} s={1.12} yeux="rient" bras={['M-13 -93 Q-30 -76 -22 -52', 'M13 -93 Q30 -76 22 -50']} />
    <Perso qui="mere" x={262} y={250} s={1.12} yeux="rient" bras={['M-13 -93 Q-30 -76 -22 -50', 'M13 -93 Q30 -76 22 -52']} />
    <Perso qui="rashid" x={50} y={290} s={1.3} jambes="M-10 -10 Q-32 -10 -28 -3 L14 -4 M10 -10 Q32 -10 28 -3 L-14 -4" corps="M-12 -54 Q0 -57 12 -54 L20 -6 Q0 -2 -20 -6 Z" tete={[0, 12, 0]} regard={[3, 1]} bouche={RIT} bras={['M-12 -48 Q-26 -34 -18 -20', 'M12 -48 Q30 -44 40 -36']} />
    <Perso qui="fatima" x={350} y={290} s={1.3} jambes="M-10 -10 Q-32 -10 -28 -3 L14 -4 M10 -10 Q32 -10 28 -3 L-14 -4" corps="M-12 -54 Q0 -57 12 -54 L24 -4 Q0 0 -24 -4 Z" tete={[0, 12, 0]} regard={[-3, 1]} bras={['M-12 -48 Q-30 -44 -40 -36', 'M12 -48 Q26 -34 18 -20']} />
    <Forme d="M96 236 a104 34 0 1 0 208 0 a104 34 0 1 0 -208 0 Z" ton="brun" />
    <Ligne d="M108 236 a92 28 0 1 0 184 0 a92 28 0 1 0 -184 0 Z" w={1.8} />
    <Assiette x={200} y={236} s={1.5} plein="orange" />
    <Vapeur x={200} y={208} s={0.8} />
    <Assiette x={156} y={217} s={0.66} />
    <Assiette x={246} y={217} s={0.66} />
    <Assiette x={132} y={248} s={0.74} />
    <Assiette x={268} y={248} s={0.74} />
  </Fond>
)

/* ---------- Feuille 7 : celle qu'on n'avait pas vue ---------- */

/** Cette fois, elle est au milieu, et c'est lui qui se cache. */
const Jour71 = () => (
  <Fond mur="creme" eau={[48, 62, 30]}>
    <g transform="translate(330 238)">
      <PorteEntrouverte x={0} y={0} h={128}>
        <Perso qui="rashid" x={50} y={2} s={0.9} regard={[-2, 0]} bouche={RIT} />
      </PorteEntrouverte>
    </g>
    <Medaillon ton="prune" nom="فَاطِمَةُ">
      <Perso qui="fatima" x={200} y={330} s={2.35} bras={['M-12 -60 Q-24 -50 -23 -36', 'M12 -60 Q24 -50 23 -36']} bouche="M-6 7 Q0 13 7 6" />
    </Medaillon>
  </Fond>
)

/** La lampe à droite, la prière de l'aube à gauche. */
const Jour72 = () => (
  <Fond mur="nuit" sol="creme" eau={[366, 48, 26]}>
    <Fenetre x={40} y={34} w={76} h={74} ciel="aube">
      <Ligne d="M8 58 Q38 40 68 58" c={LAVIS.orange} w={3} />
    </Fenetre>
    <Tapis x={90} y={266} w={112} />
    <Perso qui="fatima" x={90} y={258} s={1.34} dos coiffe bras={[]} corps="M-14 -62 Q0 -66 14 -62 L24 -6 Q0 0 -24 -6 Z" />
    <Forme d="M168 262 Q160 236 172 226 V214 H184 V226 Q196 236 188 262 Z M188 236 q14 -2 12 -14" ton="ocre" />
    <Ligne d="M210 20 Q206 150 210 288" w={2} o={0.55} />
    <Fenetre x={232} y={36} w={66} h={66} ciel="nuit">
      <Croissant x={34} y={30} s={0.72} />
    </Fenetre>
    <Forme d="M296 216 H396 V246 H296 Z" ton="brun" />
    <Forme d="M296 204 H396 V222 H296 Z" ton="blanc" />
    <Perso qui="fatima" x={330} y={274} s={1.3} jambes="M-9 -36 V-4 h-5 M8 -36 V-4 h5" corps="M-11 -74 Q0 -77 11 -74 L22 -36 Q0 -30 -22 -36 Z" tete={[0, -8, 0]} regard={[-3, 1]} bras={['M-12 -68 Q-30 -66 -40 -62', 'M12 -68 Q24 -58 22 -44']} />
    <Forme d="M242 222 H280 V230 H242 Z M248 230 V262 M274 230 V262" ton="brun" />
    <Lampe x={261} y={222} s={0.82} />
  </Fond>
)

/** Une élève appliquée. */
const Jour73 = () => (
  <Fond mur="rose" sol="brun" eau={[42, 250, 28]}>
    {(
      [
        [52, 52, -5, 'M-16 6 q8 -16 16 0 t16 0'],
        [118, 40, 4, 'M-12 8 a8 8 0 1 1 0.1 0 M4 10 l10 -14'],
        [334, 56, -4, 'M-14 10 H14 M-8 10 V-4 L0 -12 L8 -4 V10'],
      ] as const
    ).map(([x, y, tilt, d]) => (
      <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
        <Forme d="M-25 -20 H25 V20 H-25 Z" ton="blanc" w={2} />
        <Ligne d={d} w={2} />
        <Ligne d="M0 -20 h0.1" w={6} c={LAVIS.rouge} />
      </g>
    ))}
    <Forme d="M70 192 h66 v11 h-66 Z M76 180 h58 v12 h-58 Z M72 169 h60 v11 h-60 Z M80 159 h50 v10 h-50 Z" ton="bleu" />
    <Perso qui="fatima" x={218} y={278} s={1.8} regard={[-1, 3]} bouche="M-5 8 H6 M1 8 q1 5 4 5 q3 -1 1 -5" bras={['M-12 -60 Q-30 -48 -24 -38']} />
    <BureauEncre x={214} y={203} w={320} />
    <Forme d="M176 200 L184 188 H262 L270 200 Z" ton="blanc" />
    <Ligne d="M194 192 h30 M190 196 h44" w={1.8} />
    <Membre d="M240 172 Q264 184 250 188" ton="prune" l={11} />
    <Forme d="M250 181 a7.4 7.4 0 1 0 0.1 0 Z" ton="peau" />
    <Forme d="M236 194 L262 170 L266 174 L241 198 L234 199 Z" ton="jaune" w={2} />
    <Lampe x={330} y={203} s={1.05} />
  </Fond>
)

/** Trois personnes dans la cuisine, et une pile d'assiettes. */
const Jour74 = () => (
  <Fond mur="jaune" sol="brun" eau={[224, 46, 28]}>
    <Ligne d="M20 60 H132 M34 60 v10 M62 60 v12 M92 60 v10 M118 60 v12" w={3} />
    <Forme d="M24 70 h20 v14 q-10 8 -20 0 Z M82 70 h20 v14 q-10 8 -20 0 Z" ton="gris" w={2} />
    <Forme d="M56 72 l12 0 l-3 22 h-6 Z M112 72 h12 l-3 22 h-6 Z" ton="brun" w={2} />
    <Perso qui="mere" x={196} y={266} s={1.36} yeux="rient" regard={[-2, 0]} bras={['M-13 -93 Q-30 -80 -30 -66', 'M13 -93 Q28 -76 22 -58']} />
    <Perso qui="fatima" x={128} y={272} s={1.42} regard={[-3, 2]} bouche={RIT} />
    <Forme d="M22 222 H112 V284 H22 Z" ton="orange" o={0.7} />
    <Forme d="M50 284 V260 a17 17 0 0 1 34 0 V284 Z" ton="encre" />
    <Forme d="M58 284 q2 -16 9 -20 q8 6 9 20 Z" ton="rouge" o={1} w={2} />
    <Forme d="M26 180 H108 Q110 218 98 224 H36 Q24 218 26 180 Z" ton="gris" />
    <Forme d="M20 180 Q67 168 114 180 Q67 194 20 180 Z" ton="orange" />
    <Ligne d="M20 196 h-8 q-4 8 6 10 M112 196 h8 q4 8 -6 10" />
    <Forme d="M76 182 L102 136 L108 140 L84 186 Z" ton="brun" w={2.2} />
    <Membre d="M113 188 Q100 176 104 152" ton="prune" l={10} />
    <Forme d="M104 142 a7 7 0 1 0 0.1 0 Z" ton="peau" />
    <Vapeur x={58} y={158} s={1.2} />
    <Perso qui="rashid" x={318} y={280} s={1.5} jambes="M-7 -26 L-15 -5 h-6 M7 -26 L14 -8 h5" regard={[-2.4, 3]} bouche="M-4 9 H5" bras={['M-12 -60 Q-26 -44 -10 -34', 'M12 -60 Q26 -44 10 -34']} />
    {[228, 219, 210, 201, 192, 183, 174].map((y, i) => (
      <Forme key={y} d={`M${286 + (i % 2) * 3} ${y - 5} Q318 ${y - 9} ${350 + (i % 2) * 3} ${y - 5} Q344 ${y + 4} 318 ${y + 4} Q292 ${y + 4} ${286 + (i % 2) * 3} ${y - 5} Z`} ton="blanc" w={2.2} />
    ))}
    <Forme d="M298 228 a7 7 0 1 0 0.1 0 Z M338 228 a7 7 0 1 0 0.1 0 Z" ton="peau" />
  </Fond>
)

/** Elle dessine, par terre, au milieu de ses feuilles. */
const Jour75 = () => (
  <Fond mur="creme" sol="brun" y={150} eau={[360, 40, 28]}>
    <Fenetre x={36} y={24} w={84} h={72} ciel="jaune">
      <Astre x={56} y={32} r={11} />
    </Fenetre>
    {(
      [
        [336, 180, 12, 'M-14 6 a7 7 0 1 1 0.1 0 M2 8 l12 -16'],
        [72, 186, -10, 'M-16 8 H16 M-9 8 V-4 L0 -11 L9 -4 V8'],
        [330, 254, -8, 'M-18 4 q9 -14 18 0 t18 0 M-6 -8 h0.1'],
        [118, 256, 9, 'M-14 -8 h28 M-14 0 h20 M-14 8 h26'],
      ] as const
    ).map(([x, y, tilt, d]) => (
      <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${tilt}) scale(1.25)`}>
        <Forme d="M-28 -18 H28 L32 18 H-32 Z" ton="blanc" w={2} />
        <Ligne d={d} w={2} />
      </g>
    ))}
    <Perso qui="fatima" x={216} y={246} s={1.72} jambes="M-10 -10 Q-34 -10 -30 -3 L14 -4 M10 -10 Q34 -10 30 -3 L-14 -4" corps="M-12 -54 Q0 -57 12 -54 L26 -4 Q0 2 -26 -4 Z" tete={[0, 12, 6]} regard={[0, 3]} bras={['M-12 -48 Q-30 -34 -20 -12']} />
    <path d="M190 122 q6 -4 9 1 q1 6 -5 7 q-6 -2 -4 -8 Z" fill={LAVIS.encre} opacity="0.75" />
    {/* Sur sa feuille, un lit, une lune : on l'a déjà vue. */}
    <Forme d="M160 252 H272 L286 292 H148 Z" ton="blanc" />
    <Ligne d="M176 262 a7 7 0 1 0 8 8 a6 6 0 0 1 -8 -8 M214 278 h48 M214 278 v8 M262 278 v8 M222 276 q2 -9 10 -9 M238 276 v-9 a5 5 0 1 1 0.1 0" w={2} />
    <Membre d="M238 172 Q276 200 250 236" ton="prune" l={11} />
    <Forme d="M250 230 a7.4 7.4 0 1 0 0.1 0 Z" ton="peau" />
    <Forme d="M240 252 L258 226 L263 229 L246 255 L239 257 Z" ton="orange" w={2} />
  </Fond>
)

export const PHOTOS_13 = {
  jour11: Jour11, jour12: Jour12, jour13: Jour13, jour14: Jour14,
  jour21: Jour21, jour22: Jour22, jour23: Jour23, jour24: Jour24,
  jour31: Jour31, jour32: Jour32, jour33: Jour33,
  jour41: Jour41, jour42: Jour42, jour43: Jour43, jour44: Jour44,
  jour51: Jour51, jour52: Jour52, jour53: Jour53, jour54: Jour54,
  jour61: Jour61, jour62: Jour62, jour63: Jour63, jour64: Jour64,
  jour71: Jour71, jour72: Jour72, jour73: Jour73, jour74: Jour74, jour75: Jour75,
} satisfies Record<string, () => ReactNode>

/* ---------- La couverture (800 × 450) ---------- */

const PENDUES = [Jour11, Jour24, Jour32, Jour44, Jour51, Jour64, Jour71]

/** Sept feuilles sur une corde, dans la palmeraie, et l'âne qui les garde de très près. */
export const Corde = () => (
  <>
    <path d="M0 0 H800 V450 H0 Z" fill="#c4e6f5" />
    <circle cx="668" cy="70" r="70" fill="#fff3c4" opacity="0.6" />
    <circle cx="668" cy="70" r="42" fill="#ffe08a" />
    <Cloud x={180} y={56} s={0.9} />
    <Cloud x={470} y={40} s={0.7} />
    <path d="M0 300 Q170 256 360 292 T800 278 V450 H0 Z" fill="#e2b878" />
    <path d="M0 346 Q240 316 470 344 T800 334 V450 H0 Z" fill="#ecd09a" />
    <Palm x={40} y={404} s={1.42} />
    <Palm x={756} y={404} s={1.42} />
    <path d="M46 126 Q400 214 756 126" stroke="#8a6a3a" strokeWidth="4.6" fill="none" />
    {PENDUES.map((Dessin, i) => {
      // La première est à droite ; l'âne est au bout, à gauche.
      const x = 676 - i * 93
      const y = 126 + 44 * (1 - ((x - 400) / 350) ** 2)
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${(x - 400) / 60})`}>
          <path d="M-43 -3 H43 V62 H-43 Z" fill="#000" opacity="0.12" transform="translate(4 5)" />
          <svg x="-43" y="-2" width="86" height="64.5" viewBox="0 0 400 300">
            {i === 6 && (
              <clipPath id="croquee">
                <path d="M0 0 H400 V300 H112 Q104 262 74 268 Q66 236 38 242 Q30 214 0 214 Z" />
              </clipPath>
            )}
            <g clipPath={i === 6 ? 'url(#croquee)' : undefined}>
              <Dessin />
            </g>
          </svg>
          <path d="M-26 -9 h7 v17 h-7 z M19 -9 h7 v17 h-7 z" fill={i % 2 ? '#0ea5a4' : '#e2674a'} />
        </g>
      )
    })}
    <Pose x={92} y={436} s={2.1} flip>
      <IMAGES_04.ane />
    </Pose>
    <path d="M184 342 l19 -7 l5 15 l-15 8 q-3 -9 -9 -16 Z" fill={PAPIER} stroke="#d8c49c" strokeWidth="2" strokeLinejoin="round" />
    <Personnage look={FIGURES.karim} x={352} y={430} s={1.12} flip left="leve" right="tendu" face="surpris" still />
    <DeDos look={FIGURES.bilal} x={560} y={436} s={1.34} />
    <g transform="translate(616 356) rotate(-14)">
      <circle cx="-9" cy="0" r="8.6" fill="#e8f6fb" stroke="#46556e" strokeWidth="3" />
      <circle cx="11" cy="0" r="8.6" fill="#e8f6fb" stroke="#46556e" strokeWidth="3" />
    </g>
  </>
)

/* ---------- La dernière page (400 × 300) ---------- */

const SEPIA: Record<'garcon' | 'fille', Look> = {
  garcon: { robe: '#c49a5e', pants: '#7d5c37', hair: '#4a3520', messy: true, skin: '#e2be8c' },
  fille: { robe: '#a97f4d', long: true, hair: '#4a3520', skin: '#e2be8c' },
}
/** Une vieille photo, au bord dentelé : lui et son ballon, elle et son crayon. Les deux mots écrits dessous se lisent sur la page. */
export const DeuxEnfants = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#fdf6e2" />
    <path d={`M0 0 H400 V300 H0 Z ${[...Array(20).keys()].map((i) => `M${i * 20 + 4} 0 a6 6 0 0 0 12 0 Z M${i * 20 + 4} 300 a6 6 0 0 1 12 0 Z`).join(' ')} ${[...Array(15).keys()].map((i) => `M0 ${i * 20 + 4} a6 6 0 0 1 0 12 Z M400 ${i * 20 + 4} a6 6 0 0 0 0 12 Z`).join(' ')}`} fill="#d9c48f" fillRule="evenodd" opacity="0" />
    {[...Array(20).keys()].flatMap((i) => [0, 300].map((y) => <circle key={`${i}-${y}`} cx={i * 20 + 10} cy={y} r="6" fill="#d5c39a" />))}
    {[...Array(15).keys()].flatMap((i) => [0, 400].map((x) => <circle key={`${x}-${i}`} cx={x} cy={i * 20 + 10} r="6" fill="#d5c39a" />))}
    <path d="M24 22 H376 V240 H24 Z" fill="#ead6a4" />
    <clipPath id="vieille-photo">
      <path d="M24 22 H376 V240 H24 Z" />
    </clipPath>
    <g clipPath="url(#vieille-photo)">
      <path d="M24 196 Q200 184 376 198 V240 H24 Z" fill="#cfae74" />
      <path d="M96 46 H330 V198 H96 Z" fill="#f3e4bd" />
      <path d="M86 36 H340 V50 H86 Z" fill="#b98f57" />
      <path d="M184 198 V122 a26 26 0 0 1 52 0 V198 Z" fill="#8a6538" />
      <path d="M116 132 V100 a15 15 0 0 1 30 0 V132 Z M282 132 V100 a15 15 0 0 1 30 0 V132 Z" fill="#c9ab74" stroke="#8a6538" strokeWidth="3" />
      <path d="M44 198 Q48 120 60 74 L68 76 Q60 130 60 198 Z" fill="#8a6538" />
      <path d="M64 76 Q36 52 14 72 Q40 66 64 76 Q44 40 22 40 Q50 48 64 76 Q74 40 98 44 Q74 52 64 76 Q88 58 104 80 Q86 70 64 76 Z" fill="#a08552" />
      <Personnage look={SEPIA.garcon} x={148} y={232} s={1.04} face="rire" still />
      <circle cx="184" cy="176" r="17" fill="#d8b377" stroke="#6b4b27" strokeWidth="2.6" />
      <path d="M168 171 Q184 182 200 171 M176 162 Q182 176 177 191 M193 162 Q188 176 193 191" stroke="#6b4b27" strokeWidth="2" fill="none" />
      <path d="M170 146 Q196 158 188 188" stroke="#c49a5e" strokeWidth="12" fill="none" strokeLinecap="round" />
      <circle cx="187" cy="190" r="6.4" fill="#e2be8c" />
      <Personnage look={SEPIA.fille} x={258} y={232} s={0.98} still />
      <path d="M238 112 q-7 10 -4 18 q-6 8 -2 17 q-5 9 0 18" stroke="#4a3520" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M229 163 h9" stroke="#fdf6e2" strokeWidth="4" strokeLinecap="round" />
      <path d="M274 90 L300 78" stroke="#8a5a2a" strokeWidth="5" strokeLinecap="round" />
      <path d="M298 79 L304 76" stroke="#3a2a18" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 22 H376 V240 H24 Z" fill="#b98a3e" opacity="0.14" />
    </g>
    <path d="M306 22 Q350 40 376 90 V22 Z" fill="#fff6da" opacity="0.4" />
    {/* Deux mots au crayon, presque effacés. */}
    <path d="M172 262 q-5 9 -13 4 q-6 7 -14 2 q-8 5 -16 -2 M284 262 q-6 8 -14 3 q-6 8 -15 2 q-7 4 -13 -3" stroke="#8a7650" strokeWidth="2.8" fill="none" strokeLinecap="round" opacity="0.75" />
  </>
)

/* ---------- Les quatre clés de Laylâ, en carton (70 × 112) ---------- */

const CARTON = { fill: '#e0ba82', stroke: '#a87b42', strokeWidth: 2.6, strokeLinejoin: 'round' } as const
const FEUTRE = { stroke: '#3a2b1d', strokeWidth: 3.6, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const
/** Le signe dessiné sur chacune, autour de (35, 34). */
const SIGNES = {
  image: (
    <>
      <path d="M17 34 Q35 17 53 34 Q35 51 17 34 Z" {...FEUTRE} fill="#fffaf0" />
      <circle cx="35" cy="34" r="6.4" fill="#0b7a79" stroke="#3a2b1d" strokeWidth="3" />
    </>
  ),
  dedans: (
    <>
      <path d="M35 17 Q53 20 51 37 Q48 50 35 52 Q22 50 19 37 Q17 20 35 17 Z" {...FEUTRE} fill="#c08a4c" />
      <path d="M35 17 V52 M28 24 Q23 30 27 36 Q23 42 29 46 M42 24 Q47 30 43 36 Q47 42 41 46" {...FEUTRE} strokeWidth="2.6" />
    </>
  ),
  suite: <path d="M53 34 H18 M29 22 L17 34 L29 46" {...FEUTRE} stroke="#c2410c" strokeWidth="5" />,
  retour: <path d="M20 47 H42 Q53 46 53 35.5 Q53 25 42 24 H20 M29 14.5 L19 24 L29 33.5" {...FEUTRE} stroke="#7442b0" strokeWidth="4.6" />,
}
export const CleEnCarton = ({ cle, className }: { cle: keyof typeof SIGNES; className?: string }) => (
  <svg viewBox="0 0 70 112" aria-hidden className={className}>
    <path d="M28 60 H42 V106 H28 Z M42 78 h13 v9 h-6 v5 h-7 Z M42 97 h10 v9 h-10 Z" {...CARTON} />
    <path d="M35 4 a30 30 0 1 1 -0.1 0 Z" {...CARTON} />
    <path d="M31 68 V102 M35.5 70 V102 M12 22 Q16 13 25 9.6" stroke="#f3d9ae" strokeWidth="2" strokeLinecap="round" fill="none" />
    {SIGNES[cle]}
  </svg>
)
