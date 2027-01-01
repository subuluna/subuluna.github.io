import { ArrowRight, BookOpen, Check, Luggage } from 'lucide-react'
import { useMemo } from 'react'
import type { Chapter, Course } from '../../data/courses'
import { readSay, sayTrack, storyBookOf, storyOf, type Story } from '../../data/livres'
import { chapterHref, type Section } from '../../lib/route'
import { BlockView } from '../Lesson'
import { MiniGame, type Round } from '../MiniGame'
import { funButton, ghostButton } from '../ui'
import { Livret, useLivret, type Ressources } from './contexte'
import { Illustration } from './decors'
import { Ecrire } from './Ecrire'
import { Image, type ImageName } from './images'
import { Mots } from './Mots'
import { Phrase } from './Phrase'
import { Portrait } from './personnages'
import { NOMS, Recit } from './Recit'
import { Reliure, type Page } from './Reliure'
import { Texte } from './Texte'
import { Verset } from './Verset'

export interface LivreProps {
  course: Course
  chapter: Chapter
  story: Story
  /** Lien direct vers une partie du chapitre. */
  section?: Section
  /** Numéro du chapitre suivant. */
  next?: number
}

const OUVRIR: Partial<Record<Section, string>> = { atelier: 'scene-1', recap: 'mots', jeu: 'defi', coran: 'fin' }

/** Un chapitre à lire comme un livre : couverture, scènes, mots, écriture, défi, dernière page. */
export default function Livre({ course, chapter, story, section, next }: LivreProps) {
  const book = storyBookOf(course.slug)!
  const title = storyOf(course.slug, chapter.n)!.title
  const part = book.parts.findIndex(({ from, to }) => chapter.n >= from && chapter.n <= to)
  const lesson = section === 'lecon'

  const pages: Page[] = [
    { id: 'couverture', tab: 'Couverture', title: 'Couverture', content: <Couverture story={story} title={title} book={book.title} parts={book.parts} part={part} /> },
    ...story.scenes.map((scene, i): Page => ({ id: `scene-${i + 1}`, tab: String(i + 1), title: `Scène ${i + 1} : ${scene.title}`, content: <Recit scene={scene} n={i + 1} /> })),
    { id: 'mots', tab: 'Mots', title: 'Les mots du chapitre', content: <Mots story={story} /> },
    { id: 'ecrire', tab: 'Écrire', title: 'Écris, à la main', content: <Ecrire writing={story.writing} /> },
    { id: 'defi', tab: 'Défi', title: 'Le défi', content: <Defi course={course.slug} chapter={chapter} story={story} /> },
    { id: 'fin', tab: 'Fin', title: 'La dernière page', content: <Fin story={story} n={chapter.n} href={next === undefined ? undefined : chapterHref(course.slug, next)} next={next} soon={next === undefined && course.total !== undefined} /> },
  ]

  const livret = useMemo<Ressources>(() => {
    const words = story.words.flatMap(({ items }) => items)
    return {
      track: (say, id) => sayTrack(chapter, story, book.cuts, say, id),
      textOf: (say) => readSay(chapter, story, say).ar,
      word: (image) => words.find((word) => word.image === image)!,
      Image: ({ name, ...rest }) => <Image name={name as ImageName} {...rest} />,
    }
  }, [chapter, story, book])
  return (
    <Livret.Provider value={livret}>
      <Reliure course={course.slug} chapter={chapter.n} pages={pages} open={section && OUVRIR[section]} hidden={lesson}>
        <p className="mt-3 px-4 text-center text-sm text-muted">Une seule voix lit tous les personnages, comme dans un livre lu.</p>
      </Reliure>
      <div hidden={!lesson}>
        <Grammaire story={story} href={chapterHref(course.slug, chapter.n)} />
      </div>
    </Livret.Provider>
  )
}

