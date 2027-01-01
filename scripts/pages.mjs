/**
 * Pages lisibles sans ouvrir l'application, écrites dans `dist/` après `vite build` : le programme de « Lire l'arabe » et une page par porte,
 * avec `sitemap.xml` et `robots.txt`. L'application n'a qu'une adresse (le reste suit un `#`) : un moteur de recherche n'y voit qu'une page.
 * Tout vient des portes elles-mêmes (`src/data/portes/`) : rien à tenir à jour ici.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createServer } from 'vite'
import { ROOT } from './audio-book.mjs'

const SITE = 'https://subuluna.fr'
const COURSE = '/lire-l-arabe/'
const DIST = join(ROOT, 'dist')
const esc = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
/** Autant d'objectifs entiers qu'en affiche un moteur de recherche. */
const summed = (start, goals, max = 160) => `${goals.reduce((text, goal, i) => (i && `${text} ; ${goal}.`.length > max ? text : `${text}${i ? ' ; ' : ''}${goal}`), start)}.`
const arabic = (text) => esc(text).replace(/[\u0600-\u06FF][\u0600-\u06FF\s]*[\u0600-\u06FF]|[\u0600-\u06FF]/g, '<span lang="ar" dir="rtl">$&</span>')

const server = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, ws: false, watch: null }, appType: 'custom', optimizeDeps: { noDiscovery: true } })
let doors
try {
  const { doorBook } = await server.ssrLoadModule('virtual:courses')
  const { loadDoorStory } = await server.ssrLoadModule('/src/data/portes.ts')
  const { allAdventures } = await server.ssrLoadModule('/src/data/adventures.ts')
  /** Les lettres nouvelles de la porte, d'après ses données. */
  const lettersOf = (n) => allAdventures.find((door) => door.n === n)?.letters.map((letter) => letter.ar ?? letter.char ?? letter.glyph).filter(Boolean) ?? []
  doors = await Promise.all(doorBook.map(async (door) => ({ ...door, letters: lettersOf(door.n), story: await loadDoorStory(door.n) })))
} finally {
  await server.close()
}

/** Les mots d'une porte : arabe, prononciation et sens, une fois chacun. Les versets n'ont pas d'image et n'y sont pas. */
function wordsOf(value, found = new Map()) {
  if (Array.isArray(value)) value.forEach((item) => wordsOf(item, found))
  else if (value && typeof value === 'object' && !value.recited) {
    if (value.image && value.ar && value.tr && value.fr && !/\s/.test(value.ar) && !found.has(value.ar)) found.set(value.ar, value)
    Object.values(value).forEach((item) => wordsOf(item, found))
  }
  return found
}
const seen = new Set()
for (const door of doors) {
  const words = [...wordsOf(door.story).values()]
  door.words = words.filter(({ ar }) => !seen.has(ar)).slice(0, 24)
  words.forEach(({ ar }) => seen.add(ar))
  door.url = `${COURSE}porte-${door.n}/`
}

