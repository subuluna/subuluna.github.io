import { House } from 'lucide-react'
import { contactHref, HOME_TITLE } from '../lib/route'
import { useEffect, useRef, type ReactNode } from 'react'
import { CONTACT, ghostButton, Linked } from './ui'

const contact = (
  <a href={`mailto:${CONTACT}`} className="underline underline-offset-2">
    {CONTACT}
  </a>
)

function Part({ title, className = '', children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <section className={`card space-y-3 p-6 leading-relaxed ${className}`}>
      <h2 className="text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

/**
 * Mentions légales d'un site non professionnel : l'hébergeur doit y être nommé, la personne qui publie peut ne pas l'être si
 * l'hébergeur connaît son identité (article 1-1 de la loi n° 2004-575 du 21 juin 2004). À revoir si le site garde ou envoie autre chose.
 */
export function Legal() {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    document.title = 'Mentions légales — Subuluna'
    scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
    return () => {
      document.title = HOME_TITLE
    }
  }, [])

  return (
    <div className="shell pb-16">
      <nav aria-label="Fil d’Ariane" className="pt-5">
        <a href="#accueil" className={ghostButton}>
          <House size={18} aria-hidden /> Accueil
        </a>
      </nav>
      <h1 ref={heading} tabIndex={-1} className="mt-8 text-4xl leading-tight font-semibold outline-none md:text-5xl">
        Mentions légales
      </h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <Part title="Qui publie ce site">
          <p>Subuluna est un site gratuit et sans publicité, publié à titre non professionnel.</p>
          <p>
            Le nom de la personne qui le publie n’est pas affiché, comme le permet l’
            <Linked href="https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000049568614">article 1-1 de la loi du 21 juin 2004</Linked>. L’hébergeur connaît son identité.
          </p>
          <p>Pour écrire à Subuluna : {contact}</p>
        </Part>
        <Part title="Hébergeur">
          <address className="not-italic">
            GitHub, Inc.
            <br />
            88 Colin P. Kelly Jr. Street
            <br />
            San Francisco, CA 94107
            <br />
            États-Unis
          </address>
          <p>
            <Linked href="https://support.github.com/contact">Contacter GitHub</Linked>
          </p>
        </Part>
        <Part title="Données personnelles" className="md:col-span-2">
          <p>Une visite de Subuluna ne laisse rien : ni compte, ni cookie, ni mesure d’audience. Seuls les messages qu’on lui envoie lui parviennent.</p>
          <p>
            Quand on touche un verset, sa récitation est lue depuis les serveurs d’<Linked href="https://alquran.cloud/terms-and-conditions">Al Quran Cloud</Linked>, qui reçoivent alors l’adresse IP de l’appareil. Ce service dit garder ses journaux 29 jours au plus.
          </p>
          <p>La progression, les étoiles et les réglages restent dans le navigateur de cet appareil. Pour les supprimer, il suffit d’effacer les données du site dans le navigateur.</p>
          <p>
            L’hébergeur enregistre l’adresse IP des visiteurs, pour la sécurité :{' '}
            <Linked href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement">déclaration de confidentialité de GitHub</Linked>.
          </p>
          <p>
            Le formulaire de la page <a href={contactHref} className="underline underline-offset-2">Nous contacter</a> envoie le message par Google Forms. Google n’est contacté qu’au moment de l’envoi : il reçoit alors l’adresse IP de l’appareil et garde le message pour Subuluna. Aucun cookie n’est déposé. L’adresse e-mail n’y est pas obligatoire :{' '}
            <Linked href="https://policies.google.com/privacy?hl=fr">règles de confidentialité de Google</Linked>.
          </p>
          <p>
            Un message, envoyé par ce formulaire ou à {contact}, sert seulement à y répondre et à améliorer le site. Il est possible à tout moment de demander à le consulter ou à le faire effacer et, en cas de désaccord, de s’adresser à la{' '}
            <Linked href="https://www.cnil.fr/fr/plaintes">CNIL</Linked>.
          </p>
        </Part>
        <Part title="Public et relecture">
          <p>« Lire l’arabe » est un cours pour adultes.</p>
          <p>Les traductions des versets et les explications qui les accompagnent sont une aide à la lecture. Elles n’ont pas encore été relues par une personne qualifiée et ne remplacent pas une traduction reconnue.</p>
          <p>Pour signaler une erreur : {contact}</p>
        </Part>
        <Part title="Voix, textes et polices">
          <p>La voix arabe et française des leçons est celle de Subuluna. Ces sons ne sont pas libres de droits.</p>
          <p>
            Récitation : Ali Al-Hudhayfi, par <Linked href="https://alquran.cloud/">Al Quran Cloud</Linked>. Texte du Coran : Al Quran Cloud et <Linked href="https://tanzil.net/">Tanzil</Linked> (<Linked href="https://creativecommons.org/licenses/by/3.0/deed.fr">CC BY 3.0</Linked>), sans changement du texte.
          </p>
          <p>
            Polices Amiri, Noto Kufi Arabic, Fredoka et Nunito, sous licence libre <Linked href="https://openfontlicense.org/">SIL OFL 1.1</Linked>.
          </p>
        </Part>
      </div>
    </div>
  )
}
