/** Les lieux du chapitre 12, « Un café chaud » : la rue avant l'aube, la banquette, la panne, le pique-nique et le lever du soleil. */
import { illustration } from '../Illustration'
import { Vue } from './decors-01'
import { Halo, Horizon, Lanterne, Nuit } from './decors-03'
import { Pose } from './decors-04'
import { Passant } from './objets-05'
import { Sac } from './objets-08'
import { Aube, Collines, Dinosaure, Roue, Thermos, VoitureVerte } from './objets-12'
import { LaTante, Maison, Trio } from './quartier'

const Depart = () => (
  <Nuit lune={[660, 70]}>
    <Horizon y={200} />
    <g style={{ filter: 'brightness(0.7) hue-rotate(-14deg)' }}>
      <Maison x={-10} y={116} w={290} h={260} ton="#e0b08c" fenetres={3} />
    </g>
    <rect y="372" width="800" height="78" fill="#80657a" />
    <rect y="372" width="800" height="10" fill="#b896a4" />
    <Halo x={470} y={330} r={180} force={0.45} />
    <VoitureVerte x={620} y={428} h={206} w={294} />
    <Passant qui="hamid" x={424} y={440} s={0.96} />
    <Trio x={70} y={442} h={196} />
    <g transform="translate(494 436) scale(0.9)">
      <Thermos />
    </g>
  </Nuit>
)

const DeuxVoitures = () => (
  <Nuit lune={[400, 60]}>
    <Horizon y={210} />
    <g style={{ filter: 'brightness(0.7) hue-rotate(-14deg)' }}>
      <Maison x={-30} y={130} w={220} h={246} ton="#f2c9a0" />
      <Maison x={610} y={120} w={220} h={256} ton="#e0b08c" porte="#c0693a" />
    </g>
    <rect y="372" width="800" height="78" fill="#80657a" />
    <rect y="372" width="800" height="10" fill="#b896a4" />
    <Vue n="voiture" x={280} y={404} h={150} w={214} ombre={92} />
    <VoitureVerte x={520} y={404} h={150} w={214} />
    <Halo x={400} y={400} r={120} force={0.5} />
    <Trio x={66} y={444} h={182} />
    <Pose x={372} y={444} h={78}>
      <Sac />
    </Pose>
    <Pose x={446} y={444} h={78}>
      <Sac />
    </Pose>
    <Vue n="cle" x={552} y={440} h={52} />
    <Passant qui="hamid" x={682} y={440} s={0.96} flip />
  </Nuit>
)

/** L'arrière de la voiture : la banquette, et la nuit qui défile. */
const Banquette = () => (
  <>
    <rect width="800" height="450" fill="#4d7a5c" />
    <path d="M50 40 Q50 24 70 24 H730 Q750 24 750 40 L770 236 H30 Z" fill="#1e2a63" />
    <path d="M36 180 l80 -44 l90 40 l120 -60 l120 62 l110 -44 l208 60 l6 42 H30 Z" fill="#3a3267" />
    {[[120, 70], [240, 96], [360, 54], [520, 84], [650, 60]].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="2.4" fill="#fff" opacity="0.85" />
    ))}
    <path d="M50 40 Q50 24 70 24 H730 Q750 24 750 40 L770 236 H30 Z" fill="none" stroke="#2f5540" strokeWidth="12" />
    <Halo x={596} y={210} r={190} force={0.7} />
    <path d="M20 236 q0 -28 40 -28 H740 q40 0 40 28 V450 H20 Z" fill="#b8652d" />
    <path d="M36 246 q0 -22 34 -22 H374 q18 0 18 22 V450 H36 Z M408 246 q0 -22 18 -22 H730 q34 0 34 22 V450 H408 Z" fill="#d98a4a" />
    <Vue n="layla" x={104} y={440} h={196} />
    <Vue n="yusuf" x={244} y={440} h={196} />
    <Vue n="portrait-roux" x={390} y={356} h={128} />
    <path d="M322 450 Q326 372 372 356 H410 Q456 372 460 450 Z" fill="#4f9f6a" />
    <LaTante x={606} y={500} h={184} />
    <path d="M530 400 L604 384 L608 436 L530 452 Z M688 400 L614 384 L610 436 L688 452 Z" fill="#26346f" />
    <path d="M537 396 L604 380 V428 L537 444 Z M681 396 L614 380 V428 L681 444 Z" fill="#fffdf4" />
    <path d="M548 404 l46 -11 M548 416 l46 -11 M548 428 l46 -11 M670 404 l-46 -11 M670 416 l-46 -11 M670 428 l-46 -11" stroke="#9aa3b2" strokeWidth="2" />
    <path d="M0 414 H800 V450 H0 Z" fill="#33473a" />
  </>
)

