/**
 * Comparer des voix hors du site : les prises humaines de `essai/humain/`, les fichiers du site et la voix de secours du Mac,
 * que `voices:test` enregistre pour les cinq alifs longs et la Porte 1. La page `/test` (`npm run listen`) fait tout entendre.
 * Son second mode, `/test#extraits`, place les prises face aux extraits tirés de vidéos.
 * Le troisième, `/test#parler`, fait de même pour « Pour enfin parler et comprendre l'arabe », chapitre par chapitre.
 * Rien de `essai/` n'est publié ni suivi par Git.
 */
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, extname, join, relative } from 'node:path'
import { CONTROL, fileOf, HOUSE, ROOT } from './audio-book.mjs'
import { doubtOf, envelope, flawOf, HUMAN_DIP_LIMIT, isCut, isSilent, measure, readWav, toWav } from './waveform.mjs'

const TRIALS = join(ROOT, 'essai')
const TAKES = join(TRIALS, 'humain')
/** Dossiers de `essai/` à ne pas proposer comme extraits de vidéos : les prises, et la voix de repère du Mac. */
const NOT_EXTRACTS = ['humain', 'porte-1', 'voyelles-longues']
const REQUESTS = join(TRIALS, 'requetes.json')
const HELP = 'LISEZ-MOI.md'
const READABLE = /\.(wav|m4a|mp3|aiff?|caf|aac|flac)$/i
/** Une prise tient en quelques secondes ; au-delà, le fichier en contient sans doute plusieurs. */
const LONGEST = 15
/** Le même garde-fou pour une phrase de « Parler et comprendre », qui peut enchaîner plusieurs répliques. */
const LONGEST_PHRASE = 40

