/**
 * Contrôle des portes de « Lire l'arabe » :
 *
 *   npm run doors
 *
 * Rend l'atelier de chaque porte et de chaque lettre comme le site le ferait, puis vérifie qu'il ne manque rien :
 * 3 voyelles courtes, 3 longues, 3 tanwîn, 4 formes, écriture guidée et mots. Compare aussi nos syllabes à celles
 * de la source validée. Le build s'arrête (code 1) si une porte est incomplète.
 */
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
// progress.ts lit le navigateur dès son chargement ; Node avertit alors que localStorage n'existe pas.
process.removeAllListeners('warning')
globalThis.addEventListener ??= () => {}
globalThis.removeEventListener ??= () => {}

const server = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, ws: false, watch: null }, appType: 'custom', optimizeDeps: { noDiscovery: true } })
const problems = []
const rows = []
try {
  const load = (path) => server.ssrLoadModule(path)
  const [{ createElement }, { renderToStaticMarkup }] = await Promise.all([import('react'), import('react-dom/server')])
  const { Workshop, LetterLab } = await load('/src/components/Workshop.tsx')
  const { allAdventures, workshopKind, doorName } = await load('/src/data/adventures.ts')
  const { syllablesOf, PHONETICS } = await load('/src/data/letters.ts')
  const { courses } = await load('/src/data/courses.ts')
  const { kindOf, axes, recommend, hurdlesOf, skills } = await load('/src/data/paths.ts')
  const { parseRoute, courseHref, chapterHref } = await load('/src/lib/route.ts')
  const { resolveCourse } = await load('/src/data/paths.ts')

  const MARK = /[\u064B-\u0652\u0670]/
  const expected = { courte: ['a', 'i', 'u'], longue: ['aa', 'ii', 'uu'], tanwin: ['an', 'in', 'un'], formes: ['isolee', 'debut', 'milieu', 'fin'] }

  const chapters = courses.find((course) => course.slug === 'lire-l-arabe').chapters
  for (const { n } of chapters) if (!allAdventures.some((door) => door.n === n)) problems.push(`porte ${n} : absente du site`)

  for (const door of allAdventures) {
    const missing = []
    const html = renderToStaticMarkup(createElement(Workshop, { adventure: door }))
    if (!html.includes('id="atelier"')) missing.push('atelier masqué')
    const count = { courte: 0, longue: 0, tanwin: 0, formes: 0, mots: 0 }
    let checked = 0
    if (workshopKind(door) === 'lecture') {
      count.mots = door.reading.length
      if (door.reading.length < 6) missing.push(`${door.reading.length} mots à lire (6 attendus)`)
      for (const word of door.reading) if (!html.includes(word.ar)) missing.push(`mot non affiché : ${word.tr}`)
    }
    for (const letter of door.letters) {
      if (!PHONETICS[letter.ar]) missing.push(`${letter.tr} : point d’articulation`)
      const lab = renderToStaticMarkup(createElement(LetterLab, { letter, seen: new Set(), onTouch() {} }))
      const parts = Object.fromEntries(lab.split('data-group="').slice(1).map((part) => [part.slice(0, part.indexOf('"')), [...part.matchAll(/data-card="([^"]*)"/g)].map((match) => match[1])]))
      for (const [group, cards] of Object.entries(expected)) {
        const absent = cards.filter((card) => !parts[group]?.includes(card))
        count[group] += cards.length - absent.length
        if (absent.length) missing.push(`${letter.tr} : ${group} ${absent.join(', ')}`)
      }
      if (!('ecriture' in parts)) missing.push(`${letter.tr} : écriture guidée`)
      count.mots += parts.mots?.length ?? 0
      if (!parts.mots?.length) missing.push(`${letter.tr} : aucun mot`)
      for (const word of letter.words) if (!MARK.test(word.ar)) missing.push(`${letter.tr} : mot sans voyelles ${word.ar}`)
      // Nos syllabes contre celles du manuel validé.
      const ours = new Map(syllablesOf(letter).map((syllable) => [syllable.tr, syllable.ar.normalize('NFC')]))
      for (const { ar, tr } of letter.validated) {
        const mine = ours.get(tr)
        if (mine === undefined) continue
        checked++
        if (mine !== ar.normalize('NFC')) missing.push(`${letter.tr} : ${tr} s’écrit ${ar} dans la source, ${mine} ici`)
      }
    }
    rows.push({ Porte: door.n, Nom: doorName(door), Atelier: workshopKind(door), Lettres: door.letters.length, Courtes: count.courte, Longues: count.longue, Tanwîn: count.tanwin, Formes: count.formes, Mots: count.mots, 'Vérif. source': checked, État: missing.length ? 'INCOMPLET' : 'complet' })
    problems.push(...missing.map((text) => `porte ${door.n} : ${text}`))
  }

  // Liens : toute adresse proposée par les axes, l'orientation et les index mène à un chapitre qui existe.
  const reaches = (href) => {
    const route = parseRoute(href)
    if (route.page !== 'course' && route.page !== 'chapter') return false
    const course = resolveCourse(route.course)
    return course !== undefined && (route.page === 'course' || course.chapters.some((chapter) => chapter.n === route.chapter))
  }
  const hrefs = new Set(axes.flatMap((axis) => axis.links.map((link) => link.href)))
  // Les freins d'un cours fermé ne s'affichent nulle part.
  const shown = Object.entries(hurdlesOf).flatMap(([scope, list]) => (scope === 'accueil' || courses.some((course) => course.slug === scope) ? list : []))
  for (const hurdle of shown) if (hurdle.link.href.startsWith('#/')) hrefs.add(hurdle.link.href)
  skills.forEach((family) => family.skills.forEach((skill) => hrefs.add(skill.href)))
  for (const who of ['moi', 'enfant'])
    for (const level of ['debutant', 'lettres', 'voyelles', 'courant'])
      for (const goal of ['lire', 'parler', 'coran', 'jouer']) {
        const stops = recommend({ who, level, goal })
        if (!stops[0]?.href) problems.push(`orientation ${who}/${level}/${goal} : pas de point d’entrée`)
        stops.forEach((stop) => stop.href && hrefs.add(stop.href))
      }
  for (const course of courses) {
    hrefs.add(courseHref(course.slug))
    course.chapters.forEach((chapter) => ['', 'lecon', 'atelier', 'jeu'].forEach((part) => hrefs.add(chapterHref(course.slug, chapter.n, part || undefined))))
    if (course.chapters.some((chapter) => !kindOf(chapter.title))) problems.push(`${course.slug} : chapitre sans type`)
  }
  for (const href of hrefs) if (!reaches(href)) problems.push(`lien mort : ${href}`)
  console.table(Object.fromEntries(rows.map(({ Porte, ...row }) => [Porte, row])))
  console.log(`${hrefs.size} liens de cours vérifiés.`)
} finally {
  await server.close()
}

if (problems.length) {
  console.error(`\n${problems.length} problème(s) :\n  ${problems.join('\n  ')}`)
  process.exit(1)
}
console.log('Portes : toutes complètes.')
