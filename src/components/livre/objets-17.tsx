/** Chapitre 17 : le manteau, le tapis de prière, l'appel. */
import { illustration } from '../Illustration'

/** De (0, 0), le crochet ; 150 de haut. */
export const ManteauPendu = () => (
  <g>
    <path d="M-9 0 a9 9 0 1 1 9 10 V16" stroke="#8b5a34" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M-12 14 H12 L44 30 L56 98 L38 104 L30 62 L36 146 H-36 L-30 62 L-38 104 L-56 98 L-44 30 Z" fill="#7a5230" />
    <path d="M-12 14 L-44 30 L-56 98 L-38 104 L-30 62 L-36 146 H-22 L-16 30 Z" fill="#9a6d43" />
    <path d="M-12 14 L0 46 L12 14 L20 22 L4 62 V146 H-4 V62 L-20 22 Z" fill="#5a3a1f" />
    <circle cx="10" cy="80" r="3.6" fill="#ffcf70" />
    <circle cx="10" cy="104" r="3.6" fill="#ffcf70" />
  </g>
)

export const Manteau = () => (
  <g transform="translate(50 10) scale(0.56)">
    <ManteauPendu />
  </g>
)

/** Un tapis de prière, vu à plat. (0, 0) : son milieu. */
export const TapisDePriere = () => (
  <g>
    <path d="M-30 -44 H30 V44 H-30 Z" fill="#1f6f5c" />
    <path d="M-25 -39 H25 V39 H-25 Z" fill="#c8274f" />
    <path d="M-17 36 V-10 Q-17 -26 0 -34 Q17 -26 17 -10 V36 Z" fill="#ffe0a3" />
    <path d="M0 -20 l6 8 l-6 8 l-6 -8 Z M0 4 l6 8 l-6 8 l-6 -8 Z" fill="#1f6f5c" />
    <path d="M-28 -44 v-6 M-20 -44 v-6 M-12 -44 v-6 M-4 -44 v-6 M4 -44 v-6 M12 -44 v-6 M20 -44 v-6 M28 -44 v-6 M-28 44 v6 M-20 44 v6 M-12 44 v6 M-4 44 v6 M4 44 v6 M12 44 v6 M20 44 v6 M28 44 v6" stroke="#ffe0a3" strokeWidth="2.6" />
  </g>
)

export const Tapis17 = () => (
  <g transform="translate(50 50) scale(0.92)">
    <TapisDePriere />
  </g>
)

/** Le minaret dans le bleu, et la voix qui en sort. */
export const Appel = () => (
  <svg x="4" y="4" width="92" height="92" viewBox="0 0 92 92" style={{ borderRadius: 9 }}>
    <rect width="92" height="92" fill="#4a5aa8" />
    <path d="M0 56 H92 V92 H0 Z" fill="#e08a7a" opacity="0.7" />
    <circle cx="14" cy="14" r="1.6" fill="#fff" />
    <circle cx="78" cy="20" r="1.6" fill="#fff" />
    <image href={illustration('mosquee')} x="4" y="16" width="84" height="84" />
    <path d="M58 22 q6 -5 12 0 M55 15 q9 -8 18 0" stroke="#ffe08a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
  </svg>
)
