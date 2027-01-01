/** Pièces communes aux décors dessinés. Une animation CSS remplace l'attribut `transform` : elle va toujours sur un groupe intérieur. */

export const Cloud = ({ x, y, s = 1, fill = '#fff' }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <ellipse rx="56" ry="17" />
    <circle cx="-20" cy="-12" r="19" />
    <circle cx="12" cy="-18" r="25" />
    <circle cx="38" cy="-7" r="14" />
  </g>
)

export function Palm({ x, y = 380, s = 1, tone = '#3f9d5a' }: { x: number; y?: number; s?: number; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C 6 -80, -6 -150, 8 -230" stroke="#9b6a3c" strokeWidth="14" fill="none" strokeLinecap="round" />
      <g className="sway" fill={tone}>
        <path d="M8 -230 C -30 -250, -70 -240, -90 -215 C -60 -230, -30 -230, 8 -222 Z M8 -230 C 40 -255, 85 -250, 100 -220 C 70 -235, 40 -232, 8 -222 Z" />
        <path d="M8 -230 C -10 -270, -50 -285, -75 -280 C -40 -268, -15 -252, 6 -224 Z M8 -230 C 25 -272, 60 -288, 85 -282 C 55 -268, 30 -252, 10 -224 Z" />
        <path d="M8 -230 C 4 -260, 10 -285, 22 -300 C 18 -275, 16 -255, 12 -226 Z" />
      </g>
    </g>
  )
}

export const Bird = ({ x, y, s = 1, tone = '#5b4a3a', delay = 0 }: { x: number; y: number; s?: number; tone?: string; delay?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="flap" style={{ animationDelay: `${-delay}s` }} d="M-16 -4 Q-8 -14 0 0 Q8 -14 16 -4" stroke={tone} strokeWidth="3" fill="none" strokeLinecap="round" />
  </g>
)
