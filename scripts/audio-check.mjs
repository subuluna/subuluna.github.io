/**
 * Audit de `public/audio/` contre ce que le site peut lire et contre le registre `manifest.json` :
 *
 *   npm run audio                 résumé
 *   npm run audio -- --detail     avec la liste des pistes à enregistrer, dans l'ordre où les enregistrer
 *
 * Échoue si un fichier publié est vide, illisible, silencieux, trop lourd (1 Mo), orphelin, sans voix ni licence déclarées,
 * d'une durée incohérente ou coupé en plein son, si une voyelle longue ne dure pas nettement plus que sa courte ou
 * faiblit en route, si deux pistes se mélangent, ou si un texte cache un signe qui ferait trébucher une voix. Une piste
 * sans fichier est signalée, sans bloquer : le site prend alors la voix de secours du navigateur et l'affiche.
 * Une voix `provisoire` (nom ou licence à confirmer) passe sur un ordinateur, mais bloque la mise en ligne.
 */
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileOf, hashOf, HOUSE, loadPlan, readBook, ROOT, STATUS, unicodeFlaws } from './audio-book.mjs'
import { mp3Duration } from './mp3-duration.mjs'
import { canDecode, flawOf, HUMAN_DIP_LIMIT, isCut, isSilent, LONG_RATIO, measure, readWav, toWav } from './waveform.mjs'

const LIMIT = 1024 * 1024
const AUDIO = /\.(mp3|ogg|oga|opus|wav|m4a|aac|flac|weba)$/i

/** Défauts déjà mesurés, par empreinte du son : un fichier inchangé ne se décode qu'une fois, tant que la mesure ne change pas. */
const CACHE = join(ROOT, 'node_modules/.cache/audio-check.json')
const RULES = hashOf(readFileSync(join(ROOT, 'scripts/waveform.mjs')))
function readCache() {
  try {
    const { rules, flaws } = JSON.parse(readFileSync(CACHE, 'utf8'))
    return rules === RULES ? flaws : []
  } catch {
    return []
  }
}

const plan = await loadPlan()
const timesIn = (file) => JSON.parse(readFileSync(join(ROOT, 'src/data/adventures', file), 'utf8'))
const [NARRATIONS, HOUSE_NARRATIONS] = [timesIn('narrations.json'), timesIn('narrations-subuluna.json')]
const book = readBook()
const items = [...plan.values()]
const problems = []
const seconds = (value) => `${value.toFixed(2)} s`

