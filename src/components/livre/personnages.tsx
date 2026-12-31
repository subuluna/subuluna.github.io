/**
 * Les personnages d'« Un an à Médine », mêmes proportions que les enfants des portes (`scenes/parts.tsx`) :
 * les pieds sur y = 0, la tête vers y = -136.
 */
import { illustration } from '../Illustration'
import type { ReactNode } from 'react'

/** Ceux qui parlent dans l'histoire, Saʿîd étant le professeur et Fayṣal son petit garçon ; « ensemble » : Yûsuf et Laylâ. */
export type Who = 'ibrahim' | 'yusuf' | 'layla' | 'jaddi' | 'abbas' | 'said' | 'faysal' | 'ali' | 'ensemble' | 'papa' | 'maman' | 'karim' | 'voisin' | 'marwan' | 'hamid' | 'hasan' | 'serveur' | 'zaynab' | 'dame'
export type Figure = Who | 'ahmad' | 'bilal' | 'homme' | 'yunus'
/** `coeur` : la main sur le cœur ; `bouche` : en porte-voix ; `offre` et `travers` : les deux mains du même côté, pour donner quelque chose. */
type Arm = 'bas' | 'tendu' | 'leve' | 'coeur' | 'bouche' | 'offre' | 'travers'
/** `calme` : les yeux fermés, il écoute. */
export type Face = 'sourire' | 'rire' | 'surpris' | 'endormi' | 'calme'

export interface Look {
  robe: string
  /** Vêtement long, jusqu'aux chevilles. */
  long?: boolean
  pants?: string
  /** Blouse ou gilet, ouvert sur le vêtement. */
  coat?: string
  coatLong?: boolean
  scarf?: string
  hair?: string
  /** Cheveux en bataille. */
  messy?: boolean
  curly?: boolean
  cap?: string
  beard?: string
  glasses?: boolean
  skin?: string
  stethoscope?: boolean
  backpack?: string
}

export const FIGURES: Record<Exclude<Figure, 'ensemble'>, Look> = {
  papa: { robe: '#6aa37c', pants: '#3a4a66', hair: '#3a2a1c', beard: '#3a2a1c', skin: '#eab48c' },
  jaddi: { robe: '#6f7d3f', long: true, cap: '#ffffff', beard: '#f1efe9', glasses: true, skin: '#eab48c' },
  ibrahim: { robe: '#f59e42', pants: '#6b4a2f', hair: '#2b2118', messy: true, skin: '#e8b088' },
  yusuf: { robe: '#4f9fd0', pants: '#3a4a66', hair: '#4a2f1c', messy: true, skin: '#f2c29b' },
  layla: { robe: '#a8527a', long: true, scarf: '#f7e3c4', skin: '#f2c29b' },
  hamid: { robe: '#8cc3e8', pants: '#46556e', coat: '#ffffff', coatLong: true, hair: '#2b2118', beard: '#3a2a20', stethoscope: true, skin: '#e0a77c' },
  abbas: { robe: '#fff6e6', long: true, coat: '#9c3b4a', cap: '#9c3b4a', beard: '#7a6a5c', skin: '#d79c72' },
  said: { robe: '#7fb0a4', long: true, hair: '#2b2118', beard: '#2b2118', skin: '#e0a77c' },
  ali: { robe: '#7c93b8', hair: '#2b2118', beard: '#2b2118', skin: '#d9a066' },
  faysal: { robe: '#e2b13f', pants: '#6b4a2f', hair: '#2b2118', curly: true, skin: '#bd7f55' },
  ahmad: { robe: '#4caf72', pants: '#3a4a66', hair: '#2b2118', backpack: '#e2674a', skin: '#e8b088' },
  bilal: { robe: '#f3ead9', long: true, cap: '#ffffff', beard: '#f1efe9', glasses: true, skin: '#a8724a' },
  maman: { robe: '#2f8f8c', long: true, scarf: '#fff4e0', skin: '#e0a77c' },
  dame: { robe: '#3c62a8', long: true, scarf: '#f7d5e3', skin: '#d79c72' },
  zaynab: { robe: '#5d4186', long: true, scarf: '#fff4e0', skin: '#c98d62' },
  voisin: { robe: '#a5683a', long: true, hair: '#2b2118', skin: '#d79c72' },
  hasan: { robe: '#4a7f8f', long: true, hair: '#2b2118', skin: '#d79c72' },
  marwan: { robe: '#e9e2f5', long: true, beard: '#ffffff', cap: '#ffffff', skin: '#c98d62' },
  serveur: { robe: '#fffaf0', hair: '#2b2118', skin: '#d79c72' },
  homme: { robe: '#ffffff', long: true, hair: '#2b2118', beard: '#3a2a20', skin: '#d79c72' },
  karim: { robe: '#d9483b', pants: '#46597a', hair: '#2b2118', curly: true, skin: '#bd7f55' },
  yunus: { robe: '#2f6d94', pants: '#6b4a2f', hair: '#2b2118', skin: '#bd7f55' },
}

