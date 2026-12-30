/**
 * Une petite sourate, le temps d'un soir. Ce qu'on sait déjà d'abord, hors du livre ; puis la basmala, à part et sans numéro, et les versets un par un ; puis la page, d'un bout à l'autre.
 * On lit, on touche, le récitateur dit la ligne entière. Le sens ne vient que si on le demande. Les mots de l'exercice sont tous des mots de tous les jours.
 * Au bas de chaque page, les cinq soirs : une sourate lue se touche, et s'écoute en entier.
 */
import { Play, Square } from 'lucide-react'
import type { ReactNode } from 'react'
import { play, stop } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import { hasFile, recite, voiceOf } from '../../data/audioManifest'
import type { DoorStory, SurahPage, Verse } from '../../data/portes'
import { useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Phrase } from '../livre/Phrase'
import { Texte } from '../livre/Texte'
import { primaryButton } from '../ui'
import { Mots } from './CarteMot'
import { Lignes, PageDuLivre, Paire, Recite, Sens } from './Mushaf'
import { Verset } from './Sourate'
import { COUVERTURES } from './tableaux'
import { LuneDuSoir } from './tableaux-16'

/** Une sourate d'un bout à l'autre, sa basmala d'abord ; `suite` : le nom de la lecture, et de la page qui la suit des yeux. */
export function useSourate({ basmala, verses }: { basmala?: Verse; verses: Verse[] }, suite: string) {
  const { track } = useLivret()
  const { series } = useSoundState()
  const sounds = [...(basmala ? [track(basmala, `${suite}/basmala`)] : []), ...verses.map((verse, i) => track(verse, `${suite}/verset-${i}`))]
  const on = series === suite
  return { on, ready: sounds.every(hasFile), voice: voiceOf(sounds[0]!)?.name, toggle: () => (on ? stop() : void play(sounds.map(recite), { series: suite })) }
}

/** Le sens de chaque verset, dans l'ordre. `basmala` : elle vient d'abord, sans numéro. */
export const SensDeLaSourate = ({ label, basmala, verses }: { label: string; basmala?: Verse; verses: Verse[] }) => (
  <Sens label={label}>
    <ol className="mx-auto max-w-xl space-y-1.5 text-left text-lg">
      {[...(basmala ? [basmala] : []), ...verses].map(({ fr, mushaf }, i) => (
        <li key={mushaf} className="flex gap-3">
          <span className="w-5 shrink-0 text-right font-display text-mango">{basmala ? i || '' : i + 1}</span>
          <span>
            <Texte>{fr}</Texte>
          </span>
        </li>
      ))}
    </ol>
  </Sens>
)