// 1. Les fichiers publiés : tous attendus, tous déclarés.
for (const folder of ['public', 'src'])
  for (const file of readdirSync(join(ROOT, folder), { recursive: true, encoding: 'utf8' })) {
    if (!AUDIO.test(file)) continue
    const size = statSync(join(ROOT, folder, file)).size
    if (size >= LIMIT) problems.push(`${folder}/${file} : ${(size / LIMIT).toFixed(2)} Mo, 1 Mo au plus`)
    if (folder === 'public' && !plan.has(file.replace(/^audio\//, ''))) problems.push(`public/${file} : ${process.env.CI ? 'aucun cours ouvert en ligne ne le joue (EN_LIGNE, vite.config.ts)' : 'le site ne le joue jamais'}`)
  }

const durations = new Map()
for (const { path, kind, door, tracks } of items) {
  if (!existsSync(fileOf(path))) continue
  const data = readFileSync(fileOf(path))
  const duration = data.length ? mp3Duration(data) : 0
  if (!duration) {
    problems.push(`${path} : ${data.length ? 'MP3 illisible' : 'fichier vide'}`)
    continue
  }
  durations.set(path, duration)
  // Large : le débit d'une voix varie ; on ne veut attraper que les fichiers coupés ou pleins de silence.
  const hint = tracks[0].durationHint
  if (hint && (duration < hint * 0.4 || duration > hint * 3 + 0.5)) problems.push(`${path} : ${seconds(duration)}, environ ${seconds(hint)} attendues`)
  if (kind === 'chapitre') {
    // La scène suit sa narration : sans les instants de chaque réplique, les images et les sous-titres partiraient de leur côté.
    const ours = path.startsWith(HOUSE)
    const end = (ours ? HOUSE_NARRATIONS : NARRATIONS)[door]?.at(-1)[2]
    if (!end || end > duration) problems.push(`${path} : ${end ? `${seconds(duration)}, mais sa dernière réplique finit à ${seconds(end)}` : 'narration pas encore calée sur les images'} (src/data/adventures/narrations${ours ? '-subuluna' : ''}.json)`)
    continue
  }
  const entry = book.tracks[path]
  if (!entry?.voice || !book.voices[entry.voice]?.licence) problems.push(`${path} : voix ou licence non déclarée (npm run voices)`)
  else if (entry.hash !== hashOf(data)) problems.push(`${path} : le fichier a changé depuis sa déclaration (npm run voices)`)
}

// 2. Les voyelles longues : deux temps contre un.
const longs = items.filter((item) => item.long)
let compared = 0
for (const { path } of longs) {
  const shortPath = path.replace(/(a|i|u)\1\.mp3$/, '$1.mp3')
  if (!plan.has(shortPath)) problems.push(`${path} : voyelle courte introuvable`)
  const [long, short] = [durations.get(path), durations.get(shortPath)]
  if (!long || !short) continue
  compared++
  if (long < short * LONG_RATIO) problems.push(`${path} : ${seconds(long)} contre ${seconds(short)} pour la courte, la prolongation ne s’entend pas`)
}

// 3. La forme d'onde : aucun fichier silencieux, aucun son coupé à la fin, aucune voyelle longue qui faiblit. L'oreille a le dernier mot : une piste validée passe.
const published = items.filter(({ path, kind }) => kind !== 'chapitre' && durations.has(path))
const recorded = canDecode ? published.filter(({ path }) => book.tracks[path]?.status !== STATUS.ok) : []
const flaws = new Map(readCache())
const isHuman = ({ path }) => book.voices[book.tracks[path]?.voice]?.kind === 'humaine'
const keyOf = (item) => `${hashOf(readFileSync(fileOf(item.path)))}${item.long ? ' longue' : ''}${isHuman(item) ? ' humaine' : ''}`
const inspect = (item, sound) => (isSilent(sound) ? 'aucun son' : flawOf(item.long ? measure(sound) : { dip: 0, cut: isCut(sound) }, undefined, isHuman(item) ? HUMAN_DIP_LIMIT : undefined))
const queue = recorded.filter((item) => !flaws.has(keyOf(item)))
const folder = mkdtempSync(join(tmpdir(), 'voix-'))
await Promise.all(
  Array.from({ length: 3 }, async (_, worker) => {
    for (let item; (item = queue.pop()); ) {
      const wav = join(folder, `${worker}.wav`)
      await toWav(fileOf(item.path), wav)
      flaws.set(keyOf(item), inspect(item, readWav(readFileSync(wav))))
    }
  }),
)
rmSync(folder, { recursive: true })
for (const item of recorded) {
  const flaw = flaws.get(keyOf(item))
  if (flaw) problems.push(`${item.path} : ${flaw}, à écouter (npm run listen)`)
}
if (recorded.length) {
  mkdirSync(dirname(CACHE), { recursive: true })
  writeFileSync(CACHE, JSON.stringify({ rules: RULES, flaws: [...flaws] }))
}

// 4. Rien ne se mélange : un nom de fichier par piste, une lecture par fichier, un texte par syllabe, un son par lecture.
const unique = (label, entries) => {
  const seen = new Map()
  for (const [key, path] of entries) {
    if (seen.has(key)) problems.push(`${path} et ${seen.get(key)} : ${label}`)
    else seen.set(key, path)
  }
}
/** Deux graphies d'un même mot, l'une plus vocalisée que l'autre : `اسْم` et `اِسْم`. Un signe contradictoire en fait deux mots. */
const sameWord = (a, b) => {
  const [x, y] = [a, b].map((text) => text.match(/\P{M}\p{M}*/gu))
  return x.length === y.length && x.every((sign, i) => sign === y[i] || (sign[0] === y[i][0] && (sign.length === 1 || y[i].length === 1)))
}
const voiced = items.filter((item) => item.kind !== 'chapitre')
unique('même nom, à la casse près', items.map(({ path }) => [path.toLowerCase(), path]))
// Chaque voix a la sienne : la même syllabe existe une fois par voix.
for (const ours of [true, false]) unique('même syllabe', voiced.filter(({ path, kind }) => kind === 'syllabe' && path.startsWith(HOUSE) === ours).map(({ path, say }) => [say, path]))
unique('même enregistrement pour deux lectures', [...new Map(voiced.filter(({ path }) => durations.has(path)).map(({ path, say }) => [say, path])).values()].map((path) => [hashOf(readFileSync(fileOf(path))), path]))
for (const { path, say, tracks } of voiced) {
  const others = tracks.map((track) => track.say ?? track.text).filter((reading) => !sameWord(reading, say))
  if (others.length) problems.push(`${path} : un seul fichier pour ${say} et ${others.join(', ')}`)
  const flaws = unicodeFlaws(say)
  if (flaws.length) problems.push(`${path} : ${flaws.join(', ')} dans « ${say} »`)
}

// 5. Une voix au nom ou à la licence encore à confirmer ne sort pas de cet ordinateur : GitHub définit `CI`.
const pending = Object.values(book.voices).filter((voice) => voice.provisoire && published.some(({ path }) => book.voices[book.tracks[path]?.voice] === voice))
const toConfirm = `nom ou licence à confirmer avant la mise en ligne : ${pending.map((voice) => voice.name).join(', ')}`
if (pending.length && process.env.CI) problems.push(toConfirm)

// 6. Rapport.
const labels = { lettre: 'Noms des lettres', syllabe: 'Syllabes', mot: 'Mots', phrase: 'Phrases', chapitre: 'Narrations (facultatives)' }
/** Un son de porte compte une fois : dans l'autre voix s'il y est, sinon dans la première. */
const replaced = new Set(items.flatMap(({ path }) => (path.startsWith(HOUSE) && durations.has(path) ? [path.slice(HOUSE.length)] : [])))
console.table(
  Object.fromEntries(
    Object.entries(labels).map(([kind, label]) => {
      const group = items.filter((item) => item.kind === kind && !replaced.has(item.path))
      const present = group.filter((item) => durations.has(item.path))
      // Les narrations sont hors du registre ; celles du dossier d'origine sont enregistrées par une personne.
      const human = kind === 'chapitre' ? present.filter(({ path }) => !path.startsWith(HOUSE)).length : present.filter((item) => book.voices[book.tracks[item.path]?.voice]?.kind === 'humaine').length
      return [label, { Attendues: group.length, 'Autres voix': human, 'Voix des cours': present.length - human, 'Voix de secours': kind === 'chapitre' ? 0 : group.length - present.length }]
    }),
  ),
)
console.log(`Voyelles longues : ${longs.length} pistes, ${compared} comparées à leur courte.`)
console.log(canDecode ? `Fin des sons : ${recorded.length} vérifiée(s), ${published.length - recorded.length} déjà validée(s) à l’oreille.` : 'Fin des sons : non mesurée, il faut un Mac.')
const heard = (status) => Object.values(book.tracks).filter((track) => track.status === status).length
if (pending.length) console.log(`Voix : ${toConfirm}.`)
console.log(`Écoute : ${heard(STATUS.ok)} validées, ${heard(STATUS.todo)} à écouter, ${heard(STATUS.redo)} à refaire (npm run listen).`)
if (process.argv.includes('--detail')) {
  console.log('\nÀ enregistrer, dans l’ordre où les enregistrer (consignes : public/audio/README.md) :')
  const human = ({ path }) => durations.has(path) && book.voices[book.tracks[path]?.voice]?.kind === 'humaine'
  for (const item of items.filter((item) => item.kind !== 'chapitre' && !replaced.has(item.path) && !human(item)).sort((a, b) => a.priority - b.priority))
    console.log(`  ${item.priority}  ${item.path.padEnd(44)} ${item.say}  ${item.tr}, environ ${seconds(item.tracks[0].durationHint)}`)
}
if (problems.length) {
  console.error(`\n${problems.length} problème(s) audio :\n  ${problems.slice(0, 60).join('\n  ')}${problems.length > 60 ? `\n  … et ${problems.length - 60} autres` : ''}`)
  process.exit(1)
}
console.log(`Audio : aucun fichier vide, ${canDecode ? 'silencieux, ' : ''}trop lourd, orphelin, sans licence ou de durée incohérente ; ${canDecode ? 'aucun son coupé ; ' : ''}aucune piste mélangée ; textes propres.`)
