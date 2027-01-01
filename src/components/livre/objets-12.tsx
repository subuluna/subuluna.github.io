/** Chapitre 12 : le thermos, la roue, le jouet et l'aube. */
import type { ReactNode } from 'react'
import { useId } from 'react'
import { Vue } from './decors-01'

/** Un thermos rouge et son gobelet, de (0, 0), le milieu de sa base ; 70 de haut. */
export const Thermos = () => (
  <g>
    <path d="M-13 -52 H13 V-4 Q13 0 9 0 H-9 Q-13 0 -13 -4 Z" fill="#c8274f" />
    <path d="M-13 -52 H-6 V0 H-9 Q-13 0 -13 -4 Z" fill="#ee6a86" />
    <path d="M-13 -34 H13 V-28 H-13 Z" fill="#fff4e0" />
    <path d="M-11 -68 H11 V-52 H-11 Z" fill="#d8dde6" />
    <path d="M-11 -68 H-4 V-52 H-11 Z" fill="#fff" />
  </g>
)

export const Roue = ({ r = 34 }: { r?: number }) => (
  <g>
    <circle r={r} fill="#2b2f3a" />
    <circle r={r * 0.62} fill="#d8dde6" />
    <circle r={r * 0.42} fill="#9aa3b2" />
    {[0, 72, 144, 216, 288].map((a) => (
      <circle key={a} cx={Math.cos((a * Math.PI) / 180) * r * 0.26} cy={Math.sin((a * Math.PI) / 180) * r * 0.26} r={r * 0.06} fill="#39424f" />
    ))}
  </g>
)

/** Un petit dinosaure en plastique vert, de (0, 0). */
export const Dinosaure = () => (
  <g>
    <path d="M-34 0 Q-20 -10 -14 -22 Q-6 -36 8 -34 L10 -54 Q12 -64 24 -62 Q36 -60 34 -52 Q30 -47 22 -48 L20 -24 Q18 -12 14 -10 V0 H6 V-9 H-4 V0 H-12 V-8 Q-22 0 -34 0 Z" fill="#5fae4e" />
    <path d="M-18 -18 l2 -9 l5 5 l2 -10 l6 6 l4 -9 l5 7 l2 -14 l4 -2 l1 -12" stroke="#2f7a3a" strokeWidth="3" fill="none" strokeLinejoin="round" />
    <circle cx="24" cy="-56" r="2" fill="#17301b" />
  </g>
)

/** Le ciel qui s'éclaire, de `t` = 0, encore la nuit, à `t` = 1, le soleil levé. */
export const Aube = ({ t, children }: { t: 0 | 1 | 2; children?: ReactNode }) => {
  const id = useId()
  const [haut, milieu, bas] = [['#1b2560', '#5a4a94', '#e08a7a'], ['#4a5aa8', '#d98aa0', '#ffc07a'], ['#6fb6e6', '#ffd9a0', '#ffb45e']][t]!
  return (
    <>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor={haut} />
        <stop offset="0.55" stopColor={milieu} />
        <stop offset="0.85" stopColor={bas} />
      </linearGradient>
      <rect width="800" height="450" fill={`url(#${id})`} />
      {t === 0 && [[80, 60], [190, 110], [300, 50], [420, 90], [560, 46], [660, 120], [740, 70]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.2" fill="#fff" opacity="0.8" />)}
      {children}
    </>
  )
}

/** Les collines, et la ville tout en bas. */
export const Collines = ({ t }: { t: 0 | 1 | 2 }) => {
  const [loin, ville, pres] = [['#4c3f7a', '#3a3267', '#5b4a72'], ['#a8708f', '#8a5a80', '#a5795f'], ['#d9a07c', '#c58a6c', '#cfa06a']][t]!
  return (
    <>
      <path d="M0 300 L120 236 L230 286 L360 214 L500 290 L640 226 L800 296 V450 H0 Z" fill={loin} />
      <path d="M0 330 h40 v-20 h50 v14 h40 v-26 h46 v32 h60 v-18 h50 v18 h30 v-40 h8 v-14 l5 -10 l5 10 v14 h8 v40 h40 v-16 h52 v16 h60 v-24 h46 v24 h70 v-14 h50 v14 h140 V450 H0 Z" fill={ville} />
      <path d="M0 384 Q220 340 460 368 T800 352 V450 H0 Z" fill={pres} />
    </>
  )
}

export const VoitureVerte = ({ x, y, h, w }: { x: number; y: number; h: number; w: number }) => (
  <g style={{ filter: 'hue-rotate(-75deg) saturate(0.8)' }}>
    <Vue n="voiture" x={x} y={y} h={h} w={w} ombre={w * 0.43} />
  </g>
)
