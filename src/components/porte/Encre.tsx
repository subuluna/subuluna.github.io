import { Volume2 } from 'lucide-react'
import { useState } from 'react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import { letterOf, nameOf, nameTrack, type DoorStory, type LetterPage } from '../../data/portes'
import { GLIDES, inkOf, missingIn } from '../../lib/encre'
import { useLivret } from '../livre/contexte'
import { Phrase } from '../livre/Phrase'
import { Texte } from '../livre/Texte'

/** De l'arabe à l'encre de deux couleurs : ce qu'on sait lire, et ce qui attend encore sa lettre. */
export const Encre = ({ text, known, className = '' }: { text: string; known: ReadonlySet<string>; className?: string }) => (
  <bdi lang="ar" dir="rtl" className={`ar ${className}`}>
    {inkOf(text, known).map((run, i) => (
      <span key={i} className={run.known ? undefined : 'encre-pale'}>
        {run.text}
      </span>
    ))}
  </bdi>
)

const list = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} et ${items.at(-1)}` : (items[0] ?? ''))
export const lettersMissing = (letters: string[]) => (letters.length > 1 ? `Il lui manque encore ${list(letters)}.` : `Il ne lui manque que ${letters[0]}.`)
/** Un signe ne se montre pas sans sa lettre : on l'appelle par son nom. */
const shownMissing = (letter: string) => (GLIDES.includes(letter) ? `${letter[0]!} (« ${letterOf(letter).sound} »)` : /\p{M}/u.test(letter) ? nameOf(letter) : letter)

/** Les phrases de la porte, au bas de chaque page : à chaque lettre apprise, un peu plus d'encre. */
export function Dos({ story: { items: photos, band }, known, reward: { text, word, after }, id }: { story: DoorStory['photos']; known: ReadonlySet<string>; reward: LetterPage['reward']; id: string }) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  const [open, setOpen] = useState<number | null>(null)
  const words = photos.flatMap(({ ar }) => ar.split(' '))
  const read = words.filter((item) => !missingIn(item, known).length).length
  const missing = open === null ? [] : missingIn(photos[open]!.ar, known)

  return (
    <section aria-labelledby={`${id}-dos`} className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2 lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-8">
      <div>
        <div className="flex items-end justify-between gap-4">
          <h3 id={`${id}-dos`} className="text-2xl font-semibold">
            {band.title}
          </h3>
          <p className="shrink-0 font-display font-semibold text-muted">
            <b className="text-3xl leading-none text-mango">{read}</b> {read > 1 ? 'mots' : 'mot'} sur {words.length}
          </p>
        </div>
        <div aria-hidden className="mt-3 h-2.5 overflow-hidden rounded-full bg-card">
          <div className="h-full rounded-full bg-mango" style={{ width: `${(read / words.length) * 100}%` }} />
        </div>
        <p className="mt-4 text-lg leading-relaxed">
          <Texte>{text}</Texte>
        </p>
        {word && (
          <div className="mt-3 text-center">
            <Phrase say={word} fr={word.fr} id={`${id}/titre`} />
            {after && (
              after.split('\n').map((line) => (
                <p key={line} className="mt-2 leading-relaxed text-muted">
                  <Texte>{line}</Texte>
                </p>
              ))
            )}
          </div>
        )}
      </div>
      <div>
        <ul className="grid gap-2.5 max-lg:mt-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, i) => {
            const sound = track(photo, `${id}/dos/${i}`)
            const lacks = missingIn(photo.ar, known)
            return (
              <li key={photo.image}>
                <button
                  type="button"
                  aria-label={lacks.length ? `${photo.tr}. ${lettersMissing(lacks.map(nameOf))}` : photo.tr}
                  onClick={() => {
                    setOpen(i)
                    // Pas encore lisible : on entend le nom des lettres qui manquent.
                    if (lacks.length) void play(lacks.map(nameTrack), { quiet: true })
                    else void play(sound)
                  }}
                  className={`livre-verso grid size-full min-h-24 place-items-center px-3 py-1 text-center text-xl ${playing === sound.id ? 'border-mango' : open === i ? 'border-teal' : 'border-line hover:border-teal'}`}
                >
                  <Encre text={photo.ar} known={known} />
                </button>
              </li>
            )
          })}
        </ul>
        <p role="status" className="mt-3 flex min-h-12 items-center gap-2.5 leading-snug font-semibold text-muted">
          <Volume2 size={19} aria-hidden className="shrink-0" />
          <span>
            {open === null ? (
              'Touche une phrase : entière, tu l’entends ; sinon, elle te dit ce qui lui manque.'
            ) : missing.length ? (
              <Texte>{lettersMissing(missing.map(shownMissing))}</Texte>
            ) : (
              <Texte>{`*${photos[open]!.tr}* : ${band.open}`}</Texte>
            )}
          </span>
        </p>
      </div>
    </section>
  )
}
