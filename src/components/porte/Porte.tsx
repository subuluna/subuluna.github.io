import { ArrowRight, BookOpen, Check } from 'lucide-react'
import { useCallback, useMemo, type ReactNode } from 'react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import { pageTrack, type Heard } from '../../data/audioManifest'
import { adventureOf, type Glyph } from '../../data/adventures'
import type { Chapter, Course } from '../../data/courses'
import type { Say } from '../../data/livres'
import { ALPHABET, doorStoryOf, learnedIn, lettersBefore, nameOf, nameTrack, reviewOf, showOf, wordsOf, type DoorStory, type MomentPage } from '../../data/portes'
import { missingIn } from '../../lib/encre'
import type { Silence } from '../../lib/ponts'
import { chapterHref, type Section } from '../../lib/route'
import { Arabic } from '../Arabic'
import { BlockView } from '../Lesson'
import { Carnet } from '../livre/Carnet'
import { Bequille, Livret, useLivret, type Aide, type Ressources } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Phrase } from '../livre/Phrase'
import { Portrait } from '../livre/personnages'
import { Reliure, type Page } from '../livre/Reliure'
import { Signe } from '../livre/Signe'
import { Texte } from '../livre/Texte'
import { MiniGame, type Round } from '../MiniGame'
import { Review } from '../Review'
import { ScenePlayer } from '../ScenePlayer'
import { CONTACT, funButton, ghostButton } from '../ui'
import { Alphabet } from './Alphabet'
import { Bilan } from './Bilan'
import { Cahier } from './Cahier'
import { Mots } from './CarteMot'
import { LeClavier } from './Clavier'
import { Coran } from './Coran'
import { Corde } from './Corde'
import { Dessins } from './Dessins'
import { Dictionnaire } from './Dictionnaire'
import { Ecriture } from './Ecriture'
import { Dos, Encre, lettersMissing } from './Encre'
import { Enseignes } from './Enseignes'
import { Histoire, LectureEntiere } from './Histoire'
import { Image } from './images'
import { LaDictee } from './LaDictee'
import { LaPage, Lecture, Relire } from './LaPage'
import { Lettre } from './Lettre'
import { Liaison } from './Liaison'
import { Lien } from './Lien'
import { Moment } from './Moment'
import { Pas } from './Pas'
import { PageMushaf, PremierePage } from './Mushaf'
import { PageInedite } from './PageInedite'
import { PetiteSourate, Soirs } from './PetiteSourate'
import { Photos } from './Photos'
import { Feuille, Piege } from './Piege'
import { Rive } from './Ponts'
import { Relecture } from './Relecture'
import { Sourate } from './Sourate'
import { COUVERTURES, Photo } from './tableaux'
import { FeuilleGardee, VieillePage } from './VieillePage'

export interface PorteProps {
  course: Course
  chapter: Chapter
  story: DoorStory
  /** Lien direct vers une partie de la porte. */
  section?: Section
  /** Numéro de la porte suivante. */
  next?: number
}

const OUVRIR: Partial<Record<Section, string>> = { atelier: 'lettre-1', recap: 'fin', jeu: 'defi', coran: 'coran' }
/** Quand chaque page est une sourate, il n'y a pas de page « Coran » à part : on ouvre la première. */
const ouvrir = (section: Section, pages: Page[]) => (section === 'coran' && !pages.some(({ id }) => id === 'coran') ? 'lettre-1' : OUVRIR[section])
/** L'ordre du clavier de la dictée. */
const CLAVIER = `${ALPHABET}ةى`
/** Sur un clavier, la hamza se tape déjà posée sur sa chaise. */
const CHAISES = 'أإؤئء'

const glyphOf = (say: Say): Heard => {
  if (!('ar' in say)) throw new Error('Une porte cite ses mots en toutes lettres')
  return say
}

