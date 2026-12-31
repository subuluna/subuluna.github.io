import { illustration } from '../Illustration'
import { Etiquettes } from './etiquettes'
/** Les grands dessins de « Lire l'arabe » en livre : la lettre et ce qu'elle rappelle, les photos du paquet, la couverture, la page du Coran. */
import type { ReactNode } from 'react'
import { Chameau, Pose } from '../livre/objets'
import { FIGURES, TeteDeDos } from '../livre/personnages'
import { Cloud, Palm } from '../scenes/parts'
import { CorpsDeJarre, Eclat, ENCRE, Olive, Timbre, Trait } from './pieces'
import { Carton, Grenier, MEMOS_01, PHOTOS_01 } from './tableaux-01'
import { Cuisine, MEMOS_02, PHOTOS_02, Sonnette } from './tableaux-02'
import { Coin, Enveloppe, MEMOS_04, PHOTOS_04 } from './tableaux-04'
import { Fenetre, GrandeFeuille, MEMOS_05, PHOTOS_05 } from './tableaux-05'
import { Cabane, MEMOS_06, PHOTOS_06, Verre } from './tableaux-06'
import { Journee, MEMOS_07, PHOTOS_07, Septieme } from './tableaux-07'
import { MEMOS_08, Papier, Pas, PHOTOS_08 } from './tableaux-08'
import { Chemin, MEMOS_09, PHOTOS_09, Signature } from './tableaux-09'
import { Coussins, MEMOS_10, PageBlanche, PHOTOS_10 } from './tableaux-10'
import { Brouillon, MEMOS_11, PHOTOS_11, Pull } from './tableaux-11'
import { Appel, MEMOS_12, PHOTOS_12, Sechoir } from './tableaux-12'
import { Corde, DeuxEnfants, PHOTOS_13 } from './tableaux-13'
import { PHOTOS_14, Roule, VieuxDictionnaire } from './tableaux-14'
import { Fauteuil, MEMOS_15, Mouchoir, PHOTOS_15 } from './tableaux-15'
import { COUVERTURES_16, PHOTOS_16, Valises } from './tableaux-16'

export type { VitrineName } from './tableaux-14'

const PEAU = FIGURES.bilal.skin!
const MANCHE = FIGURES.bilal.robe

/* ---------- La lettre et ce qu'elle rappelle (320 × 240) : le vrai tracé, posé sur le dessin ---------- */

const Canape = () => (
  <>
    <ellipse cx="150" cy="218" rx="116" ry="8" fill="#000" opacity="0.12" />
    <path d="M66 204 h16 v14 h-16 z M212 204 h16 v14 h-16 z" fill="#8a4b22" />
    <path d="M176 212 V46 q0 -24 24 -24 h16 q24 0 24 24 V212 Z" fill="#f0a254" />
    <path d="M232 40 q-6 -10 -18 -10" stroke="#ffd9ab" strokeWidth="6" fill="none" strokeLinecap="round" />
    <rect x="52" y="152" width="184" height="58" rx="18" fill="#f8c389" />
    <path d="M86 206 H222" stroke="#e39347" strokeWidth="4" strokeLinecap="round" />
    <rect x="42" y="128" width="40" height="82" rx="19" fill="#f0a254" />
    <g transform="rotate(-7 135 108)">
      <rect x="90" y="62" width="90" height="92" rx="20" fill="#9fdcd6" />
      <rect x="98" y="70" width="74" height="76" rx="14" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="7 7" />
    </g>
    <Trait x={160} y={190} size={200}>
      ك
    </Trait>
  </>
)

