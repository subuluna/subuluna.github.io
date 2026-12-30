import { Pause, Play, RotateCcw, Subtitles, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { clipOf } from '../assets/media/manifest'
import { claim, getState, play, positionOf, release, setEnabled, stop } from '../audio/soundEngine'
import { useSoundState } from '../audio/useAudio'
import { chapterTrack, cuesOf, trackForArabic, type AudioTrack } from '../data/audioManifest'
import type { Adventure, Cue } from '../data/adventures'
import { Arabic } from './Arabic'
import { Scene } from './Scene'

/**
 * Scène en tête de chapitre : le clip validé s'il a été déposé dans src/assets/media/,
 * sinon la ruelle animée, minutée sur la fiche leçon, avec sous-titres français et arabes.
 */
export function ScenePlayer({ course, adventure }: { course: string; adventure: Adventure }) {
  const clip = clipOf(course, adventure.n)
  const cues = useMemo(() => cuesOf(course, adventure), [course, adventure])
  const [fr, setFr] = useState(true)
  const [ar, setAr] = useState(true)
  return (
    <figure className="overflow-hidden rounded-[2rem] bg-card ring-4 ring-card soft-shadow">
      {clip ? (
        <ClipVideo id={`video:${course}/${adventure.n}`} clip={clip} fr={fr} ar={ar} />
      ) : (
        <Storyboard course={course} n={adventure.n} cues={cues} fr={fr} ar={ar} />
      )}
      <figcaption className="flex flex-wrap items-center gap-2 px-4 py-3 text-sm font-semibold text-muted">
        <Subtitles size={18} aria-hidden />
        Sous-titres :
        <Toggle on={fr} onClick={() => setFr(!fr)}>
          Français
        </Toggle>
        <Toggle on={ar} onClick={() => setAr(!ar)}>
          Arabe
        </Toggle>
      </figcaption>
    </figure>
  )
}

/**
 * Clip vidéo : toujours avec ses contrôles, jamais coupé sans le dire. S'il est muet, un bouton
 * « Activer le son » le remet ; le son global coupé le rend muet, et le remettre ici rallume le son global.
 */
function ClipVideo({ id, clip, fr, ar }: { id: string; clip: NonNullable<ReturnType<typeof clipOf>>; fr: boolean; ar: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const { enabled } = useSoundState()
  const [muted, setMuted] = useState(false)
  /** La vidéo a été rendue muette par le toggle global (et non par l'utilisateur). */
  const mutedByToggle = useRef(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (!enabled && !video.muted) {
      video.muted = true
      mutedByToggle.current = true
    } else if (enabled && mutedByToggle.current) {
      video.muted = false
      mutedByToggle.current = false
    }
  }, [enabled])

  // Quitter le chapitre arrête la vidéo et libère le moteur audio.
  useEffect(() => () => release(id), [id])

  const unmute = () => {
    const video = ref.current
    if (!video) return
    if (!enabled) setEnabled(true)
    mutedByToggle.current = false
    video.muted = false
    if (video.volume < 0.2) video.volume = 0.8
    if (video.paused) void video.play().catch(() => {})
  }

  return (
    <div className="relative">
      <video
        ref={ref}
        controls
        playsInline
        preload="none"
        poster={clip.poster}
        className="aspect-video w-full bg-ink"
        onPlay={() => {
          const video = ref.current!
          claim(id, () => video.pause())
        }}
        onPause={() => release(id)}
        onEnded={() => release(id)}
        onVolumeChange={() => {
          const video = ref.current!
          const silent = video.muted || video.volume === 0
          setMuted(silent)
          // Remettre le son de la vidéo à la main rallume le son du site.
          if (!silent && !getState().enabled) setEnabled(true)
        }}
        onLoadedMetadata={() => setMuted(ref.current!.muted)}
      >
        <source src={clip.video} />
        {clip.fr && <track kind="subtitles" srcLang="fr" label="Français" src={clip.fr} default={fr} />}
        {clip.ar && <track kind="subtitles" srcLang="ar" label="العربية" src={clip.ar} default={!fr && ar} />}
      </video>
      {muted && (
        <button
          type="button"
          onClick={unmute}
          className="absolute top-3 right-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-mango px-4 font-display text-sm font-semibold text-white shadow-[0_6px_0_rgb(154_52_18/0.45)]"
        >
          <Volume2 size={18} aria-hidden />
          Activer le son
        </button>
      )}
    </div>
  )
}

function Toggle({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`min-h-10 rounded-full px-3.5 font-display transition-colors ${on ? 'bg-teal text-white night:text-page' : 'bg-sand text-muted'}`}>
      {children}
    </button>
  )
}

