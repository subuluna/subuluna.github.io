/** Les images des mots de la porte 6. Même format que les autres : 100 × 100, posé sur y = 96. */
import type { ReactNode } from 'react'
import { Etoile, Stylo } from '../livre/objets'
import { Buste, FIGURES } from '../livre/personnages'
import { Bird, Cloud, Palm } from '../scenes/parts'
import { Eclat, Ombre } from './pieces'

const PEAU = FIGURES.yusuf.skin!
const ENCRE = '#2b2118'

const Ciel = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#a9dcf5" />
    <circle cx="77" cy="24" r="20" fill="#fff" opacity="0.35" />
    <circle cx="77" cy="24" r="13" fill="#ffd166" />
    <Cloud x={36} y={44} s={0.46} />
    <Cloud x={70} y={76} s={0.5} />
    <Bird x={24} y={78} s={0.62} />
    <Bird x={42} y={18} s={0.5} />
  </>
)

/** La chouette, de face, sur une branche. */
const Chouette = () => (
  <>
    <path d="M4 88 Q50 80 96 90" stroke="#8a5a33" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M80 86 q8 -12 17 -8 q-3 11 -17 8 Z" fill="#5cab4f" />
    <path d="M26 20 L34 34 L22 38 Z M74 20 L66 34 L78 38 Z" fill="#8a5a33" />
    <path d="M22 50 Q22 24 50 24 Q78 24 78 50 Q80 84 50 86 Q20 84 22 50 Z" fill="#a8764a" />
    <path d="M24 52 Q12 66 24 82 Q30 70 28 54 Z M76 52 Q88 66 76 82 Q70 70 72 54 Z" fill="#8a5a33" />
    <path d="M34 60 Q50 54 66 60 Q66 82 50 84 Q34 82 34 60 Z" fill="#ecd2a8" />
    <path d="M42 66 l4 4 l4 -4 l4 4 l4 -4 M40 74 l5 4 l5 -4 l5 4 l5 -4" stroke="#c49a66" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="38" cy="44" r="13" fill="#fff6dc" />
    <circle cx="62" cy="44" r="13" fill="#fff6dc" />
    <circle cx="38" cy="44" r="8.6" fill="#f5b52e" />
    <circle cx="62" cy="44" r="8.6" fill="#f5b52e" />
    <circle cx="38" cy="44" r="4.6" fill={ENCRE} />
    <circle cx="62" cy="44" r="4.6" fill={ENCRE} />
    <circle cx="36.4" cy="42.4" r="1.6" fill="#fff" />
    <circle cx="60.4" cy="42.4" r="1.6" fill="#fff" />
    <path d="M45 50 H55 L50 59 Z" fill="#e39a1c" />
    <path d="M42 86 v5 M47 86 v5 M53 86 v5 M58 86 v5" stroke="#e39a1c" strokeWidth="3" strokeLinecap="round" />
  </>
)

const Baleine = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#d5effb" />
    <path d="M50 24 Q48 10 38 9 M50 24 Q52 10 62 9 M50 24 V13" stroke="#6fb4dc" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M6 58 Q8 30 46 28 Q74 28 82 50 Q88 46 86 32 Q92 36 92 40 Q98 36 100 38 Q99 58 84 66 Q70 84 40 84 Q8 84 6 58 Z" fill="#3f86b5" />
    <path d="M7 62 Q30 74 62 72 Q74 70 82 64 Q70 84 40 84 Q10 83 7 62 Z" fill="#e6f3fa" />
    <path d="M16 68 q2 7 6 10 M26 71 q2 8 6 10 M37 73 q2 8 4 10" stroke="#a9cfe4" strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="24" cy="54" r="4" fill={ENCRE} />
    <circle cx="22.8" cy="52.8" r="1.4" fill="#fff" />
    <path d="M9 62 Q16 66 22 63" stroke={ENCRE} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <path d="M44 66 Q52 82 62 76 Q58 66 50 63 Z" fill="#2f6d96" />
    <path d="M0 80 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 V100 H0 Z" fill="#57a9d6" />
    <path d="M0 89 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 V100 H0 Z" fill="#2f86bd" />
  </>
)

