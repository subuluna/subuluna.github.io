/** « Un an à Médine », à partir du chapitre 18 : les lieux où l'on revient, les gens qu'on y croise, et de quoi monter une scène en quelques lignes. */
import { isValidElement, useId, type ReactNode } from 'react'
import { illustration } from '../Illustration'
import { Vue } from './decors-01'
import { Halo, Horizon, Lanterne, Nuit, Robe, Tapis } from './decors-03'
import { Piece, Pose } from './decors-04'
import { Etagere, Matin } from './decors-05'
import { Jour, Pupitre } from './decors-07'
import { Banquette, Nocturne } from './decors-10'
import { Image, type ImageName } from './images'
import { Passant } from './objets-05'
import { Fourneau, Placards } from './objets-06'
import { EtalMarche, LeDirecteur } from './objets-07'
import { Faysal, Zaynab } from './objets-10'
import { Aube } from './objets-12'
import { DocteurSaid, enPied, Fanions, LaDocteure, LaTante, LaVoisine, LeCommercant, LeVoisin, LInfirmiere, Maison, OncleDessine, Paysan, Rue, Trio } from './quartier'
import { LeProfesseur } from './decors-04'

type Zone = [x: number, y: number, w: number, h: number]

/** Une chose qui a son mot dans le chapitre : (x, y), le milieu de sa base ; `h`, sa hauteur. On peut la toucher. */
export const Ob = ({ n, x, y, h, tilt = 0 }: { n: ImageName; x: number; y: number; h: number; tilt?: number; nom?: ImageName; muet?: boolean }) => (
  <Pose x={x} y={y} h={h} tilt={tilt}>
    <svg width="100" height="100">
      <Image name={n} className="" />
    </svg>
  </Pose>
)

const ADULTES: Record<string, (p: { x: number; y: number; h: number }) => ReactNode> = {
  prof: enPied('perso-prof', LeProfesseur),
  directeur: enPied('perso-directeur', LeDirecteur),
  docteur: DocteurSaid,
  docteure: LaDocteure,
  infirmiere: LInfirmiere,
  tante: LaTante,
  zaynab: enPied('zaynab', Zaynab),
  faysal: enPied('faysal', Faysal),
  paysan: Paysan,
  epicier: LeCommercant,
  oncle: OncleDessine,
  ali: enPied('perso-ali', LeVoisin),
  isa: enPied('perso-ingenieur', (p) => <LeVoisin {...p} ton="#b7774a" ombre="#7d4c2a" tete="portrait-brun" />),
  jaddi: enPied('jaddi-debout', (p) => (
    <Robe {...p} ton="#6f7d3f" ombre="#48522a">
      <svg x="-34" y="-158" width="68" height="66" viewBox="146 0 490 476">
        <image href={illustration('grandpere')} width="1000" height="1000" />
      </svg>
    </Robe>
  )),
  maman: enPied('maman-debout', (p) => <LaVoisine {...p} tete="portrait-mere" ton="#2f8f8c" ombre="#1b5f5d" />),
  directrice: enPied('directrice', (p) => <LaVoisine {...p} tete="portrait-maman" ton="#3c62a8" ombre="#223c72" />),
  maitresse: enPied('umm-karim', (p) => <LaVoisine {...p} tete="portrait-maman" ton="#3c62a8" ombre="#223c72" />),
  roux: (p) => <LeVoisin {...p} ton="#4fa06c" ombre="#2f7048" tete="portrait-roux" />,
  papa: ({ x, y, h: k }) => {
    const h = k * 1.62
    return (
    <>
      <ellipse cx={x} cy={y} rx={h * 0.24} ry={h * 0.035} fill="#3a2414" opacity="0.22" />
      <svg x={x - h * 0.27} y={y - h} width={h * 0.52} height={h} viewBox="96 26 473 944" preserveAspectRatio="xMidYMax meet">
        <image href={illustration('papa')} width="1000" height="1000" style={{ clipPath: "inset(0 50.8% 0 0)" }} />
      </svg>
    </>
    )
  },
  marwan: enPied('marwan', (p) => <LeVoisin {...p} ton="#e9e2f5" ombre="#a99bc4" tete="portrait-marwan" />),
  ancien: enPied('perso-ancien', (p) => <LeVoisin {...p} ton="#ffffff" ombre="#b9c7d1" tete="portrait-sage" />),
  pauvre: (p) => <LeVoisin {...p} ton="#a08a72" ombre="#6b5945" tete="portrait-commercant" />,
  vendeur: enPied('perso-vendeur', (p) => <LeVoisin {...p} ton="#d99a24" ombre="#9b6a12" tete="portrait-marchand" />),
  serveur: enPied('patron', (p) => (
    <LeVoisin {...p} ton="#fffaf0" ombre="#d8c6a6" tete="portrait-patron" />
  )),
  yahya: enPied('yahya', (p) => <LeVoisin {...p} ton="#b7774a" ombre="#7d4c2a" tete="portrait-yahya" />),
  fuad: enPied('fuad', (p) => <LeVoisin {...p} ton="#4fa06c" ombre="#2f7048" tete="portrait-fuad" />),
}
const KIDS: Record<string, string> = { anas: 'garcon-medina-2', nouveau: 'garcon-ciel', khalid: 'yunus', fatima: 'fille-soleil', khadija: 'fille-jardin', saida: 'fille-port', saad: 'garcon-port', petit: 'garcon-oasis', karim: illustration('karim-debout') ? 'karim-debout' : 'garcon-bibliotheque', salim: illustration('salim') ? 'salim' : 'garcon-ciel' }

