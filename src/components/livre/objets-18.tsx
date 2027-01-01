/** Les mots nouveaux des chapitres 18 à 56 : la maison et ses meubles, la ville, la table, l'école. Chaque dessin tient dans 100 × 100. */
import type { ReactNode } from 'react'
import { illustration } from '../Illustration'
import { FenetreJour } from './objets-06'
import { Bebe } from './objets-14'
import { Horloge } from './objets-16'

const Sol = ({ r = 36 }: { r?: number }) => <ellipse cx="50" cy="93" rx={r} ry="4" fill="#3a2414" opacity="0.2" />
const Fond = ({ ton, children }: { ton: string; children: ReactNode }) => (
  <>
    <rect x="4" y="4" width="92" height="92" rx="9" fill={ton} />
    {children}
  </>
)
const Img = ({ n, x, y, l }: { n: string; x: number; y: number; l: number }) => <image href={illustration(n)} x={x} y={y} width={l} height={l} />

/** Un carnet de notes, ses étoiles et sa coche. */
export const Bulletin = () => (
  <>
    <Sol />
    <rect x="18" y="8" width="64" height="84" rx="5" fill="#c8274f" />
    <rect x="23" y="13" width="54" height="74" rx="2" fill="#fffaf0" />
    <path d="M30 24 H62" stroke="#26346f" strokeWidth="4" strokeLinecap="round" />
    {[40, 54, 68].map((y, i) => (
      <g key={y}>
        <path d={`M30 ${y} H52`} stroke="#b9c7d1" strokeWidth="3" strokeLinecap="round" />
        <path d={`M62 ${y - 6} l2 4 4 .6 -3 3 .8 4 -3.8 -2 -3.8 2 .8 -4 -3 -3 4 -.6 Z`} fill={i === 2 ? '#d5dbe2' : '#ffc24a'} />
      </g>
    ))}
    <path d="M32 78 l5 5 l10 -10" stroke="#1f8a72" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

export const Ville = () => (
  <Fond ton="#bfe3f3">
    <circle cx="78" cy="22" r="9" fill="#ffc24a" />
    <path d="M4 60 h12 v-14 h16 v10 h12 v-22 h14 v20 h12 v-12 h14 v16 h12 V87 Q96 96 87 96 H13 Q4 96 4 87 Z" fill="#e9b98a" />
    <path d="M4 74 h20 v-10 h18 v8 h16 v-16 h18 v14 h20 V87 Q96 96 87 96 H13 Q4 96 4 87 Z" fill="#c9803f" />
    {[[22, 52], [50, 42], [84, 56], [30, 72], [66, 64], [12, 82], [48, 82], [84, 80]].map(([x, y]) => (
      <rect key={`${x}${y}`} x={x} y={y} width="5" height="7" rx="1" fill="#fff4e0" />
    ))}
    <path d="M40 34 a6 6 0 0 1 12 0 Z M45 26 h2 v4 h-2 Z" fill="#1f8a80" />
  </Fond>
)

export const VerrePlein = () => (
  <>
    <Sol r={24} />
    <path d="M26 14 H74 L68 92 H32 Z" fill="#dff1f8" opacity="0.8" />
    <path d="M27.5 24 Q50 19 72.5 24 L67.5 90 H32.5 Z" fill="#6cc0e8" />
    <ellipse cx="50" cy="23" rx="22.6" ry="3.6" fill="#a9def5" />
    <path d="M34 32 L38 82" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
    <path d="M26 14 H74 L68 92 H32 Z" fill="none" stroke="#8fb9cc" strokeWidth="2.4" />
    <path d="M74 20 q8 6 4 12" stroke="#6cc0e8" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

export const Colere = () => (
  <>
    <circle cx="50" cy="54" r="38" fill="#ef6a4a" />
    <path d="M28 40 L44 48 M72 40 L56 48" stroke="#5b1a12" strokeWidth="6" strokeLinecap="round" />
    <circle cx="38" cy="54" r="4.5" fill="#26140f" />
    <circle cx="62" cy="54" r="4.5" fill="#26140f" />
    <path d="M34 76 Q50 62 66 76" stroke="#5b1a12" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M20 16 q-6 -6 0 -11 M32 10 q-6 -5 0 -9 M80 16 q6 -6 0 -11 M68 10 q6 -5 0 -9" stroke="#b9c7d1" strokeWidth="3.4" fill="none" strokeLinecap="round" />
  </>
)

export const Ventilateur = () => (
  <>
    <Sol r={26} />
    <path d="M46 58 h8 v30 h-8 Z" fill="#5b6676" />
    <path d="M28 88 h44 q4 0 4 5 H24 q0 -5 4 -5 Z" fill="#39424f" />
    <circle cx="50" cy="38" r="32" fill="#eaf4f8" stroke="#5b6676" strokeWidth="4" />
    {[0, 120, 240].map((a) => (
      <path key={a} transform={`rotate(${a} 50 38)`} d="M50 38 Q34 22 46 11 Q62 12 50 38 Z" fill="#3fa7c4" />
    ))}
    <circle cx="50" cy="38" r="6" fill="#26314a" />
    <path d="M50 6 V70 M18 38 H82" stroke="#5b6676" strokeWidth="1.6" opacity="0.5" />
  </>
)

export const Bibliotheque = () => (
  <>
    <Sol />
    <rect x="12" y="6" width="76" height="86" rx="4" fill="#7a4320" />
    {[10, 37, 64].map((y, i) => (
      <g key={y}>
        <rect x="17" y={y} width="66" height="23" fill="#4a2814" />
        {Array.from({ length: 8 }, (_, k) => {
          const h = 15 + ((k * 3 + i) % 4) * 2
          return <rect key={k} x={19 + k * 7.9} y={y + 23 - h} width="6.4" height={h} rx="1" fill={['#c8274f', '#1f8a72', '#ffc24a', '#3c62a8', '#f3e2c0', '#8d6bb8'][(k + i) % 6]} />
        })}
      </g>
    ))}
  </>
)

export const Immeuble = () => (
  <>
    <Sol />
    <path d="M22 10 H78 V92 H22 Z" fill="#f2c9a0" />
    <path d="M62 10 H78 V92 H62 Z" fill="#d9a878" />
    <path d="M18 6 H82 V13 H18 Z" fill="#c0693a" />
    {[20, 38, 56].map((y) => [28, 46, 64].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="9" height="11" rx="1.5" fill={x === 46 && y === 38 ? '#ffd45c' : '#7fc3e2'} stroke="#fff4e0" strokeWidth="1.6" />))}
    <path d="M40 92 V78 a10 10 0 0 1 20 0 V92 Z" fill="#1f8a72" />
  </>
)

export const Aeroport = () => (
  <Fond ton="#c4e5f5">
    <path d="M4 70 H96 V87 Q96 96 87 96 H13 Q4 96 4 87 Z" fill="#8fa0ad" />
    <path d="M12 84 h14 M36 84 h14 M60 84 h14 M82 84 h8" stroke="#fff" strokeWidth="3" />
    <path d="M10 70 V54 Q32 44 60 54 V70 Z" fill="#fff" />
    <path d="M14 68 V58 Q34 50 56 58 V68 Z" fill="#6fb0cf" />
    <path d="M70 70 V34 h10 V70 Z" fill="#e6edf2" />
    <path d="M64 34 L68 22 H82 L86 34 Z" fill="#26314a" />
    <Img n="avion" x={14} y={6} l={44} />
  </Fond>
)

export const Rideau = () => (
  <>
    <rect x="8" y="10" width="84" height="6" rx="3" fill="#8b4a22" />
    <rect x="26" y="20" width="48" height="58" rx="3" fill="#bfe3f3" stroke="#fff4e0" strokeWidth="4" />
    <path d="M14 15 H48 Q46 50 24 62 Q30 78 28 92 H12 Q16 50 14 15 Z" fill="#c8274f" />
    <path d="M86 15 H52 Q54 50 76 62 Q70 78 72 92 H88 Q84 50 86 15 Z" fill="#c8274f" />
    <path d="M22 16 Q24 44 18 88 M34 16 Q34 40 22 60 M78 16 Q76 44 82 88 M66 16 Q66 40 78 60" stroke="#8a1735" strokeWidth="2.4" fill="none" />
    <path d="M16 60 h12 M72 60 h12" stroke="#ffcf70" strokeWidth="5" strokeLinecap="round" />
  </>
)

export const Canape = ({ ton = '#2f8f8c', ombre = '#1b5f5d' }: { ton?: string; ombre?: string }) => (
  <>
    <Sol r={44} />
    <path d="M18 84 v8 M82 84 v8" stroke="#5b3320" strokeWidth="6" strokeLinecap="round" />
    <rect x="14" y="32" width="72" height="44" rx="12" fill={ton} />
    <path d="M50 34 V62" stroke={ombre} strokeWidth="2.4" />
    <rect x="16" y="58" width="68" height="18" rx="7" fill="#fff4e0" opacity="0.25" />
    <path d="M50 60 V76" stroke={ombre} strokeWidth="2" />
    <rect x="4" y="50" width="16" height="37" rx="8" fill={ombre} />
    <rect x="80" y="50" width="16" height="37" rx="8" fill={ombre} />
    <rect x="16" y="74" width="68" height="13" rx="4" fill={ombre} />
    <rect x="24" y="44" width="20" height="18" rx="5" fill="#ffc24a" transform="rotate(-10 34 53)" />
  </>
)

export const TapisSol = () => (
  <>
    <path d="M22 26 H78 L96 82 H4 Z" fill="#a81f3d" />
    <path d="M27 32 H73 L87 76 H13 Z" fill="none" stroke="#ffcf70" strokeWidth="3" />
    <path d="M50 36 L68 54 L50 72 L32 54 Z" fill="#1f8a80" stroke="#ffcf70" strokeWidth="2.4" />
    <path d="M50 46 L58 54 L50 62 L42 54 Z" fill="#fff4e0" />
    <path d="M22 26 l-2 -6 M34 26 v-6 M46 26 v-6 M58 26 v-6 M70 26 v-6 M78 26 l2 -6 M6 82 l-2 7 M24 82 l-1 7 M42 82 v7 M60 82 v7 M78 82 l1 7 M94 82 l2 7" stroke="#fff4e0" strokeWidth="2.6" />
  </>
)

export const Four = () => (
  <>
    <Sol />
    <rect x="16" y="12" width="68" height="80" rx="5" fill="#eef2f5" />
    <rect x="16" y="8" width="68" height="9" rx="3" fill="#5b6676" />
    {[28, 42, 58, 72].map((x) => (
      <circle key={x} cx={x} cy="26" r="4" fill="#39424f" />
    ))}
    <rect x="24" y="38" width="52" height="42" rx="5" fill="#39424f" />
    <rect x="30" y="46" width="40" height="26" rx="3" fill="#ffb14a" />
    <path d="M36 64 h28 q0 -12 -14 -12 q-14 0 -14 12 Z" fill="#c9803f" />
    <path d="M28 42 H72" stroke="#c9d2da" strokeWidth="3.4" strokeLinecap="round" />
  </>
)

export const Frigo = () => (
  <>
    <Sol r={30} />
    <rect x="24" y="6" width="52" height="86" rx="7" fill="#dfeaf0" />
    <path d="M66 6 H69 Q76 6 76 13 V85 Q76 92 69 92 H66 Z" fill="#b5c6d1" />
    <path d="M24 38 H76" stroke="#8fa0ad" strokeWidth="3" />
    <path d="M32 18 V30 M32 46 V66" stroke="#5b6676" strokeWidth="4.6" strokeLinecap="round" />
    <path d="M52 22 l1.6 -7 1.6 7 7 1.6 -7 1.6 -1.6 7 -1.6 -7 -7 -1.6 Z" fill="#6cc0e8" />
  </>
)

export const Miroir = () => (
  <>
    <ellipse cx="50" cy="48" rx="34" ry="42" fill="#d99a24" />
    <ellipse cx="50" cy="48" rx="28" ry="36" fill="#d9f0f8" />
    <path d="M34 58 L58 26 M44 66 L68 36" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    <circle cx="50" cy="8" r="5" fill="#ffd98f" />
    <circle cx="50" cy="90" r="5" fill="#ffd98f" />
  </>
)

export const Fenetre = () => (
  <g transform="translate(50 92) scale(3.1)">
    <FenetreJour />
  </g>
)

export const Jardin = () => (
  <Fond ton="#c6e9f2">
    <path d="M4 58 Q30 46 60 56 T96 54 V87 Q96 96 87 96 H13 Q4 96 4 87 Z" fill="#8cc46a" />
    <path d="M44 96 Q48 74 58 58 h8 Q66 78 72 96 Z" fill="#f1d6a2" />
    <Img n="arbre" x={4} y={12} l={52} />
    <Img n="fleur" x={66} y={56} l={26} />
    <Img n="rose" x={18} y={66} l={24} />
  </Fond>
)

export const Bus = () => (
  <>
    <Sol r={44} />
    <rect x="4" y="22" width="92" height="58" rx="9" fill="#ffb52e" />
    <path d="M4 60 H96 V71 Q96 80 87 80 H13 Q4 80 4 71 Z" fill="#d98a12" />
    {[10, 29, 48].map((x) => (
      <rect key={x} x={x} y="30" width="16" height="20" rx="3" fill="#bfe3f3" />
    ))}
    <rect x="68" y="30" width="22" height="24" rx="4" fill="#dff1f8" />
    <path d="M4 56 H64" stroke="#26314a" strokeWidth="3" />
    {[24, 74].map((x) => (
      <g key={x}>
        <circle cx={x} cy="81" r="10.5" fill="#26314a" />
        <circle cx={x} cy="81" r="4.5" fill="#dfe6ea" />
      </g>
    ))}
    <circle cx="92" cy="66" r="3" fill="#fff4b8" />
  </>
)

/** Une horloge, sept heures. */
export const SeptHeures = () => (
  <g transform="translate(50 50)">
    <circle r="43" fill="#1f8a72" />
    <circle r="36" fill="#fffdf6" />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d="M0 -32 V-26" transform={`rotate(${i * 30})`} stroke="#26314a" strokeWidth="3" />
    ))}
    <path d="M0 0 V-27" stroke="#26314a" strokeWidth="4" strokeLinecap="round" />
    <path d="M0 0 L-9 16" stroke="#c8274f" strokeWidth="5.4" strokeLinecap="round" />
    <circle r="4" fill="#26314a" />
  </g>
)

