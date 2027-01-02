/** Les lieux du chapitre 22, « Où habites-tu ? ». */
import { Vue } from './decors-01'
import { Halo } from './decors-03'
import { Piece } from './decors-04'
import { Jour } from './decors-07'
import { LeGrand } from './decors-20'
import { AuCrepuscule, Chez, EnRue, Mot, Nous, Ob, Qui, scenes } from './lieux'
import { Placards } from './objets-06'
import { Telephone } from './objets-18'

/** Un appartement vide, avec ses deux grandes fenêtres. */
export const Vide = ({ children }: { children?: React.ReactNode }) => (
  <Piece sol={326} haut="#fdf3dc" bas="#f3e0b8">
    <Jour x={380} y={214} s={5.6} />
    <Jour x={580} y={214} s={5.6} />
    <path d="M340 336 L300 450 H470 L430 336 Z M540 336 L520 450 H690 L632 336 Z" fill="#fff" opacity="0.2" />
    {children}
  </Piece>
)

export const [DECORS_22, LIEUX_22] = scenes({
  immeuble22: (
    <EnRue>
      <Ob n="immeuble" x={420} y={386} h={360} />
      <Mot x={420} y={404} w={110} h={40} t={24}>شَقَّةٌ</Mot>
      <LeGrand x={590} y={438} h={146} />
      <Qui n="ahmad" x={310} y={440} h={204} />
      <Nous h={180} />
    </EnRue>
  ),
  hasan22: (
    <EnRue>
      <Ob n="immeuble" x={308} y={384} h={330} />
      <Ob n="maison" x={708} y={384} h={210} />
      <LeGrand x={520} y={436} h={150} />
      <Ob n="cle" x={588} y={360} h={40} />
      <Qui n="ahmad" x={400} y={440} h={204} />
      <Nous h={180} />
    </EnRue>
  ),
  escalier22: (
    <Piece sol={440} haut="#f3e2c0" bas="#e0c391">
      <path d="M0 440 h110 v-44 h110 v-44 h110 v-44 h110 v-44 h110 v-44 H800 V450 H0 Z" fill="#c98a4c" />
      <path d="M0 440 h110 v-44 h110 v-44 h110 v-44 h110 v-44 h110 v-44 H800" stroke="#8b5530" strokeWidth="6" fill="none" />
      <path d="M20 330 L556 114 M60 420 V316 M170 376 V272 M280 332 V228 M390 288 V184 M500 244 V140" stroke="#7a4320" strokeWidth="6" />
      <Ob n="porte" x={722} y={224} h={180} />
      <Mot x={500} y={24} w={70} h={56} t={38}>٥</Mot>
      <LeGrand x={620} y={222} h={100} />
      <Vue n="fille-oasis" x={410} y={310} h={132} flip />
      <Vue n="ibrahim" x={300} y={354} h={112} flip />
      <Vue n="yusuf" x={176} y={404} h={96} />
      <Qui n="ahmad" x={60} y={440} h={150} />
    </Piece>
  ),
  visite22: (
    <Vide>
      <g transform="translate(690 70) scale(3.2)">
        <Placards n={2} />
      </g>
      <Ob n="cuisine" x={734} y={326} h={116} />
      <Ob n="salleDeBain" x={264} y={326} h={104} />
      <LeGrand x={620} y={436} h={146} />
      <Qui n="ali" x={474} y={438} h={206} />
      <Nous h={180} />
    </Vide>
  ),
  appel22: (
    <Chez mur="#fdf3dc" bas="#f3e0b8" fenetre={90}>
      <g transform="translate(470 44)">
        <rect width="310" height="246" rx="18" fill="#fff" stroke="#e6cfa8" strokeWidth="4" />
        <Ob n="aeroport" x={155} y={236} h={226} muet />
      </g>
      <Ob n="aeroport" x={625} y={280} h={226} />
      <Qui n="jaddi" x={730} y={276} h={128} />
      <path d="M470 220 L414 268 L470 256 Z" fill="#fff" />
      <Qui n="ahmad" x={384} y={440} h={208} flip />
      <g transform="translate(404 232) scale(0.42)">
        <Telephone />
      </g>
      <Nous h={180} />
    </Chez>
  ),
  plafond22: (
    <>
      <AuCrepuscule>
        <path d="M250 196 H800 V376 H250 Z" fill="#f1d6b8" />
        <path d="M240 186 H800 V204 H240 Z" fill="#c0693a" />
        <Halo x={650} y={110} r={150} force={0.7} />
        <path d="M560 188 V84 H740 V188 Z" fill="#e6bf92" />
        <path d="M548 74 H752 V90 H548 Z" fill="#a9632f" />
        <path d="M596 188 V112 H704 V188 Z" fill="#ffe9b8" />
        <Qui n="marwan" x={650} y={206} h={96} />
        <Ob n="coran" x={730} y={64} h={56} />
        <path d="M604 232 q14 12 0 26 M640 228 q14 14 0 34 M676 232 q14 12 0 26" stroke="#d99a24" strokeWidth="5" fill="none" strokeLinecap="round" />
      </AuCrepuscule>
      <Vue n="ibrahim" x={500} y={436} h={170} ombre={32} />
      <LeGrand x={660} y={438} h={120} />
      <Nous h={182} sauf="ibrahim" />
    </>
  ),
}, {
  immeuble22: { immeuble: [308, 2, 265, 300] },
  hasan22: { immeuble: [310, 2, 200, 290] },
  escalier22: { porte: [640, 2, 160, 260] },
  visite22: { salleDeBain: [12, 50, 128, 335], cuisine: [612, 50, 186, 275] },
  appel22: { aeroport: [205, 7, 580, 290] },
  plafond22: { coran: [515, 142, 195, 70] },
})
