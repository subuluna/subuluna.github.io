/**
 * Les pages qui ouvrent un Coran imprimé : ses signes, un par un, et au bas de chacune la première page du livre, dont les mots s'éclairent.
 * Un verset touché est toujours récité en entier, par son récitateur. Son texte s'affiche tel que sa source l'écrit, avec tous ses signes, quel que soit le réglage des voyelles ;
 * aucune lettre française ne vient dessous, et son sens ne vient que si on le demande.
 */
import { Eye, Volume2 } from 'lucide-react'
import { Fragment, useState, type ReactNode } from 'react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import { hasFile, recite, voiceOf, type AudioTrack } from '../../data/audioManifest'
import type { DoorSurah, MushafPage, StopSign, Twin, Verse } from '../../data/portes'
import { chiffres, motsDe, numeroDe, rond, seLit } from '../../lib/mushaf'
import { Arabic } from '../Arabic'
import { Bouche, Carnet } from '../livre/Carnet'
import { useLettres, useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Signe } from '../livre/Signe'
import { Texte } from '../livre/Texte'
import { Mots } from './CarteMot'
import { Repere } from './Lettre'
import { LivreFerme } from './tableaux-15'
import './mushaf.css'

const BANDE = 'relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2'

/** Un verset touché. */
export const reciter = (sound: AudioTrack) => {
  if (hasFile(sound)) void play(recite(sound))
}

/** Un signe d'arrêt, et l'espace qui le porte. */
const ARRET = / [\u06D6-\u06DB]$/

/** Les mots d'un verset, chacun d'une seule pièce, et le rond de son numéro qui ne quitte pas le dernier. `at` : ceux qu'on regarde. `pages` : ce qu'on sait lire ; le reste attend, à l'encre pâle. */
export const Lignes = ({ verse, at = [], pages, numero = true }: { verse: Verse; at?: number[]; pages?: ReadonlySet<string>; numero?: boolean }) => {
  const mots = motsDe(verse.mushaf)
  return mots.map((mot, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="whitespace-nowrap">
        <span className={at.includes(i) ? 'rounded-lg border-b-[3px] border-mango bg-mango/20 px-0.5' : pages && !seLit(mot, pages) ? 'encre-pale' : undefined}>{mot.replace(ARRET, '')}</span>
        {ARRET.test(mot) && <span className="text-[#c2410c]">{mot.match(ARRET)![0]}</span>}
        {numero && i === mots.length - 1 && <Rond n={numeroDe(verse.recited)} />}
      </span>
    </Fragment>
  ))
}

/** Le rond au bout d'un verset, et son numéro dedans. */
export const Rond = ({ n }: { n: number }) => <span className="mr-1.5 text-[0.82em] text-[#0b7a79]">{rond(n)}</span>

