/** Les lieux du chapitre 37, « Notre maison ». */
import { Vue } from './decors-01'
import { Halo } from './decors-03'
import { Etage } from './decors-24'
import { Table } from './quartier'
import { EnCuisine, EnChambre, Nous, Qui, Ob, Ici, Mot, scenes } from './lieux'

export const [DECORS_37, LIEUX_37] = scenes({
  malades37: (
    <EnChambre>
      <Vue n="lit" x={400} y={410} h={190} />
      <Vue n="yusuf" x={406} y={330} h={86} />
      <Vue n="ibrahim" x={648} y={320} h={92} />
      <Mot x={250} y={120} w={150} h={84} t={40} fond="#fffdf6" bord="#a9632f">؟</Mot>
      <Vue n="fille-oasis" x={130} y={440} h={186} ombre={32} />
    </EnChambre>
  ),
  valise37: (
    <Etage n="5" portes={[330]}>
      <Ici z="porte" x={330} y={338} w={150} h={220} />
      <Qui n="hamid" x={560} y={438} h={226} />
      <g transform="translate(680 436)"><rect x="-44" y="-62" width="88" height="62" rx="8" fill="#a9632f" stroke="#6b3d1c" strokeWidth="4" /><path d="M-16 -62 v-14 h32 v14 M-44 -34 h88" stroke="#6b3d1c" strokeWidth="5" fill="none" /></g>
      <Vue n="fille-oasis" x={190} y={440} h={186} ombre={32} />
    </Etage>
  ),
  lits37: (
    <EnChambre>
      <Vue n="lit" x={320} y={400} h={180} />
      <Vue n="yusuf" x={326} y={322} h={80} />
      <Vue n="ibrahim" x={648} y={320} h={90} />
      <Qui n="hamid" x={490} y={440} h={222} />
      <Vue n="fille-oasis" x={120} y={440} h={182} ombre={32} />
    </EnChambre>
  ),
  soupe37: (
    <EnCuisine>
      <Table x={400} y={352} w={280} h={90} />
      <Qui n="hamid" x={600} y={438} h={220} />
      <g transform="translate(400 352)"><path d="M-60 -52 H60 L48 0 H-48 Z" fill="#5b6472" /><ellipse cy="-52" rx="60" ry="12" fill="#f0a33a" /><path d="M-8 -58 l46 -44 l12 12 l-40 40 Z" fill="#f07f1e" /><path d="M40 -104 q12 -20 26 -12 M44 -100 q20 -8 26 6" stroke="#3fa45c" strokeWidth="6" fill="none" strokeLinecap="round" /></g>
      <Qui n="jaddi" x={250} y={420} h={206} z="grandpere" />
      <Vue n="fille-oasis" x={100} y={440} h={180} ombre={32} />
    </EnCuisine>
  ),
  cadre37: (
    <Etage n="5" portes={[560]}>
      <Ici z="porte" x={560} y={338} w={150} h={220} />
      <rect x="604" y="150" width="130" height="84" rx="6" fill="#fffdf6" stroke="#a9632f" strokeWidth="8" />
      <Qui n="papa" x={360} y={438} h={222} />
      <Qui n="maman" x={460} y={438} h={210} z="mere" />
      <Qui n="hamid" x={700} y={440} h={214} />
      <Nous h={178} />
    </Etage>
  ),
  porte37: (
    <Etage n="5" portes={[]}>
      <Halo x={420} y={210} r={210} force={0.6} />
      <Ob n="porte" x={420} y={440} h={330} />
      <Mot x={420} y={232} w={190} h={100} t={60} fond="#fffdf6" bord="#a9632f">بَيْتُنَا</Mot>
      <Qui n="hamid" x={600} y={440} h={214} />
      <Qui n="jaddi" x={710} y={440} h={202} />
      <Nous h={178} />
    </Etage>
  ),
}, {
  valise37: { porte: [32, 1, 130, 448] },
  soupe37: { grandpere: [5, 107, 245, 343] },
  cadre37: { mere: [192, 98, 122, 150], porte: [280, 1, 330, 264] },
  porte37: { porte: [305, 1, 350, 190] },
})
