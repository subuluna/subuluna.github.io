/**
 * Les dessins de la porte 14. Les quatre feuilles sont de la même main que celles de la porte 13, sur un papier resté des années plié dans un dictionnaire.
 * Les bandes de la dernière page sont du petit frère : du crayon de couleur, un trait qui appuie, et des mains qui n'ont jamais cinq doigts.
 * Puis trois vitrines d'aujourd'hui, le vieux dictionnaire, et le dernier dessin.
 */
import type { ReactNode } from 'react'
import { FIGURES, Personnage } from '../livre/personnages'
import { Cloud } from '../scenes/parts'
import { TeteChat } from './images-10'
import { Astre, Balle, Cartable, Croissant, Ecole, Fenetre, Forme, Lampe, LAVIS, Ligne, Membre, Minaret, Ouvert, PAPIER, PARLE, Perso, RIT, Tache, Tete, TRAIT, type Lavis } from './tableaux-13'

/* ---------- Le papier, et ce qui revient d'une feuille à l'autre ---------- */

/** Une feuille longtemps pliée : le papier, un mur, un sol, puis la marque des plis par-dessus le dessin. `pli` : où ils se croisent, et de combien ils penchent. */
const Pliee = ({ mur, sol, y = 238, pli: [px, py, penche = 0], children }: { mur?: Lavis; sol?: Lavis; y?: number; pli: [x: number, y: number, penche?: number]; children: ReactNode }) => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill={PAPIER} />
    {mur && <Tache d={`M8 12 Q120 4 220 9 T394 12 Q388 120 392 ${y} Q200 ${y + 5} 10 ${y - 1} Q14 120 8 12 Z`} ton={mur} o={0.42} />}
    {sol && <Tache d={`M8 ${y} Q200 ${y + 6} 394 ${y - 2} L390 291 Q260 297 160 291 T10 292 Z`} ton={sol} o={0.45} />}
    {y < 300 && <Ligne d={`M4 ${y} Q120 ${y - 3} 210 ${y + 1} T397 ${y - 1}`} />}
    {children}
    <g transform={`rotate(${penche} ${px} ${py})`} fill="none" strokeLinecap="round">
      <path d={`M${px} -80 V380 M-80 ${py} H480`} stroke="#fffdf4" strokeWidth="5" opacity="0.5" />
      <path d={`M${px + 2.6} -80 V380 M-80 ${py + 2.6} H480`} stroke="#a98a55" strokeWidth="1.5" opacity="0.5" />
    </g>
  </>
)

/** Il court vers la gauche. */
const COURT = 'M-6 -26 L-20 -18 L-25 -3 h-6 M6 -26 L15 -13 L29 -17 v-6'
/** Assis en tailleur. */
const ASSIS = { jambes: 'M-10 -12 Q-34 -12 -30 -3 L14 -4 M10 -12 Q34 -12 30 -3 L-14 -4', corps: 'M-12 -54 Q0 -57 12 -54 L20 -8 Q0 -3 -20 -8 Z', tete: [0, 12, 0] as [number, number, number] }

const Fleurette = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={TRAIT} strokeWidth="1.3">
    {[0, 72, 144, 216, 288].map((a) => (
      <circle key={a} r="3.4" cy="-3.8" transform={`rotate(${a})`} fill="#fffaf0" />
    ))}
    <circle r="2.4" fill={LAVIS.ocre} />
  </g>
)
const FeuilleSeche = ({ x, y, a = 0, s = 1, ton = 'orange' }: { x: number; y: number; a?: number; s?: number; ton?: Lavis }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <Forme d="M-8 0 Q0 -7 9 0 Q0 7 -8 0 Z" ton={ton} w={1.6} o={1} />
  </g>
)

type Saison = 'printemps' | 'ete' | 'roux' | 'automne' | 'hiver'
/** Le haut d'un arbre, autour de (0, 0) ; `roux` : ses feuilles ont changé de couleur, et elles tiennent encore. */
const Feuillage = ({ x, y, s = 1, saison }: { x: number; y: number; s?: number; saison: Saison }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {saison === 'automne' || saison === 'hiver' ? (
      <>
        <Ligne d="M0 28 V-24 M0 12 L-22 -8 M0 6 L20 -14 M-13 0 L-15 -20 M12 -7 L26 -4 M0 -10 L-7 -26" w={6.6} />
        <Ligne d="M0 28 V-24 M0 12 L-22 -8 M0 6 L20 -14 M-13 0 L-15 -20 M12 -7 L26 -4 M0 -10 L-7 -26" w={2.6} c={LAVIS.brun} />
        {saison === 'hiver' ? (
          <Ligne d="M-2 14 L-22 -11 M3 2 L20 -17 M-16 -3 L-16.6 -22 M14 -10 L26 -7 M-1 -14 L-8 -28" w={4.4} c="#fffdf6" />
        ) : (
          [
            [-24, -10, 20, 'orange'], [22, -18, -30, 'rouge'], [-14, -24, 70, 'ocre'], [28, -4, 10, 'ocre'], [2, -28, -50, 'orange'],
          ].map(([lx, ly, a, ton]) => <FeuilleSeche key={lx} x={lx as number} y={ly as number} a={a as number} ton={ton as Lavis} />)
        )}
      </>
    ) : (
      <>
        <Forme d="M-26 18 q-12 -4 -8 -18 q-2 -16 14 -16 q6 -16 22 -14 q18 -2 22 14 q14 2 12 16 q4 14 -10 18 q-4 12 -18 10 q-12 8 -22 0 q-12 2 -12 -10 Z" ton={({ printemps: 'rose', ete: 'vert', roux: 'orange' } as const)[saison]} />
        {saison === 'printemps' && [[-18, 0], [-4, -16], [14, -12], [22, 6], [2, 6], [-12, 18], [12, 20]].map(([fx, fy]) => <Fleurette key={fx} x={fx!} y={fy!} />)}
        {saison === 'ete' && <Ligne d="M-20 2 q5 -8 12 -3 M4 -14 q6 -6 12 0 M8 10 q6 -7 13 -1 M-14 18 q6 -5 11 0" w={2} />}
        {saison === 'roux' && [[-16, -2, 20], [6, -14, -30], [18, 6, 40], [-4, 14, -10]].map(([fx, fy, a]) => <FeuilleSeche key={fx} x={fx!} y={fy!} a={a} ton={a! > 0 ? 'rouge' : 'ocre'} />)}
      </>
    )}
  </g>
)
const Arbre = ({ x, y, s = 1, saison }: { x: number; y: number; s?: number; saison: Saison }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Forme d="M-9 0 Q-4 -20 -7 -46 L-24 -70 L-18 -74 L-3 -58 L-2 -86 H5 L6 -58 L21 -76 L27 -72 L10 -46 Q7 -20 11 0 Z" ton="brun" />
    <Feuillage x={2} y={-106} s={1.24} saison={saison} />
  </g>
)

const Valise = ({ x, y, s = 1, ton = 'brun' }: { x: number; y: number; s?: number; ton?: Lavis }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Ligne d="M-7 -30 v-5 q0 -4 4 -4 h6 q4 0 4 4 v5" w={3} />
    <Forme d="M-22 -30 H22 V0 H-22 Z" ton={ton} />
    <Ligne d="M-12 -30 V0 M12 -30 V0" w={2} />
  </g>
)

/* ---------- Feuille 1 : le temps ---------- */

/** Douze cases, trois par saison. La première est en haut à droite. */
const DOUZE: [number, number][] = [[331, 32], [244, 32], [156, 32], [69, 32], [34, 104], [34, 197], [69, 269], [156, 269], [244, 269], [331, 269], [366, 197], [366, 104]]

/** Un arbre et ses quatre branches, au milieu des douze mois. */
const Temps1 = () => (
  <Pliee mur="creme" y={330} pli={[203, 148]}>
    {DOUZE.map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <Forme d="M-25 -18 H25 V18 H-25 Z" ton={(['rose', 'vert', 'orange', 'bleu'] as const)[Math.floor(i / 3)]} />
        <Ligne d="M-25 -8 H25 M-13 -23 v9 M13 -23 v9" w={2} />
      </g>
    ))}
    <Tache d="M66 238 Q200 228 334 238 Q320 250 200 250 Q80 250 66 238 Z" ton="vert" o={0.6} />
    <Forme d="M184 242 Q194 208 188 182 L128 156 L110 130 L117 126 L134 147 L184 164 L168 112 L176 109 L198 156 L224 109 L232 112 L216 164 L266 147 L283 126 L290 130 L272 156 L212 182 Q206 208 216 242 Z" ton="brun" />
    <Feuillage x={299} y={116} s={0.98} saison="printemps" />
    <Feuillage x={235} y={91} s={0.98} saison="ete" />
    <Feuillage x={165} y={91} s={0.98} saison="roux" />
    <Feuillage x={113} y={104} s={1.06} saison="hiver" />
    <FeuilleSeche x={150} y={140} a={40} ton="rouge" />
    <FeuilleSeche x={142} y={176} a={-20} />
    <Perso qui="rashid" x={122} y={246} s={0.68} regard={[2, -2.6]} bras={['M-12 -60 Q-26 -56 -18 -72']} devant={['M12 -60 Q26 -52 14 -68']} bouche="M-4 8 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 Z" />
    <Perso qui="fatima" x={284} y={246} s={0.68} bras={['M-12 -60 Q-22 -80 -26 -96', 'M12 -60 Q23 -50 22 -36']} regard={[-2, -1.6]} />
  </Pliee>
)