const assets = readdirSync(join(DIST, 'assets'))
const font = (start) => `/assets/${assets.find((file) => file.startsWith(start) && file.endsWith('.woff2'))}`
const STYLE = `@font-face{font-family:Amiri;src:url(${font('amiri-arabic-400-normal')}) format("woff2");font-display:swap;unicode-range:U+600-6FF}
@font-face{font-family:Nunito;src:url(${font('nunito-latin-wght-normal')}) format("woff2");font-weight:200 1000;font-display:swap;unicode-range:U+0-FF,U+152-153,U+2000-206F}
@font-face{font-family:Nunito;src:url(${font('nunito-latin-ext-wght-normal')}) format("woff2");font-weight:200 1000;font-display:swap;unicode-range:U+100-151,U+154-2BA,U+1E00-1E9F}
@font-face{font-family:Fredoka;src:url(${font('fredoka-latin-wght-normal')}) format("woff2");font-weight:300 700;font-display:swap;unicode-range:U+0-FF,U+152-153,U+2000-206F}
:root{--page:#fff8ee;--card:#fff;--ink:#2b2118;--muted:#6e5d4c;--line:#ead8bd;--teal:#0b7a79}
@media (prefers-color-scheme:dark){:root{--page:#17130f;--card:#231d17;--ink:#f6ecdd;--muted:#c9b8a2;--line:#46392c;--teal:#5fd0cf}}
*{box-sizing:border-box}body{margin:0;background:var(--page);color:var(--ink);font:18px/1.65 Nunito,system-ui,sans-serif}
main,header,footer{max-width:46rem;margin:auto;padding:1.25rem}header{display:flex;align-items:center;gap:.75rem}header img{height:3rem;width:auto}
h1,h2{font-family:Fredoka,Nunito,sans-serif;line-height:1.2}h1{font-size:2.1rem;margin:.5rem 0 1rem}h2{font-size:1.4rem;margin:2.25rem 0 .75rem}
a{color:var(--teal)}nav{color:var(--muted);font-size:.95rem}[lang=ar]{font-family:Amiri,serif;font-size:1.35em;line-height:1.7}
.go{display:inline-block;margin:.75rem 0;padding:.75rem 1.4rem;border-radius:99px;background:#0b7a79;color:#fff;font-weight:700;text-decoration:none}
table{width:100%;border-collapse:collapse;background:var(--card);border:2px solid var(--line)}th,td{padding:.4rem .8rem;text-align:left;border-top:1px solid var(--line)}
ol.doors{list-style:none;padding:0}ol.doors li{background:var(--card);border:2px solid var(--line);border-radius:1rem;padding:1rem 1.2rem;margin:.8rem 0}ol.doors p{margin:.3rem 0 0}
.next{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;margin-top:2.5rem}footer{color:var(--muted);font-size:.95rem;border-top:2px solid var(--line);margin-top:2rem}`

const RESEAUX = JSON.parse(readFileSync(new URL('../src/data/reseaux.json', import.meta.url), 'utf8'))
const WHO = { '@type': 'Organization', name: 'Subuluna', url: `${SITE}/`, logo: `${SITE}/icon-192.png`, sameAs: RESEAUX.map(({ url }) => url) }
const trail = (...steps) => ({ '@type': 'BreadcrumbList', itemListElement: steps.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })) })

function page(url, { title, description, data, body }) {
  const graph = JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replaceAll('<', '\\u003c')
  mkdirSync(join(DIST, url), { recursive: true })
  writeFileSync(join(DIST, url, 'index.html'), `<!doctype html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#FFF8EE">
<meta name="color-scheme" content="light dark">
<link rel="canonical" href="${SITE}${url}">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Subuluna">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}/partage.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${graph}</script>
<style>${STYLE}</style>
</head>
<body>
<header><a href="/"><img src="/icon-192.png" alt="Subuluna, accueil" width="48" height="48"></a><nav aria-label="Fil d’Ariane"><a href="/">Accueil</a> › ${url === COURSE ? 'Lire l’arabe' : `<a href="${COURSE}">Lire l’arabe</a>`}</nav></header>
<main>
${body}
</main>
<footer><a href="/">Subuluna</a> : des cours gratuits, sans compte ni publicité. <a href="/#/contact">Nous contacter</a> · <a href="/#/mentions-legales">Mentions légales</a><br>Nous suivre : ${RESEAUX.map(({ name, url }) => `<a href="${url}" rel="me">${name}</a>`).join(', ')}</footer>
</body>
</html>
`)
}