export function PetiteSourate({ page, n, band }: { page: SurahPage; /** Sa place parmi les soirs. */ n: number; band: ReactNode }) {
  const { track } = useLivret()
  const { id: playing } = useSoundState()
  const { kicker, title, image, text, pairs, words, phrases, basmala, steps, verses, whole, after, cousins, practice } = page
  const id = `lettre-${n}`
  const suite = `${id}/page`
  const Dessin = COUVERTURES[image]
  const above = track(basmala, `${id}/basmala`)
  const { on, ready, voice, toggle } = useSourate(page, suite)
  return (
    <div className="mushaf grid lg:grid-cols-2">
      <article className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <svg viewBox="0 0 800 450" aria-hidden className="block h-auto w-full rounded-2xl ring-2 ring-line">
          <Dessin />
        </svg>
        <p className="kicker mt-6">{kicker}</p>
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
        <section aria-labelledby={`${id}-mots`} className="mt-9">
          <p className="kicker">
            <Texte>{pairs.kicker}</Texte>
          </p>
          <h3 id={`${id}-mots`} className="text-2xl font-semibold md:text-3xl">
            <Texte>{pairs.title}</Texte>
          </h3>
          <p className="mt-2 leading-relaxed text-muted">
            <Texte>{pairs.text}</Texte>
          </p>
          <Mots words={words} id={`${id}/mots`} wide={words.length === 2} />
          <p className={`mt-3 grid gap-3 ${phrases.length > 1 ? 'grid-cols-2' : ''}`}>
            {phrases.map(({ fr, ...say }) => (
              <Phrase key={say.ar} say={say} fr={fr} id={`${id}/phrase/${say.ar}`} className="size-full" hidden />
            ))}
          </p>
        </section>
      </article>
      <section aria-labelledby={`${id}-versets`} className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <p className="kicker">Un verset après l’autre</p>
        <h3 id={`${id}-versets`} className="text-2xl font-semibold md:text-3xl">
          <Texte>{steps.title}</Texte>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">
          <Texte>{steps.text}</Texte>
        </p>
        <div className="mt-4">
          <Recite sound={above} on={playing === above.id} label="Écouter la basmala">
            <Lignes verse={basmala} numero={false} />
          </Recite>
          <div className="mt-2 mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1">
            <p className="text-sm text-muted">La basmala, au-dessus du verset 1.</p>
            <Sens label="Son sens">
              <Texte>{`« ${basmala.fr} »`}</Texte>
            </Sens>
          </div>
        </div>
        <ol className="space-y-3">
          {verses.map((verse, i) => (
            <Verset key={verse.mushaf} verse={verse} n={i + 1} id={`${id}/verset-${i}`} />
          ))}
        </ol>
      </section>
      <section aria-labelledby={`${id}-entiere`} className="relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2">
        <div className="mx-auto max-w-3xl">
          <h3 id={`${id}-entiere`} className="text-2xl font-semibold md:text-3xl lg:text-center">
            <Texte>{whole.title}</Texte>
          </h3>
          <p className="mt-2 mb-4 text-lg leading-relaxed lg:text-center">
            <Texte>{whole.text}</Texte>
          </p>
          <PageDuLivre surah={page} id={suite} playing={playing} />
          <p className="mt-2 text-center text-sm text-muted">{ready ? `Récité par ${voice}` : 'Sa récitation arrive bientôt.'}</p>
          {ready && (
            <p className="mt-4 text-center">
              <button type="button" onClick={toggle} className={primaryButton}>
                {on ? <Square size={18} aria-hidden fill="currentColor" /> : <Play size={18} aria-hidden fill="currentColor" />} {on ? 'Arrêter' : whole.button}
              </button>
            </p>
          )}
          <div className="mt-4 text-center">
            <SensDeLaSourate label={whole.sense} basmala={basmala} verses={verses} />
          </div>
        </div>
      </section>
      <div className="grid lg:col-span-2 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <div className="min-w-0 p-5 pt-2 sm:p-8 sm:pt-2 lg:pr-12 lg:pb-0">
          <div className="livre-recit">
            {after.map((paragraph) => (
              <p key={paragraph}>
                <Texte>{paragraph}</Texte>
              </p>
            ))}
          </div>
        </div>
        <section aria-labelledby={`${id}-cousins`} className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:row-span-2 lg:pt-2 lg:pl-12">
          <p className="kicker">Hors du livre, et dedans</p>
          <h3 id={`${id}-cousins`} className="text-2xl font-semibold md:text-3xl">
            <Texte>{cousins.title}</Texte>
          </h3>
          <p className="mt-2 leading-relaxed text-muted">
            <Texte>{cousins.text}</Texte>
          </p>
          <ul className="mt-4 space-y-4">
            {cousins.rows.map(({ say, shown, fr, verse, at, sense, text: how }, i) => (
              <Paire key={i} labels={['Tous les jours', 'Dans la sourate']} plain={{ ar: shown ?? say.ar, tr: shown ? undefined : say.tr, fr }} word={track(say, `${id}/cousin-${i}/mot`)} verse={verse} at={at} sense={sense} text={how} id={`${id}/cousin-${i}`} />
            ))}
          </ul>
        </section>
        <div className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pr-12">
          <Exercice practice={practice} id={`${id}/exercice`} />
        </div>
      </div>
      {band}
    </div>
  )
}