/** `lettres/ba/aa.mp3` → `lettres/ba/a.mp3`. */
const shortOf = (path) => path.replace(/(a|i|u)\1\.mp3$/, '$1.mp3')
/** `lettres/ba/aa.mp3` → `ba-aa`, `mots/baabun.mp3` → `baabun`. */
const nameOf = (path) => path.replace(/^(lettres|mots|phrases)\//, '').replace('/', '-').replace('.mp3', '')
const groupOf = (book, path) => (CONTROL.includes(path) ? 'voyelles-longues' : book.tracks[path].priority === 1 ? 'porte-1' : 'autres')

/** Tous les sons du site : les cinq alifs longs, puis la Porte 1, puis les autres. Une prise vaut pour le son d'origine, jamais pour le même son dans l'autre voix. */
const everyItem = (book) =>
  [...new Set([...CONTROL, ...Object.keys(book.tracks).filter((path) => !path.startsWith(HOUSE))])].map((path) => {
    const { text, say = text, tr } = book.tracks[path]
    return { path, text, say, tr, name: nameOf(path), group: groupOf(book, path), long: /^lettres\/.*(aa|ii|uu)\.mp3$/.test(path) }
  })
/** Ceux qu'on compare d'office : les cinq alifs longs et la Porte 1. */
export const itemsOf = (book) => everyItem(book).filter(({ group }) => group !== 'autres')

/** Passe chaque élément à `make`, quatre à la fois. */
async function inTurn(items, make) {
  const pending = [...items]
  await Promise.all(Array.from({ length: 4 }, async () => { while (pending.length) await make(pending.shift()) }))
}

/** Ce qu'une voix d'essai dit pour la comparaison : ces sons, et la courte de chaque alif long, pour le rapport des durées. */
export const spokenPaths = (book) => [...new Set([...itemsOf(book).map(({ path }) => path), ...CONTROL.map(shortOf)])]

/** Essai d'une voix : `essai/voyelles-longues/ba-aa.Zariyah.mp3`, `essai/porte-1/baabun.mac.wav`. */
export function trialFile(book, path, suffix) {
  const folder = join(TRIALS, groupOf(book, path) === 'porte-1' ? 'porte-1' : 'voyelles-longues')
  mkdirSync(folder, { recursive: true })
  return join(folder, `${nameOf(path)}.${suffix}`)
}

/** Dernier test : `requests`, les requêtes exactes de chaque son, que la page montre ; `made`, celle dont chaque fichier est sorti. */
export const readRequests = () => (existsSync(REQUESTS) ? JSON.parse(readFileSync(REQUESTS, 'utf8')) : { requests: {}, made: {} })
export const saveRequests = (test) => writeFileSync(REQUESTS, JSON.stringify(test, null, 1))

// ---------- Prises humaines ----------

const MARKS = /[\u064B-\u0652\u0670]/g
const simple = (text) => text.normalize('NFKC').toLowerCase().replace(/[\s_.]+/g, '-').replace(/^-+|-+$/g, '')

/**
 * Noms de fichier acceptés, du plus sûr au plus vague : nom court, texte arabe, translittération, puis sans voyelles ni accents.
 * Un nom qui vaudrait pour deux sons donne `null`.
 */
const SPELLINGS = [
  ({ name }) => [name],
  ({ text, say }) => [text, say],
  ({ tr }) => [tr, tr.replace(/â/g, 'aa').replace(/î/g, 'ii').replace(/û/g, 'uu')],
  ({ text, say, tr }) => [text.replace(MARKS, ''), say.replace(MARKS, ''), tr.normalize('NFD').replace(/\p{M}/gu, '')],
  // `sa.wav` est la lettre sâ ; le mot « sa- », lui, s'appelle `mots-sa.wav`.
  ({ path }) => [longName(path)],
]
const longName = (path) => path.replace(/\.mp3$/, '').replace('/', '-').replaceAll('_', '--')
function namesOf(items) {
  const names = new Map()
  for (const spell of SPELLINGS) {
    const seen = new Map()
    for (const item of items) for (const name of new Set(spell(item).map(simple))) seen.set(name, seen.has(name) ? null : item)
    for (const [name, item] of seen) if (!names.has(name)) names.set(name, item)
  }
  return names
}

let accepted = {}
/** Noms acceptés pour tous les sons du site, recalculés quand le registre change. À nom égal, la Porte 1 et les alifs longs passent d'abord : `la.wav` est `لَا`. */
function acceptedNames(book) {
  const { mtimeMs: stamp } = statSync(fileOf('manifest.json'))
  if (accepted.stamp !== stamp) accepted = { stamp, names: new Map([...namesOf(everyItem(book)), ...[...namesOf(itemsOf(book))].filter(([, item]) => item)]) }
  return accepted.names
}

/** `بَا.wav`, `ba-aa 2.m4a`, `1. bâ (copie).wav` : le même son. */
function itemFor(file, names) {
  const name = simple(basename(file).replace(READABLE, ''))
  const bare = name.replace(/-*\(?(?:prise|take|essai|copie|copy)?-*\d*\)?$/, '')
  // Le numéro de tête s'enlève en dernier : dans `7uutun 1.wav`, le 7 est une lettre.
  return names.get(name) ?? names.get(bare) ?? names.get(bare.replace(/^\(?\d+\)?-*/, ''))
}

/** `lire-l-arabe-01.mp3` à `-10.mp3` : la narration d'une scène. Elle se cale sur les images, elle ne se compare à aucun son. */
export const isNarration = (file) => /^lire-l-arabe-(0[1-9]|10)\.\w+$/i.test(basename(file))

/** Le nom à donner à une prise : le nom court, ou `mots-sa` quand le court désigne déjà un autre son. */
export const takeName = (book, path) => (itemFor(`${nameOf(path)}.wav`, acceptedNames(book))?.path === path ? nameOf(path) : longName(path))

/** Crée `essai/humain/` et son mode d'emploi. */
export function prepareTakes(book) {
  mkdirSync(TAKES, { recursive: true })
  if (existsSync(join(TAKES, HELP))) return
  const rows = (group) => itemsOf(book).filter((item) => item.group === group).map(({ text, tr, name }) => `| ${text} | ${tr} | \`${name}\` |`)
  writeFileSync(
    join(TAKES, HELP),
    `# Tes prises de voix

Glisse ici un fichier par son. Avec \`npm run listen\`, la page http://127.0.0.1:4180/test les montre aussitôt, à côté de la voix du site ou du Mac.

- **Nom** : le texte arabe ou le nom court ci-dessous, par exemple \`بَا.wav\` ou \`ba-aa.wav\`. Plusieurs prises : \`ba-aa 1.wav\`, \`ba-aa 2.wav\`.
- **Plusieurs voix** : un sous-dossier au nom de chacune, par exemple \`Samira/ba-aa.wav\`.
- **Format** : WAV, M4A, MP3, AIFF, CAF, AAC ou FLAC, ${LONGEST} secondes au plus.
- **Montage** : inutile. La page coupe les silences et égalise le volume pour l'écoute, sans toucher au fichier.
- **Voyelle longue** : la tenir deux temps, puis laisser le souffle s'arrêter, sans hamza ni « h » à la fin.
- **Face à un extrait de vidéo** : tout nom et toute durée conviennent, sur http://127.0.0.1:4180/test#extraits.

Tout autre son du site est accepté aussi, sous le nom de son fichier : \`ta-an\` pour \`lettres/ta/an.mp3\`, \`kitaabun\` pour \`mots/kitaabun.mp3\`.

Rien de ce dossier n'est publié ni suivi par Git. Pour mettre une prise sur le site, il faudra l'exporter en MP3 : voir \`public/audio/README.md\`.

## Cinq alifs longs

| Texte | Se lit | Nom court |
|---|---|---|
${rows('voyelles-longues').join('\n')}

## Porte 1

| Texte | Se lit | Nom court |
|---|---|---|
${rows('porte-1').join('\n')}
`,
  )
}

// ---------- Les sons présents ----------

/** Marge gardée avant et après le son, en secondes : la fin d'une voyelle est ce qu'on vient écouter, elle ne se rogne pas. */
const LEAD = 0.03
const TAIL = 0.25
function powerOf(samples) {
  let sum = 0
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i]
  return sum / samples.length
}

