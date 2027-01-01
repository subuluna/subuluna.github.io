/** Les lieux du chapitre 11, « Le vélo d’Anas » : le mur le soir, puis le matin, l'atelier de ʿAmmâr, le pré, la chute et le retour. */
import { Vue } from './decors-01'
import { Halo, Horizon, Lanterne, Nuit } from './decors-03'
import { Piece, Pose } from './decors-04'
import { Etagere, Matin } from './decors-05'
import { Jour } from './decors-07'
import { Faysal } from './objets-10'
import { Montre } from './objets-06'
import { Etiquette, FerARepasser, Marmite, Vache } from './objets-11'
import { LaDocteure, Maison, Paysan, Rue, Trio, Velo } from './quartier'

const Contre = () => (
  <Nuit lune={[690, 66]}>
    <Horizon y={200} />
    <g style={{ filter: 'brightness(0.72) hue-rotate(-14deg)' }}>
      <Maison x={250} y={78} w={420} h={298} ton="#e0b08c" fenetres={3} />
    </g>
    <rect y="372" width="800" height="78" fill="#8f7078" />
    <rect y="372" width="800" height="10" fill="#c9a59a" />
    <Halo x={600} y={330} r={150} force={0.65} />
    <Velo x={590} y={432} h={172} />
    <Lanterne x={726} y={436} h={100} />
    <Trio x={84} y={440} h={204} />
    <Faysal x={390} y={438} h={92} />
  </Nuit>
)

const Trottoir = () => (
  <Rue>
    <Maison x={-30} y={128} w={230} h={248} ton="#f2c9a0" porte="#c0693a" />
    <Maison x={420} y={110} w={260} h={266} ton="#f7dcb4" fenetres={3} />
    <Vue n="palmier" x={730} y={392} h={250} />
    <Vue n="voiture" x={300} y={398} h={150} w={214} ombre={92} />
    <Velo x={640} y={430} h={150} />
    <Vue n="garcon-medina-2" x={500} y={440} h={186} ombre={36} />
    <Trio x={70} y={442} h={182} />
  </Rue>
)

const Atelier = () => (
  <Piece sol={330} haut="#ffe8c4" bas="#f3c896">
    <Jour x={650} y={196} s={5} />
    <Etagere x={30} y={106} w={250} />
    <Vue n="lanterne" x={70} y={108} h={74} />
    <Pose x={150} y={108} h={70}>
      <Marmite />
    </Pose>
    <Vue n="cloche" x={232} y={108} h={66} />
    <path d="M320 40 h230 v112 h-230 Z" fill="#c9803f" />
    <path d="M330 50 h210 v92 h-210 Z" fill="#e8b678" />
    <path d="M356 64 v54 M346 62 h20 v12 h-20 Z M396 66 l0 52 M388 66 q8 -12 16 0 l-5 9 h-6 Z M436 62 v30 M430 92 h12 v30 h-12 Z M480 66 a14 14 0 1 0 1 0 M514 64 v56 M508 64 h12" stroke="#5b6676" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M300 330 h452 v20 h-452 Z" fill="#c07a3c" />
    <path d="M316 350 h24 v82 h-24 Z M712 350 h24 v82 h-24 Z" fill="#8b4a22" />
    <Pose x={370} y={333} h={86}>
      <FerARepasser />
    </Pose>
    <g transform="translate(398 332)">
      <Etiquette mot="خَالِد" />
    </g>
    <Pose x={500} y={333} h={80}>
      <Montre />
    </Pose>
    <g transform="translate(520 332)">
      <Etiquette mot="عَلِيّ" />
    </g>
    <circle cx="640" cy="288" r="42" fill="none" stroke="#39424f" strokeWidth="8" />
    <circle cx="640" cy="288" r="36" fill="none" stroke="#c9ced8" strokeWidth="3" />
    <path d="M640 252 V324 M604 288 H676 M615 263 L665 313 M665 263 L615 313" stroke="#aab2c0" strokeWidth="2.4" />
    <circle cx="640" cy="288" r="6" fill="#5b6676" />
    <Trio x={66} y={442} h={196} />
    <Vue n="fille-village" x={738} y={444} h={196} ombre={38} />
  </Piece>
)

