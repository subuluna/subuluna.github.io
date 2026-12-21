/**
 * Génère src/data/adventures/lire-l-arabe.json : les « portes » jouables de « Lire l'arabe ».
 *
 *   npm run adventures          (ou SUBULUNA_DIR=/autre/chemin npm run adventures)
 *
 * Lecture seule dans le dépôt source : seulement data/chapter_XX.json (fiche leçon tirée du PDF validé)
 * et, s'il existe, le minutage de la voix (out/.cache/chapter_XX/voix/manifest.json).
 * Jamais transcriptions/, logs/, session/, inventaire.json ni progress.json.
 *
 * Un chapitre n'est gardé que si sa série a une validation éditoriale et si son mot-repère
 * est « ok » et conforme au PDF. Aucun média n'est copié ici : voir src/assets/media/README.md.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = process.env.SUBULUNA_DIR ?? '/Volumes/Works/Subuluna'
const OUT = join(ROOT, 'src/data/adventures/lire-l-arabe.json')

const readJson = (...path) => JSON.parse(readFileSync(join(SOURCE, ...path), 'utf8'))
const round = (value) => Math.round(value * 100) / 100

/** Durée estimée d'une phrase quand la voix n'a pas été minutée. */
const estimate = (dit) => dit.duree ?? (dit.lang === 'fr' ? Math.max(1.2, dit.texte.length / 15) : 0.9)

function cuesOf(lecon, timing) {
  const cues = []
  let clock = 0
  for (const segment of lecon.segments) {
    const timed = timing?.segments.find((item) => item.id === segment.id)
    segment.dits.forEach((dit, i) => {
      const measured = timed?.dits[i]
      const start = measured ? measured.debut : clock
      const end = measured ? measured.fin + (dit.pause ?? 0) : clock + estimate(dit) + (dit.pause ?? 0)
      clock = end
      cues.push({
        segment: segment.id,
        plan: segment.plan ?? 'groupe',
        start: round(start),
        end: round(end),
        ...(dit.lang === 'ar' ? { ar: dit.texte, tr: dit.translit ?? '' } : { fr: dit.texte }),
      })
    })
  }
  return cues
}

const chapters = []
for (let n = 1; n <= 99; n++) {
  const file = join(SOURCE, 'data', `chapter_${String(n).padStart(2, '0')}.json`)
  if (!existsSync(file)) break
  const data = readJson('data', `chapter_${String(n).padStart(2, '0')}.json`)
  const { lecon, source } = data
  const word = lecon.mot_repere
  if (!source?.validation_editoriale || word?.statut !== 'ok' || word?.pdf !== 'conforme') {
    console.warn(`Chapitre ${n} écarté : validation ou mot-repère manquant.`)
    continue
  }
  const timingFile = join('out', '.cache', `chapter_${String(n).padStart(2, '0')}`, 'voix', 'manifest.json')
  const timing = existsSync(join(SOURCE, timingFile)) ? readJson(timingFile) : null
  const arabic = (segment) => segment.dits.filter((dit) => dit.lang === 'ar').map((dit) => ({ ar: dit.texte, tr: dit.translit ?? '' }))
  const intro = lecon.segments.find((segment) => segment.type === 'intro')
  const workshop = lecon.segments.find((segment) => segment.type === 'voyelles') ?? lecon.segments.find((segment) => segment.type === 'mots')
  const notions = lecon.segments.filter((segment) => segment.id.startsWith('notion-'))
  chapters.push({
    n,
    title: data.titre,
    letters: intro ? arabic(intro) : [],
    workshop: workshop ? { kind: workshop.type === 'voyelles' ? 'voyelles' : 'mots', title: workshop.titre, items: arabic(workshop) } : null,
    notions: notions.map((segment) => ({
      title: segment.titre,
      text: segment.dits.find((dit) => dit.lang === 'fr')?.texte ?? '',
      items: arabic(segment),
    })),
    word: { ar: word.ar, tr: word.translit, fr: word.fr },
    cues: cuesOf(lecon, timing),
    timed: Boolean(timing && !timing.estime),
  })
}

if (!chapters.length) {
  console.error('Aucun chapitre trouvé : vérifiez SUBULUNA_DIR.')
  process.exit(1)
}
mkdirSync(dirname(OUT), { recursive: true })
writeFileSync(OUT, `${JSON.stringify({ course: 'lire-l-arabe', chapters }, null, 1)}\n`)
console.log(`${chapters.length} portes écrites dans ${OUT}`)
