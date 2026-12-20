import type { Block, Chapter } from '../data/courses'
import { useProgress } from '../lib/progress'
import { Arabic, Rich } from './Arabic'

const isTranslit = (head: string) => head.startsWith('Translitt')

function Dialogue({ head, rows }: { head: string[]; rows: string[][] }) {
  const { translit } = useProgress()
  return (
    <ul className="space-y-3">
      {rows.map(([speaker, ...cells], i) => (
        <li key={i} className="rounded-xl border border-gold/15 bg-panel/50 px-5 py-3">
          <p className="text-sm font-medium text-gold-light">{speaker}</p>
          {cells.map((cell, j) =>
            isTranslit(head[j + 1] ?? '') ? (
              translit && (
                <p key={j} className="text-sm text-slate-soft italic">
                  {cell}
                </p>
              )
            ) : (
              <p key={j} className={/^\p{Script=Arabic}/u.test(cell) ? 'text-right' : ''}>
                <Rich>{cell}</Rich>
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
    <div className="overflow-x-auto rounded-xl border border-gold/15" tabIndex={0} role="group" aria-label={`Tableau : ${head.filter(Boolean).join(', ')}`}>
      <table className="w-full text-left text-[0.95rem]">
        <thead className="bg-panel/80 text-sm text-slate-soft">
          <tr>
            {shown.map((i) => (
              <th key={i} scope="col" className="px-4 py-3 font-medium">
                {head[i]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-gold/10">
              {shown.map((i) => (
                <td key={i} className="px-4 py-2 align-middle">
                  <Rich>{row[i] ?? ''}</Rich>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return (
        <p>
          <Rich>{block.text}</Rich>
        </p>
      )
    case 'table':
      return /^(?:Personnage|Locuteur)$/.test(block.head[0] ?? '') ? <Dialogue {...block} /> : <Table {...block} />
    default: {
      const List = block.type
      return (
        <List className={`space-y-2 pl-6 marker:text-gold ${block.type === 'ul' ? 'list-disc' : 'list-decimal'}`}>
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              <Rich>{item}</Rich>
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
    <div className="space-y-6 leading-[1.8] text-ivory/90">
      {chapter.sections.map((section, i) => {
        const Heading = section.level === 2 ? 'h2' : 'h3'
        return (
          <section key={i} className="space-y-4">
            <Heading className={`font-serif font-semibold text-ivory ${section.level === 2 ? 'pt-6 text-3xl' : 'pt-2 text-2xl text-gold-light'}`}>
              <Rich>{section.title}</Rich>
            </Heading>
            {section.blocks.map((block, j) => (
              <BlockView key={j} block={block} />
            ))}
          </section>
        )
      })}

      {chapter.examples.length > 0 && (
        <section className="space-y-4">
          <h2 className="pt-6 font-serif text-3xl font-semibold">Exemples</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {chapter.examples.map((example, i) => (
              <li key={i} className="rounded-xl border border-gold/15 bg-panel/50 px-5 py-3">
                <p className="text-right">
                  <Arabic>{example.ar}</Arabic>
                </p>
                {translit && <p className="text-sm text-slate-soft italic">{example.tr}</p>}
                {example.fr && (
                  <p className="text-sm">
                    <Rich>{example.fr}</Rich>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {chapter.vocabulary.length > 0 && (
        <section className="space-y-4">
          <h2 className="pt-6 font-serif text-3xl font-semibold">Vocabulaire</h2>
          <Table head={['Arabe', 'Translittération', 'Sens']} rows={chapter.vocabulary.map(({ ar, term, fr }) => [ar, term, fr])} />
        </section>
      )}

      {chapter.keyPoints.length > 0 && (
        <section className="rounded-2xl border border-gold/35 bg-gold/8 p-6 md:p-8">
          <h2 className="mb-4 font-serif text-3xl font-semibold text-gold-light">À retenir</h2>
          <BlockView block={{ type: 'ul', items: chapter.keyPoints }} />
        </section>
      )}
    </div>
  )
}
