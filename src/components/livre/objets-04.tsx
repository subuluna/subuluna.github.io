/** Les mêmes choses qu'ailleurs, mais ouvertes, cassées, sales ou froides : chacune sur 100 × 100, faite de son illustration. */
import { useId } from 'react'
import { illustration } from '../Illustration'

const Photo = ({ n }: { n: string }) => <image href={illustration(n)} x="3" y="3" width="94" height="94" />

/** La porte de `porte`, son battant tourné vers nous. `fond` : ce qu'on voit derrière. */
export const PorteOuverte = ({ fond = '#1b1a45' }: { fond?: string }) => {
  const id = useId()
  const battant = 'M31 96 V38 Q31 14 51 14 Q71 14 71 38 V96 Z'
  return (
    <>
      <clipPath id={id}>
        <path d={battant} />
      </clipPath>
      <Photo n="porte" />
      <path d={battant} fill={fond} />
      <path d="M31 96 L40 86 H71 V96 Z" fill="#fff" opacity="0.12" />
      <g transform="matrix(0.5 0.13 0 1 15.5 -4)">
        <g clipPath={`url(#${id})`}>
          <Photo n="porte" />
          <path d={battant} fill="#2a1208" opacity="0.18" />
        </g>
      </g>
    </>
  )
}

/** Le stylo en deux morceaux, et sa tache d'encre. */
export const StyloCasse = () => {
  const id = useId()
  return (
    <>
      <path d="M36 84 Q30 76 42 74 Q50 66 58 74 Q74 72 70 82 Q78 90 62 90 Q48 96 36 84 Z" fill="#26346f" />
      <circle cx="82" cy="80" r="3.4" fill="#26346f" />
      <circle cx="26" cy="92" r="2.4" fill="#26346f" />
      <clipPath id={`${id}h`}>
        <path d="M100 0 H20 L36 36 L45 40 L47 48 L55 50 L58 58 L100 78 Z" />
      </clipPath>
      <clipPath id={`${id}b`}>
        <path d="M0 100 V20 L36 36 L45 40 L47 48 L55 50 L58 58 L80 100 Z" />
      </clipPath>
      <g transform="translate(7 -5) rotate(16 60 40)">
        <g clipPath={`url(#${id}h)`}>
          <Photo n="stylo" />
        </g>
      </g>
      <g transform="translate(-5 4) rotate(-12 40 60)">
        <g clipPath={`url(#${id}b)`}>
          <Photo n="stylo" />
        </g>
      </g>
    </>
  )
}

/** La chaise penchée, un pied par terre. */
export const ChaiseCassee = () => {
  const id = useId()
  return (
    <>
      <ellipse cx="50" cy="94" rx="36" ry="4" fill="#3a2414" opacity="0.2" />
      <clipPath id={`${id}c`}>
        <path d="M0 0 H100 V61 H70 V100 H0 Z" />
      </clipPath>
      <clipPath id={`${id}p`}>
        <path d="M70 61 H82 V92 H70 Z" />
      </clipPath>
      <g transform="rotate(13 32 94)">
        <g clipPath={`url(#${id}c)`}>
          <Photo n="chaise" />
        </g>
      </g>
      <g transform="translate(5 14) rotate(76 76 77)">
        <g clipPath={`url(#${id}p)`}>
          <Photo n="chaise" />
        </g>
      </g>
    </>
  )
}

/** Le bureau affaissé d'un côté, son tiroir par terre. */
export const BureauCasse = () => (
  <>
    <ellipse cx="50" cy="86" rx="44" ry="5" fill="#3a2414" opacity="0.2" />
    <g transform="translate(0 2) rotate(9 14 80)">
      <Photo n="bureau" />
      <path d="M52 26 L56 32 L52 36 L58 43" stroke="#2c1408" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
      <path d="M71 47 H90 V56 H71 Z" fill="#2c1408" />
    </g>
    <g transform="translate(40 76) rotate(-7)">
      <path d="M4 0 H30 L34 7 H0 Z" fill="#5a2c14" />
      <path d="M0 7 H34 V18 H0 Z" fill="#9a5426" />
      <path d="M2.5 9.5 H31.5 V15.5 H2.5 Z" fill="none" stroke="#6d3516" strokeWidth="1.2" />
      <circle cx="17" cy="12.5" r="1.9" fill="#ffcf70" />
    </g>
  </>
)

/** Le qamîṣ taché de terre, un bout mâchonné. */
export const QamisSale = () => {
  const id = useId()
  return (
    <>
      <mask id={id}>
        <rect width="100" height="100" fill="#fff" />
        <path d="M56 98 l3 -7 l3 4 l3 -8 l4 6 l3 -5 l6 12 Z" fill="#000" />
      </mask>
      <g mask={`url(#${id})`}>
        <Photo n="qamis" />
        <g fill="#8a5a30">
          <path d="M42 34 q5 -5 9 0 q5 2 1 7 q-5 5 -10 1 q-5 -3 0 -8 Z" opacity="0.85" />
          <path d="M55 56 q7 -4 9 3 q3 8 -5 9 q-9 1 -8 -5 q0 -5 4 -7 Z" opacity="0.9" />
          <path d="M39 70 q6 -4 9 1 q3 7 -3 9 q-7 1 -8 -4 Z" opacity="0.8" />
          <circle cx="53" cy="48" r="1.8" />
          <circle cx="45" cy="62" r="1.6" />
          <circle cx="58" cy="78" r="2.2" />
        </g>
      </g>
    </>
  )
}

/** Le verre d'eau, avec deux glaçons et un flocon. */
export const EauFroide = () => (
  <>
    <Photo n="eau" />
    {[[36, 32, -12], [54, 35, 14]].map(([x, y, turn]) => (
      <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`}>
        <rect x="-8" y="-8" width="16" height="16" rx="3" fill="#dff4ff" stroke="#8fcdee" strokeWidth="1.4" opacity="0.92" />
        <path d="M-4.5 -3 h5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </g>
    ))}
    <g transform="translate(82 18)" stroke="#2f8fd0" strokeWidth="2.4" strokeLinecap="round">
      {[0, 60, 120].map((turn) => (
        <path key={turn} transform={`rotate(${turn})`} d="M0 -12 V12 M-3.5 -9 L0 -5.5 L3.5 -9 M-3.5 9 L0 5.5 L3.5 9" fill="none" />
      ))}
    </g>
  </>
)
