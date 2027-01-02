/** Les lieux du chapitre 21, « Celui qui est à l'hôpital ». */
import { Vue } from './decors-01'
import { AuBureau, Chez, EnClasse, EnRue, Mot, Nous, Ob, Qui, scenes } from './lieux'
import { Table } from './quartier'

const Muet = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-46 -64 h92 q14 0 14 14 v36 q0 14 -14 14 h-58 l-16 18 v-18 h-18 q-14 0 -14 -14 v-36 q0 -14 14 -14 Z" fill="#fff" stroke="#e6cfa8" strokeWidth="2" />
    {[-26, 0, 26].map((d) => (
      <circle key={d} cx={d} cy="-32" r="6" fill="#9aa3b2" />
    ))}
  </g>
)

export const [DECORS_21, LIEUX_21] = scenes({
  sansvoix21: (
    <EnClasse mot="أَيْنَ صَوْتِي ؟">
      <Qui n="prof" x={600} y={430} h={236} z="professeur" />
      <Muet x={690} y={206} />
      <Nous h={186} />
    </EnClasse>
  ),
  telephone21: (
    <AuBureau>
      <Qui n="directeur" x={620} y={420} h={226} />
      <path d="M330 344 H740 V362 H330 Z" fill="#e2a35e" />
      <path d="M346 362 H724 V450 H346 Z" fill="#8b4a22" />
      <g transform="translate(446 344)">
        <path d="M-52 0 L-36 -40 H36 L52 0 Z" fill="#26314a" />
        <circle cy="-20" r="15" fill="#fff4e0" />
        <circle cy="-20" r="6" fill="#26314a" />
        <path d="M-60 -46 q0 -20 20 -20 h80 q20 0 20 20 v6 h-26 v-8 h-68 v8 h-26 Z" fill="#c8274f" />
        <path d="M70 -66 q12 -10 0 -26 M84 -60 q22 -18 2 -42" stroke="#c8274f" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
      <Ob n="livre" x={690} y={346} h={54} />
      <Qui n="prof" x={256} y={432} h={214} z="professeur" />
      <Vue n="fille-oasis" x={64} y={442} h={176} flip />
      <Vue n="garcon-soleil" x={150} y={444} h={178} flip />
    </AuBureau>
  ),
  deux21: (
    <EnRue>
      <Ob n="hopital" x={308} y={380} h={230} />
      <Ob n="maison" x={704} y={380} h={196} />
      <Mot x={704} y={164} w={150} t={24}>مُسْتَوْصَفٌ</Mot>
      <Ob n="miel" x={626} y={440} h={62} />
      <Qui n="epicier" x={480} y={432} h={214} />
      <Nous h={176} />
    </EnRue>
  ),
  specialiste21: (
    <Chez mur="#e7f3f5" bas="#c5dfe5">
      <Ob n="ventilateur" x={330} y={436} h={176} />
      <Qui n="ancien" x={440} y={430} h={214} z="medecin" />
      <Table x={620} y={350} w={210} h={84} bord="#5fb3c9" />
      <Qui n="faysal" x={590} y={346} h={150} />
      <path d="M574 290 Q572 326 590 330 Q606 326 606 290" stroke="#39424f" strokeWidth="4" fill="none" />
      <circle cx="590" cy="334" r="7" fill="#9aa3b2" />
      <Ob n="miel" x={680} y={350} h={58} />
      <Nous h={180} />
    </Chez>
  ),
  conte21: (
    <Chez nuit fenetre={90}>
      <path d="M270 60 q0 -34 40 -34 H730 q40 0 40 34 V230 q0 34 -40 34 H420 l-40 40 v-40 h-70 q-40 0 -40 -34 Z" fill="#fff8ea" opacity="0.96" />
      <path d="M560 262 V96 h12 V262 Z M706 262 V96 h12 V262 Z M550 82 H728 V100 H550 Z" fill="#d99a24" />
      <Qui n="vendeur" x={640} y={250} h={150} />
      <Ob n="chaise" x={470} y={252} h={104} muet />
      <Qui n="pauvre" x={392} y={256} h={146} z="homme" />
      <Nous x={90} y={444} h={168} />
      <Qui n="ancien" x={420} y={446} h={150} z="medecin" />
      <Ob n="miel" x={540} y={440} h={60} />
    </Chez>
  ),
  retour21: (
    <EnClasse mot="اللُّغَةُ الْعَرَبِيَّةُ" dessous="سَهْلَةٌ">
      <path d="M690 60 H796 V336 H690 Z" fill="#7a4320" />
      <path d="M700 70 H790 V336 H700 Z" fill="#fff3d6" />
      <Qui n="serveur" x={742} y={430} h={210} />
      <Qui n="prof" x={400} y={410} h={222} z="professeur" />
      <Ob n="bureau" x={560} y={446} h={150} />
      <Ob n="livre" x={546} y={336} h={58} />
      <Vue n="miel" x={600} y={336} h={44} />
      <Nous h={178} />
    </EnClasse>
  ),
}, {
  telephone21: { professeur: [278, 1, 210, 378], livre: [300, 378, 222, 66] },
  deux21: { hopital: [70, 2, 320, 205], maison: [415, 2, 383, 270], miel: [664, 186, 58, 64] },
  specialiste21: { medecin: [210, 14, 260, 340], ventilateur: [596, 82, 196, 300], miel: [370, 326, 68, 72] },
  conte21: { medecin: [14, 130, 334, 318], homme: [310, 18, 128, 230], miel: [314, 388, 94, 60] },
  retour21: { professeur: [40, 48, 290, 235], bureau: [30, 282, 368, 164], livre: [194, 254, 120, 34] },
})
