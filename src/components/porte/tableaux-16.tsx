/**
 * Les dessins de la porte 16. Un seul salon, cinq soirs : la lune grossit, et il y a chaque soir un peu plus de monde autour du fauteuil. Puis les feuilles de l'enveloppe, et l'entrée, le dernier soir.
 * Personne de sacré n'y est dessiné, et rien n'illustre un verset : autour des sourates, on ne voit que ceux qui écoutent. Le poème n'a que des paysages, sans personne. Un Coran n'y montre que des traits.
 */
import { useId, type ReactNode } from 'react'
import { Mosquee, Pose } from '../livre/objets'
import { DeDos, FIGURES, Personnage, type Face, type Look } from '../livre/personnages'
import { Bird, Cloud, Palm } from '../scenes/parts'
import { ChatRond } from './images-10'
import { IMAGES_04 } from './images-04'
import { Datte, Timbre } from './pieces'
import { LivreFerme } from './tableaux-15'

/** Jaddî, comme à la porte 15. */
const JADDI: Look = { robe: '#7f9c6a', long: true, cap: '#ffffff', beard: '#f1efe9', skin: '#eab48c' }
const PAPA: Look = { robe: '#6aa37c', pants: '#3a4a66', hair: '#3a2a1c', beard: '#3a2a1c', skin: '#eab48c' }
const MAMAN: Look = { robe: '#3f7f8c', long: true, scarf: '#f0c4a4', skin: '#f2c29b' }
const VOISINE: Look = { robe: '#c4703a', long: true, hair: '#8f8a88', glasses: true, skin: '#f2c9a8' }
const VOISIN: Look = { robe: '#8a94a8', pants: '#4a4f5c', hair: '#a9a3a0', glasses: true, skin: '#eab48c' }
/** Dans le téléphone. De Ghâlib, on reconnaît la casquette. */
const GHALIB: Look = { robe: '#e0a53a', pants: '#46597a', hair: '#2b2118', cap: '#d9483b', skin: '#bd7f55' }
const OR = '#d9a03c'
const VERT = '#0b6b57'
const NUIT = '#26365f'
const LUNE = '#ffe9a8'

/* ---------- La lune des cinq soirs ---------- */

/** Ce qui en est éclairé, du mercredi au dimanche. Le côté droit est plein, l'autre se remplit. */
const PHASES = [0.8, 0.88, 0.94, 0.98, 1]
const Lune = ({ x, y, r, n }: { x: number; y: number; r: number; n: number }) => {
  const bord = r * (2 * PHASES[n - 1]! - 1)
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.75} fill={LUNE} opacity="0.13" />
      <circle r={r} fill="#51608f" />
      <path d={`M0 ${-r} A${r} ${r} 0 0 1 0 ${r} A${bord} ${r} 0 0 1 0 ${-r} Z`} fill={LUNE} />
      <circle cx={r * 0.3} cy={-r * 0.3} r={r * 0.17} fill="#f2d487" />
      <circle cx={r * 0.12} cy={r * 0.36} r={r * 0.24} fill="#f2d487" />
      <circle cx={r * 0.62} cy={r * 0.16} r={r * 0.11} fill="#f2d487" />
    </g>
  )
}
/** Celle d'un soir, toute seule, à côté du nom de sa sourate. */
export const LuneDuSoir = ({ n, className = '' }: { n: number; className?: string }) => (
  <svg viewBox="-24 -24 48 48" aria-hidden className={`rounded-full bg-[#26365f] ${className}`}>
    <Lune x={0} y={0} r={14} n={n} />
  </svg>
)

/** Le bout d'écorce resté collé sur la feuille de Bilâl. */
export const Ecorce = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 56 40" aria-hidden className={className}>
    <path d="M4 12 Q10 3 24 6 Q34 1 48 8 Q55 14 51 24 Q54 33 41 34 Q31 40 20 34 Q7 36 6 26 Q1 19 4 12 Z" fill="#8a5a33" />
    <path d="M9 14 Q22 9 45 13 M8 22 Q24 17 48 22 M13 29 Q26 25 42 29" stroke="#5c391e" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M30 18 q-7 0 -8 5 q7 3 11 -1 q3 -5 -3 -4 Z" fill="#6cbb5c" />
  </svg>
)

/* ---------- Ceux qui écoutent ---------- */

interface Assise {
  look: Look
  x: number
  y: number
  s?: number
  flip?: boolean
  face?: Face
  left?: 'bas' | 'tendu' | 'leve'
  right?: 'bas' | 'tendu' | 'leve'
  hold?: ReactNode
  holdLeft?: ReactNode
}

/** Assis par terre, en tailleur ; `devant` : ce qu'il tient sur ses genoux. */
const AuSol = ({ look, x, y, s = 1.15, flip = false, devant, ...pose }: Assise & { devant?: ReactNode }) => {
  const tissu = look.long ? look.robe : (look.pants ?? '#6b3f22')
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="0" rx="50" ry="7" fill="#000" opacity="0.14" />
      <svg x="-85" y="-185" width="170" height="160" viewBox="-85 -185 170 160">
        <Personnage look={look} y={24} still {...pose} />
      </svg>
      <path d="M-45 -11 Q-44 -31 -15 -33 H15 Q44 -31 45 -11 Q45 1 30 1 Q12 1 0 -7 Q-12 1 -30 1 Q-45 1 -45 -11 Z" fill={tissu} />
      <path d="M-31 -13 Q-10 -20 9 -5 M31 -13 Q12 -19 -2 -9" stroke="#000" strokeOpacity="0.18" strokeWidth="3" fill="none" strokeLinecap="round" />
      {devant}
    </g>
  )
}

const bois = { stroke: '#8a5426', strokeWidth: 7, strokeLinecap: 'round', fill: 'none' } as const
/** Ce sur quoi on s'assoit, le siège à la hauteur de 42 : on prend ce qu'on trouve. */
const SIEGES = {
  tabouret: () => (
    <>
      <path d="M-22 -40 L-29 0 M22 -40 L29 0 M-26 -16 H26" {...bois} />
      <path d="M-35 -48 H35 Q40 -44 35 -39 H-35 Q-40 -44 -35 -48 Z" fill="#c98d52" />
    </>
  ),
  chaise: () => (
    <>
      <path d="M-33 0 V-112 M33 0 V-112" {...bois} />
      <path d="M-33 -108 H33 V-92 H-33 Z M-33 -80 H33 V-70 H-33 Z" fill="#a8672f" />
      <path d="M-38 -46 H38 V-37 H-38 Z" fill="#c98d52" />
    </>
  ),
  balcon: () => (
    <>
      <path d="M-32 0 L30 -40 M32 0 L-30 -40 M-33 -38 V-108 M33 -38 V-108" stroke="#3f8f5c" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M-33 -106 H33 M-33 -92 H33 M-33 -78 H33 M-36 -42 H36" stroke="#6cbb7c" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  caisse: () => (
    <>
      <path d="M-46 -42 H46 V0 H-46 Z" fill="#d9483b" />
      <path d="M-49 -46 H49 V-33 H-49 Z" fill="#b8352b" />
      <path d="M-34 -36 h12 v12 h-12 z M22 -36 h12 v12 h-12 z" fill="#ffd166" />
    </>
  ),
} satisfies Record<string, () => ReactNode>

