/** Les images des mots de la porte 5. Même format que les autres : 100 × 100, posé sur y = 96. */
import type { ReactNode } from 'react'
import { Buste, FIGURES, Personnage, type Look } from '../livre/personnages'
import { Eclat, Ombre } from './pieces'

const PEAU = FIGURES.karim.skin!
const MERE: Look = { robe: '#7c5aa6', long: true, scarf: '#ffd9a0', skin: PEAU }
const PERE: Look = { robe: '#3f7f8c', pants: '#46597a', hair: '#2b2118', beard: '#2b2118', skin: PEAU }

const Dessiner = () => (
  <>
    <Ombre rx={42} />
    <path d="M10 16 H78 V88 H10 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <circle cx="24" cy="30" r="6.5" fill="#eeb01f" />
    <path d="M26 58 L44 40 L62 58 M30 56 V78 H58 V56" stroke="#d63f33" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M40 78 V66 H48 V78" stroke="#2f86bd" strokeWidth="3.6" fill="none" strokeLinejoin="round" />
    <path d="M14 80 q8 -5 14 0 M62 80 q6 -5 12 0" stroke="#3f9a4d" strokeWidth="3.6" fill="none" strokeLinecap="round" />
    <g transform="translate(59 76) rotate(38)">
      <path d="M-5 -12 L0 0 L5 -12 Z" fill="#f6e2c2" />
      <path d="M-1.8 -4.5 L0 0 L1.8 -4.5 Z" fill="#d63f33" />
      <path d="M-5 -12 V-54 q0 -5 5 -5 q5 0 5 5 V-12 Z" fill="#d63f33" />
      <path d="M-1.5 -48 V-17" stroke="#f3a48f" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  </>
)

const Poisson = () => (
  <>
    <path d="M70 52 L94 32 Q88 52 94 72 Z" fill="#e2674a" />
    <path d="M40 30 Q54 14 64 34 Z M44 74 Q54 86 60 71 Z" fill="#e2674a" />
    <path d="M8 52 Q22 26 48 28 Q68 32 76 52 Q68 72 48 76 Q22 78 8 52 Z" fill="#f59e42" />
    <path d="M30 32 Q40 52 30 73" stroke="#d9863c" strokeWidth="2.8" fill="none" strokeLinecap="round" />
    <path d="M42 44 q6 4 0 9 M53 42 q6 4 0 9 M42 58 q6 4 0 9 M53 56 q6 4 0 9 M63 49 q5 3 0 7" stroke="#d9863c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <circle cx="21" cy="46" r="4.6" fill="#fff" />
    <circle cx="20" cy="46" r="2.4" fill="#2b2118" />
    <path d="M9 55 q6 3 10 0" stroke="#a85a26" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <circle cx="8" cy="34" r="3.4" fill="none" stroke="#6fb4dc" strokeWidth="2.2" />
    <circle cx="14" cy="20" r="4.8" fill="none" stroke="#6fb4dc" strokeWidth="2.2" />
  </>
)

const Ballon = () => (
  <>
    <Ombre rx={30} />
    <g transform="rotate(24 50 56)">
      <circle cx="50" cy="56" r="38" fill="#e2453a" />
      <ellipse cx="50" cy="56" rx="27" ry="38" fill="#fffaf0" />
      <ellipse cx="50" cy="56" rx="13" ry="38" fill="#2f8fc4" />
      <circle cx="50" cy="20" r="6" fill="#ffd166" />
      <circle cx="50" cy="92" r="5" fill="#ffd166" />
      <circle cx="50" cy="56" r="38" fill="none" stroke="#a82c22" strokeWidth="1.6" opacity="0.5" />
    </g>
    <path d="M24 42 Q30 30 42 25" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75" />
  </>
)

/** L'assiette est vide, et il en reste sur les joues. */
const AMange = () => (
  <Buste
    look={FIGURES.karim}
    face="rire"
    devant={
      <>
        {[[42, 41], [58, 40.5], [45.5, 45], [54.5, 45.4]].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="1.3" fill="#6b3a18" />
        ))}
        <path d="M0 82 H100 V100 H0 Z" fill="#c98d52" />
        <path d="M0 82 H100 V86 H0 Z" fill="#dda66c" />
        <ellipse cx="50" cy="86" rx="32" ry="7.5" fill="#cfe0e8" />
        <ellipse cx="50" cy="84.5" rx="32" ry="7" fill="#fff" />
        <ellipse cx="50" cy="84.5" rx="21" ry="4.2" fill="#eaf2f6" />
        <path d="M42 84 h2 M52 86 h2 M58 83.4 h1.6" stroke="#a8672f" strokeWidth="2.4" strokeLinecap="round" />
      </>
    }
  />
)

