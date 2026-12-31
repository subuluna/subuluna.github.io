import { ArrowLeft, Volume2 } from 'lucide-react'
import { Fragment } from 'react'
import { play } from '../../audio/soundEngine'
import { useAudio, useSoundState } from '../../audio/useAudio'
import { letterTrack, syllableTrack, type AudioTrack } from '../../data/audioManifest'
import { familyColor, type FormPlace, type Letter } from '../../data/adventures'
import { syllablesOf, VOWEL_GROUPS } from '../../data/letters'
import { letterOf, nameTrack, type DoorPhrase, type DoorStory, type LetterPage, type SignPage } from '../../data/portes'
import { LONERS } from '../../lib/encre'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { illustration } from '../Illustration'
import { Bouche, Carnet } from '../livre/Carnet'
import { useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Phrase } from '../livre/Phrase'
import { Texte } from '../livre/Texte'
import { RepeatBar } from '../RepeatBar'
import { Mots } from './CarteMot'
import { Dos } from './Encre'
import { MEMOS } from './tableaux'

/** Le dessin qui aide à se souvenir (l'illustration `memo-<nom>` passe avant lui) : on le touche, il dit le nom de la lettre, ou le premier pont de la page. */
export function Repere({ memo: { image, text }, sound, label, arabe = false }: { memo: LetterPage['memo']; sound: AudioTrack; label: string; /** Dans une porte sans lettres françaises, son nom s'écrit en arabe. */ arabe?: boolean }) {
  const Dessin = MEMOS[image]
  const photo = illustration(`memo-${image}`)
  const { status, toggle } = useAudio(sound)
  const active = status === 'playing' || status === 'loading'
  return (
    <button type="button" onClick={toggle} aria-label={label} className={`mt-6 block w-full overflow-hidden rounded-3xl border-2 bg-(--vignette) text-left transition-colors ${active ? 'border-mango' : 'border-line hover:border-teal'}`}>
      {/* Un repère dont le fond porte `data-plein` va jusqu'aux bords de la carte. */}
      <span className="block overflow-hidden">
        {photo ? (
          <img src={photo} alt="" className="block w-full" />
        ) : (
          <svg viewBox="0 0 320 240" aria-hidden className="mx-auto block w-full max-w-sm has-data-plein:overflow-visible">
            <Dessin />
          </svg>
        )}
      </span>
      <span className="flex items-center gap-4 bg-card px-5 py-4">
        <span className={`grid size-11 shrink-0 place-items-center rounded-full text-white ${active ? 'bg-mango' : 'bg-teal-deep'}`}>
          <Volume2 size={21} aria-hidden />
        </span>
        <span className="leading-snug">
          <b className="block font-display text-2xl font-semibold">{arabe ? <Arabic alwaysVowelled>{sound.text}</Arabic> : sound.tr}</b>
          <Texte>{text}</Texte>
        </span>
      </span>
    </button>
  )
}

