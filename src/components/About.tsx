import { Moon } from 'lucide-react'
import { Fragment, type ReactNode } from 'react'
import voices from 'virtual:audio-voices'
import { NightToggle } from './Header'
import { Timeline } from './Story'
import { Reveal, SectionHeading } from './ui'

/** Les voix de synthèse se présentent comme telles ; les voix humaines sont créditées. */
const credits = voices.filter((voice) => voice.name)

/** Ce que permet chaque licence libre, expliqué en français. */
const TERMS: Record<string, string | undefined> = {
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/deed.fr',
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/deed.fr',
}

/** Un lien vers l'extérieur quand l'adresse est connue, sinon le texte seul. */
function Linked({ href, children }: { href?: string; children: ReactNode }) {
  if (!href) return children
  return (
    <a href={href} target="_blank" rel="noreferrer" className="underline underline-offset-2">
      {children}
    </a>
  )
}

export function About() {
  return (
    <section id="parents" className="shell py-16 md:py-24">
      <SectionHeading kicker="Espace parents · À propos" title="La démarche" accent="Subuluna">
        « Subuluna » veut dire « nos chemins ». Des cours gratuits, sans compte ni publicité : la progression reste dans ce navigateur.
      </SectionHeading>
      <Reveal>
        <Timeline />
      </Reveal>
      <Reveal className="card mt-12 flex flex-wrap items-center justify-between gap-4 p-6">
        <p className="flex items-center gap-3 font-semibold">
          <Moon aria-hidden className="text-teal-deep night:text-teal" />
          Le Mode Nuit / Parents adoucit les couleurs pour une lecture plus calme.
        </p>
        <NightToggle />
      </Reveal>
      <p className="mt-6 text-sm leading-relaxed text-muted">
        « Validé » désigne une validation éditoriale par le responsable du projet. Elle ne remplace ni la relecture d’un spécialiste, ni l’accompagnement d’un enseignant.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {credits.length > 0 && 'Voix arabes : '}
        {credits.map((voice, i) => (
          <Fragment key={voice.name}>
            {i > 0 && ' ; '}
            <Linked href={voice.link}>{voice.name}</Linked>
            {voice.kind === 'synthèse' ? (
              ' (voix de synthèse)'
            ) : (
              <>
                , <Linked href={TERMS[voice.licence ?? '']}>{voice.licence}</Linked>
              </>
            )}
          </Fragment>
        ))}
        {credits.length > 0 && '. '}
        Un son arabe sans enregistrement est lu par la voix du navigateur, signalée « Voix de secours ».
      </p>
    </section>
  )
}