export const Vetements = () => (
  <>
    <path d="M4 14 Q50 26 96 14" stroke="#8b5a34" strokeWidth="3" fill="none" />
    <path d="M14 20 l12 3 l12 1 l8 14 l-8 5 l-2 -5 V72 H16 V38 l-3 4 l-8 -6 Z" fill="#3fa7c4" />
    <path d="M56 23 h32 l3 58 h-12 l-6 -38 l-6 38 h-12 Z" fill="#d9643b" />
    <path d="M20 17 v9 M34 20 v9 M60 19 v9 M84 16 v9" stroke="#fff4e0" strokeWidth="4" strokeLinecap="round" />
  </>
)

export const Assiettes = () => (
  <>
    <Sol />
    {[82, 74, 66].map((y) => (
      <g key={y}>
        <ellipse cx="50" cy={y + 3} rx="40" ry="9" fill="#9fb8c8" />
        <ellipse cx="50" cy={y} rx="40" ry="9" fill="#f4f8fb" />
      </g>
    ))}
    <ellipse cx="50" cy="65" rx="27" ry="5" fill="#dfeaf0" />
    <path d="M14 64 l6 2 M80 66 l6 -2 M50 57 v3" stroke="#3c62a8" strokeWidth="3" strokeLinecap="round" />
    <path d="M30 40 q-6 -8 0 -16 M50 42 q-6 -10 0 -18 M70 40 q-6 -8 0 -16" stroke="#cfe3ec" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

export const Champ = () => (
  <Fond ton="#bfe3f3">
    <circle cx="78" cy="22" r="10" fill="#ffc24a" />
    <path d="M4 46 Q50 36 96 46 V87 Q96 96 87 96 H13 Q4 96 4 87 Z" fill="#e6c14e" />
    {[56, 68, 82].map((y, i) => (
      <path key={y} d={`M4 ${y} Q50 ${y - 9} 96 ${y}`} stroke="#b98d22" strokeWidth={2 + i} fill="none" strokeDasharray="3 5" />
    ))}
    <path d="M22 80 V54 M34 86 V60 M66 84 V58 M80 78 V54" stroke="#a87a18" strokeWidth="2.6" />
    {[[22, 52], [34, 58], [66, 56], [80, 52]].map(([x, y]) => (
      <ellipse key={x} cx={x} cy={y} rx="4" ry="9" fill="#f5d978" />
    ))}
  </Fond>
)

export const Village = () => (
  <Fond ton="#c6e9f2">
    <path d="M4 60 Q40 40 96 58 V87 Q96 96 87 96 H13 Q4 96 4 87 Z" fill="#8cc46a" />
    <Img n="maison" x={8} y={34} l={36} />
    <Img n="maison" x={56} y={30} l={34} />
    <Img n="mosquee" x={32} y={24} l={36} />
    <Img n="palmier" x={64} y={52} l={32} />
  </Fond>
)

export const Journal = () => (
  <>
    <Sol />
    <path d="M14 18 H78 V88 H22 Q14 88 14 80 Z" fill="#fffdf6" stroke="#c9b58c" strokeWidth="2" />
    <path d="M78 30 H88 V80 Q88 88 80 88 H72 Q78 86 78 80 Z" fill="#e8dcc2" stroke="#c9b58c" strokeWidth="2" />
    <path d="M22 28 H70" stroke="#26314a" strokeWidth="7" />
    <rect x="22" y="38" width="22" height="20" fill="#7fc3e2" />
    <path d="M50 41 H70 M50 48 H70 M50 55 H70 M22 66 H70 M22 73 H70 M22 80 H56" stroke="#9aa3b2" strokeWidth="3" />
  </>
)

export const Tele = () => (
  <>
    <Sol />
    <path d="M36 14 L50 26 L66 10" stroke="#39424f" strokeWidth="3" fill="none" />
    <rect x="8" y="26" width="84" height="58" rx="8" fill="#39424f" />
    <rect x="15" y="33" width="56" height="44" rx="6" fill="#7fc3e2" />
    <path d="M15 66 Q34 52 50 62 T71 60 V71 Q71 77 65 77 H21 Q15 77 15 71 Z" fill="#7dbb6a" />
    <circle cx="58" cy="44" r="5" fill="#ffd45c" />
    <circle cx="82" cy="42" r="4.4" fill="#ffcf70" />
    <circle cx="82" cy="56" r="4.4" fill="#e5557a" />
    <path d="M24 84 l-4 8 M76 84 l4 8" stroke="#39424f" strokeWidth="5" strokeLinecap="round" />
  </>
)

export const Hotel = () => (
  <>
    <Sol />
    <path d="M14 22 H86 V92 H14 Z" fill="#8d6bb8" />
    <path d="M70 22 H86 V92 H70 Z" fill="#6b4c95" />
    <rect x="26" y="6" width="48" height="18" rx="4" fill="#ffc24a" />
    <text x="50" y="21" textAnchor="middle" fontSize="16" fontFamily="Amiri" fill="#4a2814">فُنْدُق</text>
    {[32, 48].map((y) => [22, 38, 54, 70].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="9" height="10" rx="1.4" fill="#ffe9b8" />))}
    <path d="M30 66 H70 L74 72 H26 Z" fill="#c8274f" />
    <path d="M40 92 V74 H60 V92 Z" fill="#fff4e0" />
    <path d="M50 74 V92" stroke="#c9803f" strokeWidth="2" />
  </>
)

