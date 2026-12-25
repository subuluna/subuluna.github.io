/**
 * Forme d'onde d'une syllabe à voyelle longue : la voyelle est-elle tenue jusqu'au bout ?
 * Deux défauts s'entendent comme un « r » : le son faiblit un instant puis repart, ou la voix se casse en pulsations isolées.
 * La mesure signale ce qu'il faut écouter ; elle ne remplace pas l'oreille.
 */
import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { promisify } from 'node:util'

const run = promisify(execFile)

/** Trames de 10 ms, tous les 2,5 ms. */
const WINDOW = 0.01
const HOP = 0.0025
/** Creux d'une coupure, en décibels. Mesuré sur la voix du Mac : 1,2 au plus pour un alif tenu, 5 pour trois alifs, 15 et plus pour un vrai « r ». */
const DIP_LIMIT = 3
/**
 * Le même creux pour une voix humaine, dont la force varie d'elle-même. Mesuré sur 84 voyelles longues choisies à l'oreille :
 * 6,9 au plus. Au-delà de 8, la voix s'interrompt vraiment.
 */
export const HUMAN_DIP_LIMIT = 8
/** Une remontée à plus de 20 dB sous la voix n'est que l'écho de la pièce : la voyelle était déjà finie. Mesuré : de -20 à -30 sur 27 sons tenus. */
const ECHO = 20
/** Plus grave que toute voix, en hertz : un choc de table ou de micro. */
const RUMBLE = 80
/**
 * Chute de hauteur au-delà de laquelle la voix se casse. Mesuré : la voix du Mac finit à 0,41 ou 0,45 fois son plus haut sur
 * `بَا`, `لَا`, `نَا` et `سَا`, où l'oreille entend un « r » ; cinq voix humaines de Lingua Libre restent entre 0,66 et 1.
 */
const PITCH_LIMIT = 0.55
/** Une longue tient deux temps contre un ; la consonne, commune aux deux, réduit le rapport mesuré. */
export const LONG_RATIO = 1.4
/** Un fichier qui finit à moins de 25 dB du plus fort s'arrête en plein son. Mesuré : de -2 à -13 sur 14 fins coupées, sous -33 sur 150 sons complets. */
const CUT_LIMIT = 25
/** Sous cette part du plus fort, rien ne s'entend plus : c'est le silence de 10 à 40 ms qu'ajoutent l'encodage et le décodage d'un MP3. */
const AUDIBLE = 0.0025
/** Un silence plus long sépare le son d'un clic ou d'un souffle : aucune syllabe ni aucun mot n'en contient. */
const GAP = 0.25

/** WAV PCM 16 bits, canaux mêlés en un seul ; tout le reste passe d'abord par `toWav`. */
export function readWav(data) {
  let format
  for (let at = 12; at + 8 <= data.length; ) {
    const name = data.toString('latin1', at, at + 4)
    const size = Math.min(data.readUInt32LE(at + 4), data.length - at - 8)
    if (name === 'fmt ') format = { channels: data.readUInt16LE(at + 10), rate: data.readUInt32LE(at + 12), bits: data.readUInt16LE(at + 22) }
    if (name === 'data') {
      if (format?.bits !== 16) throw new Error('WAV PCM 16 bits attendu')
      const { rate, channels } = format
      // Copié d'un bloc : lire dix millions d'échantillons un par un dans `data` prendrait des secondes.
      const start = data.byteOffset + at + 8
      const pcm = new Int16Array(data.buffer.slice(start, start + size - (size % 2)))
      const samples = new Float32Array(Math.floor(pcm.length / channels))
      for (let i = 0; i < samples.length; i++) {
        let sum = 0
        for (let channel = 0; channel < channels; channel++) sum += pcm[i * channels + channel]
        samples[i] = sum / channels / 32768
      }
      return { rate, samples }
    }
    at += 8 + size + (size % 2)
  }
  throw new Error('WAV illisible')
}

/** Seul macOS a ce convertisseur ; ailleurs, la forme d'onde d'un MP3 ne se mesure pas. */
export const canDecode = existsSync('/usr/bin/afconvert')
export const toWav = (sound, wav) => run('/usr/bin/afconvert', ['-f', 'WAVE', '-d', 'LEI16', sound, wav])