/** Assis sur un siège, de face. */
const Assis = ({ look, x, y, s = 1.2, flip = false, siege, ...pose }: Assise & { siege: keyof typeof SIEGES }) => {
  const Siege = SIEGES[siege]
  const { robe, long, pants = '#6b3f22' } = look
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="1" rx="42" ry="7" fill="#000" opacity="0.14" />
      <Siege />
      <svg x="-85" y="-185" width="170" height="143" viewBox="-85 -185 170 143">
        <Personnage look={look} y={10} still {...pose} />
      </svg>
      {long ? (
        <path d="M-25 -57 Q0 -62 25 -57 L31 -10 Q0 -3 -31 -10 Z" fill={robe} />
      ) : (
        <>
          <path d="M-25 -38 H-5 V-5 H-25 Z M5 -38 H25 V-5 H5 Z" fill={pants} />
          <path d="M-26 -56 H26 L29 -36 Q0 -31 -29 -36 Z" fill={pants} />
          <path d="M-26 -60 H26 V-52 Q0 -46 -26 -52 Z" fill={robe} />
        </>
      )}
      {long && <path d="M-22 -40 Q0 -34 22 -40" stroke="#000" strokeOpacity="0.14" strokeWidth="3" fill="none" strokeLinecap="round" />}
      <path d="M-24 -3 h18 M6 -3 h18" stroke="#5b3a1e" strokeWidth="7" strokeLinecap="round" />
    </g>
  )
}

/** Un Coran ouvert sur les genoux, vu par-dessus : des traits, et un cadre doré. */
const SurLesGenoux = () => (
  <g transform="translate(0 -45)">
    <path d="M0 17 Q-20 10 -41 14 V-16 Q-20 -20 0 -13 Q20 -20 41 -16 V14 Q20 10 0 17 Z" fill={VERT} />
    <path d="M0 13 Q-19 7 -38 10 V-15 Q-19 -18 0 -12 Z M0 13 Q19 7 38 10 V-15 Q19 -18 0 -12 Z" fill="#fffdf4" />
    <path d="M-4 8 Q-19 3 -34 6 V-11 Q-19 -14 -4 -9 Z M4 8 Q19 3 34 6 V-11 Q19 -14 4 -9 Z" fill="none" stroke={OR} strokeWidth="1.8" />
    <path d="M30 -7 Q19 -9 8 -5 M30 -2 Q19 -4 8 0 M-8 -5 Q-19 -9 -30 -7 M-8 0 Q-19 -4 -30 -2" stroke="#4a3a2a" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeDasharray="6 2.5 4 2.5" />
    <circle cx="-41" cy="8" r="6" fill="#f2c29b" />
    <circle cx="41" cy="8" r="6" fill="#f2c29b" />
  </g>
)

