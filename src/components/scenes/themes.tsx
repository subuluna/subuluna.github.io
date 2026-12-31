import { illustration } from '../Illustration'
/**
 * Un décor par porte, inspiré de son mot magique. `Far` est le plus loin (ciel), `Mid` le fond, `Near` le premier plan.
 * Dessin sur 800 × 450, sol à y = 372, porte centrée sur x = 560, enfants à gauche.
 */
import type { CSSProperties, ReactNode } from 'react'
import { Bird, Cloud, Drift, House, Palm, Specks, Tree, type DoorStyle, type KidLook } from './parts'

export interface Theme {
  id: string
  /** Nom lisible du décor. */
  name: string
  sky: string[]
  ground: [fill: string, line: string]
  accent: string
  door: DoorStyle
  cast: KidLook[]
  Motion?: () => ReactNode
  Far: () => ReactNode
  Mid: () => ReactNode
  Near: () => ReactNode
}

const time = (seconds: number, delay = 0) => ({ '--t': `${seconds}s`, animationDelay: `${-delay}s` }) as CSSProperties

const Sun = ({ x, y, r = 34, tone = '#ffd27a' }: { x: number; y: number; r?: number; tone?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 2.3} fill={tone} opacity="0.25" className="pulse" />
    <circle r={r * 1.5} fill={tone} opacity="0.4" />
    <circle r={r} fill="#fff3c4" />
  </g>
)

const Bush = ({ x, tone = '#4fb36a', flowers = [] as string[] }: { x: number; tone?: string; flowers?: string[] }) => (
  <g transform={`translate(${x} 452)`}>
    <g className="sway" style={{ animationDuration: '6s' }}>
      <ellipse rx="85" ry="42" fill={tone} />
      <ellipse cx="60" cy="8" rx="60" ry="34" fill={tone} />
      {flowers.map((fill, i) => (
        <circle key={i} cx={-52 + i * 26} cy={-16 - (i % 2) * 12} r="7" fill={fill} />
      ))}
    </g>
  </g>
)

const ruelle: Theme = {
  id: 'ruelle',
  name: 'La ruelle au coucher du soleil',
  sky: ['#ffb88a', '#ffd9a8', '#fff3df'],
  ground: ['#ecd3ad', '#d3ae7c'],
  accent: '#0ea5a4',
  door: { shape: 'arche', wall: '#f6e2c2', frame: '#8a4b22', leaf: ['#b8652d', '#a85a26'], trim: '#e8a04f', glow: '#ffd97a' },
  cast: [
    { x: 130, robe: '#e98aa6', scarf: '#f4ead8', height: 1.15, wave: true },
    { x: 235, robe: '#4caf72', scarf: '#fdf3df', height: 0.86, hold: 'fleur' },
    { x: 335, robe: '#efe2cc', height: 1 },
  ],
  Far: () => (
    <>
      <Sun x={650} y={110} />
      <Drift width={620} seconds={90}>
        <Cloud x={120} y={80} s={0.9} />
        <Cloud x={430} y={50} s={0.6} />
      </Drift>
      <Bird x={300} y={95} />
      <Bird x={340} y={75} s={0.7} delay={0.3} />
    </>
  ),
  Mid: () => (
    <>
      <House x={60} w={170} h={220} wall="#f1d9b5" roof="#d9a86c" flat />
      <House x={235} w={150} h={175} wall="#f7e3c4" roof="#c98d52" flat />
      <House x={400} w={120} h={210} wall="#eccfa3" roof="#d9a86c" flat />
      <House x={745} w={150} h={200} wall="#f1d9b5" roof="#c98d52" flat />
      <path d="M-20 178 Q160 240 330 172 T700 170" stroke="#8a5a33" strokeWidth="2" fill="none" />
      {[60, 150, 240, 420, 510].map((x, i) => (
        <g key={x} transform={`translate(${x} ${202 + (i % 2) * 6})`}>
          <path className="swing" style={{ animationDelay: `${-i * 0.6}s` }} d="M-10 0 H10 L0 24 Z" fill={['#e11d74', '#0ea5a4', '#f97316', '#16a34a', '#d97706'][i]} />
        </g>
      ))}
    </>
  ),
  Near: () => (
    <>
      <Palm x={18} y={440} s={1.15} />
      <Bush x={770} flowers={['#f472b6', '#fff', '#fb923c', '#f472b6']} />
    </>
  ),
}