/** Dernier élément qui vérifie la condition (sans `findLast`, pour les navigateurs plus anciens). */
function lastOf<T>(items: T[], test: (item: T) => boolean): T | undefined {
  for (let i = items.length - 1; i >= 0; i--) if (test(items[i]!)) return items[i]
  return undefined
}

const at = (cues: Cue[], t: number) => lastOf(cues, (cue) => cue.start <= t)

/** Rang de la dernière réplique commencée à l'instant `t` (−1 avant la première). */
function cueIndexAt(cues: Cue[], t: number): number {
  for (let i = cues.length - 1; i >= 0; i--) if (cues[i]!.start <= t) return i
  return -1
}

/** Voix d'une réplique de la scène : la syllabe ou le mot arabe du manifeste, sinon le texte français. */
function cueTrack(course: string, n: number, index: number, cue: Cue): AudioTrack | undefined {
  if (cue.ar) return { ...trackForArabic(cue.ar, cue.tr), id: `scene:${course}/${n}/${index}` }
  if (cue.fr) return { id: `scene:${course}/${n}/${index}`, kind: 'chapitre', src: '', text: cue.fr, lang: 'fr-FR' }
  return undefined
}

function Storyboard({ course, n, cues, fr, ar }: { course: string; n: number; cues: Cue[]; fr: boolean; ar: boolean }) {
  const duration = (cues.at(-1)?.end ?? 10) + 1
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const frame = useRef(0)
  const sound = useSoundState()
  /** `file` : narration du chapitre ; `cues` : chaque réplique lue à son tour ; `pending` : on cherche le fichier. */
  const [voice, setVoice] = useState<'pending' | 'file' | 'cues' | 'off'>('off')
  const spoken = useRef(-1)
  const narration = chapterTrack(course, n)
  const ours = (id: string | null) => !!id && (id === narration.id || id.startsWith(`scene:${course}/${n}/`))

  const speaking = useRef(false)
  speaking.current = voice === 'cues' && ours(sound.id) && (sound.status === 'loading' || sound.status === 'playing')

  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    const tick = (now: number) => {
      // Mesuré avant `setTime`, que React n'exécute parfois qu'à l'image suivante. Le retour d'un onglet caché ne fait pas sauter la scène.
      const elapsed = Math.min((now - last) / 1000, 0.25)
      last = now
      // La narration mène la scène, qui attend son chargement puis suit sa position. Sans elle, la scène suit l'horloge.
      const heard = positionOf(narration.id)
      const loading = getState().id === narration.id && getState().status === 'loading'
      setTime((t) => {
        let next = heard ?? (loading ? t : t + elapsed)
        // La scène attend la fin de la réplique en cours : une voix lente n'est jamais coupée par la suivante.
        const upcoming = cues[spoken.current + 1]?.start ?? duration
        if (speaking.current && next >= upcoming) next = Math.max(t, upcoming - 0.01)
        if (next >= duration) {
          setPlaying(false)
          return duration
        }
        return next
      })
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [playing, duration, cues, narration.id])

  // Narration : au lancement (ou après un saut), on tente le fichier du chapitre, sinon les répliques une à une.
  const attempt = useRef(0)
  const startVoice = (from: number) => {
    if (!getState().enabled) return setVoice('off')
    spoken.current = from > 0 ? cueIndexAt(cues, from) : -1 // en cours de route, la réplique du moment a déjà commencé
    setVoice('pending')
    const mine = ++attempt.current
    void play(narration, { startAt: from, speech: false }).then((result) => {
      if (mine !== attempt.current) return
      if (result === 'file') setVoice('file')
      else if (result === 'stopped') interrupted()
      else setVoice('cues')
    })
  }
  /** Un autre son ou un onglet caché a coupé la narration : la scène s'arrête avec elle, et « Reprendre la scène » la relance au même endroit. */
  const interrupted = () => {
    setVoice('off')
    if (getState().enabled) setPlaying(false)
  }
  const stopVoice = () => {
    attempt.current++
    setVoice('off')
    if (ours(getState().id)) stop()
  }

  useEffect(() => {
    if (voice !== 'cues' || !playing) return
    const index = cueIndexAt(cues, time)
    if (index <= spoken.current) return
    spoken.current = index
    const track = cueTrack(course, n, index, cues[index]!)
    if (track) void play(track)
  }, [voice, playing, time, cues, course, n])

  // Son coupé pendant la scène : la voix s'arrête ; remis en cours de route : elle reprend où en est la scène.
  const latest = useRef({ playing, time, startVoice })
  latest.current = { playing, time, startVoice }
  useEffect(() => {
    if (!sound.enabled) setVoice('off')
    else if (latest.current.playing) latest.current.startVoice(latest.current.time)
  }, [sound.enabled])
  // Narration finie : arrivée au bout, elle laisse la scène se terminer ; avant, c'est qu'on l'a coupée.
  useEffect(() => {
    if (voice !== 'file' || !sound.enabled || sound.id === narration.id) return
    if (latest.current.time < duration - 1) interrupted()
    else setVoice('off')
  }, [voice, sound.enabled, sound.id, narration.id, duration])
  // Départ du chapitre : on arrête la voix de cette scène, et seulement elle.
  useEffect(
    () => () => {
      const id = getState().id
      if (id && (id === chapterTrack(course, n).id || id.startsWith(`scene:${course}/${n}/`))) stop()
    },
    [course, n],
  )

  const cue = at(cues, time)
  const segment = cue?.segment
  const segmentCues = cues.filter((item) => item.segment === segment && item.start <= time)
  const line = lastOf(segmentCues, (item) => !!item.fr)?.fr
  const card = cue?.ar && time < cue.end + 0.2 ? cue : lastOf(segmentCues, (item) => !!item.ar)
  const firstWord = cues.find((item) => item.segment === 'mot-repere' && item.ar)
  const open = firstWord !== undefined && time >= firstWord.start
  const ended = time >= duration

  const toggle = () => {
    const from = ended ? 0 : time
    if (ended) setTime(0)
    const next = !playing || ended
    setPlaying(next)
    if (next) startVoice(from)
    else stopVoice()
  }

  // Fin de la scène : la voix se termine d'elle-même, on repasse simplement en attente.
  useEffect(() => {
    if (!playing && voice === 'cues') setVoice('off')
  }, [playing, voice])

  return (
    <div>
      <Scene theme={n} plan={cue?.plan ?? 'groupe'} open={open} className="aspect-video w-full">
        {card?.ar && (
          <div key={`${card.start}`} className="pop absolute top-[8%] left-1/2 -translate-x-1/2 rounded-3xl bg-card/95 px-8 py-1 text-center soft-shadow ring-4 ring-sun/60" aria-hidden>
            <span lang="ar" dir="rtl" className="block text-[clamp(2.5rem,9vw,5.5rem)] leading-[1.7]! text-ink">
              {card.ar}
            </span>
          </div>
        )}
        {!playing && (
          <button type="button" onClick={toggle} className="absolute inset-0 grid place-items-center bg-ink/10 transition hover:bg-ink/0" aria-label={time === 0 ? 'Lancer la scène' : ended ? 'Revoir la scène' : 'Reprendre la scène'}>
            <span className="grid size-20 place-items-center rounded-full bg-mango text-white shadow-[0_8px_0_rgb(154_52_18/0.45)] transition hover:scale-110">
              {ended ? <RotateCcw size={34} aria-hidden /> : <Play size={36} aria-hidden className="ml-1 fill-white" />}
            </span>
          </button>
        )}
        {(fr || ar) && (line || cue?.ar) && (
          <div aria-live="polite" className="absolute inset-x-3 bottom-3 mx-auto max-w-2xl rounded-2xl bg-ink/80 px-4 py-2 text-center text-white backdrop-blur-sm">
            {ar && cue?.ar && (
              <p className="flex items-baseline justify-center gap-3">
                <Arabic alwaysVowelled className="text-2xl">
                  {cue.ar}
                </Arabic>
                <span className="text-sm italic opacity-80">{cue.tr}</span>
              </p>
            )}
            {fr && line && <p className="font-display text-lg font-medium">{line}</p>}
          </div>
        )}
      </Scene>
      <div className="flex items-center gap-3 px-4 pt-3">
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Lecture'} className="grid size-11 shrink-0 place-items-center rounded-full bg-teal-deep text-white">
          {playing ? <Pause size={20} aria-hidden className="fill-white" /> : <Play size={20} aria-hidden className="ml-0.5 fill-white" />}
        </button>
        <input
          type="range"
          min={0}
          max={duration}
          step={0.1}
          value={time}
          onChange={(event) => {
            const value = Number(event.target.value)
            setTime(value)
            if (playing) startVoice(value)
          }}
          aria-label="Avancer dans la scène"
          className="h-3 flex-1 accent-teal"
        />
        <span className="w-12 text-right font-display text-sm font-semibold text-muted tabular-nums">{Math.floor(time)} s</span>
      </div>
      {!sound.enabled ? (
        <p className="flex flex-wrap items-center gap-2 px-4 pt-2 text-sm font-semibold text-muted">
          <VolumeX size={16} aria-hidden /> Le son est coupé : la scène se joue sans voix.
          <button type="button" onClick={() => setEnabled(true)} className="rounded-full bg-sand px-3 py-1 font-display text-ink hover:bg-teal hover:text-white">
            Activer le son
          </button>
        </p>
      ) : (
        playing && voice === 'cues' && <p className="px-4 pt-2 text-sm font-semibold text-sun">Voix de secours du navigateur : la narration enregistrée n’existe pas encore.</p>
      )}
    </div>
  )
}
