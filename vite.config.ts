import { existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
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

/** GitHub Pages et les connexions lentes : aucun média publié ne dépasse 1 Mo. */
function limiterMedias(limite = 1024 * 1024): Plugin {
  const verifier = (dossier: string) => {
    const chemin = fileURLToPath(new URL(dossier, import.meta.url))
    if (!existsSync(chemin)) return
    const lourds = readdirSync(chemin, { recursive: true, encoding: 'utf8' })
      .filter((f) => /\.(webp|avif|jpe?g|png|gif|mp4|webm|mp3|ogg|wav)$/i.test(f))
      .filter((f) => statSync(join(chemin, f)).size > limite)
    if (lourds.length) throw new Error(`Média de plus de 1 Mo dans ${dossier} : ${lourds.join(', ')}`)
  }
  return {
    name: 'limiter-medias',
    apply: 'build',
    buildStart: () => ['./public/', './src/assets/media/'].forEach(verifier),
  }
}

export default defineConfig({
  // Site d'organisation servi à la racine : https://subuluna.github.io/
  base: '/',
  plugins: [react(), tailwindcss(), interdirePdf(), limiterMedias()],
})
