/**
 * Voix arabes du site : premier lot de synthèse Azure, puis remplacement piste par piste par une voix humaine.
 * Le registre `public/audio/manifest.json` dit d'où vient chaque fichier ; une voix humaine n'est jamais écrasée.
 *
 *   npm run voices                                    état du lot et coût de ce qui manque ; n'envoie rien
 *   npm run voices -- --generate --control            les cinq alifs longs témoins, à valider avant tout le reste
 *   npm run voices -- --generate                      génère ce qui manque et ce qui est marqué « à refaire »
 *   npm run voices -- --generate --door 1             la porte 1 seulement (ou --priority 2, --only mots/baabun.mp3)
 *   npm run voices -- --generate --door 1 --out essai --mode ipa    essai dans un dossier, hors du site
 *   npm run voices -- --human "Nom" --licence "CC0" [--link https://…]   déclare les fichiers déposés à la main
 *
 * La clé se lit dans `.env` (modèle : `.env.example`).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { azureSettings, CONTROL, fileOf, hashOf, loadPlan, PRIORITIES, readBook, saveBook, STATUS, syncBook, unicodeFlaws } from './audio-book.mjs'
import { inTurn, modeOf, PRICE, speak, utterance } from './azure.mjs'

const { values: options } = parseArgs({
  options: {
    generate: { type: 'boolean' },
    control: { type: 'boolean' },
    door: { type: 'string' },
    priority: { type: 'string' },
    only: { type: 'string' },
    mode: { type: 'string' },
    out: { type: 'string' },
    human: { type: 'string' },
    licence: { type: 'string' },
    link: { type: 'string' },
    /** Garde-fou : au-delà, rien ne part. */
    'max-chars': { type: 'string', default: '300000' },
  },
})
const stop = (message) => {
  console.error(message)
  process.exit(1)
}
if (options.mode && !['ipa', 'texte'].includes(options.mode)) stop('--mode : ipa ou texte.')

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
if (!options.out) saveBook(book)

// ---------- État du lot ----------

const synthetic = (track) => book.voices[track.voice]?.kind === 'synthèse'
const rows = Object.fromEntries(
  Object.entries(PRIORITIES).map(([priority, label]) => {
    const group = Object.values(book.tracks).filter((track) => track.priority === Number(priority))
    const count = (test) => group.filter(test).length
    return [
      `${priority}. ${label}`,
      {
        Pistes: group.length,
        Humaines: count((track) => track.voice && !synthetic(track)),
        Azure: count(synthetic),
        Manquantes: count((track) => !track.voice),
        Validées: count((track) => track.status === STATUS.ok),
        'À refaire': count((track) => track.status === STATUS.redo),
      },
    ]
  }),
)
console.table(rows)
const rejected = Object.keys(book.tracks).filter((path) => book.tracks[path].status === STATUS.redo && !synthetic(book.tracks[path]))
if (rejected.length) console.log(`${rejected.length} voix humaine(s) à refaire : déposer un nouvel enregistrement, ou supprimer le fichier pour qu’Azure prenne la suite : ${rejected.join(', ')}`)

// ---------- Ce qui reste à générer ----------

const only = options.only?.split(',')
const queue = [...plan.values()]
  .filter(({ path, kind, door, priority }) => {
    if (kind === 'chapitre') return false
    const track = book.tracks[path]
    if (options.control && !CONTROL.includes(path)) return false
    if (options.door && door !== Number(options.door)) return false
    if (options.priority && priority !== Number(options.priority)) return false
    if (only && !only.includes(path)) return false
    if (options.out) return true
    return !track.voice || (synthetic(track) && (track.status === STATUS.redo || only))
  })
  .sort((a, b) => a.priority - b.priority)
const chars = queue.reduce((total, item) => {
  const { fix } = book.tracks[item.path]
  return total + utterance(item, options.mode ?? modeOf(item, fix), fix).body.length
}, 0)
console.log(`${queue.length} piste(s) à générer : ${chars.toLocaleString('fr-FR')} caractères facturés, environ ${((chars * PRICE) / 1e6).toFixed(2).replace('.', ',')} $ au tarif S0 (${PRICE} $ le million).`)

if (!options.generate) {
  if (queue.length) console.log('Rien n’a été envoyé. Pour générer : npm run voices -- --generate')
  process.exit(0)
}
if (!queue.length) process.exit(0)

