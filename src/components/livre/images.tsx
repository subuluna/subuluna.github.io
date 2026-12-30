/** Une image par mot : la même chose que dans les décors, seule sur 100 × 100. */
import type { ReactNode } from 'react'
import { Ane, Bureau, Chaise, Chameau, Chat, Cheval, Chien, Cle, Coq, Etoile, Lit, Livre, Maison, Mosquee, Mouchoir, Porte, Qamis, Stylo } from './objets'
import { Buste, FIGURES, Livres, Rouleau } from './personnages'

export const IMAGES = {
  qamis: Qamis,
  cle: Cle,
  livre: Livre,
  porte: Porte,
  bureau: Bureau,
  lit: Lit,
  chaise: Chaise,
  stylo: Stylo,
  mouchoir: Mouchoir,
  maison: Maison,
  mosquee: Mosquee,
  medecin: () => <Buste look={FIGURES.hamid} />,
  commercant: () => (
    <Buste
      look={FIGURES.abbas}
      devant={
        <g transform="translate(86 84) scale(0.95)">
          <Rouleau />
        </g>
      }
    >
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${2 + i * 16} 0 h16 v12 a8 8 0 0 1 -16 0 z`} fill={i % 2 ? '#fff' : '#e11d74'} />
      ))}
    </Buste>
  ),
  etudiant: () => (
    <Buste
      look={FIGURES.ahmad}
      devant={
        <g transform="translate(52 88) scale(1.15)">
          <Livres />
          <circle cx="17" cy="0" r="6" fill={FIGURES.ahmad.skin} />
        </g>
      }
    />
  ),
  professeur: () => (
    <Buste look={FIGURES.bilal}>
      <rect x="3" y="8" width="94" height="62" rx="5" fill="#b8652d" />
      <rect x="8" y="13" width="84" height="52" rx="2" fill="#1f6f5c" />
      <text x="80" y="38" textAnchor="middle" fontSize="22" fontFamily="Amiri" fill="#fff">
        ا
      </text>
      <text x="17" y="38" textAnchor="middle" fontSize="20" fontFamily="Amiri" fill="#fff">
        ب
      </text>
    </Buste>
  ),
  garcon: () => <Buste look={FIGURES.ibrahim} face="rire" />,
  homme: () => <Buste look={FIGURES.homme} />,
  chien: Chien,
  chat: Chat,
  ane: Ane,
  cheval: Cheval,
  coq: Coq,
  chameau: Chameau,
  etoile: Etoile,
} satisfies Record<string, () => ReactNode>

export type ImageName = keyof typeof IMAGES

/** `detail` : seulement un coin de l'image, [x, y, largeur, hauteur] sur 100 × 100. */
export function Image({ name, detail, className = 'size-20' }: { name: ImageName; detail?: [number, number, number, number]; className?: string }) {
  const Dessin = IMAGES[name]
  return (
    <svg viewBox={detail?.join(' ') ?? '0 0 100 100'} aria-hidden className={`shrink-0 overflow-hidden ${className}`}>
      <Dessin />
    </svg>
  )
}