const Mere = () => (
  <>
    <Ombre rx={40} />
    <Personnage look={MERE} x={38} y={95} s={0.55} face="rire" still />
    <Personnage look={FIGURES.karim} x={74} y={95} s={0.33} left="leve" face="rire" still />
  </>
)
const Pere = () => (
  <>
    <Ombre rx={40} />
    <Personnage look={PERE} x={38} y={95} s={0.55} face="rire" still />
    <Personnage look={FIGURES.karim} x={74} y={95} s={0.33} left="leve" face="rire" still />
  </>
)

/** Rien qu'une tête, et des traits qui la montrent. */
const Tete = () => (
  <>
    <Personnage look={{ ...FIGURES.ahmad, backpack: undefined, robe: '#f3e6cf' }} x={50} y={229} s={1.28} still />
    <path d="M14 26 l-7 -6 M11 48 h-8 M86 26 l7 -6 M89 48 h8 M50 13 v-8" stroke="#f97316" strokeWidth="3.4" strokeLinecap="round" />
  </>
)

const Lion = () => (
  <>
    <Ombre rx={34} />
    <path d="M26 96 Q24 66 50 62 Q76 66 74 96 Z" fill="#e8a94a" />
    <path d="M74 88 Q94 88 90 66" stroke="#e8a94a" strokeWidth="5" fill="none" strokeLinecap="round" />
    <circle cx="89.5" cy="62" r="6" fill="#a8602a" />
    <ellipse cx="38" cy="93" rx="9" ry="4.6" fill="#f4c878" />
    <ellipse cx="62" cy="93" rx="9" ry="4.6" fill="#f4c878" />
    {Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2
      return <circle key={i} cx={50 + Math.cos(a) * 26} cy={39 + Math.sin(a) * 26} r="10" fill={i % 2 ? '#a8602a' : '#bf7434'} />
    })}
    <circle cx="33" cy="21" r="6" fill="#e8a94a" />
    <circle cx="67" cy="21" r="6" fill="#e8a94a" />
    <circle cx="50" cy="39" r="23" fill="#f0b75a" />
    <ellipse cx="50" cy="48" rx="12" ry="8.6" fill="#fbe3b4" />
    <path d="M45 41 H55 L50 47 Z" fill="#5b3a1e" stroke="#5b3a1e" strokeWidth="2" strokeLinejoin="round" />
    <path d="M50 47 V50 M43 51 Q47 55 50 50.5 Q53 55 57 51" stroke="#5b3a1e" strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="41" cy="34" r="3" fill="#2b2118" />
    <circle cx="59" cy="34" r="3" fill="#2b2118" />
    <path d="M34 47 h-10 M34 51 l-9 3 M66 47 h10 M66 51 l9 3" stroke="#7a4d2a" strokeWidth="1.4" strokeLinecap="round" />
  </>
)

const Eau = () => (
  <>
    <Ombre rx={28} />
    <path d="M28 32 H72 L66 95 H34 Z" fill="#eaf5fa" stroke="#9fc3d6" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M30.4 48 Q40 43 50 48 T69.6 48 L65 92 H35 Z" fill="#5fb6e0" />
    <path d="M30.4 48 Q40 43 50 48 T69.6 48" stroke="#bfe6f7" strokeWidth="2.6" fill="none" />
    <path d="M38 58 L41 84" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
    <path d="M50 4 Q61 18 50 25 Q39 18 50 4 Z" fill="#3aa0cf" />
    <circle cx="56" cy="66" r="2.6" fill="#d5f0fa" />
    <circle cx="51" cy="78" r="2" fill="#d5f0fa" />
  </>
)

const Enfant = () => (
  <>
    <Ombre rx={26} />
    <Personnage look={{ robe: '#f2b233', pants: '#3f8f86', hair: '#4a2f1c', messy: true, skin: '#e8b088' }} x={50} y={95} s={0.54} left="leve" right="leve" face="rire" still />
  </>
)

const Rose = () => (
  <>
    <path d="M50 46 Q54 72 48 96" stroke="#3f8a3a" strokeWidth="4.6" fill="none" strokeLinecap="round" />
    <path d="M51 74 Q66 58 80 66 Q72 82 51 76 Z M50 86 Q34 72 21 80 Q30 94 50 88 Z" fill="#5cab4f" />
    <path d="M38 46 Q50 60 62 46 L58 54 Q50 60 42 54 Z" fill="#3f8a3a" />
    <path d="M24 26 Q22 50 50 53 Q78 50 76 26 Q68 18 62 22 Q50 6 38 22 Q32 18 24 26 Z" fill="#e11d5a" />
    <path d="M36 24 Q34 42 50 45 Q66 42 64 24 Q50 14 36 24 Z" fill="#f2447f" />
    <path d="M43 26 Q42 36 50 37 Q58 36 57 27 Q50 21 43 26 Z" fill="#c2185b" />
    <path d="M47 29 Q51 26 53 30 Q52 33 49 32 M25 30 Q28 44 44 50 M75 30 Q72 44 56 50" stroke="#a3124a" strokeWidth="2" fill="none" strokeLinecap="round" />
  </>
)

