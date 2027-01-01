import { illustration } from '../Illustration'
/** Une image par mot : la même chose que dans les décors, seule sur 100 × 100. */
import { useId, type ReactNode } from 'react'
import { Ane, Bureau, Chaise, Chameau, Chat, Cheval, Chien, Cle, Coq, Etoile, Lit, Livre, Maison, Mosquee, Mouchoir, Porte, Qamis, Stylo } from './objets'
import { BureauCasse, ChaiseCassee, EauFroide, PorteOuverte, QamisSale, StyloCasse } from './objets-04'
import { Boutique, Cahier } from './objets-05'
import { Chambre, Ciel, Classe, Cuisine, Ecole, Montre, Papier, SalleDeBain, Universite } from './objets-06'
import { Chine, Directeur, France, Inde, Japon, Maitre, Marche, Philippines } from './objets-07'
import { CoranFerme, Fille, Ingenieur, Sac } from './objets-08'
import { Kaaba, Ruelle } from './objets-09'
import { Amis, Doctoresse, Etudiante } from './objets-10'
import { Bouche, Cuillere, FerARepasser, LePaysan, Marmite, Nez, Oeil, Oreille, Vache } from './objets-11'
import { Infirmiere } from './objets-13'
import { Album } from './objets-14'
import { Docteur, LePanier } from './objets-15'
import { Hopital, Mihrab } from './objets-16'
import { Appel, Manteau, Tapis17 } from './objets-17'
import { Aeroport, Assiettes, Baignee, Bibliotheque, Blanc, Bleu, Bulletin, Bus, Canape, Champ, Chronique, Cles, Colere, Entreprise, Examen, Fenetre, Fleuve, Four, Frigo, Hotel, Immeuble, Jardin, Jaune, Journal, LeBebe, LeTableau, Mer, Miroir, Noir, Pieces, Regle, Repas, Resto, Reveille, Revues, Rideau, RoueSeule, Rouge, SeptHeures, TapisSol, Tasses, Tele, Telephone, Terre, Ventilateur, VerrePlein, Vert, Vetements, Viande, Village, Ville } from './objets-18'
import { Buste, FIGURES, Livres, Rouleau } from './personnages'

/** Une grosse pierre ronde. */
export const Pierre = () => {
  const id = useId()
  return (
    <>
      <radialGradient id={id} cx="0.36" cy="0.24" r="0.9">
        <stop stopColor="#e6e0d6" />
        <stop offset="0.45" stopColor="#b3aa9d" />
        <stop offset="1" stopColor="#675f58" />
      </radialGradient>
      <ellipse cx="51" cy="84" rx="39" ry="7" fill="#2b2118" opacity="0.22" />
      <path d="M12 66 Q10 44 28 30 Q46 15 66 23 Q86 31 91 56 Q94 78 74 84 Q46 90 26 83 Q13 78 12 66 Z" fill={`url(#${id})`} />
      <path d="M30 36 Q44 24 60 27" stroke="#fff" strokeWidth="5" opacity="0.5" fill="none" strokeLinecap="round" />
      <path d="M58 42 L66 54 L62 64 M66 54 L78 58" stroke="#5b534c" strokeWidth="2.2" opacity="0.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[[32, 58, 2.4], [42, 70, 1.8], [74, 72, 2.2], [48, 46, 1.6], [24, 70, 1.6]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#5b534c" opacity="0.4" />
      ))}
    </>
  )
}

/** L'imam au turban blanc : le visage du père de `famille`, sans sa famille. */
export const Imam = () => (
  <svg x="3" y="3" width="94" height="94" viewBox="186 -6 194 194">
    <path d="M186 188 Q188 152 236 140 H334 Q374 152 380 188 Z" fill="#eadcc4" />
    <path d="M262 138 L290 176 L320 138" fill="#cfb68e" />
    <svg x="190" y="0" width="190" height="146" viewBox="190 0 190 146">
      <image href={illustration('famille')} width="720" height="720" />
    </svg>
  </svg>
)