/** Une tête sur l'oreiller, les deux yeux fermés. */
const Dormir = () => (
  <>
    <path d="M4 40 q0 -8 8 -8 H88 q8 0 8 8 V92 H4 Z" fill="#a85a26" />
    <path d="M12 40 Q50 30 88 40 V62 H12 Z" fill="#fff" stroke="#e2e6ea" strokeWidth="2" />
    <circle cx="50" cy="52" r="20" fill={PEAU} />
    <path d="M29 50 Q27 28 44 30 L42 24 L50 29 L56 22 L59 29 L67 27 L64 33 Q73 38 71 51 Q66 40 56 40 L52 45 L46 39 L40 44 L36 40 Q31 43 29 50 Z" fill="#4a2f1c" />
    <path d="M38 53 q5 4.5 9 0 M53 53 q5 4.5 9 0" stroke={ENCRE} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <circle cx="36" cy="60" r="3.4" fill="#f2777a" opacity="0.5" />
    <circle cx="64" cy="60" r="3.4" fill="#f2777a" opacity="0.5" />
    <ellipse cx="50" cy="63" rx="2.8" ry="2.2" fill="#7a2a2a" />
    <path d="M4 68 Q26 60 50 68 T96 68 V96 H4 Z" fill="#4f9fd0" />
    <path d="M4 68 Q26 60 50 68 T96 68 V76 Q74 84 50 76 T4 76 Z" fill="#cfe8f7" />
    <path d="M4 90 V98 M96 90 V98" stroke="#7a3f1a" strokeWidth="6" strokeLinecap="round" />
    <path d="M70 24 h9 l-9 9 h9 M84 8 h8 l-8 8 h8" stroke="#7c5aa6" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

/** Deux tresses et un ruban. */
const Fille = () => (
  <>
    <path d="M22 100 Q22 74 50 74 Q78 74 78 100 Z" fill="#e58a4b" />
    <path d="M42 74 Q50 82 58 74" stroke="#fff3cf" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M27 40 Q14 52 20 66 Q14 74 21 84 M73 40 Q86 52 80 66 Q86 74 79 84" stroke="#2b2118" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M15 76 l12 4 M85 76 l-12 4" stroke="#e11d74" strokeWidth="5" strokeLinecap="round" />
    <path d="M44 66 H56 V76 Q50 80 44 76 Z" fill="#d79c72" />
    <circle cx="50" cy="46" r="24" fill="#e8b088" />
    <path d="M25 46 Q22 18 50 18 Q78 18 75 46 Q68 30 52 28 Q50 36 40 36 Q30 38 25 46 Z" fill="#2b2118" />
    <circle cx="41" cy="48" r="3.2" fill={ENCRE} />
    <circle cx="59" cy="48" r="3.2" fill={ENCRE} />
    <circle cx="34" cy="56" r="4" fill="#f2777a" opacity="0.45" />
    <circle cx="66" cy="56" r="4" fill="#f2777a" opacity="0.45" />
    <path d="M41 56 Q50 66 59 56 Z" fill="#fff" stroke="#7a2a2a" strokeWidth="2" strokeLinejoin="round" />
  </>
)

const Palmier = () => (
  <>
    <path d="M0 90 Q50 82 100 90 V100 H0 Z" fill="#ecd09a" />
    <Ombre rx={26} cx={52} />
    <Palm x={48} y={94} s={0.31} />
    {[[44, 30], [50, 33], [56, 30], [48, 26], [54, 26]].map(([x, y]) => (
      <ellipse key={`${x}/${y}`} cx={x} cy={y} rx="2.6" ry="3.4" fill="#7a3f1a" />
    ))}
  </>
)

const Abeille = () => (
  <>
    <path d="M6 74 Q16 60 26 68 T42 72" stroke="#c49a66" strokeWidth="2.6" fill="none" strokeDasharray="1.5 6" strokeLinecap="round" />
    <ellipse cx="54" cy="28" rx="11" ry="18" fill="#d5f0fa" stroke="#8cc3e8" strokeWidth="2.4" transform="rotate(-18 54 28)" />
    <ellipse cx="72" cy="30" rx="10" ry="17" fill="#d5f0fa" stroke="#8cc3e8" strokeWidth="2.4" transform="rotate(16 72 30)" />
    <path d="M36 56 L22 54 L34 63 Z" fill={ENCRE} />
    <ellipse cx="60" cy="56" rx="27" ry="19" fill="#f5b52e" />
    <path d="M46 40 Q41 56 47 72 M57 37 Q52 56 58 75 M68 38 Q64 56 69 74" stroke={ENCRE} strokeWidth="6" fill="none" strokeLinecap="round" />
    <circle cx="82" cy="54" r="13" fill="#f5b52e" />
    <circle cx="85" cy="51" r="3" fill={ENCRE} />
    <path d="M80 59 Q85 64 90 59" stroke={ENCRE} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <path d="M78 43 Q76 32 70 32 M86 43 Q88 32 94 34" stroke={ENCRE} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <circle cx="70" cy="31" r="2.4" fill={ENCRE} />
    <circle cx="94" cy="33" r="2.4" fill={ENCRE} />
  </>
)

/** Une bouche ouverte, la langue dehors. */
const Langue = () => (
  <>
    <path d="M10 40 Q30 14 50 26 Q70 14 90 40 Q74 78 50 78 Q26 78 10 40 Z" fill="#c73f4f" />
    <path d="M17 40 Q34 28 50 34 Q66 28 83 40 Q70 66 50 66 Q30 66 17 40 Z" fill="#5a1f24" />
    <path d="M20 40 Q34 29 50 35 Q66 29 80 40 L77 46 Q64 40 50 43 Q36 40 23 46 Z" fill="#fff" />
    <path d="M32 58 Q32 48 50 48 Q68 48 68 58 L66 80 Q62 94 50 94 Q38 94 34 80 Z" fill="#f2848a" />
    <path d="M50 54 V82" stroke="#d9606b" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M40 62 Q39 74 42 82" stroke="#fbc4c6" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

/** Le chiffre, et trois étoiles en rang : rien qui ressemble à un triangle. */
const Trois = () => (
  <>
    <text x="50" y="66" textAnchor="middle" fontSize="76" fontFamily="var(--font-display)" fontWeight="600" fill="#0ea5a4">
      3
    </text>
    {[22, 50, 78].map((x) => (
      <Eclat key={x} x={x} y={84} r={11} />
    ))}
  </>
)

const Triangle = () => (
  <>
    <Ombre rx={42} />
    <path d="M50 10 L92 88 H8 Z" fill="#f59e42" stroke="#d97a1f" strokeWidth="5" strokeLinejoin="round" />
    <path d="M50 24 L78 78 H22 Z" fill="none" stroke="#ffd8a8" strokeWidth="3.4" strokeLinejoin="round" />
  </>
)

/** Un habit long et coloré, sur son cintre. */
const Tunique = () => (
  <>
    <path d="M50 12 q0 -7 6 -7 q6 0 6 5 q0 5 -12 8 L24 30 H76 L50 18" stroke="#8a5a33" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M36 26 Q50 34 64 26 L84 36 L76 56 L68 52 L74 94 H26 L32 52 L24 56 L16 36 Z" fill="#17a3a0" stroke="#0b7a79" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M42 29 Q50 36 58 29 L56 58 H44 Z" fill="#ffd98a" />
    <path d="M50 38 V56 M46 42 l4 3 l4 -3 M46 50 l4 3 l4 -3" stroke="#a85a26" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M28 84 H72 M27 89 H73" stroke="#ffd98a" strokeWidth="2.6" strokeDasharray="5 3" />
    <path d="M20 38 L27 50 M80 38 L73 50" stroke="#ffd98a" strokeWidth="2.4" strokeDasharray="3 3" />
  </>
)

/** Un bonhomme, et la neige qui tombe. */
const Neige = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#bcdcf0" />
    <path d="M0 80 Q30 70 60 80 T100 78 V100 H0 Z" fill="#fff" />
    <circle cx="52" cy="72" r="20" fill="#fff" stroke="#d5e4ee" strokeWidth="2" />
    <circle cx="52" cy="42" r="14" fill="#fff" stroke="#d5e4ee" strokeWidth="2" />
    <path d="M34 66 L18 54 M18 54 l1 7 M18 54 l-6 1 M70 66 L86 56 M86 56 l-2 7 M86 56 l6 2" stroke="#8a5a33" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M38 54 Q52 62 66 54 L65 60 Q52 67 39 60 Z M60 58 L66 72 L58 72 L55 60 Z" fill="#e2453a" />
    <circle cx="47" cy="39" r="2.2" fill={ENCRE} />
    <circle cx="57" cy="39" r="2.2" fill={ENCRE} />
    <path d="M52 43 L66 46 L52 48 Z" fill="#f58a2e" />
    <path d="M40 32 H64 M44 32 V18 H60 V32 Z" stroke="#2b4a7a" strokeWidth="3" fill="#2b4a7a" strokeLinejoin="round" />
    {[[14, 18, 3], [28, 34, 2.4], [80, 20, 3], [90, 40, 2.4], [74, 6, 2], [36, 8, 2.4], [8, 44, 2]].map(([x, y, r]) => (
      <circle key={`${x}/${y}`} cx={x} cy={y} r={r} fill="#fff" />
    ))}
  </>
)

/** Une tête de taureau, de face. */
const Taureau = () => (
  <>
    <path d="M30 38 Q8 38 8 14 Q14 26 32 28 Z M70 38 Q92 38 92 14 Q86 26 68 28 Z" fill="#fdf6e8" stroke="#d8c49c" strokeWidth="2" strokeLinejoin="round" />
    <path d="M28 42 Q14 40 8 50 Q18 56 30 50 Z M72 42 Q86 40 92 50 Q82 56 70 50 Z" fill="#5b3420" />
    <path d="M28 34 Q50 20 72 34 Q78 56 66 76 Q50 88 34 76 Q22 56 28 34 Z" fill="#7a4a2c" />
    <path d="M38 28 Q42 18 50 22 Q58 18 62 28 Q56 36 50 32 Q44 36 38 28 Z" fill="#5b3420" />
    <ellipse cx="50" cy="76" rx="22" ry="16" fill="#e2b896" />
    <ellipse cx="42" cy="74" rx="3.6" ry="4.6" fill="#5b3420" />
    <ellipse cx="58" cy="74" rx="3.6" ry="4.6" fill="#5b3420" />
    <path d="M42 84 a8 8 0 0 0 16 0" stroke="#d9a03c" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <circle cx="38" cy="50" r="5" fill="#fff" />
    <circle cx="62" cy="50" r="5" fill="#fff" />
    <circle cx="39" cy="51" r="2.6" fill={ENCRE} />
    <circle cx="61" cy="51" r="2.6" fill={ENCRE} />
    <path d="M31 43 L43 46 M69 43 L57 46" stroke="#5b3420" strokeWidth="3.4" strokeLinecap="round" />
  </>
)

const Fruits = () => (
  <>
    <Ombre rx={40} />
    <circle cx="34" cy="44" r="15" fill="#e2453a" />
    <path d="M34 31 Q35 22 42 20 M36 26 Q44 20 48 26 Q42 30 36 26 Z" stroke="#5b3a1e" strokeWidth="2" fill="#4fa85c" strokeLinejoin="round" />
    <circle cx="64" cy="46" r="15" fill="#f58a2e" />
    <path d="M56 38 l2 2 M70 40 l2 1 M60 52 l2 1" stroke="#ffc58a" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M44 30 Q64 26 82 42 Q86 46 82 48 Q64 38 46 40 Z" fill="#f7cf3d" stroke="#d9a51f" strokeWidth="1.8" strokeLinejoin="round" />
    {[[48, 54], [54, 60], [42, 60], [48, 66], [60, 62]].map(([x, y]) => (
      <circle key={`${x}/${y}`} cx={x} cy={y} r="6.4" fill="#7c5aa6" stroke="#5f4387" strokeWidth="1.4" />
    ))}
    <path d="M8 62 H92 Q88 94 66 94 H34 Q12 94 8 62 Z" fill="#c98d52" />
    <path d="M12 70 H88 M16 79 H84 M24 88 H76" stroke="#a86a34" strokeWidth="2.4" />
    <path d="M24 62 V92 M38 62 V94 M50 62 V94 M62 62 V94 M76 62 V92" stroke="#a86a34" strokeWidth="2" />
    <path d="M6 62 H94" stroke="#a86a34" strokeWidth="5" strokeLinecap="round" />
  </>
)

const NUIT = '#22335f'

const Lune = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill={NUIT} />
    <circle cx="50" cy="50" r="40" fill="#ffe7a3" opacity="0.16" />
    <circle cx="50" cy="50" r="31" fill="#ffe7a3" />
    <path d="M50 19 a31 31 0 0 1 0 62 a38 38 0 0 0 0 -62 Z" fill="#f2cf78" />
    <circle cx="40" cy="40" r="6" fill="#efc96a" />
    <circle cx="56" cy="60" r="8" fill="#efc96a" />
    <circle cx="36" cy="60" r="3.6" fill="#efc96a" />
    <circle cx="58" cy="34" r="3" fill="#efc96a" />
    <Eclat x={13} y={18} r={5} />
    <Eclat x={88} y={24} r={4} />
    <Eclat x={12} y={82} r={4} />
    <Eclat x={88} y={84} r={5} />
  </>
)

