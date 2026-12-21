import { BookOpenText, HeartHandshake, Moon, ShieldCheck } from 'lucide-react'
import { NightToggle } from './Header'
import { Reveal, SectionHeading } from './ui'

const pillars = [
  { icon: ShieldCheck, title: 'Des contenus vérifiés', text: 'Chaque cours vient d’un manuel validé. Les passages douteux ou sans source sont retirés avant la mise en ligne.' },
  { icon: BookOpenText, title: 'La leçon complète, à côté du jeu', text: 'Sous chaque porte, le « Coin des parents » garde la leçon détaillée, le vocabulaire, le QCM et les cartes mémoire.' },
  { icon: HeartHandshake, title: 'Gratuit, sans compte ni publicité', text: 'Les étoiles et la progression restent dans ce navigateur : rien n’est envoyé.' },
]

export function About() {
  return (
    <section id="parents" className="shell py-16 md:py-24">
      <SectionHeading kicker="Espace parents" title="Subuluna, « nos chemins »">
        Des cours gratuits pour apprendre la langue arabe et la religion islamique, en jouant et à son rythme.
      </SectionHeading>
      <div className="grid gap-5 md:grid-cols-3">
        {pillars.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.08} className="h-full">
            <article className="card flex h-full flex-col p-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-teal/15 text-teal-deep night:text-teal">
                <Icon aria-hidden />
              </span>
              <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="card mt-5 flex flex-wrap items-center justify-between gap-4 p-6">
        <p className="flex items-center gap-3 font-semibold">
          <Moon aria-hidden className="text-teal-deep night:text-teal" />
          Le Mode Nuit / Parents adoucit les couleurs pour une lecture plus calme.
        </p>
        <NightToggle />
      </Reveal>
      <p className="mt-6 text-sm leading-relaxed text-muted">
        « Validé » désigne une validation éditoriale par le responsable du projet. Elle ne remplace ni la relecture d’un spécialiste, ni l’accompagnement d’un enseignant.
      </p>
    </section>
  )
}