export const Mer = () => (
  <Fond ton="#bfe6f5">
    <circle cx="74" cy="24" r="10" fill="#ffc24a" />
    <path d="M4 48 H96 V87 Q96 96 87 96 H13 Q4 96 4 87 Z" fill="#2c86b8" />
    <path d="M30 48 L34 20 L52 44 Z M24 48 H58 L52 58 H30 Z" fill="#fff4e0" />
    <path d="M8 66 q8 -7 16 0 t16 0 t16 0 t16 0 t16 0 M8 80 q8 -7 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#a9def5" strokeWidth="3" fill="none" />
  </Fond>
)

export const Fleuve = () => (
  <Fond ton="#c6e9f2">
    <path d="M4 44 Q50 34 96 44 V87 Q96 96 87 96 H13 Q4 96 4 87 Z" fill="#8cc46a" />
    <path d="M56 41 Q74 54 50 64 Q24 76 34 96 H78 Q66 82 82 68 Q96 52 66 40 Z" fill="#4aa9dc" />
    <path d="M60 52 q6 4 0 8 M50 76 q-8 6 -4 14" stroke="#c4ecfb" strokeWidth="3" fill="none" strokeLinecap="round" />
    <Img n="palmier" x={6} y={26} l={38} />
  </Fond>
)