/** Passe-bas (deux fois un filtre RC) : il ne garde que la voix, sans le souffle de س et ش. */
function lowPass(samples, rate, cutoff) {
  const k = 1 - Math.exp((-2 * Math.PI * cutoff) / rate)
  let a = 0
  let b = 0
  return samples.map((x) => (b += k * ((a += k * (x - a)) - b)))
}

/** Passe-haut (deux fois un filtre RC) : il retire les chocs sourds, que l'oreille ne prend pas pour de la voix. */
function highPass(samples, rate, cutoff) {
  const k = Math.exp((-2 * Math.PI * cutoff) / rate)
  let [a, b, x1, a1] = [0, 0, 0, 0]
  return samples.map((x) => {
    a = k * (a + x - x1)
    b = k * (b + a - a1)
    ;[x1, a1] = [x, a]
    return b
  })
}

function levels(samples, rate) {
  const size = Math.round(WINDOW * rate)
  const hop = Math.round(HOP * rate)
  const out = []
  for (let at = 0; at + size <= samples.length; at += hop) {
    let sum = 0
    for (let i = at; i < at + size; i++) sum += samples[i] ** 2
    out.push(10 * Math.log10(sum / size + 1e-12))
  }
  // Moyenne sur cinq trames : les battements de la voix ne comptent pas pour des creux.
  return out.map((_, i) => {
    const near = out.slice(Math.max(0, i - 2), i + 3)
    return near.reduce((total, value) => total + value, 0) / near.length
  })
}

/** Le fichier s'arrête-t-il en plein son ? La fin se lit au dernier instant audible : le silence ajouté par le MP3 cacherait la coupure. */
export function isCut({ samples, rate }) {
  const top = samples.reduce((max, x) => Math.max(max, Math.abs(x)), 0)
  const all = levels(samples.subarray(0, samples.findLastIndex((x) => Math.abs(x) > top * AUDIBLE) + 1), rate)
  // Un bruit de fond fort n'est pas une coupure : la fin doit aussi le dépasser.
  return all.at(-1) > Math.max(Math.max(...all) - CUT_LIMIT, Math.min(...all) + 6)
}

/** Hauteur de la voix toutes les 5 ms, en hertz, par autocorrélation sur 40 ms. Zéro là où elle n'est pas régulière. */
function pitches(samples, rate) {
  const step = Math.max(1, Math.round(rate / 8000))
  const voice = lowPass(samples, rate, 900).filter((_, i) => i % step === 0)
  const hz = rate / step
  const size = Math.round(0.04 * hz)
  const shortest = Math.floor(hz / 400)
  const out = []
  for (let at = 0; at + size <= voice.length; at += Math.round(0.005 * hz)) {
    const scores = []
    for (let lag = shortest; lag <= Math.ceil(hz / 60); lag++) {
      let [cross, left, right] = [0, 1e-9, 1e-9]
      for (let i = at; i + lag < at + size; i++) {
        cross += voice[i] * voice[i + lag]
        left += voice[i] ** 2
        right += voice[i + lag] ** 2
      }
      scores.push(cross / Math.sqrt(left * right))
    }
    const best = Math.max(...scores)
    // Le premier sommet presque aussi haut que le meilleur : les suivants sont ses multiples.
    const index = scores.findIndex((score, i) => i > 0 && score >= 0.9 * best && score >= scores[i - 1] && score >= (scores[i + 1] ?? 2))
    out.push(best > 0.6 && index > 0 ? hz / (index + shortest) : 0)
  }
  return out
}

const median = (values) => values.toSorted((a, b) => a - b)[values.length >> 1] ?? 0

/**
 * `duration` : son utile, en secondes. `dip` : plus grand creux de la voyelle (dB) et sa position `at` (s).
 * `cut` : le fichier s'arrête en plein son.
 * `high`, `low` : hauteur de la voix au plus haut, et sur ses 50 dernières millisecondes (Hz).
 */