/** Demander le sens : tant qu'on ne l'a pas touché, rien ne le montre. */
export function Sens({ children, label = 'Le sens du verset' }: { children: ReactNode; label?: string }) {
  const [told, setTold] = useState(false)
  if (told) return <div className="pop leading-relaxed font-semibold">{children}</div>
  return (
    <button type="button" onClick={() => setTold(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line bg-card px-4 font-display font-semibold transition-colors hover:border-teal">
      <Eye size={17} aria-hidden /> {label}
    </button>
  )
}

/** Un verset entier : on le touche, le récitateur le dit. `at` : les mots qu'on y cherche. */
export function Ayah({ verse, at, id }: { verse: Verse; at?: number[]; id: string }) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  const sound = track(verse, id)
  const on = playing === sound.id
  return (
    <figure className="mt-3">
      <Recite sound={sound} on={on} label={`Écouter le verset : ${verse.source}`} arrets={/[\u06D6-\u06DB]/.test(verse.mushaf)}>
        <Lignes verse={verse} at={at} />
      </Recite>
      <figcaption className="mt-2 text-center text-sm text-muted">
        {verse.source}
        {hasFile(sound) ? <span className="block">Récité par {voiceOf(sound)?.name}</span> : <span className="block">Sa récitation arrive bientôt.</span>}
      </figcaption>
      <div className="mt-2 text-center">
        <Sens>
          <Texte>{`« ${verse.fr} »`}</Texte>
        </Sens>
      </div>
    </figure>
  )
}

/** Tant que sa récitation manque, un verset se lit sans se toucher : la voix de secours ne récite pas. */
export function Recite({ sound, on, label, arrets, children }: { sound: AudioTrack; on: boolean; label: string; arrets?: boolean; children: ReactNode }) {
  const box = 'livre-page block w-full px-3! pt-2! pb-3! text-center sm:px-5!'
  // Les signes d'arrêt montent haut : entre deux lignes, il leur faut de la place.
  const line = (
    <span lang="ar" dir="rtl" className={`ar block text-[1.7rem] sm:text-3xl ${arrets ? 'leading-[2.75]!' : 'leading-[2.2]!'}`}>
      {children}
    </span>
  )
  if (!hasFile(sound)) return <div className={box}>{line}</div>
  return (
    <button type="button" onClick={() => reciter(sound)} aria-label={label} className={`${box} transition-colors ${on ? 'border-mango!' : 'hover:border-teal!'}`}>
      <Volume2 size={19} aria-hidden className={`ml-auto ${on ? 'twinkle text-mango' : 'text-[#0b7a79]'}`} />
      {line}
    </button>
  )
}

interface Carte {
  label: string
  ar: string
  /** Sa lecture en lettres françaises, une fois touché ; rien pour un mot du Coran. */
  tr?: string
  sound: AudioTrack
  onTouch: () => void
  /** Son sens, une fois touché. */
  fr?: string
  mushaf?: boolean
}

/** Les lettres d'un mot, petits alifs compris : c'est elles qui prennent de la place. */
const lettres = (ar: string) => ar.replace(/[\u0640\u064B-\u065F\u06D6-\u06ED]/g, '').length

export function CarteEcriture({ label, ar, tr, sound, onTouch, fr, mushaf = false }: Carte) {
  const { latin } = useLettres()
  const { id: playing } = useSoundState()
  const on = playing === sound.id
  return (
    <button type="button" onClick={onTouch} className={`flex size-full flex-col items-center justify-start rounded-2xl border-2 px-1.5 pt-2 pb-2.5 text-center transition-colors ${mushaf ? 'bg-sun/10' : 'bg-card'} ${on ? 'border-mango' : mushaf ? 'border-sun/50 hover:border-sun' : 'border-line hover:border-teal'}`}>
      <span className="font-display text-sm leading-tight font-semibold text-muted">{label}</span>
      {/* Un mot long tient dans sa carte, même sur le plus petit téléphone ; un mot très long y est un peu plus petit. */}
      <span className={`mt-2 ${lettres(ar) < 8 ? 'text-[1.6rem] min-[350px]:text-3xl min-[385px]:text-4xl' : 'text-[1.45rem] min-[350px]:text-[1.7rem] min-[385px]:text-[2rem] sm:text-4xl'}`}>
        <Arabic alwaysVowelled className="leading-[2]!">
          {ar}
        </Arabic>
      </span>
      {fr ? (
        <span className="leading-snug">
          {tr && latin(true) && <i className="block text-sm text-muted">{tr}</i>}
          <b className="font-semibold">
            <Texte>{fr}</Texte>
          </b>
        </span>
      ) : (
        <span className="text-sm text-muted">Lis, puis touche</span>
      )}
    </button>
  )
}

/** Deux cartes côte à côte, ce qu'il faut y regarder, et le verset entier dès qu'on touche son mot. `word` : le son de la première carte ; sans lui, elle fait entendre le verset, elle aussi. */
export function Paire({ labels, plain, word, verse, at, sense, text, id }: { labels: [plain: string, mushaf: string]; plain: { ar: string; tr?: string; fr: string }; word?: AudioTrack; verse: Verse; at: number; /** Le sens du mot du verset. */ sense: string; text: string; id: string }) {
  const { track } = useLivret()
  const [seen, setSeen] = useState(false)
  const [open, setOpen] = useState(false)
  const recited = track(verse, `${id}/verset`)
  const unfold = () => {
    setOpen(true)
    reciter(recited)
  }
  return (
    <li className="rounded-3xl bg-sand p-3 sm:p-4">
      <div className="grid grid-cols-2 gap-3">
        <CarteEcriture
          label={labels[0]}
          ar={plain.ar}
          tr={plain.tr}
          fr={seen || (!word && open) ? plain.fr : undefined}
          sound={word ?? recited}
          onTouch={() => {
            setSeen(true)
            if (word) void play(word)
            else unfold()
          }}
        />
        <CarteEcriture label={labels[1]} ar={motsDe(verse.mushaf)[at]!} fr={open ? sense : undefined} sound={recited} onTouch={unfold} mushaf />
      </div>
      <p className="mt-3 px-1 leading-relaxed">
        <Texte>{text}</Texte>
      </p>
      {open && <Ayah verse={verse} at={[at]} id={`${id}/verset`} />}
    </li>
  )
}

function Jumeaux({ twins: { title, text, rows }, id }: { twins: NonNullable<MushafPage['twins']>; id: string }) {
  const { track } = useLivret()
  return (
    <section aria-labelledby={`${id}-jumeaux`}>
      <p className="kicker">Le même mot, deux écritures</p>
      <h3 id={`${id}-jumeaux`} className="text-2xl font-semibold md:text-3xl">
        <Texte>{title}</Texte>
      </h3>
      {text.map((paragraph) => (
        <p key={paragraph} className="mt-2 leading-relaxed text-muted">
          <Texte>{paragraph}</Texte>
        </p>
      ))}
      <ul className="mt-4 space-y-4">
        {rows.map(({ word, verse, at, fr, text: how }: Twin, i) => (
          <Paire key={i} labels={['Tous les jours', 'Dans le muṣḥaf']} plain={{ ar: word?.ar ?? motsDe(verse.ar)[at]!, tr: word?.tr, fr }} word={word && track(word, `${id}/jumeau-${i}/mot`)} verse={verse} at={at} sense={fr} text={how} id={`${id}/jumeau-${i}`} />
        ))}
      </ul>
    </section>
  )
}

/** Le nom de la sourate, dans son cadre : il se lit, il ne se touche pas. */
export const Cartouche = ({ name }: { name: string }) => (
  <p lang="ar" dir="rtl" className="ar rounded-md border-4 border-double border-[#c9a24b] bg-[#f5ead0] px-3 text-center text-2xl leading-[2.1]! text-[#5b4316]">
    {name}
  </p>
)

/** Le haut de la première page, et ce qu'on y voit. Les numéros qui y mènent sont ceux de la liste. */
function Guide({ guide: { title, text, verses, parts, digits }, name, id }: { guide: NonNullable<MushafPage['guide']>; name: string; id: string }) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  const Rang = ({ n }: { n: number }) => <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mango font-display text-base font-semibold text-white">{n}</span>
  return (
    <section aria-labelledby={`${id}-guide`}>
      <p className="kicker">En haut de la page</p>
      <h3 id={`${id}-guide`} className="text-2xl font-semibold md:text-3xl">
        <Texte>{title}</Texte>
      </h3>
      <p className="mt-2 leading-relaxed text-muted">
        <Texte>{text}</Texte>
      </p>
      <div className="mt-4 flex items-center gap-2">
        <Rang n={1} />
        <div className="min-w-0 flex-1">
          <Cartouche name={name} />
        </div>
      </div>
      {verses.map((verse, i) => {
        const sound = track(verse, `${id}/guide-${i}`)
        return (
          <div key={verse.mushaf} className="mt-3 flex items-center gap-2">
            <Rang n={i + 2} />
            <div className="min-w-0 flex-1">
              <Recite sound={sound} on={playing === sound.id} label={`Écouter le verset ${numeroDe(verse.recited)}`}>
                <Lignes verse={verse} />
              </Recite>
            </div>
          </div>
        )
      })}
      <ol className="mt-5 space-y-3">
        {parts.map((part, i) => (
          <li key={part.title} className="flex gap-3">
            <Rang n={i + 1} />
            <p className="leading-relaxed">
              <b className="font-display">
                <Texte>{part.title}</Texte>
              </b>{' '}
              <Texte>{part.text}</Texte>
            </p>
          </li>
        ))}
      </ol>
      <h4 className="mt-7 text-xl font-semibold">
        <Texte>{digits.title}</Texte>
      </h4>
      <p className="mt-1 leading-relaxed text-muted">
        <Texte>{digits.text}</Texte>
      </p>
      <table className="mt-3 w-full text-center">
        <tbody>
          <tr className="border-b-2 border-line text-3xl">
            {Array.from({ length: 7 }, (_, i) => (
              <td key={i} className="pb-1">
                <Arabic alwaysVowelled>{chiffres(i + 1)}</Arabic>
              </td>
            ))}
          </tr>
          <tr className="font-display text-lg font-semibold text-muted">
            {Array.from({ length: 7 }, (_, i) => (
              <td key={i} className="pt-1">
                {i + 1}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </section>
  )
}

function Arrets({ stops: { title, text, rows, examples }, id }: { stops: NonNullable<MushafPage['stops']>; id: string }) {
  return (
    <section aria-labelledby={`${id}-arrets`}>
      <p className="kicker">Au-dessus de la ligne</p>
      <h3 id={`${id}-arrets`} className="text-2xl font-semibold md:text-3xl">
        <Texte>{title}</Texte>
      </h3>
      {text.map((paragraph) => (
        <p key={paragraph} className="mt-2 leading-relaxed text-muted">
          <Texte>{paragraph}</Texte>
        </p>
      ))}
      <ul className="mt-4 divide-y-2 divide-line">
        {rows.map((row: StopSign) => (
          <li key={row.sign} className="flex items-center gap-4 py-3">
            <Signe taille="petit">{row.sign}</Signe>
            <p className="min-w-0 leading-snug">
              <b className="block font-display text-lg font-semibold">
                <Texte>{row.title}</Texte>
              </b>
              <Texte>{row.text}</Texte>
              <span className="block text-sm text-muted">
                <Texte>{row.letter}</Texte>
              </span>
            </p>
          </li>
        ))}
      </ul>
      {examples.map((example, i) => (
        <div key={example.title} className="mt-6">
          <h4 className="text-xl font-semibold">
            <Texte>{example.title}</Texte>
          </h4>
          <p className="mt-1 leading-relaxed">
            <Texte>{example.text}</Texte>
          </p>
          <Ayah verse={example.verse} at={example.at} id={`${id}/exemple-${i}`} />
        </div>
      ))}
    </section>
  )
}

/** La page d'un signe : ce que Jaddî montre, un dessin pour s'en souvenir, le même mot dans ses deux écritures, puis des mots et des questions. Jamais un verset à corriger. */
export function PageMushaf({ page, n, surah, band }: { page: MushafPage; /** Sa place parmi les pages. */ n: number; surah: DoorSurah; band: ReactNode }) {
  const { track } = useLivret()
  const id = `lettre-${n}`
  const { kicker, title, text, memo, model, mouth, guide, twins, stops, pairs, words, notes, practice } = page
  return (
    <div className="mushaf grid lg:grid-cols-2">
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
        <Repere memo={memo} sound={track(model, `${id}/repere`)} label={`Écouter : ${model.ar}`} arabe />
        <div className="mt-5">
          <Bouche>{mouth}</Bouche>
        </div>
        <div className="mt-10 space-y-10">
          {notes.map((note, i) => (
            <Carnet key={note.title} note={note} id={`${id}/carnet-${i}`} className="" />
          ))}
        </div>
      </article>
      <div className="min-w-0 space-y-10 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        {guide && <Guide guide={guide} name={surah.name} id={id} />}
        {twins && <Jumeaux twins={twins} id={id} />}
        {stops && <Arrets stops={stops} id={id} />}
        <section aria-labelledby={`${id}-mots`}>
          <p className="kicker">
            <Texte>{pairs.kicker}</Texte>
          </p>
          <h3 id={`${id}-mots`} className="text-2xl font-semibold md:text-3xl">
            <Texte>{pairs.title}</Texte>
          </h3>
          {pairs.text && (
            <p className="mt-2 leading-relaxed text-muted">
              <Texte>{pairs.text}</Texte>
            </p>
          )}
          <Mots words={words} id={id} wide={words.some(({ ar }) => ar.includes(' '))} />
        </section>
        <Exercice practice={practice} id={`${id}/exercice`} />
      </div>
      {band}
    </div>
  )
}

/** Une page du livre : le nom de la sourate dans son cadre, la basmala au-dessus du verset 1 quand elle n'est pas l'un d'eux, puis les versets à la suite. Une ligne touchée est récitée. */
export function PageDuLivre({ surah: { name, basmala, verses }, id, pages, playing }: { surah: { name: string; basmala?: Verse; verses: Verse[] }; id: string; pages?: ReadonlySet<string>; /** Ce qu'on entend. */ playing?: string | null }) {
  const { track } = useLivret()
  const touchable = (verse: Verse, sound: AudioTrack, label: string, lignes: ReactNode) => {
    if (!hasFile(sound)) return <Fragment key={verse.mushaf}>{lignes} </Fragment>
    const say = () => reciter(sound)
    return (
      <Fragment key={verse.mushaf}>
        <span
          role="button"
          tabIndex={0}
          aria-label={label}
          onClick={say}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return
            event.preventDefault()
            say()
          }}
          className={`cursor-pointer rounded-lg box-decoration-clone py-1.5 transition-colors ${playing === sound.id ? 'bg-mango/25' : 'hover:bg-[#f7ead0]'}`}
        >
          {lignes}
        </span>{' '}
      </Fragment>
    )
  }
  return (
    <div className="livre-page px-3! pt-3! pb-4! sm:px-6!">
      <Cartouche name={name} />
      {basmala && (
        <p lang="ar" dir="rtl" className="ar mt-2 text-center text-2xl leading-[2.35]! sm:text-3xl sm:leading-[2.35]!">
          {touchable(basmala, track(basmala, `${id}/basmala`), 'La basmala', <Lignes verse={basmala} numero={false} />)}
        </p>
      )}
      <p lang="ar" dir="rtl" className={`ar ${basmala ? '' : 'mt-3 '}text-center text-2xl leading-[2.35]! sm:text-3xl sm:leading-[2.35]!`}>
        {verses.map((verse, i) => touchable(verse, track(verse, `${id}/verset-${i}`), `Verset ${i + 1}`, <Lignes verse={verse} pages={pages} />))}
      </p>
    </div>
  )
}

/** Au bas de chaque page : les mots de la première page qu'on sait lire maintenant. `pages` : celles qu'on a tournées ; rien tant que le livre est fermé. */
export function PremierePage({ surah, pages, reward: { text, after }, id }: { surah: DoorSurah; pages?: ReadonlySet<string>; reward: { text: string; after?: string }; id: string }) {
  const { id: playing } = useSoundState()
  const { band } = surah
  const mots = surah.verses.flatMap(({ mushaf }) => motsDe(mushaf))
  const lus = pages ? mots.filter((mot) => seLit(mot, pages)).length : 0
  return (
    <section aria-labelledby={`${id}-page`} className={`${BANDE} lg:grid lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-8`}>
      <div>
        <div className="flex items-end justify-between gap-4">
          <h3 id={`${id}-page`} className="text-2xl font-semibold">
            <Texte>{pages ? band.title : band.closed}</Texte>
          </h3>
          {pages && (
            <p className="shrink-0 font-display font-semibold text-muted">
              <b className="text-3xl leading-none text-mango">{lus}</b> mots sur {mots.length}
            </p>
          )}
        </div>
        {pages && (
          <div aria-hidden className="mt-3 h-2.5 overflow-hidden rounded-full bg-card">
            <div className="h-full rounded-full bg-mango" style={{ width: `${(lus / mots.length) * 100}%` }} />
          </div>
        )}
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
        {pages ? (
          <>
            <PageDuLivre surah={surah} id={`${id}/page`} pages={pages} playing={playing} />
            <p className="mt-2 text-center text-sm text-muted">
              <Texte>{band.open}</Texte>
            </p>
          </>
        ) : (
          <svg viewBox="0 0 320 200" aria-hidden className="mx-auto block w-full max-w-sm">
            <LivreFerme />
          </svg>
        )}
      </div>
    </section>
  )
}
