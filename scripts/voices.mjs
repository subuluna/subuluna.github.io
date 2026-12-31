/**
 * Registre des voix du site, `public/audio/manifest.json` : d'où vient chaque fichier, et ce qui manque encore.
 *
 *   npm run voices                                    état du registre
 *   npm run voices -- --human "Nom" --licence "CC0" [--link https://…]   déclare les fichiers déposés à la main
 */
import { parseArgs } from 'node:util'
import { loadPlan, PRIORITIES, readBook, saveBook, STATUS, syncBook } from './audio-book.mjs'

const { values: options } = parseArgs({
  options: {
    human: { type: 'string' },
    licence: { type: 'string' },
    link: { type: 'string' },
  },
})
const stop = (message) => {
  console.error(message)
  process.exit(1)
}

const plan = await loadPlan()
const book = readBook()
const dropped = syncBook(book, plan)

// ---------- Voix humaine déposée à la main ----------

if (options.human) {
  if (!options.licence) stop('Indiquer la licence de la voix : --licence "CC0", ou l’accord écrit de la personne.')
  if (!dropped.length) stop('Aucun nouveau fichier dans public/audio/ : déposer les MP3 sous le nom donné par le registre, puis relancer.')
  book.voices[options.human] = { kind: 'humaine', name: options.human, licence: options.licence, ...(options.link ? { link: options.link } : {}) }
  for (const path of dropped) book.tracks[path].voice = options.human
  console.log(`${dropped.length} piste(s) déclarée(s) pour ${options.human}, à écouter : ${dropped.join(', ')}`)
} else if (dropped.length) {
  console.log(`${dropped.length} fichier(s) déposé(s) à la main, à déclarer avec --human "Nom" --licence "…" : ${dropped.join(', ')}\n`)
}
saveBook(book)

// ---------- État du registre ----------

const ours = (track) => book.voices[track.voice]?.kind === 'cours'
const rows = Object.fromEntries(
  Object.entries(PRIORITIES).map(([priority, label]) => {
    const group = Object.values(book.tracks).filter((track) => track.priority === Number(priority))
    const count = (test) => group.filter(test).length
    return [
      `${priority}. ${label}`,
      {
        Pistes: group.length,
        'Autres voix': count((track) => track.voice && !ours(track)),
        'Voix des cours': count(ours),
        Manquantes: count((track) => !track.voice),
        Validées: count((track) => track.status === STATUS.ok),
        'À refaire': count((track) => track.status === STATUS.redo),
      },
    ]
  }),
)
console.table(rows)
const rejected = Object.keys(book.tracks).filter((path) => book.tracks[path].status === STATUS.redo)
if (rejected.length) console.log(`${rejected.length} piste(s) à refaire : ${rejected.join(', ')}`)