/** Une lanterne de cuivre, allumée. */
const Lanterne = () => (
  <>
    <circle cx="50" cy="58" r="40" fill="#ffe08a" opacity="0.35" />
    <path d="M50 4 V14 M44 14 a6 6 0 0 1 12 0" stroke="#a8672f" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M32 32 Q36 16 50 15 Q64 16 68 32 Z" fill="#d9a03c" />
    <path d="M26 32 H74 V38 H26 Z" fill="#a8672f" />
    <path d="M30 38 H70 L74 82 H26 Z" fill="#fff0bd" />
    <path d="M50 44 Q60 56 56 66 Q54 72 50 72 Q46 72 44 66 Q40 56 50 44 Z" fill="#f58a2e" />
    <path d="M50 54 Q55 62 53 67 Q51 70 50 70 Q49 70 47 67 Q45 62 50 54 Z" fill="#ffd166" />
    <path d="M42 38 L39 82 M58 38 L61 82" stroke="#d9a03c" strokeWidth="3" />
    <path d="M30 38 L26 82 M70 38 L74 82" stroke="#a8672f" strokeWidth="3.4" />
    <path d="M22 82 H78 L72 92 H28 Z" fill="#d9a03c" />
    <path d="M24 86 H76" stroke="#a8672f" strokeWidth="2.4" strokeDasharray="4 3" />
  </>
)

