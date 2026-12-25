/**
 * Page d'écoute locale : entendre chaque piste, la valider ou la renvoyer à refaire.
 *
 *   npm run listen      puis http://127.0.0.1:4180
 *
 * Les avis s'écrivent aussitôt dans `public/audio/manifest.json`. `/test` compare les prises déposées dans `essai/humain/` à la
 * voix du site, `/test#extraits` à des extraits de vidéos, et `/test#parler` à ceux du second cours, chapitre par chapitre : « Garder »
 * y copie un extrait sans son numéro, dans le même dossier.
 * Rien n'est publié : ce serveur ne répond qu'à cet ordinateur.
 */
import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { join } from 'node:path'
import { fileOf, PRIORITIES, readBook, ROOT, saveBook, STATUS } from './audio-book.mjs'
import { audioOf, keepCut, prepareTakes, scan, scanChapter, scanClips } from './compare.mjs'

const PORT = Number(process.env.PORT ?? 4180)
const HOST = `127.0.0.1:${PORT}`
const PAGE = join(ROOT, 'scripts/listen.html')
const COMPARE = join(ROOT, 'scripts/compare.html')
const FONT = join(ROOT, 'node_modules/@fontsource/amiri/files/amiri-arabic-400-normal.woff2')

prepareTakes(readBook())

/** Le navigateur ne peut avancer dans un son que si le serveur en rend des morceaux. */
function sendSound(request, response, wav) {
  const [part, from = 0, to] = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? '') ?? []
  const start = Number(from)
  const end = Math.min(to ? Number(to) : Infinity, wav.length - 1)
  if (start > end) return response.writeHead(416, { 'Content-Range': `bytes */${wav.length}` }).end()
  const headers = { 'Content-Type': 'audio/wav', 'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 }
  if (part) headers['Content-Range'] = `bytes ${start}-${end}/${wav.length}`
  response.writeHead(part ? 206 : 200, headers).end(wav.subarray(start, end + 1))
}

async function answer(request, response) {
  const send = (status, type, body) => response.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(body)
  // Des prises de voix personnelles passent ici : seul ce serveur, sous son vrai nom, les rend.
  if (![HOST, `localhost:${PORT}`].includes(request.headers.host)) return send(403, 'text/plain; charset=utf-8', 'adresse inattendue')
  const { pathname, searchParams } = new URL(request.url, `http://${HOST}`)
  if (request.method === 'GET') {
    if (pathname === '/') return send(200, 'text/html; charset=utf-8', readFileSync(PAGE))
    if (pathname === '/test') return send(200, 'text/html; charset=utf-8', readFileSync(COMPARE))
    if (pathname === '/test/sounds') {
      const { items, unknown } = await scan(readBook())
      return send(200, 'application/json', JSON.stringify({ unknown, items: items.map((item) => ({ ...item, sounds: item.sounds.map(({ wav, ...sound }) => sound) })) }))
    }
    if (pathname === '/test/parler') {
      const { items, ...rest } = await scanChapter(readBook(), Number(searchParams.get('chapitre')) || 1)
      return send(200, 'application/json', JSON.stringify({ ...rest, items: items.map((item) => ({ ...item, sounds: item.sounds.map(({ wav, ...sound }) => sound) })) }))
    }
    if (pathname === '/test/clips') return send(200, 'application/json', JSON.stringify(scanClips(readBook())))
    if (pathname.startsWith('/test/audio/')) {
      const wav = await audioOf(decodeURIComponent(pathname.slice('/test/audio/'.length)))
      return wav ? sendSound(request, response, wav) : send(404, 'text/plain', 'introuvable')
    }
    if (pathname === '/amiri.woff2') return send(200, 'font/woff2', readFileSync(FONT))
    if (pathname === '/book') return send(200, 'application/json', JSON.stringify({ ...readBook(), priorities: PRIORITIES, status: STATUS }))
    // Seules les pistes du registre sont servies : aucun autre chemin du disque.
    const path = pathname.replace(/^\/audio\//, '')
    if (pathname.startsWith('/audio/') && Object.hasOwn(readBook().tracks, path) && existsSync(fileOf(path))) return send(200, 'audio/mpeg', readFileSync(fileOf(path)))
  }
  // Une autre page ouverte dans le navigateur ne doit pas pouvoir donner d'avis.
  if (request.method === 'POST' && ['/track', '/test/keep'].includes(pathname) && [`http://${HOST}`, `http://localhost:${PORT}`].includes(request.headers.origin)) {
    let text = ''
    for await (const chunk of request) if ((text += chunk).length > 5000) return send(413, 'text/plain', 'trop long')
    if (pathname === '/test/keep') {
      const { file, keep } = JSON.parse(text)
      const refusal = keepCut(readBook(), file, keep === true)
      return send(refusal ? 409 : 200, 'text/plain; charset=utf-8', refusal ?? 'fait')
    }
    const { path, status, note } = JSON.parse(text)
    const book = readBook()
    const track = Object.hasOwn(book.tracks, path) && book.tracks[path]
    if (!track?.voice || !Object.values(STATUS).includes(status)) return send(400, 'text/plain', 'piste ou avis inconnu')
    track.status = status
    delete track.note
    if (typeof note === 'string' && note.trim()) track.note = note.trim().slice(0, 300)
    saveBook(book)
    return send(200, 'application/json', JSON.stringify(track))
  }
  send(404, 'text/plain', 'introuvable')
}

const server = createServer((request, response) =>
  answer(request, response).catch((error) => {
    console.error(error)
    if (!response.headersSent) response.writeHead(500)
    response.end()
  }),
)
server.on('error', (error) => {
  if (error.code !== 'EADDRINUSE') throw error
  console.log(`Le port ${PORT} est déjà pris. Si c'est par la page d'écoute, elle est prête : http://${HOST}`)
})
server.listen(PORT, '127.0.0.1', () => console.log(`Page d'écoute : http://${HOST} (Ctrl+C pour arrêter)`))
