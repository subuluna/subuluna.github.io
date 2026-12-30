/** Les images des mots de la porte 9. Même format que les autres : 100 × 100, posé sur y = 96. */
import type { ReactNode } from 'react'
import { FIGURES, Personnage, type Look } from '../livre/personnages'
import { Eclat, Ombre } from './pieces'

const ENCRE = '#2b2118'
const PEAU = '#f2c29b'
const PLI = '#cf9068'

/** Il part du bas, tourne deux fois et passe derrière la colline. */
const Chemin = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#cbecfa" />
    <circle cx="80" cy="19" r="10" fill="#ffd166" />
    <path d="M0 50 Q24 32 52 44 Q78 54 100 38 V100 H0 Z" fill="#a5dba0" />
    <path d="M0 64 Q34 46 66 56 Q84 60 100 54 V100 H0 Z" fill="#7cc46a" />
    <path d="M18 101 Q22 86 46 80 Q66 75 56 67 Q42 61 46 48 Q48 42 53 43 Q51 53 64 59 Q92 70 74 82 Q58 90 62 101 Z" fill="#f6e2b4" stroke="#dcc08a" strokeWidth="2" strokeLinejoin="round" />
    <path d="M40 95 q3 -7 13 -10 M66 74 q4 -4 1 -8" stroke="#dcc08a" strokeWidth="2.6" strokeDasharray="4 5" fill="none" strokeLinecap="round" />
    <path d="M23 88 V52" stroke="#8a5a33" strokeWidth="5" strokeLinecap="round" />
    <path d="M9 48 H30 L38 56 L30 64 H9 Z" fill="#d98a52" stroke="#a8622f" strokeWidth="2" strokeLinejoin="round" />
    <path d="M14 56 h14" stroke="#fff0d2" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M84 92 q3 -10 6 0 M8 96 q3 -9 6 0" stroke="#4fa85c" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

/** Plié en trois, avec sa croix. */
const Plan = () => (
  <>
    <Ombre rx={42} />
    <path d="M7 24 L35 14 L65 24 L93 14 V82 L65 92 L35 82 L7 92 Z" fill="#fffaf0" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M35 14 L65 24 V92 L35 82 Z" fill="#f4e6c8" />
    <path d="M8 40 Q24 34 36 44 T64 50 T92 38" stroke="#7cc7e8" strokeWidth="7" fill="none" />
    <path d="M35 14 V82 M65 24 V92" stroke="#d8c49c" strokeWidth="2" />
    <path d="M18 80 Q24 60 42 66 Q60 72 56 40 Q55 30 72 30" stroke="#f97316" strokeWidth="4" strokeDasharray="5 6" fill="none" strokeLinecap="round" />
    <path d="M74 22 l12 12 M86 22 l-12 12" stroke="#d63f33" strokeWidth="5" strokeLinecap="round" />
    <path d="M18 34 V24 M80 76 V66" stroke="#8a5a33" strokeWidth="3.4" strokeLinecap="round" />
    <circle cx="18" cy="22" r="6.4" fill="#4fb36a" />
    <circle cx="80" cy="62" r="7.4" fill="#4fb36a" />
    <circle cx="18" cy="82" r="3.6" fill="#f97316" />
  </>
)

/** Une caisse en bois, pleine de livres jusqu'au bord. */
const CaisseDeLivres = () => (
  <>
    <Ombre rx={45} />
    <path d="M17 24 H29 V60 H17 Z" fill="#d63f33" />
    <path d="M30 13 H42 V60 H30 Z" fill="#2f86c4" />
    <path d="M43 27 H52 V60 H43 Z" fill="#f2b233" />
    <path d="M53 18 H65 V60 H53 Z" fill="#3f9d5a" />
    <path d="M68 25 L79 21 L91 58 L80 62 Z" fill="#8a5aa8" />
    <path d="M17 32 H29 M17 36 H29 M30 21 H42 M43 34 H52 M53 26 H65 M53 30 H65 M70.6 33 L81.6 29" stroke="#fff4d8" strokeWidth="2.2" />
    <path d="M8 47 H92 V94 H8 Z" fill="#c99257" stroke="#8a5a2e" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M9 63 H91 M9 79 H91" stroke="#8a5a2e" strokeWidth="2.6" />
    <path d="M8 47 H20 V94 H8 Z M80 47 H92 V94 H80 Z" fill="#dda96c" stroke="#8a5a2e" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M42 55 H58" stroke="#5f3b1c" strokeWidth="6.4" strokeLinecap="round" />
    <path d="M14 55 v0.1 M14 71 v0.1 M14 87 v0.1 M86 55 v0.1 M86 71 v0.1 M86 87 v0.1" stroke="#8a5a2e" strokeWidth="3.6" strokeLinecap="round" />
  </>
)

/** Un pied nu, de côté. */
const Pied = () => (
  <>
    <Ombre rx={42} />
    <path d="M53 24 H81 Q80 48 86 64 Q93 84 84 91 Q78 95 66 94 H20 Q6 94 6 84 Q7 75 22 72 Q44 66 50 50 Q54 40 53 24 Z" fill={PEAU} stroke={PLI} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M47 0 H86 V26 Q66 32 47 26 Z" fill="#3a4a66" />
    <path d="M47 20 Q66 26 86 20 V26 Q66 32 47 26 Z" fill="#55688c" />
    <path d="M66 66 q7 -5 10 2" stroke={PLI} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M20 77 q6 3 5 9 M29 75 q6 3 5 8 M37 72 q6 2 5 7 M44 68 q5 1 5 6" stroke={PLI} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <ellipse cx="11" cy="82" rx="4" ry="3" fill="#fde3cd" stroke={PLI} strokeWidth="1.2" transform="rotate(-24 11 82)" />
    <path d="M30 90 H70" stroke="#e5ab82" strokeWidth="3" strokeLinecap="round" />
  </>
)

