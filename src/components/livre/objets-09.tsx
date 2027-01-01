/** Chapitre 9 : la rue, le soir, et la Kaʿba, chacune sur 100 × 100. */
import { useId } from 'react'

/** Une rue entre deux rangées de maisons, un lampadaire allumé. */
export const Ruelle = () => {
  const id = useId()
  return (
    <>
      <clipPath id={id}>
        <rect x="4" y="4" width="92" height="92" rx="9" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x="4" y="4" width="92" height="92" fill="#3a4b96" />
        <rect x="4" y="34" width="92" height="30" fill="#8a76b4" />
        <path d="M46 14 a7 7 0 1 0 7 9 a6 6 0 0 1 -7 -9 Z" fill="#fff6d8" />
        <path d="M34 96 L46 56 H54 L66 96 Z" fill="#c9a07c" />
        <path d="M50 60 V66 M50 70 V78 M50 83 V93" stroke="#fff4e0" strokeWidth="2.2" />
        <path d="M4 18 L30 32 V66 L4 90 Z" fill="#e3a873" />
        <path d="M30 36 L46 45 V57 L30 66 Z" fill="#c98a6a" />
        <path d="M96 14 L70 30 V66 L96 90 Z" fill="#d99a86" />
        <path d="M70 36 L54 45 V57 L70 66 Z" fill="#b97c74" />
        <path d="M10 38 L18 41 V54 L10 56 Z M22 43 L27 45 V55 L22 57 Z M82 41 L90 38 V56 L82 54 Z M73 45 L78 43 V57 L73 55 Z" fill="#ffd98a" />
        <path d="M10 84 V66 L18 64 V77 Z" fill="#6d3a1c" />
        <circle cx="76" cy="52" r="15" fill="#ffe7a0" opacity="0.35" />
        <path d="M76 92 V56" stroke="#2b2350" strokeWidth="3" />
        <path d="M71 56 L73 45 H79 L81 56 Z" fill="#ffe7a0" stroke="#2b2350" strokeWidth="1.8" />
        <path d="M70 45 L76 39 L82 45 Z" fill="#2b2350" />
      </g>
    </>
  )
}

/** La Kaʿba : un cube noir, sa bande d'or et sa porte. */
export const Kaaba = () => (
  <>
    <ellipse cx="50" cy="90" rx="44" ry="5" fill="#3a2414" opacity="0.2" />
    <path d="M8 86 L50 95 L92 84 L50 78 Z" fill="#efe6d6" />
    <path d="M14 22 L56 14 L56 91 L14 83 Z" fill="#23232b" />
    <path d="M56 14 L88 24 L88 82 L56 91 Z" fill="#111118" />
    <path d="M14 34 L56 28 V38 L14 43 Z" fill="#d6a63c" />
    <path d="M56 28 L88 35 V44 L56 38 Z" fill="#a87c22" />
    <path d="M18 38.5 l5 -3 l5 2 l5 -3.4 l5 2 l5 -3.2 l5 2 l5 -3" stroke="#fff0bd" strokeWidth="1.4" fill="none" />
    <path d="M39 86.6 V56 L51 55 V89.5 Z" fill="#e0b24a" stroke="#fff0bd" strokeWidth="1" />
    <path d="M45 56 V88" stroke="#a87c22" strokeWidth="1" />
    <path d="M14 78 L56 85.5 V91 L14 83 Z M56 85.5 L88 77 V82 L56 91 Z" fill="#cfc6b6" />
    <path d="M20 47 V76 M28 46.4 V77 M34 46 V78 M66 42 V86 M76 44 V83" stroke="#fff" strokeWidth="0.8" opacity="0.14" />
  </>
)

/** Une petite valise de voyage, de (0, 0), le milieu de sa base. */
export const PetiteValise = () => (
  <g>
    <path d="M-9 -34 V-42 H9 V-34" stroke="#5b3a1e" strokeWidth="3.4" fill="none" />
    <rect x="-24" y="-34" width="48" height="33" rx="5" fill="#b8652d" />
    <path d="M-14 -34 h6 v33 h-6 Z M8 -34 h6 v33 h-6 Z" fill="#7a3f18" />
    <path d="M-20 -30 H-15" stroke="#fff" strokeWidth="2" opacity="0.5" strokeLinecap="round" />
  </g>
)

/** Une sandale de cuir, de (0, 0). */
export const Sandale = () => (
  <g>
    <path d="M-18 0 Q-20 -6 -10 -6 H10 Q20 -6 18 0 Z" fill="#8b4a22" />
    <path d="M-10 -6 Q-2 -17 8 -6 M-2 -6 Q6 -15 14 -6" stroke="#c9803f" strokeWidth="3.4" fill="none" />
  </g>
)

