import { ArrowLeftRight, Link2, Undo2 } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'
import { play } from '../../audio/soundEngine'
import { useSoundState } from '../../audio/useAudio'
import type { Glyph } from '../../data/adventures'
import type { DoorPage, DoorStory, Joint, LinkPage } from '../../data/portes'
import { jointOf } from '../../lib/fil'
import { useProgress } from '../../lib/progress'
import { Arabic } from '../Arabic'
import { Bouche, Carnet } from '../livre/Carnet'
import { useLivret } from '../livre/contexte'
import { Exercice } from '../livre/Exercice'
import { Texte } from '../livre/Texte'
import { Cahier, Morceaux } from './Cahier'
import { Mots } from './CarteMot'
import { Repere } from './Lettre'

/** La page d'un lien : son dessin, comment il se dit, des morceaux à attacher ; puis des mots à lire, et deux lignes de plus sur la feuille. */
export function Lien({ page, n, photos, sheet }: { page: LinkPage; /** Sa place parmi les pages qui apprennent quelque chose. */ n: number; photos: DoorStory['photos']; sheet: DoorPage }) {
  const { track } = useLivret()
  const { link, kicker, title, text, memo, mouth, model, joints, pairs, words, notes, practice, reward, lines } = page
  const id = `lettre-${n}`
  return (
    <div className="grid lg:grid-cols-2">
      <article className="min-w-0 p-5 sm:p-8 lg:pr-12">
        <p className="kicker">{kicker}</p>
        <h2 className="livre-titre">
          <Texte>{title}</Texte>
        </h2>
        <div className="livre-recit livre-debut mt-4">
          {text.map((paragraph) => (
            <p key={paragraph}>
              <Texte>{paragraph}</Texte>
            </p>
          ))}
        </div>
        <Repere memo={memo} sound={track(model, `${id}/repere`)} label={`Écouter : ${model.tr}`} />
        <div className="mt-5">
          <Bouche>{mouth}</Bouche>
        </div>
        <section aria-labelledby={`${id}-joints`} className="mt-8">
          <h3 id={`${id}-joints`} className="text-2xl font-semibold">
            <Texte>{joints.title}</Texte>
          </h3>
          {joints.text.map((paragraph) => (
            <p key={paragraph} className="mt-2 leading-relaxed">
              <Texte>{paragraph}</Texte>
            </p>
          ))}
          <ul className="mt-4 space-y-3">
            {joints.items.map((joint, i) => (
              <li key={joint.results[0]!.fr}>{link === 'suite' ? <Echange joint={joint} id={`${id}/joint-${i}`} /> : <Attache joint={joint} link={link} id={`${id}/joint-${i}`} />}</li>
            ))}
          </ul>
        </section>
      </article>
      <div className="min-w-0 space-y-10 p-5 pt-0 sm:p-8 sm:pt-0 lg:pt-8 lg:pl-12">
        <section aria-labelledby={`${id}-mots`}>
          <p className="kicker">{pairs.kicker}</p>
          <h3 id={`${id}-mots`} className="text-2xl font-semibold md:text-3xl">
            <Texte>{pairs.title}</Texte>
          </h3>
          {pairs.text && (
            <p className="mt-2 leading-relaxed text-muted">
              <Texte>{pairs.text}</Texte>
            </p>
          )}
          <Mots words={words} id={id} wide />
        </section>
        {notes.map((note, i) => (
          <Carnet key={note.title} note={note} id={`${id}/carnet-${i}`} className="" />
        ))}
        <Exercice practice={practice} id={`${id}/exercice`} />
      </div>
      <Cahier page={sheet} photos={photos} lines={lines} reward={reward} id={id} />
    </div>
  )
}

const PAPIER = 'rounded-2xl border-2 bg-[#fffdf8] text-center text-[#2b2118] transition-colors'
const allume = (active: boolean) => (active ? 'border-mango' : 'border-[#e8d6b4] hover:border-teal')
const ORANGE = 'grid size-12 shrink-0 place-items-center self-center rounded-full bg-mango text-white ring-4 ring-white/60 transition-transform hover:scale-110'

/** Les morceaux d'un résultat, joués l'un après l'autre. */
function useSuite(says: Glyph[], id: string) {
  const { track } = useLivret()
  const { series } = useSoundState()
  const run = () => void play(says.map((say, i) => track(say, `${id}/${i}`)), { series: id })
  return { run, active: series === id }
}

/** Ce que veut dire le résultat, et la petite remarque dessous. */
const Sens = ({ result: { say, fr, text } }: { result: Joint['results'][number] }) => {
  const { translit } = useProgress()
  return (
    <>
      {translit && (
        <span dir="ltr" className="block text-[#7a6650] italic">
          {say.map(({ tr }) => tr).join(' ')}
        </span>
      )}
      <b dir="ltr" className="block leading-snug font-semibold">
        <Texte>{fr}</Texte>
      </b>
      {text && (
        <span dir="ltr" className="mt-0.5 block text-sm leading-snug text-[#7a6650]">
          <Texte>{text}</Texte>
        </span>
      )}
    </>
  )
}