/** Plié, le poing en l'air. */
const Bras = () => (
  <>
    <path d="M30 80 Q54 84 74 80 L66 38" stroke={PLI} strokeWidth="24" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30 68 Q46 46 62 66 Z" fill={PEAU} stroke={PLI} strokeWidth="2.4" />
    <path d="M30 80 Q54 84 74 80 L66 38" stroke={PEAU} strokeWidth="20.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M42 66 q8 -8 16 2" stroke="#fde3cd" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M74 64 q-9 -2 -13 6" stroke={PLI} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M50 14 Q54 4 66 5 Q80 5 82 18 Q83 32 72 36 Q56 39 50 30 Q46 22 50 14 Z" fill={PEAU} stroke={PLI} strokeWidth="2.2" />
    <path d="M52 15 q9 3 17 -1 M50 23 q9 3 18 0 M53 30 q8 3 15 0" stroke={PLI} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M70 12 q9 6 3 16" stroke={PLI} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M-4 54 Q16 46 36 60 Q44 78 36 98 H-4 Z" fill="#e0895a" />
    <path d="M30 56 Q42 76 32 98" stroke="#c9743f" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M90 14 l6 -5 M92 26 l7 1 M40 12 l-6 -5" stroke="#f97316" strokeWidth="3.6" strokeLinecap="round" />
  </>
)

/** Elle s'est posée deux secondes. */
const Mouche = () => (
  <>
    <path d="M4 90 q14 -2 10 -14 q-6 -14 8 -16 q8 0 8 8" stroke="#b79f78" strokeWidth="3" strokeDasharray="0.5 7" fill="none" strokeLinecap="round" />
    <path d="M40 58 L24 54 L18 64 M40 68 L25 72 L22 84 M46 78 L38 90 M72 58 L88 54 L94 64 M72 68 L87 72 L90 84 M66 78 L74 90" stroke={ENCRE} strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="56" cy="64" rx="19" ry="24" fill="#4c5466" />
    <path d="M39 58 Q56 66 73 58 M38 68 Q56 76 74 68 M42 78 Q56 84 70 78" stroke="#7b859b" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M50 46 Q22 40 14 14 Q24 2 36 12 Q50 26 54 44 Z M62 46 Q90 40 98 14 Q88 2 76 12 Q62 26 58 44 Z" fill="#e3f3fb" stroke="#8fc0da" strokeWidth="2.2" strokeLinejoin="round" opacity="0.94" />
    <path d="M48 40 Q32 28 24 14 M64 40 Q80 28 88 14" stroke="#8fc0da" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <circle cx="56" cy="37" r="14" fill="#363c4b" />
    <circle cx="46" cy="34" r="9" fill="#d9483b" />
    <circle cx="66" cy="34" r="9" fill="#d9483b" />
    <circle cx="43.6" cy="31" r="3" fill="#ffd9d2" />
    <circle cx="63.6" cy="31" r="3" fill="#ffd9d2" />
    <path d="M51 46 q5 4 10 0" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <path d="M52 24 L48 15 M60 24 L64 15" stroke={ENCRE} strokeWidth="2.6" strokeLinecap="round" />
  </>
)

/** De tout près, comme l'œil et le nez. */
const Oreille = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#efbd94" />
    <path d="M0 0 H100 V34 Q92 14 70 9 Q38 4 27 30 Q22 44 24 62 Q14 60 10 46 Q4 52 0 50 Z" fill="#4a2f1c" />
    <path d="M8 40 Q14 22 28 12 M18 50 Q20 28 36 14" stroke="#6b4429" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M30 40 Q30 12 58 12 Q88 13 87 44 Q86 60 74 68 Q68 73 67 82 Q63 96 48 92 Q36 87 40 72 Q40 64 34 58 Q30 50 30 40 Z" fill="#f7cba6" stroke="#c98a62" strokeWidth="3.4" />
    <path d="M42 44 Q41 24 59 24 Q77 25 75 44 Q73 54 64 60 Q57 65 58 76" stroke="#c98a62" strokeWidth="4.4" fill="none" strokeLinecap="round" />
    <path d="M46 52 Q48 36 58 37 Q67 39 62 48 Q54 52 50 60 Q54 70 47 74" stroke="#c98a62" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M52 84 q5 2 8 -3" stroke="#fde3cd" strokeWidth="4" fill="none" strokeLinecap="round" />
    <circle cx="8" cy="82" r="13" fill="#f2777a" opacity="0.4" />
  </>
)

