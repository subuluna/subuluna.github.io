import { Check, DoorOpen, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { familyColor, iconOf, vowelCard, type Adventure, type Glyph } from '../data/adventures'
import { goToSection } from '../lib/route'
import { Rich } from './Arabic'
import { Scene, WordPicture } from './Scene'
import { funButton } from './ui'

const GROUPS = [
  ['courte', 'Voyelles courtes'],
  ['longue', 'Voyelles longues'],
  ['tanwin', 'Tanwîn : on ajoute un « n »'],
] as const

/** Atelier interactif : chaque syllabe touchée montre sa fiche ; tout toucher ouvre la porte. */
export function Workshop({ adventure }: { adventure: Adventure }) {
  const workshop = adventure.workshop
  const items = workshop?.items ?? []
  const [selected, setSelected] = useState(0)
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]))
  const [open, setOpen] = useState(false)
  if (!workshop || !items.length) return null

  const vowels = workshop.kind === 'voyelles'
  const pick = (index: number) => {
    setSelected(index)
    setSeen((current) => new Set(current).add(index))
  }
  const all = seen.size === items.length
  const word = adventure.word
  const icon = iconOf(word.fr)

  const groups = vowels
    ? GROUPS.map(([kind, label]) => ({ label, indexes: items.flatMap((item, i) => (vowelCard(item)?.kind === kind ? [i] : [])) })).filter((group) => group.indexes.length)
    : [{ label: 'Les mots à lire', indexes: items.map((_, i) => i) }]

  return (
    <section id="atelier" tabIndex={-1} aria-labelledby="atelier-titre" className="scroll-mt-28 outline-none">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-display text-sm font-semibold tracking-wide text-mango uppercase">{vowels ? 'Atelier des voyelles' : 'Atelier de lecture'}</p>
          <h2 id="atelier-titre" className="text-3xl font-semibold md:text-4xl">
            {vowels ? 'Touche chaque lettre et ouvre la porte !' : 'Touche chaque mot et lis-le à voix haute !'}
          </h2>
        </div>
        <p className="rounded-full bg-sand px-4 py-2 font-display font-semibold" role="status">
          {seen.size} / {items.length} touchées
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-5">
          {groups.map((group) => (
            <div key={group.label}>
              <h3 className="mb-2 font-display text-lg font-semibold text-muted">{group.label}</h3>
              <div className="grid grid-cols-3 gap-3">
                {group.indexes.map((i) => (
                  <SyllableButton key={i} glyph={items[i]!} active={i === selected} seen={seen.has(i)} onClick={() => pick(i)} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <Fiche glyph={items[selected]!} vowels={vowels} />
      </div>

      <div className="card mt-6 grid items-center gap-6 overflow-hidden p-0 md:grid-cols-[1fr_1.1fr]">
        <Scene plan="porte" open={open} className="aspect-[16/10] w-full md:h-full" />
        <div className="p-6 md:p-8">
          {open ? (
            <div className="pop">
              <p className="flex items-center gap-2 font-display text-xl font-semibold text-garden">
                <Sparkles aria-hidden /> Bravo, la porte s’ouvre !
              </p>
              <p className="mt-3 flex items-center gap-4">
                {icon && <WordPicture icon={icon} className="size-20 shrink-0" />}
                <span>
                  <span lang="ar" dir="rtl" className="block text-5xl leading-[1.8]!">
                    {word.ar}
                  </span>
                  <span className="font-semibold text-muted">
                    <i>{word.tr}</i> : « {word.fr} »
                  </span>
                </span>
              </p>
              <button type="button" onClick={() => goToSection('jeu')} className={`${funButton} mt-5`}>
                Gagner mes étoiles
              </button>
            </div>
          ) : (
            <>
              <p className="font-display text-xl font-semibold">Le mot magique est derrière la porte…</p>
              <p className="mt-2 text-muted">{all ? 'Tu as tout touché : ouvre la porte !' : `Touche encore ${items.length - seen.size} carte${items.length - seen.size > 1 ? 's' : ''} pour l’ouvrir.`}</p>
              <button type="button" disabled={!all} onClick={() => setOpen(true)} className={`${funButton} mt-5 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none`}>
                <DoorOpen size={20} aria-hidden />
                Ouvrir la porte
              </button>
            </>
          )}
        </div>
      </div>

      {adventure.notions.map((notion) => (
        <aside key={notion.title} className="card mt-6 flex flex-wrap items-center gap-5 border-sun/50 bg-sun/8 p-6">
          <span lang="ar" dir="rtl" className="text-5xl leading-[1.8]!">
            {notion.items.map((item) => item.ar).join(' ')}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm font-semibold tracking-wide text-sun uppercase">Le petit secret · {notion.title}</p>
            <p className="mt-1 text-lg font-semibold">{notion.text}</p>
            <p className="text-muted italic">{notion.items.map((item) => item.tr).join(', ')}</p>
          </div>
        </aside>
      ))}
    </section>
  )
}

function SyllableButton({ glyph, active, seen, onClick }: { glyph: Glyph; active: boolean; seen: boolean; onClick: () => void }) {
  const card = vowelCard(glyph)
  const tint = card ? familyColor[card.family] : 'var(--teal)'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={`${glyph.ar}, se lit ${glyph.tr}${seen ? ', déjà touchée' : ''}`}
      className={`relative grid min-h-24 place-items-center rounded-3xl border-4 bg-card transition-transform hover:-translate-y-1 active:scale-95 ${active ? 'scale-105 shadow-lg' : 'soft-shadow'}`}
      style={{ borderColor: active ? tint : 'var(--line)' }}
    >
      <span lang="ar" dir="rtl" className="text-5xl leading-[1.7]!" style={{ color: active ? tint : undefined }}>
        {glyph.ar}
      </span>
      {seen && (
        <span className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full text-white" style={{ background: tint }} aria-hidden>
          <Check size={14} strokeWidth={3} />
        </span>
      )}
    </button>
  )
}

function Fiche({ glyph, vowels }: { glyph: Glyph; vowels: boolean }) {
  const card = vowels ? vowelCard(glyph) : undefined
  const tint = card ? familyColor[card.family] : 'var(--teal)'
  return (
    <div key={glyph.ar} className="pop card flex flex-col items-center p-6 text-center lg:sticky lg:top-28 lg:self-start" aria-live="polite" style={{ borderColor: tint }}>
      <p className="font-display text-sm font-semibold tracking-wide uppercase" style={{ color: tint }}>
        {card ? (card.kind === 'courte' ? 'Voyelle courte' : card.kind === 'longue' ? 'Voyelle longue' : 'Tanwîn') : 'Lecture'}
      </p>
      <span lang="ar" dir="rtl" className="text-8xl leading-[1.8]!" style={{ color: tint }}>
        {glyph.ar}
      </span>
      <p className="font-display text-4xl font-semibold">« {glyph.tr} »</p>
      {card && (
        <dl className="mt-4 w-full space-y-2 text-left">
          <div className="rounded-2xl bg-sand px-4 py-2">
            <dt className="text-xs font-bold tracking-wide text-muted uppercase">Le signe</dt>
            <dd className="font-display text-lg font-semibold">{card.sign}</dd>
          </div>
          <div className="rounded-2xl bg-sand px-4 py-2">
            <dt className="text-xs font-bold tracking-wide text-muted uppercase">Je le reconnais</dt>
            <dd className="font-semibold">
              <Rich alwaysVowelled>{card.look}</Rich>
            </dd>
          </div>
        </dl>
      )}
    </div>
  )
}