export const Resto = () => (
  <>
    <Sol />
    <path d="M12 30 H88 V92 H12 Z" fill="#fff0d6" />
    <path d="M8 18 H92 L96 38 a8 8 0 0 1 -15.300 0 a8 8 0 0 1 -15.300 0 a8 8 0 0 1 -15.300 0 a8 8 0 0 1 -15.300 0 a8 8 0 0 1 -15.300 0 a8 8 0 0 1 -15.300 0 Z" fill="#c8274f" />
    <rect x="20" y="52" width="32" height="26" rx="3" fill="#7fc3e2" />
    <path d="M36 74 a12 9 0 0 0 -12 0 Z M36 74 h12 M42 60 v14" stroke="#8b4a22" strokeWidth="3" fill="#ffc24a" />
    <path d="M62 92 V58 a9 9 0 0 1 18 0 V92 Z" fill="#1f8a72" />
    <path d="M40 4 V14 M36 4 V9 Q36 12 40 12 Q44 12 44 9 V4 M56 14 V4 Q62 6 60 12 H56" stroke="#39424f" strokeWidth="2.6" fill="none" />
  </>
)

export const Repas = () => (
  <>
    <ellipse cx="50" cy="56" rx="44" ry="34" fill="#dfeaf0" />
    <ellipse cx="50" cy="54" rx="44" ry="34" fill="#fff" />
    <ellipse cx="50" cy="54" rx="32" ry="24" fill="#eef4f8" />
    <path d="M26 58 Q28 40 48 42 Q64 36 74 54 Q70 70 50 70 Q30 72 26 58 Z" fill="#f5d978" />
    <path d="M40 40 Q58 26 66 42 Q68 54 54 54 Q40 54 40 40 Z" fill="#b8652d" />
    <path d="M44 42 Q54 34 62 42" stroke="#e59a5a" strokeWidth="3" fill="none" strokeLinecap="round" />
    <circle cx="36" cy="60" r="3.4" fill="#3f8f5a" />
    <circle cx="60" cy="62" r="3.4" fill="#d9483b" />
    <circle cx="48" cy="63" r="3" fill="#3f8f5a" />
  </>
)

