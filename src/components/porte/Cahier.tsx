/** La feuille qui se remplit : le même papier sous toutes les pages de la porte, puis dans la grande scène et quand on relit. */
import { Volume2 } from 'lucide-react'
import { Fragment, useState, type ReactNode } from 'react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { DoorPage, DoorStory, LinkPage, Role } from '../../data/portes'
import { threadsOf, trameOf, type Morceau } from '../../lib/fil'
import { Arabic } from '../Arabic'
import { useLivret } from '../livre/contexte'
import { Phrase } from '../livre/Phrase'
import { Texte } from '../livre/Texte'

/** Toujours sur du papier clair, et jamais la couleur seule : la légende redit chaque rôle. */
export const ENCRES: Record<Role | 'fil', string> = { fil: 'text-[#d42a45]', qui: 'text-[#0b7a79]', quoi: 'text-[#a16207]', ou: 'text-[#7442b0]' }

/** De l'arabe en morceaux. Le fil est toujours rouge ; les trois rôles ne prennent leur couleur que si on les cherche. */
export const Morceaux = ({ words, roles = false }: { words: Morceau[][]; roles?: boolean }) => (
  <bdi lang="ar" dir="rtl" className="ar">
    {words.map((word, i) => (
      <Fragment key={i}>
        {i > 0 && ' '}
        {word.map(({ text, role }, j) => (
          <span key={j} className={role && (roles || role === 'fil') ? ENCRES[role] : undefined}>
            {text}
          </span>
        ))}
      </Fragment>
    ))}
  </bdi>
)

/** Le bout de laine : dans la marge quand il vient de la ligne d'avant, au bout du dernier mot quand il y retourne. */
export const Laine = ({ retour = false }: { retour?: boolean }) => (
  <svg aria-hidden viewBox="0 0 22 40" className={retour ? 'mr-1.5 inline-block h-7 w-4 -translate-y-2.5' : 'absolute -top-4 right-1 h-9 w-5'}>
    <path d={retour ? 'M20 37 Q4 34 6 18 Q7 9 13 5 M5 9 L14 4 L17 14' : 'M3 3 Q19 3 18 18 Q18 34 5 35'} fill="none" stroke="#d42a45" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
/** De quel côté une phrase est attachée : par son début, par sa fin. */
export const attached = (words: Morceau[][]) => ({ start: words[0]?.[0]?.role === 'fil', end: words.at(-1)?.at(-1)?.role === 'fil' })

/** Le papier, et ses deux mots tout en haut. */
export function Papier({ title, id, children, className = '' }: { title: DoorPage['title']; id: string; children: ReactNode; className?: string }) {
  const { track } = useLivret()
  const sound = track(title, `${id}/titre-page`)
  const active = useSoundState().id === sound.id
  return (
    <div className={`livre-page ${className}`}>
      <p className="text-center">
        <button type="button" onClick={() => void play(sound)} aria-label={`Le titre : ${title.tr}`} className={`rounded-xl px-4 text-3xl transition-colors ${active ? 'bg-mango/15' : 'hover:bg-[#f7ead0]'}`}>
          <Arabic alwaysVowelled>{title.ar}</Arabic>
        </button>
      </p>
      {children}
    </div>
  )
}

/** La feuille de Yûsuf au bas de chaque page : à chaque fil appris, deux lignes de plus. */
export function Cahier({ page, photos: { items, band }, lines, reward: { text, word, after }, id }: { page: DoorPage; photos: DoorStory['photos']; /** Combien de lignes sont écrites. */ lines: number; reward: LinkPage['reward']; id: string }) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  const [open, setOpen] = useState<number | null>(null)
  const threads = page.lines.map(threadsOf)
  const count = (upTo: number) => threads.slice(0, upTo).reduce((sum, own) => sum + own, 0)
  const [held, total] = [count(lines), count(threads.length)]
  const shown = open === null ? undefined : items[open]!
  return (
    <section aria-labelledby={`${id}-feuille`} className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2 lg:grid lg:grid-cols-[1fr_1.4fr] lg:gap-8">
      <div>
        <div className="flex items-end justify-between gap-4">
          <h3 id={`${id}-feuille`} className="text-2xl font-semibold">
            {band.title}
          </h3>
          <p className="shrink-0 font-display font-semibold text-muted">
            <b className="text-3xl leading-none text-mango">{held}</b> {held > 1 ? 'fils' : 'fil'} sur {total}
          </p>
        </div>
        <div aria-hidden className="mt-3 h-2.5 overflow-hidden rounded-full bg-card">
          <div className="h-full rounded-full bg-[#d42a45]" style={{ width: `${(held / total) * 100}%` }} />
        </div>
        <p className="mt-4 text-lg leading-relaxed">
          <Texte>{text}</Texte>
        </p>
        {word && (
          <div className="mt-3 text-center">
            <Phrase say={word} fr={word.fr} id={`${id}/titre`} />
          </div>
        )}
        {after && (
          <p className="mt-3 leading-relaxed text-muted">
            <Texte>{after}</Texte>
          </p>
        )}
      </div>
      <div className="max-lg:mt-4">
        <Papier title={page.title} id={id}>
          <ol dir="rtl">
            {items.map((item, i) => {
              if (i >= lines) return <li key={item.image} aria-hidden className="livre-reglure" />
              const sound = track(item, `${id}/ligne/${i}`)
              const words = trameOf(item.ar, page.lines[i]!.roles)
              const { start, end } = attached(words)
              return (
                <li key={item.image} className="livre-reglure relative">
                  {start && <Laine />}
                  <button
                    type="button"
                    aria-label={item.tr}
                    onClick={() => {
                      setOpen(i)
                      void play(sound)
                    }}
                    className={`block w-full rounded-lg pr-7 pl-2 text-right text-2xl transition-colors ${playing === sound.id ? 'bg-mango/15' : 'hover:bg-[#f7ead0]'}`}
                  >
                    <Morceaux words={words} />
                    {end && <Laine retour />}
                  </button>
                </li>
              )
            })}
          </ol>
        </Papier>
        <p role="status" className="mt-3 flex min-h-12 items-center gap-2.5 leading-snug font-semibold text-muted">
          <Volume2 size={19} aria-hidden className="shrink-0" />
          <span>
            <Texte>{shown ? `*${shown.tr}* : ${band.open}` : lines ? 'Touche une ligne : tu l’entends d’un trait. Les fils sont en rouge.' : 'Rien à lire encore, sauf les deux mots du haut. Touche-les.'}</Texte>
          </span>
        </p>
      </div>
    </section>
  )
}
