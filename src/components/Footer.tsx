import { BookOpen, Mail, Scale } from 'lucide-react'
import RESEAUX from '../data/reseaux.json'
import { legalHref } from '../lib/route'
import { CONTACT } from './ui'

const link = 'inline-flex min-h-11 items-center gap-2.5 text-sm text-muted transition-colors hover:text-teal'

/** Les dessins des réseaux, dans une case de 24 sur 24. */
const SIGNES: Record<string, string> = {
  YouTube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  Instagram: 'M7 0h10a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7zm0 2.2A4.8 4.8 0 0 0 2.2 7v10A4.8 4.8 0 0 0 7 21.8h10a4.8 4.8 0 0 0 4.8-4.8V7A4.8 4.8 0 0 0 17 2.2zM12 5.8a6.2 6.2 0 1 1 0 12.4 6.2 6.2 0 0 1 0-12.4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm6.4-3.9a1.45 1.45 0 1 1 0 2.9 1.45 1.45 0 0 1 0-2.9z',
  TikTok: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
  Facebook: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
}

export function Footer() {
  return (
    <footer className="border-t-2 border-line bg-sand/50">
      <div className="shell flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <img src="/logo.webp" alt="Subuluna" width={465} height={568} loading="lazy" className="h-56 w-auto night:hidden" />
          <img src="/logo-nuit.webp" alt="Subuluna" width={465} height={568} loading="lazy" className="hidden h-56 w-auto night:block" />
          <p className="mt-4 text-xl">Subuluna — Chemins de savoir</p>
          <p className="mt-2 text-sm text-muted">Tous les cours sont gratuits.</p>
          <ul aria-label="Subuluna sur les réseaux" className="mt-5 flex gap-3">
            {RESEAUX.map(({ name, url }) => (
              <li key={name}>
                <a href={url} target="_blank" rel="me noopener" title={name} aria-label={`Subuluna sur ${name} (nouvel onglet)`} className="grid size-11 place-items-center rounded-full border-2 border-line bg-card text-muted transition-colors hover:border-teal hover:text-teal">
                  <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
                    <path fillRule="evenodd" d={SIGNES[name]} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-start">
          <a href="/lire-l-arabe/" className={link}>
            <BookOpen aria-hidden className="size-5" />
            Le programme de « Lire l’arabe »
          </a>
          <a href={`mailto:${CONTACT}`} className={link}>
            <Mail aria-hidden className="size-5" />
            {CONTACT}
          </a>
          <a href="https://github.com/subuluna" className={link}>
            <svg viewBox="0 0 16 16" className="size-5 fill-current" aria-hidden>
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
            </svg>
            Subuluna sur GitHub
          </a>
          <a href={legalHref} className={link}>
            <Scale aria-hidden className="size-5" />
            Mentions légales
          </a>
        </div>
      </div>
    </footer>
  )
}