/** Celle de l'âne, et son plumeau. */
const Queue = () => (
  <>
    <Ombre rx={34} cx={34} />
    <path d="M10 66 L8 92 H20 L26 68 Z" fill="#7d7a87" />
    <path d="M-4 26 H38 Q64 28 64 54 Q64 66 58 74 L58 92 H45 L42 74 Q20 80 -4 74 Z" fill="#9a97a3" />
    <path d="M-4 62 Q20 70 40 66 Q50 64 57 74 L42 74 Q20 80 -4 74 Z" fill="#c3c0ca" />
    <path d="M8 90 H20 V95 H7 Z M45 90 H58 V95 H45 Z" fill="#46434f" />
    <path d="M60 38 Q86 32 84 62" stroke="#76737f" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M60 37 Q84 32 82 60" stroke="#9a97a3" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M84 56 Q72 74 78 92 Q82 96 86 92 Q90 97 93 90 Q99 74 90 58 Z" fill="#46434f" />
    <path d="M84 66 Q80 78 82 88 M89 68 Q91 78 88 86" stroke="#6c6877" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M70 84 q-4 -8 0 -16 M66 18 q12 -6 22 2" stroke="#f97316" strokeWidth="3.8" fill="none" strokeLinecap="round" />
  </>
)

const Fenetre = () => (
  <>
    <path d="M12 6 H88 V84 H12 Z" fill="#fffaf0" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M20 14 H80 V78 H20 Z" fill="#bfe6f8" />
    <circle cx="66" cy="28" r="7.4" fill="#ffd166" />
    <path d="M28 44 q-5 0 -4 -6 q2 -5 8 -4 q3 -7 11 -4 q7 -2 8 5 q6 0 5 5 q-1 4 -6 4 Z" fill="#fff" />
    <path d="M20 66 Q36 54 52 64 T80 60 V78 H20 Z" fill="#8fd07a" />
    <path d="M50 12 V80 M18 50 H82" stroke="#fffaf0" strokeWidth="6" />
    <path d="M14 8 H46 Q44 40 18 58 L14 58 Z M86 8 H54 Q56 40 82 58 L86 58 Z" fill="#e2674a" />
    <path d="M36 10 Q34 32 18 46 M26 10 Q26 22 18 32 M64 10 Q66 32 82 46 M74 10 Q74 22 82 32" stroke="#c44d33" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M8 2 H92 V10 H8 Z" fill="#a8622f" />
    <path d="M14 48 q8 4 12 2 l-8 14 h-4 Z M86 48 q-8 4 -12 2 l8 14 h4 Z" fill="#ffd166" />
    <path d="M6 82 H94 V92 H6 Z" fill="#d98a52" />
    <path d="M6 82 H94 V86 H6 Z" fill="#eeb07c" />
  </>
)

/** De dos, le sac sur les épaules ; ses pas sont déjà derrière lui. */
const Partir = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#fde6c3" />
    <circle cx="50" cy="42" r="21" fill="#ffd166" />
    <path d="M0 56 Q30 44 54 52 T100 48 V100 H0 Z" fill="#a5cf8a" />
    <path d="M20 101 Q34 74 47 54 H54 Q68 76 86 101 Z" fill="#f3dba6" />
    <g transform="translate(50 82)">
      <ellipse cy="1" rx="15" ry="3" fill="#000" opacity="0.14" />
      <path d="M-5 -18 L-7 -2 M5 -18 L4 -4" stroke="#3a4a66" strokeWidth="6.4" strokeLinecap="round" />
      <path d="M-9 0 h5 M2 -2 h5" stroke="#5b3a1e" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M-13 -38 Q-20 -30 -18 -22 M13 -38 Q24 -42 26 -52" stroke="#4caf72" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="-18" cy="-20" r="3.4" fill={PEAU} />
      <circle cx="26.4" cy="-55" r="3.6" fill={PEAU} />
      <path d="M-13 -40 H13 V-17 H-13 Z" fill="#4caf72" />
      <rect x="-11.6" y="-42" width="23.2" height="25" rx="7" fill="#e2674a" />
      <path d="M-7 -30 H7 V-21 H-7 Z" fill="#c44d33" />
      <path d="M-7 -30 H7" stroke="#ffd166" strokeWidth="2.4" />
      <circle cx="-11" cy="-52" r="2.6" fill={PEAU} />
      <circle cx="11" cy="-52" r="2.6" fill={PEAU} />
      <circle cy="-53" r="11" fill="#4a2f1c" />
      <path d="M-6 -63 l3 -5 l3 4 l4 -5 l2 6" fill="#4a2f1c" />
    </g>
    <path d="M36 95 l1.6 -4 M46 98 l1 -4 M30 101 l2 -4" stroke="#b98d52" strokeWidth="4" strokeLinecap="round" />
    <path d="M84 24 q7 4 6 12 M90 17 q10 6 8 18" stroke="#f97316" strokeWidth="3.4" fill="none" strokeLinecap="round" />
  </>
)

/** Tope là. */
const Ami = () => (
  <>
    <Personnage look={FIGURES.yusuf} x={27} y={95} s={0.53} right="leve" face="rire" still />
    <Personnage look={FIGURES.karim} x={73} y={95} s={0.53} left="leve" face="rire" still />
    <path d="M50 9 V2 M43 11 L39 5 M57 11 L61 5" stroke="#f97316" strokeWidth="3.4" strokeLinecap="round" />
  </>
)

