/**
 * Moteur audio du site, seul endroit où un son démarre ou s'arrête :
 * une seule voix à la fois, enregistrement dédié d'abord, voix de synthèse en secours déclaré,
 * et un état toujours visible (`loading`, `playing`, `error`, `muted`).
 *
 * Trois règles contre les clics muets :
 * - toute lecture commence par `halt()`, qui invalide la précédente (jeton) puis met tout en pause ;
 * - on sait dès le build si un enregistrement existe (`hasFile`) : pas de 404 à attendre avant la voix de secours,
 *   qui démarre donc pendant le geste, comme l'exigent Safari et iOS ;
 * - chaque attente a une limite : un navigateur qui ne répond pas donne une erreur « Réessayer », jamais un silence.
 */
import { addressOf, hasFile, type AudioTrack } from '../data/audioManifest'

export type AudioStatus = 'idle' | 'loading' | 'playing' | 'error' | 'muted'
/** D'où vient la voix : enregistrement dédié ou synthèse du navigateur. */
export type AudioSource = 'file' | 'speech' | null
export type PlayResult = 'file' | 'speech' | 'muted' | 'error' | 'stopped'
export type Effect = 'tap' | 'success' | 'reward'

export interface AudioState {
  /** Piste en cours (ou dernière en erreur). */
  id: string | null
  /** Ce qui est lu, pour l'afficher. */
  track: AudioTrack | null
  status: AudioStatus
  source: AudioSource
  /** Message lisible quand `status` vaut `error`. */
  message: string | null
  /** Son global ON/OFF. */
  enabled: boolean
  /** Série « Écoute et répète » en cours. */
  series: string | null
  /** Vrai pendant la pause où l'élève répète. */
  turn: boolean
}

/** Élément d'une série : `pause` (ms) laisse à l'élève le temps de répéter. */
export interface Step {
  track: AudioTrack
  pause?: number
}

export interface PlayOptions {
  /** Nom de la série, pour que son bouton sache qu'elle tourne. */
  series?: string
  /** Démarrer le fichier à cette seconde (narration de chapitre). */
  startAt?: number
  /** Prendre la voix de synthèse si l'enregistrement manque (vrai par défaut). */
  speech?: boolean
  /** Débit de la synthèse vocale (0.1 à 2) ; sinon celui de la piste. */
  rate?: number
  /** Réponse d'un quiz : pourquoi rien ne sort (son coupé, pas de voix) n'est dit qu'une fois, pas à chaque question. */
  quiet?: boolean
  /** Petit son à jouer quand la voix a fini, ou aussitôt si elle ne peut pas parler. */
  finale?: Effect
}

const KEY = 'subuluna:sound'
const LOAD_TIMEOUT = 8000
const START_TIMEOUT = 2500
const GAP = 350

const MESSAGES = {
  noVoice: 'Pas de voix arabe sur cet appareil. Ajoute une voix arabe dans les réglages.',
  noSpeech: 'Ce navigateur ne sait pas lire à voix haute.',
  blocked: 'Le navigateur bloque le son.',
  failed: 'Le son n’a pas pu être lu.',
  silent: 'La voix du navigateur n’a pas répondu.',
} as const

const readEnabled = (): boolean => {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true
  }
}

let state: AudioState = { id: null, track: null, status: 'idle', source: null, message: null, series: null, turn: false, enabled: typeof window === 'undefined' || readEnabled() }
const listeners = new Set<() => void>()
const set = (change: Partial<AudioState>) => {
  state = { ...state, ...change }
  listeners.forEach((listener) => listener())
}
const IDLE = { id: null, track: null, status: 'idle', source: null, message: null, series: null, turn: false } as const

export const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const getState = (): AudioState => state

// ---------- Une seule lecture à la fois ----------

