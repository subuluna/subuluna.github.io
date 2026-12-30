/** Une image par mot nouveau de la porte 1 : 100 × 100, posé sur y = 96. */
import { FIGURES, Personnage } from '../livre/personnages'
import { Ombre } from './pieces'

/** « Ma porte » : la petite porte bleue, et celui à qui elle est, la main sur le cœur. */
const MaPorte = () => (
  <>
    <Ombre rx={42} />
    <path d="M8 96 V34 a25 25 0 0 1 50 0 V96 Z" fill="#1f4e79" />
    <path d="M13 96 V35 a20 20 0 0 1 40 0 V96 Z" fill="#4f9fd0" />
    <path d="M26 17 V96 M40 17 V96" stroke="#3a86b8" strokeWidth="2" />
    <path d="M13 44 H53 M13 80 H53" stroke="#1f4e79" strokeWidth="4" />
    <circle cx="47" cy="63" r="3.4" fill="#ffd166" />
    <Personnage look={{ ...FIGURES.yusuf, robe: '#e0895a' }} x={76} y={95} s={0.46} right="coeur" face="rire" still />
  </>
)

export const IMAGES_01 = { maporte: MaPorte }