/** Une porte de « Lire l'arabe » à lire comme un livre : couverture, lettres, photos, écriture, Coran, défi. */
export default function Porte({ course, chapter, story, section, next }: PorteProps) {
  const { n } = chapter
  const title = doorStoryOf(course.slug, n)!.title
  const lesson = section === 'lecon'
  const before = lettersBefore(n)
  /** Ce qu'on sait lire quand on a tourné ce nombre de pages. */
  const after = (pages: number) => new Set([...before, ...story.letters.slice(0, pages).map(learnedIn)])
  const known = after(story.letters.length)
  const letters = story.letters.filter((page) => 'letter' in page)
  const feuilles = feuillesDe(story)
  const soirs = story.letters.filter((page) => 'surah' in page)
  const hrefOf = (door: number) => chapterHref(course.slug, door)
  /** Les liaisons qu'on sait passer quand on a tourné ce nombre de pages. */
  const crossed = (pages: number) => new Set(story.letters.slice(0, pages).flatMap((page): Silence[] => ('bridge' in page ? [page.bridge] : [])))
  /** Les pages du muṣḥaf déjà tournées : chacune éclaire des mots de la première page du livre. */
  const opened = (pages: number) => new Set(story.letters.slice(0, pages).flatMap((page): string[] => ('mushaf' in page ? [page.mushaf] : [])))
  const start = { text: story.before?.start ?? '' }
  /** Au bas d'une feuille, ou de la page d'avant (0) : le dictionnaire et ses signets, ou la corde et ses feuilles. */
  const bas = (sheet: number, id: string, reward: MomentPage['reward'], hunt?: MomentPage['hunt']) =>
    story.hunt ? <Dictionnaire words={story.hunt.words} band={story.photos.band} found={Math.max(1, sheet)} hunt={hunt} reward={reward} id={id} place={`${n}/${sheet}`} /> : <Corde feuilles={feuilles} photos={story.photos} read={sheet} reward={reward} id={id} />
  /** Au bas de la première page : les cinq soirs qui viennent, le Coran encore fermé, le dictionnaire, la corde et ses feuilles de dos, la feuille encore blanche, les pièges de la dictée, les ponts qui manquent, ou l'encre qui pâlit. */
  const band = soirs.length ? <Soirs story={story} read={0} reward={start} id="avant" /> : story.surah ? <PremierePage surah={story.surah} reward={start} id="avant" /> : story.tale || story.hunt ? bas(0, 'avant', start) : story.page ? <Cahier page={story.page} photos={story.photos} lines={0} reward={start} id="avant" /> : story.dictation ? <Feuille photos={story.photos} dictation={story.dictation} known={0} reward={start} id="avant" /> : crossed(story.letters.length).size ? <Rive story={story.photos} known={crossed(0)} reward={start} id="avant" /> : <Dos story={story.photos} known={after(0)} reward={start} id="avant" />

  const phrases: Page = {
    id: 'photos',
    tab: story.photos.tab,
    title: story.photos.title,
    content: story.school ? <VieillePage photos={story.photos} school={story.school} door={n} /> : story.unseen ? <PageInedite photos={story.photos} page={story.unseen} hrefOf={hrefOf} /> : story.hunt ? <PageInedite photos={story.photos} page={story.hunt.page} hrefOf={hrefOf} /> : story.tale ? <Histoire photos={story.photos} tale={story.tale} feuilles={feuilles} /> : story.page ? <LaPage photos={story.photos} page={story.page} /> : story.dictation && story.keyboard ? <LaDictee photos={story.photos} dictation={story.dictation} signs={story.keyboard.signs} alif={story.writing.alif} /> : story.photos.order ? <Dessins photos={story.photos} /> : <Photos photos={story.photos} />,
  }
  const ecrire: Page = { id: 'ecrire', tab: 'Écrire', title: 'Écrire', content: <Ecriture writing={story.writing} letters={[...[...CLAVIER].filter((letter) => known.has(letter)), ...(known.has('ء') ? CHAISES : [])]} /> }
  const dictee: Page[] = story.spelling ? [{ id: 'dictee', tab: story.spelling.tab, title: story.spelling.sheet.title, content: <LaDictee photos={story.spelling.sheet} dictation={{ ...story.spelling, lines: story.spelling.parts }} signs={story.spelling.signs} alif={story.writing.alif} where={story.spelling.where} revoir={story.spelling.door ? { door: story.spelling.door, href: hrefOf(story.spelling.door) } : undefined} /> }] : []
  const pages: Page[] = [
    { id: 'couverture', tab: 'Couverture', title: 'Couverture', content: <Couverture story={story} title={title} n={n} /> },
    ...(story.before ? [{ id: 'avant', tab: 'Avant', title: story.before.title, content: <Avant before={story.before} story={story} band={band} /> }] : []),
    ...story.letters.map((page, i): Page => {
      if ('step' in page) return { id: `lettre-${i + 1}`, tab: /[\u0600-\u06FF]/.test(page.tab) ? <Arabic alwaysVowelled>{page.tab}</Arabic> : page.tab, title: `${page.called} : ${page.title}`, content: <Pas page={page} n={i + 1} story={story} /> }
      if ('bridge' in page) return { id: `lettre-${i + 1}`, tab: page.tab, title: `${page.tab} : ${page.title}`, content: <Liaison page={page} n={i + 1} photos={story.photos} known={crossed(i + 1)} /> }
      if ('link' in page) return { id: `lettre-${i + 1}`, tab: <Arabic alwaysVowelled>{page.tab}</Arabic>, title: `${page.called} : ${page.title}`, content: <Lien page={page} n={i + 1} photos={story.photos} sheet={story.page!} /> }
      if ('trap' in page) return { id: `lettre-${i + 1}`, tab: <Arabic alwaysVowelled>{page.tab}</Arabic>, title: `${page.called} : ${page.title}`, content: <Piege page={page} n={i + 1} photos={story.photos} dictation={story.dictation!} /> }
      if ('moment' in page) return { id: `lettre-${i + 1}`, tab: page.tab, title: `${page.called} : ${page.title}`, content: <Moment page={page} n={i + 1} door={n} band={bas(i + 1, `lettre-${i + 1}`, page.reward, page.hunt)} /> }
      if ('surah' in page) return { id: `lettre-${i + 1}`, tab: page.tab, title: `${page.called} : ${page.title}`, content: <PetiteSourate page={page} n={i + 1} band={<Soirs story={story} read={i + 1} reward={page.reward} id={`lettre-${i + 1}`} />} /> }
      // Un signe posé au-dessus de la ligne descend au milieu du signet.
      const signet = (shown: string) => (
        <span className={shown.startsWith('ـ') ? 'relative top-1.5 block' : undefined}>
          <Arabic alwaysVowelled>{shown}</Arabic>
        </span>
      )
      if ('mushaf' in page) return { id: `lettre-${i + 1}`, tab: /[\u0600-\u06FF]/.test(page.tab) ? <Signe taille="signet">{page.tab}</Signe> : page.tab, title: `${page.called} : ${page.title}`, content: <PageMushaf page={page} n={i + 1} surah={story.surah!} band={<PremierePage surah={story.surah!} pages={opened(i + 1)} reward={page.reward} id={`lettre-${i + 1}`} />} /> }
      const [name, shown] = [nameOf(learnedIn(page)), showOf(learnedIn(page))]
      return {
        id: `lettre-${i + 1}`,
        tab: signet(shown),
        title: 'sign' in page ? name[0]!.toUpperCase() + name.slice(1) : `La lettre ${name}`,
        content: <Lettre page={page} n={i + 1} first={i === 0} kicker={'sign' in page ? page.kicker : `Lettre ${letters.indexOf(page) + 1} sur ${letters.length}`} photos={story.photos} known={after(i + 1)} />,
      }
    }),
    ...(story.street ? [{ id: 'rue', tab: story.street.tab, title: story.street.title, content: <Enseignes street={story.street} /> }] : []),
    ...(story.surah ? [{ id: 'coran', tab: story.surah.tab, title: story.surah.title, content: <Sourate surah={story.surah} /> }] : []),
    ...(story.kept?.pages.map((page, i): Page => ({ id: `feuille-${i + 1}`, tab: page.tab, title: `${page.title} : ${page.called}`, content: <FeuilleGardee page={page} n={i + 1} door={n} /> })) ?? []),
    ...(story.dictation && story.keyboard ? [ecrire, { id: 'clavier', tab: story.keyboard.tab, title: story.keyboard.title, content: <LeClavier keyboard={story.keyboard} alif={story.writing.alif} /> }, phrases] : [phrases, ...(story.page ? [{ id: 'relire', tab: story.page.reread.tab, title: story.page.reread.title, content: <Relire photos={story.photos} page={story.page} /> }] : []), ecrire, ...dictee]),
    ...(story.reread ? [{ id: 'relire', tab: story.reread.tab, title: story.reread.title, content: <Relecture reread={story.reread} soirs={soirs} course={course.slug} chapter={n} hrefOf={hrefOf} /> }] : []),
    ...(story.alphabet ? [{ id: 'alphabet', tab: story.alphabet.tab, title: 'L’alphabet', content: <Alphabet alphabet={story.alphabet} alif={story.writing.alif} hrefOf={hrefOf} /> }] : []),
    ...(story.quran ? [{ id: 'coran', tab: 'Coran', title: 'Un mot du Coran', content: <Coran quran={story.quran} known={known} /> }] : []),
    { id: 'defi', tab: 'Défi', title: 'Le défi', content: <Defi course={course.slug} chapter={chapter} story={story} next={next} /> },
    ...(story.skills ? [{ id: 'bilan', tab: story.skills.tab, title: story.skills.title, content: <Bilan skills={story.skills} course={course.slug} chapter={n} hrefOf={hrefOf} /> }] : []),
    { id: 'fin', tab: 'Fin', title: 'La dernière page', content: <Fin story={story} n={n} known={known} next={next} href={next === undefined ? undefined : chapterHref(course.slug, next)} /> },
  ]

  /** Les lettres françaises, page après page : la couverture, la page d'avant (0), puis les feuilles, une à une. */
  const aide = (sheet: number): Aide => (!story.hunt ? (story.aide ?? 'habituelle') : sheet < story.hunt.fading.touch ? 'dessous' : sheet < story.hunt.fading.gone ? 'toucher' : 'jamais')
  const aided = pages.map((page, i): Page => ({ ...page, content: <Bequille.Provider value={aide(i - 1)}>{page.content}</Bequille.Provider> }))

  const livret = useMemo<Ressources>(() => {
    const words = wordsOf(story)
    return {
      track: (say, id) => ({ ...pageTrack(n, glyphOf(say)), id: `livre:${id}` }),
      textOf: (say) => glyphOf(say).ar,
      word: (image) => words.find((word) => word.image === image)!,
      Image,
    }
  }, [n, story])

  return (
    <Livret.Provider value={livret}>
      <Reliure course={course.slug} chapter={n} pages={aided} open={section && ouvrir(section, aided)} hidden={lesson}>
        <p className="mx-auto mt-3 max-w-3xl px-4 text-center text-sm text-muted">
          La voix du livre est une voix de synthèse. Les traductions et les explications du Coran sont une aide à la lecture, pas encore relues par une personne qualifiée. Une erreur ? Écris à{' '}
          <a href={`mailto:${CONTACT}`} className="underline underline-offset-2">
            {CONTACT}
          </a>
          .
        </p>
      </Reliure>
      <div hidden={!lesson}>
        <Bequille.Provider value={aide(Infinity)}>
          <Lecon course={course.slug} chapter={chapter} story={story} href={chapterHref(course.slug, n)} />
        </Bequille.Provider>
      </div>
    </Livret.Provider>
  )
}