/** Un élément <audio> commun, réutilisé : sur iOS, c'est lui qu'on déverrouille au premier geste. */
let element: HTMLAudioElement | null = null
const player = () => (element ??= Object.assign(new Audio(), { preload: 'auto' }))
/** Sons chargés d'avance (`prepare`), par piste. */
const ready = new Map<string, HTMLAudioElement>()
/** L'élément qui parle en ce moment. */
let current: HTMLAudioElement | null = null

/** Jeton de la lecture courante : une lecture remplacée ne touche plus à l'état. */
let token = 0
/** Fin anticipée de la lecture en cours, pour ne laisser aucune promesse en attente. */
let abort: (() => void) | null = null
/** Arrêt d'un média externe (vidéo) qui a pris la main. */
let external: { id: string; stop: () => void } | null = null
/** Dernière demande, pour « Réessayer ». */
let last: { steps: Step[]; options: PlayOptions } | null = null

const canSynthesize = () => 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'

function halt() {
  token++
  const cancel = abort
  abort = null
  cancel?.()
  if (current) {
    current.onended = current.onerror = current.onplaying = current.onwaiting = null
    current.pause()
    current = null
  }
  // Annuler à vide perturbe la lecture suivante dans Chrome : seulement si elle parle ou attend.
  if (canSynthesize() && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel()
  if (external) {
    const { stop } = external
    external = null
    stop()
  }
}

/** Arrête tout ce qui joue et oublie la file. */
export function stop() {
  halt()
  if (state.status !== 'idle' || state.id) set(IDLE)
}

/** On passe à la question suivante : le mot choisi se finit, un message affiché s'efface. */
export function moveOn() {
  if (state.status === 'muted' || state.status === 'error') stop()
}

/** Un média externe (vidéo du chapitre) commence : il coupe le reste et sera coupé par le prochain son. */
export function claim(id: string, stopIt: () => void) {
  if (external?.id === id) return
  halt()
  external = { id, stop: stopIt }
  set({ ...IDLE, id, status: 'playing', source: 'file' })
}

/** Le média externe s'est arrêté de lui-même. */
export function release(id: string) {
  if (external?.id !== id) return
  external = null
  if (state.id === id) set(IDLE)
}

/** Issue d'une voix : lue jusqu'au bout, remplacée, ou en échec (avec un message). */
type Outcome = { end: 'done' | 'stopped' } | { end: 'failed'; message: string }

// ---------- Enregistrements ----------

const urlOf = (track: AudioTrack) => new URL(addressOf(track), document.baseURI).href

/**
 * Charge d'avance les enregistrements que le prochain clic peut demander (les cases d'une question) :
 * le son part alors avec le clic, sans attendre le réseau. Rend la fonction qui les libère.
 * À ne jouer que dans un geste : sur iOS, ces éléments-là ne sont pas déverrouillés.
 */
export function prepare(tracks: (AudioTrack | undefined)[]): () => void {
  const mine = tracks.flatMap((track) => (track && hasFile(track) ? [[track.id, Object.assign(new Audio(), { preload: 'auto', src: urlOf(track) })] as const] : []))
  mine.forEach(([id, audio]) => ready.set(id, audio))
  return () =>
    mine.forEach(([id, audio]) => {
      if (ready.get(id) === audio) ready.delete(id)
      // Le mot choisi se finit, même si la question a changé.
      if (audio === current) return
      audio.removeAttribute('src')
      audio.load()
    })
}

function playFile(track: AudioTrack, mine: number, startAt: number, onStart: () => void): Promise<Outcome> {
  const [from, to] = track.clip ?? [startAt]
  const prepared = ready.get(track.id)
  const loaded = prepared && !prepared.error
  const audio = loaded ? prepared : player()
  current = audio
  return new Promise((resolve) => {
    let settled = false
    let ending: ReturnType<typeof setTimeout> | undefined
    const finish = (outcome: Outcome) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      clearTimeout(ending)
      if (mine === token) abort = null
      resolve(outcome)
    }
    abort = () => finish({ end: 'stopped' })
    const timer = setTimeout(() => finish({ end: 'failed', message: MESSAGES.failed }), LOAD_TIMEOUT)
    // Un extrait s'arrête dans le silence qui le suit. Le son part parfois en retard sur la minuterie : on relit sa position, sinon la voyelle finale serait coupée.
    const stopAt = (end: number) => {
      const rest = (end - audio.currentTime) * 1000
      if (rest > 10) return void (ending = setTimeout(stopAt, rest, end))
      audio.pause()
      finish({ end: 'done' })
    }
    audio.onplaying = () => {
      // Annoncé parfois après la fin de l'extrait : la minuterie, relancée, couperait le son suivant.
      if (settled) return
      clearTimeout(timer)
      clearTimeout(ending)
      if (to !== undefined) stopAt(to)
      if (mine === token) onStart()
    }
    audio.onwaiting = () => clearTimeout(ending)
    audio.onended = () => finish({ end: 'done' })
    audio.onerror = () => finish({ end: 'failed', message: MESSAGES.failed })
    audio.muted = false
    if (!loaded) audio.src = urlOf(track)
    if (audio.readyState > 0) {
      if (audio.currentTime !== from) audio.currentTime = from
    } else if (from > 0) audio.addEventListener('loadedmetadata', () => mine === token && (audio.currentTime = from), { once: true })
    audio.play().catch((error: unknown) => {
      const name = error instanceof DOMException ? error.name : ''
      if (name === 'AbortError' && mine !== token) return finish({ end: 'stopped' })
      finish({ end: 'failed', message: name === 'NotAllowedError' ? MESSAGES.blocked : MESSAGES.failed })
    })
  })
}