/** La page d'une lettre : à quoi elle ressemble, comment elle se dit, comment elle s'attache ; puis des mots, et une phrase de plus à lire. Un signe a la même, avec ce qu'il change à un mot. */
export function Lettre({ page, n, kicker, first, photos, known }: { page: LetterPage | SignPage; /** Sa place parmi les pages qui apprennent quelque chose. */ n: number; kicker: string; first: boolean; photos: DoorStory['photos']; /** Les lettres qu'on sait lire à la fin de cette page. */ known: ReadonlySet<string> }) {
  const letter = 'letter' in page ? letterOf(page.letter) : undefined
  const name = nameTrack('sign' in page ? page.sign : page.letter)
  const id = `lettre-${n}`
  return (
    <div className="grid lg:grid-cols-2">
      <article className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">{kicker}</p>
        <h2 className="livre-titre">
          <Texte>{page.title}</Texte>
        </h2>
        <div className="livre-recit livre-debut mt-4">
          {page.text.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
        <Repere memo={page.memo} sound={name} label={`Écouter le nom ${letter ? 'de la lettre' : 'du signe'} : ${name.tr}`} />
        <div className="mt-5">
          <Bouche>{page.mouth}</Bouche>
        </div>
        {letter && 'hands' in page && (
          <>
            {page.seats ? <Chaises seats={page.seats} text={page.hands} id={`${id}/chaise`} /> : <Formes letter={letter} text={page.hands} />}
            <Sons letter={letter} id={id} first={first} />
          </>
        )}
        {'change' in page && <Change change={page.change} id={`${id}/change`} />}
      </article>
      <div className="min-w-0 space-y-10 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        {'knot' in page && page.knot && <Noeud knot={page.knot} id={`${id}/noeud`} />}
        {'drill' in page && page.drill && <Essais drill={page.drill} id={`${id}/essais`} />}
        <section aria-labelledby={`${id}-mots`}>
          <p className="kicker">{first ? 'Avec les lettres que tu connais' : 'Des mots en plus'}</p>
          <h3 id={`${id}-mots`} className="text-2xl font-semibold md:text-3xl">
            Lis d’abord, touche ensuite
          </h3>
          {first && (
            <p className="mt-2 leading-relaxed text-muted">
              <Texte>Lis chaque mot à voix haute, de droite à gauche. Puis touche-le : tu l’entends, et tu vois ce qu’il veut dire.</Texte>
            </p>
          )}
          <Mots words={page.words} id={id} />
        </section>
        {page.notes.map((note, i) => (
          <Carnet key={note.title} note={note} id={`${id}/carnet-${i}`} className="" />
        ))}
        <Exercice practice={page.practice} id={`${id}/exercice`} />
      </div>
      <Dos story={photos} known={known} reward={page.reward} id={id} />
    </div>
  )
}

const PLACES: Record<FormPlace, string> = { isolee: 'toute seule', debut: 'au début', milieu: 'au milieu', fin: 'à la fin' }
const ZWJ = '\u200D'

/** Les quatre visages de la lettre ; le trait orange est la main qu'elle tend à sa voisine. */
export function Formes({ letter, text }: { letter: Letter; text: string }) {
  const sound = letterTrack(letter)
  const open = !LONERS.includes(letter.ar)
  return (
    <section aria-label={`Les formes de ${letter.tr}`} className="mt-8">
      <h3 className="text-2xl font-semibold">{open ? 'Elle donne la main' : 'Elle garde ses mains'}</h3>
      <p className="mt-2 leading-relaxed">
        <Texte>{text}</Texte>
      </p>
      <ul dir="rtl" className="mt-4 grid grid-cols-4 gap-2">
        {letter.forms.map(({ place }) => (
          <li key={place}>
            <button type="button" onClick={() => void play(sound)} aria-label={`${letter.tr}, ${PLACES[place]}`} className="flex size-full flex-col items-center rounded-2xl border-2 border-line bg-card pb-2 transition-colors hover:border-teal">
              <span className="text-3xl">
                <bdi lang="ar" dir="rtl" className="ar">
                  {(place === 'milieu' || place === 'fin') && <span className="text-mango">ـ{ZWJ}</span>}
                  <span>{`${place === 'milieu' || place === 'fin' ? ZWJ : ''}${letter.ar}${open && (place === 'debut' || place === 'milieu') ? ZWJ : ''}`}</span>
                  {open && (place === 'debut' || place === 'milieu') && <span className="text-mango">{ZWJ}ـ</span>}
                </bdi>
              </span>
              <span dir="ltr" className="text-sm font-semibold text-muted">
                {PLACES[place]}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** La hamza ne donne pas la main : elle se pose. Chaque chaise, et un mot où on la voit. */
const Chaises = ({ seats: { title, items }, text, id }: { seats: NonNullable<LetterPage['seats']>; text: string; id: string }) => (
  <section aria-labelledby={`${id}-titre`} className="mt-8">
    <h3 id={`${id}-titre`} className="text-2xl font-semibold">
      <Texte>{title}</Texte>
    </h3>
    <p className="mt-2 leading-relaxed">
      <Texte>{text}</Texte>
    </p>
    <ul className="mt-4 space-y-2.5">
      {items.map(({ seat, place, fr, ...say }) => (
        <li key={seat} className="flex items-center gap-3 sm:gap-4">
          <span className="grid w-16 shrink-0 place-items-center rounded-2xl bg-(--vignette) pb-1 text-4xl text-[#3a2b1d]">
            <Arabic alwaysVowelled>{seat}</Arabic>
          </span>
          <span className="min-w-0 flex-1 leading-snug">
            <Texte>{place}</Texte>
          </span>
          <Phrase say={say} fr={fr} id={`${id}/${say.tr}`} className="w-36 shrink-0" />
        </li>
      ))}
    </ul>
  </section>
)

const Noeud = ({ knot: { text, fr, ...say }, id }: { knot: NonNullable<LetterPage['knot']>; id: string }) => (
  <section aria-label="Le lâm et l’alif" className="flex items-center gap-4 rounded-3xl bg-mango/10 p-4">
    <Phrase say={say} fr={fr} id={id} className="shrink-0" />
    <p className="leading-relaxed">
      <Texte>{text}</Texte>
    </p>
  </section>
)

/** Ce qu'un signe change : le mot sans lui, puis avec lui. */
const Change = ({ change: { title, text, pairs }, id }: { change: SignPage['change']; id: string }) => (
  <section aria-labelledby={`${id}-titre`} className="mt-8">
    <h3 id={`${id}-titre`} className="text-2xl font-semibold">
      {title}
    </h3>
    {text.map((paragraph) => (
      <p key={paragraph} className="mt-2 leading-relaxed">
        <Texte>{paragraph}</Texte>
      </p>
    ))}
    <ul className="mt-4 space-y-3">
      {pairs.map((pair, i) => (
        <li key={i} dir="rtl" className="flex items-stretch gap-2 sm:gap-3">
          {pair.map(({ fr, ...say }: DoorPhrase, j) => (
            <Fragment key={say.ar}>
              {j > 0 && <ArrowLeft size={22} aria-hidden className="shrink-0 self-center text-mango" />}
              <Phrase say={say} fr={fr} id={`${id}/${i}/${j}`} className="flex-1" />
            </Fragment>
          ))}
        </li>
      ))}
    </ul>
  </section>
)

/** Des sons sans aucun sens, et la page le dit. */
export function Essais({ drill: { title, text, items }, id }: { drill: NonNullable<LetterPage['drill']>; id: string }) {
  const { track } = useLivret()
  const { translit } = useProgress()
  const { id: playing } = useSoundState()
  return (
    <section aria-labelledby={`${id}-titre`}>
      <h3 id={`${id}-titre`} className="text-2xl font-semibold">
        <Texte>{title}</Texte>
      </h3>
      <p className="mt-2 leading-relaxed">
        <Texte>{text}</Texte>
      </p>
      <ul dir="rtl" className="mt-4 grid grid-cols-3 gap-2">
        {items.map((item) => {
          const sound = track(item, `${id}/${item.tr}`)
          return (
            <li key={item.ar}>
              <button type="button" onClick={() => void play(sound)} aria-label={item.tr} className={`w-full rounded-2xl border-2 bg-card py-1.5 text-center transition-colors ${playing === sound.id ? 'border-mango' : 'border-line hover:border-teal'}`}>
                <span className="block text-3xl">
                  <Arabic alwaysVowelled>{item.ar}</Arabic>
                </span>
                {translit && (
                  <span dir="ltr" className="block text-sm text-muted italic">
                    {item.tr}
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const DUREES = { courte: 'courte', longue: 'longue', tanwin: 'avec *n*' }

/** Ses neuf sons : trois voyelles, brèves, longues, puis avec un « n » au bout. */
function Sons({ letter, id, first }: { letter: Letter; id: string; first: boolean }) {
  const { translit } = useProgress()
  const { id: playing } = useSoundState()
  const syllables = syllablesOf(letter)
  const rows = VOWEL_GROUPS.map(({ kind }) => ({ kind, items: syllables.filter((syllable) => syllable.kind === kind).map((syllable) => ({ ...syllable, track: syllableTrack(letter, syllable) })) }))
  return (
    <section aria-labelledby={`${id}-sons`} className="mt-8">
      <h3 id={`${id}-sons`} className="text-2xl font-semibold">
        Ses neuf sons
      </h3>
      <p className="mt-2 leading-relaxed">
        <Texte>{first ? 'Les voyelles, tu les connais depuis la porte 1. Seule la lettre change : lis chaque case, puis touche-la.' : 'Lis chaque case, puis touche-la.'}</Texte>
      </p>
      <div className="mt-4 space-y-2">
        {rows.map(({ kind, items }) => (
          <div key={kind} className="flex items-center gap-2">
            <span className="w-16 shrink-0 text-sm leading-tight font-semibold text-muted">
              <Texte>{DUREES[kind]}</Texte>
            </span>
            <div className="grid flex-1 grid-cols-3 gap-2">
              {items.map(({ ar, tr, family, file, track }) => (
                <button key={file} type="button" onClick={() => void play(track)} aria-label={tr} className={`rounded-2xl border-2 bg-card py-1.5 text-center transition-colors ${playing === track.id ? 'border-mango' : 'border-line hover:border-teal'}`}>
                  <span className="block text-3xl" style={{ color: familyColor[family] }}>
                    <Arabic alwaysVowelled>{ar}</Arabic>
                  </span>
                  {translit && <span className="block text-sm font-semibold text-muted">{tr}</span>}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <RepeatBar id={id} groups={rows.map(({ items }) => items.map(({ track }) => track))} className="mt-4" />
    </section>
  )
}