const The = ({ x = 0, y = 0, cuillere = false }: { x?: number; y?: number; cuillere?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-7 -10 H7 L5 8 H-5 Z" fill="#d5f0fa" opacity="0.9" />
    <path d="M-6.4 -5 H6.4 L5 7 H-5 Z" fill="#b5651d" />
    {cuillere && <path d="M2 -2 L9 -20" stroke="#a9b0b8" strokeWidth="2.6" strokeLinecap="round" />}
  </g>
)

/** Le chat des voisins, sur le coussin de Laylâ. */
const ChatAuCoussin = ({ x, y, s = 1, yeux }: { x: number; y: number; s?: number; yeux?: 'ouverts' | 'fermes' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="1" rx="54" ry="6" fill="#000" opacity="0.14" />
    <path d="M-50 -4 Q-56 -22 -38 -24 H38 Q56 -22 50 -4 Q46 3 0 3 Q-46 3 -50 -4 Z" fill="#f59e42" />
    <path d="M-44 -6 Q0 2 44 -6" stroke="#c9752a" strokeWidth="3" fill="none" strokeLinecap="round" />
    <ChatRond x={0} y={-17} yeux={yeux} />
  </g>
)

/* ---------- Le salon ---------- */

/** L'enveloppe de Médine, un peu trop épaisse, collée partout. */
const Epaisse = ({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M-34 -22 H34 Q38 -22 38 -18 V18 Q38 22 34 22 H-34 Q-38 22 -38 18 V-18 Q-38 -22 -34 -22 Z" fill="#e5c48c" stroke="#b98f4e" strokeWidth="2.4" />
    <path d="M-36 -19 L0 5 L36 -19" stroke="#b98f4e" strokeWidth="2.4" fill="none" strokeLinejoin="round" />
    <path d="M-10 4 q10 -6 20 0 q3 8 -4 9 q-3 5 -7 0 q-10 2 -9 -9 Z" fill="#fffaf0" opacity="0.92" />
    <path d="M18 -17 h14 v15 h-14 z" fill="#2f9a5b" stroke="#fff" strokeWidth="2" />
  </g>
)

/** Le mur, la fenêtre et sa lune, la lampe, l'étagère. `n` : quel soir. `lettre` : l'enveloppe attend encore là-haut. */
const Salon = ({ n, lettre = true, children }: { n: number; lettre?: boolean; children: ReactNode }) => (
  <>
    <path d="M0 0 H800 V450 H0 Z" fill="#e9d3b0" />
    {Array.from({ length: 11 }, (_, i) => (
      <path key={i} d={`M${20 + i * 76} 0 V352`} stroke="#e1c89f" strokeWidth="12" />
    ))}
    <circle cx="244" cy="128" r="150" fill="#ffe7a8" opacity="0.32" />
    <circle cx="244" cy="128" r="90" fill="#fff0c0" opacity="0.4" />
    <path d="M34 28 H194 V214 H34 Z" fill="#fff" />
    <path d="M46 40 H182 V202 H46 Z" fill={NUIT} />
    <path d="M66 62 h.1 M92 98 h.1 M70 140 h.1 M160 142 h.1 M100 56 h.1" stroke="#fff3cf" strokeWidth="5" strokeLinecap="round" />
    <Lune x={149} y={81} r={18} n={n} />
    <path d="M46 176 H74 V158 L92 144 L110 158 V176 H136 V164 H164 V176 H182 V202 H46 Z" fill="#18254a" />
    <path d="M86 162 h11 v11 h-11 z M146 178 h9 v9 h-9 z" fill="#ffd98a" />
    <path d="M114 40 V202 M46 122 H182" stroke="#fff" strokeWidth="6" />
    <path d="M22 210 H206 V223 H22 Z" fill="#c99a5c" />
    {/* L'étagère, le gros dictionnaire, et ce qui est posé contre lui. */}
    <path d="M598 76 H782 V87 H598 Z M598 146 H782 V157 H598 Z" fill="#a8672f" />
    <path d="M606 87 v10 h8 v-10 z M766 87 v10 h8 v-10 z M606 157 v10 h8 v-10 z M766 157 v10 h8 v-10 z" fill="#8a5426" />
    <path d="M714 14 H756 Q760 14 760 18 V76 H714 Z" fill="#7a4a2c" />
    <path d="M714 14 H722 V76 H714 Z" fill="#5c351d" />
    <path d="M722 26 H760 M722 64 H760" stroke="#d9a94e" strokeWidth="3.4" />
    {lettre && <Epaisse x={672} y={56} s={0.86} tilt={-9} />}
    {['#0ea5a4', '#ffd166', '#e2674a', '#7c5aa6', '#4caf72'].map((fill, i) => (
      <path key={fill} d={`M${612 + i * 17} ${100 + ((i * 7) % 12)} h14 V146 h-14 z`} fill={fill} />
    ))}
    <path d="M734 146 v-20 h26 v20 z" fill="#d9693f" />
    <path d="M747 126 q-14 -14 -10 -26 q10 5 11 18 q4 -17 13 -18 q2 14 -11 26 z" fill="#4fa85c" />
    <path d="M0 352 H800 V450 H0 Z" fill="#c4935a" />
    <path d="M0 352 H800 V360 H0 Z" fill="#a87542" />
    <path d="M150 380 H700 L760 446 H86 Z" fill="#8f2f45" />
    <path d="M168 388 H682 L726 438 H120 Z" fill="none" stroke="#ffd98a" strokeWidth="4" strokeDasharray="12 8" />
    <path d="M244 148 V388" stroke="#7a5230" strokeWidth="9" />
    <path d="M210 392 q34 -18 68 0 z" fill="#7a5230" />
    <path d="M215 70 H273 L294 148 H194 Z" fill="#ffd166" />
    <path d="M215 70 H273 L276 82 H212 Z M196 138 H292 L294 148 H194 Z" fill="#e2674a" />
    {children}
  </>
)

/** Jaddî dans son fauteuil, au milieu de (392, 0). `donne` : il tend son Coran, à deux mains ; sinon il écoute, les yeux fermés, une main sur l'étui de ses lunettes. */
const Jaddi = ({ donne = false }: { donne?: boolean }) => (
  <g transform="translate(-37 0)">
    <path d="M330 206 Q330 132 402 132 H456 Q528 132 528 206 V366 H330 Z" fill="#2f7f86" />
    <path d="M350 214 Q350 152 408 152 H450 Q508 152 508 214 V330 H350 Z" fill="#3b959c" />
    <path d="M330 262 Q304 262 304 288 V392 H348 V288 Q348 262 330 262 Z M528 262 Q554 262 554 288 V392 H510 V288 Q510 262 528 262 Z" fill="#256a70" />
    <path d="M312 290 Q312 274 328 272 M546 290 Q546 274 530 272" stroke="#5fb3b9" strokeWidth="5" fill="none" strokeLinecap="round" />
    {/* Ses lunettes, dans leur étui. */}
    <path d="M517 251 h30 q6 0 6 6 t-6 6 h-30 q-6 0 -6 -6 t6 -6 Z" fill="#7a4a2c" stroke="#5c351d" strokeWidth="1.6" />
    <Personnage look={JADDI} x={429} y={424} s={1.52} left={donne ? 'offre' : 'tendu'} right={donne ? 'travers' : 'tendu'} face={donne ? 'sourire' : 'calme'} still />
    <path d="M388 300 Q429 288 470 300 L484 352 H374 Z" fill="#8caa76" />
    <path d="M376 340 H482 L478 408 H434 L429 366 L424 408 H380 Z" fill="#7f9c6a" />
    <path d="M388 410 h32 M438 410 h32" stroke="#5b3a1e" strokeWidth="12" strokeLinecap="round" />
  </g>
)

/** Yûsuf, le dos contre le fauteuil : c'est lui qui lit. */
const Lecteur = ({ face = 'sourire' }: { face?: Face }) => <AuSol look={FIGURES.yusuf} x={352} y={438} s={1.22} face={face} devant={<SurLesGenoux />} />

/** Le Coran fermé, qui passe d'une main à l'autre. */
const Donne = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y}) rotate(-6)`}>
    <path d="M-26 -20 H28 V22 H-26 Z" fill="#fff3d6" />
    <path d="M-30 -24 H24 Q28 -24 28 -20 V14 Q28 18 24 18 H-30 Z" fill={VERT} />
    <path d="M-24 -18 H16 V12 H-24 Z" fill="none" stroke={OR} strokeWidth="2.4" />
    <circle cx="-4" cy="-3" r="5" fill={OR} />
  </g>
)

/** Mercredi, avant de commencer : le livre change de mains, et l'enveloppe monte tout en haut. */
const Veillee = () => (
  <Salon n={1} lettre={false}>
    <path d="M36 314 H142 V327 H36 Z" fill="#a8672f" />
    <path d="M48 327 L42 412 M130 327 L136 412" stroke="#8a5426" strokeWidth="9" strokeLinecap="round" />
    <path d="M56 314 V268 Q88 256 120 268 V314 Z" fill="#cdb98f" />
    <path d="M68 270 Q70 234 88 234 Q106 234 108 270" stroke="#b39c6c" strokeWidth="6" fill="none" />
    <path d="M88 276 L96 288 L88 300 L80 288 Z" fill={VERT} />
    <Jaddi donne />
    <Personnage look={FIGURES.yusuf} x={196} y={432} s={1.36} right="tendu" left="bas" face="rire" still />
    <Donne x={306} y={282} />
    <circle cx="283" cy="296" r="8.5" fill={FIGURES.yusuf.skin} />
    <g transform="translate(650 432)">
      <SIEGES.tabouret />
    </g>
    <Personnage look={FIGURES.layla} x={650} y={386} s={1.26} right="leve" left="bas" still hold={<Epaisse x={4} y={-20} s={0.62} tilt={-6} />} />
    <ChatRond x={520} y={436} s={0.98} yeux="ouverts" />
  </Salon>
)

/** Laylâ passait seulement prendre un crayon. */
const Soir1 = () => (
  <Salon n={1}>
    <Jaddi />
    <Lecteur />
    <AuSol look={FIGURES.layla} x={596} y={430} s={1.14} />
    <g transform="translate(486 440) rotate(8)">
      <path d="M-24 -4 H16 V4 H-24 Z" fill="#f59e42" />
      <path d="M16 -4 L27 0 L16 4 Z" fill="#fbe3c0" />
      <path d="M-24 -4 h-6 v8 h6 z" fill="#e8737a" />
    </g>
  </Salon>
)

/** Le chat a pris le coussin ; il reste le tabouret de la cuisine. */
const Soir2 = () => (
  <Salon n={2}>
    <Jaddi />
    <Lecteur />
    <Assis look={FIGURES.layla} x={626} y={424} s={1.14} siege="tabouret" />
    <ChatAuCoussin x={512} y={442} />
  </Salon>
)

/** Papa et Maman, avec le thé. */
const AvecLeThe = ({ papa = true }: { papa?: boolean }) => (
  <>
    {papa && <Assis look={PAPA} x={646} y={404} s={1.12} siege="chaise" right="bas" left="bas" hold={<The y={-6} cuillere />} />}
    <Assis look={MAMAN} x={744} y={404} s={1.08} siege="chaise" holdLeft={<The y={-6} />} />
  </>
)
const Soir3 = () => (
  <Salon n={3}>
    <Jaddi />
    <AvecLeThe />
    <Lecteur />
    <Assis look={FIGURES.layla} x={556} y={438} s={1.06} siege="tabouret" />
    <ChatAuCoussin x={466} y={444} s={0.86} />
  </Salon>
)

/** La voisine ne reste pas : elle vient pour son chat. */
const Soir4 = () => (
  <Salon n={4}>
    <Jaddi />
    <AvecLeThe />
    <Assis look={VOISINE} x={120} y={424} s={1.12} siege="balcon" />
    <Lecteur />
    <Assis look={FIGURES.layla} x={556} y={438} s={1.06} siege="tabouret" />
    <ChatAuCoussin x={466} y={444} s={0.86} />
  </Salon>
)

/** L'écran du téléphone : trois têtes serrées, et une manche. */
const Telephone = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(-4) scale(${s})`}>
    <rect x="-58" y="-36" width="116" height="72" rx="9" fill="#2f3646" />
    <svg x="-51" y="-30" width="102" height="60" viewBox="-51 -30 102 60">
      <path d="M-51 -30 H51 V30 H-51 Z" fill="#fbd6a0" />
      <path d="M-51 14 H51 V30 H-51 Z" fill="#e8b878" />
      <Personnage look={FIGURES.yunus} x={-8} y={76} s={0.54} still />
      <Personnage look={FIGURES.karim} x={-31} y={80} s={0.54} still />
      <Personnage look={GHALIB} x={15} y={82} s={0.54} still />
      {/* Une manche, et la main de Bilâl posée au bord de l'écran. */}
      <path d="M54 26 Q44 18 41 8" stroke="#d8c49c" strokeWidth="17" fill="none" strokeLinecap="round" />
      <path d="M54 26 Q44 18 41 8" stroke={FIGURES.bilal.robe} strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M40 2 V-7 M36 3 L33 -5 M44 2 L46 -6" stroke={FIGURES.bilal.skin} strokeWidth="4" strokeLinecap="round" />
      <circle cx="40" cy="3" r="5.4" fill={FIGURES.bilal.skin} />
    </svg>
  </g>
)
const Theiere = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M22 -30 Q44 -34 40 -14 Q38 -4 24 -6" stroke="#b9791f" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M-24 -20 Q-36 -26 -40 -44 L-32 -46 Q-28 -34 -18 -32 Z" fill="#d9a03c" />
    <path d="M-24 0 Q-34 -34 0 -40 Q34 -34 24 0 Z" fill="#e8b64c" />
    <path d="M-15 -38 Q0 -48 15 -38 Z" fill="#d9a03c" />
    <circle cx="0" cy="-47" r="4.5" fill="#b9791f" />
    <path d="M-20 -14 Q0 -8 20 -14" stroke="#b9791f" strokeWidth="3" fill="none" />
  </g>
)

