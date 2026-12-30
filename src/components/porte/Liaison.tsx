import type { BridgePage, DoorStory } from '../../data/portes'
import type { Silence } from '../../lib/ponts'
import { Bouche, Carnet } from '../livre/Carnet'
import { useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Texte } from '../livre/Texte'
import { Mots } from './CarteMot'
import { Repere } from './Lettre'
import { Pont, Rive } from './Ponts'

/** La page d'une liaison : son dessin, comment elle se dit, des ponts à construire ; puis des mots à lire deux par deux, et ce qu'elle change aux phrases de la porte. */
export function Liaison({ page, n, photos, known }: { page: BridgePage; /** Sa place parmi les pages qui apprennent quelque chose. */ n: number; photos: DoorStory['photos']; /** Ce qu'on sait passer à la fin de cette page. */ known: ReadonlySet<Silence> }) {
  const { track } = useLivret()
  const { kicker, title, text, memo, mouth, crossings, pairs, words, notes, practice, reward } = page
  const id = `lettre-${n}`
  const model = crossings.items[0]!.joined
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
        <Repere memo={memo} sound={track(model, `${id}/repere`)} label={`Écouter : ${model.tr}`} />
        <div className="mt-5">
          <Bouche>{mouth}</Bouche>
        </div>
        <section aria-labelledby={`${id}-ponts`} className="mt-8">
          <h3 id={`${id}-ponts`} className="text-2xl font-semibold">
            <Texte>{crossings.title}</Texte>
          </h3>
          {crossings.text.map((paragraph) => (
            <p key={paragraph} className="mt-2 leading-relaxed">
              <Texte>{paragraph}</Texte>
            </p>
          ))}
          <ul className="mt-4 space-y-3">
            {crossings.items.map((crossing, i) => (
              <li key={crossing.joined.ar}>
                <Pont crossing={crossing} id={`${id}/passage-${i}`} />
              </li>
            ))}
          </ul>
        </section>
      </article>
      <div className="min-w-0 space-y-10 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <section aria-labelledby={`${id}-mots`}>
          <p className="kicker">{pairs.kicker}</p>
          <h3 id={`${id}-mots`} className="text-2xl font-semibold md:text-3xl">
            <Texte>{pairs.title}</Texte>
          </h3>
          {pairs.text && (
            <p className="mt-2 leading-relaxed text-muted">
              <Texte>{pairs.text}</Texte>
            </p>
          )}
          <Mots words={words} id={id} wide />
        </section>
        {notes.map((note, i) => (
          <Carnet key={note.title} note={note} id={`${id}/carnet-${i}`} className="" />
        ))}
        <Exercice practice={practice} id={`${id}/exercice`} />
      </div>
      <Rive story={photos} known={known} reward={reward} id={id} />
    </div>
  )
}
