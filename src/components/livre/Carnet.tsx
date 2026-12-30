import { Mic, Plane } from 'lucide-react'
import type { Formula, Note } from '../../data/livres'
import { Arabic } from '../Arabic'
import { Phrase } from './Phrase'
import { Portrait } from './personnages'
import { Texte } from './Texte'

/** Dans le carnet de Laylâ : ce que la page vient d'apprendre, en quelques lignes. */
export function Carnet({ note, id, className = 'mb-10' }: { note: Note; id: string; className?: string }) {
  return (
    <section aria-labelledby={`${id}-titre`} className={className}>
      <div className="flex items-center gap-3">
        <Portrait who="layla" className="size-12" />
        <div>
          <p className="kicker">Dans le carnet de Laylâ</p>
          <h3 id={`${id}-titre`} className="text-2xl font-semibold md:text-3xl">
            <Texte>{note.title}</Texte>
          </h3>
        </div>
      </div>
      {note.formulas?.map((formula, i) => <Montage key={i} formula={formula} id={`${id}/${i}`} />)}
      {note.words && (
        <p className="mt-5 flex flex-wrap justify-center gap-3">
          {note.words.map(({ say, fr }, i) => (
            <Phrase key={i} say={say} fr={fr} id={`${id}/mot-${i}`} className="min-w-32" />
          ))}
        </p>
      )}
      <ul className="mt-5 list-disc space-y-2.5 pl-5 leading-relaxed marker:text-mango">
        {note.points.map((point) => (
          <li key={point}>
            <Texte>{point}</Texte>
          </li>
        ))}
      </ul>
      {(note.mouth || note.travel) && (
        <div className="mt-5 space-y-3">
          {note.mouth && <Bouche>{note.mouth}</Bouche>}
          {note.travel && <Voyage>{note.travel}</Voyage>}
        </div>
      )}
    </section>
  )
}

/** Un son à soigner. */
export const Bouche = ({ children }: { children: string }) => (
  <p className="flex gap-3 rounded-2xl bg-sky/60 p-4 leading-relaxed">
    <Mic size={20} aria-hidden className="mt-1 shrink-0 text-teal-deep night:text-teal" />
    <span>
      <b className="font-display">Dans la bouche : </b>
      <Texte>{children}</Texte>
    </span>
  </p>
)

/** Un mot arabe que le français connaît déjà. */
export const Voyage = ({ children }: { children: string }) => (
  <p className="flex gap-3 rounded-2xl bg-sun/12 p-4 leading-relaxed">
    <Plane size={20} aria-hidden className="mt-1 shrink-0 text-sun" />
    <span>
      <b className="font-display">Mot voyageur : </b>
      <Texte>{children}</Texte>
    </span>
  </p>
)

/** La phrase montée pièce par pièce, de droite à gauche, puis entière. */
function Montage({ formula: { parts, result }, id }: { formula: Formula; id: string }) {
  return (
    <div dir="rtl" className="mt-5 flex flex-wrap items-stretch justify-center gap-2">
      {parts.map((part, i) => (
        <div key={i} className="flex items-center gap-2">
          {i > 0 && (
            <span aria-hidden className="font-display text-2xl font-semibold text-muted">
              +
            </span>
          )}
          <div className={`rounded-2xl border-2 px-4 pb-2 text-center ${i ? 'border-teal/50 bg-teal/10' : 'border-mango/50 bg-mango/10'}`}>
            <span className="block text-2xl">
              <Arabic alwaysVowelled>{part.ar}</Arabic>
            </span>
            <span dir="ltr" className="block text-sm text-muted italic">
              {part.tr}
            </span>
            <span dir="ltr" className="block text-sm font-semibold">
              {part.fr}
            </span>
          </div>
        </div>
      ))}
      <div className="flex items-center gap-2">
        <span aria-hidden className="font-display text-2xl font-semibold text-muted">
          =
        </span>
        <Phrase say={result.say} fr={result.fr} id={id} />
      </div>
    </div>
  )
}