/** WAV prêt pour une comparaison, de `first` à `last` secondes : même force pour tous. L'oreille doit juger la voix, pas le micro. */
function wavOf({ samples, rate }, first, last, power) {
  const part = samples.slice(Math.max(0, Math.round((first - LEAD) * rate)), Math.round((last + TAIL) * rate))
  const force = Math.sqrt(power ?? powerOf(part))
  let peak = 1e-6
  for (let i = 0; i < part.length; i++) peak = Math.max(peak, Math.abs(part[i]))
  const gain = Math.min(0.08 / force, 0.95 / peak)
  const fade = Math.round(0.005 * rate)
  const pcm = new Int16Array(part.length)
  for (let i = 0; i < part.length; i++) pcm[i] = Math.round(part[i] * gain * Math.min(1, i / fade, (part.length - 1 - i) / fade) * 32767)
  const wav = Buffer.alloc(44)
  wav.write('RIFF', 0)
  wav.writeUInt32LE(36 + part.length * 2, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20)
  wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(rate, 24)
  wav.writeUInt32LE(rate * 2, 28)
  wav.writeUInt16LE(2, 32)
  wav.writeUInt16LE(16, 34)
  wav.write('data', 36)
  wav.writeUInt32LE(part.length * 2, 40)
  return Buffer.concat([wav, Buffer.from(pcm.buffer)])
}

async function read(file) {
  try {
    return readWav(readFileSync(file))
  } catch {
    const folder = mkdtempSync(join(tmpdir(), 'voix-'))
    try {
      await toWav(file, join(folder, 'son.wav'))
      return readWav(readFileSync(join(folder, 'son.wav')))
    } finally {
      rmSync(folder, { recursive: true })
    }
  }
}