/** Une savonnette, sa mousse et deux bulles. */
const Bulle = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#dff3fb" stroke="#7fbfdc" strokeWidth="2" />
    <path d={`M${x - r * 0.55} ${y - r * 0.1} a${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.5} ${-r * 0.5}`} stroke="#fff" strokeWidth={r * 0.26} fill="none" strokeLinecap="round" />
  </>
)
const Savon = () => (
  <>
    <Ombre rx={42} />
    <path d="M10 60 Q10 42 28 40 H72 Q90 42 90 60 V74 Q90 90 72 90 H28 Q10 90 10 74 Z" fill="#e57f9f" />
    <path d="M10 58 Q10 40 28 40 H72 Q90 40 90 58 Q90 76 72 76 H28 Q10 76 10 58 Z" fill="#f7a8c0" />
    <path d="M20 58 Q20 48 32 48 H68 Q80 48 80 58 Q80 68 68 68 H32 Q20 68 20 58 Z" fill="none" stroke="#e57f9f" strokeWidth="2.6" />
    <path d="M22 50 Q26 44 36 44" stroke="#ffe3ec" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M4 92 a8 8 0 0 1 10 -11 a9 9 0 0 1 16 -2 a9 9 0 0 1 14 5 a7 7 0 0 1 4 12 H8 Z M74 96 a7 7 0 0 1 3 -12 a8 8 0 0 1 14 0 a6.6 6.6 0 0 1 5 12 Z" fill="#fff" stroke="#cfe6f1" strokeWidth="2" />
    <Bulle x={30} y={24} r={11} />
    <Bulle x={54} y={14} r={7} />
    <Bulle x={74} y={28} r={8.4} />
    <Bulle x={46} y={33} r={4} />
  </>
)

const GRIMPEUR: Look = { robe: '#4caf72', pants: '#3a4a66', hair: '#7a4a24', skin: PEAU }
/** De dos sur son échelle, à mi-hauteur. */
const Grimper = () => (
  <>
    <Ombre rx={32} />
    <path d="M10 26 Q4 8 24 6 Q34 -8 52 0 Q72 -8 80 8 Q98 10 90 28 Q70 38 50 32 Q28 38 10 26 Z" fill="#4fb36a" />
    <path d="M22 16 q5 -8 13 -6 M58 10 q9 -4 14 4" stroke="#a5dca0" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M33 96 V20 M67 96 V20" stroke="#b9803e" strokeWidth="6.4" strokeLinecap="round" />
    <path d="M33 34 H67 M33 47 H67 M33 60 H67 M33 73 H67 M33 86 H67" stroke="#d9a35c" strokeWidth="5" strokeLinecap="round" />
    <path d="M45 58 L43 71 M56 58 L58 84" stroke={GRIMPEUR.pants} strokeWidth="8" strokeLinecap="round" />
    <path d="M38 73 h9 M54 86 h9" stroke="#5b3a1e" strokeWidth="5" strokeLinecap="round" />
    <path d="M42 44 Q32 40 34 32 M59 44 Q70 34 66 20" stroke="#3a8f5a" strokeWidth="7.4" fill="none" strokeLinecap="round" />
    <circle cx="34" cy="31" r="4.6" fill={PEAU} />
    <circle cx="66" cy="19" r="4.6" fill={PEAU} />
    <path d="M39 40 Q50 35 62 40 L61 63 H41 Z" fill={GRIMPEUR.robe} />
    <circle cx="38" cy="29" r="3" fill={PEAU} />
    <circle cx="63" cy="29" r="3" fill={PEAU} />
    <circle cx="50.5" cy="27" r="12.6" fill={GRIMPEUR.hair} />
    <path d="M44 37 Q50 41 57 37 L56 42 H45 Z" fill={PEAU} />
    <path d="M86 62 V44 M80 50 l6 -8 l6 8" stroke="#f97316" strokeWidth="4.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

/** Un moineau tout rond, qui chante. */
const Moineau = () => (
  <>
    <path d="M0 88 Q46 80 100 90" stroke="#8a5a33" strokeWidth="8" fill="none" strokeLinecap="round" />
    <path d="M10 86 Q10 72 24 70 Q26 84 10 86 Z M84 86 Q88 74 98 76 Q98 86 84 86 Z" fill="#5cab4f" />
    <path d="M44 76 V87 M56 76 V87 M39 88 h9 M52 88 h9" stroke="#8a4b22" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M70 56 L97 44 L93 54 L99 60 L74 70 Z" fill="#7a4a24" />
    <path d="M22 44 Q22 20 46 20 Q66 21 72 42 Q80 62 66 74 Q48 84 32 72 Q22 62 22 44 Z" fill="#c98f5c" />
    <path d="M26 50 Q42 58 52 78 Q38 80 30 70 Q23 62 26 50 Z" fill="#fbeed6" />
    <path d="M24 38 Q24 20 46 20 Q62 21 68 36 Q46 30 24 38 Z" fill="#8a5630" />
    <path d="M50 48 Q72 46 80 64 Q62 72 52 64 Q46 56 50 48 Z" fill="#8a5630" />
    <path d="M56 55 q10 -1 16 6 M56 62 q8 0 12 3" stroke="#e0b184" strokeWidth="2.8" fill="none" strokeLinecap="round" />
    <path d="M26 38 L8 32 L23 44 Z M24 45 L10 50 L27 50 Z" fill="#f2a63c" />
    <circle cx="38" cy="38" r="4.6" fill={ENCRE} />
    <circle cx="36.6" cy="36.4" r="1.6" fill="#fff" />
    <path d="M10 20 V8 l8 -2 V17 M4 14 a0 0 0 0 1 0 0" stroke="#f97316" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="7.4" cy="20.4" rx="3.6" ry="2.8" fill="#f97316" />
    <ellipse cx="15.4" cy="17.4" rx="3.6" ry="2.8" fill="#f97316" />
  </>
)

/** Une souris au pied d'un éléphant, dont on ne voit que la patte. */
const Minuscule = () => (
  <>
    <path d="M0 90 Q50 84 100 90 V100 H0 Z" fill="#e8cb94" />
    <path d="M-4 -4 H54 Q50 34 56 62 L58 88 Q58 96 48 96 H2 Q-4 96 -4 90 Z" fill="#93a0ae" />
    <path d="M-4 -4 H12 Q8 40 14 96 H2 Q-4 96 -4 90 Z" fill="#7f8c9b" />
    <path d="M14 22 q18 6 36 0 M16 42 q18 6 34 0 M16 62 q20 6 38 0" stroke="#7f8c9b" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M18 96 a7 8 0 0 1 14 0 Z M33 96 a7 8 0 0 1 14 0 Z M47 96 a5.6 7 0 0 1 11 0 Z" fill="#eef1f4" />
    <g transform="translate(94 95) scale(1.22) translate(-97 -95)">
      <path d="M84 88 Q95 88 93 78" stroke="#d99aa6" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M66 94 Q64 84 74 82 Q86 82 86 94 Z" fill="#b08a68" />
      <circle cx="68" cy="80" r="3.6" fill="#b08a68" />
      <circle cx="68" cy="80" r="2" fill="#f2b8c0" />
      <circle cx="75" cy="78.6" r="3.6" fill="#b08a68" />
      <circle cx="75" cy="78.6" r="2" fill="#f2b8c0" />
      <circle cx="70" cy="86" r="5.6" fill="#b08a68" />
      <circle cx="68" cy="85" r="1.2" fill={ENCRE} />
      <circle cx="64.4" cy="87" r="1.2" fill={ENCRE} />
      <path d="M94 94 V76 M91.4 79 L94 75.6 L96.6 79 M91.4 91.4 L94 94.8 L96.6 91.4" stroke="#f97316" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>
)

/** Dans le noir, une ampoule, et tout s'éclaire. */
const Lumiere = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#26375f" />
    <circle cx="50" cy="44" r="44" fill="#ffe08a" opacity="0.18" />
    <circle cx="50" cy="44" r="33" fill="#ffe08a" opacity="0.3" />
    <path d="M50 14 Q74 15 75 39 Q74 52 64 60 Q60 64 60 72 H40 Q40 64 36 60 Q26 52 25 39 Q26 15 50 14 Z" fill="#ffd94f" />
    <path d="M34 36 Q35 24 47 22" stroke="#fff6cf" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M44 70 L42 46 L47 51 L50 45 L53 51 L58 46 L56 70" stroke="#e08a1c" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M39 72 H61 V77 H39 Z M40 79 H60 V84 H40 Z M43 86 H57 Q55 92 50 92 Q45 92 43 86 Z" fill="#c3ccd6" />
    <path d="M50 3 V-2 M18 14 L12 8 M82 14 L88 8 M10 44 H2 M90 44 H98 M20 70 L13 76 M80 70 L87 76" stroke="#ffd94f" strokeWidth="4.4" strokeLinecap="round" />
  </>
)