/** Où en est la lecture du fichier `id`, en secondes ; rien tant qu'il ne joue pas. Une scène s'en sert pour suivre sa narration. */
export const positionOf = (id: string): number | undefined => (state.id === id && state.source === 'file' ? current?.currentTime : undefined)

// ---------- Voix de secours ----------

let voiceList: SpeechSynthesisVoice[] = []
const refreshVoices = () => {
  voiceList = speechSynthesis.getVoices()
}

/** Les voix arrivent parfois après la page : on les attend une seule fois, au plus 1,5 s. */
const waitForVoices = () =>
  new Promise<void>((resolve) => {
    const ready = () => {
      clearTimeout(timer)
      speechSynthesis.removeEventListener('voiceschanged', ready)
      refreshVoices()
      resolve()
    }
    const timer = setTimeout(ready, 1500)
    speechSynthesis.addEventListener('voiceschanged', ready)
  })

/** Voix neuronales ou « améliorées », préférées à la voix compacte du système. */
const NATURAL = /natural|neural|premium|enhanced|améliorée|google|online/i

/** Meilleure voix pour une langue : la plus naturelle, puis la région exacte, puis une voix locale. */
function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  const tag = (voice: SpeechSynthesisVoice) => voice.lang.replace('_', '-').toLowerCase()
  const same = voiceList.filter((voice) => tag(voice).startsWith(lang.slice(0, 2).toLowerCase()))
  const score = (voice: SpeechSynthesisVoice) => Number(NATURAL.test(voice.name)) * 4 + Number(tag(voice) === lang.toLowerCase()) * 2 + Number(voice.localService)
  return [...same].sort((a, b) => score(b) - score(a))[0]
}

/** La voix arabe des appareils Apple lit de travers quelques textes ; ces graphies du même son passent bien. */
const APPLE_ARABIC = /majed|maged/i
const APPLE_SPELLING: Record<string, string> = {
  // Elle dit le nom du signe, « alif madda ».
  آ: 'أَا',
  // Elle dit plusieurs mots, pendant 1,6 s.
  شَ: 'شَأْ',
  // Elle dit « sakûn » et « nawîn », quelles que soient les voyelles écrites ; en deux morceaux, sans pause entre eux, elle les lit.
  سُكُون: 'سُ كُون',
  تَنْوِين: 'تَنْ وِين',
}
/** Une consonne finale sans signe : elle y ajoute parfois une terminaison, « rijsoun » pour « rijs ». Un sukûn écrit l'en empêche. */
const BARE_END = /([بتثجحخدذرزسشصضطظعغفقكلمنه])$/