const Tableau = () => (
  <>
    <path d="M50 6 L30 18 M50 6 L70 18" stroke="#8a6a4a" strokeWidth="2" />
    <circle cx="50" cy="6" r="2.6" fill="#5b3a1e" />
    <path d="M8 18 H92 V88 H8 Z" fill="#d9a03c" />
    <path d="M12 22 H88 V84 H12 Z" fill="none" stroke="#ffe08a" strokeWidth="2" />
    <path d="M17 27 H83 V79 H17 Z" fill="#c4e6f5" />
    <circle cx="68" cy="39" r="6" fill="#ffd166" />
    <path d="M17 66 L36 42 L50 58 L60 50 L83 70 V79 H17 Z" fill="#8a7ab8" />
    <path d="M17 70 Q50 60 83 72 V79 H17 Z" fill="#6cbb5c" />
  </>
)

const Oreiller = () => (
  <>
    <Ombre rx={42} />
    <path d="M12 40 Q6 28 18 30 Q50 22 82 30 Q94 28 88 40 Q82 62 88 84 Q94 96 82 93 Q50 88 18 93 Q6 96 12 84 Q18 62 12 40 Z" fill="#9fc9e8" />
    <path d="M20 40 Q50 32 80 40 Q75 62 80 84 Q50 78 20 84 Q25 62 20 40 Z" fill="none" stroke="#fff" strokeWidth="2.6" strokeDasharray="5 4" />
    <path d="M36 58 Q50 70 64 58" stroke="#6f9fc4" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M58 9 h12 l-12 12 h12 M78 5 h8 l-8 8 h8" stroke="#7c5aa6" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

const Remede = () => (
  <>
    <Ombre rx={40} />
    <path d="M22 24 H48 V34 Q56 38 56 48 V89 q0 6 -6 6 H20 q-6 0 -6 -6 V48 Q14 38 22 34 Z" fill="#a8602a" />
    <path d="M19 10 H51 V26 H19 Z" fill="#fff" stroke="#c9d6dd" strokeWidth="2" />
    <path d="M27 11 V25 M35 11 V25 M43 11 V25" stroke="#c9d6dd" strokeWidth="2" />
    <path d="M14 52 H56 V82 H14 Z" fill="#fffaf0" />
    <path d="M35 57 V77 M25 67 H45" stroke="#2f9a5b" strokeWidth="6.4" strokeLinecap="round" />
    <g transform="translate(76 84) rotate(-24)">
      <path d="M-14 -7 H0 V7 H-14 a7 7 0 0 1 0 -14 Z" fill="#e2453a" />
      <path d="M14 -7 H0 V7 H14 a7 7 0 0 0 0 -14 Z" fill="#fff" stroke="#d8c49c" strokeWidth="1.4" />
    </g>
    <circle cx="74" cy="62" r="7.4" fill="#fff" stroke="#c9d6dd" strokeWidth="2" />
    <path d="M69 62 H79" stroke="#c9d6dd" strokeWidth="2" />
  </>
)

/** Une tache d'encre, à côté de sa bouteille. */
const Noir = () => (
  <>
    <Ombre rx={40} />
    <path d="M40 40 H68 V50 Q80 54 80 64 V90 q0 5 -5 5 H33 q-5 0 -5 -5 V64 Q28 54 40 50 Z" fill="#23262e" />
    <path d="M37 28 H71 V42 H37 Z" fill="#43505f" />
    <path d="M36 66 V84" stroke="#6d7f8a" strokeWidth="4" strokeLinecap="round" />
    <path d="M10 88 Q2 80 12 74 Q12 62 22 68 Q32 70 28 80 Q34 92 22 92 Q16 97 10 88 Z" fill="#16181d" />
    <circle cx="16" cy="56" r="3.4" fill="#16181d" />
    <circle cx="25" cy="50" r="2" fill="#16181d" />
    <path d="M54 28 Q58 8 84 2 Q82 20 60 30" fill="#16181d" />
    <path d="M56 30 Q64 14 82 4" stroke="#6d7f8a" strokeWidth="1.8" fill="none" />
  </>
)

const Main = () => (
  <>
    <path d="M32 98 V72 H66 V98 Z" fill="#0ea5a4" />
    <path d="M30 78 H68" stroke="#fff3df" strokeWidth="5" />
    <g strokeLinecap="round" fill="none">
      <path d="M36 50 L30 20 M46 46 L45 10 M56 46 L60 13 M65 50 L74 24 M34 62 L16 46" stroke="#c98a62" strokeWidth="13" />
      <path d="M36 50 L30 20 M46 46 L45 10 M56 46 L60 13 M65 50 L74 24 M34 62 L16 46" stroke="#e8b088" strokeWidth="10.4" />
    </g>
    <path d="M30 46 Q50 38 71 48 Q74 66 64 75 H34 Q26 64 30 46 Z" fill="#e8b088" />
    <path d="M38 60 Q50 52 62 57 M42 69 Q50 62 60 66" stroke="#c98a62" strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </>
)

/** Un seul jour entouré sur le calendrier. */
const Jour = () => (
  <>
    <Ombre rx={40} />
    <path d="M12 18 H88 V94 H12 Z" fill="#fff" stroke="#d8c49c" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M12 18 H88 V38 H12 Z" fill="#e2453a" />
    <path d="M30 10 V26 M70 10 V26" stroke="#5b3a1e" strokeWidth="5" strokeLinecap="round" />
    {[48, 63, 78].map((y) => [24, 41, 58, 75].map((x) => <rect key={`${x}/${y}`} x={x - 5} y={y} width="10" height="9" rx="2" fill="#e6ddc9" />))}
    <rect x="53" y="63" width="10" height="9" rx="2" fill="#ffd166" />
    <circle cx="58" cy="67.5" r="11" fill="none" stroke="#f97316" strokeWidth="3.6" />
  </>
)

const Nuit = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#1e2f56" />
    <path d="M62 14 a24 24 0 1 0 20 38 a20 20 0 0 1 -20 -38 Z" fill="#ffe7a3" />
    <Eclat x={24} y={22} r={7} />
    <Eclat x={84} y={18} r={4.6} />
    <Eclat x={18} y={52} r={4.6} />
    <path d="M0 84 Q26 72 52 82 T100 78 V100 H0 Z" fill="#101c38" />
    <path d="M16 66 H36 V86 H16 Z M66 70 H82 V88 H66 Z" fill="#101c38" />
    <path d="M12 68 L26 54 L40 68 Z M62 72 L74 60 L86 72 Z" fill="#0a1328" />
    <path d="M22 71 h7 v7 h-7 z" fill="#ffd166" />
  </>
)

