/** Les images des mots de la porte 16. Même format que les autres : 100 × 100, posé sur y = 96. « Il a été envoyé » et « le Paradis » n'y ont personne : une lettre qui s'en va, et un jardin. */
import type { ReactNode } from 'react'
import { FIGURES, Personnage, type Look } from '../livre/personnages'
import { Palm } from '../scenes/parts'
import { Datte, Eclat, Ombre } from './pieces'

const BRUN = '#2b2118'
const PEAU = '#d79c72'

/** Je crois : les yeux fermés, la main sur le cœur. */
const Croire = () => (
  <>
    <circle cx="50" cy="44" r="40" fill="#ffe7ad" />
    <path d="M50 -1 v7 M84 10 l-5 5 M16 10 l5 5 M97 44 h-7 M3 44 h7" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
    <Ombre rx={26} />
    <Personnage look={FIGURES.yunus} x={50} y={95} s={0.58} right="coeur" face="calme" still />
  </>
)

/** Il a donné de quoi vivre : le panier est plein. */
const Nourrir = () => (
  <>
    <Ombre rx={40} />
    <path d="M18 54 Q20 8 50 8 Q80 8 82 54" stroke="#a8672f" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M22 56 Q18 32 38 30 Q54 30 52 56 Z" fill="#e0a24e" />
    <path d="M30 40 l5 7 M40 37 l4 8" stroke="#b8772a" strokeWidth="3" strokeLinecap="round" />
    <circle cx="62" cy="44" r="12" fill="#f59e42" />
    <path d="M62 32 q3 -7 10 -7 q-2 7 -10 7 z" fill="#5cab4f" />
    <circle cx="78" cy="51" r="9" fill="#d9483b" />
    <Datte x={50} y={52} tilt={-10} />
    <Datte x={64} y={56} tilt={12} />
    <path d="M10 54 H90 L81 90 Q80 94 75 94 H25 Q20 94 19 90 Z" fill="#c98d52" />
    <path d="M10 54 H90 L88 62 H12 Z" fill="#a8672f" />
    <path d="M17 74 H83 M34 62 L38 94 M50 62 V94 M66 62 L62 94" stroke="#a8672f" strokeWidth="3" />
  </>
)

/** J'obéis : le petit bonhomme est rouge, alors on attend. */
const Obeir = () => (
  <>
    <path d="M4 96 V88 H96 V96 Z" fill="#8a949c" />
    <path d="M52 88 h12 v8 h-12 z M74 88 h12 v8 h-12 z" fill="#fff" />
    <path d="M78 88 V44" stroke="#5a6570" strokeWidth="6" strokeLinecap="round" />
    <path d="M64 4 H92 Q95 4 95 7 V45 Q95 48 92 48 H64 Q61 48 61 45 V7 Q61 4 64 4 Z" fill="#2f3646" />
    <circle cx="78" cy="16" r="9" fill="#e2453a" />
    <circle cx="78" cy="36" r="9" fill="#4a5a55" />
    <path d="M78 10.5 v.1 M78 14 v5 M75 22.5 l3 -4 l3 4 M74.5 16 h7" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <Personnage look={{ ...FIGURES.yusuf, backpack: '#f59e42' }} x={31} y={88} s={0.52} still />
  </>
)