const armPath: Record<Arm, [path: string, hand: [number, number]]> = {
  bas: ['M22 -98 Q38 -78 33 -60', [33, -55]],
  tendu: ['M21 -98 Q42 -90 60 -100', [66, -102]],
  leve: ['M22 -98 Q44 -112 42 -138', [42, -144]],
  coeur: ['M22 -98 Q46 -68 13 -82', [7, -85]],
  bouche: ['M22 -98 Q50 -96 28 -119', [23, -123]],
  offre: ['M22 -98 Q30 -74 42 -84', [47, -87]],
  travers: ['M20 -96 Q18 -70 -28 -80', [-35, -82]],
}

export function Personnage({ look, x = 0, y = 0, s = 1, flip = false, left = 'bas', right = 'bas', hold, holdLeft, face = 'sourire', still = false }: { look: Look; x?: number; y?: number; s?: number; flip?: boolean; left?: Arm; right?: Arm; /** Ce que tient la main droite, puis la gauche, dessiné autour de (0, 0). */ hold?: ReactNode; holdLeft?: ReactNode; face?: Face; /** Sans animation : portraits et images. */ still?: boolean }) {
  const { robe, long, pants = '#6b3f22', coat, coatLong, scarf, hair, messy, curly, cap, beard, glasses, skin = '#f2c29b', stethoscope, backpack } = look
  const hem = long ? -12 : -48
  const sleeve = coat && coatLong ? coat : robe
  const arm = (pose: Arm, held: ReactNode, mirror: boolean) => {
    const [path, [hx, hy]] = armPath[pose]
    return (
      <g transform={mirror ? 'scale(-1 1)' : undefined}>
        {sleeve === '#ffffff' && <path d={path} stroke="#e2d2b2" strokeWidth="15" fill="none" strokeLinecap="round" />}
        <path d={path} stroke={sleeve} strokeWidth="12" fill="none" strokeLinecap="round" />
        <circle cx={hx} cy={hy} r="6.5" fill={skin} />
        {held && <g transform={`translate(${hx} ${hy}) ${mirror ? 'scale(-1 1)' : ''}`}>{held}</g>}
      </g>
    )
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="2" rx="32" ry="6" fill="#000" opacity="0.13" />
      <g className={still ? undefined : 'breathe'}>
        {backpack && <rect x="-33" y="-114" width="66" height="54" rx="16" fill={backpack} />}
        {[-15, 3].map((leg) => (
          <g key={leg}>
            <rect x={leg} y={hem - 4} width="12" height={-hem + 2} rx="5" fill={long ? skin : pants} />
            <path d={`M${leg - 2} -2 h15`} stroke="#5b3a1e" strokeWidth="6" strokeLinecap="round" />
          </g>
        ))}
        {arm(left, holdLeft, true)}
        <path d={`M-22 ${hem} H22 q6 0 5 -6 Q27 -110 2 -118 h-4 Q-27 -110 -27 ${hem - 6} q-1 6 5 6 Z`} fill={robe} />
        {robe === '#ffffff' && <path d={`M-22 ${hem} H22 q6 0 5 -6 Q27 -110 2 -118 h-4 Q-27 -110 -27 ${hem - 6} q-1 6 5 6 Z`} fill="none" stroke="#e2d2b2" strokeWidth="2" />}
        {long && !scarf && <path d="M0 -112 V-82" stroke="#c9b184" strokeWidth="2" />}
        {coat && (
          <>
            <path d={`M-2 -118 Q-27 -110 -27 ${(coatLong ? -30 : -58) - 6} q-1 6 5 6 H-8 V-92 Z`} fill={coat} stroke={coat === '#ffffff' ? '#dfe6ea' : 'none'} strokeWidth="2" />
            <path d={`M2 -118 Q27 -110 27 ${(coatLong ? -30 : -58) - 6} q1 6 -5 6 H8 V-92 Z`} fill={coat} stroke={coat === '#ffffff' ? '#dfe6ea' : 'none'} strokeWidth="2" />
          </>
        )}
        {stethoscope && (
          <>
            <path d="M-11 -112 Q-14 -90 0 -86 Q14 -90 11 -112 M0 -86 V-76" stroke="#46556e" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="0" cy="-73" r="4.5" fill="#46556e" />
          </>
        )}
        {backpack && <path d="M-15 -114 Q-20 -90 -17 -68 M15 -114 Q20 -90 17 -68" stroke={backpack} strokeWidth="6" fill="none" strokeLinecap="round" />}
        {arm(right, hold, false)}
        {scarf && <path d="M-28 -134 a28 30 0 0 1 56 0 v16 q-28 24 -56 0 z" fill={scarf} />}
        {!scarf && <path d="M-7 -122 H7 V-113 Q0 -108 -7 -113 Z" fill={skin} />}
        <circle cx="0" cy="-136" r="20" fill={skin} />
        {!scarf && (
          <>
            <circle cx="-20" cy="-134" r="4" fill={skin} />
            <circle cx="20" cy="-134" r="4" fill={skin} />
          </>
        )}
        {beard && <path d="M-20 -138 Q-22 -109 0 -106 Q22 -109 20 -138 Q15 -127 7 -128 Q0 -131 -7 -128 Q-15 -127 -20 -138 Z" fill={beard} />}
        {scarf && <path d="M-22 -140 a22 23 0 0 1 44 0 q-22 -15 -44 0 z" fill={scarf} />}
        {hair && curly && <path d="M-21 -135 a7 7 0 0 1 -2 -12 a7.5 7.5 0 0 1 7 -11 a8 8 0 0 1 12 -6 a8 8 0 0 1 12 1 a8 8 0 0 1 11 8 a7.5 7.5 0 0 1 3 11 a6.5 6.5 0 0 1 -2 9 Q17 -146 8 -147 Q0 -143 -8 -147 Q-18 -146 -21 -135 Z" fill={hair} />}
        {hair && !messy && !curly && <path d="M-22 -138 q0 -22 22 -22 q22 0 22 22 q-8 -12 -20 -10 q-14 -2 -24 10 z" fill={hair} />}
        {hair && messy && <path d="M-22 -136 Q-27 -158 -12 -159 L-14 -167 L-3 -161 L2 -169 L7 -161 L17 -164 L14 -157 Q25 -152 22 -135 Q17 -148 8 -148 L4 -143 L-2 -149 L-7 -144 L-12 -148 Q-19 -146 -22 -136 Z" fill={hair} />}
        {cap && (
          <>
            <path d="M-21 -143 Q-21 -164 0 -164 Q21 -164 21 -143 Q0 -151 -21 -143 Z" fill={cap} stroke={cap === '#ffffff' ? '#e2d2b2' : 'none'} strokeWidth="1.6" />
            <path d="M-20 -147 Q0 -155 20 -147" stroke={cap === '#ffffff' ? '#e2d2b2' : '#ffd98a'} strokeWidth="2" fill="none" strokeDasharray="3 3" />
          </>
        )}
        <Visage face={face} still={still} beard={beard !== undefined} />
        {glasses && <path d="M-14 -135 a6.5 6.5 0 1 0 13 0 a6.5 6.5 0 1 0 -13 0 M1 -135 a6.5 6.5 0 1 0 13 0 a6.5 6.5 0 1 0 -13 0 M-1 -136 h2" stroke="#46556e" strokeWidth="1.8" fill="none" />}
      </g>
    </g>
  )
}

