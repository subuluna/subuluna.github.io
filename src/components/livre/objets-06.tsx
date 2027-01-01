/** Chapitre 6 : la montre, les pièces de la maison et les lieux de la ville, chacun sur 100 × 100. */
import { useId, type ReactNode } from 'react'
import { illustration } from '../Illustration'

export const Montre = () => {
  const id = useId()
  return (
    <>
      <linearGradient id={`${id}b`} x2="1">
        <stop stopColor="#a5622f" />
        <stop offset="0.5" stopColor="#c98246" />
        <stop offset="1" stopColor="#7c4420" />
      </linearGradient>
      <linearGradient id={`${id}o`} x2="1" y2="1">
        <stop stopColor="#ffe7a0" />
        <stop offset="0.5" stopColor="#e0aa32" />
        <stop offset="1" stopColor="#a8741a" />
      </linearGradient>
      <path d="M37 32 L40 6 Q41 3 45 3 H55 Q59 3 60 6 L63 32 Z M37 68 L40 94 Q41 97 45 97 H55 Q59 97 60 94 L63 68 Z" fill={`url(#${id}b)`} />
      <path d="M43 8 V26 M57 8 V26 M43 92 V74 M57 92 V74" stroke="#ffe3b8" strokeWidth="1.2" strokeDasharray="3 2.4" opacity="0.8" />
      <circle cx="50" cy="83" r="1.6" fill="#4a2410" />
      <circle cx="50" cy="90" r="1.6" fill="#4a2410" />
      <rect x="77" y="46" width="7" height="8" rx="2" fill="#c08a24" />
      <circle cx="50" cy="50" r="29" fill={`url(#${id}o)`} />
      <circle cx="50" cy="50" r="23.5" fill="#fffdf4" stroke="#a8741a" strokeWidth="1" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 30} 50 50)`} d="M50 29.5 V33.5" stroke="#4a3428" strokeWidth={i % 3 ? 1.4 : 3} strokeLinecap="round" />
      ))}
      <path d="M50 50 L41 40" stroke="#26346f" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 50 L60 35" stroke="#26346f" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="50" cy="50" r="3" fill="#c8274f" />
      <path d="M33 42 Q38 31 49 29" stroke="#fff" strokeWidth="3.4" opacity="0.75" fill="none" strokeLinecap="round" />
    </>
  )
}

/** Une feuille de cahier, avec le plan de Laylâ. */
export const Papier = () => (
  <g transform="rotate(-5 50 50)">
    <path d="M22 10 H72 L84 22 V95 H22 Z" fill="#3a2414" opacity="0.18" />
    <path d="M18 6 H68 L80 18 V91 H18 Z" fill="#fffdf4" stroke="#d9c9a6" strokeWidth="1.4" />
    <path d="M68 6 V18 H80 Z" fill="#e6d8b8" />
    <path d="M25 26 H73 M25 36 H73 M25 46 H73 M25 56 H73 M25 66 H73 M25 76 H73" stroke="#cfe0f2" strokeWidth="1.6" />
    <path d="M30 40 Q44 30 56 44 T70 62" stroke="#e8b35a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M24 40 l8 -7 l8 7 v11 h-16 Z M56 74 l8 -7 l8 7 v10 h-16 Z" fill="#c8274f" />
    <path d="M52 36 a7 7 0 0 1 14 0 v7 h-14 Z" fill="#1f8a8c" />
  </g>
)

const Cadre = ({ mur, sol, children }: { mur: string; sol: string; children: ReactNode }) => {
  const id = useId()
  return (
    <>
      <clipPath id={id}>
        <rect x="4" y="8" width="92" height="84" rx="9" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x="4" y="8" width="92" height="62" fill={mur} />
        <rect x="4" y="70" width="92" height="22" fill={sol} />
        <rect x="4" y="68.5" width="92" height="3" fill="#fff" opacity="0.8" />
        {children}
      </g>
    </>
  )
}

export const FenetreJour = () => (
  <g>
    <path d="M-12 0 V-17 a12 12 0 0 1 24 0 V0 Z" fill="#fff" />
    <path d="M-10 -1 V-17 a10 10 0 0 1 20 0 V-1 Z" fill="#9bd8f5" />
    <path d="M-10 -7 q5 -6 10 -1 q5 -6 10 0 V-1 H-10 Z" fill="#7dbb6a" />
    <path d="M0 -27 V0 M-10 -12 H10" stroke="#fff" strokeWidth="1.6" />
    <rect x="-14" y="-1.5" width="28" height="3" rx="1" fill="#e6cfa8" />
  </g>
)

/** Une baignoire, de (0, 0), le milieu de sa base ; 60 de large. */
export const Baignoire = () => (
  <g>
    <path d="M-20 -3 l-3 5 M20 -3 l3 5" stroke="#d6a63c" strokeWidth="4" strokeLinecap="round" />
    <path d="M-31 -21 H31 Q30 -1 16 -1 H-16 Q-30 -1 -31 -21 Z" fill="#fff" />
    <path d="M10 -1 H16 Q30 -1 31 -21 H22 Q22 -4 10 -1 Z" fill="#c9d9e4" />
    <rect x="-34" y="-24" width="68" height="5" rx="2.5" fill="#eef5f9" />
    {[[-20, -26, 5], [-12, -28, 6], [-3, -26, 5], [5, -29, 7], [14, -26, 5]].map(([x, y, r]) => (
      <circle key={x} cx={x} cy={y} r={r} fill="#fff" stroke="#bfe0ef" strokeWidth="0.8" />
    ))}
    <path d="M27 -24 V-38 q0 -4 -5 -4 h-3 v4" stroke="#d6a63c" strokeWidth="3" fill="none" />
  </g>
)

/** Un fourneau et sa marmite, de (0, 0), le milieu de sa base ; 34 de large. */
export const Fourneau = () => (
  <g>
    <rect x="-17" y="-32" width="34" height="32" rx="2" fill="#e9eef3" />
    <rect x="-17" y="-34" width="34" height="4" rx="1.5" fill="#5b6676" />
    <rect x="-12" y="-21" width="24" height="16" rx="2" fill="#39424f" />
    <rect x="-9" y="-18" width="18" height="10" rx="1.5" fill="#ffb14a" opacity="0.8" />
    <path d="M-11 -48 H11 V-37 Q11 -34 8 -34 H-8 Q-11 -34 -11 -37 Z" fill="#c8274f" />
    <rect x="-13" y="-50" width="26" height="3.5" rx="1.7" fill="#e5557a" />
    <circle cy="-52" r="2" fill="#7a1431" />
    <path d="M-5 -56 q-3 -4 0 -8 q3 -4 0 -8 M5 -56 q-3 -4 0 -8 q3 -4 0 -8" stroke="#fff" strokeWidth="2.2" opacity="0.8" fill="none" strokeLinecap="round" />
  </g>
)

export const Placards = ({ n = 3 }: { n?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${i * 20} 0)`}>
        <rect width="19" height="20" rx="1.5" fill="#1f8a72" />
        <rect x="2.5" y="2.5" width="14" height="15" rx="1" fill="none" stroke="#8fd3bd" strokeWidth="1" />
        <circle cx="15" cy="12" r="1.2" fill="#ffcf70" />
      </g>
    ))}
  </g>
)