const Rang = ({ children }: { children: ReactNode }) => (
  <div dir="rtl" className="livre-laine flex items-stretch gap-2 rounded-3xl p-3">
    {children}
  </div>
)

/** Deux bouts de papier et un fil entre eux : on les touche un par un, puis on les attache. */
function Attache({ joint: { pieces, results }, link, id }: { joint: Joint; link: LinkPage['link']; id: string }) {
  const { track } = useLivret()
  const { translit } = useProgress()
  const { id: playing } = useSoundState()
  /** Rien tant qu'on n'a pas touché au bouton rond ; ensuite, celui qui le remplace reçoit le clavier. */
  const [tied, setTied] = useState<boolean>()
  const result = results[0]!
  const whole = useSuite(result.say, `${id}/entier`)
  const remplace = link === 'retour'
  const piece = (glyph: Glyph, side: string) => {
    const sound = track(glyph, `${id}/${side}`)
    return (
      <button type="button" onClick={() => void play(sound)} className={`${PAPIER} min-w-0 flex-1 px-2 pb-2 ${allume(playing === sound.id)}`}>
        <span className="block text-2xl">
          <Arabic alwaysVowelled>{glyph.ar}</Arabic>
        </span>
        {translit && (
          <span dir="ltr" className="block text-sm text-[#7a6650] italic">
            {glyph.tr}
          </span>
        )}
      </button>
    )
  }
  if (tied)
    return (
      <Rang>
        <button type="button" onClick={whole.run} className={`pop ${PAPIER} min-w-0 flex-1 px-3 pb-2.5 ${allume(whole.active)}`}>
          <span className={`block ${result.say.length > 1 && result.say[0]!.ar.includes(' ') ? 'text-2xl' : 'text-3xl'}`}>
            <Morceaux words={jointOf(link, result.say)} />
          </span>
          <Sens result={result} />
        </button>
        <button type="button" autoFocus onClick={() => setTied(false)} aria-label={remplace ? 'Remettre le nom' : 'Défaire le nœud'} title={remplace ? 'Remettre le nom' : 'Défaire le nœud'} className="grid size-11 shrink-0 place-items-center self-center rounded-full bg-[#fffdf8] text-[#7a6650] hover:text-[#2b2118]">
          <Undo2 size={18} aria-hidden />
        </button>
      </Rang>
    )
  return (
    <Rang>
      {piece(pieces[0], 'un')}
      <button
        type="button"
        autoFocus={tied === false}
        onClick={() => {
          setTied(true)
          whole.run()
        }}
        aria-label={remplace ? `Remplacer ${pieces[1].tr} par un petit bout` : `Attacher ${pieces[0].tr} et ${pieces[1].tr}`}
        title={remplace ? 'Remplacer le nom' : 'Faire le nœud'}
        className={ORANGE}
      >
        <Link2 size={22} aria-hidden />
      </button>
      {piece(pieces[1], 'deux')}
    </Rang>
  )
}

/** Deux verbes de part et d'autre de ثُمَّ : on les échange, et l'histoire change. */
function Echange({ joint: { pieces, results }, id }: { joint: Joint; id: string }) {
  const { track } = useLivret()
  const [turned, setTurned] = useState(0)
  const result = results[turned]!
  const { series } = useSoundState()
  const listen = (order: number) => void play(results[order]!.say.map((say, i) => track(say, `${id}/${order}/${i}`)), { series: `${id}/${order}` })
  return (
    <Rang>
      <button type="button" onClick={() => listen(turned)} className={`${PAPIER} min-w-0 flex-1 px-2 pt-2 pb-2.5 ${allume(series === `${id}/${turned}`)}`}>
        <span className="flex items-center justify-center gap-2.5 text-2xl sm:text-3xl">
          {jointOf('suite', result.say).map((word, i) => (
            <motion.span key={i === 1 ? 'puis' : pieces.findIndex(({ ar }) => ar === result.say[i]!.ar)} layout transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }} className={i === 1 ? '' : 'rounded-xl bg-[#f7ead0] px-3'}>
              <Morceaux words={[word]} />
            </motion.span>
          ))}
        </span>
        <span key={turned} className="pop mt-1.5 block">
          <Sens result={result} />
        </span>
      </button>
      <button
        type="button"
        onClick={() => {
          setTurned(1 - turned)
          listen(1 - turned)
        }}
        aria-label={`Échanger ${pieces[0].tr} et ${pieces[1].tr}`}
        title="Échanger les deux"
        className={ORANGE}
      >
        <ArrowLeftRight size={22} aria-hidden />
      </button>
    </Rang>
  )
}