function Visage({ face, still, beard }: { face: Face; still: boolean; beard: boolean }) {
  const ink = '#2b2118'
  return (
    <>
      {face === 'endormi' ? (
        <>
          <path d="M-11 -135 q4 4 8 0" stroke={ink} strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <circle cx="7" cy="-136" r="2.8" fill={ink} />
          <path d="M2 -140 q5 -4 10 -1" stroke={ink} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </>
      ) : face === 'rire' ? (
        <path d="M-11 -134 q4 -5 8 0 M3 -134 q4 -5 8 0" stroke={ink} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      ) : face === 'calme' ? (
        <path d="M-11 -136 q4 4 8 0 M3 -136 q4 4 8 0" stroke={ink} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      ) : (
        <g className={still ? undefined : 'blink'}>
          <circle cx="-7" cy="-135" r="2.8" fill={ink} />
          <circle cx="7" cy="-135" r="2.8" fill={ink} />
        </g>
      )}
      <circle cx="-13" cy="-128" r="3.4" fill="#f2777a" opacity="0.45" />
      <circle cx="13" cy="-128" r="3.4" fill="#f2777a" opacity="0.45" />
      {face === 'rire' ? (
        <path d="M-7 -128 Q0 -115 7 -128 Z" fill="#7a2a2a" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
      ) : face === 'surpris' ? (
        <ellipse cx="0" cy="-123" rx="3.4" ry="4.4" fill="#7a2a2a" />
      ) : face === 'endormi' ? (
        <path d="M-4 -124 q4 -2 8 0" stroke={ink} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      ) : beard && face !== 'calme' ? (
        <path d="M-6 -124 q6 8 12 0 Z" fill="#fff" stroke="#c98a72" strokeWidth="1.4" strokeLinejoin="round" />
      ) : (
        <path d="M-6 -126 q6 6 12 0" stroke={ink} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      )}
    </>
  )
}

