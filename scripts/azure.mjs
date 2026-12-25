/**
 * Synthèse vocale Azure : phonétique, requête et prix. Vérifié le 23 décembre 2026.
 *
 * - Droits : seul le niveau payant donne l'usage des voix produites, commercial compris (« For Customers of the paid tier
 *   TTS Service only ») : https://www.microsoft.com/licensing/terms/productoffering/MicrosoftAzure/MCA
 * - La voix doit être présentée comme synthétique : https://learn.microsoft.com/legal/ai-code-of-conduct
 * - Prix S0 : https://azure.microsoft.com/pricing/details/speech/ ; le balisage est facturé, sauf <speak> et <voice> :
 *   https://learn.microsoft.com/azure/ai-services/speech-service/text-to-speech#billable-characters
 */
import { mp3Duration } from './mp3-duration.mjs'

/** Dollars par million de caractères (S0, voix neuronales). */
export const PRICE = 15

/** Signes admis pour l'arabe : https://learn.microsoft.com/azure/ai-services/speech-service/speech-ssml-phonetic-sets#ar-egar-sa */
const PHONES = /^(?:tˤ|dˤ|sˤ|ðˤ|[aiu]ː?|[bdktqʔfhħsθzðɣxʃjwlmnrʕ])+$/
const SOUNDS = [
  ['th', 'θ', 'ث'],
  ['kh', 'x', 'خ'],
  ['dh', 'ð', 'ذ'],
  ['sh', 'ʃ', 'ش'],
  ['gh', 'ɣ', 'غ'],
  ...Object.entries({ ṯ: 'θ', ḫ: 'x', ḏ: 'ð', š: 'ʃ', ġ: 'ɣ', ʾ: 'ʔ', ʿ: 'ʕ', ḥ: 'ħ', ṣ: 'sˤ', ḍ: 'dˤ', ṭ: 'tˤ', ẓ: 'ðˤ', y: 'j', â: 'aː', î: 'iː', û: 'uː', '-': '' }),
]

/**
 * Translittération relue → phonétique : *bâbun* → `baːbun`. Rien pour une phrase, ni pour un mot en jîm : la table
 * d'Azure ne donne que le `g` égyptien, donc la voix lit alors le texte vocalisé.
 */
export function ipaOf(tr, ar) {
  if (/\s/.test(tr) || /ج/.test(ar)) return null
  let rest = tr.toLowerCase().normalize('NFC')
  let ipa = ''
  while (rest) {
    const [from, to, letter] = SOUNDS.find(([sign]) => rest.startsWith(sign)) ?? [rest[0], rest[0]]
    // *sh* peut noter س + ه : la lettre arabe doit être là.
    if (letter && !ar.includes(letter)) return null
    ipa += to
    rest = rest.slice(from.length)
  }
  if (/^[aiu]/.test(ipa)) ipa = `ʔ${ipa}`
  return PHONES.test(ipa) ? ipa : null
}

/** Débit : posé pour un débutant, plus lent encore pour une voyelle longue, qui doit durer deux temps. */
const RATE = { lettre: '-15%', syllabe: '-15%', longue: '-35%', mot: '-15%', phrase: '-10%' }
const escape = (text) => text.replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char])

/** Contenu facturé d'une requête. `fix` (dans le registre) corrige une piste : `say`, `ipa` ou `rate`. */
export function utterance(item, mode, fix = {}) {
  const say = escape((fix.say ?? item.say).normalize('NFC'))
  const ipa = mode === 'ipa' && (fix.ipa ?? ipaOf(item.tr, item.say))
  const rate = fix.rate ?? RATE[item.long ? 'longue' : item.kind]
  const text = ipa ? `<phoneme alphabet="ipa" ph="${escape(ipa)}">${say}</phoneme>` : say
  return { ipa: ipa || null, body: `<mstts:silence type="Leading-exact" value="40ms"/><mstts:silence type="Tailing-exact" value="80ms"/><prosody rate="${rate}">${text}</prosody>` }
}

export class AzureError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** La requête telle qu'Azure la reçoit. */
export const ssmlOf = (body, voice) =>
  `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${voice.slice(0, 5)}"><voice name="${voice}">${body}</voice></speak>`

/** Phonétique imposée pour les lettres et syllabes isolées ; texte vocalisé pour les mots et les phrases. */
export const modeOf = (item, fix = {}) => fix.mode ?? (item.kind === 'lettre' || item.kind === 'syllabe' ? 'ipa' : 'texte')

/** La voix d'un élément, telle que le lot la demande : `data` (MP3), `mode` et `body` réellement servis. */
export async function speak(item, { fix, mode = modeOf(item, fix), ...settings }) {
  const { ipa, body } = utterance(item, mode, fix)
  try {
    return { data: await synthesize(body, { ...settings, kind: item.kind }), mode: ipa ? 'ipa' : 'texte', body }
  } catch (error) {
    // Un signe phonétique refusé par cette voix : le texte vocalisé prend le relais.
    if (error.status !== 400 || !ipa) throw error
    return speak(item, { fix, mode: 'texte', ...settings })
  }
}

/** Passe chaque élément à `make`, quatre à la fois ; au niveau gratuit F0, un par un, 20 requêtes par minute. `make` rend `false` pour tout arrêter. */
export async function inTurn(items, tier, make) {
  const pending = [...items]
  const free = tier !== 'S0'
  const worker = async () => {
    while (pending.length) {
      const started = Date.now()
      if ((await make(pending.shift())) === false) pending.length = 0
      if (free && pending.length) await wait(Math.max(0, 3100 - (Date.now() - started)))
    }
  }
  await Promise.all(Array.from({ length: free ? 1 : 4 }, worker))
}

/** Une piste MP3. Patiente si Azure le demande (429) ; une clé refusée arrête tout, un texte refusé (400) ne vaut que pour la piste. */
export async function synthesize(body, { key, region, voice, kind, endpoint = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1` }) {
  for (let attempt = 0; ; attempt++) {
    let response
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': key,
          'Content-Type': 'application/ssml+xml',
          'X-Microsoft-OutputFormat': `audio-24khz-${kind === 'phrase' ? 48 : 96}kbitrate-mono-mp3`,
          'User-Agent': 'audio-generator',
        },
        body: ssmlOf(body, voice),
        signal: AbortSignal.timeout(30_000),
      })
    } catch (error) {
      if (attempt >= 4) throw new AzureError(0, `Azure ne répond pas (${error.cause?.code ?? error.name})`)
      await wait(1000 * 2 ** attempt)
      continue
    }
    if (response.ok) {
      const data = Buffer.from(await response.arrayBuffer())
      if (!(mp3Duration(data) >= 0.1)) throw new AzureError(204, 'Azure a rendu un son vide')
      return data
    }
    if (response.status === 401 || response.status === 403) throw new AzureError(response.status, 'Azure refuse la clé : vérifier AZURE_SPEECH_KEY et AZURE_SPEECH_REGION dans .env')
    if ((response.status === 429 || response.status >= 500) && attempt < 6) {
      await wait(1000 * (Number(response.headers.get('retry-after')) || 2 ** attempt))
      continue
    }
    throw new AzureError(response.status, `Azure a refusé la requête (${response.status} ${response.statusText})`)
  }
}