export const Viande = () => (
  <>
    <path d="M12 60 Q8 30 40 24 Q74 16 86 42 Q94 66 68 78 Q28 92 12 60 Z" fill="#c8413f" />
    <path d="M20 58 Q18 38 42 32 Q70 26 78 46 Q82 62 62 70 Q32 80 20 58 Z" fill="#e8736c" />
    <path d="M34 46 q10 8 4 20 M54 38 q10 10 2 28" stroke="#fbd9d2" strokeWidth="4" fill="none" strokeLinecap="round" />
    <circle cx="68" cy="48" r="7" fill="#fff4e0" stroke="#e9cfa0" strokeWidth="2.4" />
  </>
)

export const RoueSeule = () => (
  <>
    <circle cx="50" cy="50" r="43" fill="#26314a" />
    <circle cx="50" cy="50" r="31" fill="#dfe6ea" />
    <circle cx="50" cy="50" r="28" fill="#9fb0bd" />
    {[0, 45, 90, 135].map((a) => (
      <path key={a} d="M50 24 V76" stroke="#fff" strokeWidth="4" transform={`rotate(${a} 50 50)`} />
    ))}
    <circle cx="50" cy="50" r="8" fill="#c8274f" />
  </>
)

export const Regle = () => (
  <g transform="rotate(-38 50 50)">
    <rect x="-6" y="36" width="112" height="28" rx="3" fill="#ffc24a" stroke="#c98a12" strokeWidth="2.4" />
    {Array.from({ length: 13 }, (_, i) => (
      <path key={i} d={`M${2 + i * 8} 37 v${i % 2 ? 7 : 12}`} stroke="#5b3320" strokeWidth="2" />
    ))}
  </g>
)

