/** Chapitre 11 : ce qu'on répare, ce qu'on cuisine, et le corps ; chacun sur 100 × 100. */
import { Paysan, Detail } from './quartier'

export const FerARepasser = () => (
  <>
    <ellipse cx="50" cy="84" rx="42" ry="5" fill="#3a2414" opacity="0.2" />
    <path d="M10 82 Q12 52 44 48 H86 Q92 48 92 56 V82 Z" fill="#2d8f9c" />
    <path d="M10 82 Q12 52 44 48 H56 Q26 56 22 82 Z" fill="#62c1c9" />
    <path d="M7 82 H94 V88 Q94 90 91 90 H11 Q6 90 7 82 Z" fill="#c9ced8" />
    <path d="M8 83 H94" stroke="#fff" strokeWidth="2" />
    <path d="M38 49 Q36 26 54 24 H80 Q90 24 90 34 V49 H80 V37 H56 Q49 38 49 49 Z" fill="#2b3a55" />
    <path d="M42 34 Q46 28 56 27 H78" stroke="#6f83a8" strokeWidth="3" fill="none" strokeLinecap="round" />
    <circle cx="66" cy="64" r="9" fill="#fff4e0" />
    <path d="M66 64 L71 59" stroke="#c8274f" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M90 30 Q99 24 95 12" stroke="#2b3a55" strokeWidth="3.4" fill="none" strokeLinecap="round" />
  </>
)

export const Cuillere = () => (
  <g transform="rotate(38 50 50)">
    <path d="M46 40 H54 L56 96 Q50 101 44 96 Z" fill="#b8743a" />
    <path d="M46 40 H49 L48 97 Q45 98 44 96 Z" fill="#e2a868" />
    <ellipse cx="50" cy="22" rx="17" ry="22" fill="#c9803f" />
    <ellipse cx="51" cy="23" rx="12" ry="16.5" fill="#8b4a22" />
    <path d="M40 12 Q44 5 52 4" stroke="#f3c791" strokeWidth="3" fill="none" strokeLinecap="round" />
  </g>
)

export const Marmite = () => (
  <>
    <ellipse cx="50" cy="90" rx="38" ry="5" fill="#3a2414" opacity="0.22" />
    <path d="M14 44 Q4 44 5 54 Q6 62 16 61 M86 44 Q96 44 95 54 Q94 62 84 61" stroke="#5b3320" strokeWidth="6" fill="none" />
    <path d="M12 38 H88 L85 76 Q83 90 68 90 H32 Q17 90 15 76 Z" fill="#c0642f" />
    <path d="M12 38 H30 Q26 70 38 90 H32 Q17 90 15 76 Z" fill="#e79558" />
    <ellipse cx="50" cy="38" rx="40" ry="9" fill="#8b3f1c" />
    <ellipse cx="50" cy="38" rx="34" ry="6.5" fill="#e9a93c" />
    <circle cx="38" cy="37" r="4" fill="#d9572b" />
    <circle cx="56" cy="39" r="4.5" fill="#6da04b" />
    <circle cx="67" cy="36" r="3.5" fill="#d9572b" />
    <path d="M17 58 Q50 68 83 58" stroke="#ffd98a" strokeWidth="3" fill="none" strokeDasharray="6 5" />
    <path d="M36 25 q-6 -7 0 -13 M52 24 q-6 -8 0 -15 M67 25 q-6 -7 0 -13" stroke="#b7a99a" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.7" />
  </>
)