/** Quatre fois le même arbre ; la première saison est à droite. */
const Temps2 = () => (
  <Pliee mur="bleu" sol="vert" y={222} pli={[197, 151]}>
    <Tache d="M106 224 Q160 218 206 224 L212 291 Q150 297 98 291 Z" ton="ocre" o={0.75} />
    <Tache d="M8 222 Q60 218 106 224 L98 291 Q50 295 10 292 Z" ton="blanc" o={1} />
    <Astre x={302} y={44} r={14} />
    <ellipse cx="252" cy="250" rx="58" ry="11" fill={TRAIT} opacity="0.26" />
    <ellipse cx="350" cy="246" rx="24" ry="5" fill={TRAIT} opacity="0.16" />
    <Arbre x={350} y={244} s={0.98} saison="printemps" />
    <Arbre x={250} y={248} s={1.12} saison="ete" />
    <Arbre x={150} y={244} s={0.98} saison="automne" />
    <Arbre x={52} y={244} s={0.98} saison="hiver" />
    {[[322, 268], [368, 272], [340, 284]].map(([x, y]) => (
      <g key={x}>
        <Ligne d={`M${x} ${y! + 12} V${y}`} w={2} />
        <Fleurette x={x!} y={y!} s={1.1} />
      </g>
    ))}
    <Perso qui="rashid" x={262} y={276} s={0.92} {...ASSIS} yeux="fermes" bouche="M-4 7 Q0 10 4 7" bras={['M-12 -48 Q-30 -36 -22 -18', 'M12 -48 Q30 -36 22 -18']} />
    <Forme d="M84 282 Q88 258 112 256 Q132 252 142 268 Q150 272 150 282 Z" ton="orange" />
    {[[98, 272, 20, 'rouge'], [116, 262, -20, 'ocre'], [132, 274, 10, 'rouge'], [112, 278, 40, 'ocre'], [172, 224, 60, 'orange'], [128, 206, -30, 'rouge'], [180, 288, 0, 'ocre']].map(([x, y, a, ton]) => <FeuilleSeche key={`${x}-${y}`} x={x as number} y={y as number} a={a as number} ton={ton as Lavis} />)}
    <Ligne d="M198 204 L150 278" w={3.4} c={LAVIS.brun} />
    <Ligne d="M158 284 L141 271 M157 284 l-5 5 M152 280 l-5 5 M147 276 l-5 5 M142 272 l-5 5" w={2.4} />
    <Perso qui="fatima" x={196} y={286} s={0.84} tilt={-5} bras={['M-12 -60 Q-24 -54 -16 -46']} devant={['M12 -60 Q20 -46 2 -68']} regard={[-2, 2.6]} />
    <Ligne d="M14 176 h0.1 M36 150 h0.1 M88 164 h0.1 M96 206 h0.1 M22 208 h0.1 M78 216 h0.1" w={5} c="#fffdf6" />
    <Forme d="M34 262 a12 12 0 1 0 0.1 0 Z M34 246 a8.4 8.4 0 1 0 0.1 0 Z" ton="blanc" w={2.2} />
    <Ligne d="M31 252 h0.1 M37 252 h0.1" w={2.6} />
  </Pliee>
)

/** Sept crochets, sept choses. La première est à droite ; au bout, le ballon. */
const Temps3 = () => (
  <Pliee mur="jaune" sol="brun" y={246} pli={[204, 156]}>
    <Forme d="M10 54 H390 V68 H10 Z" ton="brun" />
    {Array.from({ length: 7 }, (_, i) => (
      <Ligne key={i} d={`M${360 - i * 53} 60 v14 q0 9 8 7`} w={4} />
    ))}
    <Ligne d="M352 104 L362 78 L372 104" w={2.4} />
    <Cartable x={362} y={136} s={1.02} />
    <Forme d="M303 74 q0 -8 7 -8 q7 0 7 8 v12 h-4 v-12 q0 -4 -3 -4 q-3 0 -3 4 Z" ton="brun" w={2} />
    <Forme d="M303 96 Q315 84 327 96 L318 158 L315 166 L312 158 Z" ton="rouge" />
    <Ligne d="M311 92 L314 158 M319 92 L316 158" w={1.8} />
    <Forme d="M246 84 Q258 70 270 84 L276 158 H262 L258 100 L252 144 H238 Z" ton="orange" />
    <Ligne d="M239 136 h13 M240 128 h13 M262 150 h13 M261 142 h13 M241 146 v6 M246 146 v6 M250 146 v6 M264 160 v6 M269 160 v6 M274 160 v6" w={2} />
    <Forme d="M204 80 a14 14 0 1 0 0.1 0 Z M204 88 a6 6 0 1 1 -0.1 0 Z" ton="ocre" />
    <Forme d="M200 108 h9 v40 h-9 Z M209 130 h10 v7 h-10 Z M209 141 h10 v7 h-10 Z" ton="ocre" />
    <Forme d="M118 116 Q150 128 182 116 Q180 106 168 106 Q168 82 150 82 Q132 82 132 106 Q120 106 118 116 Z" ton="jaune" />
    <Ligne d="M132 102 Q150 110 168 102" w={4} c={LAVIS.rouge} />
    <Ligne d="M98 80 Q80 118 92 140 Q104 150 112 138 Q120 112 100 80 M98 80 Q92 126 100 150" w={3.4} c={LAVIS.brun} />
    <Forme d="M97 146 h8 v20 h-8 Z M108 134 h8 v20 h-8 Z" ton="rouge" w={2} />
    <Ligne d="M46 80 L30 100 M46 80 L62 100 M46 80 V96" w={2} />
    <Balle x={46} y={114} r={19} />
    <Ligne d="M28 108 Q46 122 64 108 M30 122 Q46 132 62 122 M36 98 Q30 116 40 132 M56 98 Q62 116 52 132" w={1.6} c="#fffaf0" />
    <Perso qui="rashid" x={64} y={286} s={1.24} jambes="M-8 -26 V-6 l-4 3 M8 -26 V-6 l4 3" regard={[-2.4, -3]} bras={['M-12 -60 Q-24 -84 -22 -112', 'M12 -60 Q22 -86 6 -108']} bouche="M-4 8 Q0 5 4 8" />
    <Perso qui="fatima" x={350} y={286} s={1.1} bras={['M-12 -60 Q-26 -60 -36 -74', 'M12 -60 Q23 -50 22 -36']} regard={[-3, -2]} bouche={PARLE} />
  </Pliee>
)

/** Un escalier de sept marches ; il monte vers la gauche. */
const Temps4 = () => (
  <Pliee mur="aube" y={330} pli={[196, 145]}>
    <Astre x={336} y={52} r={18} />
    <Forme d="M390 296 V262 H336 V235 H282 V208 H228 V181 H174 V154 H120 V127 H66 V100 H12 V296 Z" ton="creme" />
    <Ligne d="M336 262 V296 M282 235 V296 M228 208 V296 M174 181 V296 M120 154 V296 M66 127 V296" w={1.6} o={0.5} />
    {[1, 2, 3, 4, 5].map((n) => (
      <Ligne key={n} d={Array.from({ length: n }, (_, k) => `M${(363 - (n - 1) * 54 + (k - (n - 1) / 2) * 9).toFixed(1)} ${262 - (n - 1) * 27 + 15} h0.1`).join(' ')} w={6.4} c={LAVIS.rouge} />
    ))}
    <Minaret x={93} y={128} s={0.78} ton="blanc" />
    <Balle x={39} y={83} r={16} />
    <Perso qui="rashid" x={198} y={182} s={1} tilt={-6} jambes="M-6 -26 L-20 -22 L-24 -6 h-6 M8 -26 L14 -8 h5" bras={['M-12 -60 Q-30 -66 -40 -76', 'M12 -60 Q26 -52 32 -58']} regard={[-3, -1.6]} yeux="ouverts" bouche={RIT} />
    <Perso qui="fatima" x={356} y={263} s={1} bras={['M-12 -60 Q-26 -56 -36 -62', 'M12 -60 Q23 -50 22 -36']} regard={[-3, -1]} />
  </Pliee>
)

/** La lune change de forme : la première est à droite. */
const LUNES = [
  <Forme key="fin" d="M0 -17 A17 17 0 0 1 0 17 A21 21 0 0 0 0 -17 Z" ton="jaune" o={1} />,
  <Forme key="moitie" d="M0 -17 A17 17 0 0 1 0 17 Z" ton="jaune" o={1} />,
  <Forme key="pleine" d="M0 -17 a17 17 0 1 1 -0.1 0 Z" ton="jaune" o={1} />,
  <Forme key="autre" d="M0 -17 A17 17 0 0 0 0 17 Z" ton="jaune" o={1} />,
  <Forme key="reste" d="M0 -17 A17 17 0 0 0 0 17 A21 21 0 0 1 0 -17 Z" ton="jaune" o={1} />,
]
const Temps5 = () => (
  <Pliee mur="prune" sol="brun" y={250} pli={[201, 153]}>
    <Fenetre x={48} y={26} w={304} h={146} ciel="nuit" croix={false}>
      {LUNES.map((lune, i) => (
        <g key={i} transform={`translate(${268 - i * 58} ${[70, 46, 38, 46, 70][i]})`}>
          <circle r="17" fill="none" stroke="#fffaf0" strokeWidth="1.6" strokeDasharray="1 5" strokeLinecap="round" />
          {lune}
        </g>
      ))}
      <Ligne d="M36 26 h0.1 M126 84 h0.1 M182 18 h0.1 M240 24 h0.1 M284 38 h0.1 M96 16 h0.1 M22 104 h0.1 M178 92 h0.1" w={4} c="#fffaf0" />
    </Fenetre>
    <Perso qui="rashid" x={140} y={292} s={1.4} dos bras={['M-12 -60 Q-28 -78 -30 -100', 'M12 -60 Q24 -52 20 -40']} jambes="M-8 -26 V-5 M8 -26 V-5" />
    <Perso qui="fatima" x={282} y={292} s={1.4} tenu={<Forme d="M-13 -52 H13 V-24 H-13 Z" ton="rouge" />} bras={[]} devant={['M-12 -60 Q-24 -46 -9 -36', 'M12 -60 Q24 -46 9 -36']} regard={[-3, 0]} />
  </Pliee>
)

/* ---------- Feuille 2 : le mois de ramadan ---------- */

/** Le premier croissant, très fin, au-dessus des toits. */
const Ramadan1 = () => (
  <Pliee mur="nuit" y={330} pli={[198, 150]}>
    <Tache d="M8 150 Q110 128 210 146 T394 138 V252 H8 Z" ton="aube" o={0.75} />
    <g transform="translate(116 66) rotate(38)">
      <Forme d="M0 -30 A30 30 0 0 1 0 30 A30.8 30.8 0 0 0 0 -30 Z" ton="jaune" o={1} w={2.2} />
    </g>
    <Ligne d="M46 38 h0.1 M190 34 h0.1 M242 74 h0.1 M64 112 h0.1 M300 30 h0.1 M176 104 h0.1" w={4} c="#fffaf0" />
    <Minaret x={72} y={250} s={0.9} ton="blanc" />
    <Forme d="M56 300 V248 H108 V300 Z" ton="orange" />
    <Forme d="M4 300 V216 H64 V300 Z" ton="creme" />
    <Forme d="M118 226 Q120 184 156 172 Q192 184 194 226 Z" ton="vert" />
    <Ligne d="M156 172 V162" />
    <Forme d="M100 300 V224 H212 V300 Z" ton="blanc" />
    <Forme d="M206 300 V238 H296 V300 Z" ton="orange" />
    <Forme d="M284 300 V180 H396 V300 Z" ton="creme" />
    <Forme d="M278 170 H400 V182 H278 Z" ton="brun" />
    <Forme d="M18 238 h12 v18 h-12 Z M40 238 h12 v18 h-12 Z M126 262 v-10 a8 8 0 0 1 16 0 v10 Z M170 262 v-10 a8 8 0 0 1 16 0 v10 Z M230 258 h14 v18 h-14 Z M260 258 h14 v18 h-14 Z M306 212 h16 v22 h-16 Z M352 212 h16 v22 h-16 Z M306 256 h16 v22 h-16 Z" ton="jaune" w={2} o={1} />
    <Perso qui="fatima" x={320} y={171} s={0.92} dos bras={['M-12 -60 Q-34 -66 -46 -84', 'M12 -60 Q23 -50 22 -36']} />
    <Perso qui="rashid" x={368} y={171} s={0.92} dos />
  </Pliee>
)

