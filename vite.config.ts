import { existsSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Le site ne publie aucun PDF : le build s'arrête s'il en trouve un dans public/ ou dans dist/. */
function interdirePdf(): Plugin {
  const verifier = (dossier: string) => {
    const chemin = fileURLToPath(new URL(dossier, import.meta.url))
    const pdf = existsSync(chemin) ? readdirSync(chemin, { recursive: true, encoding: 'utf8' }).filter((f) => /\.pdf$/i.test(f)) : []
    if (pdf.length) throw new Error(`PDF interdit dans ${dossier} : ${pdf.join(', ')}`)
  }
  return {
    name: 'interdire-pdf',
    apply: 'build',
    buildStart: () => verifier('./public/'),
    closeBundle: () => verifier('./dist/'),
  }
}

export default defineConfig({
  // Site d'organisation servi à la racine : https://subuluna.github.io/
  base: '/',
  plugins: [react(), tailwindcss(), interdirePdf()],
})