const VISITEUR: Look = { robe: '#7c5aa6', pants: '#46556e', hair: '#2b2118', beard: '#2b2118', skin: '#d79c72' }
/** Il vient de sonner, et il n'est pas venu les mains vides. */
const Invite = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#f7dfb6" />
    <path d="M22 100 V34 a28 28 0 0 1 56 0 V100 Z" fill="#fff6da" stroke="#0b7a79" strokeWidth="5" />
    <path d="M78 34 V100 L98 104 V30 Z" fill="#17a3a0" stroke="#0b7a79" strokeWidth="2.4" strokeLinejoin="round" />
    <circle cx="82.6" cy="68" r="2.4" fill="#ffd166" />
    <path d="M14 92 H86 V100 H14 Z" fill="#c9573f" />
    <path d="M18 96 H82" stroke="#ffd98a" strokeWidth="2" strokeDasharray="4 4" />
    <Personnage look={VISITEUR} x={48} y={94} s={0.52} right="tendu" face="rire" still />
    <path d="M69 26 q-6 0 -6 -5 q4 -4 9 1 q5 -5 9 -1 q0 5 -6 5 Z" fill="#e11d74" />
    <path d="M60 26 H84 V44 H60 Z" fill="#ffd166" />
    <path d="M70 26 H74.6 V44 H70 Z M60 32.6 H84 V37 H60 Z" fill="#e11d74" />
    <path d="M8 40 h5 v8 h-5 Z" fill="#a85a26" />
    <circle cx="10.5" cy="44" r="1.8" fill="#ffd166" />
    <path d="M4 32 q-3 -5 0 -9 M12 30 q0 -5 5 -7" stroke="#f97316" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

/** Il se tient le ventre. */
const Rire = () => (
  <>
    <path d="M4 100 Q6 80 40 78 Q76 80 80 100 Z" fill="#4f9fd0" />
    <g transform="translate(-9 5) rotate(-12 50 60)">
      <path d="M41 70 H59 V82 H41 Z" fill="#e0a77c" />
      <circle cx="19.6" cy="50" r="6" fill={PEAU} />
      <circle cx="80.4" cy="50" r="6" fill={PEAU} />
      <circle cx="50" cy="48" r="30" fill={PEAU} />
      <path d="M18 48 Q12 18 34 14 L31 4 L46 10 L54 0 L62 10 L77 5 L74 15 Q90 24 82 49 Q76 31 63 30 L56 38 L47 29 L39 37 L31 31 Q21 36 18 48 Z" fill="#4a2f1c" />
      <path d="M27 48 l11 -5 l-10 -4 M73 48 l-11 -5 l10 -4" stroke={ENCRE} strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 54 H70 Q70 77 50 78 Q30 77 30 54 Z" fill="#8e2b34" />
      <path d="M33 54 H67 V59.6 H33 Z" fill="#fff" />
      <path d="M38 72 Q50 61 62 72 Q57 78 50 78 Q43 78 38 72 Z" fill="#f2777a" />
      <path d="M22 52 q-6 6 -3 10 q5 1 5 -10 Z M78 52 q6 6 3 10 q-5 1 -5 -10 Z" fill="#7cc7e8" />
    </g>
    {(
      [
        [87, 50, 17],
        [92, 32, 13],
        [94, 17, 10],
      ] as const
    ).map(([x, y, size]) => (
      <text key={x} x={x} y={y} textAnchor="middle" fontSize={size} fontFamily="var(--font-display)" fontWeight="600" fill="#f97316">
        ha
      </text>
    ))}
  </>
)

