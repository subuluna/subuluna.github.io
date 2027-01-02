/** Les lieux du chapitre 40, « Après le cours ». */
import { Vue } from './decors-01'
import { EnCour, EnRue, DansLaNuit, AuCrepuscule, Nous, Qui, Ob, Ici, Mot, scenes } from './lieux'

const Cartable = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse rx="48" ry="7" fill="#3a2414" opacity="0.2" />
    <rect x="-42" y="-70" width="84" height="70" rx="12" fill="#c8274f" stroke="#7a1431" strokeWidth="4" /><path d="M-18 -70 v-14 h36 v14 M-42 -40 H42" stroke="#7a1431" strokeWidth="5" fill="none" />
    <rect x="-22" y="-60" width="46" height="30" fill="#fffdf6" transform="rotate(-6)" /><path d="M-14 -46 h28 M-13 -38 h18" stroke="#9aa3b2" strokeWidth="3" />
  </g>
)

export const [DECORS_40, LIEUX_40] = scenes({
  sortie40: (
    <EnRue mosquee>
      <Ici z="mosquee" x={330} y={378} w={250} h={250} />
      <Cartable x={520} y={436} />
      <Qui n="anas" x={630} y={436} h={176} />
      <Qui n="karim" x={720} y={438} h={156} />
      <Nous h={184} sauf="ibrahim" />
    </EnRue>
  ),
  cartable40: (
    <EnCour>
      <Cartable x={330} y={440} />
      <Qui n="tante" x={600} y={432} h={214} />
      <Qui n="fatima" x={420} y={436} h={170} z="fille" />
      <Qui n="zaynab" x={504} y={432} h={196} />
      <Ob n="montre" x={690} y={300} h={90} />
      <Vue n="fille-oasis" x={170} y={440} h={184} ombre={32} />
    </EnCour>
  ),
  enquete40: (
    <EnRue mosquee>
      <Ici z="mosquee" x={330} y={378} w={250} h={250} />
      <Qui n="roux" x={420} y={436} h={190} />
      <Qui n="directrice" x={560} y={436} h={206} />
      <Qui n="tante" x={650} y={438} h={204} />
      <Qui n="maman" x={738} y={436} h={204} />
      <Vue n="garcon-soleil" x={170} y={440} h={184} ombre={32} />
    </EnRue>
  ),
  oreilles40: (
    <EnRue mosquee>
      <Ici z="mosquee" x={330} y={378} w={250} h={250} />
      <Mot x={600} y={410} w={150} h={58} t={36} fond="#b7bfca" bord="#8b93a3" encre="#ffffff">أَذَانٌ</Mot>
      <Mot x={430} y={410} w={150} h={58} t={36} fond="#b7bfca" bord="#8b93a3" encre="#ffffff">آذَانٌ</Mot>
      <Ob n="oreille" x={500} y={210} h={100} />
      <Ob n="appel" x={650} y={210} h={110} />
      <Nous h={180} sauf="ibrahim" />
    </EnRue>
  ),
  minaret40: (
    <AuCrepuscule>
      <path d="M420 450 V190 H640 V450 Z" fill="#f2dfbb" />
      <path d="M400 330 H660 V366 H400 Z" fill="#c9a873" /><path d="M412 280 H648 V332 H412 Z" fill="#1f8a72" opacity="0.35" />
      <path d="M450 190 Q530 40 610 190 Z" fill="#1f8a72" /><path d="M530 118 v-26" stroke="#d99a24" strokeWidth="6" /><circle cx="530" cy="88" r="8" fill="#d99a24" />
      <path d="M470 330 V236 a60 60 0 0 1 120 0 V330 Z" fill="#7a4320" />
      <Qui n="ancien" x={510} y={332} h={142} />
      <Vue n="ibrahim" x={576} y={332} h={92} />
      <Ici z="appel" x={530} y={332} w={150} h={140} />
      <Vue n="pigeon" x={690} y={330} h={44} />
      <Vue n="layla" x={150} y={440} h={120} />
      <Vue n="garcon-soleil" x={260} y={440} h={120} />
    </AuCrepuscule>
  ),
  nuit40: (
    <DansLaNuit>
      <Ob n="mosquee" x={560} y={384} h={270} />
      <Cartable x={330} y={440} />
      <Mot x={560} y={412} w={170} h={56} t={34} fond="#5b5080" bord="#8b7fb4" encre="#ffffff">الْمِئْذَنَةُ</Mot>
      <Nous h={186} />
    </DansLaNuit>
  ),
}, {
  cartable40: { fille: [25, 80, 180, 368], montre: [498, 192, 56, 46] },
  enquete40: { mosquee: [300, 20, 175, 206] },
  oreilles40: { appel: [162, 361, 90, 68], mosquee: [535, 19, 165, 192], oreille: [185, 103, 55, 80] },
  minaret40: { appel: [345, 86, 222, 262] },
  nuit40: { mosquee: [598, 1, 128, 192] },
})