/** Un soir déjà lu : son nom se touche, et la sourate s'écoute en entier. Un soir qui vient attend, à l'encre pâle, et ne se touche pas. */
function Soir({ page, n, read, id }: { page: SurahPage; n: number; read: boolean; id: string }) {
  const { verses, name, title, called } = page
  const { on, ready, toggle } = useSourate(page, `${id}/soir-${n}`)
  const inside = (
    <>
      {/* Sur un petit téléphone, le nom de la sourate a besoin de sa place : il tient sur une ligne. */}
      <LuneDuSoir n={n} className="size-8 shrink-0 max-[389px]:hidden sm:size-10" />
      <span className="min-w-0 flex-1 leading-tight min-[360px]:whitespace-nowrap">
        <span className="block text-sm text-muted">{called}</span>
        <b className="block font-display text-base font-semibold sm:text-lg">{title}</b>
      </span>
    </>
  )
  if (!read || !ready)
    return (
      <li className={`flex min-h-16 items-center gap-2 px-3 py-2 sm:gap-3 ${read ? '' : 'opacity-55'}`}>
        {inside}
        <span className="shrink-0 text-sm text-muted">{verses.length} versets</span>
      </li>
    )
  return (
    <li>
      <button type="button" onClick={toggle} aria-label={on ? `Arrêter la sourate ${title}` : `Écouter la sourate ${title}`} className={`flex min-h-16 w-full items-center gap-2 rounded-2xl border-2 bg-card px-3 py-2 text-left sm:gap-3 transition-colors ${on ? 'border-mango' : 'border-line hover:border-teal'}`}>
        {inside}
        <span lang="ar" dir="rtl" className="ar shrink-0 text-lg leading-[1.8]! text-[#7a4e12] sm:text-xl night:text-sun">
          {name}
        </span>
        <span aria-hidden className={`grid size-9 shrink-0 place-items-center rounded-full ${on ? 'bg-mango text-white' : 'bg-sand text-teal-deep night:text-teal'}`}>
          {on ? <Square size={14} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
        </span>
      </button>
    </li>
  )
}

/** Au bas de chaque page : les cinq soirs, et combien de versets on a lus. `read` : le nombre de soirs passés. */
export function Soirs({ story: { letters, photos }, read, reward: { text, after }, id }: { story: DoorStory; read: number; reward: { text: string; after?: string }; id: string }) {
  const pages = letters.filter((page) => 'surah' in page)
  const count = (some: SurahPage[]) => some.reduce((sum, { verses }) => sum + verses.length, 0)
  const [lus, total] = [count(pages.slice(0, read)), count(pages)]
  const { title, open } = photos.band
  return (
    <section aria-labelledby={`${id}-soirs`} className="mushaf relative z-2 mx-3 mb-4 rounded-3xl bg-sand p-4 sm:mx-6 sm:mb-6 sm:p-6 lg:col-span-2 lg:grid lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-8">
      <div>
        <div className="flex items-end justify-between gap-4">
          <h3 id={`${id}-soirs`} className="text-2xl font-semibold">
            <Texte>{title}</Texte>
          </h3>
          {read > 0 && (
            <p className="shrink-0 font-display font-semibold text-muted">
              <b className="text-3xl leading-none text-mango">{lus}</b> versets sur {total}
            </p>
          )}
        </div>
        {read > 0 && (
          <div aria-hidden className="mt-3 h-2.5 overflow-hidden rounded-full bg-card">
            <div className="h-full rounded-full bg-mango" style={{ width: `${(lus / total) * 100}%` }} />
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
        <ol className="space-y-2">
          {pages.map((page, i) => (
            <Soir key={page.surah} page={page} n={i + 1} read={i < read} id={id} />
          ))}
        </ol>
        {read > 0 && (
          <p className="mt-2 text-center text-sm text-muted">
            <Texte>{open}</Texte>
          </p>
        )}
      </div>
    </section>
  )
}