export const Chambre = () => (
  <Cadre mur="#ffe3b8" sol="#c98f5c">
    <g transform="translate(28 44)">
      <FenetreJour />
    </g>
    <image href={illustration('lit')} x="28" y="26" width="66" height="66" />
    <ellipse cx="22" cy="84" rx="15" ry="4" fill="#1f8a8c" />
  </Cadre>
)

export const SalleDeBain = () => (
  <Cadre mur="#bfe6ee" sol="#8fbccb">
    <path d="M4 26 H96 M4 40 H96 M4 54 H96 M20 26 V70 M36 26 V70 M52 26 V70 M68 26 V70 M84 26 V70" stroke="#fff" strokeWidth="1" opacity="0.7" />
    <circle cx="28" cy="32" r="13" fill="#d6a63c" />
    <circle cx="28" cy="32" r="10.5" fill="#e9f7fc" />
    <path d="M21 34 L31 24" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    <g transform="translate(52 86) scale(1.15)">
      <Baignoire />
    </g>
  </Cadre>
)

export const Cuisine = () => (
  <Cadre mur="#fff0cf" sol="#d8a56c">
    <g transform="translate(7 14)">
      <Placards n={2} />
    </g>
    <g transform="translate(76 42)">
      <FenetreJour />
    </g>
    <rect x="4" y="50" width="38" height="34" fill="#1f8a72" />
    <rect x="4" y="47" width="40" height="5" fill="#fff4e0" />
    <image href={illustration('pain')} x="6" y="32" width="18" height="18" />
    <image href={illustration('olives')} x="24" y="33" width="16" height="16" />
    <g transform="translate(66 86)">
      <Fourneau />
    </g>
  </Cadre>
)

