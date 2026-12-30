/** Un texte gardé tel quel sur sa feuille : une page d'un vieux livre d'école, ou une feuille venue de Médine. Les mots qu'on ne devine pas, ses dessins, ses phrases qu'on touche une par une, et à côté, les mots cousins. Un mot ordinaire dit sa phrase, un mot du Coran dit son verset. */
import { useState, type ReactNode } from 'react'
import { play } from '../../audio/soundEngine'
import type { DoorSchool, DoorStory, KeptPage } from '../../data/portes'
import { Carnet } from '../livre/Carnet'
import { useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Texte } from '../livre/Texte'
import { Mots } from './CarteMot'
import { Feuille } from './Moment'
import { CarteEcriture, Paire } from './Mushaf'

type Gardee = Pick<KeptPage, 'kicker' | 'title' | 'text' | 'words' | 'moment' | 'sheet' | 'lines' | 'heading' | 'poem' | 'note' | 'practice'>

/** `titre` : le nom que la page donne au-dessus des mots. `place` : de quelle porte, et laquelle. `aside` : à côté du papier. */
function PageGardee({ page: { kicker, title, text, words, moment, sheet, lines, heading, poem, note, practice }, id, titre = `${id}-mots`, place, aside }: { page: Gardee; id: string; titre?: string; place: string; aside: ReactNode }) {
  return (
    <div className="mushaf lg:grid lg:grid-cols-2">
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
      </article>
      <section aria-labelledby={titre} className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <p className="kicker">
          <Texte>{words.kicker}</Texte>
        </p>
        <h3 id={titre} className="text-2xl font-semibold md:text-3xl">
          <Texte>{words.title}</Texte>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">
          <Texte>{words.text}</Texte>
        </p>
        <Mots words={words.items} id={`${id}/mots`} />
      </section>
      <Feuille page={{ moment, sheet, lines, poem }} id={id} place={place} heading={heading} aside={aside} />
      <div className="min-w-0 space-y-10 p-5 sm:p-8 lg:pr-12">
        <Carnet note={note} id={`${id}/carnet`} className="" />
      </div>
      <div className="min-w-0 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <Exercice practice={practice} id={`${id}/exercice`} />
      </div>
    </div>
  )
}

/** À côté du papier : des paires de cartes. */
const Cousins = ({ title, text, id, children }: { title: string; text: string; id: string; children: ReactNode }) => (
  <section aria-labelledby={id} className="min-w-0">
    <h4 id={id} className="text-xl font-semibold md:text-2xl">
      <Texte>{title}</Texte>
    </h4>
    <p className="mt-2 leading-relaxed">
      <Texte>{text}</Texte>
    </p>
    <ul className="-mx-3 mt-2 space-y-1 sm:-mx-4">{children}</ul>
  </section>
)

/** Un mot de la feuille, et un mot d'un verset. */
function DansUnVerset({ cousins: { title, text, rows }, labels, lines, id, titre = `${id}-cousins` }: { cousins: DoorSchool['cousins']; labels: [plain: string, mushaf: string]; lines: DoorSchool['lines']; id: string; titre?: string }) {
  const { track } = useLivret()
  return (
    <Cousins title={title} text={text} id={titre}>
      {rows.map(({ line, word, fr, verse, at, sense, text: how }, i) => (
        <Paire key={i} labels={labels} plain={{ ar: lines[line]!.words[word]!.text, fr }} word={track(lines[line]!, `${id}/cousin-${i}/phrase`)} verse={verse} at={at} sense={sense} text={how} id={`${id}/cousin-${i}`} />
      ))}
    </Cousins>
  )
}

/** Un mot de l'autre feuille, et un mot de celle-ci : chacun dit sa phrase. */
function Echo({ row: { say, shown, fr, line, word, sense, text }, labels, lines, id }: { row: NonNullable<KeptPage['echoes']>['rows'][number]; labels: [other: string, here: string]; lines: KeptPage['lines']; id: string }) {
  const { track } = useLivret()
  const [seen, setSeen] = useState<ReadonlySet<number>>(new Set())
  const cartes = [
    { ar: shown, fr, sound: track(say, `${id}/ailleurs`) },
    { ar: lines[line]!.words[word]!.text, fr: sense, sound: track(lines[line]!, `${id}/ici`) },
  ]
  return (
    <li className="rounded-3xl bg-sand p-3 sm:p-4">
      <div className="grid grid-cols-2 gap-3">
        {cartes.map((carte, i) => (
          <CarteEcriture
            key={i}
            label={labels[i]!}
            ar={carte.ar}
            fr={seen.has(i) ? carte.fr : undefined}
            sound={carte.sound}
            onTouch={() => {
              setSeen(new Set([...seen, i]))
              void play(carte.sound)
            }}
          />
        ))}
      </div>
      <p className="mt-3 px-1 leading-relaxed">
        <Texte>{text}</Texte>
      </p>
    </li>
  )
}

export function VieillePage({ photos: { kicker, title, text, note, practice }, school: { words, moment, sheet, lines, heading, cousins }, door }: { photos: DoorStory['photos']; school: DoorSchool; /** Le numéro de la porte. */ door: number }) {
  return (
    <PageGardee
      page={{ kicker, title, text, words, moment, sheet, lines, heading, note, practice }}
      id="photos"
      titre="ecole-mots"
      place={`${door}/ecole`}
      aside={<DansUnVerset cousins={cousins} labels={['Sur cette page', 'Dans al-Fâtiḥa']} lines={lines} id="photos" titre="cousins" />}
    />
  )
}

/** L'une des feuilles d'une enveloppe. */
export function FeuilleGardee({ page, n, door }: { page: KeptPage; /** Sa place parmi elles. */ n: number; door: number }) {
  const { cousins, echoes, lines } = page
  const id = `feuille-${n}`
  return (
    <PageGardee
      page={page}
      id={id}
      place={`${door}/${id}`}
      aside={
        <>
          {cousins && <DansUnVerset cousins={cousins} labels={cousins.labels} lines={lines} id={id} />}
          {echoes && (
            <Cousins title={echoes.title} text={echoes.text} id={`${id}-echos`}>
              {echoes.rows.map((row, i) => (
                <Echo key={i} row={row} labels={echoes.labels} lines={lines} id={`${id}/echo-${i}`} />
              ))}
            </Cousins>
          )}
        </>
      }
    />
  )
}
