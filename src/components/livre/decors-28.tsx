/** Les lieux du chapitre 28, « Elle est partie ». */
import { Table } from './quartier'
import { EnRue, Chez, Nous, Qui, Ob, Mot, scenes } from './lieux'

export const [DECORS_28, LIEUX_28] = scenes({
  dejeuner28: (
    <Chez mur="#fff0d6" bas="#f6d9ae">
      <Qui n="papa" x={360} y={420} h={224} z="pere" />
      <Qui n="maman" x={640} y={420} h={212} z="mere" />
      <Qui n="jaddi" x={500} y={410} h={206} />
      <Table x={500} y={356} w={400} h={84} />
      <Ob n="the" x={440} y={360} h={62} />
      <Ob n="pain" x={560} y={360} h={54} />
      <Ob n="poule" x={300} y={440} h={62} />
      <Nous h={178} />
    </Chez>
  ),
  salut28: (
    <EnRue>
      <path d="M380 384 V-10 H760 V384 Z" fill="#f0c89d" />
      <path d="M452 60 H692 V260 H452 Z" fill="#ffe7a8" stroke="#fff" strokeWidth="10" />
      <Qui n="papa" x={540} y={400} h={300} z="pere" />
      <path d="M440 262 H704 V282 H440 Z M452 282 H692 V392 H452 Z" fill="#e2b184" />
      <Ob n="fenetre" x={728} y={180} h={70} />
      <Qui n="vendeur" x={316} y={440} h={206} z="homme" />
      <Ob n="ane" x={700} y={440} h={150} />
      <Nous h={176} />
    </EnRue>
  ),
  conte28: (
    <Chez mur="#fff0d6" bas="#f6d9ae">
      <Mot x={420} y={90} w={250} h={96} t={56}>ذَهَبَتْ</Mot>
      <Qui n="jaddi" x={600} y={430} h={224} />
      <Table x={420} y={356} w={250} h={84} />
      <Ob n="the" x={380} y={360} h={58} />
      <Ob n="pain" x={462} y={360} h={50} />
      <Nous h={184} />
    </Chez>
  ),
  vase28: (
    <Chez mur="#fbe6c4" bas="#e9c48e">
      <Qui n="maman" x={620} y={432} h={222} z="mere" />
      <Table x={440} y={352} w={190} h={92} />
      <path d="M416 354 q-26 -36 6 -66 v-22 h36 v22 q32 30 6 66 Z" fill="#3f7fd6" stroke="#1f4688" strokeWidth="4" />
      <path d="M414 314 l22 12 l14 -16 l24 14" stroke="#fff4e0" strokeWidth="4" fill="none" />
      <Nous h={184} />
    </Chez>
  ),
  dame28: (
    <Chez mur="#f3e2c0" bas="#e0c391" fenetre={-300}>
      <Ob n="porte" x={640} y={344} h={240} />
      <Qui n="maman" x={470} y={434} h={214} z="mere" />
      <Qui n="maitresse" x={600} y={436} h={212} />
      <Qui n="papa" x={330} y={434} h={220} z="pere" />
      <Qui n="karim" x={720} y={438} h={156} z="garcon" />
      <Nous h={170} />
    </Chez>
  ),
  liste28: (
    <Chez mur="#fff0d6" bas="#f6d9ae">
      <g transform="translate(400 180) rotate(-3)">
        <rect x="-120" y="-130" width="240" height="250" rx="8" fill="#fffdf6" stroke="#e6cfa8" strokeWidth="3" />
        <path d="M0 -112 V104 M-104 -66 H104" stroke="#c9803f" strokeWidth="3" />
        <text x="60" y="-80" textAnchor="middle" fontSize="36" fontFamily="Amiri" fill="#26346f">هُوَ</text>
        <text x="-56" y="-80" textAnchor="middle" fontSize="36" fontFamily="Amiri" fill="#a81f3d">هِيَ</text>
        <path d="M16 -40 h80 M16 -14 h70 M16 12 h84 M16 38 h60 M16 64 h76 M-98 -40 h80 M-98 -8 h84 M-98 24 h76 M-98 56 h82" stroke="#9aa3b2" strokeWidth="4" strokeLinecap="round" />
      </g>
      <Qui n="maman" x={620} y={436} h={226} z="mere" />
      <Nous h={184} />
    </Chez>
  ),
}, {
  dejeuner28: { pere: [8, 12, 182, 245], mere: [190, 38, 110, 160], the: [155, 160, 38, 54], pain: [348, 196, 138, 68], poule: [362, 323, 116, 126] },
  salut28: { fenetre: [105, 2, 520, 262], pere: [280, 2, 250, 230], homme: [30, 228, 252, 218], ane: [583, 224, 215, 222] },
  conte28: { the: [645, 227, 148, 198], pain: [440, 290, 216, 98] },
  vase28: { mere: [140, 47, 320, 340] },
  dame28: { porte: [155, 2, 135, 200], mere: [300, 60, 172, 385], pere: [462, 2, 148, 215], garcon: [602, 54, 120, 190] },
  liste28: { mere: [118, 2, 205, 240] },
})