const Voiture = () => (
  <>
    <Ombre rx={44} />
    <path d="M24 52 L34 32 Q36 28 42 28 H64 Q69 28 72 32 L82 52 Z" fill="#c93a2f" />
    <path d="M32 50 L39 36 H50 V50 Z M55 36 H65 L73 50 H55 Z" fill="#c4e6f5" />
    <path d="M8 60 Q8 50 20 50 H84 Q94 52 94 64 V78 H8 Z" fill="#e2453a" />
    <path d="M10 70 H94" stroke="#c93a2f" strokeWidth="3" />
    <path d="M52 52 V76 M57 57 h7" stroke="#a82c22" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="13" cy="61" r="4" fill="#ffe08a" />
    <path d="M90 58 h4 v7 h-4 z" fill="#f97316" />
    {[27, 75].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="82" r="13" fill="#2b2f36" />
        <circle cx={cx} cy="82" r="5.6" fill="#c3ced8" />
      </g>
    ))}
  </>
)

const Tente = () => (
  <>
    <path d="M0 90 Q50 82 100 90 V100 H0 Z" fill="#e8cb94" />
    <circle cx="86" cy="18" r="8" fill="#ffd166" />
    <path d="M50 18 L6 92 H94 Z" fill="#fff3df" />
    <path d="M50 18 L28 92 H6 Z M50 18 L72 92 H94 Z" fill="#c9573f" />
    <path d="M50 38 L38 92 H62 Z" fill="#5b3a1e" />
    <path d="M50 38 L38 92 L31 92 Z M50 38 L62 92 L69 92 Z" fill="#ffe0bd" />
    <path d="M50 18 V7" stroke="#8a4b22" strokeWidth="3" strokeLinecap="round" />
    <path d="M51 7 L64 11 L51 15 Z" fill="#0ea5a4" />
    <path d="M12 82 L2 94 M88 82 L98 94" stroke="#8a6a4a" strokeWidth="2" strokeLinecap="round" />
  </>
)

export const IMAGES_05 = {
  dessiner: Dessiner,
  poisson: Poisson,
  ballon: Ballon,
  amange: AMange,
  mere: Mere,
  pere: Pere,
  tete: Tete,
  lion: Lion,
  eau: Eau,
  enfant: Enfant,
  rose: Rose,
  tableau: Tableau,
  oreiller: Oreiller,
  remede: Remede,
  noir: Noir,
  main: Main,
  jour: Jour,
  nuit: Nuit,
  voiture: Voiture,
  tente: Tente,
} satisfies Record<string, () => ReactNode>