/** Rien quand le fichier vient de partir : on trie et on renomme des sons pendant que la page lit le dossier. */
function stampOf(file) {
  const found = statSync(file, { throwIfNoEntry: false })
  return found && `${Math.round(found.mtimeMs)}-${found.size}`
}
/** Lit un fichier et garde ce que `make` en tire ; relu seulement s'il a changé. */
function reader(make) {
  const cache = new Map()
  return (file) => {
    const stamp = stampOf(file)
    if (!stamp) return { problem: 'retiré pendant la lecture' }
    if (cache.get(file)?.stamp !== stamp) cache.set(file, { stamp, sound: read(file).then((raw) => ({ ...make(raw), stamp }), () => ({ problem: 'fichier illisible' })) })
    return cache.get(file).sound
  }
}

/** Un seul son, lettre ou mot : isolé, mesuré et prêt à jouer. */
const load = reader((raw) => {
  if (raw.samples.length / raw.rate > LONGEST) return { problem: `plus de ${LONGEST} secondes : une prise par fichier` }
  const measured = measure(raw)
  const { first, duration } = measured
  if (!(duration > 0.05) || isSilent(raw)) return { problem: 'aucun son' }
  return { ...measured, envelope: envelope(raw, measured), wav: wavOf(raw, first, first + duration), lead: Math.min(LEAD, first) }
})

/** Du premier au dernier instant audible, pauses comprises, et la force moyenne de la voix. `step` : finesse, en secondes. */
function audible(raw, step) {
  const size = Math.round(step * raw.rate)
  const powers = Array.from({ length: Math.ceil(raw.samples.length / size) }, (_, i) => powerOf(raw.samples.subarray(i * size, (i + 1) * size)))
  const top = powers.reduce((max, power) => Math.max(max, power))
  // Plus de 30 dB sous le plus fort : silence ou bruit de fond, qui fausserait la force moyenne.
  const isLoud = (power) => power > top / 1000
  const loud = powers.filter(isLoud)
  return { first: powers.findIndex(isLoud) * step, last: (powers.findLastIndex(isLoud) + 1) * step, power: loud.reduce((sum, power) => sum + power) / loud.length }
}

/** Une piste de toute longueur, phrases et pauses comprises : seuls les silences des deux bouts partent. */
const loadClip = reader((raw) => {
  if (isSilent(raw)) return { problem: 'aucun son' }
  const { first, last, power } = audible(raw, 0.05)
  return { wav: wavOf(raw, first, last, power) }
})

/** Un mot ou une phrase entière, dessinée et prête à jouer. `load`, fait pour une syllabe, s'arrêterait à la première pause. */
const loadPhrase = reader((raw) => {
  if (raw.samples.length / raw.rate > LONGEST_PHRASE) return { problem: `plus de ${LONGEST_PHRASE} secondes : une prise par fichier` }
  if (isSilent(raw)) return { problem: 'aucun son' }
  const { first, last, power } = audible(raw, 0.02)
  const duration = last - first
  return { first, duration, envelope: envelope(raw, { first, duration }), wav: wavOf(raw, first, last, power), lead: Math.min(LEAD, first), cut: isCut(raw) }
})

const heard = new Map()
/** Le son prêt à jouer d'un identifiant rendu par `scan` ou `scanClips` ; rien pour tout autre chemin du disque. */
export async function audioOf(id) {
  const [file, open] = heard.get(id) ?? []
  return file && (await open(file)).wav
}

/** Fichiers visibles d'un dossier d'essai et de ses sous-dossiers. */
const list = (folder) =>
  existsSync(folder)
    ? readdirSync(folder, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
        .map((entry) => join(entry.parentPath, entry.name))
        .sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }))
    : []