const Pre = () => (
  <>
    <Matin />
    <path d="M0 270 Q200 214 420 262 T800 246 V450 H0 Z" fill="#a9d27c" />
    <path d="M0 340 Q240 296 480 336 T800 322 V450 H0 Z" fill="#86bb5b" />
    <Vue n="arbre" x={96} y={330} h={230} />
    <path d="M250 330 V268 M330 326 V264 M410 330 V268 M490 332 V270 M236 286 H504 M236 308 H504" stroke="#8b5a34" strokeWidth="8" strokeLinecap="round" />
    <Vue n="coq" x={474} y={274} h={66} />
    <Pose x={370} y={424} h={196}>
      <Vache sonnette />
    </Pose>
    <Paysan x={540} y={422} h={132} />
    <path d="M622 432 q46 -16 92 0" stroke="#5b3320" strokeWidth="12" strokeLinecap="round" />
    <path d="M640 424 q4 -26 14 -34 q0 16 12 10 q8 -10 6 -22 q18 18 20 46 Z" fill="#f59a2c" />
    <path d="M656 424 q0 -14 10 -22 q12 10 12 22 Z" fill="#ffe08a" />
    <Pose x={668} y={398} h={96}>
      <Marmite />
    </Pose>
    <g transform="translate(676 316) rotate(16)">
      <path d="M-4 -44 H4 L5 24 H-5 Z" fill="#b8743a" />
    </g>
    <Trio x={66} y={444} h={188} />
  </>
)

const Chute = () => (
  <Rue>
    <Maison x={-20} y={120} w={220} h={256} ton="#f7dcb4" porte="#3c62a8" />
    <Maison x={560} y={124} w={260} h={252} ton="#f2c9a0" />
    <Vue n="arbre" x={392} y={386} h={262} />
    <ellipse cx="640" cy="430" rx="78" ry="9" fill="#3a2414" opacity="0.2" />
    <g transform="translate(640 372) rotate(74)">
      <Vue n="velo" x={0} y={74} h={148} />
    </g>
    <LaDocteure x={390} y={440} h={134} />
    <Vue n="garcon-medina-2" x={496} y={444} h={178} ombre={36} />
    <path d="M500 330 l16 -6 l4 10 l-16 6 Z" fill="#fff4e0" stroke="#d9a03c" strokeWidth="1.4" />
    <Trio x={66} y={442} h={186} />
  </Rue>
)

const Neuf = () => (
  <Rue>
    <Maison x={-20} y={128} w={220} h={248} ton="#f2c9a0" porte="#c0693a" />
    <Maison x={574} y={110} w={250} h={266} ton="#f7dcb4" />
    <Halo x={400} y={330} r={200} force={0.4} />
    <g transform="translate(330 446)">
      <Vue n="ibrahim" x={-66} y={-70} h={150} />
      <Vue n="fille-village" x={34} y={-42} h={186} />
      <Vue n="velo" x={0} y={0} h={214} />
      <path d="M-26 -110 q-16 -20 -26 -4 q-4 12 20 10 q-14 14 0 18 q12 2 10 -18 q18 10 22 -4 q0 -14 -24 -6 Z" fill="#c8274f" />
    </g>
    <Vue n="garcon-medina-2" x={506} y={440} h={186} ombre={36} />
    <Vue n="fille-oasis" x={620} y={440} h={194} ombre={38} />
    <Vue n="garcon-soleil" x={720} y={442} h={198} ombre={38} />
  </Rue>
)

export const DECORS_11 = { contre: Contre, trottoir: Trottoir, atelier: Atelier, pre: Pre, chute: Chute, neuf11: Neuf }

export const LIEUX_11: Partial<Record<keyof typeof DECORS_11, Record<string, [number, number, number, number]>>> = {
  trottoir: { voiture: [438, 32, 148, 104], velo: [190, 108, 314, 338] },
  atelier: { fer: [118, 266, 204, 180], montre: [356, 320, 164, 126] },
  pre: { vache: [200, 24, 266, 256], paysan: [5, 2, 190, 274], marmite: [102, 280, 246, 130] },
  chute: { doctoresse: [300, 24, 228, 402] },
  neuf11: { velo: [173, 123, 378, 326] },
}
