/** Chapitre 8 : le cartable, la fille, l'ingénieur et le Coran sur son lutrin, chacun sur 100 × 100. */
import { useId } from 'react'
import { illustration } from '../Illustration'
import { Robe } from './decors-03'

/** Un cartable jaune. */
export const Sac = () => {
  const id = useId()
  return (
    <>
      <linearGradient id={id} x2="0.4" y2="1">
        <stop stopColor="#ffd45c" />
        <stop offset="1" stopColor="#e09a1c" />
      </linearGradient>
      <ellipse cx="50" cy="94" rx="36" ry="4" fill="#3a2414" opacity="0.2" />
      <path d="M38 20 q0 -13 12 -13 t12 13" stroke="#8b4a22" strokeWidth="5" fill="none" />
      <path d="M12 62 q-7 0 -7 8 v14 q0 6 6 6 h6 V62 Z M88 62 q7 0 7 8 v14 q0 6 -6 6 h-6 V62 Z" fill="#c07a18" />
      <rect x="14" y="18" width="72" height="75" rx="12" fill={`url(#${id})`} />
      <rect x="22" y="62" width="56" height="25" rx="5" fill="#f3b32e" stroke="#b87414" strokeWidth="1.6" />
      <path d="M14 30 Q14 18 26 18 H74 Q86 18 86 30 V48 Q50 64 14 48 Z" fill="#ffe08a" stroke="#c98a1c" strokeWidth="1.6" />
      <path d="M31 44 h9 v20 h-9 Z M60 44 h9 v20 h-9 Z" fill="#8b4a22" />
      <path d="M32.5 54 h6 v6 h-6 Z M61.5 54 h6 v6 h-6 Z" fill="none" stroke="#ffe7a0" strokeWidth="1.8" />
      <path d="M22 28 Q28 22 40 22" stroke="#fff" strokeWidth="3" opacity="0.7" fill="none" strokeLinecap="round" />
    </>
  )
}

/** La fille du médecin. (x, y) : ses pieds. */
export const LaFille = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <Robe x={x} y={y} h={h} ton="#5fb3c9" ombre="#36809a">
    <image href={illustration('portrait-fille')} x="-37" y="-168" width="74" height="78" preserveAspectRatio="xMidYMax meet" />
  </Robe>
)

export const Fille = () => {
  const id = useId()
  return (
    <>
      <clipPath id={id}>
        <rect x="4" y="4" width="92" height="92" rx="9" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x="4" y="4" width="92" height="92" fill="#fde3ea" />
        <LaFille x={50} y={148} h={83} />
      </g>
    </>
  )
}

export const Ingenieur = () => {
  const id = useId()
  return (
    <>
      <clipPath id={id}>
        <rect x="4" y="4" width="92" height="92" rx="9" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x="4" y="4" width="92" height="92" fill="#cfe8f7" />
        <path d="M12 96 V46 h20 v50 M18 52 h8 v8 h-8 Z M18 66 h8 v8 h-8 Z M72 96 V34 h20 v62" fill="#a9c6da" />
        <path d="M70 34 H96 M84 34 V14 M62 14 H96 M66 14 v12" stroke="#e0aa32" strokeWidth="2.6" fill="none" />
        <Robe x={50} y={150} h={82} ton="#f28a2e" ombre="#c05f14">
          <path d="M-14 -99 L-9 -40 H-3 L-6 -102 Z M14 -99 L9 -40 H3 L6 -102 Z" fill="#ffe98a" />
          <image href={illustration('portrait-pere')} x="-31" y="-160" width="62" height="66" preserveAspectRatio="xMidYMax meet" />
          <path d="M-29 -136 Q-30 -170 0 -171 Q30 -170 29 -136 Z" fill="#ffd23c" />
          <path d="M-34 -138 Q0 -148 34 -138 Q36 -132 30 -131 Q0 -139 -30 -131 Q-36 -132 -34 -138 Z" fill="#e5ae1a" />
          <path d="M-5 -171 h10 v27 h-10 Z" fill="#fff" opacity="0.4" />
        </Robe>
        <path d="M22 82 L70 76 L78 98 H18 Z" fill="#2f6fb0" />
        <path d="M30 86 L64 82 L68 95 H28 Z M47 84 V96" stroke="#fff" strokeWidth="1.5" fill="none" />
      </g>
    </>
  )
}

/** Un Coran fermé sur son lutrin. */
export const CoranFerme = () => (
  <>
    <ellipse cx="50" cy="93" rx="34" ry="4" fill="#3a2414" opacity="0.2" />
    <image href={illustration('livre')} x="16" y="2" width="68" height="68" />
    <path d="M16 56 L64 92 L72 92 L72 84 L24 49 Z" fill="#8b4a22" />
    <path d="M84 56 L36 92 L28 92 L28 84 L76 49 Z" fill="#a9632f" />
    <path d="M40 78 l5 -4 M34 83 l5 -4 M60 63 l5 -4" stroke="#ffcf70" strokeWidth="2" strokeLinecap="round" />
  </>
)