const about = 'Apprendre à lire l’arabe à l’âge adulte, gratuitement : seize portes, de la première lettre aux petites sourates, à lire, à écouter et à écrire.'
page(COURSE, {
  title: 'Apprendre à lire l’arabe gratuitement, en seize portes | Subuluna',
  description: about,
  data: [
    { '@type': 'Course', '@id': `${SITE}${COURSE}#cours`, name: 'Lire l’arabe', description: about, url: SITE + COURSE, inLanguage: 'fr', teaches: 'Lire et écrire l’alphabet arabe', educationalLevel: 'Débutant', isAccessibleForFree: true, provider: WHO },
    trail(['Accueil', '/'], ['Lire l’arabe', COURSE]),
  ],
  body: `<h1>Apprendre à lire l’arabe, à partir de zéro</h1>
<p>« Lire l’arabe » est un cours gratuit pour adultes francophones, écrit comme un livre. On y suit Yûsuf et Laylâ, qui ne connaissent aucune lettre au départ. Chaque porte apprend quelques lettres ou une règle de lecture, avec des mots à écouter, à lire et à écrire.</p>
<p>Il n’y a pas de compte à créer : la progression reste dans le navigateur.</p>
<a class="go" href="/#/cours/lire-l-arabe/">Commencer le cours</a>
<h2>Le programme, porte par porte</h2>
<ol class="doors">
${doors.map((door) => `<li><a href="${door.url}"><strong>Porte ${door.n} : ${esc(door.title)}</strong></a>${door.subject ? ` (${esc(door.subject)})` : ''}<p>${arabic(door.summary.replaceAll('*', ''))}</p></li>`).join('\n')}
</ol>`,
})

doors.forEach((door, i) => {
  const [before, after] = [doors[i - 1], doors[i + 1]]
  const goals = door.story.cover.goals.map((goal) => goal.replaceAll('*', ''))
  const name = `Porte ${door.n} : ${door.title}`
  const description = summed(`Lire l’arabe, porte ${door.n} : `, goals)
  page(door.url, {
    title: `${door.letters.length ? `${door.letters.length > 1 ? 'Lettres arabes' : 'Lettre arabe'} ${door.letters.join(' ')} : ${door.title}` : `${door.title} : ${door.subject.charAt(0).toLowerCase()}${door.subject.slice(1)}`} | Lire l’arabe, porte ${door.n}`,
    description,
    data: [
      { '@type': 'LearningResource', name, description, url: SITE + door.url, inLanguage: 'fr', isAccessibleForFree: true, isPartOf: { '@id': `${SITE}${COURSE}#cours` }, provider: WHO },
      trail(['Accueil', '/'], ['Lire l’arabe', COURSE], [name, door.url]),
    ],
    body: `<h1>${esc(name)}</h1>
<p>${arabic(door.summary.replaceAll('*', ''))}</p>
<a class="go" href="/#/cours/lire-l-arabe/${door.n}">Ouvrir la porte ${door.n}</a>
<h2>Ce que tu sauras faire</h2>
<ul>${goals.map((goal) => `<li>${arabic(goal)}</li>`).join('')}</ul>
${door.words.length < 3 ? '' : `<h2>Des mots de cette porte</h2>
<table><thead><tr><th scope="col">Arabe</th><th scope="col">Prononciation</th><th scope="col">Sens</th></tr></thead><tbody>
${door.words.map(({ ar, tr, fr }) => `<tr><td lang="ar" dir="rtl">${esc(ar)}</td><td>${esc(tr)}</td><td>${esc(fr)}</td></tr>`).join('\n')}
</tbody></table>`}
<p class="next">${before ? `<a href="${before.url}">← Porte ${before.n} : ${esc(before.title)}</a>` : '<span></span>'}${after ? `<a href="${after.url}">Porte ${after.n} : ${esc(after.title)} →</a>` : ''}</p>`,
  })
})

const urls = ['/', COURSE, ...doors.map(({ url }) => url)]
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${SITE}${url}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`Référencement : ${urls.length} adresses dans sitemap.xml, mots par porte : ${doors.map(({ words }) => words.length).join(' ')}.`)
