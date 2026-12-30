/**
 * Contrôle des portes de « Lire l'arabe » :
 *
 *   npm run doors
 *
 * Rend l'atelier de chaque porte et de chaque lettre comme le site le ferait, puis vérifie qu'il ne manque rien :
 * 3 voyelles courtes, 3 longues, 3 tanwîn, 4 formes, écriture guidée et mots. Compare aussi nos syllabes à celles
 * de la source validée. Une porte qui n'existe que comme livre (depuis la onzième) n'a pas d'atelier : on rend son livre et sa leçon.
 * Le build s'arrête (code 1) si une porte est incomplète.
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
  const { courses, loadChapter } = await load('/src/data/courses.ts')
  const { allDoors, loadDoorStory, wordsOf } = await load('/src/data/portes.ts')
  const { kindOf, axes, recommend, hurdlesOf, skills } = await load('/src/data/paths.ts')
  const { parseRoute, courseHref, chapterHref } = await load('/src/lib/route.ts')
  const { resolveCourse } = await load('/src/data/paths.ts')

  const MARK = /[\u064B-\u0652\u0670]/
  const expected = { courte: ['a', 'i', 'u'], longue: ['aa', 'ii', 'uu'], tanwin: ['an', 'in', 'un'], formes: ['isolee', 'debut', 'milieu', 'fin'] }

  const lire = courses.find((course) => course.slug === 'lire-l-arabe')
  for (const { n } of lire.chapters) if (!allDoors.some((door) => door.n === n)) problems.push(`porte ${n} : absente du site`)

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

  // Sans ancienne leçon, tout ce que la porte montre vient de son livre : l'onglet « La leçon » aussi.
  for (const { n, name, word } of allDoors.filter((door) => !door.adventure)) {
    const missing = []
    const [{ default: Porte }, story, chapter] = await Promise.all([load('/src/components/porte/Porte.tsx'), loadDoorStory(n), loadChapter(lire.slug, n)])
    const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/[\u00A0\u200D]/g, (space) => (space === '\u200D' ? '' : ' '))
    const [book, lesson] = [undefined, 'lecon'].map((section) => plain(renderToStaticMarkup(createElement(Porte, { course: lire, chapter, story, section }))))
    if (!name || !word?.ar || !word.tr || !word.fr) missing.push('nom ou mot magique, dans index.json')
    if (!lire.chapters.some((other) => other.n === n && other.title === name)) missing.push('absente du sommaire')
    if (!book.includes(name)) missing.push('couverture')
    const words = new Set(wordsOf(story).map(({ ar }) => ar))
    for (const page of [story.before, ...story.letters].filter(Boolean)) {
      if (!page.text.length || !page.words.length || !page.practice.rounds?.length) missing.push(`${page.title} : récit, mots ou exercice`)
    }
    // Une dictée tient en cinq phrases : on les écrit toutes.
    const least = story.dictation ? 5 : 6
    if (story.photos.items.length < least) missing.push(`${story.photos.items.length} phrases (${least} attendues)`)
    if (story.challenge.length !== 10) missing.push(`${story.challenge.length} questions au défi (10 attendues)`)
    // La page du Coran : un verset, une sourate, ou plusieurs.
    const surahs = story.letters.filter((page) => 'surah' in page)
    const verses = surahs.length ? surahs.flatMap((page) => [page.basmala, ...page.verses]) : (story.surah?.verses ?? [story.quran.verse])
    if (verses.some(({ recited }) => !recited)) missing.push('verset sans récitation')
    if (!story.lesson.length) missing.push('leçon vide')
    for (const part of story.lesson) {
      if (!part.blocks.length || part.blocks.some((block) => !(block.text ?? block.items?.join(''))?.trim())) missing.push(`leçon, ${part.title} : bloc vide`)
      if (!lesson.includes(part.title.replace(/\*/g, ''))) missing.push(`leçon, ${part.title} : non affichée`)
    }
    // Une phrase s'affiche avec ses signes, deux-points compris.
    const sheets = story.school ? [story.school] : story.kept ? story.kept.pages : story.tale || story.hunt ? story.letters.filter((page) => 'moment' in page) : []
    const read = sheets.length ? sheets.flatMap(({ lines }) => lines.map(({ words, tr }) => ({ ar: words.map(({ text, mark = '' }) => text + mark).join(' '), tr }))) : story.page ? story.photos.items : []
    for (const { ar, tr } of read) {
      if (!lesson.includes(ar)) missing.push(`leçon : phrase non affichée, ${tr}`)
      if ((story.hunt || story.aide) && lesson.includes(tr)) missing.push(`leçon : lettres françaises encore là, ${tr}`)
    }
    rows.push({ Porte: n, Nom: name, Atelier: 'livre', Lettres: story.letters.filter((page) => 'letter' in page).length, Mots: words.size, État: missing.length ? 'INCOMPLET' : 'complet' })
    problems.push(...missing.map((text) => `porte ${n} : ${text}`))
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
  for (const level of ['debutant', 'lettres', 'voyelles', 'courant'])
      for (const goal of ['lire', 'parler', 'coran', 'jouer']) {
        const stops = recommend({ level, goal })
        if (!stops[0]?.href) problems.push(`orientation ${level}/${goal} : pas de point d’entrée`)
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