/** Il lit, le nez dans son livre. */
const Lire = () => (
  <Buste
    look={FIGURES.yusuf}
    devant={
      <>
        <path d="M50 96 Q34 82 14 86 L18 58 Q38 56 50 68 Q62 56 82 58 L86 86 Q66 82 50 96 Z" fill="#0ea5a4" stroke="#0b7a79" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M50 91 Q36 79 19 81 L22 60 Q38 58 50 70 Z M50 91 Q64 79 81 81 L78 60 Q62 58 50 70 Z" fill="#fffdf4" />
        <path d="M27 66 Q37 65 45 72 M26 72 Q36 71 45 78 M73 66 Q63 65 55 72 M74 72 Q64 71 55 78" stroke="#4a3a2a" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="23.6" cy="91" r="5.8" fill={PEAU} />
        <circle cx="76.4" cy="91" r="5.8" fill={PEAU} />
      </>
    }
  />
)

const Coeur = () => (
  <>
    <Ombre rx={26} />
    <path d="M50 90 Q8 62 10 36 Q12 14 32 14 Q45 14 50 28 Q55 14 68 14 Q88 14 90 36 Q92 62 50 90 Z" fill="#e2453a" />
    <path d="M22 36 Q22 25 32 24" stroke="#ffb3a8" strokeWidth="6" fill="none" strokeLinecap="round" />
  </>
)