/** Quelqu'un debout : (x, y), ses pieds ; `h`, sa taille entière. `z` : son mot dans le chapitre, pour qu'on puisse le toucher. */
export const Qui = ({ n, x, y, h, flip = false }: { n: string; x: number; y: number; h: number; flip?: boolean; z?: ImageName }) => {
  if (n === 'ahmad' || n === 'hamid' || n === 'abbas') return <Passant qui={n} x={x} y={y} s={h / (n === 'hamid' ? 288 : 245)} flip={flip} />
  const Adulte = ADULTES[n]
  if (Adulte) return <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}><Adulte x={x} y={y} h={h / 1.62} /></g>
  return <Vue n={KIDS[n] ?? n} x={x} y={y} h={h} flip={flip} ombre={h * 0.18} />
}

/** Un endroit qu'on peut toucher, autour de ce qu'il contient : (x, y), le milieu du bas. */
export const Ici = ({ children }: { z: ImageName; x: number; y: number; w: number; h: number; children?: ReactNode }) => <>{children}</>

/** Ce qui se touche dans une scène, relevé sur ses propres éléments. */
function zonesDe(node: ReactNode, out: Record<string, Zone> = {}): Record<string, Zone> {
  if (Array.isArray(node)) node.forEach((n) => zonesDe(n as ReactNode, out))
  else if (isValidElement<Record<string, unknown>>(node)) {
    const p = node.props as { n?: string; nom?: string; z?: string; muet?: boolean; x: number; y: number; w?: number; h: number; children?: ReactNode }
    const nom = node.type === Ob && !p.muet ? (p.nom ?? p.n) : node.type === Qui || node.type === Ici ? p.z : undefined
    if (nom && !out[nom]) {
      const w = node.type === Ici ? p.w! : node.type === Qui ? p.h * 0.5 : p.h
      const [g, d] = [Math.max(0, p.x - w / 2), Math.min(800, p.x + w / 2)]
      const [ht, b] = [Math.max(0, p.y - p.h), Math.min(450, p.y)]
      out[nom] = [g, ht, d - g, b - ht]
    }
    zonesDe(p.children, out)
  }
  return out
}

/** Les six images d'un chapitre, et ce qu'on y touche ; `mesures` : les mêmes choses, relevées sur l'image finie. */
export function scenes<K extends string>(all: Record<K, ReactNode>, mesures: Partial<Record<K, Record<string, Zone>>> = {}): [Record<K, () => ReactNode>, Record<string, Record<string, Zone>>] {
  const noms = Object.keys(all) as K[]
  return [Object.fromEntries(noms.map((k) => [k, () => all[k]])) as Record<K, () => ReactNode>, Object.fromEntries(noms.map((k) => [k, mesures[k] ?? zonesDe(all[k])]))]
}

/** Les trois enfants, à gauche. */
export const Nous = ({ x = 70, y = 442, h = 186, sauf }: { x?: number; y?: number; h?: number; sauf?: 'layla' | 'yusuf' | 'ibrahim' }) => <Trio x={x} y={y} h={h} sauf={sauf} />

const mots = (mot: string) => (mot.length > 26 ? 34 : mot.length > 16 ? 44 : 58)

