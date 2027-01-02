/** Les lieux du chapitre 20, « Le nouveau ». */
import { illustration } from '../Illustration'
import { Vue } from './decors-01'
import { EnClasse, EnCour, EnRue, Ici, Mot, Nous, Ob, Qui, scenes } from './lieux'
import { LeVoisin } from './quartier'

/** Monsieur Ḥasan, le grand. */
export const LeGrand = ({ x, y, h }: { x: number; y: number; h: number }) => illustration('hasan') ? <Vue n="hasan" x={x} y={y} h={h * 1.81} ombre={h * 0.28} /> : <g transform={`translate(${x} ${y}) scale(0.82 1.12) translate(${-x} ${-y})`}><LeVoisin x={x} y={y} h={h} ton="#4a7f8f" ombre="#2a5260" tete="portrait-brun" /></g>

const Affiche = ({ x, y }: { x: number; y: number }) => <Mot x={x} y={y} w={96} h={60} t={28} fond="#fffdf6" bord="#c8274f">شَقَّةٌ</Mot>

const VoitureBleue = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <g>
    <Vue n="voiture" x={x} y={y} h={h} ombre={h * 0.5} />
  </g>
)

export const [DECORS_20, LIEUX_20] = scenes({
  fenetre20: (
    <EnClasse mot="مَنْ هَذَا ؟">
      <Ob n="fenetre" x={100} y={226} h={176} />
      <Vue n="garcon-ciel" x={112} y={222} h={126} />
      <Qui n="prof" x={690} y={424} h={222} />
      <Nous x={300} h={180} />
    </EnClasse>
  ),
  classe20: (
    <EnClasse mot="الطَّالِبُ الْجَدِيدُ" tables>
      <Ob n="fenetre" x={92} y={216} h={166} />
      <Qui n="prof" x={690} y={390} h={230} />
      <Vue n="fille-oasis" x={150} y={440} h={172} flip />
      <Vue n="garcon-soleil" x={330} y={440} h={176} flip />
      <Vue n="ibrahim" x={510} y={440} h={164} />
      <Mot x={330} y={372} w={120} h={34} t={20} fond="#fffdf6">الْيَوْمَ ؟</Mot>
    </EnClasse>
  ),
  portail20: (
    <EnCour>
      <path d="M560 372 V150 h26 V372 Z M770 372 V150 h26 V372 Z M548 138 H800 V160 H548 Z" fill="#a9632f" />
      <Affiche x={676} y={186} />
      <g style={{ filter: 'hue-rotate(200deg) brightness(1.25)' }}>
        <Vue n="voiture" x={690} y={436} h={136} ombre={60} />
      </g>
      <Ici z="voiture" x={690} y={436} w={150} h={112} />
      <LeGrand x={466} y={428} h={150} />
      <Qui n="garcon-ciel" x={360} y={438} h={158} z="garcon" />
      <Nous h={180} />
    </EnCour>
  ),
  chaise20: (
    <EnRue>
      <Affiche x={420} y={150} />
      <Ob n="chaiseCassee" nom="chaise" x={420} y={440} h={136} />
      <Vue n="yusuf" x={416} y={360} h={170} />
      <Vue n="fille-oasis" x={530} y={442} h={188} ombre={34} />
      <Vue n="ibrahim" x={620} y={444} h={160} ombre={30} />
    </EnRue>
  ),
  arriere20: (
    <EnCour>
      <VoitureBleue x={530} y={440} h={196} />
      <Ob n="canard" x={520} y={328} h={66} />
      <path d="M430 300 Q520 236 640 292 L664 330 Q640 310 600 318 L596 292 Q520 262 452 304 L444 322 Q424 318 416 334 Z" fill="#fff4e0" opacity="0.95" />
      <Qui n="garcon-ciel" x={384} y={440} h={170} z="garcon" />
      <Nous h={180} />
    </EnCour>
  ),
  oeufs20: (
    <>
      <rect width="800" height="450" fill="#8a5a35" />
      <rect x="30" y="24" width="740" height="300" rx="40" fill="#3c62a8" />
      <rect x="60" y="50" width="680" height="250" rx="30" fill="#f1d3a0" />
      <path d="M150 300 Q160 220 400 220 Q640 220 650 300 Z" fill="#c9983e" />
      <path d="M170 290 l40 -30 M230 296 l30 -44 M300 296 l-20 -40 M500 296 l30 -44 M580 296 l-20 -40 M620 290 l-30 -30" stroke="#9b7426" strokeWidth="5" />
      <Ob n="oeuf" x={300} y={290} h={74} />
      <Vue n="oeuf" x={370} y={294} h={74} />
      <path d="M362 252 l8 10 8 -12 8 12" stroke="#5b3320" strokeWidth="3" fill="none" />
      <Ob n="canard" x={560} y={290} h={150} />
      <Vue n="canard" x={448} y={294} h={58} />
      <Nous x={90} y={452} h={150} />
      <Vue n="garcon-ciel" x={330} y={450} h={136} />
      <Qui n="directeur" x={640} y={476} h={210} z="directeur" />
    </>
  ),
}, {
  classe20: { fenetre: [2, 2, 200, 240] },
  portail20: { voiture: [2, 145, 180, 250], garcon: [264, 155, 160, 286] },
  chaise20: { chaise: [274, 257, 182, 190] },
  arriere20: { canard: [536, 157, 120, 92], garcon: [256, 155, 214, 294] },
  oeufs20: { directeur: [514, 1, 222, 130], canard: [468, 133, 318, 260], oeuf: [278, 351, 96, 92] },
})