const Oeuf = () => (
  <>
    <Ombre rx={28} />
    <path d="M50 8 Q74 14 77 48 Q77 68 50 70 Q23 68 23 48 Q26 14 50 8 Z" fill="#fff3df" stroke="#e0c79b" strokeWidth="2.4" />
    <path d="M32 44 Q34 24 47 17" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M58 28 h0.1 M66 42 h0.1 M56 44 h0.1" stroke="#e0b98a" strokeWidth="4" strokeLinecap="round" />
    <path d="M20 54 Q50 66 80 54 Q80 78 56 80 V88 Q66 89 68 95 H32 Q34 89 44 88 V80 Q20 78 20 54 Z" fill="#17a3a0" />
    <path d="M20 54 Q50 66 80 54 Q80 59 79 62 Q50 74 21 62 Q20 59 20 54 Z" fill="#7fd6d2" />
    <path d="M32 74 q3 3 7 4" stroke="#7fd6d2" strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
)

/** Les yeux de la lettre ق, cette fois au soleil. */
const Grenouille = () => (
  <>
    <path d="M0 78 Q50 70 100 78 V100 H0 Z" fill="#7cc7e8" />
    <ellipse cx="50" cy="88" rx="42" ry="8" fill="#3f9d5a" />
    <path d="M50 88 L88 78 L92 88 Z" fill="#7cc7e8" />
    <path d="M22 66 Q6 74 10 86 H34 Q36 74 22 66 Z M78 66 Q94 74 90 86 H66 Q64 74 78 66 Z" fill="#4f9f3a" />
    <path d="M18 64 Q18 34 50 34 Q82 34 82 64 Q82 86 50 86 Q18 86 18 64 Z" fill="#6cbf4f" />
    <path d="M30 70 Q32 58 50 58 Q68 58 70 70 Q68 85 50 85 Q32 85 30 70 Z" fill="#b5e397" />
    <circle cx="31" cy="30" r="15" fill="#6cbf4f" />
    <circle cx="69" cy="30" r="15" fill="#6cbf4f" />
    <circle cx="31" cy="29" r="10.4" fill="#fffef2" />
    <circle cx="69" cy="29" r="10.4" fill="#fffef2" />
    <circle cx="33" cy="30" r="5.4" fill={ENCRE} />
    <circle cx="67" cy="30" r="5.4" fill={ENCRE} />
    <circle cx="31.4" cy="28" r="1.8" fill="#fff" />
    <circle cx="65.4" cy="28" r="1.8" fill="#fff" />
    <path d="M28 50 Q50 66 72 50" stroke="#2f6d24" strokeWidth="4" fill="none" strokeLinecap="round" />
    <circle cx="26" cy="54" r="4.4" fill="#f2777a" opacity="0.55" />
    <circle cx="74" cy="54" r="4.4" fill="#f2777a" opacity="0.55" />
    <path d="M34 80 q-5 6 -12 6 M34 80 q0 6 -4 9 M66 80 q5 6 12 6 M66 80 q0 6 4 9" stroke="#4f9f3a" strokeWidth="4" fill="none" strokeLinecap="round" />
  </>
)

/** Le globe, sur son pied. */
const Terre = () => (
  <>
    <Ombre rx={26} />
    <path d="M74 8 Q98 38 74 70 Q62 82 48 80" stroke="#c97a3d" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M48 78 V90 M34 94 Q34 88 48 88 Q62 88 62 94 Z" stroke="#a8622f" strokeWidth="4" fill="#c97a3d" strokeLinejoin="round" />
    <circle cx="46" cy="42" r="34" fill="#4fa9d8" />
    <path d="M46 8 a34 34 0 0 0 -34 34 Q12 58 24 68 Q16 40 46 8 Z" fill="#7cc7e8" />
    <path d="M30 14 Q44 10 50 18 Q54 26 44 30 Q46 38 36 38 Q28 44 20 36 Q16 28 22 20 Z M56 34 Q68 28 77 34 Q82 46 74 58 Q66 64 62 54 Q52 48 56 34 Z M30 50 Q42 46 46 56 Q46 66 40 74 Q30 72 28 62 Z M58 14 Q66 16 70 22 Q64 24 58 20 Z" fill="#5cab4f" />
    <path d="M28 20 q8 -4 14 -2 M60 38 q8 -4 12 0" stroke="#a5dca0" strokeWidth="3" fill="none" strokeLinecap="round" />
    <circle cx="74" cy="9" r="4" fill="#ffd166" />
    <circle cx="48" cy="79" r="4" fill="#ffd166" />
  </>
)