/** La feuille du cahier, et celle de l'arbre. */
const Feuille = () => (
  <>
    <Ombre rx={34} />
    <path d="M20 10 H66 L80 24 V92 H20 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M66 10 V24 H80 Z" fill="#efe0c0" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M28 34 H72 M28 44 H72 M28 54 H72 M28 64 H72 M28 74 H72 M28 84 H72" stroke="#b9d6ea" strokeWidth="2.2" />
    <path d="M28 82 Q22 48 50 40 Q74 34 78 30 Q80 62 60 74 Q46 82 34 76 Z" fill="#5cab4f" stroke="#3f8a3c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M26 88 Q44 62 74 36 M42 66 L40 54 M50 58 L49 46 M46 62 L60 62 M56 52 L68 52" stroke="#3f8a3c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </>
)

/** Le vent, dessiné par ce qu'il emporte. */
const Air = () => (
  <>
    <path d="M6 34 H60 q14 0 14 -12 q0 -10 -10 -10 q-9 0 -9 8" stroke="#7fbfe0" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M14 52 H80 q13 0 13 12 q0 11 -11 11 q-9 0 -9 -8" stroke="#5aa5cf" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M4 70 H48 q11 0 11 10 q0 9 -9 9 q-7 0 -7 -6" stroke="#a5d3ea" strokeWidth="5.4" fill="none" strokeLinecap="round" />
    <path d="M28 20 q8 -9 16 -3 q-6 10 -16 3 Z" fill="#e39a1c" />
    <path d="M82 32 q3 -11 13 -10 q-1 11 -13 10 Z" fill="#5cab4f" />
    <path d="M66 88 q9 -6 15 1 q-8 8 -15 -1 Z" fill="#d9693f" />
  </>
)