const Colonne = ({ x, ton }: { x: number; ton: Lavis }) => (
  <>
    <Forme d={`M${x - 11} 116 H${x + 11} V238 H${x - 11} Z`} ton={ton} />
    <Forme d={`M${x - 17} 104 H${x + 17} L${x + 12} 118 H${x - 12} Z M${x - 17} 236 H${x + 17} V248 H${x - 17} Z`} ton={ton} />
    <Ligne d={`M${x - 4} 124 V230 M${x + 4} 124 V230`} w={1.6} />
  </>
)
/** Une galerie : la lampe éclaire une colonne. */
const Ramadan2 = () => (
  <Pliee mur="aube" sol="creme" y={246} pli={[203, 147]}>
    <Forme d="M22 30 H378 V106 H22 Z" ton="creme" />
    <Ligne d="M22 42 H378 M14 28 H386" w={3} />
    {[52, 126, 200, 274].map((x) => (
      <Forme key={x} d={`M${x + 17} 106 V86 a20 24 0 0 1 40 0 V106 Z`} ton="nuit" />
    ))}
    {[52, 126, 200, 274, 348].map((x) => (
      <Colonne key={x} x={x} ton={x === 200 ? 'ocre' : 'blanc'} />
    ))}
    <Ligne d="M237 62 V126" w={2} />
    <Lampe x={237} y={166} s={0.82} />
    <Perso qui="rashid" x={158} y={278} s={1.18} bras={['M-12 -60 Q-23 -50 -22 -36', 'M12 -60 Q22 -66 30 -70']} regard={[2, -3]} bouche="M-4 8 a4 4.6 0 1 0 8 0 a4 4.6 0 1 0 -8 0 Z" />
    <Perso qui="fatima" x={300} y={280} s={1.18} bras={['M-12 -60 Q-30 -66 -40 -76', 'M12 -60 Q23 -50 22 -36']} regard={[-3, -2]} />
  </Pliee>
)

/** Midi. Tout est couvert, le verre est retourné. */
const Ramadan3 = () => (
  <Pliee mur="jaune" sol="brun" y={250} pli={[200, 152]}>
    <Fenetre x={36} y={30} w={96} h={88} ciel="bleu">
      <Astre x={48} y={42} r={15} />
    </Fenetre>
    <Perso qui="pere" x={284} y={292} s={1.26} tenu={<Ouvert x={0} y={-58} s={0.72} />} bras={['M-13 -93 Q-34 -78 -24 -64', 'M13 -93 Q34 -78 24 -64']} regard={[0, 3]} />
    <Perso qui="rashid" x={358} y={296} s={1.3} regard={[-3, 1.4]} bouche="M-5 8 H5" bras={['M-12 -60 Q-26 -48 -16 -34', 'M12 -60 Q26 -48 16 -34']} />
    <Forme d="M22 206 H228 L238 224 H12 Z" ton="brun" />
    <Forme d="M30 224 h13 V288 h-13 Z M208 224 h13 V288 h-13 Z" ton="brun" />
    <Forme d="M34 206 Q36 174 68 172 Q100 174 102 206 Z" ton="gris" />
    <Forme d="M62 172 a6 6 0 1 1 12 0 Z M28 204 H108 V211 H28 Z" ton="gris" />
    <Ligne d="M46 194 Q50 182 60 179" c="#fffaf0" w={3.4} />
    <Forme d="M118 206 Q118 188 136 184 Q162 178 176 191 Q184 197 182 206 Z" ton="blanc" />
    <Ligne d="M129 191 q7 6 5 15 M148 184 q7 9 3 22 M167 188 q5 7 2 18 M118 206 l-5 6 M182 206 l5 6" w={2} />
    <Forme d="M196 170 H216 L222 206 H190 Z" ton="bleu" o={0.5} />
    <Ligne d="M196 170 H216" w={5} />
    <Ligne d="M202 178 L199 200" c="#fffaf0" w={3} />
  </Pliee>
)

/** Le soleil va d'un bord à l'autre : l'aube à droite, le couchant à gauche. */
const Ramadan4 = () => (
  <Pliee y={330} pli={[202, 146]}>
    <Tache d="M290 8 H394 V240 H290 Z" ton="aube" o={0.7} />
    <Tache d="M128 8 H290 V240 H128 Z" ton="bleu" o={0.7} />
    <Tache d="M6 8 H128 V240 H6 Z" ton="orange" o={0.75} />
    <Tache d="M6 150 Q66 130 128 156 V240 H6 Z" ton="rouge" o={0.45} />
    <Ligne d="M298 206 Q346 192 392 200" w={7} c="#fffdf6" />
    <Ligne d="M352 40 l0 14 M345 47 h14" w={3} c="#fffdf6" />
    <Ligne d="M352 176 Q300 66 206 56 Q124 60 74 142" w={5} c={LAVIS.ocre} />
    <path d="M352 176 Q300 66 206 56 Q124 60 74 142" fill="none" stroke={PAPIER} strokeWidth="6" strokeDasharray="7 12" />
    <circle cx="206" cy="56" r="13" fill={LAVIS.jaune} stroke={TRAIT} strokeWidth="2.2" />
    <Astre x={62} y={186} r={25} />
    <Forme d="M4 300 V212 H92 V300 Z" ton="brun" />
    <Forme d="M84 300 V228 H168 V300 Z" ton="creme" />
    <Forme d="M182 236 Q184 204 212 196 Q240 204 242 236 Z" ton="vert" />
    <Forme d="M160 300 V234 H262 V300 Z" ton="blanc" />
    <Minaret x={282} y={300} s={1.04} ton="blanc" />
    <Forme d="M302 300 V226 H396 V300 Z" ton="creme" />
    <Forme d="M22 236 h14 v18 h-14 Z M56 236 h14 v18 h-14 Z M104 250 h14 v18 h-14 Z M134 250 h14 v18 h-14 Z M186 276 v-12 a9 9 0 0 1 18 0 v12 Z M222 276 v-12 a9 9 0 0 1 18 0 v12 Z M322 248 h14 v18 h-14 Z M358 248 h14 v18 h-14 Z" ton="nuit" w={2} />
    <g transform="translate(346 226)">
      <Forme d="M-18 0 Q-24 -22 -8 -22 Q6 -22 6 -10 Q14 -14 18 -26 Q26 -8 10 0 Z" ton="orange" />
      <Forme d="M-17 -20 q-2 -9 4 -7 q3 -6 7 -1 q5 -2 4 7 Z" ton="rouge" w={2} />
      <Ligne d="M-14 -14 h0.1" w={3.6} />
      <Ligne d="M-23 -12 l-7 -3 l7 -2" w={2.2} />
    </g>
  </Pliee>
)

/** À droite, le pain. À gauche, quelqu'un de très calme. */
const Ramadan5 = () => (
  <Pliee mur="nuit" sol="brun" y={246} pli={[204, 150]}>
    <Fenetre x={150} y={28} w={92} h={84} ciel="nuit">
      <Croissant x={69} y={20} s={0.68} />
    </Fenetre>
    <Forme d="M242 188 H388 L396 204 H234 Z" ton="brun" />
    <Forme d="M250 204 h12 V288 h-12 Z M368 204 h12 V288 h-12 Z" ton="brun" />
    <Forme d="M264 190 Q260 150 314 148 Q368 150 364 190 Q314 200 264 190 Z" ton="ocre" />
    <Ligne d="M288 162 q8 10 4 24 M310 156 q9 12 5 30 M334 160 q8 10 4 25" w={2.4} />
    <ellipse cx="104" cy="270" rx="92" ry="19" fill={LAVIS.rouge} opacity="0.5" />
    <Ligne d="M12 270 a92 19 0 1 0 184 0 a92 19 0 1 0 -184 0 M26 270 a78 13 0 1 0 156 0 a78 13 0 1 0 -156 0" w={2} />
    <Lampe x={176} y={268} s={0.94} />
    <Perso qui="rashid" x={92} y={274} s={1.6} {...ASSIS} yeux="fermes" bouche="M-5 7 Q0 11 5 7" bras={['M-12 -48 Q-32 -34 -24 -14', 'M12 -48 Q32 -34 24 -14']} />
  </Pliee>
)

/* ---------- Feuille 3 : le jeu ---------- */

const Auto = ({ x, y, s = 1, ton }: { x: number; y: number; s?: number; ton: Lavis }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Forme d="M-20 -4 V-11 Q-20 -14 -15 -14 L-9 -24 H7 L14 -14 H18 Q22 -13 22 -8 V-4 Z" ton={ton} w={2.2} />
    <Forme d="M-10 -8 a5 5 0 1 0 0.1 0 Z M12 -8 a5 5 0 1 0 0.1 0 Z" ton="encre" w={2.2} />
    <Ligne d="M-1 -23 V-14 M-10 -14 H14" w={1.6} />
  </g>
)
/** Le ballon est à droite, les petites voitures à gauche. Regarde qui joue à quoi. */
const Jeu1 = () => (
  <Pliee mur="bleu" sol="creme" y={218} pli={[199, 149]}>
    <Forme d="M22 218 V120 H96 V218 Z" ton="creme" />
    <Forme d="M14 122 L59 92 L104 122 Z" ton="orange" />
    <Forme d="M48 218 V178 a11 11 0 0 1 22 0 V218 Z M34 140 h16 v16 h-16 Z M68 140 h16 v16 h-16 Z" ton="brun" w={2} />
    <Astre x={196} y={52} r={17} />
    <path d="M22 288 Q100 262 206 284" fill="none" stroke="#fffdf6" strokeWidth="6" strokeDasharray="12 10" strokeLinecap="round" />
    <Auto x={56} y={280} s={1.05} ton="rouge" />
    <Auto x={196} y={286} s={0.95} ton="vert" />
    <Perso qui="amin" x={130} y={276} s={1.34} {...ASSIS} tete={[-4, 13, -8]} regard={[-2.4, 3]} bras={['M-12 -48 Q-34 -38 -44 -16', 'M12 -48 Q32 -36 40 -14']} yeux="ouverts" bouche={PARLE} />
    <Balle x={250} y={196} r={18} />
    <Ligne d="M226 210 q-10 4 -14 12 M236 222 q-6 6 -8 14 M268 214 l8 8" c={LAVIS.ocre} w={3.4} />
    <Perso qui="fatima" x={326} y={284} s={1.46} tilt={5} jambes="M-6 -20 L-26 -26 L-44 -36 l-4 -6 M7 -20 V-4 h5" bras={['M-12 -60 Q-28 -66 -36 -80', 'M12 -60 Q30 -62 38 -76']} regard={[-3, 1]} yeux="ouverts" bouche={RIT} />
  </Pliee>
)