/** L'enfant est petit, son ombre ne l'est pas. */
const Ombre9 = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#ffe9bd" />
    <circle cx="30" cy="60" r="62" fill="#fff6dc" />
    <path d="M0 82 H100 V100 H0 Z" fill="#c98d52" />
    <path d="M0 82 H100 V86 H0 Z" fill="#dda66c" />
    <g transform="translate(68 84) scale(0.48)" fill="#54496a">
      <path d="M-14 2 V-50 H-2 V2 Z M2 2 V-50 H14 V2 Z" />
      <path d="M-26 -46 Q-28 -110 0 -118 Q28 -110 26 -46 Z" />
      <path d="M-20 -98 Q-44 -112 -42 -140 M20 -98 Q44 -112 42 -140" stroke="#54496a" strokeWidth="14" fill="none" strokeLinecap="round" />
      <circle cy="-136" r="21" />
      <path d="M-22 -136 Q-27 -158 -12 -159 L-14 -168 L-3 -162 L2 -170 L7 -162 L17 -165 L14 -157 Q25 -152 22 -135 Z" />
    </g>
    <Personnage look={FIGURES.yusuf} x={31} y={93} s={0.33} left="leve" right="leve" face="rire" still />
    <path d="M-2 90 L8 86 L10 94 L0 98 Z" fill="#46556e" />
    <path d="M7 84.6 L13 82 L16.4 93 L10 95.4 Z" fill="#ffd166" />
    <path d="M18 80 l5 -4 M20 87 h6" stroke="#f9a23b" strokeWidth="2.8" strokeLinecap="round" />
  </>
)

/** Hop : du chapeau, un lapin. */
const Apparaitre = () => (
  <>
    <Ombre rx={34} />
    <path d="M36 44 Q26 4 38 2 Q48 6 47 40 Z M53 40 Q52 6 62 2 Q74 4 64 44 Z" fill="#fff" stroke="#d9cdbb" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M39 38 Q32 12 39 9 Q44 14 44 37 Z M56 37 Q56 14 61 9 Q68 12 61 38 Z" fill="#f7b9c4" />
    <path d="M27 62 Q25 34 50 34 Q75 34 73 62 Z" fill="#fff" stroke="#d9cdbb" strokeWidth="2.2" />
    <circle cx="41" cy="48" r="3.8" fill={ENCRE} />
    <circle cx="59" cy="48" r="3.8" fill={ENCRE} />
    <path d="M47 54 H53 L50 57.6 Z" fill="#f2777a" />
    <path d="M36 56 H26 M37 59 L28 62 M64 56 H74 M63 59 L72 62" stroke="#c9b9a2" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M27 62 L32 92 Q50 98 68 92 L73 62 Z" fill="#2f333e" />
    <path d="M28.4 70 L30 80 Q50 86 70 80 L71.6 70 Q50 76 28.4 70 Z" fill="#d63f33" />
    <ellipse cx="50" cy="63" rx="36" ry="6.6" fill="#434957" />
    <path d="M27 62 Q50 55 73 62 Q50 67 27 62 Z" fill="#1d2028" />
    <path d="M34 60 a5 5 0 0 1 9 0 v4 h-9 Z M57 60 a5 5 0 0 1 9 0 v4 h-9 Z" fill="#fff" stroke="#d9cdbb" strokeWidth="1.8" />
    <Eclat x={16} y={36} r={9} />
    <Eclat x={86} y={32} r={8} />
    <Eclat x={84} y={82} r={6} />
    <Eclat x={14} y={80} r={6} />
    <Eclat x={76} y={10} r={5} />
  </>
)

const Lunettes = () => (
  <>
    <Ombre rx={40} />
    <path d="M10 50 Q4 30 22 22 M90 50 Q96 30 78 22" stroke="#7c4a24" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M46 56 Q50 48 54 56" stroke="#8a5630" strokeWidth="6.4" fill="none" strokeLinecap="round" />
    <circle cx="27" cy="62" r="19" fill="#d5f0fa" stroke="#a86a34" strokeWidth="7" />
    <circle cx="73" cy="62" r="19" fill="#d5f0fa" stroke="#a86a34" strokeWidth="7" />
    <path d="M17 62 Q18 52 27 50 M63 62 Q64 52 73 50" stroke="#fff" strokeWidth="4.6" fill="none" strokeLinecap="round" />
    <path d="M12.6 50 A19 19 0 0 1 27 43 M58.6 50 A19 19 0 0 1 73 43" stroke="#d99a5e" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </>
)

const Parapluie = () => (
  <>
    <Ombre rx={26} cx={56} />
    <path d="M50 8 V80 Q50 93 61 93 Q72 93 71 82" stroke="#8a4b22" strokeWidth="5.4" fill="none" strokeLinecap="round" />
    <path d="M50 10 Q90 12 95 52 Q88 45 80 52 Q72 45 65 52 Q57 45 50 52 Q43 45 35 52 Q28 45 20 52 Q12 45 5 52 Q10 12 50 10 Z" fill="#e2453a" />
    <path d="M50 10 Q38 24 35 52 Q28 45 20 52 Q22 22 50 10 Z M50 10 Q62 24 65 52 Q72 45 80 52 Q78 22 50 10 Z" fill="#fff3dc" />
    <path d="M13 40 Q18 24 32 17" stroke="#ff9d92" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M50 10 V3" stroke="#8a4b22" strokeWidth="4.6" strokeLinecap="round" />
  </>
)