/** Il ne reste plus une chaise, et la lune est toute ronde. */
const Soir5 = () => (
  <Salon n={5}>
    <Jaddi />
    <Assis look={VOISINE} x={74} y={420} s={1.08} siege="balcon" />
    <Assis look={VOISIN} x={176} y={416} s={1.08} siege="chaise" />
    <AvecLeThe papa={false} />
    <Assis look={PAPA} x={652} y={424} s={1.1} siege="caisse" />
    <Lecteur />
    <Assis look={FIGURES.layla} x={560} y={410} s={1.02} siege="tabouret" />
    <ChatAuCoussin x={228} y={446} s={0.76} yeux="ouverts" />
    <path d="M430 416 H556 L566 430 H420 Z" fill="#c98d52" />
    <path d="M420 430 H566 V438 H420 Z" fill="#a8672f" />
    <path d="M434 438 V450 M552 438 V450" stroke="#8a5426" strokeWidth="8" />
    <Theiere x={532} y={424} s={0.82} />
    <Telephone x={474} y={392} s={0.92} />
  </Salon>
)

export const COUVERTURES_16 = { veillee: Veillee, soir1: Soir1, soir2: Soir2, soir3: Soir3, soir4: Soir4, soir5: Soir5 } satisfies Record<string, () => ReactNode>

/* ---------- La feuille de Yûnus (400 × 300) ---------- */

/** Le matin, au-dessus du village : Yûnus, la main sur le cœur. */
const Musulman1 = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#fde3b4" />
    <path d="M0 110 H400 V210 H0 Z" fill="#fff0cf" />
    <circle cx="246" cy="150" r="60" fill="#fff6dc" />
    <circle cx="246" cy="150" r="34" fill="#ffd166" />
    <Cloud x={84} y={56} s={0.7} />
    <Cloud x={336} y={44} s={0.55} />
    <path d="M0 186 Q90 142 186 172 Q286 138 400 178 V240 H0 Z" fill="#a9cf8e" />
    <Pose x={318} y={214} s={0.86}>
      <Mosquee />
    </Pose>
    <path d="M208 214 v-26 h34 v26 z M366 214 v-22 h30 v22 z" fill="#fdf6e8" />
    <path d="M204 190 h42 v-6 h-42 z M362 194 h38 v-6 h-38 z" fill="#d98a52" />
    <path d="M0 216 Q180 190 400 216 V300 H0 Z" fill="#7fbf6c" />
    <path d="M0 262 Q160 236 400 262 V300 H0 Z" fill="#6cb05c" />
    <Personnage look={FIGURES.yunus} x={118} y={286} s={1.34} right="coeur" still />
  </>
)

/** Du pain, de l'eau, des dattes, des oranges : de quoi vivre, sur une table, dehors. */
const Musulman2 = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#cdeaf7" />
    <circle cx="58" cy="52" r="26" fill="#ffd166" />
    <Cloud x={196} y={46} s={0.62} />
    <Bird x={258} y={74} s={0.9} />
    <path d="M0 170 Q120 142 236 164 T400 156 V300 H0 Z" fill="#9fd08a" />
    <path d="M330 176 V92" stroke="#8a5a33" strokeWidth="16" strokeLinecap="round" />
    <path d="M268 98 Q262 58 300 52 Q316 18 350 34 Q392 30 392 70 Q412 104 374 116 Q340 134 308 118 Q274 122 268 98 Z" fill="#4fa85c" />
    {[[298, 82], [330, 62], [364, 78], [318, 104], [352, 104]].map(([cx, cy]) => (
      <circle key={cx} cx={cx} cy={cy} r="8" fill="#f59e42" />
    ))}
    <ellipse cx="190" cy="282" rx="176" ry="10" fill="#000" opacity="0.12" />
    <path d="M52 204 L36 284 M330 204 L346 284" stroke="#8a5426" strokeWidth="13" strokeLinecap="round" />
    <path d="M22 188 H360 V210 H22 Z" fill="#c98d52" />
    <path d="M22 188 H360 V196 H22 Z" fill="#dda66c" />
    {/* Le pain. */}
    <path d="M42 188 Q36 156 84 152 Q134 156 128 188 Z" fill="#e0a24e" />
    <path d="M62 164 l10 14 M84 158 l8 18 M106 164 l4 12" stroke="#b8772a" strokeWidth="4" strokeLinecap="round" />
    {/* La cruche et le verre. */}
    <path d="M160 188 Q144 156 160 134 V118 H196 V134 Q212 156 196 188 Z" fill="#7cbfdd" />
    <path d="M160 118 L150 108 H196 V118 Z M196 128 Q224 128 218 156 Q214 168 202 168" fill="none" stroke="#4a9cc4" strokeWidth="6" strokeLinejoin="round" />
    <path d="M160 118 L150 108 H196 V118 Z" fill="#4a9cc4" />
    <path d="M226 156 H252 L248 188 H230 Z" fill="#e6f6fc" stroke="#a9cfe2" strokeWidth="2" />
    <path d="M228 168 H250 L248 187 H231 Z" fill="#8fd0ec" />
    {/* Les dattes. */}
    <path d="M272 172 H346 Q342 190 328 190 H290 Q276 190 272 172 Z" fill="#e2674a" />
    <Datte x={290} y={168} tilt={-14} />
    <Datte x={310} y={165} tilt={10} />
    <Datte x={330} y={168} tilt={-6} />
    <Datte x={302} y={156} tilt={16} />
    <Datte x={321} y={156} tilt={-12} />
  </>
)

/** Un tapis déplié, une paire de chaussures bien rangées, et l'aube à la fenêtre. */
const Musulman3 = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#dfe6ee" />
    {Array.from({ length: 6 }, (_, i) => (
      <path key={i} d={`M${34 + i * 68} 0 V204`} stroke="#d3dce6" strokeWidth="12" />
    ))}
    <path d="M122 168 V88 Q122 26 200 26 Q278 26 278 88 V168 Z" fill="#fff" />
    <path d="M134 168 V90 Q134 38 200 38 Q266 38 266 90 V168 Z" fill="#f7b98a" />
    <path d="M134 168 V120 H266 V168 Z" fill="#ffdca8" />
    <circle cx="200" cy="142" r="19" fill="#ffd166" />
    <path d="M134 168 V150 Q166 134 200 148 T266 146 V168 Z" fill="#5f7fa8" />
    <path d="M200 38 V168 M134 100 H266" stroke="#fff" strokeWidth="6" />
    <path d="M108 168 H292 V181 H108 Z" fill="#c99a5c" />
    <path d="M0 204 H400 V300 H0 Z" fill="#c9a06c" />
    <path d="M0 204 H400 V211 H0 Z" fill="#a9824f" />
    <path d="M128 218 H272 L314 290 H86 Z" fill="#a83a4a" />
    <path d="M140 225 H260 L292 283 H108 Z" fill="none" stroke="#ffd98a" strokeWidth="3.6" />
    <path d="M176 283 L182 250 Q200 230 218 250 L224 283 Z" fill="#ffd98a" />
    <path d="M194 262 h12 v21 h-14 z" fill="#a83a4a" />
    <path d="M92 290 h.1 M112 291 h.1 M132 291 h.1 M268 291 h.1 M288 291 h.1 M308 290 h.1" stroke="#ffd98a" strokeWidth="6" strokeLinecap="round" />
    {[338, 364].map((x) => (
      <path key={x} d={`M${x} 262 q0 -14 10 -14 q10 0 10 14 v14 q0 10 -10 10 q-10 0 -10 -10 Z`} fill="#6b4a33" />
    ))}
    <path d="M340 260 q8 -5 16 0 M366 260 q8 -5 16 0" stroke="#e8cfa6" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M44 204 V128 M24 204 h40" stroke="#7a5230" strokeWidth="7" strokeLinecap="round" />
    <path d="M26 92 H62 L72 130 H16 Z" fill="#ffd166" />
  </>
)