/** Il a été envoyé : la lettre est partie, et elle sait où elle va. */
const Envoyer = () => (
  <>
    <path d="M4 82 Q22 98 40 84 T74 70" stroke="#c4a878" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="1 9" />
    <path d="M8 40 H26 M4 54 H20 M12 68 H28" stroke="#8cc3e8" strokeWidth="5" strokeLinecap="round" />
    <g transform="translate(58 40) rotate(-12)">
      <path d="M-30 -20 H30 V22 H-30 Z" fill="#fffdf4" stroke="#d8c49c" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-30 -20 L0 6 L30 -20" fill="none" stroke="#d8c49c" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="0" cy="8" r="7.4" fill="#d13b45" />
      <circle cx="0" cy="8" r="4" fill="none" stroke="#f7b3b0" strokeWidth="2" />
    </g>
    <path d="M70 78 L88 62 M88 62 l-2 13 M88 62 l-13 2" stroke="#f97316" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

const GUIDE: Look = { robe: '#c98a3c', pants: '#5a4632', hair: BRUN, skin: PEAU }
/** Il montre le chemin, du bras. */
const Guider = () => (
  <>
    <path d="M40 96 Q60 84 56 72 Q52 62 74 54 Q90 48 84 38 H94 Q100 52 82 62 Q70 70 78 82 Q82 90 76 96 Z" fill="#f3dca6" stroke="#dcbd78" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M88 38 V14" stroke="#7a5230" strokeWidth="4" strokeLinecap="round" />
    <path d="M90 14 H72 L65 21 L72 28 H90 Z" fill="#0ea5a4" transform="translate(6 0)" />
    <Ombre rx={20} cx={26} />
    <Personnage look={GUIDE} x={26} y={95} s={0.58} right="tendu" still />
  </>
)

/** Un jardin : des arbres chargés de fruits, des fleurs, et de l'eau. */
const Paradis = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#cfeef7" />
    <path d="M0 52 Q30 42 56 50 T100 46 V100 H0 Z" fill="#8fd07c" />
    <path d="M52 50 Q44 62 58 70 Q74 78 60 100 H86 Q92 82 74 70 Q60 60 62 50 Z" fill="#5fb8e0" />
    <path d="M57 60 q4 3 8 2 M70 78 q5 3 9 1 M68 90 q6 3 11 0" stroke="#d6f1fb" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M24 74 V50" stroke="#8a5a33" strokeWidth="6" strokeLinecap="round" />
    <path d="M6 42 Q0 22 18 20 Q26 6 38 18 Q50 24 42 42 Q34 54 22 50 Q10 52 6 42 Z" fill="#3f9d5a" />
    <path d="M84 60 V44" stroke="#8a5a33" strokeWidth="5" strokeLinecap="round" />
    <path d="M70 38 Q66 22 80 20 Q90 10 96 24 Q104 34 96 42 Q86 50 78 44 Q72 46 70 38 Z" fill="#4fb068" />
    {[[14, 34], [26, 26], [35, 36], [24, 42]].map(([cx, cy]) => (
      <circle key={cx} cx={cx} cy={cy} r="3.6" fill="#e2453a" />
    ))}
    {[[79, 30], [90, 34], [82, 40]].map(([cx, cy]) => (
      <circle key={cx} cx={cx} cy={cy} r="3" fill="#f59e42" />
    ))}
    {[[10, 84, '#e85d9a'], [28, 90, '#ffd166'], [44, 80, '#fff'], [94, 74, '#ffd166'], [18, 72, '#fff']].map(([x, y, fill]) => (
      <g key={`${x}`} transform={`translate(${x} ${y})`}>
        <circle r="4.4" fill={fill as string} />
        <circle r="1.7" fill="#b5792a" />
      </g>
    ))}
  </>
)

/** Toute ronde. */
const PleineLune = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#26365f" />
    <path d="M12 16 h.1 M86 22 h.1 M10 54 h.1 M90 62 h.1 M26 8 h.1 M74 8 h.1" stroke="#fff3cf" strokeWidth="4" strokeLinecap="round" />
    <circle cx="50" cy="44" r="40" fill="#ffe9a8" opacity="0.16" />
    <circle cx="50" cy="44" r="28" fill="#ffe9a8" />
    <circle cx="59" cy="34" r="5" fill="#f2d487" />
    <circle cx="44" cy="54" r="7" fill="#f2d487" />
    <circle cx="66" cy="50" r="3.4" fill="#f2d487" />
    <circle cx="39" cy="35" r="3" fill="#f2d487" />
    <path d="M0 88 Q24 76 50 84 T100 80 V100 H0 Z" fill="#18254a" />
  </>
)