export const Pieces = () => (
  <>
    <Sol />
    {[[34, 80], [34, 72], [34, 64], [34, 56], [66, 80], [66, 72]].map(([x, y]) => (
      <g key={`${x}${y}`}>
        <ellipse cx={x} cy={y! + 5} rx="21" ry="8" fill="#a8741a" />
        <ellipse cx={x} cy={y} rx="21" ry="8" fill="#ffc24a" />
      </g>
    ))}
    <circle cx="68" cy="40" r="19" fill="#d99a24" />
    <circle cx="68" cy="40" r="14" fill="#ffd45c" />
    <path d="M72 32 a9 9 0 1 0 0 16 a7 7 0 1 1 0 -16 Z" fill="#a8741a" />
  </>
)

export const Revues = () => (
  <>
    <Sol />
    <g transform="rotate(-10 50 56)">
      <rect x="16" y="20" width="50" height="66" rx="3" fill="#3c62a8" />
    </g>
    <g transform="rotate(7 50 56)">
      <rect x="32" y="16" width="52" height="68" rx="3" fill="#ffc24a" />
      <rect x="37" y="34" width="42" height="34" fill="#fff4e0" />
      <Img n="chameau" x={41} y={33} l={35} />
      <path d="M38 25 H76" stroke="#a81f3d" strokeWidth="6" />
      <path d="M38 76 H66" stroke="#7a4320" strokeWidth="3" />
    </g>
  </>
)

