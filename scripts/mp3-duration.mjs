/** Durée d'un MP3 en secondes, trame par trame (débit fixe ou variable) ; 0 si le fichier n'en est pas un. */
const RATES = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] }
const V1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320]
const V2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]

export function mp3Duration(data) {
  let at = 0
  // Étiquette ID3v2 : taille sur quatre octets de sept bits.
  if (data.toString('latin1', 0, 3) === 'ID3') at = 10 + ((data[6] << 21) | (data[7] << 14) | (data[8] << 7) | data[9])
  let total = 0
  let frames = 0
  while (at + 4 <= data.length) {
    const version = (data[at + 1] >> 3) & 3
    const layer = (data[at + 1] >> 1) & 3
    const bitrate = (version === 3 ? V1 : V2)[data[at + 2] >> 4]
    const rate = RATES[version]?.[(data[at + 2] >> 2) & 3]
    if (data[at] !== 0xff || data[at + 1] >> 5 !== 7 || layer !== 1 || !bitrate || !rate) {
      at++
      continue
    }
    const samples = version === 3 ? 1152 : 576
    const length = Math.floor(((samples / 8) * bitrate * 1000) / rate) + ((data[at + 2] >> 1) & 1)
    // La trame Xing/Info ne porte que des métadonnées.
    const head = data.toString('latin1', at, Math.min(at + 48, data.length))
    if (!(frames === 0 && /Xing|Info/.test(head))) total += samples / rate
    frames++
    at += length
  }
  return frames > 1 ? total : 0
}