/** Rien que le croissant : la lune entière a sa propre image. */
const Croissant = () => (
  <>
    <path d="M62 10 a41 41 0 1 0 28 62 a33 33 0 1 1 -28 -62 Z" fill="#fbbf24" stroke="#e39a1c" strokeWidth="3" strokeLinejoin="round" />
    <path d="M30 32 Q20 48 26 66" stroke="#fff0bd" strokeWidth="5" fill="none" strokeLinecap="round" />
  </>
)

const Riviere = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#cdeaf7" />
    <path d="M0 36 Q22 18 44 32 Q70 14 100 34 V100 H0 Z" fill="#8ccb78" />
    <path d="M52 32 Q34 40 50 50 Q78 62 40 74 Q22 82 28 100 H78 Q70 84 84 72 Q98 56 66 46 Q52 42 58 32 Z" fill="#4fa3d8" />
    <path d="M54 42 q5 4 11 5 M56 62 q-3 7 -10 9 M44 84 q-3 5 -1 10 M72 64 q0 5 -4 8" stroke="#cbe9f8" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M14 66 V56 M88 48 V40" stroke="#8a5a33" strokeWidth="4" strokeLinecap="round" />
    <circle cx="14" cy="48" r="10" fill="#4a9a55" />
    <circle cx="88" cy="34" r="8" fill="#4a9a55" />
    <path d="M8 88 q4 -8 8 0 M90 88 q4 -8 8 0" stroke="#5cab4f" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

/** La cafetière au long bec, et la petite tasse sans anse. */
const Cafe = () => (
  <>
    <Ombre rx={42} />
    <path d="M30 32 Q26 18 36 12 L34 6 H46 L44 12 Q54 18 50 32 Z" fill="#e3b04b" />
    <path d="M40 2 v5" stroke="#a8672f" strokeWidth="4" strokeLinecap="round" />
    <path d="M28 32 H52 Q50 44 60 58 Q68 78 58 92 H22 Q12 78 20 58 Q30 44 28 32 Z" fill="#d9a03c" />
    <path d="M52 44 Q70 40 76 24 Q80 22 82 26 Q78 52 57 60 Z" fill="#d9a03c" />
    <path d="M26 40 Q4 42 8 62 Q10 74 20 74" stroke="#a8672f" strokeWidth="4.6" fill="none" strokeLinecap="round" />
    <path d="M27 34 H53 M20 68 H60 M20 84 H60" stroke="#a8672f" strokeWidth="2.8" />
    <path d="M30 50 Q24 62 26 76" stroke="#ffe7a3" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M70 74 H94 Q94 92 86 92 H78 Q70 92 70 74 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2.4" />
    <ellipse cx="82" cy="75" rx="11" ry="3" fill="#5b3420" />
    <path d="M78 66 q-4 -5 0 -10 M86 66 q-4 -5 0 -10" stroke="#b9a58c" strokeWidth="2.6" fill="none" strokeLinecap="round" />
  </>
)

const Cadeau = () => (
  <>
    <Ombre rx={38} />
    <path d="M16 46 H84 V94 H16 Z" fill="#7c5aa6" />
    <path d="M16 46 H84 V54 H16 Z" fill="#5f4387" />
    <path d="M10 32 H90 V48 H10 Z" fill="#9474bd" />
    <path d="M43 32 H57 V94 H43 Z" fill="#ffd166" />
    <path d="M50 32 Q26 30 26 16 Q28 6 40 12 Q48 18 50 32 Q52 18 60 12 Q72 6 74 16 Q74 30 50 32 Z" fill="#ffd166" stroke="#e39a1c" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M36 18 Q44 20 48 29 M64 18 Q56 20 52 29" stroke="#e39a1c" strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </>
)