/**
 * Texte envoyé à la voix du navigateur. `بٍ` devient `بِنْ` : la voix du Mac perd le « n » du premier, pas celui du second.
 * Une voyelle longue s'allonge par le débit, jamais en répétant l'alif : `بَااا` se lit en deux syllabes, avec une coupure
 * que l'oreille prend pour un « r » (`npm run voices:test`).
 */
export function forBrowser(track: AudioTrack, voice = ''): string {
  const written = track.say ?? track.text
  const text = written.replace(/\u064D(\u0651?)/g, '\u0650$1نْ')
  return APPLE_ARABIC.test(voice) ? (APPLE_SPELLING[written] ?? text.replace(BARE_END, '$1\u0652')) : text
}

/** Gardée ici : Chrome perd l'événement de fin d'une phrase que plus rien ne référence. */
let utterance: SpeechSynthesisUtterance | null = null

function utter(track: AudioTrack, voice: SpeechSynthesisVoice | undefined, mine: number, rate: number, onStart: () => void): Promise<Outcome> {
  return new Promise((resolve) => {
    let settled = false
    let started = false
    const speech = new SpeechSynthesisUtterance(forBrowser(track, voice?.name))
    utterance = speech
    speech.lang = voice?.lang ?? track.lang
    if (voice) speech.voice = voice
    speech.rate = rate
    const finish = (outcome: Outcome) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      if (mine === token) abort = null
      if (utterance === speech) utterance = null
      resolve(outcome)
    }
    abort = () => finish({ end: 'stopped' })
    // Sans début au bout de 2,5 s, ou sans fin bien après la durée prévue : on rend la main.
    let timer = setTimeout(() => finish({ end: 'failed', message: MESSAGES.silent }), START_TIMEOUT)
    speech.onstart = () => {
      started = true
      clearTimeout(timer)
      timer = setTimeout(() => finish({ end: 'done' }), 4000 + (speech.text.length * 200) / rate)
      if (mine === token) onStart()
    }
    speech.onend = () => finish(started ? { end: 'done' } : { end: 'failed', message: MESSAGES.silent })
    speech.onerror = (event) => finish({ end: 'failed', message: event.error === 'not-allowed' ? MESSAGES.blocked : MESSAGES.failed })
    speechSynthesis.resume() // Chrome peut rester en pause après un onglet masqué
    speechSynthesis.speak(speech)
  })
}

const announced = new Set<string>()

async function speak(track: AudioTrack, mine: number, rate: number, onStart: () => void): Promise<Outcome> {
  if (!canSynthesize()) return { end: 'failed', message: MESSAGES.noSpeech }
  // Aucune attente si les voix sont déjà là : `speak` reste dans le geste de l'utilisateur.
  if (!voiceList.length) refreshVoices()
  if (!voiceList.length) await waitForVoices()
  if (mine !== token) return { end: 'stopped' }
  const voice = pickVoice(track.lang)
  // Sans voix arabe, le navigateur lirait les lettres avec une voix française : on préfère le dire.
  if (!voice && track.lang.startsWith('ar')) return { end: 'failed', message: MESSAGES.noVoice }
  if (track.src && !announced.has(track.id)) {
    announced.add(track.id)
    console.info(`[audio] voix de secours (${voice?.name ?? track.lang}) pour ${track.id} : enregistrement absent ou illisible, ${track.src}`)
  }
  const first = await utter(track, voice, mine, rate, onStart)
  if (first.end !== 'failed' || first.message === MESSAGES.blocked || mine !== token) return first
  // Chrome ignore parfois une phrase lancée juste après une annulation : un second essai suffit.
  speechSynthesis.cancel()
  await new Promise((resolve) => setTimeout(resolve, 80))
  return mine === token ? utter(track, voice, mine, rate, onStart) : { end: 'stopped' }
}