/** La course : tout le monde va vers la gauche. */
const Jeu2 = () => (
  <Pliee mur="jaune" sol="vert" y={196} pli={[202, 154]}>
    <Astre x={318} y={56} r={18} />
    <Arbre x={36} y={198} s={0.72} saison="ete" />
    <Forme d="M176 92 q-14 0 -10 -12 q4 -10 16 -6 q8 -12 20 -2 q12 -2 12 10 q0 10 -12 10 Z" ton="blanc" w={2.2} />
    <Ligne d="M52 212 L18 296" w={8} c="#fffdf6" />
    <Ligne d="M56 212 L24 296 M46 212 L10 296" w={1.6} o={0.6} />
    <Ligne d="M392 214 h-40 M398 236 h-26 M208 206 h24 M286 210 h22" c={LAVIS.ocre} w={3.4} />
    <Perso qui="amin" x={352} y={266} s={1.1} tilt={-9} jambes={COURT} bras={['M-12 -60 L-28 -50 L-34 -62', 'M12 -60 L27 -50 L36 -58']} yeux="fermes" bouche="M-4 8 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 Z" />
    <Perso qui="rashid" x={272} y={278} s={1.14} tilt={-11} jambes={COURT} bras={['M-12 -60 L-28 -50 L-36 -62', 'M12 -60 L27 -48 L36 -56']} regard={[-3, 0]} bouche="M-5 9 Q0 5 5 9" />
    <Perso qui="salim" x={190} y={264} s={1.1} tilt={-10} jambes={COURT} bras={['M-12 -60 L-28 -50 L-36 -62', 'M12 -60 L27 -48 L36 -56']} regard={[-3, 0]} bouche="M-5 8 H5" />
    <Perso qui="fatima" x={98} y={276} s={1.2} flip tilt={-10} jambes="M6 -20 L20 -14 L25 -2 h6 M-6 -20 L-15 -10 L-28 -14 v-6" bras={['M12 -60 Q30 -72 34 -90', 'M-12 -60 Q-26 -72 -28 -92']} yeux="rient" bouche={RIT} />
    <Ligne d="M112 170 q14 -6 24 2 M114 178 q12 0 20 8" w={2.6} />
  </Pliee>
)

/** Une poupée de chiffon, tenue par les bras. */
const Poupee = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Ligne d="M-5 -2 V10 M5 -2 V10 M-9 -22 L-20 -14 M9 -22 L20 -14" w={4.4} c={LAVIS.peau} />
    <Forme d="M-7 -26 H7 L14 0 Q0 5 -14 0 Z" ton="rouge" w={2} />
    <Forme d="M0 -50 a12 12 0 1 1 -0.1 0 Z" ton="peau" w={2} />
    <Forme d="M-13 -36 Q-17 -54 0 -54 Q17 -54 13 -36 Q9 -46 0 -46 Q-9 -46 -13 -36 Z" ton="orange" w={2} />
    <Ligne d="M-13 -38 q-8 4 -5 12 M13 -38 q8 4 5 12" w={4} c={LAVIS.orange} />
    <Ligne d="M-4 -39 h0.1 M4 -39 h0.1" w={2.8} />
    <Ligne d="M-3 -33 Q0 -30 3 -33" w={1.6} />
  </g>
)
/** À droite, une poupée. À gauche, une corde. */
const Jeu3 = () => (
  <Pliee mur="rose" sol="creme" y={236} pli={[205, 148]}>
    <Fenetre x={158} y={30} w={84} h={76} ciel="bleu">
      <Tache d="M0 52 Q42 40 84 54 V78 H0 Z" ton="vert" o={0.9} />
    </Fenetre>
    <Ligne d="M57 184 Q-4 292 112 288 Q228 292 167 184" w={4.4} c={LAVIS.brun} />
    <Perso qui="rashid" x={112} y={252} s={1.4} jambes="M-7 -26 L-12 -12 L-6 -2 M7 -26 L12 -12 L6 -2" bras={['M-12 -60 Q-30 -58 -37 -48', 'M12 -60 Q30 -58 37 -48']} yeux="rient" bouche={RIT} />
    <Ligne d="M92 266 l-5 8 M112 268 v9 M132 266 l5 8" c={LAVIS.ocre} w={3.4} />
    <ellipse cx="306" cy="276" rx="84" ry="14" fill={LAVIS.bleu} opacity="0.6" />
    <Ligne d="M222 276 a84 14 0 1 0 168 0 a84 14 0 1 0 -168 0" w={2} />
    <Perso qui="salim" x={306} y={276} s={1.56} {...ASSIS} regard={[-1, 3]} tenu={<Poupee x={0} y={-10} s={0.64} />} bras={[]} devant={['M-12 -48 Q-28 -36 -14 -20', 'M12 -48 Q28 -36 14 -20']} />
  </Pliee>
)

/** Un trait qui s'emmêle au-dessus de sa tête. */
const NOEUD = `M${Array.from({ length: 150 }, (_, i) => {
  const t = i / 7.4
  const r = 20 + 13 * Math.sin(t * 1.7)
  return `${(296 + r * Math.cos(t * 2.3) * 1.25).toFixed(1)} ${(72 + r * Math.sin(t * 1.9 + 0.6)).toFixed(1)}`
}).join(' L')}`
/** Le gribouillis se dénoue, et il devient la ficelle d'un cerf-volant. */
const Jeu4 = () => (
  <Pliee mur="bleu" sol="vert" y={236} pli={[198, 153]}>
    <Ligne d={NOEUD} w={2.6} c={LAVIS.encre} />
    <Ligne d="M268 88 Q222 108 196 148 Q176 180 160 168 Q132 140 88 92" w={2.6} />
    <Forme d="M66 28 L106 62 L88 104 L44 72 Z" ton="rouge" />
    <Ligne d="M66 28 L88 104 M44 72 L106 62" w={2} />
    <Ligne d="M88 104 Q104 128 92 146 Q82 164 98 182" w={2.4} />
    <Forme d="M100 122 l10 -4 l-2 10 Z M100 122 l-10 -2 l4 8 Z M88 156 l-10 -4 l2 10 Z M88 156 l10 -2 l-4 9 Z" ton="ocre" w={1.8} />
    <Forme d="M24 176 q-14 0 -10 -12 q4 -10 16 -6 q8 -12 20 -2 q12 -2 12 10 q0 10 -12 10 Z" ton="blanc" w={2.2} />
    <Perso qui="rashid" x={252} y={284} s={1.52} bras={['M-12 -60 Q-32 -66 -38 -86', 'M12 -60 Q24 -50 22 -36']} regard={[-3, -2.4]} bouche="M-6 7 Q0 13 7 6" />
    <Ligne d="M334 236 V206 M334 212 q-12 -2 -12 -12 q12 0 12 12 q0 -12 12 -14 q0 12 -12 14 M366 236 v-18 M360 236 l-3 -12 M372 236 l3 -12" w={2.4} />
  </Pliee>
)

/** Un pied sur le ballon ; le cahier attend, ouvert. */
const Jeu5 = () => (
  <Pliee mur="creme" sol="brun" y={246} pli={[202, 150]}>
    <Fenetre x={52} y={30} w={92} h={84} ciel="bleu">
      <Astre x={46} y={40} r={13} />
    </Fenetre>
    <Forme d="M232 186 H390 L396 202 H226 Z" ton="brun" />
    <Forme d="M242 202 h12 V286 h-12 Z M370 202 h12 V286 h-12 Z M254 214 H370 V236 H254 Z" ton="brun" />
    <Ouvert x={310} y={192} s={1.42} />
    <Forme d="M346 164 L380 142 L384 148 L350 170 Z M346 164 L340 172 L350 170 Z" ton="ocre" w={2} />
    <Ligne d="M276 134 l-8 -10 M310 128 v-12 M344 134 l8 -10" c={LAVIS.ocre} w={3.6} />
    <ellipse cx="100" cy="286" rx="26" ry="5" fill={TRAIT} opacity="0.18" />
    <Balle x={100} y={264} r={21} />
    <Perso qui="rashid" x={148} y={286} s={1.56} jambes="M-7 -26 L-22 -30 L-26 -18 h-7 M8 -26 V-4 h5" bras={['M-12 -60 Q-26 -50 -24 -38']} devant={['M12 -60 Q34 -66 16 -88']} regard={[3.4, -0.6]} bouche="M-5 9 Q0 6 5 9" />
  </Pliee>
)

/* ---------- Feuille 4 : les vacances ---------- */

/** L'école est fermée, et le maître aussi se repose. */
const Vacances1 = () => (
  <Pliee mur="bleu" sol="vert" y={214} pli={[196, 156, 4]}>
    <Astre x={196} y={42} r={18} />
    <Ecole x={318} y={218} s={1.22} />
    <Ligne d="M305 196 L331 214 M331 196 L305 214" w={4} c={LAVIS.rouge} />
    <Forme d="M312 200 h12 v11 h-12 Z" ton="ocre" w={2} />
    <Forme d="M20 262 Q26 190 22 120 L32 118 Q36 190 34 262 Z M196 262 Q192 190 196 124 L206 124 Q206 190 212 262 Z" ton="brun" />
    <Feuillage x={34} y={92} s={1.5} saison="ete" />
    <Feuillage x={196} y={104} s={1.3} saison="ete" />
    <Ligne d="M30 156 L62 186 M200 158 L172 188" w={3} c={LAVIS.brun} />
    <Membre d="M160 190 L180 170" ton="gris" l={9} />
    <Forme d="M178 162 q10 -4 11 4 l-6 8 Z" ton="brun" w={2} />
    <g transform="translate(72 176) rotate(-52) scale(1.16)">
      <Tete qui="maitre" yeux="fermes" bouche="M-4 7 Q0 9 4 7" />
    </g>
    <Forme d="M52 184 Q112 204 178 186 Q168 240 116 242 Q66 240 52 184 Z" ton="orange" />
    <Ligne d="M62 204 Q114 220 170 206 M74 222 Q116 234 156 224" w={2} />
    <Perso qui="rashid" x={262} y={290} s={1.34} jambes="M-7 -26 L-15 -12 L-8 -3 M7 -26 L15 -12 L20 -16" bras={['M-12 -60 Q-28 -76 -26 -98', 'M12 -60 Q28 -76 26 -98']} yeux="rient" bouche={RIT} />
    <g transform="rotate(-18 236 112)">
      <Cartable x={236} y={124} s={0.96} />
    </g>
    <Ligne d="M212 132 q-6 8 -4 16 M262 116 q8 6 8 14" c={LAVIS.ocre} w={3.4} />
  </Pliee>
)