/** Un chemin entre les palmiers, une lanterne, et le jour qui se lève au bout. Il n'y a personne. */
const Musulman4 = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#f7c48c" />
    <path d="M0 70 H400 V190 H0 Z" fill="#fde0ac" />
    <circle cx="214" cy="146" r="74" fill="#fff3d2" opacity="0.8" />
    <circle cx="214" cy="146" r="40" fill="#fff8e6" />
    <path d="M0 176 Q110 146 206 164 Q300 146 400 172 V300 H0 Z" fill="#8cc874" />
    <path d="M206 164 Q196 200 126 236 Q84 262 70 300 H330 Q318 256 268 228 Q222 200 222 163 Z" fill="#f3e2b8" />
    <path d="M206 164 Q196 200 126 236 Q84 262 70 300 M330 300 Q318 256 268 228 Q222 200 222 163" stroke="#d9c08a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <Palm x={62} y={236} s={0.72} />
    <Palm x={352} y={232} s={0.66} />
    <Palm x={136} y={184} s={0.34} />
    <Palm x={290} y={182} s={0.32} />
    {/* La lanterne, au bord du chemin. */}
    <path d="M318 296 V210" stroke="#6b4a33" strokeWidth="7" strokeLinecap="round" />
    <path d="M318 212 h18" stroke="#6b4a33" strokeWidth="5" strokeLinecap="round" />
    <circle cx="336" cy="238" r="26" fill="#ffe7a8" opacity="0.5" />
    <path d="M326 224 H346 L350 230 V252 H322 V230 Z" fill="#ffd98a" stroke="#7a5230" strokeWidth="3" strokeLinejoin="round" />
    <path d="M336 212 v10 M329 224 L336 216 L343 224" stroke="#7a5230" strokeWidth="3" fill="none" />
    <path d="M30 276 q8 -12 16 0 M168 286 q0 -12 8 -14 M176 290 q4 -10 12 -10" stroke="#6cb05c" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

/** Un Coran fermé, sur son support, dans une niche. */
const Musulman5 = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#f3e6cf" />
    <path d="M84 300 V122 Q84 26 200 26 Q316 26 316 122 V300 Z" fill="#e4cd9f" />
    <path d="M100 300 V124 Q100 42 200 42 Q300 42 300 124 V300 Z" fill="#fbf1da" />
    <path d="M100 124 Q100 42 200 42 Q300 42 300 124" fill="none" stroke={OR} strokeWidth="4" strokeDasharray="10 8" />
    <circle cx="200" cy="150" r="92" fill="#fff6d6" />
    <path d="M60 268 H340 V286 H60 Z" fill="#c98d52" />
    <path d="M60 268 H340 V275 H60 Z" fill="#dda66c" />
    <g transform="translate(48 88) scale(0.95)">
      <LivreFerme />
    </g>
    <path d="M356 86 v.1 M44 86 v.1 M44 206 v.1 M356 206 v.1" stroke="#e4cd9f" strokeWidth="22" strokeLinecap="round" />
  </>
)

/* ---------- La feuille de Ghâlib : la même nuit, quatre fois, et jamais personne ---------- */

