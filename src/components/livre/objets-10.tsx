/** Chapitre 10 : ceux qu'on rencontre chez Saʿîd, chacun sur 100 × 100. */
import { useId, type ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Robe } from './decors-03'

const Rond = ({ mur, children }: { mur: string; children: ReactNode }) => {
  const id = useId()
  return (
    <>
      <clipPath id={id}>
        <rect x="4" y="4" width="92" height="92" rx="9" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x="4" y="4" width="92" height="92" fill={mur} />
        {children}
      </g>
    </>
  )
}

/** Zaynab, la grande sœur de Fayṣal. (x, y) : ses pieds. */
export const Zaynab = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <Robe x={x} y={y} h={h} ton="#d9718b" ombre="#a3435f">
    <image href={illustration('portrait-mere')} x="-35" y="-164" width="70" height="74" preserveAspectRatio="xMidYMax meet" />
  </Robe>
)

/** Fayṣal, quatre ans. */
export const Faysal = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <Robe x={x} y={y} h={h} ton="#e2b13f" ombre="#ab7c1d">
    <image href={illustration('portrait-boucle')} x="-39" y="-172" width="78" height="82" preserveAspectRatio="xMidYMax meet" />
  </Robe>
)

export const Etudiante = () => (
  <Rond mur="#e6e0f5">
    <Zaynab x={50} y={146} h={84} />
    <path d="M22 84 L48 78 L50 98 H22 Z" fill="#c8274f" />
    <path d="M78 84 L52 78 L50 98 H78 Z" fill="#26346f" />
    <path d="M25 86 L48 81 V96 H25 Z M75 86 L52 81 V96 H75 Z" fill="#fffdf4" />
  </Rond>
)

export const Doctoresse = () => (
  <Rond mur="#d5eef0">
    <path d="M78 14 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8 Z" fill="#e0483f" opacity="0.85" />
    <Robe x={50} y={146} h={84} ton="#ffffff" ombre="#c5d3dc">
      <path d="M-9 -99 L0 -72 L9 -99 Q0 -103 -9 -99 Z" fill="#5fb3c9" />
      <image href={illustration('portrait-maman')} x="-35" y="-164" width="70" height="74" preserveAspectRatio="xMidYMax meet" />
      <path d="M-13 -94 Q-15 -66 -4 -62 M13 -94 Q15 -72 11 -64" stroke="#39424f" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="11" cy="-60" r="4.5" fill="#9aa3b2" stroke="#39424f" strokeWidth="1.6" />
    </Robe>
  </Rond>
)

export const Amis = () => (
  <Rond mur="#ffe7c2">
    <image href={illustration('karim')} x="-8" y="16" width="70" height="82" preserveAspectRatio="xMidYMax meet" />
    <image href={illustration('yusuf')} x="38" y="16" width="70" height="82" preserveAspectRatio="xMidYMax meet" />
  </Rond>
)

/** Un gros coussin, de (0, 0), le milieu de sa base ; 100 de large. */
export const Coussin = ({ ton, ombre }: { ton: string; ombre: string }) => (
  <g>
    <path d="M-48 -4 Q-56 -20 -47 -32 Q0 -42 47 -32 Q56 -20 48 -4 Q0 6 -48 -4 Z" fill={ton} />
    <path d="M-48 -4 Q0 6 48 -4 Q53 -12 51 -20 Q0 -6 -51 -20 Q-53 -12 -48 -4 Z" fill={ombre} opacity="0.55" />
    <path d="M-40 -29 Q0 -37 40 -29" stroke="#ffd98a" strokeWidth="3" fill="none" strokeDasharray="5 5" />
  </g>
)
