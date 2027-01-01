/** Chapitre 14 : l'album rouge, ses photos et l'arbre aux noms. */
import type { ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Vue } from './decors-01'

/** Une photo aux bords blancs, un peu de travers, tenue par ses coins. (x, y) : son milieu. */
export const Cliche = ({ x, y, w = 150, h = 130, a = 0, fond = '#d9ebe4', children }: { x: number; y: number; w?: number; h?: number; a?: number; fond?: string; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-w / 2 + 4} y={-h / 2 + 6} width={w} height={h} fill="#3a2414" opacity="0.2" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fffdf6" />
    <svg x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 24} viewBox={`0 0 ${w - 16} ${h - 24}`}>
      <rect width={w} height={h} fill={fond} />
      {children}
    </svg>
    <path d={`M${-w / 2 - 4} ${-h / 2 + 14} v-18 h18 Z M${w / 2 + 4} ${h / 2 - 14} v18 h-18 Z`} fill="#7a1431" />
  </g>
)

/** L'album ouvert, vu de près. */
export const AlbumOuvert = ({ children }: { children: ReactNode }) => (
  <>
    <rect width="800" height="450" fill="#c98a4e" />
    <path d="M0 70 H800 M0 190 H800 M0 320 H800" stroke="#a86a34" strokeWidth="4" opacity="0.5" />
    <rect x="34" y="26" width="732" height="402" rx="16" fill="#3a2414" opacity="0.25" />
    <rect x="28" y="16" width="744" height="402" rx="14" fill="#a81f3d" />
    <path d="M46 30 H392 Q400 34 400 44 V404 Q396 398 386 398 H46 Z" fill="#f7ead0" />
    <path d="M754 30 H408 Q400 34 400 44 V404 Q404 398 414 398 H754 Z" fill="#fbf1dc" />
    <path d="M400 40 V404" stroke="#c9a978" strokeWidth="5" />
    <path d="M372 32 H400 V398 H372 Z" fill="#8b5a34" opacity="0.12" />
    {children}
  </>
)

/** Un bébé et sa trop grande montre, de (0, 0), le milieu du bas ; 90 de haut. */
export const Bebe = () => (
  <g>
    <path d="M-34 0 Q-36 -40 0 -42 Q36 -40 34 0 Z" fill="#7cc0d8" />
    <path d="M-28 -28 Q-46 -22 -44 -8" stroke="#7cc0d8" strokeWidth="13" fill="none" strokeLinecap="round" />
    <circle cx="-44" cy="-4" r="7" fill="#e7b183" />
    <path d="M28 -30 Q44 -34 48 -50" stroke="#7cc0d8" strokeWidth="13" fill="none" strokeLinecap="round" />
    <circle cx="49" cy="-55" r="8" fill="#e7b183" />
    <path d="M36 -46 L58 -36 L54 -28 L33 -38 Z" fill="#9a5a2c" />
    <circle cx="45" cy="-37" r="12" fill="#ffd45c" />
    <circle cx="45" cy="-37" r="8.5" fill="#fffdf6" />
    <path d="M45 -37 V-43 M45 -37 L49 -35" stroke="#39424f" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="-26" cy="-62" r="6" fill="#dba275" />
    <circle cx="26" cy="-62" r="6" fill="#dba275" />
    <circle cy="-64" r="27" fill="#e7b183" />
    <path d="M-8 -90 q8 -10 12 0 q-2 6 -8 4" stroke="#3a2414" strokeWidth="4" fill="none" strokeLinecap="round" />
    <circle cx="-10" cy="-64" r="3.6" fill="#2b2118" />
    <circle cx="10" cy="-64" r="3.6" fill="#2b2118" />
    <circle cx="-17" cy="-55" r="5" fill="#ef8f7d" opacity="0.55" />
    <circle cx="17" cy="-55" r="5" fill="#ef8f7d" opacity="0.55" />
    <path d="M-9 -54 Q0 -44 9 -54 Z" fill="#a8372f" />
  </g>
)

/** Une petite main trempée dans la peinture. */
export const Empreinte = ({ s = 1 }: { s?: number }) => (
  <g transform={`scale(${s})`} fill="#3c62a8" stroke="#3c62a8" strokeLinecap="round">
    <ellipse cy="8" rx="15" ry="14" />
    <path d="M-12 -2 L-15 -20 M-4 -6 V-28 M5 -6 L8 -26 M13 0 L19 -16 M-13 10 L-27 0" strokeWidth="7.5" fill="none" />
  </g>
)

/** Une plaque de bois et un nom. (x, y) : son milieu. */
export const Plaque = ({ x, y, w = 92, mot, or = false }: { x: number; y: number; w?: number; mot: string; or?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y="-15" width={w} height="30" rx="8" fill={or ? '#1f6f5c' : '#fff4dc'} stroke={or ? '#ffcf70' : '#b87434'} strokeWidth="2.4" />
    <text y="8" textAnchor="middle" fontSize="21" fontFamily="Amiri" fill={or ? '#ffe9b0' : '#3a2414'}>
      {mot}
    </text>
  </g>
)

export const Album = () => (
  <>
    <ellipse cx="50" cy="90" rx="38" ry="4.5" fill="#3a2414" opacity="0.2" />
    <path d="M20 16 H76 Q82 16 82 22 V84 Q82 88 78 88 H20 Z" fill="#7a1431" />
    <path d="M22 80 H79 V85 H22 Z" fill="#fffdf6" />
    <path d="M14 14 Q14 10 18 10 H74 Q78 10 78 14 V80 H18 Q14 80 14 84 Z" fill="#c8274f" />
    <path d="M14 14 Q14 10 18 10 H26 V80 H18 Q14 80 14 84 Z" fill="#8f1a38" />
    <rect x="34" y="24" width="36" height="30" rx="3" fill="#fffdf6" />
    <svg x="37" y="27" width="30" height="24" viewBox="0 0 720 720" preserveAspectRatio="xMidYMid slice">
      <rect width="720" height="720" fill="#d9ebe4" />
      <image href={illustration('famille')} width="720" height="720" />
    </svg>
    <path d="M38 64 H66 M44 71 H60" stroke="#ffcf70" strokeWidth="3" strokeLinecap="round" />
  </>
)

/** Un portrait en buste, au bas d'une photo. */
export const Tete = ({ n, x, y, h }: { n: string; x: number; y: number; h: number }) => <Vue n={n} x={x} y={y} h={h} />
