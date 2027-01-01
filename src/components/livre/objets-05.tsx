/** Ce qu'on trouve chez ʿAbbâs : la boutique et le cahier à l'étoile, chacun sur 100 × 100, et les gens de la rue, découpés dans `livre-rue`. */
import { useId } from 'react'
import { illustration } from '../Illustration'

/** Un store rayé, de (0, 0) à (w, 0). */
export const Store = ({ w, h, n = 8 }: { w: number; h: number; n?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const l = w / n
      return <path key={i} d={`M${i * l} 0 h${l} V${h} a${l / 2} ${l / 2} 0 0 1 ${-l} 0 Z`} fill={i % 2 ? '#fff4e4' : '#c8274f'} />
    })}
    <path d={`M0 0 H${w} V${h * 0.18} H0 Z`} fill="#fff" opacity="0.22" />
    <path d={`M0 ${h} H${w}`} stroke="#5e1430" strokeWidth={h * 0.05} opacity="0.18" />
  </g>
)

export const Boutique = () => (
  <>
    <ellipse cx="50" cy="93" rx="44" ry="4" fill="#3a2414" opacity="0.2" />
    <rect x="10" y="20" width="80" height="73" rx="3" fill="#a9632f" />
    <rect x="16" y="38" width="68" height="28" fill="#4a2814" />
    <path d="M16 53 H84" stroke="#8a4f26" strokeWidth="2.4" />
    <image href={illustration('miel')} x="18" y="38" width="14" height="14" />
    <image href={illustration('pain')} x="35" y="38" width="16" height="15" />
    <image href={illustration('savon')} x="54" y="41" width="12" height="11" />
    <image href={illustration('sucre')} x="69" y="39" width="13" height="13" />
    <rect x="12" y="66" width="76" height="6" rx="1.5" fill="#d99a4e" />
    <rect x="14" y="72" width="72" height="21" fill="#8b4a22" />
    <image href={illustration('pomme')} x="20" y="52" width="16" height="16" />
    <image href={illustration('bananes')} x="42" y="53" width="17" height="15" />
    <image href={illustration('raisin')} x="64" y="52" width="16" height="16" />
    <g transform="translate(5 14)">
      <Store w={90} h={16} n={9} />
    </g>
  </>
)

export const Cahier = ({ ton = '#27408b', ombre = '#182a63', etoile = true }: { ton?: string; ombre?: string; etoile?: boolean }) => {
  const id = useId()
  return (
    <>
      <linearGradient id={id} x2="1" y2="1">
        <stop stopColor={ton} />
        <stop offset="1" stopColor={ombre} />
      </linearGradient>
      <ellipse cx="52" cy="93" rx="34" ry="4" fill="#3a2414" opacity="0.2" />
      <path d="M24 10 H80 Q84 10 84 14 V90 Q84 94 80 94 H24 Z" fill="#fffaf0" stroke="#d8c6a6" strokeWidth="1.4" />
      <path d="M18 7 H76 Q80 7 80 11 V87 Q80 91 76 91 H18 Q14 91 14 87 V11 Q14 7 18 7 Z" fill={`url(#${id})`} />
      <path d="M14 11 Q14 7 18 7 H25 V91 H18 Q14 91 14 87 Z" fill="#c8274f" />
      {etoile && <image href={illustration('etoile')} x="32" y="26" width="42" height="42" />}
      <path d="M34 77 H70" stroke="#ffcf70" strokeWidth="2.6" strokeLinecap="round" />
    </>
  )
}

/** Les contours, relevés sur `livre-rue` ramenée à 800 × 450. */
const CONTOURS = {
  hamid: { pied: [169, 421], d: 'M140 171 L138 163 L139 154 L143 149 L148 146 L151 142 L157 138 L166 135.5 L175 136 L184 138 L189 142 L192 146 L197 151 L199.5 158 L199 167 L197 172 L200.5 174 L200 182 L196 188 L194 189 L191 202 L183 209 L198 215 L211 222 L222 247 L230 280 L234 305 L230 314 L233 326 L228 329 L238 332 L250 334 L252 375 L211 381 L201 379 L202 404 L212 410 L212 419 L175 420 L174 409 L170 367 L166 367 L162 405 L159 412 L159 420 L127 421 L126 415 L135 405 L131 366 L123 362 L127 339 L120 336 L110 327 L108 314 L105 311 L109 280 L117 235 L125 220 L142 212 L152 205 L145 195 L142 188 L136 185 L135 175 Z' },
  ahmad: { pied: [361, 423], d: 'M319 235 L318 215 L321 202 L335 192 L355 188 L375 192 L390 202 L396 215 L394 222 L396 235 L394 247 L386 252 L380 264 L392 271 L405 290 L410 305 L407 315 L402 317 L401 332 L395 336 L396 360 L390 363 L390 405 L399 414 L399 422 L367 423 L366 410 L362 365 L357 365 L356 407 L353 417 L350 423 L324 423 L325 414 L330 405 L330 362 L326 360 L329 340 L315 337 L307 305 L312 285 L320 267 L332 262 L345 262 L332 256 L328 249 L323 245 L323 237 Z' },
  abbas: { pied: [542, 422], d: 'M500 185 L499 175 L505 164 L525 159 L545 160 L557 167 L560 180 L562 190 L565 205 L561 215 L557 230 L550 240 L565 235 L573 247 L579 239 L595 242 L605 257 L600 277 L601 295 L595 312 L585 320 L591 360 L587 364 L588 402 L580 407 L583 420 L550 422 L548 407 L535 405 L535 419 L501 423 L499 415 L505 405 L493 401 L498 357 L490 357 L480 350 L478 336 L472 331 L477 280 L485 250 L500 239 L507 234 L502 222 L498 214 L497 199 L501 196 Z' },
} as const

/** Une personne debout : (x, y), ses pieds ; `s`, son échelle. */
export const Passant = ({ qui, x, y, s = 1, flip = false }: { qui: keyof typeof CONTOURS; x: number; y: number; s?: number; flip?: boolean }) => {
  const id = useId()
  const { pied, d } = CONTOURS[qui]
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(${-pied[0]} ${-pied[1]})`}>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <ellipse cx={pied[0]} cy={pied[1] - 2} rx="50" ry="7" fill="#3a2414" opacity="0.24" />
      <image href={illustration('livre-rue')} width="800" height="450" preserveAspectRatio="xMidYMid slice" clipPath={`url(#${id})`} />
    </g>
  )
}