const Etoiles = () => <path d="M38 40 h.1 M92 74 h.1 M146 30 h.1 M330 46 h.1 M372 92 h.1 M298 88 h.1 M24 118 h.1 M252 26 h.1" stroke="#fff3cf" strokeWidth="4.4" strokeLinecap="round" />
const PleineLune = ({ x, y, r }: { x: number; y: number; r: number }) => <Lune x={x} y={y} r={r} n={5} />
/** Une maison de Médine, la nuit ; `eclairee` : quelqu'un veille. */
const Maison = ({ x, y, w, h, eclairee = true, terrasse = false }: { x: number; y: number; w: number; h: number; eclairee?: boolean; terrasse?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M0 0 V${-h} H${w} V0 Z`} fill="#c8a77c" />
    <path d={`M${w * 0.68} 0 V${-h} H${w} V0 Z`} fill="#ad8b62" />
    <path d={`M-4 ${-h} H${w + 4} V${-h - 7} H-4 Z`} fill="#8f6f4a" />
    <path d={`M${w * 0.16} ${-h * 0.5} v${-h * 0.16} a${w * 0.1} ${w * 0.1} 0 0 1 ${w * 0.2} 0 v${h * 0.16} z M${w * 0.62} ${-h * 0.5} v${-h * 0.16} a${w * 0.1} ${w * 0.1} 0 0 1 ${w * 0.2} 0 v${h * 0.16} z`} fill={eclairee ? '#ffd98a' : '#5a5a72'} />
    <path d={`M${w * 0.4} 0 v${-h * 0.32} a${w * 0.12} ${w * 0.12} 0 0 1 ${w * 0.24} 0 V0 Z`} fill="#6b4a33" />
    {terrasse && <Lanterne x={w * 0.5} y={-h - 7} />}
  </g>
)
/** Une lanterne posée, allumée. */
const Lanterne = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy="-11" r="24" fill="#ffd98a" opacity="0.28" />
    <path d="M-7 0 V-15 L0 -22 L7 -15 V0 Z" fill="#ffe9a8" stroke="#6b4a33" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M-9 0 H9 M0 -22 v-5" stroke="#6b4a33" strokeWidth="3" strokeLinecap="round" />
  </g>
)

/** Elle se lève entre deux collines. */
const Medine1 = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#22315f" />
    <path d="M0 120 H400 V230 H0 Z" fill="#3a4c86" />
    <Etoiles />
    <circle cx="206" cy="126" r="104" fill="#ffe9a8" opacity="0.12" />
    <PleineLune x={206} y={126} r={48} />
    <path d="M-4 236 L42 150 L78 128 L118 152 L168 214 L206 236 Z" fill="#4b4468" />
    <path d="M404 236 L372 158 L330 122 L286 158 L248 208 L200 236 Z" fill="#403a5c" />
    <path d="M42 150 L78 128 L92 160 L64 196 Z M330 122 L352 170 L322 190 L310 142 Z" fill="#5f5680" />
    <path d="M0 226 Q200 204 400 226 V300 H0 Z" fill="#8a7550" />
    <path d="M196 220 Q214 246 172 268 Q150 282 150 300 H236 Q232 282 226 262 Q222 240 210 220 Z" fill="#c9ae78" />
    <Palm x={46} y={284} s={0.62} tone="#2f7a50" />
    <Palm x={98} y={292} s={0.46} tone="#2f7a50" />
    <Palm x={352} y={286} s={0.58} tone="#2f7a50" />
    <path d="M286 292 q10 -8 20 0 M14 294 q8 -8 16 0" stroke="#b39a64" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

/** Toutes les fenêtres sont allumées, et une lanterne attend sur chaque terrasse. */
const Medine2 = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#22315f" />
    <path d="M0 130 H400 V240 H0 Z" fill="#3a4c86" />
    <Etoiles />
    <PleineLune x={318} y={62} r={27} />
    <path d="M0 196 Q120 160 230 184 T400 172 V260 H0 Z" fill="#403a5c" />
    <Palm x={208} y={246} s={0.6} tone="#2f7a50" />
    <Maison x={226} y={250} w={74} h={76} terrasse />
    <Maison x={312} y={258} w={82} h={98} terrasse />
    <Maison x={22} y={254} w={84} h={90} terrasse />
    <Maison x={118} y={262} w={78} h={70} terrasse />
    <path d="M0 250 Q200 236 400 250 V300 H0 Z" fill="#8a7550" />
    <path d="M0 284 Q200 270 400 284 V300 H0 Z" fill="#a38a5c" />
    <Lanterne x={210} y={284} s={0.9} />
    <Lanterne x={64} y={290} s={0.9} />
    <Lanterne x={346} y={290} s={0.9} />
  </>
)

/** La route descend jusqu'à la ville, entre deux rangées de lanternes. */
const Medine3 = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#22315f" />
    <path d="M0 96 H400 V190 H0 Z" fill="#3a4c86" />
    <Etoiles />
    <PleineLune x={82} y={68} r={30} />
    <path d="M0 160 Q90 128 190 150 T400 138 V210 H0 Z" fill="#403a5c" />
    <Maison x={250} y={186} w={40} h={38} />
    <Maison x={296} y={190} w={46} h={52} />
    <Maison x={350} y={188} w={38} h={40} />
    <Palm x={242} y={190} s={0.34} tone="#2f7a50" />
    <path d="M0 182 Q200 166 400 184 V300 H0 Z" fill="#8a7550" />
    <path d="M318 186 Q300 208 214 222 Q104 240 60 300 H262 Q268 256 312 226 Q344 204 336 186 Z" fill="#d6bc86" />
    <Lanterne x={284} y={208} s={0.55} />
    <Lanterne x={346} y={212} s={0.6} />
    <Lanterne x={196} y={226} s={0.75} />
    <Lanterne x={318} y={240} s={0.85} />
    <Lanterne x={104} y={258} s={1.05} />
    <Lanterne x={296} y={284} s={1.2} />
    <Palm x={30} y={252} s={0.66} tone="#2f7a50" />
    <Palm x={378} y={288} s={0.72} tone="#2f7a50" />
  </>
)

/** La porte de la ville est grande ouverte, avec des palmes et toute la lumière du dedans. */
const Medine4 = () => {
  const id = useId()
  return (
    <>
      <path d="M0 0 H400 V300 H0 Z" fill="#22315f" />
      <path d="M0 110 H400 V260 H0 Z" fill="#3a4c86" />
      <Etoiles />
      <PleineLune x={336} y={52} r={24} />
      <path d="M0 116 H400 V270 H0 Z" fill="#b8946a" />
      <path d="M0 116 V98 H24 V116 H48 V98 H72 V116 H96 V98 H112 V116 H288 V98 H304 V116 H328 V98 H352 V116 H376 V98 H400 V116 Z" fill="#b8946a" />
      <path d="M96 74 H136 V270 H96 Z M264 74 H304 V270 H264 Z" fill="#a07d54" />
      <path d="M90 74 V56 H102 V64 H110 V56 H122 V64 H130 V56 H142 V74 Z M258 74 V56 H270 V64 H278 V56 H290 V64 H298 V56 H310 V74 Z" fill="#a07d54" />
      <clipPath id={id}>
        <path d="M146 270 V160 Q146 104 200 104 Q254 104 254 160 V270 Z" />
      </clipPath>
      <path d="M138 270 V160 Q138 94 200 94 Q262 94 262 160 V270 Z" fill="#8a6640" />
      <g clipPath={`url(#${id})`}>
        <path d="M140 90 H260 V280 H140 Z" fill="#ffe3a0" />
        <circle cx="200" cy="206" r="58" fill="#fff6dc" />
        <path d="M150 230 V188 H176 V230 Z M222 230 V178 H250 V230 Z" fill="#e8c48a" />
        <path d="M157 204 h10 v10 h-10 z M230 196 h11 v11 h-11 z" fill="#c98d52" />
      </g>
      <path d="M0 258 Q200 246 400 258 V300 H0 Z" fill="#8a7550" />
      <path d="M150 258 H250 L292 300 H108 Z" fill="#f0d79c" />
      {/* Des palmes, de chaque côté. */}
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${200 + side * 78} 262) scale(${side} 1)`}>
          <path d="M0 0 Q10 -50 44 -78" stroke="#4d8f3a" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M6 -22 q-16 -6 -20 -20 M6 -22 q18 0 26 -8 M12 -38 q-16 -8 -18 -22 M12 -38 q18 0 26 -6 M22 -54 q-14 -8 -14 -22 M22 -54 q18 2 26 -4 M34 -70 q-10 -8 -8 -18" stroke="#6cbb5c" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <Lanterne x={116} y={52} s={0.8} />
      <Lanterne x={284} y={52} s={0.8} />
      <Lanterne x={78} y={290} />
      <Lanterne x={322} y={290} />
    </>
  )
}

/* ---------- La feuille de Bilâl : ce qui lui est arrivé lundi ---------- */

const Ane = ({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) => (
  <Pose x={x} y={y} s={s} flip={flip}>
    <IMAGES_04.ane />
  </Pose>
)
/** Couché, les yeux fermés, posé sur (0, 0) ; il regarde à gauche. */
const AneCouche = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="6" cy="1" rx="78" ry="8" fill="#000" opacity="0.13" />
    <path d="M70 -22 Q88 -18 86 -2" stroke="#8d8a92" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M86 -8 q6 6 0 14 q-7 -4 -4 -13 z" fill="#3f3b46" />
    <path d="M-34 0 Q-44 -46 4 -52 Q66 -56 76 -20 Q78 0 62 0 Z" fill="#9c99a3" />
    <path d="M-26 0 Q-10 -20 26 -16 Q44 -12 40 0 Z" fill="#d9d6dc" />
    <path d="M24 -4 H62 Q70 -4 70 0 H22 Z M-40 -3 H-6 V1 H-40 Z" fill="#7d7a85" />
    <path d="M-34 -40 Q-22 -58 -4 -54 L-18 -30 Z" fill="#5f5c66" />
    <g transform="translate(-48 -26) rotate(8)">
      <path d="M6 -20 Q-2 -48 10 -56 Q22 -44 18 -18 Z M20 -18 Q20 -46 34 -50 Q40 -36 30 -12 Z" fill="#8d8a92" />
      <path d="M9 -24 Q4 -42 11 -48 Q17 -40 14 -22 Z" fill="#e9b8b4" />
      <path d="M-34 6 Q-36 -10 -14 -16 Q12 -30 26 -12 Q34 10 10 18 Q-6 24 -24 22 Q-34 18 -34 6 Z" fill="#9c99a3" />
      <path d="M-35 6 Q-36 -6 -22 -8 Q-10 -4 -12 10 Q-14 22 -24 22 Q-34 18 -35 6 Z" fill="#efeaf0" />
      <path d="M-28 4 h.1 M-20 2 h.1" stroke="#3f3b46" strokeWidth="4" strokeLinecap="round" />
      <path d="M-2 -6 q6 6 12 1" stroke="#2b2118" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M-28 14 q6 4 12 -1" stroke="#7a5a5a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </g>
  </g>
)
/** Le petit bureau de Bilâl, de face : son plateau est à y = 0. */
const Pupitre = ({ x, y, w = 190 }: { x: number; y: number; w?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${-w / 2 + 14} 12 V108 M${w / 2 - 14} 12 V108`} stroke="#8a5426" strokeWidth="12" strokeLinecap="round" />
    <path d={`M${-w / 2 + 20} 14 H${w / 2 - 20} V44 H${-w / 2 + 20} Z`} fill="#b0733b" />
    <circle cy="29" r="5" fill="#ffd166" />
    <path d={`M${-w / 2} 0 H${w / 2} V15 H${-w / 2} Z`} fill="#c98d52" />
    <path d={`M${-w / 2} 0 H${w / 2} V5 H${-w / 2} Z`} fill="#dda66c" />
  </g>
)
const PetiteLettre = ({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M-28 -18 H28 V18 H-28 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M-28 -18 L0 4 L28 -18" fill="none" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M13 -14 h11 v12 h-11 z" fill="#2f9a5b" />
  </g>
)
/** La pièce de Bilâl : un mur clair, une fenêtre sur les palmiers. */
const Piece = ({ children }: { children: ReactNode }) => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#f7e6c8" />
    <path d="M0 244 H400 V300 H0 Z" fill="#d9a873" />
    <path d="M0 244 H400 V251 H0 Z" fill="#b98350" />
    {children}
  </>
)
const FenetreClaire = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 96 V36 Q0 0 42 0 Q84 0 84 36 V96 Z" fill="#fff" />
    <path d="M8 90 V38 Q8 8 42 8 Q76 8 76 38 V90 Z" fill="#bfe3f5" />
    <path d="M8 90 V76 Q40 62 76 76 V90 Z" fill="#8cc874" />
    <path d="M42 8 V90" stroke="#fff" strokeWidth="5" />
    <path d="M-8 96 H92 V106 H-8 Z" fill="#c99a5c" />
  </g>
)

