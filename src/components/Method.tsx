import { BookOpenText, LibraryBig, ScrollText, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal, SectionHeading } from './ui'

function Pillar({ icon: Icon, title, className = '', children }: { icon: LucideIcon; title: string; className?: string; children: ReactNode }) {
  return (
    <Reveal className={className}>
      <article className="glass flex h-full flex-col rounded-2xl p-7 md:p-9">
        <Icon size={30} strokeWidth={1.25} aria-hidden className="text-gold-light" />
        <h3 className="mt-6 font-serif text-3xl font-semibold">{title}</h3>
        <div className="mt-3 leading-relaxed text-slate-soft">{children}</div>
      </article>
    </Reveal>
  )
}

const steps = [
  ['Trier', 'Les passages jugés faibles, douteux ou encore à vérifier sont retirés.'],
  ['Sourcer', 'Une parole citée sans source n’est pas reprise dans les cours.'],
  ['Relire', 'Un manuel ne devient un cours qu’une fois validé.'],
]

export function Method() {
  return (
    <section id="methode" className="shell py-20 md:py-28">
      <SectionHeading title="Méthode et rigueur">Trois exigences guident chaque manuel, de la première page à la mise en ligne.</SectionHeading>
      <div className="grid gap-5 lg:grid-cols-5">
        <Pillar icon={ScrollText} title="Rigueur des sources" className="lg:col-span-3 lg:row-span-2">
          <p>Les hadiths cités passent par un audit avant la mise en ligne du cours.</p>
          <ol className="mt-8 space-y-6">
            {steps.map(([title, text], index) => (
              <li key={title} className="grid grid-cols-[2.5rem_1fr] border-t border-gold/15 pt-5">
                <span aria-hidden className="font-serif text-2xl text-gold-light lining-nums">
                  {index + 1}
                </span>
                <span>
                  <strong className="block font-medium text-ivory">{title}</strong>
                  {text}
                </span>
              </li>
            ))}
          </ol>
        </Pillar>
        <Pillar icon={BookOpenText} title="Clarté éditoriale" className="lg:col-span-2">
          <p>Des chapitres progressifs, un arabe vocalisé que l’on peut agrandir, et une révision à chaque étape.</p>
        </Pillar>
        <Pillar icon={LibraryBig} title="Accès libre et durable" className="lg:col-span-2">
          <p>Des cours gratuits, sans compte ni publicité. Votre progression n’est jamais envoyée.</p>
        </Pillar>
      </div>
    </section>
  )
}