export const LeTableau = () => (
  <>
    <path d="M22 70 L14 95 M78 70 L86 95" stroke="#8b4a22" strokeWidth="5" strokeLinecap="round" />
    <rect x="6" y="10" width="88" height="62" rx="4" fill="#b8652d" />
    <rect x="12" y="16" width="76" height="50" fill="#1f6f5c" />
    <text x="50" y="50" textAnchor="middle" fontSize="28" fontFamily="Amiri" fill="#fff">ا ب ت</text>
    <rect x="26" y="70" width="48" height="5" rx="2" fill="#e2a35e" />
  </>
)

export const Terre = () => (
  <>
    <circle cx="50" cy="50" r="42" fill="#3f9bd6" />
    <path d="M30 18 Q48 12 54 24 Q50 34 38 36 Q30 46 20 40 Q18 28 30 18 Z M52 42 Q70 38 78 52 Q74 70 60 80 Q50 72 54 60 Q44 52 52 42 Z M18 58 Q30 56 32 68 Q30 78 26 78 Q16 70 18 58 Z M70 22 Q82 28 86 40 Q76 38 68 30 Z" fill="#7dbb6a" />
    <path d="M22 30 Q34 14 54 12" stroke="#fff" strokeWidth="4" fill="none" opacity="0.5" strokeLinecap="round" />
  </>
)

export const Tasses = () => (
  <>
    <Sol />
    {([[8, 52, '#c8274f'], [50, 52, '#1f8a72'], [29, 18, '#3c62a8']] as const).map(([x, y, ton]) => (
      <g key={ton} transform={`translate(${x} ${y})`}>
        <path d="M32 8 q10 -1 9 8 q-1 9 -12 8" stroke={ton} strokeWidth="4" fill="none" />
        <path d="M0 4 H34 Q34 34 17 34 Q0 34 0 4 Z" fill={ton} />
        <ellipse cx="17" cy="5" rx="17" ry="4.4" fill="#4a2814" />
        <path d="M6 12 Q8 24 13 29" stroke="#fff" strokeWidth="3" fill="none" opacity="0.5" strokeLinecap="round" />
      </g>
    ))}
  </>
)

export const Reveille = () => (
  <>
    <Sol r={28} />
    <path d="M30 84 l-7 8 M70 84 l7 8" stroke="#8a1735" strokeWidth="6" strokeLinecap="round" />
    <path d="M14 30 a14 14 0 0 1 24 -14 Z M86 30 a14 14 0 0 0 -24 -14 Z" fill="#ffc24a" />
    <g transform="translate(50 54)">
      <Horloge r={36} />
    </g>
    <path d="M6 44 q-5 8 0 16 M94 44 q5 8 0 16" stroke="#c8274f" strokeWidth="3.4" fill="none" strokeLinecap="round" />
  </>
)

export const Entreprise = () => (
  <Fond ton="#d5e6f3">
    <path d="M26 14 H62 V96 H26 Z" fill="#3c62a8" />
    <path d="M62 34 H84 V96 H62 Z" fill="#26346f" />
    {[22, 36, 50, 64].map((y) => [32, 42, 52].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="6" height="8" fill="#ffe9b8" />))}
    {[42, 56, 70].map((y) => [67, 76].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="5" height="8" fill="#9bd8f5" />))}
    <path d="M38 96 V80 H50 V96 Z" fill="#fff4e0" />
  </Fond>
)

export const Telephone = () => (
  <>
    <Sol r={22} />
    <rect x="28" y="6" width="44" height="86" rx="8" fill="#26314a" />
    <rect x="32" y="14" width="36" height="66" rx="3" fill="#bfe3f3" />
    <circle cx="50" cy="86" r="3" fill="#8fa0ad" />
    <path d="M38 24 h24 v14 h-14 l-5 6 v-6 h-5 Z" fill="#1f8a72" />
    <path d="M62 50 h-24 v14 h14 l5 6 v-6 h5 Z" fill="#fff" />
  </>
)

/** Un mouchoir de la couleur qu'on veut, un stylo aussi. */
const MouchoirDe = ({ ton, ombre }: { ton: string; ombre: string }) => (
  <>
    <Sol r={30} />
    <path d="M50 14 Q72 30 90 40 Q78 62 74 86 Q50 76 26 88 Q24 62 10 42 Q32 32 50 14 Z" fill={ton} stroke={ombre} strokeWidth="2.6" />
    <path d="M50 16 Q46 44 28 84 M50 16 Q56 46 72 84 M50 16 Q40 34 14 43" stroke={ombre} strokeWidth="2" fill="none" opacity="0.6" />
  </>
)
export const Blanc = () => <MouchoirDe ton="#ffffff" ombre="#b9c7d1" />
export const Jaune = () => <MouchoirDe ton="#ffd23e" ombre="#c08d10" />
export const Rouge = () => <MouchoirDe ton="#e0393e" ombre="#8f1519" />
export const Bleu = () => <MouchoirDe ton="#3f7fd6" ombre="#1f4688" />
export const Vert = () => <MouchoirDe ton="#3fa45c" ombre="#1c6434" />

