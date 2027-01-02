/** Les lieux du chapitre 27, « Ma maison ». */
import { Vue } from './decors-01'
import { Halo } from './decors-03'
import { Piece } from './decors-04'
import { Jour } from './decors-07'
import { Etage } from './decors-24'
import { AuCrepuscule, AuSalon, EnRue, Ici, Mot, Nous, Ob, Qui, scenes } from './lieux'

/** Le salon de la famille : le canapé rouge, le tapis de Taïf, les deux fenêtres. */
export const LeSalon = ({ children, soir = false }: { children?: React.ReactNode; soir?: boolean }) => (
  <Piece sol={328} haut={soir ? '#ffdca8' : '#fff0d6'} bas={soir ? '#f4bd86' : '#f6d9ae'}>
    <Jour x={330} y={196} s={4.6} />
    <Jour x={690} y={196} s={4.6} />
    <ellipse cx="480" cy="408" rx="230" ry="34" fill="#a81f3d" />
    <ellipse cx="480" cy="408" rx="200" ry="26" fill="none" stroke="#f3d08a" strokeWidth="5" strokeDasharray="14 8" />
    <Ob n="canape" x={510} y={366} h={176} />
    {children}
  </Piece>
)

export const [DECORS_27, LIEUX_27] = scenes({
  pret27: (
    <AuSalon>
      <Ob n="fenetre" x={400} y={226} h={150} />
      <g transform="translate(520 330)">
        <rect x="-96" y="-70" width="192" height="100" rx="10" fill="#fff" stroke="#c8274f" strokeWidth="6" />
        <Mot x={0} y={-20} w={170} h={70} t={38} fond="#fff" bord="#fff">أَبِي وَأُمِّي</Mot>
      </g>
      <Ob n="cle" x={690} y={420} h={56} />
      <Nous h={186} />
    </AuSalon>
  ),
  terminal27: (
    <Piece sol={330} haut="#dff0f8" bas="#c6d8e2">
      <path d="M280 60 H770 V300 H280 Z" fill="#a8d8ee" />
      <path d="M280 60 H770 M280 180 H770 M400 60 V300 M525 60 V300 M650 60 V300" stroke="#fff" strokeWidth="8" />
      <Vue n="avion" x={560} y={190} h={110} />
      <Ob n="aeroport" x={730} y={326} h={90} />
      <path d="M360 384 H660 V396 H360 Z M380 396 V432 h12 V396 M630 396 V432 h12 V396" fill="#5b6472" />
      <Ob n="mouchoir" x={560} y={388} h={56} />
      <g transform="translate(320 300)">
        <rect x="-70" y="-56" width="140" height="76" rx="8" fill="#fff" stroke="#c8274f" strokeWidth="5" />
        <Mot x={0} y={-18} w={126} h={54} t={28} fond="#fff" bord="#fff">أَبِي وَأُمِّي</Mot>
      </g>
      <Nous h={180} />
    </Piece>
  ),
  fenetre27: (
    <EnRue>
      <path d="M380 384 V-10 H740 V384 Z" fill="#f0c89d" />
      {[0, 1].map((i) => (
        <path key={i} d={`M420 ${196 + i * 92} h54 v60 h-54 Z M536 ${196 + i * 92} h54 v60 h-54 Z M652 ${196 + i * 92} h54 v60 h-54 Z`} fill="#78bfe0" stroke="#fff" strokeWidth="6" />
      ))}
      <Halo x={560} y={96} r={150} force={0.7} />
      <path d="M476 24 H644 V160 H476 Z" fill="#ffe7a8" stroke="#fff" strokeWidth="8" />
      <Vue n="portrait-pere" x={526} y={156} h={96} />
      <Vue n="portrait-mere" x={598} y={156} h={92} />
      <path d="M476 24 q34 60 0 136 Z M644 24 q-34 60 0 136 Z" fill="#c8274f" />
      <Ici z="fenetre" x={560} y={92} w={150} h={136} />
      <Nous h={184} />
    </EnRue>
  ),
  porte27: (
    <Etage n="5" portes={[]}>
      <path d="M470 344 V80 H690 V344 Z" fill="#7a4320" />
      <path d="M486 344 V96 H674 V344 Z" fill="#ffe7a8" />
      <Qui n="papa" x={548} y={350} h={236} z="pere" />
      <Qui n="maman" x={634} y={350} h={208} z="mere" />
      <path d="M690 344 V80 L770 116 V384 Z" fill="#a9632f" />
      <Ici z="porte" x={730} y={230} w={74} h={210} />
      <Vue n="fille-oasis" x={290} y={440} h={186} ombre={32} />
      <Vue n="garcon-soleil" x={390} y={442} h={188} ombre={32} />
      <Vue n="ibrahim" x={480} y={446} h={158} ombre={30} />
      <Mot x={190} y={210} w={180} t={28}>اِفْتَحِ الْبَابَ</Mot>
    </Etage>
  ),
  vue27: (
    <LeSalon soir>
      <Vue n="mosquee" x={330} y={262} h={128} />
      <Ob n="mosquee" x={330} y={262} h={128} />
      <Qui n="papa" x={430} y={440} h={244} z="pere" />
      <Vue n="ibrahim" x={510} y={444} h={160} ombre={30} />
      <Qui n="maman" x={690} y={438} h={214} z="mere" />
      <Nous h={182} sauf="ibrahim" />
    </LeSalon>
  ),
  toit27: (
    <>
      <AuCrepuscule>
        <path d="M0 330 H800 V450 H0 Z" fill="#d9a878" />
        <path d="M0 318 H800 V336 H0 Z" fill="#a9632f" />
        <path d="M330 120 L780 90" stroke="#fff4e0" strokeWidth="4" />
        <path d="M430 114 h44 v64 h-44 Z" fill="#c8274f" /><path d="M500 110 h52 v52 h-52 Z" fill="#3c62a8" /><path d="M590 104 h40 v70 h-40 Z" fill="#fff4e0" />
        <g transform="translate(330 430)">
          <path d="M-26 -44 H26 L20 0 H-20 Z" fill="#5fb3c9" />
          <path d="M0 -44 V-96" stroke="#7a4320" strokeWidth="6" />
          <path d="M0 -70 q-30 -4 -34 -30 q30 0 34 30 M0 -84 q26 -6 30 -32 q-28 2 -30 32" fill="#4fa06c" />
        </g>
        <Vue n="poule" x={700} y={440} h={84} />
        <path d="M646 446 V360 q54 -40 108 0 V446 M673 446 V346 M700 446 V340 M727 446 V346" stroke="#7a4320" strokeWidth="4" fill="none" />
      </AuCrepuscule>
      <Qui n="jaddi" x={520} y={442} h={214} z="grandpere" />
      <path d="M560 176 h16 l-16 18 h16 M588 144 h22 l-22 24 h22" stroke="#fff4e0" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Vue n="fille-oasis" x={410} y={444} h={176} ombre={32} />
    </>
  ),
}, {
  pret27: { fenetre: [722, 52, 76, 200] },
  terminal27: { aeroport: [560, 4, 238, 255], mouchoir: [115, 278, 55, 118] },
  fenetre27: { fenetre: [486, 2, 210, 140] },
  porte27: { pere: [275, 19, 165, 180], mere: [442, 41, 165, 165], porte: [610, 3, 155, 435] },
  vue27: { mosquee: [626, 30, 132, 102], pere: [276, 9, 130, 430], mere: [25, 105, 158, 335], canape: [490, 283, 308, 162] },
  toit27: { grandpere: [115, 51, 245, 390] },
})