/**
 * Tout ce qui s'écoute aujourd'hui. `sounds` : par son, l'essai s'il existe, le fichier du site (CC0 par exemple), la voix
 * du Mac, puis les prises. `unknown` : fichiers qu'on n'a pas su rattacher ou lire, et pourquoi.
 */
export async function scan(book) {
  const items = itemsOf(book)
  const names = acceptedNames(book)
  const { requests } = readRequests()
  const unknown = []
  const takes = new Map()
  for (const file of list(TAKES)) {
    if (basename(file) === HELP) continue
    const item = READABLE.test(file) ? itemFor(file, names) : 'format non lu'
    if (item?.path) takes.set(item.path, [...(takes.get(item.path) ?? []), file])
    else unknown.push({ file: relative(TAKES, file), why: item ?? (item === null ? 'nom commun à plusieurs sons, prendre le nom court' : isNarration(file) ? `narration d’une scène, ${existsSync(fileOf(`chapitres/${basename(file, extname(file)).toLowerCase()}.mp3`)) ? 'déjà sur le site' : 'à caler sur les images'}` : 'nom non reconnu') })
  }
  items.push(...everyItem(book).filter(({ path, group }) => group === 'autres' && takes.has(path)))
  const trials = [...list(join(TRIALS, 'voyelles-longues')), ...list(join(TRIALS, 'porte-1'))]
  // `ba-aa.Zariyah.wav`, `ba-aa.mac.wav` : le nom du son, puis celui de la voix.
  const voiceOf = (file, { name }) => basename(file).slice(name.length + 1, -4)
  const sourcesOf = (item) => {
    const voices = trials.filter((file) => basename(file).startsWith(`${item.name}.`) && file.endsWith('.wav'))
    const cloud = voices.filter((file) => voiceOf(file, item) !== 'mac')
    const site = existsSync(fileOf(item.path)) ? [fileOf(item.path)] : []
    const backup = cloud.length ? [] : voices
    return [
      ...cloud.map((file) => ({ file, kind: 'essai', voice: `Essai, ${voiceOf(file, item)}` })),
      ...site.map((file) => ({ file, kind: 'site', voice: `Site, ${book.voices[book.tracks[item.path].voice]?.name ?? 'voix à déclarer'}` })),
      ...backup.map((file) => ({ file, kind: 'mac', voice: 'Voix du Mac, secours' })),
      // Un sous-dossier porte le nom de la voix : `essai/humain/Samira/ba-aa.wav`.
      ...(takes.get(item.path) ?? []).map((file) => ({ file, kind: 'humain', voice: `${dirname(file) === TAKES ? 'Ta prise' : `Voix ${relative(TAKES, dirname(file))}`}, ${basename(file)}` })),
    ]
  }
  const sources = items.map(sourcesOf)
  await inTurn(sources.flat(), ({ file }) => load(file))
  const found = []
  for (const [i, item] of items.entries()) {
    const sounds = []
    for (const { file, kind, voice } of sources[i]) {
      const sound = await load(file)
      if (sound.problem) {
        unknown.push({ file: relative(kind === 'humain' ? TAKES : ROOT, file), why: sound.problem })
        continue
      }
      // Un essai doit tenir la longue plus longtemps que la courte de la même voix.
      const short = item.long && kind === 'essai' && trials.find((other) => basename(other) === `${nameOf(shortOf(item.path))}.${voiceOf(file, item)}.wav`)
      const reference = short ? await load(short) : undefined
      // La voix du Mac dépanne : on ne la règle plus, donc on ne la juge pas.
      const steady = kind === 'essai' || (kind === 'site' && book.voices[book.tracks[item.path].voice]?.kind === 'cours')
      const doubt = item.long && kind !== 'mac' ? (flawOf(sound, reference?.problem ? undefined : reference, steady ? undefined : HUMAN_DIP_LIMIT) ?? doubtOf(sound)) : null
      const id = relative(ROOT, file)
      heard.set(id, [file, load])
      sounds.push({ ...sound, id, kind, voice, doubt })
    }
    found.push({ ...item, sounds, requests: requests[item.path] ?? {} })
  }
  return { items: found, unknown }
}