/** Les feuilles d'une histoire ; aucune dans les autres portes. */
const feuillesDe = (story: DoorStory) => story.letters.filter((page) => 'moment' in page)

/** Bilâl, dont on ne voit jamais le visage, et l'âne n'ont pas de portrait, ni la mère de Karîm : un coin de leur image en tient lieu. De Ghâlib, on n'a que la casquette ; du chat, que la tête ; Rashîd et sa sœur n'existent que sur du papier ; et Jaddî a posé une fois, avec Yûsuf. */
const TETES: Partial<Record<DoorStory['cover']['people'][number]['who'], [number, number, number, number]>> = { bilal: [14, 8, 72, 72], ane: [0, -4, 62, 62], mere: [15, -2, 46, 46], ghalib: [0, 0, 100, 100], chat: [17, 2, 66, 66], rashid: [18, -2, 64, 64], fatima: [18, -2, 64, 64], grandpere: [17, 1, 46, 46] }

function Couverture({ story: { cover }, title, n }: { story: DoorStory; title: string; n: number }) {
  const Dessin = COUVERTURES[cover.image]
  return (
    <div className="grid lg:grid-cols-2">
      <div className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <svg viewBox="0 0 800 450" aria-hidden className="block h-auto w-full rounded-2xl ring-2 ring-line">
          <Dessin />
        </svg>
        <p className="kicker mt-6">Lire l’arabe · Porte {n}</p>
        <h2 className="livre-titre text-4xl! md:text-5xl!">
          <Texte>{title}</Texte>
        </h2>
        <div className="livre-recit livre-debut mt-4">
          {cover.text.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
          <blockquote className="livre-carte">
            <p>
              <Texte>{cover.letter.text}</Texte>
            </p>
            <footer>
              <Texte>{cover.letter.from}</Texte>
            </footer>
          </blockquote>
          {cover.after.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
      </div>
      <div className="min-w-0 space-y-8 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <section aria-labelledby="personnages">
          <h3 id="personnages" className="text-xl font-semibold">
            Les personnages
          </h3>
          <ul className="mt-3 space-y-3">
            {cover.people.map(({ who, name, text }) => (
              <li key={who} className="flex items-center gap-4">
                {who === 'bilal' || who === 'ane' || who === 'mere' || who === 'ghalib' || who === 'chat' || who === 'rashid' || who === 'fatima' || who === 'grandpere' ? <Image name={who} detail={TETES[who]} className="size-16 rounded-full bg-(--vignette)" /> : <Portrait who={who} className="size-16" />}
                <p className="text-lg leading-snug">
                  <b className="font-display">{name}</b> <Texte>{text}</Texte>
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="buts" className="card p-5 sm:p-6">
          <h3 id="buts" className="text-xl font-semibold">
            À la dernière page, tu sauras
          </h3>
          <Buts goals={cover.goals} className="mt-3 space-y-2.5 font-semibold" />
          <p className="mt-4 border-t-2 border-line pt-4 leading-relaxed text-muted">
            <Texte>Une seule règle dans tout le livre : lis d’abord, à voix haute ; touche ensuite, pour entendre. Une page par jour, c’est déjà bien.</Texte>
          </p>
        </section>
        <section aria-labelledby="chemin">
          <h3 id="chemin" className="text-xl font-semibold">
            {cover.ahead ? 'Le chemin qui t’attend' : 'Le chemin jusqu’ici'}
          </h3>
          <ol className="mt-3 space-y-2.5">
            {cover.path.map(({ kicker, door, phrase: { fr, ...say } }, i) => (
              <li key={kicker} className="flex items-center gap-4">
                <span className={`w-24 shrink-0 font-display leading-tight font-semibold ${i === (cover.ahead ? 0 : cover.path.length - 1) ? 'text-mango' : 'text-muted'}`}>
                  Porte {door ?? n - cover.path.length + 1 + i}
                  <span className="block text-sm">{kicker}</span>
                </span>
                <Phrase say={say} fr={fr} id={`chemin/${i}`} className="flex-1" />
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}

const Buts = ({ goals, className }: { goals: string[]; className: string }) => (
  <ul className={className}>
    {goals.map((goal) => (
      <li key={goal} className="flex gap-3">
        <Check size={20} aria-hidden strokeWidth={3} className="mt-1 shrink-0 text-garden" />
        <span>
          <Texte>{goal}</Texte>
        </span>
      </li>
    ))}
  </ul>
)

/** Les portes d'avant, relues en deux minutes ; `band` : ce qu'on lit déjà de celle-ci. */
function Avant({ before, story, band }: { before: NonNullable<DoorStory['before']>; story: DoorStory; band: ReactNode }) {
  const { title, text, words, fresh, notes, pair, practice } = before
  /** Avec une feuille par page, la phrase à relire passe à gauche, sous les mots. */
  const left = Boolean(story.tale || story.hunt || story.surah || story.kept)
  const cote = pair && (
    <section aria-labelledby="cote-a-cote">
      <h3 id="cote-a-cote" className="text-2xl font-semibold">
        <Texte>{pair.title}</Texte>
      </h3>
      <p className="mt-3 text-center">
        <Phrase say={pair.phrase} fr={pair.phrase.fr} id="avant/paire" groups={pair.groups} />
      </p>
      <p className="mt-3 leading-relaxed">
        <Texte>{pair.text}</Texte>
      </p>
    </section>
  )
  return (
    <div className="grid lg:grid-cols-2">
      <div className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">Avant de commencer</p>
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
        <p className="mt-3 leading-relaxed text-muted">
          <Texte>Lis chaque mot à voix haute. Puis touche-le : tu l’entends, et tu vois ce qu’il veut dire.</Texte>
        </p>
        <Mots words={words} id="avant" />
        {fresh && (
          <section aria-labelledby="inconnus" className="mt-9">
            <h3 id="inconnus" className="text-2xl font-semibold">
              <Texte>{fresh.title}</Texte>
            </h3>
            <p className="mt-2 leading-relaxed">
              <Texte>{fresh.text}</Texte>
            </p>
            <Mots words={fresh.words} id="avant/inconnus" />
          </section>
        )}
        {left && cote && <div className="mt-9">{cote}</div>}
      </div>
      <div className="min-w-0 space-y-10 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        {notes.map((note, i) => (
          <Carnet key={note.title} note={note} id={`avant/carnet-${i}`} className="" />
        ))}
        {!left && cote}
        <Exercice practice={practice} id="avant/exercice" />
      </div>
      {band}
    </div>
  )
}

function Defi({ course, chapter, story, next }: { course: string; chapter: Chapter; story: DoorStory; next?: number }) {
  const { track } = useLivret()
  const rounds = useMemo(
    () =>
      story.challenge.map(
        ({ ask, image, show, alone, choices, answer, explain }, i): Round => ({
          instruction: ask,
          picture: image ? <Image name={image} className="size-36 rounded-3xl bg-(--vignette)" /> : alone && <Signe>{alone}</Signe>,
          prompt: show ?? '',
          choices: choices.map(({ label, say }, j) => ({ label: label ?? say.ar, sound: track(say, `defi/${i}/${j}`) })),
          answer,
          explain,
        }),
      ),
    [story],
  )
  return (
    <div className="p-5 sm:p-8">
      <MiniGame course={course} chapter={chapter.n} content={chapter} adventure={adventureOf(course, chapter.n)} next={next} story={{ kicker: `Le défi de la porte ${chapter.n}`, title: `${rounds.length} questions, 3 étoiles`, rounds }} />
    </div>
  )
}

/** La dernière page : ce qu'on sait, une dernière trouvaille, et une phrase qui appelle la suite. Elle dit ce qui lui manque ; entière, elle s'écoute. */
function Fin({ story: { cover, end, photos }, n, known, next, href }: { story: DoorStory; n: number; known: ReadonlySet<string>; next?: number; href?: string }) {
  const { series } = useSoundState()
  const image = (
    <div className="-rotate-2 rounded-2xl bg-[#fffdf8] p-2.5 shadow-(--shadow) ring-2 ring-[#e8d6b4]">
      <Photo name={end.image} className="block aspect-4/3 w-full rounded-lg" />
    </div>
  )
  const lacks = typeof end.phrase === 'string' ? missingIn(end.phrase, known) : []
  const phrase = typeof end.phrase === 'object' ? (
    <Phrase say={end.phrase} fr={end.phrase.fr} id="fin/suite" className="py-3" hidden={end.hidden} />
  ) : (
    <button
      type="button"
      onClick={() => void play(lacks.map(nameTrack), { quiet: true, series: 'fin/manquantes' })}
      aria-label={lettersMissing(lacks.map(nameOf))}
      className={`livre-verso grid rotate-1 place-items-center px-4 text-center text-3xl ${series === 'fin/manquantes' ? 'border-mango' : 'border-line hover:border-teal'}`}
    >
      <Encre text={end.phrase} known={known} />
    </button>
  )
  return (
    <div className="grid lg:grid-cols-2">
      <section aria-labelledby="fin-titre" className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">Fin de la porte {n}</p>
        <h2 id="fin-titre" className="livre-titre">
          Avant de refermer
        </h2>
        <div className="livre-recit mt-4">
          <p>
            <Texte>{end.count}</Texte>
          </p>
        </div>
        <Buts goals={cover.goals} className="mt-4 space-y-3 text-lg font-semibold" />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {photos.items.map(({ image, fr, gloss: _gloss, caption: _caption, ...say }) => (
            <li key={image}>
              <Phrase say={say} fr={fr} id={`fin/${image}`} className="size-full" />
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="suite" className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <p className="kicker">La suite</p>
        <h2 id="suite" className="livre-titre">
          <Texte>{end.title}</Texte>
        </h2>
        <div className="livre-recit livre-debut mt-4">
          {end.text.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
        <div className={`mt-6 grid gap-4 sm:grid-cols-2 ${end.found ? 'items-center' : ''}`}>
          {image}
          {end.found ? <Phrase say={end.found.phrase} fr={end.found.phrase.fr} id="fin/trouvaille" className="py-3" hidden={end.found.hidden} /> : phrase}
        </div>
        {end.found && (
          <>
            <div className="livre-recit mt-6">
              {end.found.after.map((paragraph) => (
                <p key={paragraph}>
                  <Texte>{paragraph}</Texte>
                </p>
              ))}
            </div>
            <div className="mx-auto mt-5 max-w-sm *:min-h-28 *:w-full">{phrase}</div>
          </>
        )}
        <div className="livre-recit mt-6">
          {end.after.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
        {href && (
          <a href={href} className={`${funButton} mt-5`}>
            Ouvrir la porte {next} <ArrowRight size={18} aria-hidden />
          </a>
        )}
      </section>
    </div>
  )
}

/** Le second onglet : la scène racontée, ou la page entière quand la porte n'a pas d'ancienne leçon, les règles au calme, et de quoi se tester. */
function Lecon({ course, chapter, story, href }: { course: string; chapter: Chapter; story: DoorStory; href: string }) {
  const review = useMemo(() => reviewOf(story), [story])
  // Sans lettres françaises, une carte ne sait plus comment se lit son mot : la page le lui redit.
  const say = useCallback((item: Glyph) => pageTrack(chapter.n, story.hunt || story.aide ? (wordsOf(story).find(({ ar }) => ar === item.ar)?.say ?? item) : item), [chapter.n, story])
  const adventure = adventureOf(course, chapter.n)
  const texte = story.tale?.text ?? story.hunt?.text ?? story.school?.text ?? story.kept?.text
  return (
    <article className="card mt-6 p-5 md:p-10">
      <div className="mx-auto max-w-3xl space-y-6 leading-[1.8]">
        <p className="rounded-2xl bg-sand p-5 text-lg">
          <Texte>{adventure || story.page || texte ? `Le livre suffit pour lire. Ici, tu retrouves ${adventure ? 'la scène de la porte, racontée à voix haute' : story.tale ? 'l’histoire entière, lue à voix haute' : story.hunt ? 'les quatre feuilles, lues à voix haute' : story.school ? 'la page du vieux livre, lue à voix haute' : story.kept ? 'les deux feuilles de l’enveloppe, lues à voix haute' : 'la page entière, lue à voix haute'}, puis les règles, posées calmement, une par une.` : 'Le livre suffit pour apprendre. Ici, tu retrouves seulement les règles, posées calmement, une par une.'}</Texte>
        </p>
        {adventure ? <ScenePlayer course={course} adventure={adventure} /> : texte ? <LectureEntiere text={texte} feuilles={story.school ? [story.school] : (story.kept?.pages ?? feuillesDe(story))} id="lecon/page" /> : story.page && <Lecture photos={story.photos} page={story.page} id="lecon/page" />}
        {story.lesson.map((part) => (
          <section key={part.title} className="space-y-4">
            <h2 className="pt-4 text-2xl font-semibold md:text-3xl">
              <Texte>{part.title}</Texte>
            </h2>
            {part.blocks.map((block, i) =>
              block.type === 'p' ? (
                <p key={i}>
                  <Texte>{block.text}</Texte>
                </p>
              ) : block.type === 'ul' ? (
                <ul key={i} className="list-disc space-y-2 pl-6 marker:text-mango">
                  {block.items.map((item) => (
                    <li key={item} className="pl-1">
                      <Texte>{item}</Texte>
                    </li>
                  ))}
                </ul>
              ) : (
                <BlockView key={i} block={block} />
              ),
            )}
          </section>
        ))}
        <Review course={course} chapter={chapter.n} content={review} door={say} />
        <p className="text-center">
          <a href={href} className={ghostButton}>
            <BookOpen size={18} aria-hidden /> Revenir au livre
          </a>
        </p>
      </div>
    </article>
  )
}