/** Bilâl écrit, de dos, comme toujours. */
const JamaisVue1 = () => (
  <Piece>
    <FenetreClaire x={34} y={44} />
    <path d="M286 62 H378 V72 H286 Z" fill="#a8672f" />
    {['#e2674a', '#0ea5a4', '#ffd166', '#7c5aa6'].map((fill, i) => (
      <path key={fill} d={`M${294 + i * 17} ${30 + ((i * 5) % 9)} h14 V62 h-14 z`} fill={fill} />
    ))}
    <Pupitre x={200} y={168} w={232} />
    <path d="M112 164 L156 156 L166 167 L120 176 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="2" />
    <path d="M292 168 v-20 h20 v20 z" fill="#0ea5a4" />
    <path d="M298 148 L294 124 M304 148 V120 M308 148 L314 126" stroke="#f59e42" strokeWidth="4.6" strokeLinecap="round" />
    <DeDos look={FIGURES.bilal} x={222} y={290} s={1.24} left="tendu" />
    <path d="M136 172 L128 146" stroke="#2f6d94" strokeWidth="4.6" strokeLinecap="round" />
  </Piece>
)

/** Il part ; sur le bureau, la lettre est prête. */
const JamaisVue2 = () => (
  <Piece>
    <path d="M36 244 V96 Q36 46 88 46 Q140 46 140 96 V244 Z" fill="#7a4220" />
    <path d="M46 244 V98 Q46 56 88 56 Q130 56 130 98 V244 Z" fill="#bfe3f5" />
    <path d="M46 206 Q88 190 130 206 V244 H46 Z" fill="#ecd09a" />
    <path d="M74 244 Q82 214 86 200 L94 200 Q100 218 110 244 Z" fill="#f7e6c8" />
    <path d="M52 200 v-26 h24 v26 z" fill="#fdf6e8" />
    <path d="M48 176 h32 v-6 h-32 z" fill="#d98a52" />
    <DeDos look={FIGURES.bilal} x={98} y={232} s={0.6} />
    {/* Le battant, rabattu. */}
    <path d="M140 96 V244 L176 264 V82 Q170 58 140 60 Z" fill="#0ea5a4" />
    <path d="M148 90 V238 L168 250 V92 Z" fill="none" stroke="#0b7a79" strokeWidth="3" />
    <circle cx="164" cy="170" r="4.6" fill="#ffd166" />
    <Pupitre x={296} y={176} w={176} />
    <PetiteLettre x={294} y={158} s={0.92} tilt={-6} />
    <path d="M344 176 v-18 h18 v18 z" fill="#0ea5a4" />
    <path d="M349 158 L346 138 M356 158 V136" stroke="#f59e42" strokeWidth="4.4" strokeLinecap="round" />
    <path d="M208 58 a22 22 0 1 0 0.1 0 Z" fill="#fff" stroke="#c99a5c" strokeWidth="5" />
    <path d="M208 80 V66 M208 80 L218 86" stroke="#2b2118" strokeWidth="3.4" strokeLinecap="round" />
  </Piece>
)

/** L'âne est entré, et il a tout de suite vu ce qu'il y avait sur le bureau. */
const JamaisVue3 = () => (
  <Piece>
    <path d="M236 244 V88 Q236 34 296 34 Q356 34 356 88 V244 Z" fill="#7a4220" />
    <path d="M248 244 V90 Q248 46 296 46 Q344 46 344 90 V244 Z" fill="#bfe3f5" />
    <path d="M248 200 Q296 184 344 200 V244 H248 Z" fill="#ecd09a" />
    <path d="M356 88 V244 L392 264 V74 Q386 50 356 52 Z" fill="#0ea5a4" />
    <Ane x={250} y={284} s={1.9} />
    <Pupitre x={80} y={172} w={150} />
    <PetiteLettre x={82} y={153} tilt={-5} />
    <path d="M150 116 q10 4 14 12 M158 98 q14 4 20 14" stroke="#f97316" strokeWidth="4.6" fill="none" strokeLinecap="round" />
  </Piece>
)

/** Il dort à l'ombre. Il reste un coin de l'enveloppe. */
const JamaisVue4 = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#c4e6f5" />
    <circle cx="346" cy="46" r="24" fill="#ffd166" />
    <Cloud x={262} y={40} s={0.5} />
    <path d="M0 196 Q140 172 400 194 V300 H0 Z" fill="#a5d48c" />
    <path d="M292 200 v-38 h54 v38 z" fill="#fdf6e8" />
    <path d="M286 164 h66 v-8 h-66 z" fill="#d98a52" />
    <path d="M310 200 v-20 a9 9 0 0 1 18 0 v20 z" fill="#0ea5a4" />
    <path d="M104 250 Q112 176 100 118 H136 Q130 180 142 250 Z" fill="#8a5a33" />
    <path d="M118 150 Q92 134 84 112 M126 158 Q150 140 160 116" stroke="#8a5a33" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M16 96 Q8 50 58 44 Q78 4 126 18 Q176 2 198 44 Q242 56 226 98 Q218 132 172 126 Q138 146 104 128 Q62 142 40 124 Q18 118 16 96 Z" fill="#4fa85c" />
    <path d="M44 82 Q58 62 82 70 M112 48 Q136 34 160 50 M150 96 Q176 84 196 98" stroke="#7cc87c" strokeWidth="6" fill="none" strokeLinecap="round" />
    <ellipse cx="130" cy="266" rx="150" ry="22" fill="#7fb868" />
    <AneCouche x={166} y={268} s={1.26} />
    <path d="M34 262 L62 258 L58 276 Q50 272 46 278 Q40 274 36 278 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M47 262 h9 v9 h-9 z" fill="#2f9a5b" />
  </>
)

/** Bilâl cherche partout. On ne voit que son dos, et le tapis qui se soulève. */
const JamaisVue5 = () => (
  <Piece>
    <FenetreClaire x={296} y={40} />
    <Pupitre x={92} y={150} w={150} />
    <path d="M60 150 l22 -6 l6 6 z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="1.6" />
    {/* Le tiroir est resté ouvert, et il est vide. */}
    <path d="M44 172 H140 V204 H44 Z" fill="#a8672f" />
    <path d="M50 172 H134 L128 184 H56 Z" fill="#5c391e" />
    <circle cx="92" cy="194" r="5" fill="#ffd166" />
    <ellipse cx="258" cy="284" rx="120" ry="9" fill="#000" opacity="0.13" />
    {/* À quatre pattes, la tête sous le tapis. */}
    <path d="M200 282 Q190 214 244 206 Q306 200 320 246 Q326 282 316 284 Z" fill={FIGURES.bilal.robe} stroke="#dcc9a2" strokeWidth="2.4" />
    <path d="M258 214 Q276 244 268 280 M296 224 Q306 250 302 280" stroke="#dcc9a2" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M316 282 h26 M306 276 h30" stroke="#5b3a1e" strokeWidth="11" strokeLinecap="round" />
    <path d="M112 286 Q126 240 178 238 Q216 238 222 262 Q226 280 214 288 Z" fill="#8f2f45" />
    <path d="M126 280 Q140 250 178 248 Q206 248 212 266" stroke="#ffd98a" strokeWidth="4" fill="none" strokeDasharray="9 7" />
    <path d="M112 286 Q160 276 214 288 L206 292 H116 Z" fill="#6e2133" />
    <path d="M132 226 q-4 -12 4 -18 M152 222 q0 -13 8 -17" stroke="#f97316" strokeWidth="4.6" fill="none" strokeLinecap="round" />
  </Piece>
)