/** La vache, de profil, une sonnette de vélo au cou. */
export const Vache = ({ sonnette = false }: { sonnette?: boolean }) => (
  <>
    <ellipse cx="52" cy="90" rx="38" ry="4.5" fill="#3a2414" opacity="0.2" />
    <path d="M34 62 V88 H42 V66 M74 62 V88 H82 V60" fill="#d9c7b4" />
    <path d="M26 60 V89 H35 V68 M66 62 V89 H75 V62" fill="#fffaf2" />
    <path d="M26 86 h9 v4 h-9 Z M66 86 h9 v4 h-9 Z M35 85 h7 v4 h-7 Z M75 85 h7 v4 h-7 Z" fill="#5b3320" />
    <path d="M24 38 Q26 30 40 31 H78 Q88 32 88 44 V58 Q86 70 74 70 H36 Q24 68 24 54 Z" fill="#fffaf2" />
    <path d="M46 31 Q44 46 56 46 Q68 46 66 31 Z M88 46 Q76 46 76 56 Q76 66 84 65 Q88 62 88 56 Z M30 62 Q36 54 44 61 Q46 68 38 70 Q31 69 30 62 Z" fill="#7a4526" />
    <path d="M58 69 q7 9 14 0 Z" fill="#f2a9a4" />
    <path d="M88 40 Q97 46 93 64" stroke="#d9c7b4" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M90 62 q6 5 1 12 q-6 -5 -1 -12 Z" fill="#7a4526" />
    <path d="M11 27 Q4 24 4 30 Q7 36 14 33 Z M34 27 Q42 24 42 30 Q38 36 31 33 Z" fill="#7a4526" />
    <path d="M13 23 Q9 15 14 12 Q15 19 19 21 Z M32 23 Q37 15 32 12 Q30 19 26 21 Z" fill="#e8cf9a" />
    <path d="M12 26 Q22 16 33 26 L32 44 Q31 56 22 56 Q13 56 12 44 Z" fill="#fffaf2" />
    <path d="M24 20 Q33 22 33 28 L32 40 Q25 38 24 20 Z" fill="#7a4526" />
    <ellipse cx="22" cy="50" rx="11" ry="8" fill="#f4bdb5" />
    <circle cx="18" cy="49" r="1.8" fill="#a85e58" />
    <circle cx="26" cy="49" r="1.8" fill="#a85e58" />
    <circle cx="17" cy="35" r="3" fill="#2b2118" />
    <circle cx="28" cy="35" r="3" fill="#2b2118" />
    <circle cx="18" cy="34" r="1" fill="#fff" />
    <circle cx="29" cy="34" r="1" fill="#fff" />
    {sonnette && (
      <>
        <path d="M22 58 Q32 64 38 54" stroke="#c8274f" strokeWidth="3" fill="none" />
        <circle cx="29" cy="66" r="7" fill="#d8dde6" stroke="#8a93a3" strokeWidth="1.4" />
        <path d="M25 63 q3 -3 6 -2" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </>
    )}
  </>
)

export const LePaysan = () => (
  <svg x="4" y="4" width="92" height="92" viewBox="4 4 92 92" style={{ borderRadius: 9 }}>
    <rect width="100" height="100" fill="#d6efd0" />
    <path d="M0 74 Q30 62 100 72 V100 H0 Z" fill="#8fbf68" />
    <Paysan x={50} y={150} h={80} />
  </svg>
)

export const Nez = () => <Detail vue={[435, 580, 220, 220]} />
export const Bouche = () => <Detail vue={[375, 660, 340, 340]} />
export const Oeil = () => <Detail vue={[260, 455, 230, 230]} />
export const Oreille = () => <Detail vue={[70, 580, 250, 250]} />

/** Une étiquette d'atelier, au bout de son fil. De (0, 0), le nœud. */
export const Etiquette = ({ mot }: { mot: string }) => (
  <g>
    <path d="M0 0 Q4 8 0 14" stroke="#8b5a34" strokeWidth="2" fill="none" />
    <path d="M-25 22 L-17 13 H25 V36 H-17 L-25 28 Z" fill="#fff4e0" stroke="#d9a03c" strokeWidth="1.8" />
    <text x="5" y="31" textAnchor="middle" fontSize="16" fontFamily="Amiri" fill="#26346f">
      {mot}
    </text>
  </g>
)
