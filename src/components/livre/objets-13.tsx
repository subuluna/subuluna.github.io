/** Chapitre 13 : l'infirmière, et la cane sur la banquette. */
import { Vue } from './decors-01'
import { LInfirmiere } from './quartier'

export const Infirmiere = () => (
  <svg x="4" y="4" width="92" height="92" viewBox="4 4 92 92" style={{ borderRadius: 9 }}>
    <rect width="100" height="100" fill="#e2f1f7" />
    <LInfirmiere x={50} y={148} h={84} />
  </svg>
)

/** La cane couve sur le siège du directeur, vue par la portière. De (0, 0), le milieu du bas ; 300 de large. */
export const Portiere = () => (
  <g>
    <path d="M-250 0 V-150 Q-240 -190 -200 -194 L-150 -290 Q-138 -312 -110 -312 H120 Q150 -312 164 -290 L214 -194 Q250 -188 252 -150 V0 Z" fill="#2f7fd0" />
    <path d="M-250 0 V-150 Q-240 -190 -200 -194 H-160 V0 Z" fill="#4d9be6" />
    <path d="M-160 -16 V-190 L-116 -276 Q-108 -290 -94 -290 H106 Q124 -290 132 -276 L170 -190 V-16 Z" fill="#26314a" />
    <path d="M-124 -40 V-112 H112 q24 0 24 24 V-40 Z" fill="#c9803f" />
    <path d="M94 -226 q0 -18 20 -18 q24 0 26 22 L150 -60 H104 Z" fill="#b06a30" />
    <path d="M-124 -112 H112 q24 0 24 20 H-124 Z" fill="#e8a866" />
    <circle cx="-118" cy="-168" r="34" fill="none" stroke="#e8d9c0" strokeWidth="8" />
    <path d="M-118 -168 L-140 -146 M-118 -168 L-94 -146 M-118 -168 V-200" stroke="#e8d9c0" strokeWidth="6" />
    <path d="M-60 -110 q56 -26 128 0 q-10 26 -64 26 t-64 -26 Z" fill="#d9a95a" />
    <path d="M-54 -108 l20 10 m0 -14 l20 16 m2 -20 l18 18 m6 -20 l16 20 m8 -18 l10 14" stroke="#a9762c" strokeWidth="4" strokeLinecap="round" />
    {[-22, 6, 34].map((x) => (
      <Vue key={x} n="oeuf" x={x} y={-94} h={34} />
    ))}
    <Vue n="canard" x={10} y={-102} h={116} />
    <path d="M-250 -14 H252 V0 H-250 Z" fill="#1d5c9e" />
  </g>
)
