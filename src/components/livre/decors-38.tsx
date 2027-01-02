/** Les lieux du chapitre 38, « Dans quelle école ? ». */
import { Halo } from './decors-03'
import type React from 'react'
import { Piece } from './decors-04'
import { Table } from './quartier'
import { Nous, Qui, Ob, Mot, scenes } from './lieux'
import { Poste } from './decors-34'

/** Le studio de la radio ; `vitre` : les voisins, de l'autre côté. */
const Studio = ({ children, vitre = false }: { children?: React.ReactNode; vitre?: boolean }) => (
  <Piece sol={340} haut="#4d3a78" bas="#2f2350">
    {Array.from({ length: 24 }, (_, k) => <path key={k} d={`M${(k % 8) * 100 + 50} ${Math.floor(k / 8) * 100 + 20} l34 34 l-34 34 l-34 -34 Z`} fill="#fff" opacity="0.07" />)}
    <rect x="300" y="24" width="440" height={vitre ? 330 : 130} rx="10" fill="#bfe4f2" stroke="#1d1538" strokeWidth="10" />
    {vitre ? (
      <>
        <Qui n="docteure" x={370} y={346} h={240} z="medecin" />
        <Qui n="infirmiere" x={450} y={346} h={236} />
        <Qui n="isa" x={530} y={346} h={250} z="ingenieur" />
        <Qui n="maitresse" x={610} y={346} h={236} />
        <Qui n="vendeur" x={690} y={346} h={240} />
      </>
    ) : null}
    <circle cx="770" cy="40" r="15" fill="#ff4b4b" /><circle cx="770" cy="40" r="26" fill="#ff4b4b" opacity="0.3" />
    {children}
  </Piece>
)
const Micro = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0 V-44 M-18 0 h36" stroke="#1d1538" strokeWidth="6" strokeLinecap="round" />
    <rect x="-13" y="-82" width="26" height="42" rx="13" fill="#c3c9d4" stroke="#4b5363" strokeWidth="3" /><path d="M-12 -66 h24 M-12 -56 h24" stroke="#4b5363" strokeWidth="2" />
  </g>
)

export const [DECORS_38, LIEUX_38] = scenes({
  radio38: (
    <Studio>
      <Qui n="papa" x={330} y={420} h={210} />
      <Qui n="jaddi" x={620} y={420} h={200} />
      <Table x={440} y={360} w={420} h={84} ton="#5d4186" bord="#ffd23e" />
      <Micro x={330} y={362} /><Micro x={440} y={362} /><Micro x={550} y={362} />
      <Ob n="verre" x={610} y={362} h={46} />
      <Nous h={176} />
    </Studio>
  ),
  micro38: (
    <Studio>
      <Qui n="isa" x={640} y={420} h={212} />
      <Table x={480} y={360} w={420} h={84} ton="#5d4186" bord="#ffd23e" />
      <Micro x={360} y={362} /><Micro x={560} y={362} />
      <Ob n="montre" x={470} y={362} h={54} />
      <Mot x={400} y={250} w={210} h={56} t={30}>أَيُّ مَدْرَسَةٍ ؟</Mot>
      <Nous h={184} />
    </Studio>
  ),
  sac38: (
    <Studio>
      <Qui n="papa" x={340} y={430} h={220} />
      <Qui n="isa" x={660} y={420} h={212} />
      <Table x={520} y={360} w={330} h={84} ton="#5d4186" bord="#ffd23e" />
      <Micro x={420} y={362} />
      <g transform="translate(540 360)"><path d="M-40 -46 h80 v46 h-80 Z" fill="#f48fb1" stroke="#c8274f" strokeWidth="3" /><path d="M-18 -46 q18 -34 36 0 Z" fill="#fff" /></g>
      <Nous h={178} />
    </Studio>
  ),
  question38: (
    <Studio vitre>
      <Micro x={360} y={440} />
      <Nous h={178} />
    </Studio>
  ),
  silence38: (
    <Studio>
      <Halo x={420} y={180} r={220} force={0.5} />
      <Qui n="jaddi" x={470} y={430} h={212} />
      <Qui n="papa" x={350} y={432} h={222} />
      <Qui n="maman" x={580} y={432} h={210} z="famille" />
      <Micro x={410} y={446} />
      <Nous h={178} />
    </Studio>
  ),
  lot38: (
    <Studio>
      <path d="M300 60 h70 v320 h-70 Z M710 60 h70 v320 h-70 Z" fill="#a81f3d" />
      <Poste x={540} y={410} s={2.6} />
      <Qui n="marwan" x={390} y={438} h={214} />
      <Nous h={178} />
    </Studio>
  ),
}, {
  micro38: { montre: [303, 358, 78, 90] },
  silence38: { famille: [28, 3, 768, 382] },
})