const Panne = () => (
  <Aube t={0}>
    <Collines t={0} />
    <path d="M0 450 Q200 372 800 384 V450 Z" fill="#6f6480" />
    <VoitureVerte x={400} y={418} h={214} w={306} />
    <g transform="translate(306 420)">
      <Roue r={30} />
    </g>
    <path d="M286 426 h40 l-8 -14 h-24 Z" fill="#e0aa32" />
    <Passant qui="hamid" x={600} y={438} s={1.02} flip />
    <g transform="translate(552 330)">
      <Vue n="main" x={0} y={30} h={62} />
      <path d="M-12 -8 q8 -10 16 -2 q8 10 -4 14 q-14 2 -12 -12 Z M8 -20 l6 8 M-2 16 l-8 6" fill="#2b2118" stroke="#2b2118" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
    </g>
    <Lanterne x={210} y={440} h={82} />
    <Trio x={58} y={444} h={164} />
    <LaTante x={720} y={440} h={126} />
  </Aube>
)

const PiqueNique = () => (
  <Aube t={1}>
    <Collines t={1} />
    <path d="M170 400 H650 L720 446 H100 Z" fill="#c8274f" />
    <path d="M200 408 H620 L664 438 H156 Z" fill="none" stroke="#ffd98a" strokeWidth="4" strokeDasharray="12 8" />
    <Trio x={64} y={440} h={178} />
    <Pose x={308} y={432} h={92}>
      <Sac />
    </Pose>
    <g transform="translate(364 432) scale(0.8)">
      <Dinosaure />
    </g>
    <g transform="translate(414 438) scale(0.6) rotate(-90)">
      <Dinosaure />
    </g>
    <Pose x={546} y={432} h={92}>
      <Sac />
    </Pose>
    <g transform="translate(486 432) scale(1.2)">
      <Thermos />
    </g>
    <Vue n="cafe" x={438} y={420} h={52} />
    <Vue n="pain" x={600} y={432} h={46} />
    <Passant qui="hamid" x={684} y={438} s={0.98} flip />
    <LaTante x={760} y={446} h={120} />
  </Aube>
)

const Lever = () => (
  <Aube t={2}>
    <Halo x={520} y={236} r={260} force={0.9} />
    <image href={illustration('soleil')} x="440" y="150" width="160" height="160" />
    <Collines t={2} />
    <Trio x={90} y={440} h={192} />
    <Passant qui="hamid" x={612} y={440} s={1} flip />
    <LaTante x={706} y={442} h={128} />
    <Vue n="cafe" x={410} y={434} h={54} />
    <Vue n="cafe" x={474} y={438} h={54} flip />
  </Aube>
)

export const DECORS_12 = { depart12: Depart, voitures12: DeuxVoitures, banquette: Banquette, panne: Panne, piquenique: PiqueNique, lever: Lever }

export const LIEUX_12: Partial<Record<keyof typeof DECORS_12, Record<string, [number, number, number, number]>>> = {
  voitures12: { voiture: [212, 97, 212, 236], sac: [235, 329, 146, 118], cle: [652, 41, 44, 76], medecin: [5, 49, 206, 378] },
  banquette: { etudiante: [540, 58, 258, 388], etudiant: [370, 8, 188, 376] },
  panne: { main: [468, 284, 88, 98], voiture: [558, 2, 240, 446] },
  piquenique: { cafe: [100, 348, 132, 94], pain: [564, 356, 188, 88], sac: [304, 274, 278, 174] },
  lever: { soleil: [494, 24, 126, 76], cafe: [206, 328, 112, 116], medecin: [5, 44, 204, 284] },
}