/** Quelqu'un, de la tête à la taille, sur 100 × 100 ; `children` passe derrière. */
export const Buste = ({ look, face, children, devant }: { look: Look; face?: Face; children?: ReactNode; devant?: ReactNode }) => (
  <>
    {children}
    <Personnage look={look} x={50} y={138} s={0.8} face={face} still />
    {devant}
  </>
)

/** Quelqu'un vu de dos : robe longue, calotte blanche. `left` : le bras gauche, quand il ne pend pas. */
export const DeDos = ({ look: { robe, skin = '#f2c29b', beard = '#f1efe9' }, x = 0, y = 0, s = 1, left = 'bas' }: { look: Look; x?: number; y?: number; s?: number; left?: Arm }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="2" rx="32" ry="6" fill="#000" opacity="0.13" />
    <path d="M-17 -2 h15 M2 -2 h15" stroke="#5b3a1e" strokeWidth="6" strokeLinecap="round" />
    {[-1, 1].map((side) => {
      const [path, [hx, hy]] = armPath[side < 0 ? left : 'bas']
      return (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d={path} stroke={robe} strokeWidth="12" fill="none" strokeLinecap="round" />
          <circle cx={hx} cy={hy} r="6.5" fill={skin} />
        </g>
      )
    })}
    <path d="M-22 -12 H22 q6 0 5 -6 Q27 -110 2 -118 h-4 Q-27 -110 -27 -18 q-1 6 5 6 Z" fill={robe} />
    <path d="M0 -108 V-20 M-12 -40 Q-14 -28 -13 -16 M12 -40 Q14 -28 13 -16" stroke="#dcc9a2" strokeWidth="2" fill="none" strokeLinecap="round" />
    <TeteDeDos skin={skin} hair={beard} />
  </g>
)

export const TeteDeDos = ({ skin, hair }: { skin: string; hair: string }) => (
  <>
    <path d="M-8 -122 H8 V-112 Q0 -106 -8 -112 Z" fill={skin} />
    <circle cx="0" cy="-136" r="20" fill={skin} />
    <circle cx="-20" cy="-134" r="4" fill={skin} />
    <circle cx="20" cy="-134" r="4" fill={skin} />
    <path d="M-19.5 -142 V-131 Q-16 -119 0 -118 Q16 -119 19.5 -131 V-142 Z" fill={hair} />
    <path d="M-21 -139 Q-22 -164 0 -164 Q22 -164 21 -139 Q0 -131 -21 -139 Z" fill="#fff" stroke="#e2d2b2" strokeWidth="1.6" />
    <path d="M-20 -143 Q0 -135.5 20 -143" stroke="#e2d2b2" strokeWidth="2" fill="none" strokeDasharray="3 3" />
  </>
)

/* ---------- Ce que l'on tient ---------- */