// ---------- Lecture ----------

const told = new Set<string>()
/** Un quiz a-t-il déjà dit pourquoi rien ne sort ? */
function alreadyTold(options: PlayOptions, reason: string): boolean {
  if (!options.quiet) return false
  const before = told.has(reason)
  told.add(reason)
  return before
}

async function run(track: AudioTrack, options: PlayOptions, mine: number, started: (source: 'file' | 'speech') => void): Promise<Outcome> {
  const begin = (source: 'file' | 'speech') => () => {
    set({ status: 'playing', source })
    started(source)
  }
  set({ id: track.id, track, status: 'loading', source: null, message: null })
  if (hasFile(track)) {
    const outcome = await playFile(track, mine, options.startAt ?? 0, begin('file'))
    if (outcome.end !== 'failed' || outcome.message === MESSAGES.blocked || mine !== token) return outcome
    halt()
    mine = token
  }
  if (options.speech === false || !(track.say ?? track.text)) return { end: 'failed', message: MESSAGES.failed }
  return speak(track, mine, options.rate ?? track.rate ?? 1, begin('speech'))
}

/**
 * Joue une piste, ou plusieurs à la suite, en coupant ce qui jouait.
 * La promesse aboutit dès que la première voix commence (ou échoue) ; l'état suit la suite.
 */
export function play(input: AudioTrack | (AudioTrack | Step)[], options: PlayOptions = {}): Promise<PlayResult> {
  const steps: Step[] = (Array.isArray(input) ? input : [input]).map((item) => ('track' in item ? item : { track: item }))
  halt()
  last = { steps, options }
  const first = steps[0]?.track
  if (!first) return Promise.resolve('error')
  if (!state.enabled) {
    set(alreadyTold(options, 'muted') ? IDLE : { ...IDLE, id: first.id, track: first, status: 'muted' })
    return Promise.resolve('muted')
  }
  set({ series: options.series ?? null, turn: false })
  return new Promise((resolve) => {
    void (async () => {
      for (const [index, { track, pause }] of steps.entries()) {
        const outcome = await run(track, options, token, resolve)
        if (outcome.end === 'stopped') return resolve('stopped')
        if (outcome.end === 'failed') {
          // Une narration facultative absente n'est pas une erreur à montrer.
          set(options.speech === false || alreadyTold(options, outcome.message) ? IDLE : { status: 'error', message: outcome.message, series: null })
          if (options.finale) sfx(options.finale)
          return resolve('error')
        }
        // Un silence entre deux sons ; plus long, et annoncé, quand c'est à l'élève de répéter.
        if (!pause && index === steps.length - 1) break
        const mine = token
        if (pause) set({ turn: true })
        await new Promise((next) => setTimeout(next, pause ?? GAP))
        if (mine !== token) return
        if (pause) set({ turn: false })
      }
      set(IDLE)
      if (options.finale) sfx(options.finale)
    })().catch((error: unknown) => {
      console.error('[audio]', error)
      set({ status: 'error', message: MESSAGES.failed, series: null, turn: false })
      resolve('error')
    })
  })
}

/** Relance la dernière demande (bouton « Réessayer »). */
export function retry() {
  if (last) void play(last.steps, last.options)
}

// ---------- Son ON/OFF ----------

export function setEnabled(enabled: boolean) {
  if (enabled === state.enabled) return
  if (!enabled) halt()
  try {
    localStorage.setItem(KEY, enabled ? 'on' : 'off')
  } catch {
    // navigation privée : le réglage vaut pour cette visite
  }
  set({ ...IDLE, enabled })
}

// ---------- Petits sons (Web Audio) ----------

let context: AudioContext | null = null

function audioContext(): AudioContext | null {
  if (context) return context
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  try {
    context = new Ctor()
  } catch {
    return null
  }
  return context
}