function Couverture({ story, title, book, parts, part }: { story: Story; title: string; book: string; parts: { title: string }[]; part: number }) {
  const { decor, text, people, goals } = story.cover
  const words = story.words.reduce((sum, { items }) => sum + items.length, 0)
  return (
    <div className="grid lg:grid-cols-2">
      <div className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <Illustration decor={decor} className="block h-auto w-full rounded-2xl ring-2 ring-line" />
        <p className="kicker mt-6">
          {book}
          {parts[part] && ` · ${parts[part].title}`}
        </p>
        <h2 className="livre-titre text-4xl! md:text-5xl!">
          <Texte>{title}</Texte>
        </h2>
        <div className="livre-recit livre-debut mt-4">
          {text.map((paragraph) => (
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
            {people.map(({ who, text: line }) => (
              <li key={who} className="flex items-center gap-4">
                <Portrait who={who} className="size-16" />
                <p className="text-lg leading-snug">
                  <b className="font-display">{NOMS[who]}</b> <Texte>{line}</Texte>
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="buts" className="card p-5 sm:p-6">
          <h3 id="buts" className="text-xl font-semibold">
            À la fin de ce chapitre, tu sauras
          </h3>
          <ul className="mt-3 space-y-2.5 font-semibold">
            {goals.map((goal) => (
              <li key={goal} className="flex gap-3">
                <Check size={20} aria-hidden strokeWidth={3} className="mt-1 shrink-0 text-garden" />
                <span>
                  <Texte>{goal}</Texte>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-3 border-t-2 border-line pt-4 text-muted">
            <Luggage size={22} aria-hidden className="shrink-0 text-mango" />
            <span>
              À mettre dans ta valise : <b className="text-ink">{words} noms</b> et <b className="text-ink">{story.small.length} petits mots</b>, une poignée par scène. Lire une scène par jour, c’est déjà bien.
            </span>
          </p>
        </section>
        <section aria-labelledby="voyage">
          <h3 id="voyage" className="text-xl font-semibold">
            Le voyage, en {parts.length} parties
          </h3>
          <ol className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {parts.map(({ title: name }, i) => (
              <li key={name} aria-current={i === part ? 'step' : undefined} className={`rounded-2xl border-2 px-3.5 py-2.5 ${i === part ? 'border-mango bg-mango/10' : 'border-line'}`}>
                <span className={`font-display text-sm font-semibold ${i === part ? 'text-mango' : 'text-muted'}`}>{i === part ? `${i + 1} · Tu es ici` : i + 1}</span>
                <span className="block leading-snug font-semibold">{name}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}

function Defi({ course, chapter, story }: { course: string; chapter: Chapter; story: Story }) {
  const { track, textOf } = useLivret()
  const host = story.host ?? 'Ibrâhîm'
  const rounds = useMemo(
    () =>
      story.challenge.map(
        (round, i): Round => ({
          instruction: round.ask,
          picture: round.image && <Image name={round.image} className="size-32 rounded-3xl bg-(--vignette)" />,
          prompt: round.say ? textOf(round.say) : '',
          choices: round.choices.map((choice, j) => ({ label: textOf(choice.say), sound: track(choice.say, `defi/${i}/${j}`) })),
          answer: round.answer,
          explain: round.explain.replaceAll('*', ''),
        }),
      ),
    [story],
  )
  return (
    <div className="p-5 sm:p-8">
      <MiniGame course={course} chapter={chapter.n} content={chapter} story={{ kicker: `Le défi ${/^[AEIOUÂÎÛ]/.test(host) ? 'd’' : 'de '}${host}`, title: `${rounds.length} questions, 3 étoiles`, rounds, picture: <Illustration decor={story.cover.decor} className="block size-full min-h-56 object-cover" /> }} />
    </div>
  )
}

function Fin({ story, n, next, href, soon }: { story: Story; n: number; next?: number; href?: string; soon: boolean }) {
  const { verse } = story
  const words = story.words.reduce((sum, { items }) => sum + items.length, story.small.length)
  return (
    <div className="grid lg:grid-cols-2">
      <section aria-labelledby="fin-titre" className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">Fin du chapitre {n}</p>
        <h2 id="fin-titre" className="livre-titre">
          Avant de refermer
        </h2>
        <div className="livre-recit mt-4">
          <p>
            <Texte>Cette histoire, tu peux maintenant la raconter à ton tour. Tu sais :</Texte>
          </p>
        </div>
        <ul className="mt-4 space-y-3 text-lg font-semibold">
          {story.cover.goals.map((goal) => (
            <li key={goal} className="flex gap-3">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-garden/15 text-garden">
                <Check size={18} aria-hidden strokeWidth={3.5} />
              </span>
              <span>
                <Texte>{goal}</Texte>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex items-center gap-4 rounded-3xl bg-mango/10 p-5 text-lg">
          <Luggage size={34} aria-hidden className="shrink-0 text-mango" />
          <span>
            Dans ta valise : <b>{words} mots</b>. Garde-la près de toi : les prochains chapitres l’ouvriront souvent.
          </span>
        </p>
        <div className="livre-recit mt-6">
          <p>
            <b>La suite.</b> <Texte>{story.next}</Texte>
          </p>
        </div>
        {href && (
          <a href={href} className={`${funButton} mt-5`}>
            Ouvrir le chapitre {next} <ArrowRight size={18} aria-hidden />
          </a>
        )}
        {soon && <p className="mt-5 font-display text-lg font-semibold text-mango">Le chapitre {n + 1} arrive bientôt.</p>}
      </section>
      {verse && (
        <section aria-labelledby="verset-titre" className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
          <p className="kicker">Une ligne du Coran</p>
          <h2 id="verset-titre" className="livre-titre">
            {verse.title ?? 'Tu la comprends déjà'}
          </h2>
          <Illustration decor={verse.decor} className="mt-4 block h-auto w-full rounded-2xl ring-2 ring-line" />
          <div className="livre-recit mt-5">
            <p>
              <Texte>{verse.before}</Texte>
            </p>
          </div>
          <Verset verse={verse} />
          <div className="livre-recit mt-5">
            <p>
              <Texte>{verse.after}</Texte>
            </p>
          </div>
        </section>
      )}
    </div>
  )
}

/** Le second onglet : la règle, posée calmement, pour qui veut tout comprendre. */
function Grammaire({ story, href }: { story: Story; href: string }) {
  return (
    <article className="card mt-6 p-6 md:p-10">
      <div className="mx-auto max-w-3xl space-y-6 leading-[1.8]">
        <p className="rounded-2xl bg-sand p-5 text-lg">
          <Texte>L’histoire suffit pour parler. Cette page est pour les curieux : la règle, posée calmement, et les mots que les grammairiens emploient.</Texte>
        </p>
        {story.grammar.map((part) => (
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
        <section aria-labelledby="termes" className="space-y-4">
          <h2 id="termes" className="pt-4 text-2xl font-semibold md:text-3xl">
            Les mots de la grammaire
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {story.terms.map(({ fr, ...term }) => (
              <li key={term.ar}>
                <Phrase say={term} fr={fr} id={`terme/${term.tr}`} className="h-full w-full" />
              </li>
            ))}
          </ul>
        </section>
        <p className="text-center">
          <a href={href} className={ghostButton}>
            <BookOpen size={18} aria-hidden /> Revenir à l’histoire
          </a>
        </p>
      </div>
    </article>
  )
}