// ---------- Génération ----------

// Un défaut de voyelle longue se paierait sur tout le lot : avant l'écoute des témoins, seuls passent la porte 1 et les pistes nommées.
const unheard = CONTROL.filter((path) => book.tracks[path].status !== STATUS.ok)
if (unheard.length && !only && queue.some(({ path, door }) => door !== 1 && !CONTROL.includes(path)))
  stop(`Lot bloqué : ${unheard.length} alif(s) long(s) témoin(s) à valider d'abord (${unheard.map((path) => book.tracks[path].text).join(', ')}).
  1. npm run voices:test                        comparer les voix et leur forme d'onde
  2. npm run voices -- --generate --control     créer les cinq pistes
  3. npm run listen                             les écouter et les valider`)

const dirty = queue.filter(({ say }) => unicodeFlaws(say).length)
if (dirty.length) stop(`Texte à corriger avant l'envoi : ${dirty.map(({ path, say }) => `${path} (${unicodeFlaws(say).join(', ')})`).join(', ')}`)
const { key, region, tier, voice, endpoint } = azureSettings()
if (!key || !region) stop('Clé absente : copier .env.example sous le nom .env, puis y mettre AZURE_SPEECH_KEY et AZURE_SPEECH_REGION.')
if (tier !== 'S0' && !options.out) stop('Le niveau gratuit F0 ne donne pas le droit de publier les voix : passer la ressource en S0, ou faire un essai avec --out essai.')
if (!/^ar-[A-Z]{2}-\w+Neural$/.test(voice)) stop(`Voix inattendue : ${voice}.`)
if (chars > Number(options['max-chars'])) stop(`${chars} caractères dépassent le garde-fou de ${options['max-chars']} : réduire le lot ou relever --max-chars.`)

if (!options.out)
  book.voices[voice] = {
    kind: 'synthèse',
    name: `Microsoft Azure, voix ${voice.replace(/^ar-[A-Z]{2}-|Neural$/g, '')}`,
    licence: 'Usage accordé aux clients du niveau payant (S0)',
    link: 'https://www.microsoft.com/licensing/terms/productoffering/MicrosoftAzure/MCA',
  }

const failed = []
let done = 0
let fatal = null
async function make(item) {
  const { data, mode } = await speak(item, { fix: book.tracks[item.path].fix, mode: options.mode, key, region, voice, endpoint })
  const target = options.out ? join(resolve(options.out), item.path.replace(/\.mp3$/, `.${mode}.mp3`)) : fileOf(item.path)
  mkdirSync(dirname(target), { recursive: true })
  if (!options.out) {
    // Le registre d'abord : si tout s'arrête ici, la piste sans fichier sera simplement refaite.
    // Il est relu à chaque fois, pour garder les avis donnés entre-temps dans la page d'écoute.
    const fresh = readBook()
    const { note, page, ...kept } = fresh.tracks[item.path]
    // Une voix humaine déposée pendant la génération garde sa place.
    if (existsSync(target) && hashOf(readFileSync(target)) !== kept.hash) return false
    fresh.voices[voice] = book.voices[voice]
    fresh.tracks[item.path] = { ...kept, voice, status: STATUS.todo, hash: hashOf(data), mode }
    saveBook(fresh)
  }
  writeFileSync(target, data)
  return true
}

await inTurn(queue, tier, async (item) => {
  try {
    if (await make(item)) done++
    else console.log(`  ${item.path} : voix humaine déposée entre-temps, gardée`)
    if (done % 50 === 0) console.log(`  ${done}/${queue.length}`)
  } catch (error) {
    if (error.status === undefined) throw error
    failed.push(`${item.path} (${item.say}) : ${error.message}`)
    if ([0, 401, 403].includes(error.status)) fatal = error
  }
  return !fatal
})

console.log(`${done} piste(s) générée(s)${options.out ? ` dans ${options.out}` : ''}, voix ${voice}.`)
if (fatal) stop(fatal.message)
if (failed.length) stop(`${failed.length} échec(s), à relancer :\n  ${failed.join('\n  ')}`)
if (!options.out) console.log('Ensuite : npm run audio (durées), puis npm run listen (écouter et valider).')
