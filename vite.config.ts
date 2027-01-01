import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Seuls PDF publiés : nos feuilles d'écriture (`npm run feuilles`). Le build s'arrête s'il en trouve un autre dans public/ ou dans dist/. */
function interdirePdf(): Plugin {
  const verifier = (dossier: string) => {
    const chemin = fileURLToPath(new URL(dossier, import.meta.url))
    const pdf = existsSync(chemin) ? readdirSync(chemin, { recursive: true, encoding: 'utf8' }).filter((f) => /\.pdf$/i.test(f) && !/^feuilles\/porte-\d\d\.pdf$/.test(f)) : []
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
      // Une récitation qu'on n'a pas encore l'accord de publier reste sur l'ordinateur : le site public ne l'annonce pas.
      const gardee = (f: string) => process.env.CI && f.startsWith('coran/') && voices[tracks[f]?.voice]?.provisoire
      const fichiers = existsSync(dossier) ? readdirSync(dossier, { recursive: true, encoding: 'utf8' }).filter((f) => /\.mp3$/i.test(f) && statSync(join(dossier, f)).size > 0 && !gardee(f)) : []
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
const EN_LIGNE = ['lire-l-arabe', 'pour-enfin-parler-comprendre-l-arabe']
/** Un cours ouvert en ligne chapitre par chapitre : le dernier chapitre ouvert. Le site annonce que la suite arrive. */
const CHAPITRES_EN_LIGNE: Record<string, number> = { 'pour-enfin-parler-comprendre-l-arabe': 14 }
/** Portes de « Lire l'arabe » réécrites en livre et ouvertes en ligne. Une porte absente de la liste garde en ligne son ancienne version. */
const PORTES_EN_LIGNE: number[] = Array.from({ length: 16 }, (_, i) => i + 1)

/**
 * Les cours que contient cette version du site : tous sur un ordinateur, seulement ceux d'`EN_LIGNE` sur le site public, que GitHub
 * construit (il définit `CI`). Un cours fermé n'a aucun fichier dans `dist/`, ni chapitre, ni histoire, ni dessin ; le site annonce son
 * manuel « Bientôt ». Même règle, porte par porte, pour celles qui sont réécrites en livre (`PORTES_EN_LIGNE`).
 */
function coursOuverts(): Plugin {
  const id = '\0virtual:courses'
  const dossiers = process.env.CI ? EN_LIGNE : ['*']
  const motifs = (fichier: string, racine = 'courses') => JSON.stringify(dossiers.map((dossier) => `/src/data/${racine}/${dossier}/${fichier}`))
  /** Les fichiers numérotés d'un cours : ceux de ses chapitres ouverts. */
  const numerotes = (suffixe: string, racine = 'courses') =>
    JSON.stringify(
      dossiers.flatMap((dossier) => {
        const dernier = process.env.CI ? CHAPITRES_EN_LIGNE[dossier] : undefined
        const noms = dernier ? Array.from({ length: dernier }, (_, i) => String(i + 1).padStart(2, '0')) : ['[0-9]*']
        return noms.map((nom) => `/src/data/${racine}/${dossier}/${nom}.${suffixe}`)
      }),
    )
  const livre = dossiers.some((dossier) => existsSync(fileURLToPath(new URL(`./src/data/livres/${dossier === '*' ? '' : dossier}`, import.meta.url))))
  const sommaire = fileURLToPath(new URL('./src/data/portes/index.json', import.meta.url))
  const portes = () => (JSON.parse(readFileSync(sommaire, 'utf8')) as { n: number; title: string }[]).filter(({ n }) => !process.env.CI || PORTES_EN_LIGNE.includes(n))
  return {
    name: 'cours-ouverts',
    resolveId: (source) => (source === 'virtual:courses' ? id : undefined),
    load: (module) =>
      module === id
        ? `const dernier = ${JSON.stringify(process.env.CI ? CHAPITRES_EN_LIGNE : {})}
const ouvert = (item) => dernier[item.slug] ? { ...item, total: item.chapters.length, chapters: item.chapters.filter(({ n }) => n <= dernier[item.slug]) } : item
export const courses = Object.values(import.meta.glob(${motifs('index.json')}, { eager: true, import: 'default' })).map(ouvert)
export const chapterFiles = import.meta.glob(${numerotes('json')}, { import: 'default' })
const cuts = import.meta.glob(${motifs('coupes.json', 'livres')}, { eager: true, import: 'default' })
export const storyBooks = Object.entries(import.meta.glob(${motifs('index.json', 'livres')}, { eager: true, import: 'default' })).map(([path, book]) => ({ ...ouvert(book), cuts: cuts[path.replace('index', 'coupes')] ?? {} }))
export const storyFiles = import.meta.glob(${numerotes('ts', 'livres')}, { import: 'default' })
export const loadBook = ${livre ? "() => import('/src/components/livre/Livre.tsx')" : 'undefined'}
export const doorBook = ${JSON.stringify(portes())}
export const doorFiles = ${portes().length ? `import.meta.glob(${JSON.stringify(portes().map(({ n }) => `/src/data/portes/${String(n).padStart(2, '0')}.ts`))}, { import: 'default' })` : '{}'}
export const loadDoor = ${portes().length ? "() => import('/src/components/porte/Porte.tsx')" : 'undefined'}`
        : undefined,
  }
}

export default defineConfig({
  // Site servi à la racine de son domaine : https://subuluna.fr/
  base: '/',
  plugins: [react(), tailwindcss(), coursOuverts(), voixAudio(), interdirePdf(), limiterMedias()],
})
