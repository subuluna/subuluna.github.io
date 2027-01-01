/**
 * Les grands axes d'apprentissage et l'orientation « Par où commencer ? ».
 * Un axe ne pointe que vers des cours ouverts ; les autres manuels y figurent comme « Bientôt ».
 */
import { books, type Book } from './catalog'
import { courseOf, courses, type Course } from './courses'
import { progressOf, type Store } from '../lib/progress'
import { chapterHref, courseHref } from '../lib/route'
import { inWords } from '../lib/text'

const LIRE = 'lire-l-arabe'
const PARLER = 'pour-enfin-parler-comprendre-l-arabe'

/** L'adresse mène-t-elle quelque part ? Un cours fermé n'est pas dans cette version du site (vite.config.ts). */
const isOpen = (href: string) => {
  const [, slug, n, kind] = href.match(/^#\/cours\/([^/]+)\/(\d+)?(?:.*type=(\w+))?/) ?? []
  if (!slug) return true
  const chapters = courses.find((course) => course.slug === slug)?.chapters
  return !!chapters?.some((chapter) => (n ? chapter.n === Number(n) : !kind || kindOf(chapter.title) === kind))
}

// ---------- Nature d'un chapitre ----------

export type ChapterKind = 'grammaire' | 'morphologie' | 'dialogue'
export const CHAPTER_KINDS: [ChapterKind, string][] = [
  ['grammaire', 'Grammaire (naḥw)'],
  ['morphologie', 'Formes des mots (ṣarf)'],
  ['dialogue', 'Dialogues'],
]

/** D'après les titres du manuel : « Dialogue 3 », « Cours 13 : le pluriel », « Conjugaison ». */
export const kindOf = (title: string): ChapterKind => (/^Dialogue/.test(title) ? 'dialogue' : /^(?:Conjugaison|Cours 13 )/.test(title) ? 'morphologie' : 'grammaire')

// ---------- Présentation des cours ----------

export const COURSE_GOALS: Record<string, string[]> = {
  [LIRE]: ['Reconnaître chaque lettre et ses formes dans un mot', 'Lire les voyelles courtes, longues et le tanwîn', 'Lire à voix haute des mots, puis de premiers textes'],
  [PARLER]: ['Lire sans les voyelles', 'Comprendre la phrase et ses terminaisons', 'Parler, en apprenant douze dialogues de la vie courante'],
}

// ---------- Grands axes ----------

export interface Axis {
  id: string
  label: string
  ar: string
  text: string
  color: string
  /** Lettre ou mot court, dans la pastille du chemin. */
  glyph: string
  /** Marche du parcours, de 1 à 6 ; « plus » : perfectionnement . */
  step?: number | 'plus'
  /** Chapitres comptés dans l'avancement de l'axe. */
  chapters: { course: string; numbers: number[] }
  /** Entrées jouables tout de suite. */
  links: { label: string; href: string }[]
  /** Manuels rattachés à l'axe. */
  books: string[]
}

const only = (kind: ChapterKind) => `${courseHref(PARLER)}?type=${kind}`
const parler = (n: number, label: string) => ({ label, href: chapterHref(PARLER, n) })

const titles = (course: string) => courses.find((item) => item.slug === course)?.chapters ?? []
const all = (course: string) => ({ course, numbers: titles(course).map((chapter) => chapter.n) })
const ofKind = (kind: ChapterKind) => ({ course: PARLER, numbers: titles(PARLER).filter((chapter) => kindOf(chapter.title) === kind).map((chapter) => chapter.n) })

const AXES: Axis[] = [
  {
    id: 'lecture',
    chapters: all(LIRE),
    glyph: 'ا',
    step: 1,
    label: 'Lecture et écriture',
    ar: 'القِرَاءَة',
    text: 'Les lettres, leurs sons, leurs formes, et l’écriture guidée au doigt.',
    color: 'var(--teal)',
    links: [{ label: `Lire l’arabe, les ${titles(LIRE).length} portes`, href: courseHref(LIRE) }],
    books: [],
  },
  {
    id: 'vocabulaire',
    chapters: { course: PARLER, numbers: [14, 22, 26, 44, 48, 56] },
    glyph: 'ب',
    step: 2,
    label: 'Vocabulaire',
    ar: 'المُفْرَدَات',
    text: 'Les mots par thème de la vie courante, à écouter puis à retrouver.',
    color: 'var(--mango)',
    links: [parler(14, 'La famille'), parler(22, 'Le logement'), parler(44, 'Nourriture et boisson'), parler(56, 'Le travail')],
    books: [],
  },
  {
    id: 'conversation',
    chapters: ofKind('dialogue'),
    glyph: 'ت',
    step: 3,
    label: 'Conversation',
    ar: 'المُحَادَثَة',
    text: 'Des dialogues courts à apprendre par cœur pour parler vite.',
    color: 'var(--garden)',
    links: [parler(10, 'Premières salutations'), { label: 'Tous les dialogues', href: only('dialogue') }],
    books: [],
  },
  {
    id: 'nahw',
    chapters: ofKind('grammaire'),
    glyph: 'ث',
    step: 4,
    label: 'Grammaire (naḥw)',
    ar: 'النَّحْو',
    text: 'La phrase, l’annexion, les pronoms, et la terminaison des mots.',
    color: 'var(--sun)',
    links: [{ label: 'Les cours de grammaire', href: only('grammaire') }],
    books: [],
  },
  {
    id: 'sarf',
    chapters: ofKind('morphologie'),
    glyph: 'ج',
    step: 5,
    label: 'Morphologie (ṣarf)',
    ar: 'الصَّرْف',
    text: 'Comment un mot change de forme : pluriels et conjugaison.',
    color: 'var(--rose)',
    links: [parler(31, 'Le pluriel'), parler(49, 'La conjugaison')],
    books: [],
  },
  {
    id: 'imla',
    chapters: { course: LIRE, numbers: [5, 7] },
    glyph: 'ء',
    step: 'plus',
    label: 'Orthographe (imlâʾ)',
    ar: 'الإِمْلَاء',
    text: 'Écrire juste : les supports de la hamza, l’article devant les lettres solaires.',
    color: 'var(--teal)',
    links: [
      { label: 'La hamza et ses supports', href: chapterHref(LIRE, 5) },
      { label: 'Solaires et lunaires', href: chapterHref(LIRE, 7) },
    ],
    books: [],
  },
  {
    id: 'tajwid',
    chapters: { course: LIRE, numbers: [] },
    glyph: 'ق',
    step: 'plus',
    label: 'Tajwîd',
    ar: 'التَّجْوِيد',
    text: 'Bien réciter : points d’articulation, allongements, règles du nûn et du mîm.',
    color: 'var(--garden)',
    links: [],
    books: ['01-coran-et-tajwid/apprendre-a-reciter-correctement-le-coran', '01-coran-et-tajwid/tajwid-simplifie-pour-petits-et-grands'],
  },
  {
    id: 'coran',
    chapters: { course: PARLER, numbers: [17, 55] },
    glyph: 'ح',
    step: 6,
    label: 'Invocations et Coran',
    ar: 'القُرْآن',
    text: 'Comprendre ce que l’on récite, et les invocations de la journée.',
    color: 'var(--sun)',
    links: [parler(17, 'Dialogue : la prière')],
    books: ['01-coran-et-tajwid/explication-du-coran-juzz-amma', '07-autres/les-invocations-pour-petits-et-grands', '07-autres/les-invocations-dans-toutes-circonstances'],
  },
]

/** Un axe dont le cours est fermé perd ses liens et son avancement ; il annonce le manuel avec ceux qui viendront. */
export const axes = AXES.map((axis): Axis => {
  const { course } = axis.chapters
  if (isOpen(courseHref(course))) {
    const open = titles(course).map(({ n }) => n)
    return { ...axis, chapters: { course, numbers: axis.chapters.numbers.filter((n) => open.includes(n)) }, links: axis.links.filter(({ href }) => isOpen(href)) }
  }
  const own = books.filter(({ id }) => id.endsWith(`/${course}`)).map(({ id }) => id)
  return { ...axis, chapters: { course, numbers: [] }, links: axis.links.filter(({ href }) => isOpen(href)), books: [...own, ...axis.books] }
})

/** Manuels de l'axe : ceux dont le cours est ouvert deviennent des liens, les autres restent « Bientôt ». */
export function axisBooks(axis: Axis): { ready: { book: Book; course: Course }[]; soon: Book[] } {
  const list = axis.books.map((id) => books.find((book) => book.id === id)).filter((book): book is Book => book !== undefined)
  return {
    ready: list.flatMap((book) => {
      const course = courseOf(book)
      return course ? [{ book, course }] : []
    }),
    soon: list.filter((book) => !courseOf(book)),
  }
}

/** Chapitres terminés de l'axe, d'après la progression gardée dans ce navigateur. */
export function axisProgress(store: Store, axis: Axis) {
  const { course: slug, numbers } = axis.chapters
  const course = courses.find((item) => item.slug === slug)
  const done = course ? progressOf(store, course).done : new Set<number>()
  const count = numbers.filter((n) => done.has(n)).length
  return { count, total: numbers.length, percent: numbers.length ? (count / numbers.length) * 100 : 0 }
}

// ---------- Freins, repères et compétences ----------

/** Un cours dont le site n'ouvre encore que les premiers chapitres. */
const partial = (slug: string) => courses.some((course) => course.slug === slug && course.total !== undefined)

type Scope = 'accueil' | typeof LIRE | typeof PARLER
export const scopeOf = (course: string): Scope => (course === PARLER ? PARLER : LIRE)

export const RIBBON: Record<Scope, string[]> = {
  accueil: ['Pour adultes', 'Accès libre et gratuit', 'Aucun prérequis pour lire', 'Vocalisation progressive', 'Écoute et ateliers', 'Progression sans compte'],
  [LIRE]: ['Cours pour adultes', 'Accès libre et gratuit', 'Aucun prérequis', `28 lettres, ${titles(LIRE).length} portes`, 'Écoute et écriture guidée', 'Progression sans compte'],
  [PARLER]: ['Accès libre et gratuit', 'Prérequis : lire avec les voyelles', ...(partial(PARLER) ? [] : ['12 dialogues']), 'Vocalisation progressive', 'Écoute et mini-exercices'],
}

export interface Hurdle {
  icon: 'temps' | 'voix' | 'repere' | 'oubli'
  title: string
  text: string
  link: { label: string; href: string }
}
const HURDLES: Record<'temps' | 'voyelles' | 'gorge' | 'perdu' | 'oubli' | 'regles' | 'muet', Hurdle> = {
  temps: { icon: 'temps', title: 'Je n’ai pas le temps', text: 'Un chapitre se découpe en quatre étapes courtes. Fais-en une, puis reprends où tu t’es arrêté.', link: { label: 'Un défi de six questions au plus', href: chapterHref(LIRE, 1, 'jeu') } },
  voyelles: { icon: 'voix', title: 'Je confonds « ba » et « bâ »', text: 'Un temps ou deux temps : les deux sons se comparent côte à côte, pour chaque lettre.', link: { label: 'Comparer à la porte 1', href: chapterHref(LIRE, 1, 'atelier') } },
  gorge: { icon: 'voix', title: 'Certains sons m’échappent', text: 'Chaque lettre dit où elle se prononce, et se compare à celle qui lui ressemble.', link: { label: 'ḥâʾ et khâʾ, porte 4', href: chapterHref(LIRE, 4, 'atelier') } },
  perdu: { icon: 'repere', title: 'Je ne sais plus où j’en suis', text: 'Six marches dans l’ordre, et ta progression affichée sur chacune.', link: { label: 'Voir le parcours', href: '#chemins' } },
  oubli: { icon: 'oubli', title: 'J’oublie d’une fois sur l’autre', text: 'Chaque défi reprend une lettre d’une porte passée, et tu peux refaire tes erreurs.', link: { label: 'Réviser avec la porte 2', href: chapterHref(LIRE, 2, 'jeu') } },
  regles: { icon: 'repere', title: 'Les règles me découragent', text: 'Une règle par leçon, une fiche récap, puis un exercice corrigé tout de suite.', link: { label: 'Commencer par « ceci est… »', href: chapterHref(PARLER, 2) } },
  muet: { icon: 'voix', title: 'Je comprends, mais je ne parle pas', text: 'Les dialogues se répètent à voix haute, phrase par phrase, puis en chaîne.', link: { label: 'Répéter le premier dialogue', href: chapterHref(PARLER, 10, 'atelier') } },
}
const HURDLES_OF: Record<Scope, Hurdle[]> = {
  accueil: [HURDLES.temps, HURDLES.voyelles, HURDLES.perdu, HURDLES.oubli],
  [LIRE]: [HURDLES.voyelles, HURDLES.gorge, HURDLES.oubli],
  [PARLER]: [HURDLES.regles, HURDLES.muet, { ...HURDLES.temps, link: { label: 'Un dialogue court : la famille', href: chapterHref(PARLER, 14) } }],
}

/** Un conseil qui mène à un chapitre fermé attend son ouverture. */
export const hurdlesOf = Object.fromEntries(Object.entries(HURDLES_OF).map(([scope, list]) => [scope, list.filter(({ link }) => isOpen(link.href))])) as Record<Scope, Hurdle[]>

export interface SkillFamily {
  title: string
  color: string
  skills: { text: string; label: string; href: string }[]
}
const SKILLS: SkillFamily[] = [
  {
    title: 'Lire et comprendre',
    color: 'var(--teal)',
    skills: [
      { text: 'Reconnaître une lettre à toutes ses places dans un mot', label: 'Porte 1', href: chapterHref(LIRE, 1) },
      { text: 'Tenir une voyelle longue deux temps', label: 'Porte 1', href: chapterHref(LIRE, 1, 'atelier') },
      { text: 'Lire des mots entiers à voix haute', label: 'Porte 10', href: chapterHref(LIRE, 10) },
      { text: 'Repérer qui fait quoi grâce à la fin des mots', label: 'Chapitre 4', href: chapterHref(PARLER, 4) },
    ],
  },
  {
    title: 'Parler et s’exprimer',
    color: 'var(--mango)',
    skills: [
      { text: 'Saluer et te présenter', label: 'Chapitre 10', href: chapterHref(PARLER, 10) },
      { text: 'Parler de ta famille et de ton logement', label: 'Chapitre 14', href: chapterHref(PARLER, 14) },
      { text: 'Raconter une journée ordinaire', label: 'Chapitre 30', href: chapterHref(PARLER, 30) },
    ],
  },
  {
    title: 'Progresser et transmettre',
    color: 'var(--garden)',
    skills: [
      { text: 'Lire avec moins de voyelles, puis sans', label: 'Réglage « Voyelles »', href: chapterHref(PARLER, 1, 'lecon') },
      { text: 'Écrire chaque lettre en suivant le modèle', label: 'Porte 2', href: chapterHref(LIRE, 2, 'atelier') },
    ],
  },
]

/** Seulement ce que les cours ouverts apprennent. */
export const skills = SKILLS.map((family): SkillFamily => ({ ...family, skills: family.skills.filter(({ href }) => isOpen(href)) }))

// ---------- Par où commencer ? ----------

export type Level = 'debutant' | 'lettres' | 'voyelles' | 'courant'
export type Goal = 'lire' | 'parler' | 'coran' | 'jouer'
export interface Answers {
  level: Level
  goal: Goal
}
export interface Stop {
  title: string
  why: string
  /** Absent si le cours n'est pas encore ouvert. */
  href?: string
}

const porte = (n: number, title: string, why: string, section?: 'atelier' | 'jeu'): Stop => ({ title, why, href: chapterHref(LIRE, n, section) })
const chapitre = (n: number, title: string, why: string): Stop => ({ title, why, href: chapterHref(PARLER, n) })
const TAJWID: Stop = { title: 'Le cours de tajwîd', why: 'Il est encore en relecture : il s’ouvrira ici dès qu’il sera validé.' }

const PARLER_SOON: Stop = { title: 'Pour enfin parler et comprendre l’arabe', why: 'Ses sons sont en cours d’enregistrement : il s’ouvrira ici dès qu’ils seront prêts.' }

/** Le cours s'ouvre peu à peu : en attendant le chapitre visé, l'histoire se lit depuis son début. */
const PARLER_DEBUT = chapitre(1, 'Un an à Médine, chapitre 1 : le départ', 'L’histoire commence ici. Les chapitres suivants s’ouvrent peu à peu.')

/** Un point d'entrée, puis la suite conseillée, dans l'ordre. Ce qui mène à un cours fermé tient en une ligne, « Bientôt ». */
export function recommend(answers: Answers): Stop[] {
  const stops = plan(answers).map((stop) => (stop.href && !isOpen(stop.href) ? (partial(PARLER) ? PARLER_DEBUT : PARLER_SOON) : stop))
  const open = stops.filter((stop, i) => stops.findIndex((other) => other === stop || (stop.href !== undefined && other.href === stop.href)) === i)
  return open[0]?.href ? open : [porte(10, 'Porte 10 : la grande lecture', 'En attendant la suite : des mots entiers à lire à voix haute.'), ...open]
}

function plan({ level, goal }: Answers): Stop[] {
  if (level === 'debutant') {
    const start =
      goal === 'jouer'
        ? [porte(1, 'Le mini-jeu du bâʾ', 'Toucher une lettre, entendre son nom et ses voyelles : on apprend en jouant.', 'atelier'), porte(1, 'Le premier défi', 'Trois étoiles à gagner, avec la correction tout de suite.', 'jeu')]
        : [porte(1, 'Porte 1 : la lettre bâʾ', 'Les voyelles courtes, longues et le tanwîn : trois règles qui servent pour toutes les lettres.')]
    return [
      ...start,
      porte(2, 'Porte 2 : tâʾ, dâl et râʾ', 'Les mêmes règles sur trois nouvelles lettres.'),
      ...(goal === 'parler' ? [chapitre(10, 'Dialogue 1 : salutations', `Une fois les ${inWords(titles(LIRE).length)} portes ouvertes, tes premières phrases.`)] : goal === 'coran' ? [TAJWID] : []),
    ]
  }
  if (level === 'lettres') {
    return [
      porte(1, 'Le défi de la porte 1', 'Un test rapide : avec 2 ou 3 étoiles, passe à la suite.', 'jeu'),
      porte(4, 'Porte 4 : mîm, ḥâʾ et khâʾ', 'Des sons que le français n’a pas, à bien distinguer.'),
      porte(10, 'Porte 10 : la grande lecture', 'Pour lire des mots entiers à voix haute.'),
      ...(goal === 'coran' ? [TAJWID] : []),
    ]
  }
  if (goal === 'coran') {
    return [
      porte(9, 'Porte 9 : dhâl, ṣâd, ḍâd et ẓâʾ', 'Les lettres emphatiques, base d’une récitation juste.'),
      chapitre(17, 'Dialogue 3 : la prière', 'Le vocabulaire de la prière, en situation.'),
      TAJWID,
    ]
  }
  if (goal === 'jouer') {
    return [porte(10, 'Le défi de la grande lecture', 'Des mots entiers à reconnaître.', 'jeu'), chapitre(14, 'Dialogue 2 : la famille', 'Des mots de tous les jours, à écouter et à répéter.')]
  }
  if (goal === 'lire') {
    return [
      ...(level === 'voyelles' ? [porte(10, 'Porte 10 : la grande lecture', 'Pour vérifier que la lecture vocalisée est solide.')] : []),
      chapitre(1, 'Pour enfin parler, chapitre 1', 'Le but de ce cours : lire sans les voyelles. Baisse leur densité au fil des chapitres.'),
      chapitre(4, 'Cours 3 : la phrase nominale', 'Comprendre la phrase aide à deviner les voyelles.'),
    ]
  }
  return level === 'courant'
    ? [chapitre(10, 'Dialogue 1 : salutations', 'Parler tout de suite, avec un échange simple.'), chapitre(28, 'Cours 12 : la phrase verbale', 'Pour raconter ce que l’on fait.'), chapitre(1, 'L’introduction du cours', 'La méthode et l’idée des terminaisons, si tu veux tout reprendre dans l’ordre.')]
    : [chapitre(1, 'Pour enfin parler, chapitre 1', 'La méthode, et pourquoi la fin des mots change le sens.'), chapitre(2, 'Cours 1 : hâdhâ, mâ et man', '« Ceci est… », « Qu’est-ce que… ? » : tes premières phrases.'), chapitre(10, 'Dialogue 1 : salutations', 'Un premier échange complet à apprendre par cœur.')]
}

const addressKey = (value: string) => value.replace(/-et-/g, '-').replace(/[^a-z0-9]/g, '')
/** Retrouve un cours malgré une ancienne graphie de l'adresse (`lire-larabe`, `…-parler-et-comprendre-…`). */
export const resolveCourse = (slug: string): Course | undefined => courses.find((course) => course.slug === slug) ?? courses.find((course) => addressKey(course.slug) === addressKey(slug))
/** Le manuel dont c'est l'adresse, que son cours soit ouvert ou non. */
export const resolveBook = (slug: string): Book | undefined => books.find(({ id }) => addressKey(id.split('/')[1]!) === addressKey(slug))