/** Un visage dans un miroir : lui seul, sans rien autour. */
const Visage = () => (
  <>
    <Ombre rx={24} />
    <path d="M44 82 H56 V95 H44 Z" fill="#a8672f" />
    <ellipse cx="50" cy="45" rx="38" ry="41" fill="#d9a03c" />
    <ellipse cx="50" cy="45" rx="31" ry="34" fill="#dff1fa" />
    <ellipse cx="50" cy="48" rx="23" ry="27" fill="#d79c72" />
    <path d="M36 38 Q41 34 46 38 M54 38 Q59 34 64 38" stroke="#3a2a20" strokeWidth="3" fill="none" strokeLinecap="round" />
    <ellipse cx="41" cy="45" rx="4.6" ry="3.6" fill="#fff" />
    <ellipse cx="59" cy="45" rx="4.6" ry="3.6" fill="#fff" />
    <circle cx="41" cy="45" r="2.4" fill={ENCRE} />
    <circle cx="59" cy="45" r="2.4" fill={ENCRE} />
    <path d="M50 46 Q46 56 50 57" stroke="#a86a45" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M41 62 Q50 70 59 62 Q50 65 41 62 Z" fill="#c73f4f" stroke="#a83440" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M26 30 Q30 20 38 16" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

/** Yûsuf en gros plan : les épaules, la tête, les cheveux. */
const GrosPlan = ({ children }: { children: ReactNode }) => (
  <>
    <path d="M18 100 Q20 78 50 78 Q80 78 82 100 Z" fill={FIGURES.yusuf.robe} />
    <path d="M43 70 H57 V80 Q50 85 43 80 Z" fill="#dfa983" />
    <circle cx="50" cy="46" r="29" fill={PEAU} />
    <circle cx="21" cy="50" r="5" fill={PEAU} />
    <circle cx="79" cy="50" r="5" fill={PEAU} />
    <path d="M20 46 Q14 16 36 16 L33 7 L46 13 L54 4 L59 13 L72 9 L69 17 Q86 22 80 46 Q74 28 60 28 L54 35 L47 27 L39 34 L34 28 Q24 32 20 46 Z" fill="#4a2f1c" />
    {children}
  </>
)

/** Des jumelles : il a vu, et loin. */
const Voir = () => (
  <GrosPlan>
    <path d="M42 64 Q50 74 58 64 Z" fill="#7a2a2a" stroke={ENCRE} strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M14 98 Q4 72 22 54 M86 98 Q96 72 78 54" stroke="#3f8bbd" strokeWidth="12" fill="none" strokeLinecap="round" />
    <path d="M44 38 H56 V50 H44 Z" fill="#3d4b54" />
    <path d="M26 34 H47 V54 H23 Z M53 34 H74 L77 54 H53 Z" fill="#2b3640" />
    <ellipse cx="35" cy="54" rx="13" ry="8.6" fill="#3d4b54" />
    <ellipse cx="65" cy="54" rx="13" ry="8.6" fill="#3d4b54" />
    <ellipse cx="35" cy="54" rx="9.4" ry="5.8" fill="#a9dcf5" />
    <ellipse cx="65" cy="54" rx="9.4" ry="5.8" fill="#a9dcf5" />
    <path d="M29 53 q3 -3 7 -3 M59 53 q3 -3 7 -3" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="22" cy="46" r="7" fill={PEAU} />
    <circle cx="78" cy="46" r="7" fill={PEAU} />
    <path d="M12 26 l-7 -5 M88 26 l7 -5 M9 38 h-7 M91 38 h7" stroke="#f97316" strokeWidth="3.4" strokeLinecap="round" />
  </GrosPlan>
)

/** Le mur monte, une brique après l'autre. */
const Construire = () => {
  const brique = (x: number, y: number, fill = '#d9693f') => <path key={`${x}/${y}`} d={`M${x} ${y} h19 v11 h-19 Z`} fill={fill} stroke="#f3e2cb" strokeWidth="2.4" strokeLinejoin="round" />
  return (
    <>
      <Ombre rx={44} />
      {[4, 23, 42, 61, 80].map((x) => brique(x - 2, 84))}
      {[13, 32, 51, 70].map((x) => brique(x - 2, 73, '#c95c34'))}
      {[4, 23, 42].map((x) => brique(x - 2, 62))}
      {[13, 32].map((x) => brique(x - 2, 51, '#c95c34'))}
      {brique(2, 40)}
      <g transform="translate(60 34) rotate(-10)">{brique(0, 0)}</g>
      <path d="M66 58 L86 46 L78 66 Z" fill="#c3ced8" stroke="#8b98a5" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M80 54 L88 40" stroke="#8b98a5" strokeWidth="4" strokeLinecap="round" />
      <path d="M88 40 L95 27" stroke="#a85a26" strokeWidth="7" strokeLinecap="round" />
      <path d="M62 30 l-5 -7 M72 26 V18 M82 30 l4 -5" stroke="#f97316" strokeWidth="3.4" strokeLinecap="round" />
    </>
  )
}

/** Il court, penché en avant. */
const Courir = () => (
  <g transform="translate(2 7) scale(0.93)">
    <Ombre rx={34} cx={54} />
    <path d="M4 44 H22 M2 58 H18 M8 72 H22" stroke="#b9a58c" strokeWidth="4" strokeLinecap="round" />
    <path d="M44 60 L30 74 L16 70" stroke="#3a4a66" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 71 l-3 -8" stroke="#5b3a1e" strokeWidth="7" strokeLinecap="round" />
    <path d="M58 36 L42 44 L34 34" stroke="#3f83ad" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="33" cy="32" r="4.6" fill={PEAU} />
    <path d="M50 60 L68 68 L64 88" stroke="#46597a" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M64 90 h9" stroke="#5b3a1e" strokeWidth="7" strokeLinecap="round" />
    <path d="M56 28 Q66 30 65 40 L58 64 Q46 68 40 60 L46 36 Q49 28 56 28 Z" fill={FIGURES.yusuf.robe} />
    <path d="M60 38 L72 50 L84 44" stroke="#4f9fd0" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="86" cy="43" r="4.6" fill={PEAU} />
    <circle cx="68" cy="20" r="14" fill={PEAU} />
    <path d="M55 20 Q50 6 62 5 L58 -1 L68 3 L74 -2 L75 5 Q83 8 81 16 Q74 9 66 11 L62 15 L60 11 Q55 14 55 20 Z" fill="#4a2f1c" />
    <circle cx="74" cy="20" r="2" fill={ENCRE} />
    <path d="M70 26 Q75 30 79 25 Z" fill="#7a2a2a" stroke={ENCRE} strokeWidth="1.2" strokeLinejoin="round" />
  </g>
)

/** Un gros chagrin. */
const Pleurer = () => (
  <GrosPlan>
    <path d="M32 40 L44 44 M68 40 L56 44" stroke="#4a2f1c" strokeWidth="3" strokeLinecap="round" />
    <path d="M32 49 q6 5 12 0 M56 49 q6 5 12 0" stroke={ENCRE} strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M34 54 Q28 66 32 76 Q38 78 40 72 Q40 62 41 54 Z M66 54 Q72 66 68 76 Q62 78 60 72 Q60 62 59 54 Z" fill="#7cc4ec" />
    <path d="M41 68 Q50 56 59 68 Q50 72 41 68 Z" fill="#7a2a2a" stroke={ENCRE} strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M22 84 q-4 6 0 8 q4 -2 0 -8 Z M80 82 q-4 6 0 8 q4 -2 0 -8 Z" fill="#7cc4ec" />
  </GrosPlan>
)

/** Un bonbon dans son papier, et une sucette. */
const Sucreries = () => (
  <>
    <Ombre rx={36} />
    <path d="M70 52 L78 92" stroke="#fdf6e8" strokeWidth="5" strokeLinecap="round" />
    <path d="M70 52 L78 92" stroke="#d8c49c" strokeWidth="1.4" />
    <circle cx="66" cy="32" r="23" fill="#f7cfe0" />
    <path d="M66 32 a5 5 0 0 1 9 3 a11 11 0 0 1 -20 3 a16 16 0 0 1 15 -23 a20 20 0 0 1 14 26" stroke="#e11d74" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M18 70 L4 58 L8 72 L2 84 L17 80 Z M46 78 L60 88 L55 76 L62 66 L47 70 Z" fill="#17a3a0" stroke="#0b7a79" strokeWidth="2" strokeLinejoin="round" />
    <ellipse cx="32" cy="74" rx="17" ry="14" fill="#2cc0bc" stroke="#0b7a79" strokeWidth="2" />
    <path d="M24 64 Q18 74 25 85 M34 61 Q28 74 35 87 M43 65 Q38 74 43 83" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" />
  </>
)


export const IMAGES_06 = {
  ciel: Ciel,
  chouette: Chouette,
  baleine: Baleine,
  dormir: Dormir,
  etoile: Etoile,
  fille: Fille,
  palmier: Palmier,
  abeille: Abeille,
  langue: Langue,
  trois: Trois,
  triangle: Triangle,
  tunique: Tunique,
  neige: Neige,
  taureau: Taureau,
  fruits: Fruits,
  lune: Lune,
  lanterne: Lanterne,
  lire: Lire,
  coeur: Coeur,
  stylo: Stylo,
  feuille: Feuille,
  air: Air,
  croissant: Croissant,
  riviere: Riviere,
  cafe: Cafe,
  cadeau: Cadeau,
  visage: Visage,
  voir: Voir,
  construire: Construire,
  courir: Courir,
  pleurer: Pleurer,
  sucreries: Sucreries,
} satisfies Record<string, () => ReactNode>