/** Karîm rit. Derrière lui, quelqu'un a un timbre collé au bout du nez. */
const JamaisVue6 = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#c4e6f5" />
    <circle cx="52" cy="50" r="24" fill="#ffd166" />
    <Cloud x={214} y={48} s={0.68} />
    <path d="M0 190 Q160 166 400 188 V300 H0 Z" fill="#ecd09a" />
    <Palm x={366} y={226} s={0.7} />
    <path d="M0 236 Q180 220 400 238 V300 H0 Z" fill="#e2c084" />
    <Ane x={288} y={272} s={1.84} />
    <g transform="translate(219 176) rotate(-14) scale(0.32)">
      <Timbre />
    </g>
    <Personnage look={FIGURES.karim} x={104} y={288} s={1.42} right="tendu" left="bas" face="rire" still />
    <path d="M150 70 q10 -8 18 0 M158 50 q14 -10 24 2 M44 82 q-10 -8 -18 0" stroke="#f97316" strokeWidth="5" fill="none" strokeLinecap="round" />
  </>
)

/** Là-haut, une lettre ne risque rien. On ne voit que ses jambes, et sa main qui écrit. */
const JamaisVue7 = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#c4e6f5" />
    <circle cx="354" cy="44" r="22" fill="#ffd166" />
    <Cloud x={52} y={36} s={0.5} />
    <path d="M0 214 Q140 194 400 212 V300 H0 Z" fill="#a5d48c" />
    <path d="M182 270 Q194 180 176 96 H226 Q214 184 232 270 Z" fill="#8a5a33" />
    <path d="M196 132 Q262 134 314 116" stroke="#8a5a33" strokeWidth="17" fill="none" strokeLinecap="round" />
    <path d="M190 116 Q146 110 126 86" stroke="#8a5a33" strokeWidth="13" fill="none" strokeLinecap="round" />
    {/* Assis sur la branche. */}
    <path d="M266 168 v14 M300 168 v14" stroke={FIGURES.bilal.skin} strokeWidth="10" strokeLinecap="round" />
    <path d="M256 187 h16 M294 187 h16" stroke="#5b3a1e" strokeWidth="9" strokeLinecap="round" />
    <path d="M250 124 Q246 80 282 78 Q318 80 316 124 L320 170 Q284 180 246 170 Z" fill={FIGURES.bilal.robe} stroke="#dcc9a2" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M254 130 Q284 140 312 130 M274 142 Q276 158 272 172 M298 142 Q298 158 300 172" stroke="#dcc9a2" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M250 118 L286 108 L293 122 L257 133 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M314 100 Q318 118 298 116" stroke="#dcc9a2" strokeWidth="14" fill="none" strokeLinecap="round" />
    <path d="M314 100 Q318 118 298 116" stroke={FIGURES.bilal.robe} strokeWidth="11" fill="none" strokeLinecap="round" />
    <circle cx="288" cy="114" r="6.6" fill={FIGURES.bilal.skin} />
    <path d="M285 118 L272 123 M289 110 L298 100" stroke="#2f6d94" strokeWidth="4.2" strokeLinecap="round" />
    <path d="M78 84 Q66 36 124 32 Q146 -10 204 6 Q262 -12 292 26 Q344 36 330 74 Q320 100 286 92 Q250 108 220 94 Q182 114 150 100 Q92 116 78 84 Z" fill="#4fa85c" />
    <path d="M108 72 Q124 54 148 62 M184 38 Q210 24 236 40 M250 72 Q276 60 298 74" stroke="#7cc87c" strokeWidth="6" fill="none" strokeLinecap="round" />
    <ellipse cx="116" cy="278" rx="112" ry="15" fill="#7fb868" />
    <AneCouche x={110} y={282} s={0.98} />
    <path d="M42 214 h.1 M330 262 h.1 M362 246 h.1" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
  </>
)

export const PHOTOS_16 = {
  musulman1: Musulman1,
  musulman2: Musulman2,
  musulman3: Musulman3,
  musulman4: Musulman4,
  musulman5: Musulman5,
  medine1: Medine1,
  medine2: Medine2,
  medine3: Medine3,
  medine4: Medine4,
  jamaisvue1: JamaisVue1,
  jamaisvue2: JamaisVue2,
  jamaisvue3: JamaisVue3,
  jamaisvue4: JamaisVue4,
  jamaisvue5: JamaisVue5,
  jamaisvue6: JamaisVue6,
  jamaisvue7: JamaisVue7,
} satisfies Record<string, () => ReactNode>

/* ---------- La trouvaille ---------- */

/** Dans l'entrée : deux valises, et le chat sur la plus grosse. */
export const Valises = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#e4d6c0" />
    {Array.from({ length: 6 }, (_, i) => (
      <path key={i} d={`M${30 + i * 70} 0 V236`} stroke="#dccbb0" strokeWidth="12" />
    ))}
    <path d="M0 236 H400 V300 H0 Z" fill="#b98a58" />
    <path d="M0 236 H400 V243 H0 Z" fill="#96693c" />
    {/* La porte d'entrée, et la nuit dans son carreau. */}
    <path d="M24 236 V34 H128 V236 Z" fill="#6e8f7a" />
    <path d="M34 236 V44 H118 V236 Z" fill="#86a892" />
    <path d="M50 58 H102 V120 H50 Z" fill={NUIT} />
    <PleineLune x={82} y={84} r={12} />
    <path d="M50 134 H102 V218 H50 Z" fill="none" stroke="#6e8f7a" strokeWidth="5" />
    <circle cx="108" cy="144" r="5" fill="#ffd166" />
    {/* Le portemanteau : trois manteaux, et un sac en tissu. */}
    <path d="M176 52 H380 V62 H176 Z" fill="#a8672f" />
    <path d="M200 60 v10 M250 60 v10 M302 60 v10 M354 60 v10" stroke="#7a5230" strokeWidth="6" strokeLinecap="round" />
    <path d="M182 74 Q200 64 218 74 L224 150 H176 Z" fill="#4f9fd0" />
    <path d="M232 74 Q250 64 268 74 L276 158 H224 Z" fill="#a8527a" />
    <path d="M284 74 Q302 64 320 74 L330 166 H274 Z" fill="#6b7a4f" />
    <path d="M200 74 V148 M250 74 V156 M302 74 V164" stroke="#000" strokeOpacity="0.16" strokeWidth="3" />
    <path d="M340 74 Q354 58 368 74 L372 122 H336 Z" fill="#cdb98f" />
    <path d="M354 88 L361 98 L354 108 L347 98 Z" fill={VERT} />
    {/* Les valises. */}
    <ellipse cx="246" cy="284" rx="140" ry="9" fill="#000" opacity="0.15" />
    <path d="M206 188 v-14 q0 -8 8 -8 h38 q8 0 8 8 v14" stroke="#5c351d" strokeWidth="8" fill="none" />
    <path d="M136 188 H330 Q342 188 342 200 V270 Q342 282 330 282 H136 Q124 282 124 270 V200 Q124 188 136 188 Z" fill="#b5622f" />
    <path d="M160 188 V282 M306 188 V282" stroke="#7a3f1c" strokeWidth="11" />
    <path d="M154 226 h12 v14 h-12 z M300 226 h12 v14 h-12 z" fill="#ffd166" />
    <g transform="translate(232 236) rotate(-7) scale(0.8)">
      <Timbre />
    </g>
    <path d="M352 212 v-10 q0 -7 7 -7 h14 q7 0 7 7 v10" stroke="#17555c" strokeWidth="6" fill="none" />
    <path d="M340 212 H390 Q398 212 398 220 V276 Q398 284 390 284 H340 Q332 284 332 276 V220 Q332 212 340 212 Z" fill="#2f7f86" />
    <path d="M332 246 H398" stroke="#17555c" strokeWidth="5" />
    <ChatRond x={236} y={190} s={1.16} />
    <path d="M288 134 h12 l-12 12 h12 M306 116 h9 l-9 9 h9" stroke="#fffaf0" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)
