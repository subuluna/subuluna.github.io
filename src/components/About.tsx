import { Reveal } from './ui'

export function About() {
  return (
    <section id="a-propos" className="shell py-20 md:py-28">
      <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <h2 className="font-serif text-4xl leading-tight font-semibold md:text-5xl">À propos de Subuluna</h2>
        <div className="space-y-5 leading-relaxed text-slate-soft">
          <p className="text-lg text-ivory">
            Subuluna, « nos chemins » en arabe, rassemble des cours gratuits pour apprendre la religion islamique et la langue arabe.
          </p>
          <p>Les contenus sont organisés par thème et par niveau, pour que chacun puisse avancer à son rythme.</p>
          <p>
            « Validé » désigne une validation éditoriale par le responsable du projet. Elle ne remplace ni la relecture d’un spécialiste, ni l’accompagnement d’un enseignant.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