/** Ouverte, et vide : elle attend sa lettre. */
const Enveloppe = () => (
  <>
    <Ombre rx={42} />
    <path d="M8 46 L50 10 L92 46 Z" fill="#efdcb4" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M17 46 L50 18 L83 46 Z" fill="#17a3a0" />
    <path d="M34 40 h0.1 M44 32 h0.1 M56 32 h0.1 M66 40 h0.1 M50 41 h0.1" stroke="#ffd98a" strokeWidth="4" strokeLinecap="round" />
    <path d="M8 45 H92 V92 H8 Z" fill="#fff8e6" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M8 45 L50 74 L92 45 V92 H8 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M9 91 L40 67 M91 91 L60 67" stroke="#d8c49c" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M8 45 L50 74 L92 45" fill="none" stroke="#c9b184" strokeWidth="2.6" strokeLinejoin="round" />
  </>
)

const RECITANT: Look = { robe: '#7c5aa6', hair: '#2b2118', skin: '#d99b6c' }
/** Le livre est fermé sous son bras, et pourtant il est tout entier dans sa tête. */
const ParCoeur = () => (
  <>
    <Personnage look={RECITANT} x={38} y={148} s={0.76} face="rire" still />
    <circle cx="62" cy="36" r="3.4" fill="#fff" stroke="#d8c49c" strokeWidth="1.6" />
    <circle cx="58" cy="43" r="2.2" fill="#fff" stroke="#d8c49c" strokeWidth="1.4" />
    <path d="M56 26 q-10 -12 3 -19 q7 -10 18 -4 q14 -4 17 9 q8 12 -7 17 q-7 7 -15 3 q-10 3 -16 -6 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2" strokeLinejoin="round" />
    <path d="M76 29 Q58 18 62 10 Q68 3 76 11 Q84 3 90 10 Q94 18 76 29 Z" fill="#e2453a" />
    <path d="M67 11 q2 -2.4 5 0" stroke="#ff9d92" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M57 74 Q66 82 66 98 H78 Q78 76 62 66 Z" fill={RECITANT.robe} />
    <g transform="rotate(-9 44 84)">
      <path d="M26 70 H62 Q66 70 66 74 V100 H26 Z" fill="#0b7a79" />
      <path d="M24 68 H60 Q64 68 64 72 V97 H24 Z" fill="#17a3a0" />
      <path d="M30 74 H57 V90 H30 Z" fill="none" stroke="#ffd98a" strokeWidth="2.2" />
      <path d="M43.6 77 l1.6 3.4 l3.6 .4 l-2.6 2.6 l.6 3.6 l-3.2 -1.8 l-3.2 1.8 l.6 -3.6 l-2.6 -2.6 l3.6 -.4 Z" fill="#ffd98a" />
    </g>
    <path d="M17 74 Q10 92 32 90" stroke="#64478a" strokeWidth="13" fill="none" strokeLinecap="round" />
    <path d="M17 74 Q10 92 32 90" stroke={RECITANT.robe} strokeWidth="10" fill="none" strokeLinecap="round" />
    <circle cx="36" cy="89" r="5.6" fill={RECITANT.skin} />
    <path d="M64 92 q-7 -1 -10 -6" stroke={RECITANT.skin} strokeWidth="8" fill="none" strokeLinecap="round" />
  </>
)

/** De lui, on ne connaît encore que ça. */
const Ghalib = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#a5dba0" />
    <path d="M0 62 Q50 54 100 62 V100 H0 Z" fill="#7cc46a" />
    <path d="M12 74 q3 -12 7 0 M80 90 q3 -11 7 0 M22 92 q3 -10 6 0" stroke="#4fa85c" strokeWidth="3" fill="none" strokeLinecap="round" />
    <ellipse cx="54" cy="76" rx="40" ry="6.4" fill="#000" opacity="0.15" />
    <path d="M17 72 Q13 30 46 28 Q79 30 76 72 Q46 82 17 72 Z" fill="#e2453a" />
    <path d="M17 72 Q13 30 46 28 Q27 44 29 75.6 Q22 74.6 17 72 Z" fill="#ee6a5a" />
    <path d="M46 28 Q62 46 61 76" stroke="#b9322a" strokeWidth="2.8" fill="none" />
    <path d="M52 78 Q70 77 76 63 Q97 62 97 73 Q95 83 76 83 Q62 83 52 78 Z" fill="#b9322a" />
    <path d="M78 68 Q90 67 92 72" stroke="#d9564b" strokeWidth="3" fill="none" strokeLinecap="round" />
    <circle cx="46" cy="28" r="4.6" fill="#b9322a" />
  </>
)

export const IMAGES_09 = {
  chemin: Chemin,
  plan: Plan,
  pied: Pied,
  bras: Bras,
  mouche: Mouche,
  oreille: Oreille,
  queue: Queue,
  fenetre: Fenetre,
  partir: Partir,
  ami: Ami,
  savon: Savon,
  grimper: Grimper,
  moineau: Moineau,
  minuscule: Minuscule,
  caisse: CaisseDeLivres,
  lumiere: Lumiere,
  invite: Invite,
  rire: Rire,
  oeuf: Oeuf,
  grenouille: Grenouille,
  terre: Terre,
  ombre: Ombre9,
  apparaitre: Apparaitre,
  lunettes: Lunettes,
  parapluie: Parapluie,
  enveloppe: Enveloppe,
  parcoeur: ParCoeur,
  ghalib: Ghalib,
} satisfies Record<string, () => ReactNode>