const Serpent = () => (
  <>
    <ellipse cx="156" cy="206" rx="124" ry="11" fill="#e8cb94" />
    <clipPath id="porte-serpent">
      <text x="152" y="146" textAnchor="middle" fontSize="230" fontFamily="Amiri">
        س
      </text>
    </clipPath>
    <Trait x={152} y={146} size={230} fill="#2f8f4e">
      س
    </Trait>
    <g clipPath="url(#porte-serpent)" stroke="#9bd88f" strokeWidth="7">
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M${20 + i * 22} 40 l-34 170`} />
      ))}
    </g>
    <path d="M234 98 Q228 44 252 40 Q282 34 288 50 Q288 64 270 68 Q256 72 254 100 Z" fill="#2f8f4e" />
    <circle cx="262" cy="49" r="6.4" fill="#fff" />
    <circle cx="264" cy="49" r="3.2" fill={ENCRE} />
    <path d="M285 54 q10 4 16 -1 M301 53 l8 -5 M301 53 l8 5" stroke="#e11d74" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M272 61 q6 2 11 -2" stroke={ENCRE} strokeWidth="2" fill="none" strokeLinecap="round" />
    {[0, 1, 2].map((i) => (
      <text key={i} x={222 - i * 26} y={36 - i * 5} textAnchor="middle" fontSize={30 - i * 5} fontFamily="var(--font-display)" fontWeight="600" fill="#f97316" opacity={1 - i * 0.22}>
        s
      </text>
    ))}
  </>
)

const Miroir = () => (
  <>
    <ellipse cx="86" cy="226" rx="62" ry="7" fill="#000" opacity="0.12" />
    <ellipse cx="238" cy="206" rx="54" ry="7" fill="#000" opacity="0.12" />
    <path d="M58 204 L46 226 M114 204 L126 226" stroke="#8a4b22" strokeWidth="9" strokeLinecap="round" />
    <rect x="16" y="10" width="140" height="206" rx="66" fill="#d98a12" />
    <rect x="21.5" y="15.5" width="129" height="195" rx="61" fill="none" stroke="#ffd98a" strokeWidth="2.6" strokeDasharray="3 9" />
    <rect x="28" y="22" width="116" height="182" rx="55" fill="#d9f0f7" />
    <path d="M46 78 L84 36 M44 108 L104 42" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    <Trait x={87} y={172} size={168}>
      ل
    </Trait>
    <path d="M206 66 V186 H270" stroke="#f97316" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M201 66 V120" stroke="#ffc08a" strokeWidth="5" strokeLinecap="round" />
  </>
)

const Jarre = () => (
  <>
    <CorpsDeJarre />
    <g transform="translate(176 142)">
      <Olive />
    </g>
    <Trait x={160} y={105} size={230}>
      ج
    </Trait>
  </>
)

export const MEMOS = { canape: Canape, serpent: Serpent, miroir: Miroir, jarre: Jarre, ...MEMOS_01, ...MEMOS_02, ...MEMOS_04, ...MEMOS_05, ...MEMOS_06, ...MEMOS_07, ...MEMOS_08, ...MEMOS_09, ...MEMOS_10, ...MEMOS_11, ...MEMOS_12, ...MEMOS_15 } satisfies Record<string, () => ReactNode>
export type MemoName = keyof typeof MEMOS

/* ---------- Les photos du paquet (400 × 300), puis les dessins de Karîm ---------- */

const PhotoMontagne = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#c4e6f5" />
    <path d="M0 150 H400 V230 H0 Z" fill="#fde9c8" opacity="0.8" />
    <circle cx="330" cy="54" r="42" fill="#fff3c4" opacity="0.6" />
    <circle cx="330" cy="54" r="26" fill="#ffe08a" />
    <Cloud x={92} y={58} s={0.8} />
    <Cloud x={224} y={34} s={0.5} />
    <path d="M-4 226 L38 168 L70 178 L120 104 Q138 82 158 106 L186 138 L214 114 Q232 100 250 122 L296 170 L336 154 L404 214 V240 H-4 Z" fill="#c07a45" />
    <path d="M-4 226 L38 168 L70 178 L120 104 Q138 82 158 106 L150 146 L116 164 L104 204 L58 226 Z" fill="#d99a62" />
    <path d="M214 114 Q232 100 250 122 L244 158 L222 174 L212 214 H186 L196 150 Z" fill="#d99a62" />
    <path d="M140 96 L150 146 M176 128 L188 176 M232 108 L244 158 M280 154 L290 192 M336 154 L332 190" stroke="#96562a" strokeWidth="4" strokeLinecap="round" />
    <path d="M-4 216 Q200 196 404 216 V300 H-4 Z" fill="#ecd09a" />
    {[
      [54, 226, 46, 34],
      [104, 232, 34, 26],
      [300, 228, 52, 38],
      [352, 234, 36, 26],
    ].map(([x, y, w, h]) => (
      <g key={x}>
        <path d={`M${x! - w! / 2} ${y! - h!} h${w} v${h} h${-w!} z`} fill="#fdf6e8" />
        <path d={`M${x! - w! / 2 - 3} ${y! - h! - 5} h${w! + 6} v7 h${-w! - 6} z`} fill="#d98a52" />
        <path d={`M${x! - 5} ${y} v-12 a5 5 0 0 1 10 0 v12 z`} fill="#17a3a0" />
      </g>
    ))}
    <Palm x={168} y={262} s={0.36} />
    <Palm x={222} y={256} s={0.28} tone="#52ad69" />
    <Palm x={382} y={284} s={0.46} />
    <Palm x={18} y={286} s={0.42} tone="#52ad69" />
    <path d="M96 300 Q170 262 262 300" fill="#dfbd80" />
  </>
)

const PhotoPorte = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#f7dfb6" />
    <path d="M0 26 H96 M0 74 H130 M0 122 H40 M340 40 H400 M322 96 H400 M330 200 H400" stroke="#ecca96" strokeWidth="6" strokeLinecap="round" />
    <path d="M0 252 H400 V300 H0 Z" fill="#dcb57a" />
    <path d="M0 274 H400" stroke="#c99a5c" strokeWidth="3" />
    <path d="M158 254 V96 a80 80 0 0 1 160 0 V254 Z" fill="#fffaf0" />
    <path d="M170 254 V97 a68 68 0 0 1 136 0 V254 Z" fill="#0b7a79" />
    <path d="M180 254 V98 a58 58 0 0 1 116 0 V254 Z" fill="#19b5b1" />
    <path d="M238 40 V254" stroke="#0b7a79" strokeWidth="6" />
    <path d="M181 110 H295 M180 182 H296" stroke="#0b7a79" strokeWidth="6" />
    {[128, 200].map((y) =>
      [192, 252].map((x) => (
        <path key={`${x}/${y}`} d={`M${x} ${y} h34 v38 h-34 z`} fill="none" stroke="#8fe0db" strokeWidth="3" />
      )),
    )}
    <path d="M238 62 l7 10 l12 2 l-9 9 l2 12 l-12 -6 l-12 6 l2 -12 l-9 -9 l12 -2 z" fill="#ffd98a" />
    <circle cx="229" cy="150" r="6" fill="none" stroke="#ffd166" strokeWidth="3.6" />
    <circle cx="247" cy="150" r="6" fill="none" stroke="#ffd166" strokeWidth="3.6" />
    <path d="M334 100 h34 v52 h-34 z" fill="#a85a26" />
    <path d="M342 108 h18 v36 h-18 z M351 108 v36 M342 126 h18" fill="#6b3a18" stroke="#d98a52" strokeWidth="2.6" />
    <Pose x={86} y={270} s={1.62}>
      <Chameau />
    </Pose>
    <path d="M340 262 l5 24 h28 l5 -24 z" fill="#d9693f" />
    <path d="M359 262 q-22 -14 -18 -34 q14 6 18 24 q0 -26 10 -34 q8 16 0 34 q10 -12 18 -10 q-4 16 -20 20 z" fill="#4fa85c" />
  </>
)

/** Bilâl est assis en tailleur, de dos ; la table basse et la feuille dépassent à gauche. */
const PhotoAssis = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#f4e3c3" />
    <path d="M48 170 V78 a44 44 0 0 1 88 0 V170 Z" fill="#17a3a0" />
    <path d="M57 162 V79 a35 35 0 0 1 70 0 V162 Z" fill="#d5f0fa" />
    <path d="M92 44 V162" stroke="#17a3a0" strokeWidth="4" />
    <path d="M57 162 L20 246 H196 L127 162 Z" fill="#fff6da" opacity="0.6" />
    <path d="M300 60 h74 v8 h-74 z" fill="#a85a26" />
    {['#0ea5a4', '#e2674a', '#ffd166', '#7c5aa6', '#4caf72'].map((fill, i) => (
      <path key={fill} d={`M${306 + i * 13} ${30 - (i % 2) * 5} h11 V60 h-11 z`} fill={fill} />
    ))}
    <path d="M0 214 H400 V300 H0 Z" fill="#d9b27c" />
    <path d="M118 230 H386 L400 288 H96 Z" fill="#b8374a" />
    <path d="M128 238 H376 L386 280 H112 Z" fill="none" stroke="#ffd98a" strokeWidth="4" strokeDasharray="10 7" />
    <path d="M46 232 v24 M178 232 v20" stroke="#6b3a18" strokeWidth="9" strokeLinecap="round" />
    <path d="M58 208 H190 L200 228 H34 Z" fill="#c97a3d" />
    <path d="M34 228 H200 V237 H34 Z" fill="#8a4b22" />
    <path d="M84 211 H146 L150 224 H76 Z" fill="#fff" stroke="#e2d2b2" strokeWidth="1.6" />
    <path d="M54 222 v-12 q0 -4 5 -4 h4 q5 0 5 4 v12 z" fill="#2b4a7a" />
    <path d="M62 206 L74 178" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="262" cy="278" rx="92" ry="9" fill="#000" opacity="0.15" />
    <path d="M262 122 Q304 126 312 176 Q318 226 350 246 Q362 272 334 276 H190 Q162 272 174 246 Q206 226 212 176 Q220 126 262 122 Z" fill={MANCHE} />
    <path d="M218 164 Q196 204 208 236 M306 164 Q328 204 316 236" stroke="#dcc9a2" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M262 132 V226 M186 258 Q226 240 262 256 Q298 240 338 258" stroke="#dcc9a2" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <g transform="translate(262 262) scale(1.24)">
      <TeteDeDos skin={PEAU} hair={FIGURES.bilal.beard!} />
    </g>
  </>
)

const PhotoEcrit = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#c98d52" />
    <path d="M0 52 H400 M0 128 H400 M0 206 H400 M0 276 H400" stroke="#b0733b" strokeWidth="4" />
    <path d="M60 90 h40 M300 32 h50 M20 244 h36 M330 170 h40" stroke="#b0733b" strokeWidth="3" strokeLinecap="round" />
    <g transform="rotate(-5 170 160)">
      <path d="M48 34 H292 V300 H48 Z" fill="#a8672f" opacity="0.35" transform="translate(7 7)" />
      <path d="M48 34 H292 V310 H48 Z" fill="#fffdf6" />
      <path d="M62 34 V310" stroke="#f2a0a8" strokeWidth="2" />
      <Trait x={176} y={108} size={56} fill="#0b7a79">
        دَرْسٌ
      </Trait>
      <path d="M96 122 H254" stroke="#ffd166" strokeWidth="5" strokeLinecap="round" />
      <Trait x={182} y={168} size={33}>
        كِتَابٌ · بَابٌ · دَارٌ
      </Trait>
      <path d="M196 226 q-8 8 -15 1 q-7 9 -15 2" stroke={ENCRE} strokeWidth="4.4" fill="none" strokeLinecap="round" />
    </g>
    <g transform="translate(-20 34)">
    <path d="M430 214 L322 176 Q290 200 296 236 L356 300 H430 Z" fill={MANCHE} />
    <path d="M322 176 Q290 200 296 236" stroke="#dcc9a2" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M206 210 L278 129" stroke="#2b4a7a" strokeWidth="13" strokeLinecap="round" />
    <path d="M274 133 L284 122" stroke="#ffd166" strokeWidth="13" strokeLinecap="round" />
    <path d="M199 218 L214 201" stroke="#2b2118" strokeWidth="6" strokeLinecap="round" />
    <path d="M316 186 Q288 160 258 168 Q236 176 246 198 Q262 232 298 234 Q318 214 316 186 Z" fill={PEAU} />
    <path d="M286 170 Q262 158 240 174 M282 190 Q256 180 234 190 M286 210 Q262 204 246 208" stroke="#8a5636" strokeWidth="18" fill="none" strokeLinecap="round" />
    <path d="M286 170 Q262 158 240 174 M282 190 Q256 180 234 190 M286 210 Q262 204 246 208" stroke={PEAU} strokeWidth="15" fill="none" strokeLinecap="round" />
    </g>
  </>
)

/** Le livre de Bilâl : couverture turquoise, titre en lettres dorées. Son milieu est sur (0, 0), 120 × 156. */
export const LivreDeBilal = ({ tone = '#0ea5a4', dark = '#0b7a79' }: { tone?: string; dark?: string }) => (
  <>
    <path d="M-60 -70 q0 -8 8 -8 H60 V78 H-52 q-8 0 -8 -8 Z" fill={dark} />
    <path d="M-52 66 H62 V78 H-52 q-6 0 -6 -6 q0 -6 6 -6 Z" fill="#fff8ea" />
    <path d="M-50 72 H60" stroke="#d8c49c" strokeWidth="1.6" />
    <path d="M-52 -78 H62 V66 H-52 q-6 0 -8 5 V-70 q0 -8 8 -8 Z" fill={tone} />
    <path d="M-42 -66 H50 V54 H-42 Z" fill="none" stroke="#ffd98a" strokeWidth="3" />
    <text x="4" y="17" textAnchor="middle" fontSize="42" fontFamily="Amiri" fill="#ffe7a3">
      كِتَابِي
    </text>
    <path d="M4 -58 l4 8 l9 1.5 l-6.5 6.5 l1.5 9 l-8 -4 l-8 4 l1.5 -9 l-6.5 -6.5 l9 -1.5 z" fill="#ffd98a" />
    <path d="M-20 42 H28" stroke="#ffd98a" strokeWidth="3" strokeLinecap="round" />
  </>
)

const PhotoLivre = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#fbe9c9" />
    <path d="M250 0 H400 V210 H300 Z" fill="#fff6da" />
    <path d="M0 204 H400 V300 H0 Z" fill="#c98d52" />
    <path d="M0 204 H400 V214 H0 Z" fill="#dda66c" />
    <path d="M0 250 H400" stroke="#b0733b" strokeWidth="4" />
    <ellipse cx="206" cy="248" rx="104" ry="11" fill="#000" opacity="0.16" />
    <g transform="translate(252 142) rotate(9) scale(1.14)">
      <LivreDeBilal tone="#e2674a" dark="#b34a32" />
    </g>
    <g transform="translate(168 146) rotate(-6) scale(1.24)">
      <LivreDeBilal />
    </g>
    <Eclat x={70} y={70} r={17} />
    <Eclat x={96} y={34} r={10} />
    <Eclat x={338} y={66} r={14} />
    <Eclat x={58} y={150} r={9} />
    <Eclat x={350} y={180} r={9} />
  </>
)

/** Une main qui tient le livre par son bord : quatre doigts derrière, le pouce devant. */
const Main = ({ flip = false }: { flip?: boolean }) => (
  <g transform={flip ? 'scale(-1 1)' : undefined}>
    <path d="M-150 160 L-92 92 Q-66 84 -56 104 L-84 168 Z" fill={MANCHE} />
    <path d="M-96 96 Q-68 84 -54 106" stroke="#dcc9a2" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M-92 98 Q-100 60 -82 40 Q-66 34 -58 52 L-54 98 Q-70 112 -92 98 Z" fill={PEAU} />
    <path d="M-72 62 Q-56 40 -38 40" stroke="#8a5636" strokeWidth="21" fill="none" strokeLinecap="round" />
    <path d="M-72 62 Q-56 40 -38 40" stroke={PEAU} strokeWidth="18" fill="none" strokeLinecap="round" />
    <path d="M-36 35 q6 0 7 5" stroke="#e9c3a5" strokeWidth="4" fill="none" strokeLinecap="round" />
  </g>
)

const PhotoTienne = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#f7dfb6" />
    <path d="M96 300 V120 a104 104 0 0 1 208 0 V300 Z" fill="#0b7a79" />
    <path d="M110 300 V122 a90 90 0 0 1 180 0 V300 Z" fill="#19b5b1" />
    <path d="M200 32 V300 M112 150 H288" stroke="#0b7a79" strokeWidth="6" />
    <path d="M0 0 H400 V300 H0 Z" fill="#fff6e2" opacity="0.35" />
    <g transform="translate(200 148)">
      <path d="M-68 -74 H74 V104 H-68 Z" fill="#000" opacity="0.12" transform="translate(6 10)" />
      <g transform="scale(1.24)">
        <LivreDeBilal />
      </g>
      <Main />
      <Main flip />
    </g>
  </>
)

export const PHOTOS = { montagne: PhotoMontagne, porte: PhotoPorte, assis: PhotoAssis, ecrit: PhotoEcrit, livre: PhotoLivre, tienne: PhotoTienne, ...PHOTOS_01, ...PHOTOS_02, ...PHOTOS_04, ...PHOTOS_05, ...PHOTOS_06, ...PHOTOS_07, ...PHOTOS_08, ...PHOTOS_09, ...PHOTOS_10, ...PHOTOS_11, ...PHOTOS_12, ...PHOTOS_13, ...PHOTOS_14, ...PHOTOS_15, ...PHOTOS_16 } satisfies Record<string, () => ReactNode>
export type PhotoName = keyof typeof PHOTOS

/** La septième photo : deux longues oreilles, et c'est tout. */
export const PhotoOreilles = () => (
  <>
    <path d="M0 0 H400 V300 H0 Z" fill="#bfe3f5" />
    <circle cx="70" cy="62" r="28" fill="#ffe08a" />
    <Cloud x={292} y={64} s={0.9} />
    <path d="M0 226 Q120 186 230 214 Q320 236 400 202 V300 H0 Z" fill="#ecd09a" />
    <Palm x={344} y={252} s={0.5} />
    {[-1, 1].map((side) => (
      <g key={side} transform={`translate(${196 + side * 34} 306) rotate(${side * 13}) scale(${side} 1)`}>
        <path d="M-24 0 Q-34 -120 0 -196 Q36 -120 26 0 Z" fill="#8d8a92" />
        <path d="M-12 0 Q-19 -104 2 -164 Q23 -104 15 0 Z" fill="#e9b8b4" />
        <path d="M-6 -178 Q0 -200 4 -182 Z" fill="#5f5c66" />
      </g>
    ))}
    <path d="M160 300 Q166 262 182 272 Q188 250 198 266 Q208 248 216 272 Q232 262 236 300 Z" fill="#5f5c66" />
  </>
)

/** Ce que montre la dernière page d'une porte. */
const TROUVAILLES = { carton: Carton, sonnette: Sonnette, oreilles: PhotoOreilles, coin: Coin, fenetre: Fenetre, verre: Verre, septieme: Septieme, pas: Pas, signature: Signature, page: PageBlanche, pull: Pull, sechoir: Sechoir, deuxenfants: DeuxEnfants, roule: Roule, mouchoir: Mouchoir, valises: Valises } satisfies Record<string, () => ReactNode>
export type TrouvailleName = keyof typeof TROUVAILLES

export { TROUVAILLES }

/** Une photo dans son cadre ; les palmiers d'une photo ne bougent pas. L'illustration `photo-<nom>` passe avant le dessin. */
export function Photo({ name, className = '' }: { name: PhotoName | TrouvailleName; className?: string }) {
  const src = illustration(`photo-${name}`)
  const Dessin = { ...PHOTOS, ...TROUVAILLES }[name]
  return (
    <svg viewBox="0 0 400 300" aria-hidden className={`[&_*]:animate-none! ${className}`}>
      {src ? <><image href={src} width="400" height="300" preserveAspectRatio="xMidYMid slice" /><Etiquettes name={name} /></> : <Dessin />}
    </svg>
  )
}

/* ---------- La couverture et la page du Coran (800 × 450) ---------- */

const Verso = ({ x, y, tilt, children }: { x: number; y: number; tilt: number; children: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d="M-58 -40 H58 V40 H-58 Z" fill="#000" opacity="0.14" transform="translate(4 5)" />
    <path d="M-58 -40 H58 V40 H-58 Z" fill="#fffaf0" stroke="#e8d6b4" strokeWidth="2" />
    <Trait x={0} y={9} size={25}>
      {children}
    </Trait>
  </g>
)

/** Un matin, le paquet de Médine est ouvert sur la table. */
const Paquet = () => (
  <>
    <image href={illustration('couverture-paquet')} width="800" height="450" />
    <g transform="translate(187 118) rotate(9)">
      <Trait x={0} y={0} size={19}>بِلَالٌ</Trait>
    </g>
    <g transform="translate(656 122) rotate(-11)">
      <Trait x={0} y={0} size={19}>بِلَالٌ</Trait>
    </g>
    <g transform="translate(464 402) scale(0.65)">
      <Timbre />
    </g>
    <g transform="translate(118 384) rotate(9) scale(0.72)">
      <LivreDeBilal tone="#e2674a" dark="#b34a32" />
    </g>
    <g transform="translate(206 388) rotate(-7) scale(0.76)">
      <LivreDeBilal />
    </g>
    <Verso x={594} y={398} tilt={-8}>
      كَتَبَ بِلَالٌ
    </Verso>
    <Verso x={724} y={384} tilt={7}>
      جَبَلٌ كَبِيرٌ
    </Verso>
    <Verso x={668} y={424} tilt={-2}>
      جَلَسَ بِلَالٌ
    </Verso>
  </>
)

/** Treillis en losanges de la fenêtre, comme un moucharabieh. */
const TREILLIS = Array.from({ length: 10 }, (_, i) => `M${i * 57 + 1} 322 l285 -285 m0 285 l-285 -285`).join(' ')

/** Un livre ouvert sur son pupitre, dans la lumière du matin. Personne dans l'image. */
export const Pupitre = () => (
  <>
    <path d="M0 0 H800 V450 H0 Z" fill="#17374d" />
    <path d="M272 300 V150 a128 128 0 0 1 256 0 V300 Z" fill="#0f2738" />
    <path d="M286 300 V151 a114 114 0 0 1 228 0 V300 Z" fill="#ffe2a6" />
    <circle cx="400" cy="214" r="74" fill="#fff3cf" opacity="0.8" />
    <circle cx="400" cy="214" r="42" fill="#fffaf0" />
    <clipPath id="porte-fenetre">
      <path d="M286 300 V151 a114 114 0 0 1 228 0 V300 Z" />
    </clipPath>
    <path d={TREILLIS} clipPath="url(#porte-fenetre)" stroke="#0f2738" strokeWidth="5" fill="none" />
    <path d="M286 300 L120 450 H680 L514 300 Z" fill="#ffe7b0" opacity="0.32" />
    {[132, 668].map((x) => (
      <g key={x}>
        <path d={`M${x} 0 V104`} stroke="#d9a03c" strokeWidth="3" />
        <path d={`M${x - 16} 118 L${x} 100 L${x + 16} 118 L${x + 20} 160 H${x - 20} Z M${x - 12} 166 h24 l-6 12 h-12 z`} fill="#d9a03c" />
        <path d={`M${x - 10} 122 h20 l4 32 h-28 z`} fill="#fff0bd" className="twinkle" />
        <circle cx={x} cy="140" r="54" fill="#ffe08a" opacity="0.14" />
      </g>
    ))}
    <path d="M0 360 H800 V450 H0 Z" fill="#0f2738" />
    <path d="M150 384 H650 L700 440 H100 Z" fill="#8f2f45" />
    <path d="M168 392 H632 L670 432 H130 Z" fill="none" stroke="#ffd98a" strokeWidth="4" strokeDasharray="12 8" />
    <path d="M300 268 L470 424 M500 268 L330 424" stroke="#6b3a18" strokeWidth="24" strokeLinecap="round" />
    <path d="M300 268 L470 424 M500 268 L330 424" stroke="#a8672f" strokeWidth="14" strokeLinecap="round" />
    <path d="M400 316 Q318 264 214 282 L228 206 Q322 192 400 238 Q478 192 572 206 L586 282 Q482 264 400 316 Z" fill="#0b7a79" />
    <path d="M400 304 Q322 254 226 270 L238 196 Q326 186 400 228 Z" fill="#fffdf4" />
    <path d="M400 304 Q478 254 574 270 L562 196 Q474 186 400 228 Z" fill="#fff8e6" />
    <path d="M388 286 Q322 246 242 257 L250 208 Q328 200 388 234 Z M412 286 Q478 246 558 257 L550 208 Q472 200 412 234 Z" fill="none" stroke="#d9a03c" strokeWidth="3.4" />
    <path d="M262 220 Q326 214 376 242 M260 232 Q324 226 376 254 M258 244 Q322 238 376 266 M538 220 Q474 214 424 242 M540 232 Q476 226 424 254 M542 244 Q478 238 424 266" stroke="#4a3a2a" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="16 5 9 5 22 6" />
    <path d="M400 228 V304" stroke="#d8c49c" strokeWidth="3" />
    <path d="M402 300 Q414 330 404 356 l9 -6 l5 9 Q424 326 410 296 Z" fill="#e11d74" />
  </>
)

/** Le grand dessin de la première page d'une porte. */
export const COUVERTURES = { grenier: Grenier, cuisine: Cuisine, paquet: Paquet, enveloppe: Enveloppe, maison: GrandeFeuille, cabane: Cabane, journee: Journee, papier: Papier, chemin: Chemin, coussins: Coussins, brouillon: Brouillon, appel: Appel, corde: Corde, dictionnaire: VieuxDictionnaire, fauteuil: Fauteuil, ...COUVERTURES_16 } satisfies Record<string, () => ReactNode>
export type CouvertureName = keyof typeof COUVERTURES

const Large = ({ src }: { src: string }) => <image href={src} width="800" height="450" preserveAspectRatio="xMidYMid slice" />

/** Le grand dessin d'une page. `page-<nom>`, l'image entière avec ses mots arabes, passe avant le dessin composé ; la porte 16 prend `couverture-<nom>`. */
export function Couverture({ name }: { name: CouvertureName }) {
  const src = illustration(name in COUVERTURES_16 ? `couverture-${name}` : `page-${name}`)
  const Dessin = COUVERTURES[name]
  return src ? <Large src={src} /> : <Dessin />
}

/** La page du Coran : `decor-pupitre`, ou son dessin. */
export function PageDuCoran() {
  const src = illustration('decor-pupitre')
  return src ? <Large src={src} /> : <Pupitre />
}
