/** Les lieux du chapitre 14, « La photo de famille » : le salon de ʿAlî, deux pages d'album, l'arbre de la bibliothèque et la photo de groupe. */
import { illustration } from '../Illustration'
import { Vue } from './decors-01'
import { Halo, Tapis } from './decors-03'
import { Piece, Pose } from './decors-04'
import { Etagere } from './decors-05'
import { Banquette, Salon, Theiere } from './decors-10'
import { Passant } from './objets-05'
import { Album, AlbumOuvert, Bebe, Cliche, Empreinte, Plaque } from './objets-14'
import { Fanions, LaTante, LeVoisin, Maison, Rue, Table, Trio } from './quartier'

const ChezAli = () => (
  <Salon fenetre={650}>
    <Banquette x={300} w={480} y={318} />
    <Tapis x={60} y={372} w={690} h={70} />
    <LeVoisin x={560} y={430} h={158} />
    <Table x={420} y={378} w={150} h={52} />
    <Pose x={420} y={378} h={104}>
      <Album />
    </Pose>
    <Theiere x={690} y={428} s={0.9} />
    <Trio x={80} y={442} h={196} />
  </Salon>
)

const QuatrePhotos = () => (
  <AlbumOuvert>
    <Cliche x={142} y={128} a={-4} fond="#bfe3f2" w={160} h={150}>
      <path d="M0 100 H150 V130 H0 Z" fill="#a9d27c" />
      <Vue n="maison" x={72} y={120} h={112} />
    </Cliche>
    <Cliche x={308} y={176} a={3} fond="#f7d5e3" w={130} h={150}>
      <Vue n="portrait-mere" x={57} y={128} h={122} />
    </Cliche>
    <g transform="translate(130 312)">
      <Empreinte s={1.25} />
    </g>
    <path d="M196 330 q40 -10 90 0 M204 348 q30 -8 66 0" stroke="#b89a6a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <Cliche x={502} y={150} a={-3} fond="#dcefd9" w={150} h={170}>
      <svg width="134" height="146" viewBox="150 0 400 436">
        <image href={illustration('papa')} width="1000" height="1000" />
      </svg>
    </Cliche>
    <Cliche x={672} y={128} a={5} fond="#fdebb8" w={130} h={140}>
      <g transform="translate(54 116) scale(1.02)">
        <Bebe />
      </g>
    </Cliche>
    <Cliche x={614} y={312} a={-2} fond="#d9ebe4" w={190} h={140}>
      <path d="M0 96 H180 V130 H0 Z" fill="#e3bd87" />
      <g style={{ filter: 'hue-rotate(150deg) saturate(1.1)' }}>
        <Vue n="voiture" x={86} y={112} h={92} w={132} />
      </g>
    </Cliche>
  </AlbumOuvert>
)

const Voisins = () => (
  <AlbumOuvert>
    <Cliche x={214} y={196} a={-2} fond="#e2f1f7" w={300} h={280}>
      <path d="M0 200 H290 V260 H0 Z" fill="#e3bd87" />
      <Vue n="fille-jardin" x={76} y={246} h={190} />
      <Vue n="fille-port" x={214} y={246} h={190} />
      <Vue n="chat" x={146} y={250} h={96} />
      <path d="M122 196 q20 -10 42 0 l-3 12 q-18 -8 -36 0 Z" fill="#fff" stroke="#c9d3da" strokeWidth="2" />
      <path d="M140 197 h8 M144 193 v8" stroke="#d8262f" strokeWidth="3" />
    </Cliche>
    <Cliche x={512} y={150} a={4} fond="#cfe8f7" w={160} h={190}>
      <path d="M0 130 H150 V170 H0 Z" fill="#a9d27c" />
      <Vue n="garcon-jardin" x={72} y={160} h={146} />
    </Cliche>
    <Cliche x={672} y={272} a={-4} fond="#fdebb8" w={156} h={190}>
      <path d="M0 130 H150 V170 H0 Z" fill="#d9935c" />
      <Vue n="fille-bibliotheque" x={70} y={160} h={146} />
    </Cliche>
  </AlbumOuvert>
)

const DernierePage = () => (
  <AlbumOuvert>
    <Cliche x={214} y={206} a={-2} fond="#ffe0bd" w={300} h={300}>
      <image href={illustration('famille')} x="16" y="0" width="256" height="256" />
    </Cliche>
    <Cliche x={584} y={176} a={2} fond="#e8e6c8" w={220} h={220}>
      <Vue n="grandpere" x={98} y={190} h={184} />
    </Cliche>
    <path d="M500 322 q80 -16 170 0 M520 346 q60 -12 126 0" stroke="#b89a6a" strokeWidth="5" fill="none" strokeLinecap="round" />
  </AlbumOuvert>
)