const village: Theme = {
  id: 'village',
  name: 'Le village sur la colline',
  sky: ['#7cc8f2', '#bfe6f7', '#f2fbf4'],
  ground: ['#a9d98b', '#86bf68'],
  accent: '#e11d74',
  door: { shape: 'droite', wall: '#fffaf0', frame: '#1f6f8b', leaf: ['#2a93b5', '#2383a3'], trim: '#ffe08a', glow: '#fff0b8' },
  cast: [
    { x: 150, robe: '#f59e42', height: 1.05, hold: 'ballon' },
    { x: 280, robe: '#8b6fd6', scarf: '#ffe9f1', height: 1, wave: true },
  ],
  Far: () => (
    <>
      <Sun x={120} y={90} r={28} tone="#fff0a8" />
      <Drift width={700} seconds={70}>
        <Cloud x={200} y={70} />
        <Cloud x={520} y={110} s={0.7} />
      </Drift>
      <path d="M-60 330 Q120 170 330 290 T860 230 V460 H-60 Z" fill="#c9e8b4" />
    </>
  ),
  Mid: () => (
    <>
      <path d="M-60 360 Q200 220 420 320 T860 290 V460 H-60 Z" fill="#8fce73" />
      <House x={90} y={330} w={80} h={62} wall="#fff6e6" roof="#e2674a" />
      <House x={215} y={300} w={70} h={56} wall="#ffe9c9" roof="#c94f6d" />
      <House x={345} y={322} w={86} h={66} wall="#fff6e6" roof="#e2674a" />
      <House x={720} y={330} w={96} h={80} wall="#ffe9c9" roof="#4b8fb8" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform="translate(232 232)">
          <circle className="puff" style={{ animationDelay: `${-i * 1.6}s` }} r="9" fill="#fff" />
        </g>
      ))}
      <Tree x={425} y={345} s={0.7} />
    </>
  ),
  Near: () => (
    <>
      <image href={illustration('arbre')} x="-70" y="230" width="180" height="236" />
      <Bush x={760} tone="#5fb84f" flowers={['#fff', '#ffd166', '#fff']} />
      <g className="wander" style={time(16)}>
        <Butterfly x={330} y={300} tone="#f472b6" />
      </g>
    </>
  ),
}