/** Extraits de vidéos : un dossier de `essai/` par source. S'il a un sous-dossier `sons/`, un fichier par son, lui seul est montré. */
const extractFolders = () =>
  (existsSync(TRIALS) ? readdirSync(TRIALS, { withFileTypes: true }) : [])
    .filter((entry) => entry.isDirectory() && !NOT_EXTRACTS.includes(entry.name))
    .map(({ name }) => ({ name, sounds: existsSync(join(TRIALS, name, 'sons')) }))
    .sort((a, b) => b.sounds - a.sounds)
    .map(({ name, sounds }) => ({ name, folder: join(TRIALS, name, sounds ? 'sons' : '.') }))

/**
 * Second mode de la page : toutes les prises, quels que soient leur nom et leur durée, et les extraits de vidéos.
 * `path` rattache un fichier à un son du site quand son nom le dit. Rien n'est lu avant d'être choisi.
 */
export function scanClips(book) {
  const names = acceptedNames(book)
  const clipsOf = (folder, group) =>
    list(folder)
      .filter((file) => READABLE.test(file))
      .flatMap((file) => {
        const stamp = stampOf(file)
        if (!stamp) return []
        const id = `piste/${relative(ROOT, file)}`
        const item = itemFor(file, names)
        heard.set(id, [file, loadClip])
        return { id, group, stamp, path: item?.path, label: `${item ? `${item.text} ${item.tr} · ` : ''}${relative(folder, file)}` }
      })
  return { takes: clipsOf(TAKES, 'Tes prises'), extracts: extractFolders().flatMap(({ name, folder }) => clipsOf(folder, name)) }
}

// ---------- « Pour enfin parler et comprendre l'arabe », chapitre par chapitre ----------

