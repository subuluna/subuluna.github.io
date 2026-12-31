/** Les images des mots de la porte 10. Même format que les autres : 100 × 100, posé sur y = 96. Le chat des voisins se cherche dans presque toutes. */
import type { ReactNode } from 'react'
import { Chat, Pose, Porte } from '../livre/objets'
import { FIGURES, Personnage } from '../livre/personnages'
import { Eclat, Ombre } from './pieces'

const ENCRE = '#2b2118'
const POIL = '#805336'
const RAYURE = '#37241b'
const QUEUE = '#291b15'

/** La tête du chat, le menton sur (0, 0), haute de 50. */
export const TeteChat = ({ x, y, s = 1, tilt = 0, yeux = 'ouverts' }: { x: number; y: number; s?: number; tilt?: number; yeux?: 'ouverts' | 'fermes' | 'ronds' }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s}) translate(-50 -60)`}>
    <path d="M28 10 L38 22 Q50 17 62 22 L72 10 L74 38 Q72 60 50 60 Q28 60 26 38 Z" fill="#37241b" />
    <path d="M31 18 L36 25 L31 30 Z M69 18 L64 25 L69 30 Z" fill="#89655d" />
    <path d="M50 21 V30 M42 23 V29 M58 23 V29 M27 44 L34 45 M73 44 L66 45" stroke={RAYURE} strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="50" cy="49" rx="11" ry="8" fill="#543825" />
    {yeux === 'fermes' ? (
      <path d="M35 38 q5 6 10 0 M55 38 q5 6 10 0" stroke={ENCRE} strokeWidth="2.8" fill="none" strokeLinecap="round" />
    ) : (
      [40, 60].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="38" rx={yeux === 'ronds' ? 6.4 : 4.6} ry={yeux === 'ronds' ? 6.8 : 5.4} fill="#8dcff0" />
          <ellipse cx={cx} cy="38" rx={yeux === 'ronds' ? 3.2 : 1.6} ry={yeux === 'ronds' ? 3.6 : 4.4} fill={ENCRE} />
        </g>
      ))
    )}
    <path d="M47 45 H53 L50 48.5 Z" fill="#e8737a" />
    {yeux === 'ronds' ? <ellipse cx="50" cy="53" rx="3" ry="3.4" fill="#7a2a2a" /> : <path d="M50 48.5 V51 M44 51 Q47 55 50 51 Q53 55 56 51" stroke="#7a4a1e" strokeWidth="1.8" fill="none" strokeLinecap="round" />}
    <path d="M36 48 L20 45 M36 51 L21 53 M64 48 L80 45 M64 51 L79 53" stroke="#7a4a1e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </g>
)

/** Couché en boule, la queue ramenée devant lui ; posé sur (0, 0), large de 78. */
export const ChatRond = ({ x, y, s = 1, flip = false, yeux = 'fermes' }: { x: number; y: number; s?: number; flip?: boolean; yeux?: 'ouverts' | 'fermes' | 'ronds' }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-34 0 Q-38 -36 0 -38 Q38 -38 39 -12 Q39 0 28 0 Z" fill={POIL} />
    <path d="M2 -37 q4 8 1 15 M14 -36 q5 9 2 15 M25 -31 q5 8 2 13" stroke={RAYURE} strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M37 -12 Q42 -3 24 -3.6 H-6" stroke={QUEUE} strokeWidth="7.6" fill="none" strokeLinecap="round" />
    <TeteChat x={-20} y={-2} s={0.66} yeux={yeux} />
  </g>
)

/** Il marche vers la gauche, la queue en l'air ; les pattes sur (0, 0). */
export const ChatMarche = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M27 -26 Q44 -30 38 -54" stroke={QUEUE} strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M-8 -14 L-6 -3 M26 -14 L31 -3" stroke={RAYURE} strokeWidth="8" strokeLinecap="round" />
    <path d="M-28 -22 Q-26 -38 -4 -38 H16 Q34 -38 32 -21 Q30 -10 18 -10 H-14 Q-28 -10 -28 -22 Z" fill={POIL} />
    <path d="M-18 -14 L-24 -3 M16 -14 L12 -3" stroke={QUEUE} strokeWidth="8.4" strokeLinecap="round" />
    <path d="M2 -37 q3 7 0 12 M13 -37 q4 8 1 13" stroke={RAYURE} strokeWidth="3.2" fill="none" strokeLinecap="round" />
    <TeteChat x={-28} y={-16} s={0.62} />
  </g>
)

/** Des vagues claires, posées sur de l'eau. */
const Vagues = ({ d }: { d: string }) => <path d={d} stroke="#cbe9f8" strokeWidth="2.8" fill="none" strokeLinecap="round" />

/** En bois, bombé, d'une rive à l'autre. */
const LePont = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#cdeaf7" />
    <path d="M0 50 Q24 36 50 46 Q78 56 100 42 V100 H0 Z" fill="#a5dba0" />
    <path d="M0 74 H100 V100 H0 Z" fill="#4fa3d8" />
    <path d="M0 62 Q16 60 22 74 Q26 88 14 100 H0 Z M100 62 Q84 60 78 74 Q74 88 86 100 H100 Z" fill="#7cc46a" />
    <Vagues d="M34 84 q5 -5 10 0 t10 0 M46 94 q5 -5 10 0 t10 0" />
    <path d="M4 66 Q50 30 96 66" stroke="#7a4220" strokeWidth="13" fill="none" />
    <path d="M4 64 Q50 28 96 64" stroke="#c97a3d" strokeWidth="8" fill="none" />
    <path d="M16 61 v-7 M26 55 v-7 M37 50 v-7 M50 48.4 v-7 M63 50 v-7 M74 55 v-7 M84 61 v-7" stroke="#8a4b22" strokeWidth="2" opacity="0.7" />
    <path d="M10 62 V38 M30 50 V25 M50 46 V20 M70 50 V25 M90 62 V38" stroke="#8a4b22" strokeWidth="4.6" strokeLinecap="round" />
    <path d="M6 42 Q50 2 94 42" stroke="#a8622f" strokeWidth="5" fill="none" strokeLinecap="round" />
  </>
)

/** Il est de l'autre côté, et ses pas mouillés le disent. */
const Traverser = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#9ad486" />
    <path d="M62 -2 Q50 24 60 48 Q70 74 56 102 H88 Q100 74 90 48 Q80 24 92 -2 Z" fill="#4fa3d8" />
    <Vagues d="M70 16 q4 -4 8 0 t8 0 M68 54 q4 -4 8 0 t8 0 M66 84 q4 -4 8 0 t8 0" />
    <path d="M97 36 Q74 0 45 24" stroke="#f97316" strokeWidth="5" strokeDasharray="8 7" fill="none" strokeLinecap="round" />
    <path d="M55 13 L42 27 L60 29" stroke="#f97316" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M50 88 l4 -3 M42 94 l4 -2 M55 95 l4 -3" stroke="#3b87b5" strokeWidth="4.4" strokeLinecap="round" />
    <Personnage look={FIGURES.yusuf} x={24} y={92} s={0.46} left="leve" right="leve" face="rire" still />
  </>
)

/** Le chemin s'arrête là : une maison, une porte, et deux bras en l'air. */
const Arriver = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#cbecfa" />
    <path d="M0 80 Q50 72 100 80 V100 H0 Z" fill="#a5dba0" />
    <path d="M4 38 H50 V84 H4 Z" fill="#f7e3c4" />
    <path d="M0 29 H54 V40 H0 Z M3 21 h8 v8 h-8 z M17 21 h8 v8 h-8 z M31 21 h8 v8 h-8 z M45 21 h8 v8 h-8 z" fill="#d98a52" />
    <path d="M17 84 V63 a9 9 0 0 1 18 0 V84 Z" fill="#b8652d" />
    <path d="M102 94 Q82 96 72 90 Q50 84 27 87" stroke="#fff3d6" strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M100 94 Q82 96 73 90" stroke="#d8b878" strokeWidth="3" strokeDasharray="5 5" fill="none" strokeLinecap="round" />
    <Personnage look={{ ...FIGURES.yusuf, backpack: '#e2674a' }} x={62} y={92} s={0.43} left="leve" right="leve" face="rire" still />
    <path d="M28 2 a10 10 0 0 1 10 10 Q38 19 28 29 Q18 19 18 12 A10 10 0 0 1 28 2 Z" fill="#e2453a" stroke="#fff" strokeWidth="1.8" />
    <circle cx="28" cy="12" r="3.8" fill="#fff" />
    <Eclat x={88} y={26} r={6} />
    <Eclat x={76} y={12} r={4} />
  </>
)

/** Une maison à terrasse. */
const Facade = ({ children }: { children?: ReactNode }) => (
  <>
    <path d="M6 22 H94 V96 H6 Z" fill="#f7e3c4" />
    <path d="M0 13 H100 V25 H0 Z M4 5 h11 v8 h-11 z M26 5 h11 v8 h-11 z M63 5 h11 v8 h-11 z M85 5 h11 v8 h-11 z" fill="#d98a52" />
    {children}
  </>
)

const DevantMaison = () => (
  <>
    <Ombre rx={48} />
    <Facade>
      <path d="M31 90 V56 a19 19 0 0 1 38 0 V90 Z" fill="#b8652d" />
      <path d="M50 38 V90" stroke="#9a5122" strokeWidth="2" />
      {[18, 82].map((x) => (
        <path key={x} d={`M${x - 7} 60 V46 a7 7 0 0 1 14 0 V60 Z`} fill="#bfe6f7" stroke="#0ea5a4" strokeWidth="2.6" />
      ))}
    </Facade>
    <path d="M0 88 H100 V100 H0 Z" fill="#dcb57a" />
    <Pose x={50} y={99} s={0.58}>
      <Chat />
    </Pose>
  </>
)

/** Le battant est ouvert vers nous : il est derrière. */
const DerrierePorte = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#f3dcae" />
    <path d="M0 88 H100 V100 H0 Z" fill="#c98d52" />
    <path d="M14 6 H88 V90 H14 Z" fill="#7a4220" />
    <path d="M21 13 H81 V90 H21 Z" fill="#33506c" />
    <path d="M73 92 Q92 94 91 74 Q90 64 84 68" stroke={QUEUE} strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M56 94 Q56 66 70 64 Q82 68 80 94 Z" fill={POIL} />
    <TeteChat x={62} y={68} s={0.72} tilt={8} />
    <path d="M21 13 L58 20 V101 L21 90 Z" fill="#c97a3d" stroke="#8a4b22" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M28 23 L51 27.6 V52 L28 48.6 Z M28 57 L51 60.6 V89 L28 83 Z" fill="none" stroke="#9a5122" strokeWidth="2.6" strokeLinejoin="round" />
    <circle cx="52.5" cy="57" r="3" fill="#ffd166" />
  </>
)

/** Un bureau sans rien dessus ; `y` : le haut du plateau. */
const Table = ({ y }: { y: number }) => (
  <>
    <Ombre rx={44} />
    <path d={`M9 ${y + 6} h9 V96 h-9 z`} fill="#8a4b22" />
    <path d={`M62 ${y + 6} H92 V96 H62 Z`} fill="#a85a26" />
    <path d={`M66 ${y + 13} H88 V${y + 13 + (96 - y - 22) / 2} H66 Z M66 ${y + 17 + (96 - y - 22) / 2} H88 V91 H66 Z`} fill="#c97a3d" />
    <circle cx="77" cy={y + 13 + (96 - y - 22) / 4} r="2.4" fill="#ffd166" />
    <circle cx="77" cy={y + 17 + ((96 - y - 22) * 3) / 4} r="2.4" fill="#ffd166" />
    <path d={`M2 ${y} H98 V${y + 9} H2 Z`} fill="#b8652d" />
    <path d={`M2 ${y} H98 V${y + 3} H2 Z`} fill="#d98a52" />
  </>
)

const SousBureau = () => (
  <>
    <Table y={30} />
    <path d="M52 14 H84 V20 H52 Z M56 8 H81 V14 H56 Z" fill="#0ea5a4" />
    <path d="M50 20 H86 V30 H50 Z" fill="#e2674a" />
    <path d="M18 30 q0 -12 8 -12 q8 0 8 12 z" fill="#ffd166" />
    <Pose x={40} y={97} s={0.56}>
      <Chat />
    </Pose>
  </>
)

const SurBureau = () => (
  <>
    <Table y={60} />
    <path d="M70 53 H94 V60 H70 Z M73 47 H91 V53 H73 Z" fill="#0ea5a4" />
    <Pose x={36} y={61} s={0.58}>
      <Chat />
    </Pose>
  </>
)

const DansMaison = () => (
  <>
    <Ombre rx={48} />
    <Facade>
      <path d="M74 96 V72 a8.5 8.5 0 0 1 17 0 V96 Z" fill="#b8652d" />
      <clipPath id="porte-dansmaison">
        <path d="M14 34 H64 V80 H14 Z" />
      </clipPath>
      <path d="M14 34 H64 V80 H14 Z" fill="#ffe08a" />
      <g clipPath="url(#porte-dansmaison)">
        <Pose x={39} y={85} s={0.56}>
          <Chat />
        </Pose>
      </g>
      <path d="M14 34 H64 V80 H14 Z" fill="none" stroke="#0ea5a4" strokeWidth="5" strokeLinejoin="round" />
      <path d="M8 80 H70 V87 H8 Z" fill="#0b7a79" />
    </Facade>
  </>
)

/** Au milieu de la page, évidemment. */
const SurLivre = () => (
  <>
    <Ombre rx={48} />
    <path d="M50 92 Q28 78 2 86 V62 Q28 54 50 68 Q72 54 98 62 V86 Q72 78 50 92 Z" fill="#0b7a79" />
    <path d="M50 87 Q30 73 6 80 V58 Q30 50 50 64 Z" fill="#fffdf4" />
    <path d="M50 87 Q70 73 94 80 V58 Q70 50 50 64 Z" fill="#fff6dc" />
    <path d="M11 63 Q18 60 24 60.4 M10 69 Q18 66 27 66.8 M10 75 Q20 72 34 75 M89 63 Q83 60 78 60.4 M90 69 Q83 66 76 66.6 M90 75 Q80 72 66 75" stroke="#b9a88c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <ChatRond x={51} y={73} s={0.88} yeux="ouverts" />
  </>
)

/** Des pattes de chat, puis le chat, puis la porte. */
const JusquaPorte = () => (
  <>
    <path d="M0 86 H100 V100 H0 Z" fill="#dcb57a" />
    <Pose x={24} y={90} s={0.66}>
      <Porte />
    </Pose>
    <path d="M94 34 Q76 14 52 30" stroke="#f97316" strokeWidth="5" strokeDasharray="8 7" fill="none" strokeLinecap="round" />
    <path d="M62 17 L48 32 L66 37" stroke="#f97316" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <ChatMarche x={72} y={93} s={0.62} />
  </>
)

/** Il n'avait rien demandé. */
const DansEau = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#cdeaf7" />
    <path d="M0 58 Q12 51 25 58 T50 58 T75 58 T100 58 V100 H0 Z" fill="#7cc4e6" />
    <TeteChat x={50} y={69} s={1.12} yeux="ronds" />
    <path d="M24 68 q-5 -13 3 -15 q8 0 8 14 z M76 68 q5 -13 -3 -15 q-8 0 -8 14 z" fill={POIL} />
    <path d="M0 70 Q12 62 25 70 T50 70 T75 70 T100 70 V100 H0 Z" fill="#3f98cf" />
    <Vagues d="M12 82 q6 -6 12 0 t12 0 M58 86 q6 -6 12 0 t12 0 M34 94 q5 -5 10 0 t10 0" />
    <path d="M14 40 q-7 10 0 13 q7 -3 0 -13 Z M88 36 q-7 10 0 13 q7 -3 0 -13 Z M8 20 q-5 7 0 9 q5 -2 0 -9 Z M94 14 q-5 7 0 9 q5 -2 0 -9 Z" fill="#4fa3d8" />
  </>
)

const SousLit = () => (
  <>
    <Ombre rx={48} />
    <path d="M3 18 q0 -5 5 -5 q5 0 5 5 V96 H3 Z M88 32 q0 -4 4.5 -4 q4.5 0 4.5 4 V96 H88 Z" fill="#8a4b22" />
    <path d="M12 56 H90 V65 H12 Z" fill="#a85a26" />
    <path d="M12 42 H90 V57 H12 Z" fill="#fff" />
    <path d="M36 33 Q62 28 90 35 V58 H38 Q33 46 36 33 Z" fill="#0ea5a4" />
    <path d="M36 33 Q33 46 38 58 H47 Q42 46 45 32 Z" fill="#cdeff0" />
    <rect x="13" y="29" width="25" height="16" rx="7.5" fill="#fff" stroke="#d8c49c" strokeWidth="2" />
    <path d="M13 65 H88 V96 H13 Z" fill="#6b4a34" opacity="0.28" />
    <ChatRond x={51} y={96} s={0.76} yeux="ouverts" />
  </>
)

/** Très bien caché. */
const DerriereFleur = () => (
  <>
    <Ombre rx={34} />
    <Pose x={50} y={96} s={1}>
      <Chat />
    </Pose>
    <path d="M50 98 V68" stroke="#3f8f46" strokeWidth="5" strokeLinecap="round" />
    <path d="M49 92 Q32 96 26 82 Q42 77 49 90 Z M51 90 Q60 76 74 82 Q70 96 51 92 Z" fill="#5cab4f" />
    {Array.from({ length: 8 }, (_, i) => (
      <ellipse key={i} cx="50" cy="49" rx="6.4" ry="9.6" fill={i % 2 ? '#f0679e' : '#f684b1'} transform={`rotate(${i * 45} 50 62)`} />
    ))}
    <circle cx="50" cy="62" r="7.6" fill="#ffd166" />
  </>
)

/** Sur la plus grosse branche, la queue dans le vide. */
const DansArbre = () => (
  <>
    <path d="M0 0 H100 V100 H0 Z" fill="#cbecfa" />
    <path d="M0 90 Q50 82 100 90 V100 H0 Z" fill="#a6d98a" />
    <path d="M10 98 Q18 70 14 34 H34 Q31 70 42 98 Z" fill="#8a5a33" />
    <path d="M26 62 Q58 66 98 56" stroke="#8a5a33" strokeWidth="10" fill="none" strokeLinecap="round" />
    <circle cx="8" cy="30" r="20" fill="#3f9d5a" />
    <circle cx="44" cy="18" r="19" fill="#3f9d5a" />
    <circle cx="24" cy="16" r="21" fill="#4fb36a" />
    <path d="M14 10 q6 -7 13 -5 M4 32 q3 -7 9 -8 M38 20 q6 -5 12 -2" stroke="#a5dca0" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M92 57 Q88 42 76 46 Q80 58 92 57 Z M94 58 Q98 72 88 74 Q82 64 94 58 Z" fill="#5cab4f" />
    <path d="M86 58 Q92 74 82 86" stroke={QUEUE} strokeWidth="6.4" fill="none" strokeLinecap="round" />
    <path d="M44 60 Q42 38 66 36 Q90 36 89 58 Z" fill={POIL} />
    <path d="M66 36 q3 7 0 12 M76 37 q4 7 1 12" stroke={RAYURE} strokeWidth="3" fill="none" strokeLinecap="round" />
    <TeteChat x={52} y={59} s={0.6} />
  </>
)

/** Elle était vide depuis deux minutes. */
const DansCaisse = () => (
  <>
    <Ombre rx={45} />
    <path d="M10 46 L18 36 H82 L90 46 Z" fill="#7a5230" />
    <TeteChat x={50} y={56} s={1.04} />
    <path d="M8 50 H92 V94 H8 Z" fill="#c99257" stroke="#8a5a2e" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M9 65 H91 M9 80 H91" stroke="#8a5a2e" strokeWidth="2.6" />
    <path d="M8 50 H20 V94 H8 Z M80 50 H92 V94 H80 Z" fill="#dda96c" stroke="#8a5a2e" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M27 58 v-7 a6 6 0 0 1 12 0 v7 q-6 4 -12 0 Z M61 58 v-7 a6 6 0 0 1 12 0 v7 q-6 4 -12 0 Z" fill={POIL} stroke={RAYURE} strokeWidth="1.4" />
    <path d="M14 58 v0.1 M14 72 v0.1 M14 87 v0.1 M86 58 v0.1 M86 72 v0.1 M86 87 v0.1" stroke="#8a5a2e" strokeWidth="3.6" strokeLinecap="round" />
  </>
)

export const IMAGES_10 = {
  pont: LePont,
  traverser: Traverser,
  arriver: Arriver,
  devantmaison: DevantMaison,
  derriereporte: DerrierePorte,
  sousbureau: SousBureau,
  surbureau: SurBureau,
  dansmaison: DansMaison,
  surlivre: SurLivre,
  jusquaporte: JusquaPorte,
  danseau: DansEau,
  souslit: SousLit,
  derrierefleur: DerriereFleur,
  dansarbre: DansArbre,
  danscaisse: DansCaisse,
} satisfies Record<string, () => ReactNode>