/** Un nœud au doigt, pour ne pas oublier ce qu'on doit faire. */
const Devoir = () => (
  <>
    <Ombre rx={26} />
    <path d="M28 96 V66 Q22 52 30 44 Q36 40 40 48 V18 a7.5 7.5 0 0 1 15 0 V46 a6.5 6.5 0 0 1 12 1 a6 6 0 0 1 10.5 3 Q80 74 70 82 V96 Z" fill="#eab48c" />
    <path d="M55 46 V60 M67 48 V60 M30 46 Q30 58 40 64" stroke="#c07f58" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M42 11 q5.5 -3.5 11 0 v5 q-5.5 3 -11 0 z" fill="#f7d5bd" />
    <path d="M39 32 H56" stroke="#d13b45" strokeWidth="5" strokeLinecap="round" />
    <path d="M47 32 Q34 18 28 26 Q26 34 47 32 Q62 18 68 25 Q70 34 47 32 Q42 42 34 44 M47 32 Q54 42 60 42" stroke="#d13b45" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

const APPELANT: Look = { robe: '#7c5aa6', pants: '#46556e', hair: BRUN, curly: true, skin: PEAU }
/** Il a appelé : la main près de la bouche, pour qu'on l'entende de loin. */
const Appeler = () => (
  <>
    <Ombre rx={22} cx={34} />
    <Personnage look={APPELANT} x={34} y={95} s={0.57} right="bouche" face="rire" still />
    <path d="M62 16 q6 7 0 15 M72 10 q11 14 0 27 M82 4 q15 20 0 39" stroke="#f97316" strokeWidth="4.6" fill="none" strokeLinecap="round" />
  </>
)

/** Il a fait honneur : la place d'honneur, et sa cocarde. */
const Honorer = () => (
  <>
    <Ombre rx={24} />
    <path d="M36 52 L24 94 L36 88 L43 97 L52 60 Z M64 52 L76 94 L64 88 L57 97 L48 60 Z" fill="#2f7f86" />
    {Array.from({ length: 12 }, (_, i) => (
      <circle key={i} cx={50 + 25 * Math.cos((i * Math.PI) / 6)} cy={36 + 25 * Math.sin((i * Math.PI) / 6)} r="8.4" fill={i % 2 ? '#d13b45' : '#e2674a'} />
    ))}
    <circle cx="50" cy="36" r="22" fill="#ffd166" stroke="#e39a1c" strokeWidth="3" />
    <path d="M50 20 L54.7 30.6 L66 31.6 L57.4 39.2 L60 50.4 L50 44.4 L40 50.4 L42.6 39.2 L34 31.6 L45.3 30.6 Z" fill="#fffaf0" />
    <Eclat x={88} y={12} r={7} />
  </>
)

/** Une ville : des maisons serrées, un dôme, et un palmier entre deux toits. */
const Ville = () => (
  <>
    <Ombre rx={46} />
    <g className="[&_*]:animate-none!">
      <Palm x={34} y={74} s={0.26} />
    </g>
    <path d="M4 96 V52 H26 V96 Z" fill="#f0d3a4" />
    <path d="M22 96 V66 H44 V96 Z" fill="#fdf0d8" />
    <path d="M42 96 V48 Q58 26 74 48 V96 Z" fill="#fbe6c4" />
    <path d="M42 48 Q44 24 58 18 Q72 24 74 48 Z" fill="#2f9a5b" />
    <path d="M58 18 V8" stroke="#2f9a5b" strokeWidth="3" strokeLinecap="round" />
    <path d="M78 96 V24 H88 V96 Z" fill="#fdf6e8" />
    <path d="M75 24 H91 V18 H75 Z M79 18 V10 L83 3 L87 10 V18 Z" fill="#d98a52" />
    <path d="M72 96 V68 H97 V96 Z" fill="#eec793" />
    <path d="M1 52 H29 V46 H1 Z M19 66 H47 V60 H19 Z M69 68 H99 V62 H69 Z" fill="#d98a52" />
    <path d="M52 96 V80 a6 6 0 0 1 12 0 V96 Z" fill="#8a4b22" />
    <path d="M9 62 h7 v9 h-7 z M9 78 h7 v9 h-7 z M29 74 h7 v9 h-7 z M80 76 h8 v9 h-8 z M50 56 h5 v9 h-5 z M61 56 h5 v9 h-5 z" fill="#8cc3e8" />
  </>
)

/** Bienvenue : la porte est ouverte, et il fait clair dedans. */
const Bienvenue = () => (
  <>
    <Ombre rx={40} />
    <path d="M22 92 V36 a24 24 0 0 1 48 0 V92 Z" fill="#7a4220" />
    <path d="M28 92 V37 a18 18 0 0 1 36 0 V92 Z" fill="#ffe3a0" />
    <circle cx="46" cy="56" r="14" fill="#fff6dc" />
    <path d="M70 30 L92 22 V98 L70 92 Z" fill="#b8652d" />
    <path d="M75 38 L87 34 V54 L75 56 Z M75 64 L87 63 V84 L75 81 Z" fill="none" stroke="#7a4220" strokeWidth="2.6" strokeLinejoin="round" />
    <circle cx="74" cy="60" r="2.6" fill="#ffd166" />
    <path d="M22 92 H70 L78 99 H12 Z" fill="#d13b45" />
    <path d="M26 95.5 H66" stroke="#ffd98a" strokeWidth="2.2" strokeDasharray="5 3" />
    <path d="M12 90 V74 M12 86 q-6 -1 -7 -6 M12 84 q6 -1 7 -6" stroke="#3f8a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M4 87 h16 l-2 11 h-12 z" fill="#d9693f" />
    <circle cx="12" cy="70" r="6.4" fill="#e85d9a" />
    <circle cx="12" cy="70" r="2.4" fill="#ffd166" />
    <Eclat x={46} y={10} r={6} />
  </>
)

export const IMAGES_16 = {
  croire: Croire,
  nourrir: Nourrir,
  obeir: Obeir,
  envoyer: Envoyer,
  guider: Guider,
  paradis: Paradis,
  pleinelune: PleineLune,
  devoir: Devoir,
  appeler: Appeler,
  honorer: Honorer,
  ville: Ville,
  bienvenue: Bienvenue,
} satisfies Record<string, () => ReactNode>