/** Où les épisodes de ce cours ont été découpés : le dossier de `essai/` dont le nom finit par « -parler ». */
const COURSE = join(TRIALS, (existsSync(TRIALS) ? readdirSync(TRIALS) : []).find((name) => name.endsWith('-parler')) ?? 'parler')
const CUTS = join(COURSE, 'sons')
const STATES = { moi: 'ta voix', garde: 'extrait gardé', site: 'voix libre', bonne: 'bonne', verifier: 'à vérifier', manquante: 'manquante' }
const chapterOf = ({ where }) => Number(/^Chapitre (\d+)$/.exec(where)?.[1] ?? 0)
const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`

let sheet = {}
/** Ce que `correspondance.mjs`, dans ce dossier, a écrit : le titre des chapitres, l'origine et la confiance de chaque extrait, où entendre ce qui manque. */
function readSheet() {
  const file = join(COURSE, 'correspondance.json')
  const stamp = stampOf(file)
  if (!sheet.tracks || sheet.stamp !== stamp) {
    const { chapitres = [], pistes = [] } = stamp ? JSON.parse(readFileSync(file, 'utf8')) : {}
    sheet = { stamp, chapters: new Map(chapitres.map((chapter) => [chapter.n, chapter])), tracks: new Map(pistes.map((track) => [track.piste, track])) }
  }
  return sheet
}

/** Fichiers d'un dossier, rangés par son du site d'après leur nom. */
function byTrack(files, names) {
  const map = new Map()
  for (const file of files) {
    const path = READABLE.test(file) && itemFor(file, names)?.path
    if (path) map.set(path, [...(map.get(path) ?? []), file])
  }
  return map
}

const isNumbered = (file) => / \d+\.\w+$/.test(file)
/** Les extraits de ce cours, rangés par son : ceux que tu as gardés, sans numéro, puis ceux qui attendent ton tri. */
export function cutsByTrack(book) {
  const inOrder = (a, b) => isNumbered(a) - isNumbered(b) || a.localeCompare(b, 'fr', { numeric: true })
  // Ce dossier n'a que des sons de ce cours : `sa 1.mp3` y est le mot « sa- », pas la lettre.
  const ownNames = new Map([...acceptedNames(book), ...[...namesOf(everyItem(book).filter(({ path }) => chapterOf(book.tracks[path])))].filter(([, item]) => item)])
  return byTrack(existsSync(CUTS) ? readdirSync(CUTS).sort(inOrder).map((file) => join(CUTS, file)) : [], ownNames)
}

const sizeOf = (file) => statSync(file, { throwIfNoEntry: false })?.size
/** L'extrait numéroté dont ce fichier est la copie, octet pour octet. Aucun : le fichier est à toi, retouché ou renommé à la main. */
const originOf = (kept, files) => files.find((file) => isNumbered(file) && sizeOf(file) === sizeOf(kept) && readFileSync(file).equals(readFileSync(kept)))

/**
 * Garder un extrait numéroté, c'est le copier sans son numéro : la copie passe devant, ici comme pour `outils/decouper.py`. Sans `keep`,
 * elle s'en va. L'extrait numéroté reste toujours là, donc rien ne se perd ; un fichier à toi n'est ni remplacé, ni effacé.
 * Rend la raison d'un refus.
 */
export function keepCut(book, name, keep) {
  const files = [...cutsByTrack(book).values()].find((list) => list.some((file) => basename(file) === name)) ?? []
  const cut = files.find((file) => basename(file) === name && isNumbered(file))
  if (!cut) return 'Cet extrait n’est plus dans le dossier.'
  const copies = files.filter((file) => !isNumbered(file)).map((file) => ({ file, origin: originOf(file, files) }))
  const own = copies.find(({ origin }) => !origin)
  if (keep && own) return `${basename(own.file)} est à toi, retouché ou renommé à la main : retire-le du dossier pour garder un autre extrait.`
  for (const { file, origin } of copies) if (keep || origin === cut) rmSync(file)
  if (keep) writeFileSync(join(CUTS, name.replace(/ \d+(?=\.\w+$)/, '')), readFileSync(cut), { flag: 'wx' })
}

const CUT = 'la fin s’arrête en plein son'

/**
 * Les sons d'un chapitre : ta prise d'abord, puis l'extrait que tu as gardé, puis ceux qui attendent ton tri. `chapters` donne le
 * bilan de tous, d'après les fichiers présents : un extrait gardé ou une prise déposée y compte aussitôt.
 */
export async function scanChapter(book, wanted) {
  const { chapters, tracks } = readSheet()
  const takes = byTrack(list(TAKES), acceptedNames(book))
  const cuts = cutsByTrack(book)
  const about = (path, file) => tracks.get(path)?.extraits?.find(({ fichier }) => fichier === basename(file))
  const stateOf = (path) => {
    const files = cuts.get(path) ?? []
    const voice = existsSync(fileOf(path)) && book.tracks[path].voice
    if (takes.has(path) || voice === 'ma-voix') return 'moi'
    if (files.some((file) => !isNumbered(file)) || book.voices[voice]?.provisoire) return 'garde'
    if (voice) return 'site'
    if (files.some((file) => about(path, file)?.confiance === 'bonne')) return 'bonne'
    return files.length ? 'verifier' : 'manquante'
  }
  const course = everyItem(book).map((item) => ({ ...item, name: takeName(book, item.path), chapter: chapterOf(book.tracks[item.path]) })).filter(({ chapter }) => chapter)
  const summary = [...Map.groupBy(course, ({ chapter }) => chapter)]
    .sort(([a], [b]) => a - b)
    .map(([n, items]) => {
      const states = items.map(({ path }) => stateOf(path))
      return { n, title: chapters.get(n)?.titre, episode: chapters.get(n)?.episode, lost: chapters.get(n)?.perdu_s, lostAt: chapters.get(n)?.perdu_a, count: Object.fromEntries(Object.keys(STATES).map((state) => [state, states.filter((each) => each === state).length])) }
    })
  const items = course.filter(({ chapter }) => chapter === wanted)
  const cutsOf = (path) => {
    const files = cuts.get(path) ?? []
    const kept = files.filter((file) => !isNumbered(file)).map((file) => ({ file, kept: true, origin: originOf(file, files) }))
    return [...kept, ...files.filter((file) => isNumbered(file) && !kept.some(({ origin }) => origin === file)).map((file) => ({ file, kept: false, origin: file }))]
  }
  const sourcesOf = ({ path }) => [
    ...(takes.get(path) ?? []).map((file) => ({ file, kind: 'humain', voice: `Ta prise, ${relative(TAKES, file)}` })),
    ...(existsSync(fileOf(path)) ? [{ file: fileOf(path), kind: 'site', voice: `Site, ${book.voices[book.tracks[path].voice]?.name ?? 'voix à déclarer'}` }] : []),
    // Un extrait gardé s'écoute sous son nom d'origine, avec son épisode ; ton oreille a tranché, les doutes de la machine s'en vont.
    ...cutsOf(path).map(({ file, kept, origin }) => {
      const cut = origin && about(path, origin)
      const from = cut?.montage ? `monté : ${cut.montage.map(({ episode, debut }) => `ép. ${episode} à ${clock(debut)}`).join(', ')}` : cut && `épisode ${cut.episode} à ${clock(cut.debut)}`
      return {
        file: origin ?? file,
        kind: 'extrait',
        voice: `${kept ? 'Extrait gardé' : 'Extrait'} ${basename(origin ?? file)}${from ? `, ${from}` : ''}`,
        doubt: !kept && cut?.confiance === 'à vérifier' ? (cut.pourquoi ?? 'à vérifier') : null,
        sure: !kept && cut?.confiance === 'bonne',
        choice: origin && { file: basename(origin), kept },
      }
    }),
  ]
  const sources = items.map(sourcesOf)
  await inTurn(sources.flat(), ({ file }) => loadPhrase(file))
  const unknown = []
  const found = []
  for (const [i, item] of items.entries()) {
    const sounds = []
    for (const { file, ...source } of sources[i]) {
      const { cut, ...sound } = await loadPhrase(file)
      const id = relative(ROOT, file)
      if (sound.problem) unknown.push({ file: id, why: sound.problem })
      else {
        heard.set(id, [file, loadPhrase])
        // `correspondance.mjs` refuse un extrait gardé dont la fin est coupée : autant le savoir avant de choisir.
        const doubt = cut && source.choice ? [...(source.doubt?.split(' ; ').filter((reason) => reason !== CUT) ?? []), `${CUT}, à refaire même gardé`].join(' ; ') : (source.doubt ?? null)
        sounds.push({ ...sound, id, ...source, doubt })
      }
    }
    // Ce qui manque : le passage de l'épisode où la phrase est écrite dans les sous-titres, dans une partie de 80 s.
    const spots = (sounds.length ? [] : (tracks.get(item.path)?.ou_chercher ?? [])).flatMap(({ episode, t, partie, depart, ecrit }) => {
      const file = partie && join(COURSE, partie)
      if (!file || !existsSync(file)) return [{ episode, at: clock(t), ecrit }]
      const id = `piste/${relative(ROOT, file)}`
      heard.set(id, [file, loadClip])
      return [{ episode, at: clock(t), ecrit, id, from: Math.max(0, t - depart - 1.5) }]
    })
    found.push({ ...item, state: STATES[stateOf(item.path)], sounds, spots, requests: {} })
  }
  return { chapter: wanted, chapters: summary, states: STATES, items: found, unknown }
}
