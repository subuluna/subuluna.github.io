import { Check, Copy, House, PenLine, Send } from 'lucide-react'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { HOME_TITLE, legalHref } from '../lib/route'
import { Reseaux } from './Footer'
import { illustration } from './Illustration'
import { CONTACT, funButton, ghostButton } from './ui'

/** Le formulaire Google « Écrire à Subuluna » qui reçoit les messages, et les numéros de ses trois questions. */
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfebVtdQfctZ0VJ7Y2sd-gIVzm6_yxiyUH8-ju1lRRmvGduDw/formResponse'
const ENTRY = { subject: 'entry.840500679', message: 'entry.1396585487', email: 'entry.394077241' }

/** `value` reprend, au mot près, une réponse du formulaire Google : il refuse toute autre valeur. */
const SUBJECTS = [
  { image: 'ecrire', title: 'Signaler une erreur', value: 'Une erreur à corriger', hint: 'Dis-nous dans quel cours, quel chapitre et quel mot.' },
  { image: 'question', title: 'Poser une question', value: 'Une question sur un cours', hint: 'Quelle règle reste floue ? Par quel cours hésites-tu à commencer ?' },
  { image: 'lumiere', title: 'Proposer une idée', value: 'Une idée pour le site', hint: 'Un sujet à ajouter, un exercice qui t’aiderait, une remarque sur le site…' },
  { image: 'parler', title: 'Autre chose', value: 'Autre chose', hint: 'Écris-nous, en français ou en arabe.' },
]

const field = 'mt-2 w-full rounded-2xl border-2 border-line bg-page px-4 py-3 text-lg text-ink outline-none transition placeholder:text-muted/80 focus:border-teal focus:ring-4 focus:ring-teal/20'

/** Les messages partent vers un formulaire Google, sans cookie : le site n'a pas de serveur, et Google n'est contacté qu'à l'envoi. */
function Message() {
  const [subject, setSubject] = useState(SUBJECTS[0])
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const sent = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (state === 'sent') sent.current?.focus()
  }, [state])

  const send = async (event: FormEvent) => {
    event.preventDefault()
    if (state === 'sending') return
    setState('sending')
    try {
      // Google ne laisse pas lire sa réponse depuis un autre site : seul un problème de connexion se voit ici.
      await fetch(FORM, {
        method: 'POST',
        mode: 'no-cors',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(20_000),
        body: new URLSearchParams({ [ENTRY.subject]: subject.value, [ENTRY.message]: message.trim(), [ENTRY.email]: email.trim() }),
      })
      setMessage('')
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  if (state === 'sent')
    return (
      <section className="card mt-5 flex flex-col items-center p-8 text-center md:p-12">
        <img src={illustration('envoyer')} alt="" className="h-36 w-auto object-contain md:h-44" />
        <h2 ref={sent} tabIndex={-1} className="mt-5 text-3xl font-semibold outline-none">
          Ton message est parti
        </h2>
        <p className="mt-2 max-w-md text-lg leading-relaxed text-muted">{email.trim() ? `Merci ! Si une réponse est utile, elle arrivera à ${email.trim()}.` : 'Merci de nous aider à améliorer Subuluna.'}</p>
        <button type="button" onClick={() => setState('idle')} className={`${ghostButton} mt-6`}>
          <PenLine size={18} aria-hidden /> Écrire un autre message
        </button>
      </section>
    )

  return (
    <form onSubmit={send} className="card mt-5 p-5 md:p-10">
      <fieldset>
        <legend className="font-display text-2xl font-semibold">Ton message concerne…</legend>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {SUBJECTS.map((item) => (
            <label
              key={item.value}
              className="relative flex cursor-pointer flex-col items-center gap-3 rounded-3xl border-2 border-line bg-card p-4 text-center transition hover:border-teal has-checked:border-teal has-checked:bg-teal/10 has-focus-visible:ring-4 has-focus-visible:ring-teal/30"
            >
              <input type="radio" name="sujet" value={item.value} checked={subject === item} onChange={() => setSubject(item)} className="sr-only" />
              {subject === item && (
                <span aria-hidden className="absolute top-3 right-3 grid size-6 place-items-center rounded-full bg-teal-deep text-white">
                  <Check size={14} strokeWidth={3} />
                </span>
              )}
              <span className="grid h-24 w-full place-items-center rounded-2xl bg-white p-2">
                <img src={illustration(item.image)} alt="" className="h-20 w-auto object-contain" />
              </span>
              <span className="font-display leading-tight font-semibold">{item.title}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-7 block">
        <span className="font-display text-lg font-semibold">Ton message</span>
        <textarea required dir="auto" rows={6} maxLength={5000} value={message} onChange={(e) => setMessage(e.target.value)} onInvalid={(e) => e.currentTarget.setCustomValidity('Écris ton message avant de l’envoyer.')} onInput={(e) => e.currentTarget.setCustomValidity('')} placeholder={subject.hint} className={`${field} min-h-40 resize-y leading-relaxed`} />
      </label>
      <label className="mt-5 block">
        <span className="font-display text-lg font-semibold">Ton adresse e-mail</span> <span className="text-muted">si tu veux une réponse</span>
        <input type="email" autoComplete="email" maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="prenom@exemple.fr" className={field} />
      </label>

      <div className="mt-7 flex flex-col gap-4 md:flex-row md:items-center">
        <button type="submit" aria-disabled={state === 'sending'} className={`${funButton} shrink-0 justify-center px-8`}>
          <Send size={18} aria-hidden /> {state === 'sending' ? 'Envoi…' : 'Envoyer'}
        </button>
        <p className="text-sm leading-relaxed text-muted">
          Le message nous parvient par Google Forms et sert seulement à te répondre et à améliorer le site. Le détail est dans les{' '}
          <a href={legalHref} className="underline underline-offset-2">
            mentions légales
          </a>
          .
        </p>
      </div>
      <p role="alert" className="font-semibold text-rose">
        {state === 'failed' && <span className="mt-4 block">Le message n’est pas parti. Vérifie ta connexion et réessaie, ou écris-nous à {CONTACT}.</span>}
      </p>
    </form>
  )
}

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

      <Message />

      <section className="card mt-5 p-6 md:flex md:items-center md:justify-between md:gap-8">
        <div>
          <h2 className="text-2xl font-semibold">Nous suivre</h2>
          <p className="mt-1 text-muted">Subuluna est aussi sur YouTube, Instagram, TikTok et Facebook.</p>
        </div>
        <Reseaux />
      </section>
    </div>
  )
}