export const Classe = () => (
  <Cadre mur="#f7e3bd" sol="#c98f5c">
    <rect x="16" y="16" width="68" height="36" rx="2" fill="#b8652d" />
    <rect x="19" y="19" width="62" height="30" fill="#1f6f5c" />
    <text x="66" y="40" textAnchor="middle" fontSize="17" fontFamily="Amiri" fill="#fff">ا</text>
    <text x="50" y="38" textAnchor="middle" fontSize="17" fontFamily="Amiri" fill="#fff">ب</text>
    <text x="32" y="38" textAnchor="middle" fontSize="17" fontFamily="Amiri" fill="#fff">ت</text>
    {[24, 50, 76].map((x) => (
      <g key={x} transform={`translate(${x} 88)`}>
        <path d="M-9 -16 V0 M9 -16 V0" stroke="#6d3a1c" strokeWidth="2.4" />
        <rect x="-11.5" y="-20" width="23" height="5" rx="1" fill="#e2a35e" />
        <rect x="-6" y="-22.5" width="9" height="2.5" rx="0.8" fill="#3c86c8" />
      </g>
    ))}
  </Cadre>
)

export const Ciel = () => (
  <Cadre mur="#7cc6ef" sol="#a9dcf5">
    <rect x="4" y="66" width="92" height="8" fill="#93d1f2" />
    <image href={illustration('soleil')} x="8" y="12" width="44" height="44" />
    <image href={illustration('lune')} x="62" y="18" width="24" height="24" opacity="0.75" />
    <image href={illustration('nuage')} x="40" y="46" width="46" height="40" />
  </Cadre>
)

const Drapeau = ({ x, y, ton }: { x: number; y: number; ton: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0 V-15" stroke="#6d3a1c" strokeWidth="1.8" />
    <path d="M0 -15 q6 -3 13 0 v8 q-7 -3 -13 0 Z" fill={ton} />
  </g>
)

export const Ecole = () => (
  <>
    <ellipse cx="50" cy="92" rx="45" ry="4" fill="#3a2414" opacity="0.2" />
    <Drapeau x={50} y={26} ton="#1f8a72" />
    <path d="M10 48 H90 V91 H10 Z" fill="#f3c987" />
    <path d="M32 40 L50 24 L68 40 V91 H32 Z" fill="#ffdfa8" />
    <path d="M28 42 L50 21 L72 42 L69 45 L50 28 L31 45 Z M7 45 H32 V51 H7 Z M68 45 H93 V51 H68 Z" fill="#c8274f" />
    <circle cx="50" cy="42" r="6" fill="#fff" stroke="#b8652d" strokeWidth="1.5" />
    <path d="M50 38.5 V42 H53" stroke="#26346f" strokeWidth="1.4" fill="none" />
    <path d="M42 91 V68 a8 8 0 0 1 16 0 V91 Z" fill="#8b4a22" />
    {[15, 24, 71, 80].map((x) => (
      <rect key={x} x={x} y="59" width="6" height="14" rx="3" fill="#7cc6ef" stroke="#fff" strokeWidth="1" />
    ))}
  </>
)

export const Universite = () => (
  <>
    <ellipse cx="50" cy="92" rx="46" ry="4" fill="#3a2414" opacity="0.2" />
    <path d="M32 34 Q32 14 50 12 Q68 14 68 34 Z" fill="#1f8a8c" />
    <path d="M37 32 Q38 19 48 16" stroke="#fff" strokeWidth="2.6" opacity="0.5" fill="none" strokeLinecap="round" />
    <path d="M50 12 V5" stroke="#e0aa32" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M6 54 H94 V88 H6 Z" fill="#ead2a4" />
    <path d="M26 34 H74 V88 H26 Z" fill="#fbe9c8" />
    <path d="M22 44 L50 33 L78 44 Z" fill="#d8ae66" />
    <path d="M3 51 H26 V56 H3 Z M74 51 H97 V56 H74 Z M24 44 H76 V48 H24 Z" fill="#c08a4a" />
    {[30, 39, 57, 66].map((x) => (
      <rect key={x} x={x} y="48" width="4.5" height="38" rx="1" fill="#fff" stroke="#d8c6a6" strokeWidth="0.7" />
    ))}
    <path d="M45.5 86 V64 a5 5 0 0 1 10 0 V86 Z" fill="#8b4a22" />
    {[11, 18, 78, 85].map((x) => (
      <path key={x} d={`M${x} 78 V68 a2.3 2.3 0 0 1 4.6 0 V78 Z`} fill="#5a9cc4" />
    ))}
    <path d="M18 86 H82 V89 H18 Z M12 89 H88 V92 H12 Z" fill="#fff4e0" stroke="#d8c6a6" strokeWidth="0.6" />
  </>
)
