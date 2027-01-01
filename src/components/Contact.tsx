import { Check, Copy, House, Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { HOME_TITLE, legalHref } from '../lib/route'
import { Reseaux } from './Footer'
import { illustration } from './Illustration'
import { CONTACT, funButton, ghostButton } from './ui'

const mail = (subject: string, body = '') => `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

const SUBJECTS = [
  {
    image: 'ecrire',
    title: 'Signaler une erreur',
    text: 'Un son qui ne va pas, une lettre mal écrite, une traduction à revoir : dis-nous dans quel cours, quel chapitre et quel mot.',
    action: 'Signaler une erreur',
    href: mail('Une erreur sur Subuluna', 'Cours :\r\nChapitre ou porte :\r\nMot ou phrase :\r\nCe qui ne va pas :\r\n'),
  },
  {
    image: 'question',
    title: 'Poser une question',
    text: 'Une règle reste floue, ou tu ne sais pas par quel cours commencer ? Écris-nous.',
    action: 'Poser une question',
    href: mail('Une question sur un cours'),
  },
  {
    image: 'lumiere',
    title: 'Proposer une idée',
    text: 'Un sujet à ajouter, un exercice qui t’aiderait, une remarque sur le site : tout nous intéresse.',
    action: 'Proposer une idée',
    href: mail('Une idée pour Subuluna'),
  },
]

/** Aucun formulaire : le site n'a pas de serveur, et un service extérieur recevrait les messages des visiteurs. */
export function Contact() {
  const heading = useRef<HTMLHeadingElement>(null)
  const [copied, setCopied] = useState<boolean>()
  useEffect(() => {
    document.title = 'Nous contacter — Subuluna'
    scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
    return () => {
      document.title = HOME_TITLE
    }
  }, [])
  const copy = () =>
    navigator.clipboard.writeText(CONTACT).then(
      () => setCopied(true),
      () => setCopied(false),
    )

  return (
    <div className="shell pb-16">
      <nav aria-label="Fil d’Ariane" className="pt-5">
        <a href="#accueil" className={ghostButton}>
          <House size={18} aria-hidden /> Accueil
        </a>
      </nav>
      <section className="card mt-6 grid items-center gap-6 p-6 md:grid-cols-[1.4fr_1fr] md:p-10">
        <div>
          <h1 ref={heading} tabIndex={-1} className="text-4xl leading-tight font-semibold outline-none md:text-5xl">
            Nous contacter
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">Une erreur, une question, une idée ? Écris-nous, en français ou en arabe.</p>
          <p className="mt-6 font-display text-xl font-semibold break-words text-teal-deep select-all md:text-2xl night:text-teal">{CONTACT}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={mail('Message pour Subuluna')} className={funButton}>
              <Mail size={18} aria-hidden /> Écrire un message
            </a>
            <button type="button" onClick={copy} className={ghostButton}>
              {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />} {copied ? 'Adresse copiée' : 'Copier l’adresse'}
            </button>
          </div>
          <p role="status" className="mt-3 text-sm text-muted">
            {copied === false ? 'La copie n’a pas marché. Sélectionne l’adresse ci-dessus.' : copied ? 'Tu peux la coller dans ta messagerie.' : ''}
          </p>
        </div>
        <img src={illustration('enveloppe')} alt="" className="mx-auto h-44 w-auto object-contain md:h-72" />
      </section>

      <ul className="mt-5 grid gap-5 md:grid-cols-3">
        {SUBJECTS.map(({ image, title, text, action, href }) => (
          <li key={title} className="card flex flex-col items-start p-6">
            <img src={illustration(image)} alt="" className="h-24 w-auto object-contain" />
            <h2 className="mt-4 text-2xl font-semibold">{title}</h2>
            <p className="mt-2 mb-5 leading-relaxed text-muted">{text}</p>
            <a href={href} className={`${ghostButton} mt-auto`}>
              <Mail size={18} aria-hidden /> {action}
            </a>
          </li>
        ))}
      </ul>

      <section className="card mt-5 p-6 md:flex md:items-center md:justify-between md:gap-8">
        <div>
          <h2 className="text-2xl font-semibold">Nous suivre</h2>
          <p className="mt-1 text-muted">Subuluna est aussi sur YouTube, Instagram, TikTok et Facebook.</p>
        </div>
        <Reseaux />
      </section>
      <p className="mt-5 text-sm text-muted">
        Ton message sert seulement à te répondre. Le détail est dans les{' '}
        <a href={legalHref} className="underline underline-offset-2">
          mentions légales
        </a>
        .
      </p>
    </div>
  )
}
