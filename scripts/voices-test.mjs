/**
 * Test isolé des voix, hors du site : cinq alifs longs (بَا لَا نَا سَا شَا) et la Porte 1.
 *
 *   npm run voices:test       puis npm run listen, http://127.0.0.1:4180/test
 *
 * Enregistre la voix de secours du Mac dans `essai/`, hors du site, de Git et du registre : elle sert de repère aux prises
 * humaines de `essai/humain/`, elle n'est ni jugée ni publiée. Un son dont la requête n'a pas changé n'est pas refait.
 * Puis mesure tout ce qui est là. La mesure dit quoi écouter d'abord, elle ne valide rien : seule l'oreille le fait.
 *
 * Azure n'est pas retenu. S'il y a pourtant une clé dans `.env`, il lit ces sons à la place du Mac (MP3 et WAV, environ 0,06 $).
 */
import { execFile } from 'node:child_process'
import { existsSync, writeFileSync } from 'node:fs'
import { relative } from 'node:path'
import { promisify } from 'node:util'
import { azureSettings, loadPlan, readBook, ROOT, unicodeFlaws } from './audio-book.mjs'
import { inTurn, modeOf, PRICE, speak, ssmlOf, utterance } from './azure.mjs'
import { itemsOf, prepareTakes, readRequests, saveRequests, scan, spokenPaths, trialFile } from './compare.mjs'
import { canDecode, toWav } from './waveform.mjs'

const run = promisify(execFile)
const book = readBook()
const plan = await loadPlan()
const { tier, ...azure } = azureSettings()
const cloud = Boolean(azure.key && azure.region)
/** Langue de la voix arabe du Mac, si elle est installée : celle que le navigateur annonce. */
const majed = existsSync('/usr/bin/say') ? /^Majed\s+(\w+)/m.exec((await run('say', ['-v', '?'])).stdout)?.[1].replace('_', '-') : undefined
prepareTakes(book)

const codes = (text) => [...text].map((char) => `U+${char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`).join(' ')
/** `say` compte en mots par minute : équivalence mesurée avec AVSpeechSynthesizer, le moteur vocal de macOS. */
const wordsPerMinute = (rate) => Math.round(43 + 122 * rate)

// ---------- Les requêtes et les sons ----------

const { made } = readRequests()
const requests = {}
for (const path of spokenPaths(book)) {
  const { say, browser } = plan.get(path)
  const { fix } = book.tracks[path]
  requests[path] = {
    Texte: `${codes(say)}\n${unicodeFlaws(say).join(', ') || 'NFC et NFD identiques, aucun signe invisible, aucune ligature'}`,
    ...(cloud ? { Azure: ssmlOf(utterance(plan.get(path), modeOf(plan.get(path), fix), fix).body, azure.voice) } : {}),
    Navigateur: `${JSON.stringify({ ...(majed ? { voice: 'Majed', lang: majed } : { lang: 'ar' }), text: browser.text, rate: browser.rate, pitch: 1, volume: 1 })}\n${codes(browser.text)}`,
  }
}

const errors = []
let chars = 0
let count = 0
/** Enregistre un son, sauf s'il existe déjà pour la même requête. Une clé refusée ou un serveur muet arrête tout. */
async function record(path, suffix, request, make) {
  const file = trialFile(book, path, suffix)
  if (existsSync(file) && made[relative(ROOT, file)] === request) return
  try {
    await make(file)
    made[relative(ROOT, file)] = request
    count++
  } catch (error) {
    errors.push(`${plan.get(path).tr} : ${error.message}`)
    return ![0, 401, 403].includes(error.status)
  }
}
const byAzure = (path) =>
  record(path, `${azure.voice.replace(/^\w+-\w+-|Neural$/g, '')}.mp3`, requests[path].Azure, async (mp3) => {
    const { data, body } = await speak(plan.get(path), { fix: book.tracks[path].fix, ...azure })
    writeFileSync(mp3, data)
    if (canDecode) await toWav(mp3, mp3.replace('.mp3', '.wav'))
    requests[path].Azure = ssmlOf(body, azure.voice)
    chars += body.length
  })
const byMac = ({ path }) =>
  record(path, 'mac.wav', requests[path].Navigateur, async (wav) => {
    const { text, rate } = plan.get(path).browser
    await run('say', ['-v', 'Majed', '-r', wordsPerMinute(rate), '-o', wav, '--file-format=WAVE', '--data-format=LEI16@22050', text], { env: { ...process.env, LANG: 'fr_FR.UTF-8' } })
  })

if (cloud) await inTurn(Object.keys(requests), tier, byAzure)
else if (majed) await inTurn(itemsOf(book), 'S0', byMac)
saveRequests({ requests, made })

// ---------- Ce qu'il y a à entendre ----------

const ms = (seconds) => `${Math.round(seconds * 1000)} ms`
const { items, unknown } = await scan(book)
const sounds = items.flatMap(({ tr, sounds }) => sounds.map((sound) => ({ tr, ...sound })))
console.table(sounds.map(({ tr, voice, duration, high, low, doubt }) => ({ Son: tr, Voix: voice, Durée: ms(duration), 'Hauteur, au plus haut puis à la fin': `${Math.round(high)} → ${Math.round(low)} Hz`, 'À écouter de près': doubt ?? '' })))
console.log(`${count} son(s) enregistré(s), ${sounds.length} à écouter${chars ? `, ${chars.toLocaleString('fr-FR')} caractères facturés, environ ${((chars * PRICE) / 1e6).toFixed(2).replace('.', ',')} $` : ''}.`)
for (const { file, why } of unknown) console.log(`Mis de côté : ${file} (${why})`)
console.log('Écouter et comparer : npm run listen, http://127.0.0.1:4180/test. La mesure ne valide rien.')
for (const error of errors) console.error(`Échec, ${error}`)
if (errors.length || !sounds.length) process.exit(1)