const Butterfly = ({ x, y, tone }: { x: number; y: number; tone: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="flutter">
      <path d="M0 0 C-18 -20 -26 0 0 4 C-20 8 -14 22 0 8 C14 22 20 8 0 4 C26 0 18 -20 0 0 Z" fill={tone} />
    </g>
    <path d="M0 -4 V12" stroke="#2b2118" strokeWidth="2.5" strokeLinecap="round" />
  </g>
)

const BOOKS = ['#e2674a', '#0ea5a4', '#ffd166', '#8b6fd6', '#4caf72', '#f59e42', '#3b82b8']
const bibliotheque: Theme = {
  id: 'bibliotheque',
  Motion: () => (
    <>
      {[
        [330, 130, 0],
        [420, 215, 1.5],
        [300, 235, 3],
      ].map(([x, y, delay], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="float" style={{ animationDelay: `${-delay!}s`, animationDuration: '5s' }}>
            <path className="flap" style={{ animationDuration: '1.6s', animationDelay: `${-delay!}s` }} d="M0 0 Q-16 -14 -32 -6 V12 Q-16 4 0 16 Q16 4 32 12 V-6 Q16 -14 0 0 Z" fill="#fffaf0" stroke={BOOKS[i]} strokeWidth="4" strokeLinejoin="round" />
          </g>
        </g>
      ))}
    </>
  ),
  name: 'La bibliothèque des livres volants',
  sky: ['#5a3a6e', '#8a5a78', '#d99a72'],
  ground: ['#a8683f', '#8a5230'],
  accent: '#ffd166',
  door: { shape: 'pointe', wall: '#7a4a5e', frame: '#4a2a3e', leaf: ['#2f8f83', '#287d73'], trim: '#ffd98a', glow: '#ffe7a3' },
  cast: [
    { x: 160, robe: '#4fa3d9', scarf: '#fff1d6', height: 1.1, hold: 'livre' },
    { x: 300, robe: '#f2b84b', height: 0.92, hold: 'livre', skin: '#d9a074' },
  ],
  Far: () => (
    <>
      <path d="M340 60 a60 60 0 0 1 120 0 v120 h-120 z" fill="#ffe3a8" />
      <path d="M400 2 V180 M340 100 H460" stroke="#6b4460" strokeWidth="6" />
      <path d="M340 180 L200 420 H600 L460 180 Z" fill="#ffe3a8" opacity="0.16" className="pulse" />
    </>
  ),
  Mid: () => (
    <>
      {[-10, 120, 660].map((x, s) => (
        <g key={x} transform={`translate(${x} 90)`}>
          <rect width="140" height="290" rx="6" fill="#6b4028" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(10 ${12 + row * 70})`}>
              <rect width="120" height="58" fill="#4d2c1b" />
              {Array.from({ length: 8 }, (_, i) => (
                <rect key={i} x={3 + i * 14.5} y={8 + ((i * 5 + row + s) % 4) * 4} width="12" height={50 - ((i * 5 + row + s) % 4) * 4} rx="2" fill={BOOKS[(i + row * 3 + s) % BOOKS.length]} />
              ))}
            </g>
          ))}
        </g>
      ))}
    </>
  ),
  Near: () => (
    <>
      <Specks count={22} move="rise" colors={['#ffe7a3', '#fff6d9']} size={2.6} />
      <g transform="translate(40 450)">
        <image href={illustration('livre')} x="-60" y="-91" width="106" height="106" />
      </g>
    </>
  ),
}

const medina: Theme = {
  id: 'medina',
  Motion: () => (
    <>
      <Specks count={46} move="twinkle" colors={['#fff', '#ffeeb0']} size={2} area={[-20, 0, 840, 210]} />
      <path className="shoot" d="M0 0 L46 -16" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  name: 'La mosquée sous les étoiles',
  sky: ['#16224d', '#34408a', '#c07aa0'],
  ground: ['#4a4f86', '#6b70a8'],
  accent: '#4ade80',
  door: { shape: 'pointe', wall: '#e9e2f5', frame: '#1f7a55', leaf: ['#2fa574', '#289366'], trim: '#ffe08a', glow: '#fff3b0' },
  cast: [
    { x: 145, robe: '#f4f1ff', height: 1.15, hold: 'lanterne', pants: '#8b8fc0' },
    { x: 265, robe: '#ffb4c6', scarf: '#fff', height: 0.88, wave: true },
    { x: 355, robe: '#7fd1c7', height: 0.8, skin: '#c98d62' },
  ],
  Far: () => (
    <>
      <g transform="translate(130 85)">
        <g className="float" style={{ animationDuration: '8s' }}>
          <circle r="52" fill="#ffeeb0" opacity="0.18" />
          <path d="M12 -32 a34 34 0 1 0 20 46 a27 27 0 1 1 -20 -46 Z" fill="#ffeeb0" />
        </g>
      </g>
    </>
  ),
  Mid: () => (
    <>
      <g fill="#2a3170">
        <path d="M-40 390 V280 h70 v-30 h60 v50 h70 v-40 h50 v130 Z" />
        <path d="M640 390 V270 h70 v30 h50 v-50 h80 v140 Z" />
      </g>
      <g fill="#d9d3f0">
        <rect x="290" y="265" width="170" height="125" />
        <path d="M300 265 a75 82 0 0 1 150 0 Z" fill="#3fb283" />
        <path d="M375 183 v-20" stroke="#ffe08a" strokeWidth="4" />
        <rect x="462" y="130" width="24" height="260" />
        <path d="M458 130 L474 96 L490 130 Z" fill="#3fb283" />
        <rect x="456" y="175" width="36" height="8" fill="#ffe08a" />
      </g>
      {[315, 360, 405].map((x, i) => (
        <path key={x} d={`M${x} 345 v-26 a14 14 0 0 1 28 0 v26 z`} fill="#ffd98a" className="twinkle" style={{ animationDelay: `${-i}s`, animationDuration: '4s' }} />
      ))}
    </>
  ),
  Near: () => (
    <>
      {[60, 260, 460, 740].map((x, i) => (
        <g key={x} transform={`translate(${x} -10)`}>
          <g className="swing" style={{ animationDelay: `${-i * 0.8}s` }}>
            <path d={`M0 0 V${46 + (i % 2) * 24}`} stroke="#ffe08a" strokeWidth="2" />
            <g transform={`translate(0 ${60 + (i % 2) * 24})`}>
              <circle r="26" fill="#ffd166" opacity="0.28" className="twinkle" />
              <path d="M-9 -12 h18 l5 10 v14 l-5 8 h-18 l-5 -8 v-14 z" fill={['#ffcf5a', '#ff9f7a', '#8ee3c8', '#ffcf5a'][i]} stroke="#3b2a55" strokeWidth="3" />
            </g>
          </g>
        </g>
      ))}
    </>
  ),
}

const jardin: Theme = {
  id: 'jardin',
  name: 'Le jardin de la maison',
  sky: ['#a7e3e8', '#d8f5ea', '#fffbe8'],
  ground: ['#f0c9a0', '#dba878'],
  accent: '#f97316',
  door: { shape: 'ronde', wall: '#ffe3d3', frame: '#c2496b', leaf: ['#ee7f97', '#e06f88'], trim: '#fff3d6', glow: '#fff1b3' },
  cast: [
    { x: 120, robe: '#5bb8a8', scarf: '#fff6e0', height: 1.12, hold: 'fleur' },
    { x: 370, robe: '#f6c453', height: 0.9, wave: true, skin: '#d9a074' },
  ],
  Far: () => (
    <>
      <path d="M60 390 A340 330 0 0 1 740 390" fill="none" stroke="#f58ba0" strokeWidth="14" opacity="0.5" />
      <path d="M78 390 A322 312 0 0 1 722 390" fill="none" stroke="#ffd166" strokeWidth="14" opacity="0.5" />
      <path d="M96 390 A304 294 0 0 1 704 390" fill="none" stroke="#6cc7d9" strokeWidth="14" opacity="0.5" />
      <Drift width={640} seconds={80}>
        <Cloud x={90} y={60} s={0.8} />
        <Cloud x={420} y={90} s={0.55} />
      </Drift>
    </>
  ),
  Mid: () => (
    <>
      <path d="M-60 390 V250 H860 V390 Z" fill="#fbe0c4" />
      <path d="M-60 250 H860" stroke="#e8b98e" strokeWidth="10" />
      {[20, 130, 340, 700].map((x, i) => (
        <g key={x} transform={`translate(${x} 256)`}>
          <g className="sway" style={{ animationDelay: `${-i}s` }}>
            <path d="M-40 0 Q0 60 40 0 Z" fill="#6cc07a" />
            {[-22, -4, 14].map((dx, j) => (
              <circle key={dx} cx={dx} cy={12 + (j % 2) * 10} r="7" fill={['#f472b6', '#fff', '#fb7185'][(i + j) % 3]} />
            ))}
          </g>
        </g>
      ))}
      <g transform="translate(245 386)">
        <path d="M-72 0 L-58 -34 H58 L72 0 Z" fill="#7cc5cf" />
        <ellipse cy="-34" rx="58" ry="11" fill="#bdeef2" />
        <path d="M-6 -36 L-4 -84 H4 L6 -36 Z M-24 -84 H24 L16 -72 H-16 Z" fill="#5aa9b5" />
        {[-1, 1].map((side) => (
          <path key={side} className="water" d={`M0 -92 q${side * 30} -26 ${side * 42} 52`} stroke="#e9fcff" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="10 8" />
        ))}
      </g>
    </>
  ),
  Near: () => (
    <>
      <Bush x={30} tone="#58b368" flowers={['#f472b6', '#fff', '#fb7185', '#ffd166']} />
      <Bush x={765} tone="#58b368" flowers={['#fff', '#f472b6', '#ffd166']} />
      <g className="wander" style={time(14)}>
        <Butterfly x={300} y={210} tone="#fb923c" />
      </g>
      <g className="wander" style={time(19, 6)}>
        <Butterfly x={440} y={260} tone="#38bdf8" />
      </g>
    </>
  ),
}

const oasis: Theme = {
  id: 'oasis',
  Motion: () => (
    <>
      <g className="walk" style={time(40)}>
        <Camel />
      </g>
    </>
  ),
  name: 'L’oasis aux palmiers',
  sky: ['#ff9e7a', '#ffc98f', '#ffeec2'],
  ground: ['#f0c67f', '#d9a659'],
  accent: '#16a34a',
  door: { shape: 'arche', wall: '#e9b773', frame: '#7a5a2a', leaf: ['#4f9d6a', '#458c5e'], trim: '#ffe6a8', glow: '#fff0b0' },
  cast: [
    { x: 110, robe: '#fff3dc', height: 1.05, skin: '#c98d62', pants: '#a87842' },
    { x: 380, robe: '#d9608a', scarf: '#ffe9c9', height: 0.95, wave: true },
  ],
  Far: () => (
    <>
      <Sun x={400} y={190} r={50} tone="#ffe29a" />
      <path d="M-60 330 Q140 230 360 310 T860 270 V460 H-60 Z" fill="#f7cd8c" />
      <Bird x={210} y={90} />
      <Bird x={250} y={110} s={0.7} delay={0.4} />
      <Bird x={175} y={118} s={0.6} delay={0.2} />
    </>
  ),
  Mid: () => (
    <>
      <path d="M-60 370 Q180 290 420 350 T860 330 V460 H-60 Z" fill="#eeb96d" />
      <Palm x={190} y={360} s={0.75} />
      <Palm x={440} y={362} s={0.95} tone="#4fae68" />
      <Palm x={730} y={360} s={0.85} />
      <ellipse cx="250" cy="372" rx="150" ry="20" fill="#54bcc4" />
      <path className="ripple" d="M150 368 h50 M230 376 h60 M320 368 h36" stroke="#d8fbfb" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  Near: () => (
    <>
      <image href={illustration('palmier')} x="680" y="180" width="270" height="290" />
      <g transform="translate(20 452)">
        <g className="sway" stroke="#5fae5a" strokeWidth="7" strokeLinecap="round" fill="none">
          <path d="M0 0 Q-10 -60 -30 -86 M10 0 Q14 -70 4 -104 M22 0 Q34 -50 56 -78" />
        </g>
      </g>
    </>
  ),
}

const Camel = () => (
  <g transform="translate(0 334) scale(0.62)" fill="#b87a3f">
    <path d="M-46 -34 Q-40 -72 -18 -56 Q-4 -96 16 -56 Q40 -66 46 -36 L60 -70 q4 -18 22 -14 q8 4 2 12 l-12 4 -14 40 Q48 -12 30 -14 H-34 Q-48 -16 -46 -34 Z" />
    {[-36, -22, 18, 32].map((x, i) => (
      <path key={x} className="step" style={{ animationDelay: `${(i % 2) * -0.5}s` }} d={`M${x} -20 V32`} stroke="#a56a34" strokeWidth="7" strokeLinecap="round" />
    ))}
    <path d="M-20 -58 Q0 -30 24 -58 L20 -30 H-18 Z" fill="#e11d74" />
  </g>
)

const desert: Theme = {
  id: 'soleil',
  name: 'Le grand soleil des dunes',
  sky: ['#38a9e4', '#8ed6f2', '#fff1c2'],
  ground: ['#f7b955', '#e39a34'],
  accent: '#e11d74',
  door: { shape: 'ronde', wall: '#fbd98a', frame: '#d9622b', leaf: ['#f58a3c', '#e67a2f'], trim: '#fff0b8', glow: '#fffbe0' },
  cast: [
    { x: 150, robe: '#3b82b8', height: 1.1, wave: true },
    { x: 260, robe: '#f472b6', scarf: '#fff', height: 0.9 },
    { x: 350, robe: '#4caf72', scarf: '#fff4cf', height: 1.02, hold: 'ballon' },
  ],
  Far: () => (
    <g transform="translate(270 130)">
      <g className="spin" style={time(40)}>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M-11 -70 L0 -122 L11 -70 Z" fill={i % 2 ? '#ffb02e' : '#ffd84d'} transform={`rotate(${i * 30})`} />
        ))}
      </g>
      <circle r="96" fill="#ffe27a" opacity="0.35" className="pulse" />
      <circle r="62" fill="#ffd84d" />
      <g className="blink">
        <circle cx="-20" cy="-6" r="6" fill="#8a4b12" />
        <circle cx="20" cy="-6" r="6" fill="#8a4b12" />
      </g>
      <path d="M-20 14 q20 20 40 0" stroke="#8a4b12" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="-34" cy="10" r="8" fill="#ff9d5c" opacity="0.7" />
      <circle cx="34" cy="10" r="8" fill="#ff9d5c" opacity="0.7" />
    </g>
  ),
  Mid: () => (
    <>
      <path d="M-60 320 Q80 240 260 320 T600 290 T860 300 V460 H-60 Z" fill="#fbcf74" />
      <path d="M-60 362 Q160 290 360 356 T860 340 V460 H-60 Z" fill="#f9c260" />
      <g transform="translate(60 330)" fill="#4f9d6a">
        <path d="M-8 40 V-30 a8 8 0 0 1 16 0 V40 Z M-30 10 V-8 a6 6 0 0 1 12 0 v6 h10 v12 h-16 q-6 0 -6 -10 Z M30 0 V-20 a6 6 0 0 0 -12 0 v8 h-10 v12 h16 q6 0 6 0 Z" />
      </g>
      <g transform="translate(715 330) scale(0.8)" fill="#4f9d6a">
        <path d="M-8 60 V-30 a8 8 0 0 1 16 0 V60 Z M30 10 V-12 a6 6 0 0 0 -12 0 v8 h-10 v12 h16 q6 0 6 -8 Z" />
      </g>
    </>
  ),
  Near: () => (
    <>
      <path d="M-60 470 Q60 400 220 452 T520 452 T860 430 V480 H-60 Z" fill="#eda53d" />
      <Specks count={16} move="rise" colors={['#fff3c4', '#ffe08a']} size={3} />
    </>
  ),
}

const ciel: Theme = {
  id: 'ciel',
  Motion: () => (
    <>
      <g className="fly" style={time(18)}>
        <g transform="translate(0 110) scale(1.1)">
          <path d="M-150 14 H-50" stroke="#fff" strokeWidth="5" strokeDasharray="16 10" strokeLinecap="round" opacity="0.8" />
          <path d="M-46 4 L-60 -26 H-44 L-26 -4 Z" fill="#e11d74" />
          <path d="M-50 6 Q-46 -8 -20 -8 H34 Q58 -6 64 8 Q52 20 30 20 H-30 Q-50 20 -50 6 Z" fill="#fff" />
          <path d="M-6 12 L-34 40 H-16 L22 12 Z" fill="#38bdf8" />
          {[-18, -2, 14, 30].map((x) => (
            <circle key={x} cx={x} cy="2" r="4.5" fill="#4b78c9" />
          ))}
        </g>
      </g>
      {[
        [90, 270, '#ff8f7a'],
        [400, 235, '#ffd166'],
      ].map(([x, y, fill], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="float" style={{ animationDuration: `${6 + i * 2}s` }}>
            <path d="M-30 -30 a30 34 0 1 1 60 0 q0 20 -20 38 h-20 q-20 -18 -20 -38 Z" fill={fill as string} />
            <path d="M-10 -62 q-14 32 0 70 M10 -62 q14 32 0 70" stroke="#fff" strokeWidth="4" fill="none" opacity="0.7" />
            <path d="M-9 10 L-7 24 M9 10 L7 24" stroke="#8a5a33" strokeWidth="2" />
            <rect x="-10" y="24" width="20" height="14" rx="3" fill="#a8683f" />
          </g>
        </g>
      ))}
    </>
  ),
  name: 'La ville dans les nuages',
  sky: ['#2f6fd6', '#6db4f2', '#d9f0ff'],
  ground: ['#ffffff', '#cfe6f7'],
  accent: '#38bdf8',
  door: { shape: 'arche', wall: '#eaf6ff', frame: '#4b78c9', leaf: ['#ffb02e', '#f59e1f'], trim: '#fff', glow: '#fff6c9' },
  cast: [
    { x: 170, robe: '#ef6f5e', height: 1.05, wave: true, pants: '#3b5b9b' },
    { x: 300, robe: '#ffd166', scarf: '#eaf6ff', height: 0.95, hold: 'ballon', skin: '#d9a074' },
  ],
  Far: () => (
    <>
      <Drift width={800} seconds={60}>
        <Cloud x={140} y={150} s={0.8} fill="#e6f4ff" />
        <Cloud x={480} y={90} s={0.6} fill="#e6f4ff" />
        <Cloud x={690} y={190} s={0.9} fill="#e6f4ff" />
      </Drift>
    </>
  ),
  Mid: () => (
    <>
      <Drift width={400} seconds={45}>
        <Cloud x={40} y={375} s={1.7} />
        <Cloud x={230} y={385} s={1.9} />
      </Drift>
    </>
  ),
  Near: () => (
    <Drift width={520} seconds={30}>
      <image href={illustration('nuage')} x="-30" y="370" width="180" height="120" />
      <image href={illustration('nuage')} x="220" y="380" width="220" height="150" />
    </Drift>
  ),
}

const port: Theme = {
  id: 'port',
  Motion: () => (
    <>
      <g className="walk" style={time(55)}>
        <g transform="translate(0 292)">
          <g className="bob">
            <path d="M-60 0 H64 L46 30 H-44 Z" fill="#a8523a" />
            <path d="M0 0 V-108" stroke="#6b4028" strokeWidth="6" />
            <path d="M6 -104 Q66 -50 58 -10 H6 Z" fill="#fff8ea" />
            <path d="M-6 -90 Q-44 -46 -42 -10 H-6 Z" fill="#ffd9a8" />
          </g>
        </g>
      </g>
    </>
  ),
  name: 'Le port aux caisses',
  sky: ['#4fc3c7', '#a8e6df', '#fff4d6'],
  ground: ['#c08a55', '#9c6a3b'],
  accent: '#d97706',
  door: { shape: 'droite', wall: '#e2f3f0', frame: '#8a4b22', leaf: ['#c96f3b', '#b96232'], trim: '#5b3218', glow: '#ffe9a0' },
  cast: [
    { x: 95, robe: '#2f6fb8', height: 1.12, pants: '#e9dcc3', wave: true },
    { x: 385, robe: '#ff9fb0', scarf: '#fffaf0', height: 0.95 },
  ],
  Far: () => (
    <>
      <Sun x={690} y={80} r={30} />
      <Drift width={660} seconds={85}>
        <Cloud x={150} y={70} s={0.8} />
        <Cloud x={470} y={50} s={0.55} />
      </Drift>
      <Bird x={330} y={95} tone="#fff" />
      <Bird x={372} y={118} s={0.8} tone="#fff" delay={0.3} />
      <rect x="-60" y="265" width="920" height="200" fill="#3fa7bd" />
    </>
  ),
  Mid: () => (
    <>
      {[300, 326, 352].map((y, i) => (
        <Drift key={y} width={80} seconds={9 + i * 3}>
          <path d={`M-80 ${y} q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V400 H-80 Z`} fill={['#4fb8c9', '#46adc0', '#3a9fb4'][i]} />
        </Drift>
      ))}
    </>
  ),
  Near: () => (
    <>
      {[
        [215, 384, 1],
        [283, 384, 0.9],
        [246, 326, 0.85],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <image href={illustration('caisse')} x="-33" y="-64" width="66" height="66" />
        </g>
      ))}
      <path d="M-60 432 Q200 400 420 432 T860 424" stroke="#f3e2b8" strokeWidth="7" fill="none" />
    </>
  ),
}

const saisons: Theme = {
  id: 'saisons',
  name: 'L’arbre des quatre saisons',
  sky: ['#9fc6ee', '#d9d4f2', '#ffe9cf'],
  ground: ['#b9d58a', '#97b966'],
  accent: '#e11d74',
  door: { shape: 'pointe', wall: '#fff3e2', frame: '#6a4b9b', leaf: ['#8b6fd6', '#7c61c4'], trim: '#ffe08a', glow: '#fff3bd' },
  cast: [
    { x: 90, robe: '#4f8fd6', height: 1.1, scarf: '#eaf3ff', hold: 'livre' },
    { x: 390, robe: '#e2674a', height: 0.95, wave: true },
  ],
  Far: () => (
    <>
      <Sun x={620} y={85} r={28} />
      <Drift width={700} seconds={75}>
        <Cloud x={130} y={70} s={0.9} />
        <Cloud x={480} y={95} s={0.6} />
      </Drift>
      <path d="M-60 340 L90 210 L190 300 L330 190 L480 330 L860 260 V460 H-60 Z" fill="#c5c9ec" />
      <path d="M90 210 L62 236 H120 Z M330 190 L296 222 H368 Z" fill="#fff" />
    </>
  ),
  Mid: () => (
    <>
      <path d="M-60 372 Q200 320 420 358 T860 350 V460 H-60 Z" fill="#a7cb78" />
      <g transform="translate(240 384)">
        <path d="M-18 0 Q-10 -70 -12 -110 L-60 -160 M-12 -100 L-6 -190 M-8 -110 L50 -170 M18 0 Q8 -60 8 -110" stroke="#80532f" strokeWidth="17" fill="none" strokeLinecap="round" />
        <path d="M-14 0 V-110 H10 V0 Z" fill="#80532f" />
        <g className="sway">
          <circle cx="-86" cy="-172" r="50" fill="#f9a8c9" />
          <circle cx="-30" cy="-222" r="54" fill="#5fbf62" />
          <circle cx="40" cy="-216" r="54" fill="#f59e42" />
          <circle cx="92" cy="-166" r="48" fill="#eef6ff" />
        </g>
      </g>
    </>
  ),
  Near: () => (
    <>
      <Specks count={9} move="fall" colors={['#f9a8c9', '#fbc4da']} size={6} area={[60, 120, 130, 220]} leaf />
      <Specks count={12} move="fall" colors={['#f59e42', '#e2674a', '#ffd166']} size={7} area={[230, 110, 110, 230]} leaf />
      <Specks count={14} move="fall" colors={['#fff']} size={3.5} area={[330, 100, 130, 250]} />
      <Bush x={780} tone="#8fbf5f" flowers={['#fff', '#f9a8c9', '#ffd166']} />
    </>
  ),
}

/** Dans l'ordre des portes 1 à 10. */
export const themes: Theme[] = [ruelle, village, bibliotheque, medina, jardin, oasis, desert, ciel, port, saisons]

/** Décor d'un chapitre ; au-delà de dix, on reprend la liste. */
export const themeOf = (n: number): Theme => themes[(((n - 1) % themes.length) + themes.length) % themes.length]!