/** Une note douce : attaque courte, extinction exponentielle. */
function note(ctx: AudioContext, frequency: number, at: number, length: number, volume: number, type: OscillatorType = 'sine') {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(frequency, at)
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  osc.connect(gain).connect(ctx.destination)
  osc.start(at)
  osc.stop(at + length + 0.02)
}

const EFFECTS: Record<Effect, [frequency: number, delay: number, length: number, volume: number, type?: OscillatorType][]> = {
  // clic sur une lettre : un « toc » bref et feutré
  tap: [[880, 0, 0.07, 0.035]],
  // bonne réponse : deux notes montantes (quinte)
  success: [
    [659.25, 0, 0.16, 0.05, 'triangle'],
    [987.77, 0.09, 0.22, 0.045, 'triangle'],
  ],
  // porte ouverte / étoile : petit arpège scintillant
  reward: [
    [523.25, 0, 0.22, 0.04, 'triangle'],
    [659.25, 0.08, 0.22, 0.04, 'triangle'],
    [783.99, 0.16, 0.24, 0.04, 'triangle'],
    [1046.5, 0.24, 0.4, 0.035, 'sine'],
    [1567.98, 0.3, 0.35, 0.015, 'sine'],
  ],
}

/** Joue un petit son d'interface, très doux, sans couper la voix en cours. */
export function sfx(effect: Effect) {
  if (!state.enabled || typeof window === 'undefined') return
  const ctx = audioContext()
  if (!ctx) return
  const start = () => {
    const now = ctx.currentTime + 0.01
    EFFECTS[effect].forEach(([frequency, delay, length, volume, type]) => note(ctx, frequency, now + delay, length, volume, type))
  }
  if (ctx.state === 'suspended') ctx.resume().then(start, () => {})
  else start()
}

// ---------- Déverrouillage au geste ----------

/** WAV silencieux de 10 ms, pour déverrouiller l'élément <audio> sur iOS. */
function silentWav(): string {
  const samples = 80
  const bytes = new Uint8Array(44 + samples)
  const view = new DataView(bytes.buffer)
  const text = (offset: number, value: string) => [...value].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)))
  text(0, 'RIFF')
  view.setUint32(4, 36 + samples, true)
  text(8, 'WAVEfmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true) // PCM
  view.setUint16(22, 1, true) // mono
  view.setUint32(24, 8000, true)
  view.setUint32(28, 8000, true)
  view.setUint16(32, 1, true)
  view.setUint16(34, 8, true)
  text(36, 'data')
  view.setUint32(40, samples, true)
  bytes.fill(128, 44) // silence en 8 bits non signés
  let binary = ''
  bytes.forEach((byte) => (binary += String.fromCharCode(byte)))
  return `data:audio/wav;base64,${btoa(binary)}`
}

let elementUnlocked = false

/**
 * À chaque geste, pas seulement au premier : iOS et Chrome resuspendent l'AudioContext
 * après un appel, un passage en arrière-plan ou un changement de sortie audio.
 * Après les boutons : si le geste a lancé une voix, elle passe la première.
 */
function unlock() {
  const ctx = audioContext()
  if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {})
  if (elementUnlocked || state.status !== 'idle') return
  elementUnlocked = true
  const audio = player()
  audio.src = silentWav()
  audio.play().catch(() => (elementUnlocked = false))
}

if (typeof window !== 'undefined') {
  // `click` et `touchend` sont des gestes reconnus partout.
  for (const name of ['click', 'touchend', 'keydown'] as const) addEventListener(name, unlock)
  if (canSynthesize()) {
    refreshVoices()
    speechSynthesis.addEventListener('voiceschanged', refreshVoices)
  }
  // On quitte la page ou l'onglet est mis en arrière-plan : on se tait.
  addEventListener('pagehide', stop)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
  })
  // Le réglage a changé dans un autre onglet.
  addEventListener('storage', (event) => {
    if (event.key === KEY) setEnabled(readEnabled())
  })
}