/** Tout le monde est en route, avec ses bagages. */
const Vacances2 = () => (
  <Pliee mur="aube" sol="creme" y={206} pli={[238, 116, -5]}>
    <Forme d="M8 206 Q70 160 130 198 Q196 150 262 196 Q330 164 394 204 Z" ton="vert" />
    <Astre x={236} y={52} r={18} />
    <Ligne d="M40 262 V116" w={6} />
    <Ligne d="M40 262 V116" w={2.6} c={LAVIS.brun} />
    <Forme d="M66 116 H26 L10 130 L26 144 H66 Z" ton="ocre" />
    <Ligne d="M54 130 H28 M36 122 L27 130 L36 138" w={2.6} />
    <Perso qui="mere" x={344} y={286} s={1.14} regard={[-3, 0]} bras={['M-13 -93 Q-26 -76 -22 -54', 'M13 -93 Q28 -76 28 -56']} />
    <Valise x={376} y={268} s={0.86} ton="rouge" />
    <Perso qui="fatima" x={280} y={290} s={1.12} regard={[-3, -1]} jambes="M-6 -20 L-13 -3 h-6 M7 -20 L12 -3 h-5" bras={['M-12 -60 Q-24 -52 -24 -38', 'M12 -60 Q22 -66 16 -78']} />
    <Forme d="M244 252 h24 l4 32 h-32 Z M250 252 q0 -9 6 -9 q6 0 6 9" ton="prune" w={2.2} />
    <Perso qui="pere" x={206} y={286} s={1.2} regard={[-3, 0]} bouche={PARLE} bras={['M-13 -93 Q-30 -76 -30 -52', 'M13 -93 Q30 -76 30 -54']} />
    <Valise x={166} y={266} s={1.1} ton="brun" />
    <Forme d="M232 246 h22 v26 h-22 Z M238 246 v-6 h10 v6" ton="bleu" w={2.2} />
    <Perso qui="rashid" x={106} y={292} s={1.16} tilt={-4} jambes="M-7 -26 L-17 -4 h-6 M7 -26 L15 -8 l5 2" bras={['M-12 -60 Q-32 -64 -40 -80', 'M12 -60 Q26 -50 24 -36']} regard={[-3, 0]} yeux="ouverts" bouche={RIT} />
    <Forme d="M118 238 Q142 232 142 254 Q138 268 122 264 Q112 252 118 238 Z" ton="ocre" w={2.2} />
  </Pliee>
)

/** Un avion en haut, un gros bateau en bas. */
const Vacances3 = () => (
  <Pliee mur="bleu" y={330} pli={[199, 141, 6]}>
    <Forme d="M250 60 q-16 0 -12 -13 q4 -11 18 -7 q8 -14 22 -4 q14 -2 14 11 q0 13 -14 13 Z" ton="blanc" w={2.2} />
    <g transform="translate(116 62) rotate(8)">
      <Forme d="M-84 2 Q-78 -15 -54 -16 H44 L62 -42 H78 L68 -10 Q68 4 52 8 H-62 Q-82 8 -84 2 Z" ton="blanc" />
      <Forme d="M-14 0 L26 34 H44 L22 0 Z M50 -8 H84 L78 0 H52 Z" ton="rouge" />
      <Ligne d="M-66 -6 q6 -5 12 -5 M-44 -6 h0.1 M-30 -6 h0.1 M-16 -6 h0.1 M-2 -6 h0.1 M12 -6 h0.1 M26 -6 h0.1" w={4} />
    </g>
    <Ligne d="M204 74 h40 M208 88 h26" c="#fffdf6" w={4} />
    <Forme d="M212 118 q-8 -20 14 -20 q6 -14 24 -8 q14 -14 28 0 q22 -6 26 10 q24 -4 24 12 q0 14 -20 12 q-20 8 -40 0 q-30 10 -44 0 Z" ton="gris" w={2.2} />
    <Forme d="M184 124 H224 V182 H184 Z" ton="rouge" />
    <Forme d="M184 136 H224 V148 H184 Z" ton="blanc" />
    <Forme d="M126 180 H300 V212 H126 Z" ton="blanc" />
    <Forme d="M60 208 H352 L326 262 H94 Q70 238 60 208 Z" ton="encre" o={0.6} />
    <Ligne d="M72 222 H346" c="#fffdf6" w={3.4} />
    <Forme d="M146 190 h16 v12 h-16 Z M176 190 h16 v12 h-16 Z M206 190 h16 v12 h-16 Z M236 190 h16 v12 h-16 Z M266 190 h16 v12 h-16 Z" ton="jaune" w={2} o={1} />
    <Ligne d="M122 240 h0.1 M162 240 h0.1 M202 240 h0.1 M242 240 h0.1 M282 240 h0.1" w={9} />
    <g transform="translate(92 192) scale(0.72)">
      <Tete qui="rashid" w={3.2} yeux="rient" bouche={RIT} />
    </g>
    <Tache d="M6 252 H394 V294 H6 Z" ton="bleu" o={0.95} />
    <Ligne d="M4 256 q12 -11 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" />
    <Ligne d="M40 276 q10 -8 20 0 t20 0 M160 280 q10 -8 20 0 t20 0 M290 276 q10 -8 20 0 t20 0" w={2.2} />
  </Pliee>
)

/** Le sable, la mer, et des sommets derrière. */
const Vacances4 = () => (
  <Pliee mur="bleu" y={330} pli={[204, 152, -4]}>
    <Astre x={352} y={42} r={16} />
    <Forme d="M4 140 L56 56 L92 100 L146 32 L208 112 L242 80 L300 140 Z" ton="nuit" />
    <Forme d="M56 56 L40 82 L50 78 L58 88 L66 76 L74 78 Z M146 32 L124 60 L136 58 L146 72 L156 58 L168 60 Z M242 80 L228 93 L240 92 L246 100 L254 92 Z" ton="blanc" w={2} o={1} />
    <Forme d="M4 138 H396 V192 H4 Z" ton="bleu" />
    <Ligne d="M30 154 q8 -7 16 0 t16 0 M120 162 q8 -7 16 0 t16 0 M230 152 q8 -7 16 0 t16 0 M320 164 q8 -7 16 0 t16 0" w={2.2} />
    <Tache d="M4 196 q14 -14 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V296 H4 Z" ton="jaune" o={0.95} />
    <Ligne d="M4 196 q14 -14 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" w={4} c="#fffdf6" />
    <Forme d="M246 254 H372 L392 288 H236 Z" ton="rouge" />
    <Ligne d="M270 254 L264 288 M296 254 L294 288 M322 254 L326 288 M348 254 L358 288" w={5} c="#fffaf0" />
    <Perso qui="fatima" x={312} y={276} s={1.36} {...ASSIS} regard={[-2, 3]} tenu={<Forme d="M-15 -24 H15 L18 -6 H-18 Z" ton="blanc" w={2} />} bras={[]} devant={['M-12 -48 Q-28 -34 -14 -14', 'M12 -48 Q28 -36 5 -18']} />
    <Forme d="M40 284 V250 h10 v8 h8 v-8 h10 v8 h8 v-8 h10 V284 Z M54 250 V232 h18 V250 Z" ton="ocre" />
    <Ligne d="M63 232 V214 M63 214 l12 4 l-12 5" w={2.4} />
    <Forme d="M56 284 v-10 a7 7 0 0 1 14 0 v10 Z" ton="encre" w={2} />
    <Perso qui="rashid" x={142} y={288} s={1.28} {...ASSIS} regard={[-3, 2]} bras={['M-12 -48 Q-28 -46 -36 -34', 'M12 -48 Q30 -36 24 -16']} yeux="ouverts" bouche={RIT} />
    <Forme d="M176 268 h22 l-3 20 h-16 Z" ton="vert" w={2.2} />
    <Ligne d="M176 268 q11 -16 22 0" w={2} />
  </Pliee>
)

