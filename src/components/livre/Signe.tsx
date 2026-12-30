/**
 * Un signe du muṣḥaf, montré tout seul : il se regarde, et ne se touche pas.
 * La police pose ces signes très haut au-dessus de la ligne. On cadre donc ce qu'il y a à voir, et on laisse de côté le trait qui les porte.
 */

/** Où tombe l'encre, dans l'Amiri du site, pour une taille de 100 : le bord du haut, puis celui du bas. Le petit alif, l'alif et le rond gardent leur ligne. */
const ENCRE: [signe: RegExp, haut: number, bas: number][] = [
  [/^\u0640[\u06D6\u06D7\u06D9\u06DA]/, -133, -80],
  [/^\u0640[\u0652\u0653\u06D8\u06DB\u06E1]/, -108, -80],
  [/^\u0640[\u06E5\u06E6]/, -28, 6],
  [/^\u0640\u0670/, -56, 0],
  // Le petit م au-dessus d'un double « ou ».
  [/^\u0640[\u064B-\u064D]\u06E2/, -123, 0],
  [/^\u06DD/, -72, 38],
  [/^/, -102, 2],
]

const TAILLES = {
  grand: 'h-28 w-32 shrink-0 rounded-3xl bg-[var(--vignette,#f5e8d3)] text-[#2b2118]',
  petit: 'h-16 w-20 shrink-0 rounded-xl bg-[var(--vignette,#f5e8d3)] text-[#2b2118]',
  /** Au milieu d'une phrase. */
  ligne: 'mx-0.5 inline-block h-[1.55em] w-[1.85em] rounded-md bg-[var(--vignette,#f5e8d3)] align-[-0.4em] text-[#2b2118]',
  signet: 'block h-7 w-8',
}

export function Signe({ children, taille = 'grand' }: { children: string; taille?: keyof typeof TAILLES }) {
  const [, haut, bas] = ENCRE.find(([signe]) => signe.test(children))!
  const h = Math.max(64, (bas - haut) * 1.45)
  const w = h * 1.2
  return (
    <svg role="img" aria-label={children} viewBox={`${-w / 2} ${(haut + bas - h) / 2} ${w} ${h}`} className={TAILLES[taille]}>
      <text textAnchor="middle" fontSize="100" fontFamily="Amiri" fill="currentColor">
        {children}
      </text>
    </svg>
  )
}
