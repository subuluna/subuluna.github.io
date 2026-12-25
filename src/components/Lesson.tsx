import type { Block, Chapter } from '../data/courses'
import { useProgress } from '../lib/progress'
import { cleanLesson } from '../lib/text'
import { Arabic, Rich } from './Arabic'

/** Texte de leçon, sans tournures de transcription. */
const Text = ({ children }: { children: string }) => <Rich>{cleanLesson(children)}</Rich>

const isTranslit = (head: string) => head.startsWith('Translitt')

function Dialogue({ head, rows }: { head: string[]; rows: string[][] }) {
  const { translit } = useProgress()
  return (
    <ul className="space-y-3">
      {rows.map(([speaker, ...cells], i) => (
        <li key={i} className="rounded-2xl border-2 border-line bg-card px-5 py-3">
          <p className="font-display text-sm font-semibold text-teal-deep night:text-teal">{speaker}</p>
          {cells.map((cell, j) =>
            isTranslit(head[j + 1] ?? '') ? (
              translit && (
                <p key={j} className="text-sm text-muted italic">
                  {cell}
                </p>
              )
            ) : (
              <p key={j} className={/^\p{Script=Arabic}/u.test(cell) ? 'text-right' : ''}>
                <Text>{cell}</Text>
              </p>
            ),
          )}
        </li>
      ))}
    </ul>
  )
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  const { translit } = useProgress()
  const shown = head.map((_, i) => i).filter((i) => translit || !isTranslit(head[i]!))
  return (
    <div className="overflow-x-auto rounded-2xl border-2 border-line bg-card" tabIndex={0} role="group" aria-label={`Tableau : ${head.filter(Boolean).join(', ')}`}>
      <table className="w-full text-left text-[0.95rem]">
        <thead className="bg-sand text-sm text-muted">
          <tr>
            {shown.map((i) => (
              <th key={i} scope="col" className="px-4 py-3 font-display font-semibold">
                {head[i]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-line">
              {shown.map((i) => (
                <td key={i} className="px-4 py-2 align-middle">
                  <Text>{row[i] ?? ''}</Text>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return (
        <p>
          <Text>{block.text}</Text>
        </p>
      )
    case 'table':
      return /^(?:Personnage|Locuteur)$/.test(block.head[0] ?? '') ? <Dialogue {...block} /> : <Table {...block} />
    default: {
      const List = block.type
      return (
        <List className={`space-y-2 pl-6 marker:text-mango ${block.type === 'ul' ? 'list-disc' : 'list-decimal'}`}>
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              <Text>{item}</Text>
            </li>
          ))}
        </List>
      )
    }
  }
}

export function Lesson({ chapter }: { chapter: Chapter }) {
  const { translit } = useProgress()
  return (
    <div className="space-y-6 leading-[1.8]">
      {chapter.sections.map((section, i) => {
        const Heading = section.level === 2 ? 'h2' : 'h3'
        return (
          <section key={i} className="space-y-4">
            <Heading className={`font-semibold ${section.level === 2 ? 'pt-6 text-3xl' : 'pt-2 text-2xl text-teal-deep night:text-teal'}`}>
              <Text>{section.title}</Text>
            </Heading>
            {section.blocks.map((block, j) => (
              <BlockView key={j} block={block} />
            ))}
          </section>
        )
      })}

      {chapter.examples.length > 0 && (
        <section className="space-y-4">
          <h2 className="pt-6 text-3xl font-semibold">Exemples</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {chapter.examples.map((example, i) => (
              <li key={i} className="rounded-2xl border-2 border-line bg-card px-5 py-3">
                <p className="text-right">
                  <Arabic>{example.ar}</Arabic>
                </p>
                {translit && <p className="text-sm text-muted italic">{example.tr}</p>}
                {example.fr && (
                  <p className="text-sm">
                    <Text>{example.fr}</Text>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {chapter.vocabulary.length > 0 && (
        <section className="space-y-4">
          <h2 className="pt-6 text-3xl font-semibold">Vocabulaire</h2>
          <Table head={['Arabe', 'Translittération', 'Sens']} rows={chapter.vocabulary.map(({ ar, term, fr }) => [ar, term, fr])} />
        </section>
      )}

      {chapter.keyPoints.length > 0 && (
        <section className="rounded-3xl border-2 border-sun/50 bg-sun/8 p-6 md:p-8">
          <h2 className="mb-4 text-3xl font-semibold text-sun">À retenir</h2>
          <BlockView block={{ type: 'ul', items: chapter.keyPoints }} />
        </section>
      )}
    </div>
  )
}