export const Noir = () => (
  <g transform="rotate(38 50 50)">
    <rect x="42" y="4" width="16" height="66" rx="4" fill="#1d1d26" />
    <rect x="45" y="6" width="4" height="60" rx="2" fill="#5b5b70" />
    <path d="M42 70 H58 L50 92 Z" fill="#e9c79a" />
    <path d="M47.300 84 L50 92 L52.700 84 Z" fill="#1d1d26" />
  </g>
)

export const Cles = () => (
  <>
    <circle cx="50" cy="22" r="15" fill="none" stroke="#8fa0ad" strokeWidth="5" />
    {([[-24, '#d99a24'], [0, '#c9d2da'], [24, '#b8652d']] as const).map(([a, ton]) => (
      <g key={a} transform={`rotate(${-a} 50 30)`}>
        <circle cx="50" cy="46" r="9" fill={ton} />
        <circle cx="50" cy="44" r="3.4" fill="#fff8ea" />
        <path d="M47 54 h6 V92 h-6 Z M53 78 h8 v5 h-8 Z M53 86 h6 v5 h-6 Z" fill={ton} />
      </g>
    ))}
  </>
)

export const Examen = () => (
  <>
    <Sol />
    <rect x="16" y="8" width="60" height="82" rx="3" fill="#fffdf6" stroke="#c9b58c" strokeWidth="2" />
    <path d="M24 20 H58" stroke="#a81f3d" strokeWidth="5" />
    {[34, 48, 62, 76].map((y, i) => (
      <g key={y}>
        <rect x="24" y={y - 4} width="8" height="8" rx="1.5" fill="none" stroke="#39424f" strokeWidth="2" />
        {i < 2 && <path d={`M25 ${y} l3 3 l6 -8`} stroke="#1f8a72" strokeWidth="3" fill="none" strokeLinecap="round" />}
        <path d={`M38 ${y} H${i % 2 ? 62 : 68}`} stroke="#b9c7d1" strokeWidth="3" />
      </g>
    ))}
    <g transform="translate(76 70) rotate(28)">
      <path d="M-5 -34 h10 V8 L0 20 L-5 8 Z" fill="#3c62a8" />
      <path d="M-5 8 L0 20 L5 8 Z" fill="#e9c79a" />
    </g>
  </>
)

export const Baignee = () => (
  <>
    <Sol />
    <path d="M10 44 H90 L82 90 H18 Z" fill="#c9883f" />
    <path d="M12 56 H88 M15 68 H85 M17 80 H83 M30 44 L34 90 M50 44 V90 M70 44 L66 90" stroke="#8b5423" strokeWidth="3" />
    <path d="M14 44 Q18 22 34 34 Q38 14 54 28 Q68 14 72 32 Q88 26 86 44 Z" fill="#7fc3e2" />
    <path d="M34 44 Q36 22 54 34 Q62 26 66 44 Z" fill="#e5557a" />
  </>
)

export const Chronique = () => (
  <>
    <Sol />
    <path d="M8 24 Q30 14 50 24 V86 Q30 76 8 86 Z" fill="#fffdf6" stroke="#26346f" strokeWidth="3" />
    <path d="M92 24 Q70 14 50 24 V86 Q70 76 92 86 Z" fill="#fff4dc" stroke="#26346f" strokeWidth="3" />
    <path d="M16 36 Q30 30 42 36 M16 48 Q30 42 42 48 M16 60 Q30 54 42 60 M58 36 Q70 30 84 36 M58 48 Q70 42 84 48" stroke="#9aa3b2" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M70 56 l3 6 6.600 .8 -5 4.600 1.300 6.600 -5.900 -3.400 -5.900 3.400 1.300 -6.600 -5 -4.600 6.600 -.8 Z" fill="#ffc24a" />
  </>
)

export const LeBebe = () => (
  <Fond ton="#ffe6b8">
    <g transform="translate(50 96) scale(0.88)">
      <Bebe />
    </g>
  </Fond>
)
