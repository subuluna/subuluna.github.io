import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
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

/** GitHub Pages et les connexions lentes : aucun média publié (image, vidéo, audio de public/audio/) ne dépasse 1 Mo. */
function limiterMedias(limite = 1024 * 1024): Plugin {
  const verifier = (dossier: string) => {
    const chemin = fileURLToPath(new URL(dossier, import.meta.url))
    if (!existsSync(chemin)) return
    const lourds = readdirSync(chemin, { recursive: true, encoding: 'utf8' })
      .filter((f) => /\.(webp|avif|jpe?g|png|gif|mp4|webm|mp3|ogg|oga|opus|wav|m4a|aac|flac|weba)$/i.test(f))
      .filter((f) => statSync(join(chemin, f)).size > limite)
    if (lourds.length) throw new Error(`Média de plus de 1 Mo dans ${dossier} : ${lourds.join(', ')}`)
  }
  return {
    name: 'limiter-medias',
    apply: 'build',
    buildStart: () => ['./public/', './src/assets/media/'].forEach(verifier),
  }
}

/**
 * Voix publiées, chacune avec ses fichiers : le site sait sans requête (ni 404) s'il doit prendre la voix de secours,
 * et d'où vient chaque son (registre `public/audio/manifest.json`, tenu par `npm run voices`).
 */
function voixAudio(): Plugin {
  const id = '\0virtual:audio-voices'
  const dossier = fileURLToPath(new URL('./public/audio/', import.meta.url))
  const registre = join(dossier, 'manifest.json')
  return {
    name: 'voix-audio',
    resolveId: (source) => (source === 'virtual:audio-voices' ? id : undefined),
    load(module) {
      if (module !== id) return
      const { voices = {}, tracks = {} } = existsSync(registre) ? JSON.parse(readFileSync(registre, 'utf8')) : {}
      this.addWatchFile(registre)
      const fichiers = existsSync(dossier) ? readdirSync(dossier, { recursive: true, encoding: 'utf8' }).filter((f) => /\.mp3$/i.test(f) && statSync(join(dossier, f)).size > 0) : []
      const parVoix = new Map<string, string[]>()
      for (const fichier of fichiers.sort()) {
        const voix = tracks[fichier]?.voice ?? ''
        parVoix.set(voix, [...(parVoix.get(voix) ?? []), fichier])
      }
      return `export default ${JSON.stringify([...parVoix].map(([voix, files]) => ({ ...voices[voix], files })))}`
    },
  }
}

/** Cours ouverts en ligne : ceux dont tous les sons sont enregistrés et écoutés. Y ajouter un cours le publie à la mise en ligne suivante. */
const EN_LIGNE = ['lire-l-arabe']

/**
 * Les cours que contient cette version du site : tous sur un ordinateur, seulement ceux d'`EN_LIGNE` sur le site public, que GitHub
 * construit (il définit `CI`). Un cours fermé n'a aucun fichier dans `dist/` ; le site annonce son manuel « Bientôt ».
 */
function coursOuverts(): Plugin {
  const id = '\0virtual:courses'
  const dossiers = process.env.CI ? EN_LIGNE : ['*']
  const motifs = (fichier: string) => JSON.stringify(dossiers.map((dossier) => `/src/data/courses/${dossier}/${fichier}`))
  return {
    name: 'cours-ouverts',
    resolveId: (source) => (source === 'virtual:courses' ? id : undefined),
    load: (module) =>
      module === id
        ? `export const courses = Object.values(import.meta.glob(${motifs('index.json')}, { eager: true, import: 'default' }))
export const chapterFiles = import.meta.glob(${motifs('[0-9]*.json')}, { import: 'default' })`
        : undefined,
  }
}

export default defineConfig({
  // Site d'organisation servi à la racine : https://subuluna.github.io/
  base: '/',
  plugins: [react(), tailwindcss(), coursOuverts(), voixAudio(), interdirePdf(), limiterMedias()],
})