/** Un tableau de classe. (x, y) : son coin. */
export const Tableau = ({ x = 250, y = 40, w = 380, h = 190, mot, dessous }: { x?: number; y?: number; w?: number; h?: number; mot?: string; dessous?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx="8" fill="#b8652d" />
    <rect x="13" y="13" width={w - 26} height={h - 26} fill="#1f6f5c" />
    {mot && (
      <text x={w / 2} y={dessous ? h * 0.44 : h * 0.6} textAnchor="middle" fontSize={mots(mot)} fontFamily="Amiri" fill="#fff" direction="rtl">
        {mot}
      </text>
    )}
    {dessous && (
      <text x={w / 2} y={h * 0.78} textAnchor="middle" fontSize={mots(dessous) * 0.8} fontFamily="Amiri" fill="#ffe08a" direction="rtl">
        {dessous}
      </text>
    )}
    <rect x="30" y={h - 6} width={w - 60} height="9" rx="3" fill="#e2a35e" />
  </g>
)

export const EnClasse = ({ mot, dessous, children, tables = false }: { mot?: string; dessous?: string; children?: ReactNode; tables?: boolean }) => (
  <Piece sol={326} haut="#ffe9c2" bas="#f7d59c">
    <Jour x={92} y={214} s={5} />
    <Tableau mot={mot} dessous={dessous} />
    <Etagere x={664} y={150} w={122} />
    <Vue n="livre" x={694} y={152} h={52} />
    <Vue n="cloche" x={750} y={152} h={50} />
    {children}
    {tables && [150, 330, 510, 690].map((x) => <Pupitre key={x} x={x} y={452} />)}
  </Piece>
)

/** La cour de l'école. */
export const EnCour = ({ children }: { children?: ReactNode }) => (
  <>
    <Matin />
    <Pose x={420} y={390} h={330}>
      <svg width="100" height="100">
        <Image name="ecole" className="" />
      </svg>
    </Pose>
    <rect y="372" width="800" height="78" fill="#e3bd87" />
    <rect y="372" width="800" height="9" fill="#f7e0b8" />
    <Vue n="arbre" x={724} y={394} h={250} />
    {children}
  </>
)

/** La rue du quartier et ses maisons. */
export const EnRue = ({ children, mosquee = false, ouverte = false }: { children?: ReactNode; mosquee?: boolean; ouverte?: boolean }) => (
  <Rue>
    <Maison x={-16} y={124} w={210} h={252} ton="#f7dcb4" />
    {mosquee ? <Vue n="mosquee" x={330} y={378} h={250} /> : <Maison x={222} y={150} w={190} h={226} ton="#f2c9a0" porte="#c0693a" ouverte={ouverte} />}
    <Maison x={604} y={112} w={214} h={264} ton="#f1d6b8" porte="#3c62a8" />
    {children}
  </Rue>
)

export const AuMarche = ({ children }: { children?: ReactNode }) => (
  <Rue>
    <Maison x={-16} y={100} w={240} h={276} ton="#f7dcb4" />
    <Maison x={590} y={92} w={230} h={284} ton="#f2c9a0" porte="#c0693a" />
    <Fanions y={64} creux={30} />
    {([[290, ['pomme', 'raisin', 'abricots'], 0], [470, ['carottes', 'laitue', 'olives'], 1], [650, ['dattes', 'figues', 'bananes'], 0]] as const).map(([x, f, t]) => (
      <g key={x} transform={`translate(${x} 392) scale(2)`}>
        <EtalMarche fruits={[...f]} ton={t} />
      </g>
    ))}
    {children}
  </Rue>
)

/** Une pièce de jour ; `mur` : sa couleur. */
export const Chez = ({ children, mur = '#e6f1ea', bas = '#cfe3d6', fenetre = 690, nuit = false }: { children?: ReactNode; mur?: string; bas?: string; fenetre?: number; nuit?: boolean }) => (
  <Piece sol={328} haut={nuit ? '#ffdca8' : mur} bas={nuit ? '#f4bd86' : bas}>
    {nuit && <Halo x={400} y={140} r={280} force={0.45} />}
    {nuit ? <Nocturne x={fenetre} y={210} /> : <Jour x={fenetre} y={204} s={5.4} />}
    {children}
  </Piece>
)

export const AuSalon = ({ children, nuit = false }: { children?: ReactNode; nuit?: boolean }) => (
  <Chez nuit={nuit} mur="#fff0d6" bas="#f6d9ae" fenetre={704}>
    <Banquette x={300} w={330} y={300} />
    <Tapis x={250} y={358} w={470} h={82} />
    {children}
  </Chez>
)

export const EnCuisine = ({ children, nuit = false }: { children?: ReactNode; nuit?: boolean }) => (
  <Chez nuit={nuit} mur="#fff6dc" bas="#fbe3b4" fenetre={440}>
    <g transform="translate(560 60) scale(3.6)">
      <Placards n={3} />
    </g>
    <rect x="554" y="222" width="150" height="112" fill="#1f8a72" />
    <rect x="546" y="212" width="164" height="13" rx="4" fill="#fff4e0" />
    <Vue n="pain" x={596} y={216} h={52} />
    <Vue n="fruits" x={666} y={216} h={54} />
    <g transform="translate(756 340) scale(3)">
      <Fourneau />
    </g>
    {children}
  </Chez>
)

export const EnChambre = ({ children, nuit = false }: { children?: ReactNode; nuit?: boolean }) => (
  <Chez nuit={nuit} mur="#dfe9f7" bas="#c9d8ee" fenetre={430}>
    <Ob n="lit" x={650} y={398} h={210} />
    <ellipse cx="410" cy="408" rx="116" ry="20" fill="#1f8a8c" opacity="0.85" />
    {children}
  </Chez>
)

/** Un livre après l'autre, du sol au plafond. */
export const ALaBiblio = ({ children }: { children?: ReactNode }) => (
  <Piece sol={334} haut="#f3e2c0" bas="#e3c795">
    {[104, 186, 268].map((y, i) => (
      <g key={y}>
        <Etagere x={250} y={y} w={530} />
        {Array.from({ length: 25 }, (_, k) => {
          const h = 42 + ((k * 7 + i * 5) % 5) * 4
          return <rect key={k} x={258 + k * 21} y={y - h} width="17" height={h} rx="2" fill={['#a81f3d', '#1f6f5c', '#26346f', '#d99a24', '#7a4320', '#5d4186'][(k + i * 2) % 6]} />
        })}
      </g>
    ))}
    <Jour x={120} y={210} s={5} />
    {children}
  </Piece>
)

export const AuResto = ({ children }: { children?: ReactNode }) => (
  <Piece sol={326} haut="#ffe3bd" bas="#f3b98a">
    <Fanions y={26} creux={20} />
    <Lanterne x={300} y={170} h={70} />
    <Lanterne x={560} y={170} h={70} />
    <rect x="372" y="86" width="116" height="130" rx="8" fill="#7a4320" />
    <rect x="382" y="96" width="96" height="110" fill="#26314a" />
    <path d="M394 122 h50 M394 144 h64 M394 166 h42 M394 188 h58" stroke="#fff4e0" strokeWidth="4" strokeLinecap="round" />
    <Jour x={704} y={204} s={4.8} />
    {children}
  </Piece>
)

export const ALHopital = ({ children }: { children?: ReactNode }) => (
  <Piece sol={330} haut="#e7f3f5" bas="#c5dfe5">
    <path d="M30 330 h740" stroke="#8cc1cb" strokeWidth="5" />
    <Jour x={704} y={190} s={5} />
    {children}
  </Piece>
)

/** Le bureau du directeur. */
export const AuBureau = ({ children }: { children?: ReactNode }) => (
  <Piece sol={330} haut="#dcefe6" bas="#f3ecd2">
    <Etagere x={290} y={116} w={250} />
    <Vue n="livre" x={330} y={118} h={58} />
    <Vue n="chouette" x={404} y={118} h={58} />
    <Vue n="cloche" x={486} y={118} h={54} />
    <Jour x={700} y={200} s={5} />
    {children}
  </Piece>
)

/** Le parvis, la mosquée au fond. */
export const AuParvis = ({ children }: { children?: ReactNode }) => (
  <>
    <Matin />
    <Vue n="mosquee" x={470} y={392} h={330} />
    <rect y="378" width="800" height="72" fill="#eed9b2" />
    <path d="M0 404 H800 M0 430 H800 M130 378 L90 450 M300 378 L284 450 M470 378 V450 M640 378 L662 450" stroke="#cda973" strokeWidth="2.4" opacity="0.6" />
    {children}
  </>
)

export const DansLaNuit = ({ children }: { children?: ReactNode }) => (
  <Nuit lune={[640, 80]}>
    <Horizon y={214} />
    <rect y="376" width="800" height="74" fill="#6d5f92" />
    <rect y="376" width="800" height="10" fill="#9a8cbb" />
    {children}
  </Nuit>
)

export const AuCrepuscule = ({ children }: { children?: ReactNode }) => (
  <Aube t={1}>
    <Horizon y={214} />
    <rect y="376" width="800" height="74" fill="#a57a72" />
    <rect y="376" width="800" height="10" fill="#d6a893" />
    {children}
  </Aube>
)

/** Le toit de l'immeuble, le soir : le muret, l'arbre dans son seau. */
export const SurLeToit = ({ children, nuit = false }: { children?: ReactNode; nuit?: boolean }) => {
  const Ciel = nuit ? DansLaNuit : AuCrepuscule
  return (
    <Ciel>
      <path d="M0 318 H800 V372 H0 Z" fill="#c9926c" />
      <path d="M0 312 H800 V324 H0 Z" fill="#e8bd97" />
      <rect y="372" width="800" height="78" fill="#d9a87f" />
      <path d="M716 404 h56 l-7 40 h-42 Z" fill="#3c8fa0" />
      <Vue n="arbre" x={744} y={412} h={104} />
      {children}
    </Ciel>
  )
}

/** Le cahier de Laylâ, grand ouvert : deux pages où poser des choses. */
export const AuCahier = ({ children, titre, titre2 }: { children?: ReactNode; titre?: string; titre2?: string }) => (
  <>
    <rect width="800" height="450" fill="#c98a4c" />
    <path d="M0 90 H800 M0 220 H800 M0 350 H800" stroke="#a96f38" strokeWidth="3" />
    <rect x="24" y="16" width="752" height="418" rx="14" fill="#26346f" />
    <path d="M44 30 H394 V420 H44 Z M406 30 H756 V420 H406 Z" fill="#fffaf0" />
    <path d="M366 30 H394 V420 H366 Z" fill="#e8dcc2" />
    <path d="M394 30 h12 V420 h-12 Z" fill="#c9b58c" />
    {[96, 150, 204, 258, 312, 366].map((y) => (
      <path key={y} d={`M58 ${y} H352 M420 ${y} H742`} stroke="#bcd3ea" strokeWidth="1.6" />
    ))}
    {([[titre, 205], [titre2, 581]] as const).map(
      ([t, x]) =>
        t && (
          <text key={x} x={x} y={82} textAnchor="middle" fontSize="38" fontFamily="Amiri" fill="#a81f3d" direction="rtl">
            {t}
          </text>
        ),
    )}
    {children}
  </>
)

/** Un mot arabe sur une étiquette, une enseigne, une feuille. (x, y) : son milieu. */
export const Mot = ({ x, y, w = 130, h = 46, t = 30, fond = '#fff4e0', bord = '#c9803f', encre = '#26346f', tilt = 0, children }: { x: number; y: number; w?: number; h?: number; t?: number; fond?: string; bord?: string; encre?: string; tilt?: number; children: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="7" fill={fond} stroke={bord} strokeWidth="3" />
    <text y={t * 0.32} textAnchor="middle" fontSize={t} fontFamily="Amiri" fill={encre} direction="rtl">
      {children}
    </text>
  </g>
)

/** Une bulle de bande dessinée, avec un dessin dedans. (x, y) : la pointe. */
export const Bulle = ({ x, y, n, s = 1 }: { x: number; y: number; n: ImageName; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-52 -122 h104 q14 0 14 14 v78 q0 14 -14 14 h-40 l-12 16 l-12 -16 h-40 q-14 0 -14 -14 v-78 q0 -14 14 -14 Z" fill="#fff" stroke="#e6cfa8" strokeWidth="2" />
    <Pose x={0} y={-22} h={92}>
      <svg width="100" height="100">
        <Image name={n} className="" />
      </svg>
    </Pose>
  </g>
)

/** Une vitre et ce qu'on voit derrière : un bus, un train, une voiture. */
export const ParLaVitre = ({ children, dehors }: { children?: ReactNode; dehors?: ReactNode }) => {
  const id = useId()
  return (
    <>
      <rect width="800" height="450" fill="#3f5f7d" />
      <clipPath id={id}>
        <rect x="40" y="34" width="720" height="230" rx="26" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Matin />
        {dehors}
      </g>
      <rect x="40" y="34" width="720" height="230" rx="26" fill="none" stroke="#24394f" strokeWidth="12" />
      <path d="M280 34 V264 M520 34 V264" stroke="#24394f" strokeWidth="10" />
      <rect y="300" width="800" height="150" fill="#5a7c9c" />
      {[90, 250, 410, 570, 730].map((x) => (
        <rect key={x} x={x - 62} y="290" width="124" height="170" rx="22" fill="#c8274f" stroke="#7a1431" strokeWidth="4" />
      ))}
      {children}
    </>
  )
}
