/**
 * Un pas : une seule idée nouvelle, pour qui n'a encore jamais lu une lettre arabe. Un dessin, quelques cases à toucher, un ou deux mots, un petit exercice.
 * Au bas de chaque page, les étiquettes du grenier : une étiquette lisible se touche ; les autres attendent, à l'encre pâle, et ne se touchent pas.
 */
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import { syllableTrack } from '../../data/audioManifest'
import { familyColor } from '../../data/adventures'
import { syllablesOf } from '../../data/letters'
import { ALPHABET, letterOf, letterTrackOf, type DoorStory, type StepPage } from '../../data/portes'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { Bouche, Carnet } from '../livre/Carnet'
import { useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Phrase } from '../livre/Phrase'
import { Texte } from '../livre/Texte'
import { RepeatBar } from '../RepeatBar'
import { Mots } from './CarteMot'
import { Essais, Formes, Repere } from './Lettre'

/** La lettre de la porte : tous ses pas parlent d'elle. */
const LETTRE = 'ب'

export function Pas({ page, n, story }: { page: StepPage; /** Sa place parmi les pages. */ n: number; story: DoorStory }) {
  const { track } = useLivret()
  const { title, kicker, text, memo, model, mouth, hands, tiles, drill, alphabet, words, notes, practice } = page
  const id = `lettre-${n}`
  const sound = track(model, `${id}/repere`)
  return (
    <div className="grid lg:grid-cols-2">
      <article className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">{kicker}</p>
        <h2 className="livre-titre">
          <Texte>{title}</Texte>
        </h2>
        <div className="livre-recit livre-debut mt-4">
          {text.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
        <Repere memo={memo} sound={sound} label={`Écouter : ${sound.tr}`} />
        {mouth && (
          <div className="mt-5">
            <Bouche>{mouth}</Bouche>
          </div>
        )}
        {tiles && (
          <div className="mt-8">
            <Cases tiles={tiles} id={`${id}/sons`} />
          </div>
        )}
        {hands && <Formes letter={letterOf(LETTRE)} text={hands} />}
      </article>
      <div className="min-w-0 space-y-10 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        {alphabet && <Lettres alphabet={alphabet} alif={story.writing.alif} id={`${id}/alphabet`} />}
        {drill && <Essais drill={drill} id={`${id}/essais`} />}
        {words.length > 0 && (
          <section aria-labelledby={`${id}-mots`}>
            <p className="kicker">Avec ce que tu sais</p>
            <h3 id={`${id}-mots`} className="text-2xl font-semibold md:text-3xl">
              Un mot, un vrai
            </h3>
            <p className="mt-2 leading-relaxed text-muted">
              <Texte>Lis-le à voix haute, de droite à gauche. Puis touche-le : tu l’entends, et tu vois ce qu’il veut dire.</Texte>
            </p>
            <Mots words={words} id={id} />
          </section>
        )}
        {notes.map((note, i) => (
          <Carnet key={note.title} note={note} id={`${id}/carnet-${i}`} className="" />
        ))}
        {practice && <Exercice practice={practice} id={`${id}/exercice`} />}
      </div>
      <Etiquettes story={story} page={page} id={id} />
    </div>
  )
}

/** Toutes les lettres d'un coup d'œil : chacune dit son nom, et rien n'est à retenir. */
function Lettres({ alphabet: { title, text }, alif, id }: { alphabet: NonNullable<StepPage['alphabet']>; alif: DoorStory['writing']['alif']; id: string }) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  return (
    <section aria-labelledby={`${id}-titre`}>
      <h3 id={`${id}-titre`} className="text-2xl font-semibold md:text-3xl">
        <Texte>{title}</Texte>
      </h3>
      <p className="mt-2 leading-relaxed">
        <Texte>{text}</Texte>
      </p>
      <ul dir="rtl" className="mt-4 grid grid-cols-7 gap-1.5 sm:gap-2">
        {[...ALPHABET].map((letter) => {
          const sound = letter === 'ا' ? track(alif, `${id}/alif`) : letterTrackOf(letter)
          const own = letter === LETTRE
          return (
            <li key={letter}>
              <button type="button" onClick={() => void play(sound)} aria-label={sound.tr} className={`w-full rounded-xl border-2 pb-1 text-center text-2xl transition-colors sm:text-3xl ${own ? 'bg-mango/12 text-mango' : 'bg-card'} ${playing === sound.id ? 'border-mango' : own ? 'border-mango/50 hover:border-mango' : 'border-line hover:border-teal'}`}>
                <Arabic alwaysVowelled>{letter}</Arabic>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** Les sons de la lettre qu'on a rencontrés, une ligne après l'autre. */
function Cases({ tiles: { title, text, rows }, id }: { tiles: NonNullable<StepPage['tiles']>; id: string }) {
  const { translit } = useProgress()
  const { id: playing } = useSoundState()
  const letter = letterOf(LETTRE)
  const syllables = syllablesOf(letter)
  const lines = rows.map(({ label, files }) => ({ label, items: files.map((file) => syllables.find((syllable) => syllable.file === file)!).map((syllable) => ({ ...syllable, track: syllableTrack(letter, syllable) })) }))
  // En colonne, puis à la suite : la courte, puis la longue de la même voyelle.
  const groups = lines.length > 1 ? lines[0]!.items.map((_, i) => lines.map(({ items }) => items[i]!.track)) : lines.map(({ items }) => items.map(({ track }) => track))
  return (
    <section aria-labelledby={`${id}-titre`}>
      <h3 id={`${id}-titre`} className="text-2xl font-semibold md:text-3xl">
        <Texte>{title}</Texte>
      </h3>
      <p className="mt-2 leading-relaxed">
        <Texte>{text}</Texte>
      </p>
      <div className="mt-4 space-y-2.5">
        {lines.map(({ label, items }) => (
          <div key={label} className="flex items-center gap-2">
            <span className="w-16 shrink-0 text-sm leading-tight font-semibold text-muted">
              <Texte>{label}</Texte>
            </span>
            <div dir="rtl" className="grid flex-1 grid-cols-3 gap-2">
              {items.map(({ ar, tr, family, file, track }) => (
                <button key={file} type="button" onClick={() => void play(track)} aria-label={tr} className={`rounded-2xl border-2 bg-card py-2 text-center transition-colors ${playing === track.id ? 'border-mango' : 'border-line hover:border-teal'}`}>
                  <span className="block text-4xl" style={{ color: familyColor[family] }}>
                    <Arabic alwaysVowelled>{ar}</Arabic>
                  </span>
                  {translit && (
                    <span dir="ltr" className="block text-sm font-semibold text-muted">
                      {tr}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <RepeatBar id={id} groups={groups} className="mt-4" />
    </section>
  )
}

/** Les étiquettes, au bas de chaque page. La dernière est derrière la porte : tant qu'on n'est pas entré, on ne sait pas qu'elle existe. */
function Etiquettes({ story: { photos }, page: { reads, reward: { text, word, after } }, id }: { story: DoorStory; page: StepPage; id: string }) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  const shown = photos.items.slice(0, Math.max(reads, photos.items.length - 1))
  return (
    <section aria-labelledby={`${id}-etiquettes`} className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8">
      <div>
        <h3 id={`${id}-etiquettes`} className="text-2xl font-semibold">
          {photos.band.title}
        </h3>
        <p className="mt-2 text-lg leading-relaxed">
          <Texte>{text}</Texte>
        </p>
        {word && (
          <div className="mt-3 text-center">
            <Phrase say={word} fr={word.fr} id={`${id}/titre`} />
          </div>
        )}
        {after?.split('\n').map((line) => (
          <p key={line} className="mt-2 leading-relaxed text-muted">
            <Texte>{line}</Texte>
          </p>
        ))}
      </div>
      <ul className={`grid gap-3 max-lg:mt-5 ${shown.length > 2 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {shown.map((item, i) => {
          const sound = track(item, `${id}/etiquette-${i}`)
          const face = `livre-verso grid size-full min-h-24 place-items-center px-2 py-1 text-center text-3xl sm:text-4xl`
          return (
            <li key={item.image}>
              {i < reads ? (
                <button type="button" onClick={() => void play(sound)} aria-label={item.tr} className={`${face} ${playing === sound.id ? 'border-mango' : 'border-line hover:border-teal'}`}>
                  <Arabic alwaysVowelled>{item.ar}</Arabic>
                </button>
              ) : (
                <span className={`${face} border-line`}>
                  <span className="encre-pale">
                    <Arabic alwaysVowelled>{item.ar}</Arabic>
                  </span>
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