export function measure({ samples, rate }) {
  const all = levels(samples, rate)
  const peak = Math.max(...all)
  const quiet = Math.min(...all)
  // Une prise au micro a un bruit de fond : le son utile est au-dessus. S'il y a plusieurs sons séparés, c'est celui qui porte le plus d'énergie.
  const floor = Math.min(peak - 15, Math.max(peak - 30, quiet + 8))
  const parts = []
  all.forEach((level, i) => {
    if (level <= floor) return
    if (!parts.length || (i - parts.at(-1).last) * HOP >= GAP) parts.push({ first: i, last: i, energy: 0 })
    parts.at(-1).last = i
    parts.at(-1).energy += 10 ** (level / 10)
  })
  const { first, last } = parts.reduce((best, part) => (part.energy > best.energy ? part : best), parts[0] ?? { first: 0, last: 0 })
  const voice = levels(highPass(lowPass(samples, rate, 900), rate, RUMBLE), rate).slice(0, last + 1).fill(-120, 0, first)
  const top = Math.max(...voice)
  const start = voice.findIndex((level) => level > top - 6)
  const end = voice.findLastIndex((level) => level > top - 30)
  // Le début revient à la consonne : ر et غ ont leurs propres battements.
  const vowel = first + 0.4 * (last - first)
  let dip = 0
  let at = 0
  // À chaque instant : combien la voix a baissé depuis son maximum, et combien elle remonte ensuite.
  const after = voice.slice(0, end + 1)
  for (let i = end - 1; i >= start; i--) after[i] = Math.max(after[i], after[i + 1])
  let before = -Infinity
  for (let i = start; i <= end; i++) {
    before = Math.max(before, voice[i])
    const depth = Math.min(before, after[i]) - voice[i]
    if (i >= vowel && after[i] > top - ECHO && depth > dip) [dip, at] = [depth, i]
  }
  // La hauteur ne se lit que là où la voix porte : ni dans le souffle de la consonne, ni dans le silence.
  const heard = pitches(samples, rate).filter((hertz, i) => hertz && voice[i * 2] > top - 25)
  const smooth = heard.map((_, i) => median(heard.slice(Math.max(0, i - 2), i + 3)))
  return { duration: (last - first) * HOP, dip, at: Math.max(0, at - first) * HOP, cut: isCut({ samples, rate }), first: first * HOP, high: Math.max(0, ...smooth), low: median(heard.slice(-10)) }
}

/** Rien d'audible : un fichier vide de son, même si le flux est valide. */
export const isSilent = ({ samples }) => !samples.some((x) => Math.abs(x) > 0.003)

/** Défaut franc d'une voyelle longue, ou rien. `short` : la même mesure sur la syllabe courte. `limit` : creux toléré, `HUMAN_DIP_LIMIT` pour une voix humaine. */
export function flawOf(long, short, limit = DIP_LIMIT) {
  if (long.cut) return 'fin coupée net'
  if (long.dip >= limit) return `coupure de ${long.dip.toFixed(1).replace('.', ',')} dB à ${Math.round(long.at * 1000)} ms`
  if (short && long.duration < short.duration * LONG_RATIO) return `${(long.duration / short.duration).toFixed(2).replace('.', ',')} fois la courte, 1,4 au moins attendu`
  return null
}

/** Ce qu'il faut écouter de près : trop peu de voix mesurées pour en faire un défaut. */
export const doubtOf = (long) => (long.low < long.high * PITCH_LIMIT ? `la voix se casse à la fin (${Math.round(long.high)} → ${Math.round(long.low)} Hz)` : null)

/** Contour du son pour le dessiner, du premier au dernier instant utile : `[bas, haut]` tous les 4 ms, entre -1 et 1. */
export function envelope(sound, { duration, first }) {
  const size = Math.round(0.004 * sound.rate)
  const from = Math.round(first * sound.rate)
  const useful = sound.samples.subarray(from, from + Math.round((duration + 0.03) * sound.rate))
  const top = useful.reduce((max, value) => Math.max(max, Math.abs(value)), 1e-6)
  return Array.from({ length: Math.floor(useful.length / size) }, (_, i) => {
    const part = useful.subarray(i * size, (i + 1) * size)
    return [Math.min(...part), Math.max(...part)].map((value) => Math.round((value / top) * 1000) / 1000)
  })
}
