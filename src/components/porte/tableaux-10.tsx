/**
 * Les grands dessins de la porte 10 : ce que rappellent les trois ponts, le retour dessiné par Karîm, les coussins de la couverture, la feuille blanche.
 * Les mots sont des coussins, donc des pierres ; l'alif est la règle en bois de Yûsuf, debout ou couchée. Une lettre qui se tait est bleue, comme dans la page.
 * Le coin en haut à gauche des six dessins reste sans rien d'important : la page y pose son haut-parleur.
 */
import type { ReactNode } from 'react'
import { Chat, Pose } from '../livre/objets'
import { FIGURES, Personnage } from '../livre/personnages'
import { ChatRond, TeteChat } from './images-10'
import { Chambre, Eclat, Trait } from './pieces'
import { AneCrayon, Crayon, PAPIER, TONS } from './tableaux-04'
import { Adulte, Goutte } from './tableaux-05'
import { Dodo, Lampe, Nuit } from './tableaux-06'
import { Casquette, Enfant, OH, RIT } from './tableaux-08'
import { GhalibCrayon, SurLAne, YunusDebout } from './tableaux-09'

const MUET = '#2a8ac6'

/** Un coussin posé à plat autour de (0, 0), large de 110, et le mot qu'il porte. */
const Coussin = ({ x, y, s = 1, ton, bord, children }: { x: number; y: number; s?: number; ton: string; bord: string; children?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50 -17 Q-58 -27 -46 -23 Q0 -31 46 -23 Q58 -27 52 -16 Q60 1 53 17 Q59 28 47 24 Q0 33 -47 24 Q-59 28 -53 17 Q-60 1 -50 -17 Z" fill={ton} stroke={bord} strokeWidth="3" strokeLinejoin="round" />
    <path d="M-40 -15 Q0 -22 40 -15" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.5" />
    {children && (
      <Trait x={0} y={10} size={30}>
        {children}
      </Trait>
    )}
  </g>
)

/** La règle en bois, longue de `l`, couchée de (0, 0) vers la droite. */
const Regle = ({ l }: { l: number }) => (
  <>
    <path d={`M0 0 H${l} V20 H0 Z`} fill="#ecc27a" stroke="#a8702f" strokeWidth="2.6" strokeLinejoin="round" />
    <path d={Array.from({ length: Math.floor((l - 8) / 8) }, (_, i) => `M${8 + i * 8} 0 v${i % 5 === 4 ? 9 : 5}`).join(' ')} stroke="#a8702f" strokeWidth="1.7" />
  </>
)

/** De l'eau, de `y` jusqu'à `bas`, d'un bord de la carte à l'autre. */
const Eau = ({ y, bas, vagues = false }: { y: number; bas: number; vagues?: boolean }) => (
  <>
    <path data-plein d={`M-200 ${y} q40 -9 80 0${' t80 0'.repeat(8)} V${bas} H-200 Z`} fill="#5fb2de" />
    {vagues && <path d={Array.from({ length: 11 }, (_, i) => `M${-148 + i * 56} ${y + (i % 2 ? 24 : 40)} q6 -6 12 0 t12 0`).join(' ')} stroke="#d3edf9" strokeWidth="3.4" fill="none" strokeLinecap="round" />}
  </>
)

/** Un son écrit dans le dessin. */
const Son = ({ x, y, size, children }: { x: number; y: number; size: number; children: string }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontFamily="var(--font-display)" fontWeight="600" fill="#f97316">
    {children}
  </text>
)

const VERT = { ton: '#7cc98a', bord: '#3f9a5c' }
const ROSE = { ton: '#f59bbd', bord: '#d0588a' }
const JAUNE = { ton: '#ffd56b', bord: '#dd9f22' }
const MAUVE = { ton: '#b9a0dd', bord: '#7f62b0' }
const ORANGE = { ton: '#ffae72', bord: '#dd7330' }

/* ---------- Le pont et ce qu'il rappelle (320 × 240) ---------- */

/** La règle debout dit « a » ; elle tombe, et ne dit plus rien. */
const RegleCouchee = () => (
  <>
    <Eau y={186} bas={240} vagues />
    <Coussin x={272} y={186} {...VERT} />
    <Coussin x={48} y={186} {...ROSE} />
    <g opacity="0.62">
      <g transform="translate(222 160) rotate(-90)">
        <Regle l={128} />
      </g>
    </g>
    <Trait x={232} y={142} size={150}>
      ا
    </Trait>
    <Son x={264} y={64} size={46}>
      a
    </Son>
    <Son x={290} y={42} size={32}>
      a
    </Son>
    <path d="M204 44 Q132 46 104 118" stroke="#f97316" strokeWidth="6" strokeDasharray="12 9" fill="none" strokeLinecap="round" />
    <path d="M94 98 L103 122 L122 106" stroke="#f97316" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(80 158)">
      <Regle l={160} />
    </g>
    <g transform="translate(160 168) rotate(-90)">
      <Trait x={0} y={42} size={128} fill={MUET}>
        ا
      </Trait>
    </g>
  </>
)

/** Couché en boule, sans sa queue : elle se dessine à part. (0, 0) est sous son ventre. */
const ChatSansQueue = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y}) scale(-1 1)`}>
    <path d="M-34 0 Q-38 -36 0 -38 Q38 -38 39 -12 Q39 0 28 0 Z" fill="#f0a04b" />
    <path d="M2 -37 q4 8 1 15 M14 -36 q5 9 2 15 M25 -31 q5 8 2 13" stroke="#c9752a" strokeWidth="3.4" fill="none" strokeLinecap="round" />
  </g>
)

/** En haut, la queue traverse le passage ; en bas, elle est rentrée, et la règle est posée. */
const ChatLong = () => (
  <>
    <path data-plein d="M-200 0 H520 V119 H-200 Z" fill="#fff" opacity="0.45" />
    <Eau y={92} bas={119} />
    <Coussin x={252} y={86} s={0.92} {...JAUNE} />
    <Coussin x={48} y={86} s={0.92} {...MAUVE} />
    <path d="M222 66 Q188 74 160 62 T96 64" stroke="#e08a35" strokeWidth="11" fill="none" strokeLinecap="round" />
    <path d="M116 63 l4 -6 M140 60 l3 7 M164 63 l5 -7 M190 70 l3 6" stroke="#c9752a" strokeWidth="4" strokeLinecap="round" />
    <ChatSansQueue x={252} y={74} />
    <TeteChat x={272} y={72} s={0.66} yeux="fermes" />
    {['f', 'î', 'î', 'î'].map((lettre, i) => (
      <Son key={i} x={92 + i * 24} y={48} size={40}>
        {lettre}
      </Son>
    ))}
    <Eau y={212} bas={240} />
    <Coussin x={252} y={206} s={0.92} {...JAUNE} />
    <Coussin x={48} y={206} s={0.92} {...MAUVE} />
    <g transform="translate(80 180)">
      <Regle l={140} />
    </g>
    <ChatRond x={252} y={194} flip yeux="ouverts" />
    <Son x={186} y={170} size={34}>
      fi
    </Son>
    <g transform="translate(48 194) scale(0.62)">
      <path d="M-34 -48 H34 V0 H-34 Z" fill="#f7e3c4" />
      <path d="M-40 -58 H40 V-46 H-40 Z M-36 -67 h12 v9 h-12 z M-6 -67 h12 v9 h-12 z M24 -67 h12 v9 h-12 z" fill="#d98a52" />
      <path d="M-10 0 V-20 a10 10 0 0 1 20 0 V0 Z" fill="#b8652d" />
      <path d="M-28 -24 v-8 a5 5 0 0 1 10 0 v8 Z M18 -24 v-8 a5 5 0 0 1 10 0 v8 Z" fill="#bfe6f7" stroke="#0ea5a4" strokeWidth="2" />
    </g>
  </>
)

/** Le parasol de la porte 7, planté au bout de la deuxième règle. */
const DeuxRegles = () => (
  <>
    <circle cx="282" cy="36" r="25" fill="#ffd166" />
    <path d="M282 74 v9 M244 36 h-9 M255 63 l-7 7 M255 9 l-7 -7 M309 63 l7 7 M309 9 l7 -7" stroke="#f59e0b" strokeWidth="5.4" strokeLinecap="round" />
    <Eau y={188} bas={240} vagues />
    <Coussin x={272} y={186} {...VERT} />
    <Coussin x={48} y={186} {...ORANGE} />
    <Trait x={38} y={176} size={68}>
      شّ
    </Trait>
    <g transform="translate(84 148)">
      <Regle l={152} />
    </g>
    <g transform="translate(160 158) rotate(-90)">
      <Trait x={0} y={42} size={128} fill={MUET}>
        ا
      </Trait>
    </g>
    <path d="M206 176 L212 118" stroke="#8a5a33" strokeWidth="4.6" strokeLinecap="round" />
    <path d="M168 122 Q180 88 216 90 Q250 96 254 130 Q234 118 212 118 Q188 114 168 122 Z" fill="#e2453a" />
    <path d="M192 97 Q188 106 188 117 M216 90 Q212 102 212 118 M236 101 Q236 110 234 121" stroke="#fff" strokeWidth="5" fill="none" opacity="0.85" />
    <g transform="translate(78 174)">
      <Regle l={164} />
    </g>
    <g transform="translate(160 184) rotate(-90)">
      <Trait x={-7} y={36} size={76} fill={MUET}>
        ل
      </Trait>
    </g>
    <path d="M270 150 Q246 56 160 54 Q96 54 66 92" stroke="#f97316" strokeWidth="6" strokeDasharray="12 9" fill="none" strokeLinecap="round" />
    <path d="M60 70 L62 96 L86 88" stroke="#f97316" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Son x={290} y={146} size={42}>
      a
    </Son>
  </>
)

export const MEMOS_10 = { regle: RegleCouchee, chatlong: ChatLong, deuxregles: DeuxRegles } satisfies Record<string, () => ReactNode>

/* ---------- Le retour, par Karîm (400 × 300) : crayon sur papier bleu nuit ---------- */

const Etoiles = ({ places }: { places: [x: number, y: number, r: number][] }) => places.map(([x, y, r]) => <Eclat key={`${x}-${y}`} x={x} y={y} r={r} />)

const Lune = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <>
    <circle cx={x} cy={y} r={r * 1.7} fill="#ffe7a3" opacity="0.14" />
    <Crayon d={`M${x} ${y - r} a${r} ${r} 0 1 1 -0.1 0 Z`} ton="jaune" w={3.8} plein />
  </>
)

/** Ils marchent vers la gauche, Yûnus devant, Karîm derrière. */
const EN_FILE = ['zaynab', 'tariq', 'aisha'] as const

/** L'arbre, la cabane où tout est éteint, et sept petites silhouettes qui s'en vont. */
const LuneArbre = () => (
  <Nuit>
    <Etoiles
      places={[
        [128, 40, 5],
        [34, 118, 5],
        [92, 150, 4],
        [370, 62, 5],
      ]}
    />
    <Lune x={262} y={42} r={31} />
    <path d="M-6 236 Q200 222 406 238 V306 H-6 Z" fill="#142a38" />
    <path d="M240 246 Q256 196 248 150 H298 Q290 200 310 246 Z" fill="#33262b" />
    <path d="M212 190 Q152 192 156 150 Q132 118 168 100 Q176 78 214 84 Q262 66 300 84 Q346 78 352 114 Q380 134 358 160 Q356 194 304 190 Z" fill="#173830" />
    <path d="M172 134 q9 -11 18 -1 M322 108 q9 -11 18 -1 M226 100 q9 -11 18 -1 M330 158 q9 -11 18 -1 M196 172 q9 -11 18 -1" stroke="#28594a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M216 178 V134 H308 V178 Z" fill="#3f2f2c" />
    <path d="M204 138 L262 98 L320 138 Z" fill="#3b2a3a" />
    <path d="M216 150 H308 M216 164 H308" stroke="#33262b" strokeWidth="2.4" />
    <path d="M248 144 H276 V170 H248 Z" fill="#1b2a4e" stroke="#2a1d1a" strokeWidth="4" strokeLinejoin="round" />
    <path d="M196 178 H328 V187 H196 Z" fill="#33262b" />
    <circle cx="42" cy="254" r="40" fill="#ffe08a" opacity="0.18" />
    <YunusDebout x={68} y={286} s={0.42} bras="M-16 -98 L-42 -84 M16 -98 L30 -60" jambes="M-10 -46 L-20 -4 h-9 M10 -46 L16 -4 h-9" />
    <g transform="translate(50 251) scale(0.42)">
      <Lampe />
    </g>
    {EN_FILE.map((ami, i) => (
      <Enfant key={ami} ami={ami} x={110 + i * 38} y={286 - (i % 2) * 3} s={0.46} regard={[-3, 0]} />
    ))}
    <GhalibCrayon x={226} y={284} s={0.46} bouche="M-7 7 Q0 14 7 7" />
    <Enfant ami="karim" x={264} y={286} s={0.46} regard={[-3, 0]} />
    <AneCrayon x={322} y={288} s={0.62} flanc={<SurLAne />} />
  </Nuit>
)

/** Devant, la lanterne ; derrière, des secrets. */
const YunusDevant = () => (
  <Nuit>
    <Etoiles
      places={[
        [128, 34, 5],
        [230, 26, 5],
        [320, 48, 4],
        [24, 116, 4],
      ]}
    />
    <Lune x={366} y={38} r={20} />
    <path d="M-6 244 Q200 230 406 246 V306 H-6 Z" fill="#142a38" />
    <circle cx="62" cy="206" r="96" fill="#ffe08a" opacity="0.16" />
    <circle cx="62" cy="206" r="62" fill="#ffe08a" opacity="0.2" />
    <Enfant ami="aisha" x={272} y={262} s={0.82} regard={[4, 0]} bouche={OH} />
    <GhalibCrayon x={328} y={264} s={0.82} bras="M-13 -58 L-33 -72 M13 -58 L30 -40" />
    <Enfant ami="zaynab" x={224} y={284} s={0.88} regard={[4, 1]} bras="M-13 -58 L-30 -40 M13 -58 L22 -74" bouche="M-4 10 h9" />
    <Enfant ami="tariq" x={300} y={288} s={0.88} regard={[-4, 1]} bras="M-13 -58 L-22 -74 M13 -58 L30 -40" bouche={RIT} />
    <Enfant ami="karim" x={366} y={290} s={0.88} rit bouche={RIT} />
    <path d="M250 176 q7 6 0 13 M259 170 q11 11 0 24 M268 178 q5 5 0 10" stroke="#a9c8ea" strokeWidth="3.6" fill="none" strokeLinecap="round" />
    <path d="M342 158 l4 -11 M354 160 l9 -8" stroke="#ffd98a" strokeWidth="3.8" strokeLinecap="round" />
    <YunusDebout x={138} y={292} s={1.24} bras="M-16 -98 L-54 -92 M16 -98 L32 -58" jambes="M-10 -46 L-22 -4 h-9 M10 -46 L18 -4 h-9" />
    <g transform="translate(70 176) scale(1.16)">
      <Lampe />
    </g>
  </Nuit>
)

/** Un pont en bois, une file bien droite, et une paire d'oreilles dans l'eau. */
const SixPont = () => (
  <Nuit>
    <Etoiles
      places={[
        [124, 30, 5],
        [212, 44, 4],
        [22, 126, 4],
        [292, 26, 5],
      ]}
    />
    <Lune x={362} y={44} r={24} />
    <path d="M0 210 Q50 202 100 210 T200 210 T300 210 T400 210 V300 H0 Z" fill="#2c5c8f" />
    <path d="M-6 180 Q22 182 36 210 Q48 246 20 306 H-6 Z M406 180 Q378 182 364 210 Q352 246 380 306 H406 Z" fill="#17372f" />
    <path d="M-8 150 Q200 92 408 150 M44 137 V178 M108 124 V166 M172 118 V160 M236 118 V160 M300 124 V166 M364 139 V180" stroke="#6b4a34" strokeWidth="7" fill="none" strokeLinecap="round" />
    <YunusDebout x={56} y={186} s={0.5} bras="M-16 -98 L-44 -84 M16 -98 L30 -60" jambes="M-10 -46 L-20 -4 h-9 M10 -46 L16 -4 h-9" />
    <circle cx="33" cy="156" r="30" fill="#ffe08a" opacity="0.24" />
    <g transform="translate(34 144) scale(0.5)">
      <Lampe />
    </g>
    {EN_FILE.map((ami, i) => (
      <Enfant key={ami} ami={ami} x={118 + i * 54} y={[177, 172, 172][i]!} s={0.68} regard={[-3, 0]} />
    ))}
    <GhalibCrayon x={280} y={177} s={0.68} bras="M-13 -58 L-31 -78 M13 -58 L31 -78" />
    <Enfant ami="karim" x={334} y={186} s={0.68} regard={[-4, 5]} bouche={OH} bras="M-13 -58 L-34 -46 M13 -58 L31 -80" />
    <path d="M-8 188 Q200 142 408 188 L408 206 Q200 160 -8 206 Z" fill="#8a5a38" />
    <path d={Array.from({ length: 13 }, (_, i) => `M${16 + i * 31} ${(181 - 21 * (1 - ((i - 6) / 6.4) ** 2)).toFixed(1)} v17`).join(' ')} stroke="#5f3f26" strokeWidth="2.8" />
    <AneCrayon x={226} y={322} s={1.32} bouche={<Crayon d="M9 46 q3 -4 5 0 q3 4 6 -1" w={1.8} />} flanc={<SurLAne />} />
    <path d="M118 266 Q136 256 154 266 T190 266 T226 266 T262 266 T298 266 V306 H118 Z" fill="#2c5c8f" />
    <path d="M134 274 q6 -6 12 0 t12 0 M268 280 q6 -6 12 0 t12 0 M196 288 q6 -6 12 0 t12 0 M62 248 q6 -6 12 0 t12 0 M314 238 q6 -6 12 0 t12 0" stroke="#8cc3e8" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M148 226 l-10 -9 M292 236 l11 -8 M158 210 l-5 -10" stroke="#cbe9f8" strokeWidth="4" strokeLinecap="round" />
  </Nuit>
)

/** La maison, enfin ; et une flaque qui avance. */
const AneMouille = () => (
  <Nuit>
    <Etoiles
      places={[
        [30, 120, 4],
        [172, 70, 5],
      ]}
    />
    <Lune x={134} y={42} r={22} />
    <path d="M-6 248 Q200 236 406 248 V306 H-6 Z" fill="#142a38" />
    <Crayon d="M214 112 H384 V254 H214 Z" ton="orange" w={4.4} plein="jaune" />
    <Crayon d="M196 114 L299 36 L402 114 Z" ton="rouge" w={4.4} plein />
    <path d="M232 138 H262 V168 H232 Z M336 138 H366 V168 H336 Z" fill="#fff3c4" stroke={TONS.bleu} strokeWidth="4" strokeLinejoin="round" />
    <path d="M247 138 V168 M232 153 H262 M351 138 V168 M336 153 H366" stroke={TONS.bleu} strokeWidth="3" />
    <Crayon d="M276 254 V178 Q276 160 299 160 Q322 160 322 178 V254 Z" ton="bleu" w={4} plein />
    <circle cx="314" cy="210" r="3.4" fill={TONS.jaune} />
    <Enfant ami="zaynab" x={222} y={280} s={0.68} bras="M-13 -58 L-31 -82 M13 -58 L31 -82" bouche={RIT} rit />
    <Enfant ami="tariq" x={262} y={288} s={0.68} bouche={RIT} />
    <Enfant ami="aisha" x={300} y={282} s={0.68} bras="M-13 -58 L-31 -82 M13 -58 L31 -82" bouche={RIT} rit />
    <GhalibCrayon x={336} y={289} s={0.68} />
    <Enfant ami="karim" x={374} y={282} s={0.68} bras="M-13 -58 L-31 -82 M13 -58 L28 -40" regard={[-4, 0]} bouche={RIT} />
    <ellipse cx="98" cy="288" rx="84" ry="9" fill="#3d7fb4" />
    <AneCrayon x={96} y={286} s={1.42} flip flanc={<SurLAne />} bouche={<Crayon d="M10 47 Q15 44 20 45" w={1.8} />} />
    <Goutte x={70} y={262} s={1.1} />
    <Goutte x={94} y={272} s={1} />
    <Goutte x={118} y={262} s={1.2} />
    <Goutte x={164} y={236} s={1.1} />
    <Goutte x={150} y={258} s={0.9} />
    <Goutte x={42} y={250} s={0.9} />
    <path d="M30 226 q-9 -2 -12 -9 M28 208 q-9 0 -13 -6 M178 172 q9 -3 11 -10" stroke="#8cc3e8" strokeWidth="3.8" fill="none" strokeLinecap="round" />
  </Nuit>
)

/** Une chaussure pleine de boue, la pointe à gauche. */
const Soulier = ({ x, y, ton, flip = false }: { x: number; y: number; ton: 'rouge' | 'bleu' | 'vert' | 'orange' | 'rose' | 'brun'; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <Crayon d="M-13 0 Q-15 -7 -4 -9 L2 -17 H12 V0 Z" ton={ton} w={2.6} plein />
    <path d="M-16 1 Q-13 -5 -7 -3 Q-2 -7 3 -2 Q9 -6 13 -1 L14 3 H-15 Z" fill="#6b4a34" />
  </g>
)

/** Une porte allumée, une mère qui baisse les yeux, et six paires de chaussures. */
const MereDevant = () => (
  <Nuit>
    <path d="M0 0 H400 V262 H0 Z" fill="#7d6248" />
    <path d="M0 52 H400 M0 104 H400 M0 156 H400 M0 208 H400 M58 0 V52 M340 0 V52 M26 52 V104 M372 52 V104 M58 104 V156 M340 104 V156 M26 156 V208 M372 156 V208" stroke="#5f4a36" strokeWidth="3" />
    <path d="M106 262 V96 Q106 14 200 14 Q294 14 294 96 V262 Z" fill="#ffe08a" stroke="#2f5f86" strokeWidth="12" />
    <Crayon d="M294 262 V84 L342 66 V278 Z" ton="bleu" w={4} plein />
    <circle cx="331" cy="180" r="3.6" fill={TONS.jaune} />
    <path d="M0 262 H400 V300 H0 Z" fill="#59606e" />
    <path d="M0 262 H400" stroke="#737b8b" strokeWidth="5" />
    <Adulte x={200} y={264} s={1.4} habit="turquoise" foulard="orange" regard={3} bouche="M-6 -114 H6" bras="M-17 -94 L-27 -74 L8 -66 M17 -94 L27 -72 L-6 -62" mains={[[11, -66], [-9, -61]]} />
    <Enfant ami="karim" x={66} y={272} s={1.02} regard={[3, 2]} bouche="M-6 11 Q0 7 6 11" bras="M-13 -58 L-20 -36 M13 -58 L20 -36" />
    <YunusDebout x={366} y={272} s={0.76} bras="M-16 -98 L-26 -58 M16 -98 L30 -58" bouche="M-6 -119 Q0 -123 6 -119" />
    {(['rouge', 'vert', 'orange', 'rose', 'bleu', 'brun'] as const).map((ton, i) => (
      <g key={ton}>
        <Soulier x={104 + i * 40} y={288 + (i % 2) * 3} ton={ton} />
        <Soulier x={118 + i * 40} y={291 + (i % 2) * 3} ton={ton} />
      </g>
    ))}
    {/* L'âne n'a pas de chaussures : il a laissé une flaque. */}
    <ellipse cx="364" cy="290" rx="30" ry="6" fill="#3d7fb4" />
    <path d="M350 289 q5 -3 10 0" stroke="#a9d6ef" strokeWidth="2.6" fill="none" strokeLinecap="round" />
  </Nuit>
)

/** Il a gardé la casquette. Le lit est un peu court. */
const AneLit = () => (
  <Nuit>
    <path d="M0 0 H400 V240 H0 Z" fill="#33477c" />
    <path d="M0 240 H400 V300 H0 Z" fill="#26304f" />
    <path d="M248 16 H350 V104 H248 Z" fill="#1b2a4e" stroke="#8a5a38" strokeWidth="7" strokeLinejoin="round" />
    <Lune x={318} y={48} r={17} />
    <Etoiles
      places={[
        [270, 38, 4],
        [274, 82, 4],
      ]}
    />
    <path d="M299 16 V104 M248 62 H350" stroke="#8a5a38" strokeWidth="4.6" />
    <Crayon d="M26 118 Q26 104 38 104 Q50 104 50 118 V252 H26 Z M362 168 Q362 156 373 156 Q384 156 384 168 V252 H362 Z" ton="brun" w={4} plein />
    <Crayon d="M46 214 H366 V234 H46 Z" ton="brun" w={3.6} plein />
    <path d="M48 192 H366 V216 H48 Z" fill={PAPIER} stroke={TONS.gris} strokeWidth="3" />
    <Crayon d="M52 196 Q46 166 74 168 H168 Q188 170 184 198 Z" ton="gris" w={3.4} vide />
    {/* Les pattes dépassent. */}
    <Crayon d="M352 178 L390 168 L394 182 L356 194 Z M348 194 L392 192 L392 206 L350 208 Z" ton="gris" w={3.4} plein />
    <Crayon d="M390 166 l5 17 M393 191 v16" w={7} />
    <Crayon d="M160 214 Q152 152 200 138 Q258 118 312 146 Q350 160 362 214 Z" ton="turquoise" w={4} plein />
    <Crayon d="M160 214 Q153 166 184 146 Q206 166 200 214 Z" ton="bleu" w={3.4} vide />
    <path d="M236 160 q9 -7 18 0 M282 158 q9 -7 18 0 M256 186 q9 -7 18 0 M306 188 q9 -7 18 0 M218 192 q9 -7 18 0" stroke={TONS.jaune} strokeWidth="4" fill="none" strokeLinecap="round" />
    <g transform="translate(28 -72)">
      <Crayon d="M118 206 Q142 158 160 168 Q160 194 134 216 Z" ton="gris" w={3.6} plein />
      <Crayon d="M142 210 Q112 202 92 224 L54 252 Q40 268 58 278 Q82 284 106 268 Q140 264 150 240 Z" ton="gris" w={4} plein />
      <Crayon d="M104 210 Q82 170 98 158 Q118 172 122 206 Z" ton="gris" w={3.6} plein />
      <path d="M102 200 Q92 176 98 168 Q110 180 113 202 Z" fill={TONS.rose} opacity="0.85" />
      <path d="M58 278 Q40 268 54 252 L66 244 Q80 254 76 276 Q66 280 58 278 Z" fill={PAPIER} opacity="0.75" />
      <circle cx="56" cy="262" r="2.4" fill={TONS.noir} />
      <path d="M88 238 q8 8 17 0" stroke={TONS.noir} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M62 274 q9 3 16 -3" stroke={TONS.noir} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Casquette x={118} y={212} s={0.74} tilt={-20} />
    </g>
    <Dodo x={92} y={92} s={0.94} />
    {/* Le tapis, et celui qui y dort. */}
    <Crayon d="M96 268 H336 L352 298 H80 Z" ton="orange" w={3.6} plein="rouge" />
    <Enfant ami="karim" x={302} y={282} s={0.94} tilt={-90} rit bouche="M-5 9 q5 3 9 0" bras="M-13 -58 L-22 -72 M13 -58 L20 -40" jambes="M-8 -28 L-9 -4 M8 -28 L10 -4" />
    <Dodo x={158} y={266} s={0.62} />
  </Nuit>
)

export const PHOTOS_10 = { lunearbre: LuneArbre, yunusdevant: YunusDevant, sixpont: SixPont, anemouille: AneMouille, meredevant: MereDevant, anelit: AneLit } satisfies Record<string, () => ReactNode>

/* ---------- La feuille blanche (400 × 300), et la rivière du salon (800 × 450) ---------- */

/** Deux mots, un crayon, et quelqu'un qui a déjà trouvé la place à son goût. */
export const PageBlanche = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#c98d52" />
    <path d="M0 58 H400 M0 142 H400 M0 226 H400" stroke="#b67c42" strokeWidth="4" />
    <g transform="rotate(-4 200 150)">
      <path d="M78 22 H326 V336 H78 Z" fill="#000" opacity="0.16" transform="translate(6 6)" />
      <path d="M78 22 H326 V336 H78 Z" fill="#fffdf4" />
      <Trait x={202} y={70} size={27}>
        صَفْحَتِي الْأُولَى
      </Trait>
      <path d="M112 84 H292" stroke="#f3dcae" strokeWidth="3" strokeLinecap="round" />
    </g>
    <g transform="translate(66 178) rotate(-62)">
      <path d="M0 -8 H92 V8 H0 Z" fill="#ffd166" />
      <path d="M0 -3 H92" stroke="#e2a93a" strokeWidth="3" />
      <path d="M92 -8 L114 0 L92 8 Z" fill="#f6e2c2" />
      <path d="M107 -2.6 L114 0 L107 2.6 Z" fill="#3a2b1d" />
      <path d="M-12 -8 H0 V8 H-12 Z" fill="#e58a97" />
    </g>
    <ellipse cx="286" cy="272" rx="82" ry="9" fill="#000" opacity="0.14" />
    <ChatRond x={286} y={270} s={1.72} />
  </>
)

const MOTS = [
  ['رَجَعَ', ORANGE],
  ['الْأَطْفَالُ', VERT],
  ['فِي', JAUNE],
  ['ضَوْءِ', ROSE],
  ['الْقَمَرِ', MAUVE],
] as const

/** Yûsuf saute d'un mot au suivant ; Laylâ marche sur des ponts qu'elle est la seule à voir. */
export const Coussins = () => (
  <>
    <Chambre />
    <path d="M0 296 H800 V450 H0 Z" fill="#d9a96a" />
    <path d="M0 290 H800 V302 H0 Z" fill="#f7ead0" />
    <path d="M66 318 H734 L798 442 H2 Z" fill="#3b8fc6" />
    <path d="M78 326 H722 L782 434 H18 Z" fill="#5fb2de" />
    <path d={Array.from({ length: 11 }, (_, i) => `M${92 + i * 62} ${i % 2 ? 340 : 424} q9 -9 18 0 t18 0`).join(' ')} stroke="#d3edf9" strokeWidth="4" fill="none" strokeLinecap="round" />
    <Pose x={92} y={240} s={0.78}>
      <Chat />
    </Pose>
    {MOTS.map(([mot, tons], i) => (
      <Coussin key={mot} x={696 - i * 148} y={384 + (i % 2) * 8} s={1.06} {...tons}>
        {mot}
      </Coussin>
    ))}
    <path d="M690 346 Q622 268 556 346" stroke="#f97316" strokeWidth="6" strokeDasharray="12 10" fill="none" strokeLinecap="round" />
    <Personnage look={FIGURES.yusuf} x={474} y={318} s={1.18} left="leve" right="leve" face="rire" />
    <path d="M452 330 v14 M474 334 v16 M496 330 v14" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
    {/* Les ponts de Laylâ. */}
    <path d="M106 362 Q178 316 250 368" stroke="#fff" strokeWidth="8" strokeDasharray="13 11" fill="none" strokeLinecap="round" />
    <Personnage look={FIGURES.layla} x={180} y={338} s={1.14} right="tendu" face="sourire" />
  </>
)
