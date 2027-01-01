/** Chapitre 15 : le panier, la vieille maison et l'autre docteur. */
import { DocteurSaid, Panier } from './quartier'

export const LePanier = () => (
  <g transform="translate(50 92) scale(1.42)">
    <Panier />
  </g>
)

export const Docteur = () => (
  <svg x="4" y="4" width="92" height="92" viewBox="4 4 92 92" style={{ borderRadius: 9 }}>
    <rect width="100" height="100" fill="#dcebf3" />
    <DocteurSaid x={50} y={148} h={82} />
  </svg>
)
