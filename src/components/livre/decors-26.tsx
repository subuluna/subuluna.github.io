/** Les lieux du chapitre 26, « Les meubles ». */
import { Vue } from './decors-01'
import { Fanions } from './quartier'
import { Chez, EnCuisine, EnRue, Mot, Nous, Ob, Qui, scenes } from './lieux'

const Prix = ({ x, y, t }: { x: number; y: number; t: string }) => (
  <Mot x={x} y={y} w={58} h={32} t={24} fond="#fffdf6" bord="#c8274f" tilt={-6}>
    {t}
  </Mot>
)

export const [DECORS_26, LIEUX_26] = scenes({
  magasin26: (
    <Chez mur="#fbe6c4" bas="#e9c48e">
      <Fanions />
      <Ob n="lit" x={380} y={398} h={150} />
      <Ob n="canape" x={600} y={420} h={150} />
      <Ob n="miroir" x={490} y={300} h={130} />
      <Ob n="rideau" x={340} y={210} h={120} />
      <Ob n="frigo" x={740} y={400} h={210} />
      <Prix x={600} y={296} t="٧" />
      <Prix x={380} y={262} t="٥" />
      <Nous h={178} />
    </Chez>
  ),
  lits26: (
    <Chez mur="#fbe6c4" bas="#e9c48e" fenetre={-300}>
      <Ob n="rideau" x={330} y={190} h={136} />
      <Ob n="miroir" x={470} y={204} h={140} />
      <Vue n="lit" x={340} y={350} h={140} />
      <Vue n="ibrahim" x={350} y={296} h={82} />
      <Ob n="lit" x={516} y={404} h={166} />
      <Vue n="garcon-soleil" x={520} y={300} h={150} />
      <path d="M486 312 v14 M520 316 v16 M554 312 v14" stroke="#c8274f" strokeWidth="5" strokeLinecap="round" />
      <Qui n="vendeur" x={700} y={436} h={220} z="commercant" />
      <Qui n="ahmad" x={190} y={440} h={200} />
      <Vue n="fille-oasis" x={76} y={442} h={180} />
    </Chez>
  ),
  salon26: (
    <Chez mur="#f6dcb4" bas="#dfb57c" fenetre={-300}>
      <Fanions />
      <Ob n="canape" x={500} y={410} h={210} />
      <Ob n="tapisSol" x={320} y={190} h={130} />
      <Prix x={604} y={210} t="؟" />
      <Qui n="vendeur" x={720} y={438} h={216} />
      <Nous h={182} />
    </Chez>
  ),
  cuisine26: (
    <EnCuisine>
      <Ob n="frigo" x={352} y={404} h={236} />
      <Ob n="four" x={470} y={400} h={142} />
      <Qui n="vendeur" x={660} y={440} h={212} />
      <Qui n="ahmad" x={228} y={440} h={200} />
      <Vue n="fille-oasis" x={76} y={442} h={180} />
      <Vue n="garcon-soleil" x={156} y={444} h={182} ombre={30} />
    </EnCuisine>
  ),
  corde26: (
    <EnRue>
      <path d="M430 384 V-10 H790 V384 Z" fill="#f0c89d" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M700 ${66 + i * 100} h54 v62 h-54 Z`} fill="#78bfe0" stroke="#fff" strokeWidth="6" />
      ))}
      <Ob n="fenetre" x={560} y={118} h={112} />
      <path d="M560 26 H470" stroke="#7a4320" strokeWidth="9" strokeLinecap="round" />
      <circle cx="476" cy="34" r="13" fill="#9aa3b2" />
      <path d="M487 34 L520 150 M465 34 L300 330" stroke="#a9632f" strokeWidth="5" />
      <Ob n="canape" x={520} y={262} h={126} tilt={-7} />
      <Vue n="ibrahim" x={520} y={234} h={92} />
      <Qui n="ali" x={300} y={440} h={204} />
      <Qui n="maitresse" x={400} y={442} h={196} />
      <Qui n="epicier" x={600} y={440} h={204} />
      <Nous h={180} sauf="ibrahim" />
    </EnRue>
  ),
  pieces26: (
    <Chez mur="#fff0d6" bas="#f6d9ae">
      <Ob n="tapisSol" x={440} y={440} h={96} />
      <Ob n="canape" x={470} y={366} h={176} />
      <Ob n="rideau" x={704} y={250} h={196} />
      <Qui n="marwan" x={640} y={436} h={210} />
      <g transform="translate(300 300) rotate(-8)">
        <path d="M-46 -34 H46 V34 H-46 Z" fill="#f6e7be" stroke="#c9a873" strokeWidth="2" />
        <path d="M34 -14 q-30 8 -66 0 M34 4 q-30 8 -50 0" stroke="#7a4320" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      <Nous h={182} />
    </Chez>
  ),
}, {
  magasin26: { lit: [62, 2, 258, 170], canape: [562, 180, 236, 230], miroir: [565, 2, 105, 178], frigo: [672, 25, 122, 165] },
  lits26: { lit: [515, 210, 283, 238], miroir: [345, 4, 170, 88], rideau: [520, 2, 85, 268], commercant: [380, 92, 178, 188] },
  salon26: { tapisSol: [245, 2, 285, 112], canape: [6, 150, 786, 295] },
  cuisine26: { frigo: [625, 6, 173, 440], four: [318, 204, 182, 240] },
  corde26: { fenetre: [680, 13, 118, 190], canape: [446, 96, 270, 170] },
  pieces26: { canape: [2, 25, 318, 76], rideau: [350, 2, 125, 98], tapisSol: [182, 290, 508, 156] },
})