export const Sacoche = () => (
  <>
    <path d="M-7 4 q0 -8 7 -8 q7 0 7 8" stroke="#6e3a1a" strokeWidth="3.4" fill="none" />
    <rect x="-17" y="4" width="34" height="24" rx="5" fill="#8a4b22" />
    <path d="M-17 14 H17" stroke="#6e3a1a" strokeWidth="2.4" />
    <path d="M-3 9 h6 v9 h-6 z" fill="#ffd166" />
  </>
)
export const Carnet = () => (
  <g transform="rotate(-12)">
    <rect x="-14" y="-20" width="28" height="34" rx="3" fill="#0ea5a4" />
    <rect x="-10" y="-17" width="22" height="28" rx="1.5" fill="#fff" />
    <path d="M-6 -10 H8 M-6 -4 H8 M-6 2 H4" stroke="#8cc3e8" strokeWidth="2" strokeLinecap="round" />
  </g>
)
export const Livres = () => (
  <g transform="rotate(-8)">
    <rect x="-16" y="-8" width="32" height="8" rx="2" fill="#0ea5a4" />
    <rect x="-13" y="-16" width="28" height="8" rx="2" fill="#ffd166" />
    <rect x="-15" y="0" width="30" height="8" rx="2" fill="#e2674a" />
  </g>
)
export const Rouleau = () => (
  <g transform="rotate(14)">
    <rect x="-8" y="-32" width="16" height="52" rx="8" fill="#0ea5a4" />
    <ellipse cx="0" cy="-30" rx="8" ry="4" fill="#cdeff0" />
    <path d="M-8 -14 H8 M-8 0 H8" stroke="#ffd166" strokeWidth="3" />
  </g>
)

/* ---------- Portraits ---------- */

const FOND: Record<Who | 'yunus', string> = { maman: '#d3eceb', dame: '#dbe4f7', zaynab: '#e6dcf3', voisin: '#f0dcc6', hasan: '#d6e8ed', marwan: '#ece6f6', serveur: '#fdebd0', hamid: '#dcecf7', papa: '#dcefd9', jaddi: '#e8e6c8', abbas: '#f3dcc4', said: '#d9ebe4', faysal: '#fdebb8', ali: '#dbe4f2', ibrahim: '#ffe0bd', yusuf: '#cfe8f7', layla: '#f7d5e3', ensemble: '#d8f0df', karim: '#ffe7a3', yunus: '#c9d3ee' }

/** L'illustration de ceux dont le nom n'est pas celui du fichier. */
const TETES: Partial<Record<Figure, string>> = { jaddi: 'grandpere', abbas: 'portrait-marchand', said: 'portrait-pere', faysal: 'portrait-boucle', maman: 'portrait-mere', dame: 'portrait-maman', zaynab: 'portrait-fille', voisin: 'portrait-commercant', hasan: 'portrait-hasan', marwan: 'portrait-marwan', serveur: 'portrait-patron', ali: 'portrait-ali' }

/** La tête d'un personnage, dans un rond, devant sa réplique. */
export function Portrait({ who, face, className = 'size-14' }: { who: Who | 'yunus'; face?: Face; className?: string }) {
  const portraits = who === 'ensemble' ? ['yusuf', 'layla'] : [(TETES[who] ?? who)]
  const photos = portraits.map(illustration)
  return (
    <svg viewBox="-36 -170 72 72" aria-hidden className={`shrink-0 rounded-full ${className}`}>
      <rect x="-36" y="-170" width="72" height="72" fill={FOND[who]} />
      {!face && photos.every(Boolean) ? (
        photos.map((src, i) => {
          const duo = who === 'ensemble'
          const size = duo ? 73 : TETES[who]?.startsWith('portrait-') ? 66 : who === 'papa' ? 170 : who === 'jaddi' ? 147 : who === 'ibrahim' || who === 'yunus' ? 142 : 116
          const center = duo ? (i ? 18 : -18) : who === 'papa' ? 31 : who === 'jaddi' ? 16 : 0
          return <image key={portraits[i]} href={src} x={center - size / 2} y={duo ? -155 : -168} width={size} height={size} />
        })
      ) : who === 'ali' && illustration('famille') ? (
        <svg x="-36" y="-170" width="72" height="72" viewBox="188 0 194 194">
          <image href={illustration('famille')} width="720" height="720" />
        </svg>
      ) : who === 'ensemble' ? (
        <>
          <Personnage look={FIGURES.yusuf} x={-14} y={-28} s={0.8} face={face} still />
          <Personnage look={FIGURES.layla} x={15} y={-22} s={0.8} face={face} still />
        </>
      ) : (
        <Personnage look={FIGURES[who]} face={face} still />
      )}
    </svg>
  )
}
