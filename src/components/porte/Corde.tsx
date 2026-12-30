/** Les feuilles de l'histoire, pendues à leur corde : au bas des pages, celles qu'on a lues montrent leur dessin et redisent leurs phrases. */
import { Volume2 } from 'lucide-react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { DoorStory, MomentPage } from '../../data/portes'
import { useLivret } from '../livre/contexte'
import { Texte } from '../livre/Texte'
import { Photo } from './tableaux'

/** Le bout de corde qui passe au-dessus d'une feuille, et ses deux pinces. */
export const Fil = ({ n }: { n: number }) => (
  <>
    <svg aria-hidden viewBox="0 0 100 12" preserveAspectRatio="none" className="absolute -inset-x-1 top-0 h-3 sm:-inset-x-1.5">
      <path d="M0 3 Q50 15 100 3" fill="none" stroke="#8a6a3a" strokeWidth="2.6" vectorEffect="non-scaling-stroke" />
    </svg>
    {['left-[22%]', 'right-[22%]'].map((side) => (
      <span key={side} aria-hidden className={`absolute top-1 z-1 h-4 w-1.5 rounded-sm ${side} ${n % 2 ? 'bg-[#e2674a]' : 'bg-[#0ea5a4]'}`} />
    ))}
  </>
)

/** Un coin en moins, en bas à gauche : il a exactement la taille d'une bouche d'âne. Dessous, on voit la couleur de la page. */
export const Morsure = ({ className }: { className: string }) => (
  <svg aria-hidden viewBox="0 0 100 80" className={`pointer-events-none absolute ${className}`}>
    <path d="M0 0 Q14 -2 18 12 Q34 6 40 22 Q56 16 60 34 Q76 32 78 48 Q92 50 91 80 H0 Z" className="fill-sand" />
    <path d="M3 1 Q14 -1 18 12 Q34 6 40 22 Q56 16 60 34 Q76 32 78 48 Q91 50 91 76" fill="none" stroke="#e0cba0" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export function Corde({ feuilles, photos: { items, band }, read, reward: { text, after }, id }: { feuilles: MomentPage[]; photos: DoorStory['photos']; /** Combien de feuilles on a lues. */ read: number; reward: MomentPage['reward']; id: string }) {
  const { track } = useLivret()
  const { series, track: heard } = useSoundState()
  const count = (pages: MomentPage[]) => pages.reduce((sum, { lines }) => sum + lines.length, 0)
  const [held, total] = [count(feuilles.slice(0, read)), count(feuilles)]
  const place = (n: number) => `${id}/corde-${n}`
  const speaking = feuilles.findIndex((_, i) => series === place(i))
  return (
    <section aria-labelledby={`${id}-corde`} className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2 lg:grid lg:grid-cols-[1fr_1.5fr] lg:gap-8">
      <div>
        <div className="flex items-end justify-between gap-4">
          <h3 id={`${id}-corde`} className="text-2xl font-semibold">
            {band.title}
          </h3>
          <p className="shrink-0 font-display font-semibold text-muted">
            <b className="text-3xl leading-none text-mango">{held}</b> {held > 1 ? 'phrases' : 'phrase'} sur {total}
          </p>
        </div>
        <div aria-hidden className="mt-3 h-2.5 overflow-hidden rounded-full bg-card">
          <div className="h-full rounded-full bg-mango" style={{ width: `${(held / total) * 100}%` }} />
        </div>
        <p className="mt-4 text-lg leading-relaxed">
          <Texte>{text}</Texte>
        </p>
        {after && (
          <p className="mt-3 leading-relaxed text-muted">
            <Texte>{after}</Texte>
          </p>
        )}
      </div>
      <div className="max-lg:mt-5">
        <ol dir="rtl" className="grid grid-cols-4 gap-x-2 gap-y-5 sm:grid-cols-7 sm:gap-x-3">
          {feuilles.map(({ called, lines, bitten }, i) => (
            <li key={called} className="relative pt-2.5">
              <Fil n={i} />
              {i < read ? (
                <button
                  type="button"
                  aria-label={`${called} : ${items[i]!.fr}`}
                  onClick={() => void play(lines.map((line, j) => track(line, `${place(i)}/${j}`)), { series: place(i) })}
                  className={`relative block w-full overflow-hidden rounded-md border-2 bg-[#fffdf8] p-1 shadow-(--shadow) transition-colors ${speaking === i ? 'border-mango' : 'border-[#e8d6b4] hover:border-teal'}`}
                >
                  <Photo name={items[i]!.image} className="block aspect-4/3 w-full rounded-sm" />
                  <Numero n={i + 1} />
                  {bitten && <Morsure className="-bottom-0.5 -left-0.5 w-6" />}
                </button>
              ) : (
                <div className="relative overflow-hidden rounded-md border-2 border-transparent bg-[#efdfbb] p-1">
                  <span className="sr-only">{`${called} : pas encore lue`}</span>
                  <svg aria-hidden viewBox="0 0 400 300" className="block aspect-4/3 w-full">
                    <path d="M64 96 Q70 48 132 52 Q196 58 188 118 Q180 168 116 160 Q58 152 64 96 Z M250 196 Q262 158 306 166 Q346 176 336 214 Q322 248 282 240 Q244 230 250 196 Z" fill="#e2cc9b" opacity="0.6" />
                  </svg>
                  <Numero n={i + 1} />
                  {bitten && <Morsure className="-bottom-0.5 -left-0.5 w-6" />}
                </div>
              )}
            </li>
          ))}
        </ol>
        <p role="status" className="mt-4 flex min-h-12 items-center gap-2.5 leading-snug font-semibold text-muted">
          {read > 0 && <Volume2 size={19} aria-hidden className="shrink-0" />}
          <span>
            <Texte>{speaking >= 0 && heard?.tr ? `*${heard.tr}*` : read ? band.open : 'Elles tournent encore le dos. La première t’attend à la page suivante.'}</Texte>
          </span>
        </p>
      </div>
    </section>
  )
}

export const Numero = ({ n, className = 'top-1.5 right-1.5' }: { n: number; className?: string }) => (
  <span aria-hidden className={`absolute grid size-5 place-items-center rounded-full bg-[#fffdf8] font-display text-xs font-semibold text-[#7a6650] sm:size-6 sm:text-sm ${className}`}>
    {n}
  </span>
)