const ArbreAuxNoms = () => (
  <Piece sol={356} haut="#fdf0d2" bas="#f0d2a0">
    <Etagere x={10} y={120} w={130} />
    <Vue n="livre" x={52} y={122} h={54} />
    <Vue n="livre" x={106} y={122} h={54} flip />
    <path d="M170 14 H790 V348 H170 Z" fill="#c98a4e" />
    <path d="M180 24 H780 V338 H180 Z" fill="#eef4dc" />
    <path d="M462 338 Q474 250 466 180 Q470 130 478 96 Q486 130 492 180 Q488 250 500 338 Z" fill="#8b5a34" />
    <path d="M478 236 Q360 214 260 246 M482 236 Q600 214 704 246 M476 150 Q380 130 280 160 M484 150 Q580 130 690 160 M480 110 Q480 70 480 60" stroke="#8b5a34" strokeWidth="9" fill="none" strokeLinecap="round" />
    {[[250, 90, 60], [350, 70, 66], [470, 60, 72], [600, 74, 66], [710, 96, 58], [240, 210, 52], [330, 268, 46], [720, 210, 52], [620, 268, 46]].map(([x, y, r]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#8cc06a" opacity="0.55" />
    ))}
    <Plaque x={480} y={50} w={150} mot="عَبْدُ الْمُطَّلِبِ" />
    <Plaque x={250} y={100} w={90} mot="حَمْزَةُ" />
    <Plaque x={350} y={100} w={90} mot="الْعَبَّاسُ" />
    <Plaque x={610} y={100} w={104} mot="أَبُو طَالِبٍ" />
    <Plaque x={720} y={100} w={90} mot="صَفِيَّةُ" />
    <Plaque x={380} y={150} w={104} mot="عَبْدُ اللَّهِ" />
    <Plaque x={584} y={150} w={90} mot="آمِنَةُ" />
    <Plaque x={480} y={196} w={150} mot="مُحَمَّدٌ ﷺ" or />
    <Plaque x={236} y={246} w={90} mot="الْقَاسِمُ" />
    <Plaque x={344} y={246} w={104} mot="عَبْدُ اللَّهِ" />
    <Plaque x={620} y={246} w={90} mot="إِبْرَاهِيمُ" />
    <Plaque x={726} y={246} w={84} mot="زَيْنَبُ" />
    <Plaque x={270} y={296} w={90} mot="رُقَيَّةُ" />
    <Plaque x={388} y={296} w={114} mot="أُمُّ كُلْثُومٍ" />
    <Plaque x={600} y={296} w={90} mot="فَاطِمَةُ" />
    <Trio x={44} y={444} h={150} />
    <LeVoisin x={738} y={444} h={118} />
  </Piece>
)

const TousEnsemble = () => (
  <Rue>
    <Maison x={-20} y={122} w={230} h={254} ton="#f7dcb4" porte="#3c62a8" />
    <Maison x={596} y={116} w={230} h={260} ton="#f2c9a0" />
    <Fanions y={40} creux={36} />
    <Passant qui="hamid" x={492} y={420} s={0.9} />
    <LaTante x={580} y={418} h={124} />
    <LeVoisin x={400} y={418} h={128} />
    <Vue n="fille-village" x={688} y={436} h={164} ombre={32} />
    <Vue n="garcon-medina-2" x={630} y={442} h={158} ombre={30} />
    <Vue n="fille-oasis" x={268} y={440} h={184} ombre={36} />
    <Vue n="garcon-soleil" x={352} y={442} h={186} ombre={36} />
    <Vue n="ibrahim" x={444} y={444} h={154} ombre={30} />
    <Vue n="canard" x={544} y={444} h={64} ombre={20} />
    <Halo x={400} y={330} r={260} force={0.18} />
  </Rue>
)

export const DECORS_14 = { chezali: ChezAli, album14: QuatrePhotos, voisins14: Voisins, derniere14: DernierePage, arbre14: ArbreAuxNoms, groupe14: TousEnsemble }

export const LIEUX_14: Partial<Record<keyof typeof DECORS_14, Record<string, [number, number, number, number]>>> = {
  album14: { maison: [106, 42, 218, 200], mere: [334, 12, 216, 164], pere: [138, 240, 238, 186], voiture: [382, 208, 222, 168] },
  derniere14: { famille: [64, 52, 334, 364], grandpere: [440, 52, 170, 354] },
  arbre14: { arbre: [60, 6, 690, 384] },
}