const TapisRoule = ({ x, y, s = 1, a = 0 }: { x: number; y: number; s?: number; a?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <Forme d="M-34 -9 H34 V9 H-34 Z" ton="rouge" />
    <Ligne d="M-20 -9 V9 M20 -9 V9" w={4} c={LAVIS.ocre} />
    <Forme d="M34 -9 a9 9 0 1 1 -0.1 0 Z" ton="rouge" />
    <Ligne d="M34 -4 a4.4 4.4 0 1 0 4 5" w={1.8} />
  </g>
)
/** La valise est ouverte, et le tapis part aussi. */
const Vacances5 = () => (
  <Pliee mur="aube" sol="brun" y={244} pli={[198, 148, 5]}>
    <Fenetre x={34} y={28} w={92} h={86} ciel="aube">
      <Ligne d="M8 66 Q46 46 84 66" c={LAVIS.orange} w={3} />
      <Ligne d="M60 20 v10 M55 25 h10" c="#fffdf6" w={3} />
    </Fenetre>
    <Forme d="M46 210 H226 V226 H46 Z" ton="blanc" />
    <Forme d="M40 226 H232 V262 H40 Z" ton="brun" />
    <Forme d="M50 262 h12 v24 h-12 Z M210 262 h12 v24 h-12 Z" ton="brun" />
    <Forme d="M74 146 H196 V204 H74 Z" ton="ocre" />
    <Ligne d="M84 156 H186 V196 H84 Z" w={1.8} />
    <Forme d="M66 204 H204 V218 H66 Z" ton="ocre" />
    <Ligne d="M122 214 v8 h26 v-8 M88 204 V218 M182 204 V218" w={3.4} />
    <Forme d="M82 204 Q84 190 100 192 Q112 184 122 194 Q128 188 134 204 Z" ton="vert" w={2.2} />
    <Forme d="M138 204 Q138 188 154 188 H176 Q188 190 188 204 Z" ton="bleu" w={2.2} />
    <Perso qui="rashid" x={300} y={288} s={1.62} bras={[]} tenu={<TapisRoule x={-2} y={-46} s={0.84} a={-6} />} devant={['M-12 -60 Q-32 -46 -22 -36', 'M12 -60 Q32 -46 20 -36']} regard={[-3, 1.6]} />
  </Pliee>
)

/* ---------- La page de Rashîd ---------- */

const CIRE = { rouge: '#cf4f38', vert: '#4f8f4a', bleu: '#3f6fa8', orange: '#e08a2e', brun: '#7a4e2c', violet: '#8a5aa0', gris: '#5a6072' }
/** Un trait de crayon de couleur : il appuie, et il repasse à côté. */
const Cire = ({ d, c = CIRE.gris, w = 6 }: { d: string; c?: string; w?: number }) => (
  <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} strokeWidth={w} opacity="0.8" />
    <path d={d} strokeWidth={w * 0.45} opacity="0.5" transform="translate(2.4 -1.8)" />
  </g>
)
/** Une page de cahier. */
const Lignee = ({ children }: { children: ReactNode }) => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#fffaf0" />
    <path d={Array.from({ length: 9 }, (_, i) => `M0 ${26 + i * 32} H400`).join(' ')} stroke="#bcd6e6" strokeWidth="1.8" />
    {children}
  </>
)
/** `n` doigts au bout d'un bras : il ne les a pas comptés. */
const doigts = (x: number, y: number, n: number) => {
  const vers = Math.atan2(y + 62, x)
  return Array.from({ length: n }, (_, i) => vers + (i - (n - 1) / 2) * 0.44).map((a) => `M${x} ${y} L${(x + Math.cos(a) * 11).toFixed(1)} ${(y + Math.sin(a) * 11).toFixed(1)}`).join(' ')
}
const Bonhomme = ({ x, y, s = 1, a = 0, c, mains = [[-28, -78], [28, -78]], jambes = 'M0 -34 L-15 0 h-9 M0 -34 L15 0 h9', n = [3, 4], natte = false, dort = false }: { x: number; y: number; s?: number; a?: number; c: string; mains?: [number, number][]; jambes?: string; /** Ses doigts, d'une main puis de l'autre. */ n?: [number, number]; natte?: boolean; dort?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <Cire d={`M0 -72 V-34 ${jambes} ${mains.map(([mx, my]) => `M0 -62 L${mx} ${my}`).join(' ')}`} c={c} />
    <Cire d={mains.map(([mx, my], i) => doigts(mx, my, n[i]!)).join(' ')} c={c} w={3.4} />
    <Cire d="M2 -110 q18 1 17 19 q-1 18 -19 18 q-19 0 -18 -19 q1 -18 21 -18" c={c} />
    <Cire d={dort ? 'M-10 -93 q4 4 7 0 M4 -93 q4 4 7 0 M-4 -83 q4 3 8 0' : 'M-7 -95 h0.1 M8 -95 h0.1 M-9 -87 Q0 -75 10 -88'} w={3.4} />
    {natte && <Cire d="M17 -98 q12 6 7 14 q9 5 4 14 q8 5 3 13 M22 -56 h12" c={c} w={5} />}
  </g>
)
const SoleilCire = ({ x, y }: { x: number; y: number }) => <Cire d={`M${x} ${y - 20} q20 0 20 20 q0 20 -20 20 q-20 0 -20 -20 q0 -20 21 -20 ${Array.from({ length: 9 }, (_, i) => (i * 40 * Math.PI) / 180).map((a) => `M${(x + Math.cos(a) * 29).toFixed(1)} ${(y + Math.sin(a) * 29).toFixed(1)} L${(x + Math.cos(a) * 41).toFixed(1)} ${(y + Math.sin(a) * 41).toFixed(1)}`).join(' ')}`} c={CIRE.orange} />

/** Vingt-quatre traits, par paquets de cinq. Le dernier n'en a que quatre. */
const VINGT_QUATRE = Array.from({ length: 24 }, (_, i) => {
  const paquet = Math.floor(i / 5)
  const k = i % 5
  const x = 244 - (paquet % 3) * 84
  const y = paquet < 3 ? 60 : 168
  return k === 4 ? `M${x - 52} ${y + 46} L${x + 9} ${y + 14}` : `M${x - k * 13} ${y + (k % 2) * 4} l${k % 2 ? -3 : 2} 62`
})
const Baton1 = () => (
  <Lignee>
    <Bonhomme x={330} y={272} s={1.5} c={CIRE.rouge} mains={[[-32, -66], [26, -46]]} n={[3, 6]} />
    {VINGT_QUATRE.map((d) => (
      <Cire key={d} d={d} c={CIRE.bleu} w={7} />
    ))}
    <SoleilCire x={54} y={222} />
  </Lignee>
)
/** Une horloge pressée. */
const Baton2 = () => (
  <Lignee>
    <Cire d="M202 34 q86 2 84 86 q-2 84 -88 82 q-84 -2 -82 -86 q2 -82 90 -82" c={CIRE.brun} w={8} />
    <Cire d={Array.from({ length: 12 }, (_, i) => (i * 30 * Math.PI) / 180).map((a) => `M${(200 + Math.cos(a) * 66).toFixed(1)} ${(118 + Math.sin(a) * 66).toFixed(1)} L${(200 + Math.cos(a) * 74).toFixed(1)} ${(118 + Math.sin(a) * 74).toFixed(1)}`).join(' ')} w={5} />
    <Cire d="M200 118 L202 62 M200 118 L236 134" c={CIRE.rouge} w={7} />
    <Cire d="M176 100 h0.1 M224 100 h0.1 M174 148 Q200 172 228 146" w={6} />
    <Cire d="M170 200 L140 256 h-22 M230 200 L262 246 l22 -8 M118 120 L74 92 M284 122 L330 150" c={CIRE.vert} w={7} />
    <Cire d="M74 92 l-14 2 M74 92 l-10 -10 M74 92 l0 -14 M330 150 l14 -4 M330 150 l12 6 M330 150 l6 13 M330 150 l-4 14 M330 150 l12 -14 M330 150 l0 -15" c={CIRE.vert} w={4} />
    <Cire d="M330 214 h40 M340 236 h36 M326 258 h30" c={CIRE.orange} w={5} />
  </Lignee>
)
/** À droite il dort, à gauche il saute. */
const Baton3 = () => (
  <Lignee>
    <Cire d="M204 26 L198 86 L206 142 L199 214 L204 276" w={4} />
    <Cire d="M226 224 H384 M234 224 V262 M378 262 V166" c={CIRE.brun} w={8} />
    <Bonhomme x={236} y={210} s={1.16} a={90} c={CIRE.rouge} dort mains={[[12, -44], [-6, -40]]} jambes="M0 -34 L-6 0 M0 -34 L6 0" n={[2, 2]} />
    <Cire d="M232 214 q14 -26 30 -4 q14 -24 30 -2 q12 -14 20 2" c={CIRE.bleu} w={7} />
    <Cire d="M330 132 a7 7 0 1 1 8 8 a13 13 0 1 1 -14 -16 M296 92 a5 5 0 1 1 6 6 a10 10 0 1 1 -11 -12 M262 60 a3 3 0 1 1 4 4 a7 7 0 1 1 -8 -8" c={CIRE.violet} w={4.4} />
    <Bonhomme x={98} y={214} s={1.42} c={CIRE.vert} mains={[[-30, -100], [30, -102]]} jambes="M0 -34 L-24 -16 L-36 -28 M0 -34 L24 -16 L36 -28" n={[6, 3]} />
    <Cire d="M22 272 H176 M70 252 l-8 -14 M98 250 v-16 M126 252 l8 -14" c={CIRE.orange} w={6} />
  </Lignee>
)
/** Cinq bonshommes, un ballon. On reconnaît quelqu'un. */
const Baton4 = () => (
  <Lignee>
    <Cire d="M10 268 Q200 258 392 268" c={CIRE.vert} w={7} />
    <Bonhomme x={350} y={262} s={1.14} c={CIRE.brun} n={[4, 3]} />
    <Bonhomme x={272} y={264} s={1.24} c={CIRE.violet} natte mains={[[-30, -92], [28, -84]]} n={[6, 4]} />
    <Bonhomme x={194} y={262} s={1.1} c={CIRE.bleu} mains={[[-26, -58], [28, -90]]} n={[3, 2]} />
    <Bonhomme x={120} y={264} s={1.24} c={CIRE.rouge} mains={[[-30, -90], [28, -72]]} jambes="M0 -34 L-15 0 h-9 M0 -34 L28 -14 l8 -6" n={[7, 3]} />
    <Bonhomme x={44} y={262} s={1.06} c={CIRE.orange} n={[2, 6]} />
    <Cire d="M166 214 q17 0 17 17 q0 17 -17 17 q-17 0 -17 -17 q0 -17 18 -17 M152 224 q14 12 30 0 M166 214 v34" c={CIRE.rouge} w={5} />
    <SoleilCire x={352} y={54} />
  </Lignee>
)

/** Celui-ci est de sa sœur : le cahier est fermé, la porte est ouverte. */
const CahierFerme = () => (
  <Pliee mur="jaune" sol="brun" y={246} pli={[201, 151]}>
    <Forme d="M22 246 V52 H118 V246 Z" ton="bleu" />
    <Tache d="M24 178 Q70 160 116 176 V244 H24 Z" ton="vert" o={0.9} />
    <Astre x={62} y={92} r={14} />
    <Forme d="M118 246 V52 L152 40 V268 Z" ton="brun" />
    <Ligne d="M126 74 L145 67 V142 L126 146 Z M126 162 L145 162 V240 L126 234 Z" w={2} />
    <Ligne d="M18 250 V48 H122" w={4} />
    <Forme d="M254 190 H392 L398 206 H248 Z" ton="brun" />
    <Forme d="M262 206 h12 V288 h-12 Z M374 206 h12 V288 h-12 Z M274 218 H374 V240 H274 Z" ton="brun" />
    <Forme d="M288 174 H362 L368 192 H282 Z" ton="rouge" />
    <Forme d="M282 192 H368 V198 H282 Z" ton="blanc" w={2} />
    <Forme d="M302 176 L346 170 L348 176 L304 182 Z M302 176 L292 181 L304 182 Z" ton="ocre" w={2} />
    <Perso qui="rashid" x={200} y={288} s={1.6} jambes="M-7 -26 L-16 -4 h-6 M7 -26 L13 -6 h5" bras={['M-12 -60 Q-32 -70 -36 -90']} tenu={<Balle x={24} y={-44} r={13} />} devant={['M12 -60 Q34 -62 32 -40']} regard={[-3, 0]} yeux="rient" bouche={RIT} />
  </Pliee>
)

export const PHOTOS_14 = {
  temps1: Temps1, temps2: Temps2, temps3: Temps3, temps4: Temps4, temps5: Temps5,
  ramadan1: Ramadan1, ramadan2: Ramadan2, ramadan3: Ramadan3, ramadan4: Ramadan4, ramadan5: Ramadan5,
  jeu1: Jeu1, jeu2: Jeu2, jeu3: Jeu3, jeu4: Jeu4, jeu5: Jeu5,
  vacances1: Vacances1, vacances2: Vacances2, vacances3: Vacances3, vacances4: Vacances4, vacances5: Vacances5,
  baton1: Baton1, baton2: Baton2, baton3: Baton3, baton4: Baton4, cahierferme: CahierFerme,
} satisfies Record<string, () => ReactNode>

/* ---------- La dernière page (400 × 300) ---------- */

/** Une main ouverte, et ses cinq doigts. */
const Cinq = ({ x, y, a = 0 }: { x: number; y: number; a?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <Membre d="M-4 -2 L-8 -11 M-1.4 -3 L-2.8 -14 M1.6 -3 L3 -14 M4 -2 L8.4 -11 M5 2 L12 -1" ton="peau" l={2.6} w={1.5} />
    <Forme d="M0 -5.6 a6 6 0 1 0 0.1 0 Z" ton="peau" w={2} />
  </g>
)
/** Il roule, la béquille relevée. Derrière, elle ne le tient plus. */
export const Roule = () => (
  <Pliee mur="bleu" sol="vert" y={238} pli={[200, 150]}>
    <Astre x={352} y={44} r={18} />
    <Arbre x={30} y={236} s={0.94} saison="ete" />
    <Forme d="M206 60 q-14 0 -10 -12 q4 -10 16 -6 q8 -12 20 -2 q12 -2 12 10 q0 10 -12 10 Z" ton="blanc" w={2.2} />
    <Tache d="M6 250 Q200 238 394 250 V290 H6 Z" ton="creme" o={0.95} />
    <g>
      {[104, 212].map((x) => (
        <g key={x}>
          <circle cx={x} cy="230" r="34" fill="none" stroke={TRAIT} strokeWidth="7" />
          <circle cx={x} cy="230" r="34" fill="none" stroke={LAVIS.gris} strokeWidth="2.4" />
          <Ligne d={Array.from({ length: 6 }, (_, i) => (i * 30 * Math.PI) / 180).map((a) => `M${(x - Math.cos(a) * 30).toFixed(1)} ${(230 - Math.sin(a) * 30).toFixed(1)} L${(x + Math.cos(a) * 30).toFixed(1)} ${(230 + Math.sin(a) * 30).toFixed(1)}`).join(' ')} w={1.2} o={0.6} />
        </g>
      ))}
      <Membre d="M104 230 L119 166 M121 178 L160 232 L212 230 L176 180 L160 232 M122 178 L176 180 M176 180 L173 170 M119 166 L122 152 L108 148" ton="rouge" l={4.4} />
      <Forme d="M160 166 Q178 160 194 166 Q192 174 178 174 Q164 174 160 166 Z" ton="encre" w={2.2} />
      {/* La béquille, relevée le long de la roue. */}
      <Membre d="M196 236 L238 226 l5 5" ton="ocre" l={4} />
      <Forme d="M160 224 a8 8 0 1 0 0.1 0 Z" ton="ocre" w={2.2} />
      <Ligne d="M160 232 L148 247 M160 232 L172 217 M142 248 h12 M166 216 h12" w={3} />
    </g>
    <Perso qui="rashid" x={176} y={196} s={1.22} tilt={-7} jambes="M6 -26 L-12 -4 L-2 15 h-6 M-4 -26 L-26 4 L-20 40 h-7" bras={['M-12 -60 Q-34 -56 -46 -42']} devant={['M12 -60 Q-12 -42 -44 -38']} yeux="rient" bouche="M-8 4 Q0 22 8 4 Z" />
    <Ligne d="M170 60 q12 -6 20 0 M176 70 q12 -3 18 4" w={2.4} />
    <Perso qui="fatima" x={320} y={278} s={1.32} flip tilt={-5} jambes="M6 -20 L20 -14 L25 -2 h6 M-6 -20 L-15 -10 L-28 -14 v-6" bras={['M12 -60 Q28 -76 27 -100', 'M-12 -60 Q-28 -76 -29 -98']} yeux="rient" bouche={RIT} />
    <Cinq x={273} y={148} a={-8} />
    <Cinq x={347} y={144} a={8} />
    <Ligne d="M250 214 h22 M252 234 h16 M232 268 h26 M66 268 h-22 M150 276 h-24" c={LAVIS.ocre} w={3.4} />
  </Pliee>
)

/* ---------- Trois vitrines (400 × 240), sous leur enseigne ---------- */

const Trottoir = () => (
  <>
    <path d="M0 212 H400 V240 H0 Z" fill="#cdbb96" />
    <path d="M0 212 H400 V218 H0 Z" fill="#e6d8b8" />
    <path d="M70 218 V240 M180 218 V240 M300 218 V240" stroke="#b5a27a" strokeWidth="2" />
  </>
)
const Store = ({ a, b }: { a: string; b: string }) => (
  <>
    {Array.from({ length: 10 }, (_, i) => (
      <path key={i} d={`M${i * 40} 0 H${i * 40 + 40} V28 a20 14 0 0 1 -40 0 Z`} fill={i % 2 ? b : a} />
    ))}
    <path d="M0 0 H400 V7 H0 Z" fill="#000" opacity="0.14" />
  </>
)
const PorteVitree = ({ x, tone }: { x: number; tone: string }) => (
  <>
    <path d={`M${x} 58 H${x + 84} V214 H${x} Z`} fill={tone} />
    <path d={`M${x + 10} 68 H${x + 74} V178 H${x + 10} Z`} fill="#d7ecf2" />
    <path d={`M${x + 18} 118 L${x + 52} 74 M${x + 18} 140 L${x + 66} 78`} stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
    <path d={`M${x + 16} 186 H${x + 68} V206 H${x + 16} Z`} fill="#000" opacity="0.14" />
    <circle cx={x + 68} cy="146" r="4.6" fill="#f2c53d" />
  </>
)

const Agence = () => (
  <>
    <path d="M0 0 H400 V214 H0 Z" fill="#e9d9b6" />
    <Trottoir />
    <path d="M18 48 H284 V200 H18 Z" fill="#0b5f7a" />
    <path d="M28 58 H274 V190 H28 Z" fill="#dff1f7" />
    <PorteVitree x={302} tone="#0b5f7a" />
    <path d="M28 58 H110 V126 H28 Z" fill="#fff" />
    <path d="M34 64 H104 V120 H34 Z" fill="#86d0ef" />
    <path d="M34 98 H104 V120 H34 Z" fill="#f8dc95" />
    <circle cx="88" cy="78" r="8" fill="#ffc53d" />
    <path d="M56 112 Q60 96 56 84 M56 84 q-11 -4 -14 6 M56 84 q10 -8 16 1 M56 84 q-1 -8 -9 -9" stroke="#3f9d5a" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M192 58 H274 V126 H192 Z" fill="#fff" />
    <path d="M198 64 H268 V120 H198 Z" fill="#cfeaf5" />
    <path d="M198 120 L222 82 L238 104 L250 88 L268 120 Z" fill="#6f8fae" />
    <path d="M222 82 L213 96 L221 94 L228 99 L231 94 Z M250 88 L244 96 L250 96 L254 98 Z" fill="#fff" />
    <g transform="translate(150 92) rotate(-10)">
      <path d="M0 -34 V-16" stroke="#7b8493" strokeWidth="1.6" />
      <path d="M-32 0 Q-33 -10 -20 -10 H16 L28 -24 H36 L31 -5 Q31 5 20 5 H-22 Q-31 5 -32 0 Z" fill="#fff" stroke="#8fb3c6" strokeWidth="2" strokeLinejoin="round" />
      <path d="M-4 0 L14 20 H24 L14 0 Z" fill="#e2453a" />
      <path d="M-18 -3 h.1 M-9 -3 h.1 M0 -3 h.1 M9 -3 h.1" stroke="#0b5f7a" strokeWidth="3.4" strokeLinecap="round" />
    </g>
    <circle cx="70" cy="160" r="24" fill="#4ba3cf" />
    <path d="M56 146 q10 -8 16 0 q-2 10 -12 9 Z M74 158 q14 -5 16 6 q-6 14 -14 8 Z M54 166 q8 -2 9 8 l-4 5 Z" fill="#6fbf62" />
    <path d="M46 150 A28 28 0 0 0 88 182 M70 186 V190 M58 190 H82" stroke="#a87b1e" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M150 152 v-6 q0 -4 4 -4 h12 q4 0 4 4 v6" stroke="#8a4b22" strokeWidth="4" fill="none" />
    <path d="M130 152 H190 Q194 152 194 156 V186 Q194 190 190 190 H130 Q126 190 126 186 V156 Q126 152 130 152 Z" fill="#c9632f" />
    <path d="M140 152 V190 M180 152 V190" stroke="#8a3f16" strokeWidth="4" />
    <path d="M206 190 V170 Q206 164 212 164 H244 Q250 164 250 170 V190 Z" fill="#0ea5a4" />
    <path d="M219 164 v-5 h18 v5 M206 176 H250" stroke="#0b7a79" strokeWidth="4" fill="none" />
    <path d="M40 176 L120 66 M58 186 L150 60" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.35" />
  </>
)

const Cagette = ({ x, y, tone, dark, children }: { x: number; y: number; tone: string; dark: string; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    {[[8, -4], [22, -7], [36, -4], [50, -7], [64, -4], [15, -14], [29, -17], [43, -15], [57, -15]].map(([cx, cy]) => (
      <g key={cx}>
        <circle cx={cx} cy={cy} r="8" fill={tone} />
        <path d={`M${cx! - 4} ${cy! - 3} q2 -3 5 -2`} stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
      </g>
    ))}
    {children}
    <path d="M0 0 H72 L68 32 H4 Z" fill="#c98d52" />
    <path d="M1 10 H71 M3 21 H69" stroke={dark} strokeWidth="2.6" opacity="0.5" />
  </g>
)
const Epicerie = () => (
  <>
    <path d="M0 0 H400 V214 H0 Z" fill="#f0e2c4" />
    <path d="M20 40 H288 V150 H20 Z" fill="#7a5230" />
    <path d="M28 48 H280 V146 H28 Z" fill="#5a3a22" />
    <path d="M28 84 H280 M28 120 H280" stroke="#a87b42" strokeWidth="5" />
    {[['#e2674a', 40], ['#f2c53d', 60], ['#e2674a', 80], ['#0ea5a4', 104], ['#0ea5a4', 124], ['#fff', 146], ['#7c5aa6', 236], ['#f2c53d', 256]].map(([tone, x]) => (
      <path key={x} d={`M${x} 60 h14 v21 h-14 Z`} fill={tone as string} />
    ))}
    {[['#4caf72', 40], ['#fff', 62], ['#fff', 82], ['#e11d74', 106], ['#f59e42', 236], ['#4caf72', 256]].map(([tone, x]) => (
      <path key={x} d={`M${(x as number) + 3} 94 h8 v5 q4 2 4 6 v12 h-16 v-12 q0 -4 4 -6 Z`} fill={tone as string} />
    ))}
    <Personnage look={FIGURES.homme} x={196} y={214} s={0.98} right="leve" face="rire" still />
    <path d="M300 48 H384 V214 H300 Z" fill="#2f7d4f" />
    <path d="M310 58 H374 V204 H310 Z" fill="#2b2118" />
    <path d="M326 58 V96 M342 58 V90 M358 58 V98" stroke="#a87b42" strokeWidth="2" />
    <path d="M320 96 q6 -8 12 0 q-1 22 -6 24 q-5 -2 -6 -24 Z M336 90 q6 -8 12 0 q-1 22 -6 24 q-5 -2 -6 -24 Z M352 98 q6 -8 12 0 q-1 22 -6 24 q-5 -2 -6 -24 Z" fill="#f2c53d" />
    <Trottoir />
    <path d="M10 188 H292 V198 H10 Z" fill="#a8672f" />
    <path d="M20 198 h10 v18 h-10 Z M272 198 h10 v18 h-10 Z" fill="#7a4a1e" />
    <Cagette x={14} y={158} tone="#f59e42" dark="#8a5426" />
    <Cagette x={92} y={158} tone="#e2453a" dark="#8a5426" />
    <Cagette x={216} y={158} tone="#7a3f1a" dark="#8a5426" />
    <Store a="#2f9a5b" b="#fff" />
  </>
)

const Jouets = () => (
  <>
    <path d="M0 0 H400 V214 H0 Z" fill="#f3d9c4" />
    <Trottoir />
    <path d="M116 48 H382 V202 H116 Z" fill="#b3402e" />
    <path d="M126 58 H372 V192 H126 Z" fill="#fff0cf" />
    <PorteVitree x={16} tone="#b3402e" />
    <path d="M126 128 H372 V136 H126 Z" fill="#c98d52" />
    <circle cx="160" cy="104" r="24" fill="#e2453a" />
    <path d="M140 90 Q160 108 180 90 M146 122 Q160 102 144 86 M174 122 Q160 102 176 86" stroke="#fff6e2" strokeWidth="4.4" fill="none" strokeLinecap="round" />
    <g transform="translate(228 128)">
      <circle cx="-13" cy="-55" r="8" fill="#a8672f" />
      <circle cx="13" cy="-55" r="8" fill="#a8672f" />
      <circle cx="0" cy="-43" r="18" fill="#c98d52" />
      <path d="M-20 0 Q-24 -28 0 -29 Q24 -28 20 0 Z" fill="#c98d52" />
      <ellipse cx="0" cy="-37" rx="8" ry="6" fill="#f3dcb8" />
      <path d="M-7 -46 h.1 M7 -46 h.1 M0 -39 h.1" stroke="#2b2118" strokeWidth="4.4" strokeLinecap="round" />
      <ellipse cx="0" cy="-11" rx="11" ry="10" fill="#f3dcb8" />
      <circle cx="-17" cy="-3" r="7" fill="#a8672f" />
      <circle cx="17" cy="-3" r="7" fill="#a8672f" />
    </g>
    <path d="M300 62 L334 78 L322 116 L288 102 Z" fill="#0ea5a4" />
    <path d="M300 62 L322 116 M288 102 L334 78" stroke="#fff" strokeWidth="2.6" />
    <path d="M322 116 q14 4 10 12 M346 66 q-6 14 6 22 q12 8 2 22" stroke="#e11d74" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <g transform="translate(150 190)">
      <path d="M-18 -8 V-17 Q-18 -21 -13 -21 L-6 -32 H11 L18 -21 H25 Q30 -20 30 -14 V-8 Z" fill="#3b82b8" />
      <path d="M-4 -22 L1 -28 H8 L13 -22 Z" fill="#dff1f7" />
      <circle cx="-7" cy="-7" r="7" fill="#2b2118" />
      <circle cx="18" cy="-7" r="7" fill="#2b2118" />
    </g>
    <g transform="translate(214 190)">
      <path d="M-20 -8 V-16 Q-20 -20 -15 -20 L-8 -31 H9 L16 -20 H23 Q28 -19 28 -13 V-8 Z" fill="#f2c53d" />
      <path d="M-6 -21 L-1 -27 H6 L11 -21 Z" fill="#dff1f7" />
      <circle cx="-9" cy="-7" r="7" fill="#2b2118" />
      <circle cx="16" cy="-7" r="7" fill="#2b2118" />
    </g>
    <g transform="translate(312 190)" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="-28" cy="-17" r="15" stroke="#2b2118" strokeWidth="5" />
      <circle cx="28" cy="-17" r="15" stroke="#2b2118" strokeWidth="5" />
      <path d="M-28 -17 L-18 -40 H14 L0 -17 Z M0 -17 L-20 -40 M28 -17 L13 -44 L22 -47 M-24 -44 H-13" stroke="#e2453a" strokeWidth="5" />
    </g>
    <path d="M140 122 L236 64 M150 186 L262 140" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.35" />
    <Store a="#e2674a" b="#fff6e2" />
  </>
)

/** Le dessin d'une boutique, et la couleur de son enseigne : l'écriture y est blanche. */
export const VITRINES = {
  voyages: { Dessin: Agence, enseigne: '#0b5f7a' },
  epicerie: { Dessin: Epicerie, enseigne: '#1f6b43' },
  jouets: { Dessin: Jouets, enseigne: '#a5371f' },
} satisfies Record<string, { Dessin: () => ReactNode; enseigne: string }>
export type VitrineName = keyof typeof VITRINES

/* ---------- Le vieux dictionnaire ---------- */

/** Fermé, vu de face (190 × 270) : un livre arabe, le dos à droite. La page l'étire à la hauteur de ses signets. */
export const Reliure = () => (
  <>
    <path d="M4 14 H176 V256 H4 Z" fill="#f3e4c0" />
    <path d="M8 16 V254 M12 16 V254" stroke="#d3bd8c" strokeWidth="1.6" />
    <path d="M16 6 H168 Q186 6 186 22 V248 Q186 264 168 264 H16 Z" fill="#7a4a2c" />
    <path d="M156 6 H168 Q186 6 186 22 V248 Q186 264 168 264 H156 Z" fill="#5c351d" />
    <path d="M156 44 H186 M156 52 H186 M156 218 H186 M156 226 H186" stroke="#d9a94e" strokeWidth="2.6" />
    <path d="M28 20 H144 V250 H28 Z" fill="none" stroke="#d9a94e" strokeWidth="3" />
    <path d="M34 26 H138 V244 H34 Z" fill="none" stroke="#d9a94e" strokeWidth="1.2" />
    <path d="M28 20 h26 l-26 26 Z M144 20 h-26 l26 26 Z M28 250 h26 l-26 -26 Z M144 250 h-26 l26 -26 Z" fill="#d9a94e" opacity="0.85" />
    <g transform="translate(86 135)" fill="none" stroke="#d9a94e" strokeWidth="2.6" strokeLinejoin="round">
      <path d="M-26 -26 H26 V26 H-26 Z" />
      <path d="M-26 -26 H26 V26 H-26 Z" transform="rotate(45)" />
      <circle r="13" fill="#d9a94e" opacity="0.85" />
    </g>
    <path d="M22 60 l-6 8 M20 200 l-4 14 M60 10 h20 M104 260 h26 M150 150 v22" stroke="#a87350" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
  </>
)

/** Sur l'étagère, dans la poussière : il bâille, un coin de papier dépasse, et quelqu'un boude à la fenêtre (800 × 450). */
export const VieuxDictionnaire = () => (
  <>
    <path d="M0 0 H800 V450 H0 Z" fill="#f3e6cf" />
    {Array.from({ length: 11 }, (_, i) => (
      <path key={i} d={`M${20 + i * 76} 0 V450`} stroke="#ead7b6" strokeWidth="12" />
    ))}
    <path d="M288 -10 H512 V176 H288 Z" fill="#fff" />
    <path d="M300 -10 H500 V166 H300 Z" fill="#c4e6f5" />
    <Cloud x={346} y={38} s={0.62} />
    <path d="M300 132 Q350 104 420 122 T500 116 V166 H300 Z" fill="#8cc874" />
    <path d="M438 118 L464 92 L492 118 V166 H442 V122 Z" fill="#fdf6e8" />
    <path d="M430 122 L464 88 L500 122 L494 128 L464 99 L436 128 Z" fill="#c9573f" />
    <path d="M274 172 H526 V188 H274 Z" fill="#d9b27c" />
    {/* De dos, la tête tournée : il a tout vu. */}
    <g transform="translate(386 174)">
      <path d="M22 -8 Q52 -4 50 20 Q48 42 62 40" stroke="#e08a35" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M-30 0 Q-36 -48 0 -56 Q36 -48 30 0 Z" fill="#f0a04b" />
      <path d="M0 -40 V-26 M-14 -34 Q-16 -24 -12 -16 M14 -34 Q16 -24 12 -16 M0 -18 V-6" stroke="#c9752a" strokeWidth="4" fill="none" strokeLinecap="round" />
      <TeteChat x={0} y={-38} s={1.06} tilt={-5} />
      <path d="M-18 -66 Q-11 -71 -4 -66 V-60.6 H-18 Z M4 -67 Q11 -72 18 -67.4 V-62 H4 Z" fill="#f0a04b" />
      <path d="M-17 -60.6 H-4.6 M4.6 -61.6 H17" stroke="#7a4a1e" strokeWidth="2.6" strokeLinecap="round" />
    </g>
    <Personnage look={FIGURES.yusuf} x={136} y={506} s={2.02} right="tendu" face="surpris" still />
    <Personnage look={FIGURES.layla} x={664} y={506} s={1.94} right="leve" face="sourire" still hold={<path d="M-3 -20 L3 -20 L3 10 L0 18 L-3 10 Z" fill="#f59e42" stroke="#b5722a" strokeWidth="1.4" />} />
    <path d="M0 306 H800 V350 H0 Z" fill="#dda66c" />
    <path d="M0 350 H800 V376 H0 Z" fill="#b0733b" />
    <path d="M0 376 H800 V450 H0 Z" fill="#c9a97a" opacity="0.45" />
    <path d="M70 376 H104 L88 450 H70 Z M730 376 H696 L712 450 H730 Z" fill="#8a5426" />
    {/* La poussière, et la forme de celui qui dormait là. */}
    <path d="M150 330 Q170 312 400 310 Q640 311 662 330 Q640 347 400 348 Q168 347 150 330 Z" fill="#cbbfa6" opacity="0.85" />
    <path d="M536 329 Q540 316 584 316 Q628 317 630 330 Q628 342 590 343 Q572 343 562 339 Q542 342 536 329 Z" fill="#dda66c" />
    <path d="M160 338 h.1 M182 330 h.1 M206 338 h.1" stroke="#dda66c" strokeWidth="9" strokeLinecap="round" />
    <ellipse cx="408" cy="334" rx="140" ry="10" fill="#000" opacity="0.16" />
    {/* Le dos est à droite ; la gueule s'ouvre à gauche. */}
    <path d="M286 322 H520 Q536 322 536 306 V238 Q536 226 524 224 L286 184 Z" fill="#5c351d" />
    <path d="M290 318 H516 V236 L280 196 Q292 256 290 318 Z" fill="#fff3d6" />
    <path d="M516 306 L292 310 M516 296 L293 294 M516 286 L293 276 M516 276 L292 258 M516 266 L290 240 M516 256 L287 222 M516 246 L283 208" stroke="#dcc594" strokeWidth="2.4" fill="none" />
    <path d="M518 262 L300 236 L292 262 L302 282 L518 272 Z" fill="#6b4a33" opacity="0.32" />
    {/* Le coin de papier. */}
    <path d="M340 262 L256 238 L244 270 L268 286 L340 272 Z" fill="#e5bd80" stroke="#b98f4e" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M256 238 L268 286 M262 252 L332 266" stroke="#c99f5e" strokeWidth="2" fill="none" />
    <path d="M276 184 L526 222 Q540 226 538 236 L276 197 Z" fill="#7a4a2c" />
    <path d="M278 188 L524 226" stroke="#d9a94e" strokeWidth="2.6" />
    <path d="M280 318 H522 Q538 318 538 306 V312 Q538 328 522 328 H280 Z" fill="#7a4a2c" />
    <path d="M520 240 H537 M520 250 H537 M520 292 H537 M520 302 H537" stroke="#d9a94e" strokeWidth="3" />
  </>
)