/** Les mots du chapitre 1 n'ont pas d'autre dessin que leur illustration. */
const vue = (name: string) => () => <image href={illustration(name)} x="3" y="3" width="94" height="94" />

export const IMAGES = {
  avion: vue('avion'),
  lait: vue('lait'),
  elephant: vue('elephant'),
  mere: vue('portrait-mere'),
  nuage: vue('nuage'),
  lune: vue('lune'),
  dattes: vue('dattes'),
  sucre: vue('sucre'),
  pierre: Pierre,
  feuille: vue('feuille'),
  eau: vue('eau'),
  soleil: vue('soleil'),
  pomme: vue('pomme'),
  pain: vue('pain'),
  miel: vue('miel'),
  savon: vue('savon'),
  boutique: Boutique,
  montre: Montre,
  papier: Papier,
  chambre: Chambre,
  salleDeBain: SalleDeBain,
  cuisine: Cuisine,
  ciel: Ciel,
  classe: Classe,
  ecole: Ecole,
  universite: Universite,
  maitre: Maitre,
  directeur: Directeur,
  marche: Marche,
  inde: Inde,
  chine: Chine,
  japon: Japon,
  france: France,
  philippines: Philippines,
  sac: Sac,
  fille: Fille,
  ingenieur: Ingenieur,
  coran: CoranFerme,
  voiture: vue('voiture'),
  ruelle: Ruelle,
  kaaba: Kaaba,
  the: vue('the'),
  frere: vue('yusuf'),
  soeur: vue('layla'),
  ami: Amis,
  etudiante: Etudiante,
  doctoresse: Doctoresse,
  bulletin: Bulletin,
  ville: Ville,
  verre: VerrePlein,
  colere: Colere,
  ventilateur: Ventilateur,
  bibliotheque: Bibliotheque,
  immeuble: Immeuble,
  aeroport: Aeroport,
  rideau: Rideau,
  canape: () => <Canape ton="#d13a4f" ombre="#8f1f31" />,
  tapisSol: TapisSol,
  four: Four,
  frigo: Frigo,
  miroir: Miroir,
  fenetre: Fenetre,
  jardin: Jardin,
  bus: Bus,
  septHeures: SeptHeures,
  vetements: Vetements,
  assiettes: Assiettes,
  champ: Champ,
  village: Village,
  journal: Journal,
  tele: Tele,
  hotel: Hotel,
  mer: Mer,
  fleuve: Fleuve,
  resto: Resto,
  repas: Repas,
  viande: Viande,
  roue: RoueSeule,
  regle: Regle,
  pieces: Pieces,
  revues: Revues,
  tableau: LeTableau,
  terre: Terre,
  tasses: Tasses,
  reveil: Reveille,
  entreprise: Entreprise,
  telephone: Telephone,
  blanc: Blanc,
  jaune: Jaune,
  rouge: Rouge,
  bleuMouchoir: Bleu,
  vert: Vert,
  crayonNoir: Noir,
  cles: Cles,
  examen: Examen,
  linge: Baignee,
  carnet: Chronique,
  oiseau: vue('moineau'),
  fruits: vue('fruits'),
  poisson: vue('poisson'),
  fromage: vue('fromage'),
  olives: vue('olives'),
  jour: vue('jour'),
  courrier: vue('courrier'),
  cadeau: vue('cadeau'),
  fleur: vue('fleur'),
  rose: vue('rose'),
  chouette: vue('chouette'),
  enfants: vue('gagner'),
  lanterne: vue('lanterne'),
  nuit: vue('lune'),
  triangle: vue('triangle'),
  annee: vue('annee'),
  coeur: vue('coeur'),
  langue: vue('langue'),
  bananes: vue('bananes'),
  raisin: vue('raisin'),
  parapluie: vue('parapluie'),
  caisse: vue('caisse'),
  tente: vue('tente'),
  bebe: LeBebe,
  appel: Appel,
  tapis: Tapis17,
  manteau: Manteau,
  lunettes: vue('lunettes'),
  hopital: Hopital,
  mihrab: Mihrab,
  docteur: Docteur,
  panier: LePanier,
  album: Album,
  famille: vue('famille'),
  pere: vue('papa'),
  grandpere: vue('grandpere'),
  arbre: vue('arbre'),
  infirmiere: Infirmiere,
  canard: vue('canard'),
  poule: vue('poule'),
  oeuf: vue('oeuf'),
  cafe: vue('cafe'),
  montagne: vue('montagne'),
  velo: vue('velo'),
  fer: FerARepasser,
  cuillere: Cuillere,
  marmite: Marmite,
  vache: () => <Vache />,
  paysan: LePaysan,
  nez: Nez,
  bouche: Bouche,
  oeil: Oeil,
  oreille: Oreille,
  main: vue('main'),
  pied: vue('pied'),
  cahier: () => <Cahier />,
  porteOuverte: () => <PorteOuverte />,
  styloCasse: StyloCasse,
  chaiseCassee: ChaiseCassee,
  bureauCasse: BureauCasse,
  qamisSale: QamisSale,
  eauFroide: EauFroide,
  imam: Imam,
  qamis: Qamis,
  cle: Cle,
  livre: Livre,
  porte: Porte,
  bureau: Bureau,
  lit: Lit,
  chaise: Chaise,
  stylo: Stylo,
  mouchoir: Mouchoir,
  maison: Maison,
  mosquee: Mosquee,
  medecin: () => <Buste look={FIGURES.hamid} />,
  commercant: () => (
    <Buste
      look={FIGURES.abbas}
      devant={
        <g transform="translate(86 84) scale(0.95)">
          <Rouleau />
        </g>
      }
    >
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${2 + i * 16} 0 h16 v12 a8 8 0 0 1 -16 0 z`} fill={i % 2 ? '#fff' : '#e11d74'} />
      ))}
    </Buste>
  ),
  etudiant: () => (
    <Buste
      look={FIGURES.ahmad}
      devant={
        <g transform="translate(52 88) scale(1.15)">
          <Livres />
          <circle cx="17" cy="0" r="6" fill={FIGURES.ahmad.skin} />
        </g>
      }
    />
  ),
  professeur: () => (
    <Buste look={FIGURES.bilal}>
      <rect x="3" y="8" width="94" height="62" rx="5" fill="#b8652d" />
      <rect x="8" y="13" width="84" height="52" rx="2" fill="#1f6f5c" />
      <text x="80" y="38" textAnchor="middle" fontSize="22" fontFamily="Amiri" fill="#fff">
        ا
      </text>
      <text x="17" y="38" textAnchor="middle" fontSize="20" fontFamily="Amiri" fill="#fff">
        ب
      </text>
    </Buste>
  ),
  garcon: () => <Buste look={FIGURES.ibrahim} face="rire" />,
  homme: () => <Buste look={FIGURES.homme} />,
  chien: Chien,
  chat: Chat,
  ane: Ane,
  cheval: Cheval,
  coq: Coq,
  chameau: Chameau,
  etoile: Etoile,
} satisfies Record<string, () => ReactNode>

export type ImageName = keyof typeof IMAGES

/** `detail` : seulement un coin de l'image, [x, y, largeur, hauteur] sur 100 × 100. */
export function Image({ name, detail, className = 'size-20' }: { name: ImageName; detail?: [number, number, number, number]; className?: string }) {
  const src = illustration(name)
  const crop = detail && name === 'chien' ? [45, 22, 32, 32] : detail
  const Dessin = IMAGES[name]
  return (
    <svg viewBox={crop?.join(' ') ?? '0 0 100 100'} aria-hidden className={`shrink-0 overflow-hidden ${className}`}>
      {src ? <image href={src} x="3" y="3" width="94" height="94" /> : <Dessin />}
    </svg>
  )
}
