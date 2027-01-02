/** Les lieux du chapitre 25, « Avec qui ? ». */
import { Vue } from './decors-01'
import { LeGrand } from './decors-20'
import { Etage } from './decors-24'
import { AuBureau, EnRue, Mot, Nous, Qui, scenes } from './lieux'

const Echelle = ({ x, y, h, a = 0 }: { x: number; y: number; h: number; a?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke="#8b5530" strokeWidth="7" strokeLinecap="round">
    <path d={`M-17 0 V${-h} M17 0 V${-h}`} />
    {Array.from({ length: Math.floor(h / 30) }, (_, i) => (
      <path key={i} d={`M-17 ${-16 - i * 30} H17`} strokeWidth="5" />
    ))}
  </g>
)

export const [DECORS_25, LIEUX_25] = scenes({
  paires25: (
    <EnRue mosquee>
      <Qui n="docteur" x={330} y={430} h={200} />
      <Qui n="isa" x={420} y={430} h={200} />
      <Qui n="ali" x={560} y={436} h={204} />
      <Qui n="roux" x={650} y={436} h={204} />
      <Nous h={180} />
    </EnRue>
  ),
  huit25: (
    <EnRue>
      <Echelle x={510} y={320} h={250} a={90} />
      <Qui n="docteur" x={360} y={438} h={214} z="medecin" />
      <Qui n="isa" x={520} y={438} h={214} z="ingenieur" />
      <Vue n="voiture" x={690} y={440} h={134} ombre={60} />
      <Nous h={182} />
    </EnRue>
  ),
  directeur25: (
    <AuBureau>
      <path d="M380 342 H770 V360 H380 Z" fill="#e2a35e" />
      <Qui n="prof" x={470} y={420} h={222} z="professeur" />
      <Qui n="directeur" x={690} y={420} h={222} z="directeur" />
      <path d="M396 360 H754 V450 H396 Z" fill="#8b4a22" />
      <path d="M380 342 H770 V360 H380 Z" fill="#e2a35e" />
      <g transform="translate(580 330)">
        <path d="M-52 -76 H52 V8 H-52 Z" fill="#dcecf7" stroke="#3c62a8" strokeWidth="3" />
        <path d="M-22 -62 H22 V-4 H-22 Z M0 -14 V-52 M-9 -42 L0 -52 L9 -42" stroke="#3c62a8" strokeWidth="4" fill="none" />
      </g>
      <Qui n="ali" x={314} y={442} h={200} z="homme" />
      <Nous h={174} />
    </AuBureau>
  ),
  peres25: (
    <EnRue mosquee ouverte>
      <g transform="translate(520 430)">
        <path d="M-90 0 V-54 H90 V0 Z" fill="#5fb3c9" />
        <path d="M-100 -66 H100 V-50 H-100 Z" fill="#fff4e0" />
        <path d="M-12 -66 V-130 H12 V-66 Z" fill="#fff4e0" />
        <path d="M0 -130 Q-50 -150 -56 -68 M0 -130 Q50 -150 56 -68" stroke="#6cc0e8" strokeWidth="6" fill="none" />
      </g>
      <Qui n="anas" x={380} y={440} h={176} />
      <Qui n="nouveau" x={664} y={440} h={172} />
      <Qui n="petit" x={740} y={440} h={150} />
      <Nous h={180} />
    </EnRue>
  ),
  carte25: (
    <EnRue>
      <g style={{ filter: 'hue-rotate(200deg) brightness(1.25)' }}>
        <Vue n="voiture" x={560} y={440} h={190} ombre={86} />
      </g>
      <g transform="translate(470 226) rotate(-5)">
        <path d="M-120 -96 H120 V74 H-120 Z" fill="#fff8ea" stroke="#d8c6a6" strokeWidth="3" />
        <path d="M-104 -60 Q-50 -90 -10 -50 T80 -56 L104 40 Q40 70 -20 40 T-104 40 Z" fill="#c9e3b4" />
        <path d="M-60 10 L-6 -24 L62 14" stroke="#c8274f" strokeWidth="3" strokeDasharray="7 6" fill="none" />
        <circle cx="-60" cy="10" r="9" fill="#3c62a8" /><circle cx="-6" cy="-24" r="9" fill="#c8274f" /><circle cx="62" cy="14" r="9" fill="#1f8a72" />
      </g>
      <LeGrand x={708} y={438} h={150} />
      <Nous h={184} />
    </EnRue>
  ),
  mot25: (
    <Etage n="5" portes={[290]}>
      <path d="M440 344 V74 H760 V344 Z" fill="#7a4320" />
      <path d="M456 344 V90 H744 V344 Z" fill="#fff3d0" />
      <path d="M456 90 h34 V344 h-34 Z M710 90 h34 V344 h-34 Z" fill="#c9d3da" />
      <path d="M520 118 H680 V256 H520 Z" fill="#cfeaf4" stroke="#d99a24" strokeWidth="6" />
      <Mot x={600} y={160} w={132} h={60} t={26} fond="#fffdf6">عَمَّارٌ</Mot>
      <path d="M516 304 H690" stroke="#8b5530" strokeWidth="7" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={520 + i * 14} y={270 + (i % 3) * 4} width="11" height={31 - (i % 3) * 4} fill={['#a81f3d', '#1f6f5c', '#26346f', '#d99a24'][i % 4]} />
      ))}
      <Qui n="karim" x={420} y={440} h={164} />
      <Nous h={184} />
    </Etage>
  ),
}, {
  huit25: { medecin: [200, 36, 165, 400], ingenieur: [652, 52, 146, 310] },
  directeur25: { directeur: [10, 128, 200, 290], professeur: [210, 120, 148, 245], homme: [358, 122, 225, 245] },
})
