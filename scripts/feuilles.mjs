/**
 * Les feuilles d'écriture à imprimer, une par porte : `npm run feuilles` écrit `public/feuilles/porte-01.pdf`, etc.
 * Lettres et mots viennent des portes (`src/data/portes/`) : à relancer quand on y change un mot à écrire.
 * Google Chrome imprime les pages ; il n'est pas sur le serveur qui publie, les PDF sont donc gardés dans le dépôt.
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'vite'
import { ROOT } from './audio-book.mjs'

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const OUT = join(ROOT, 'public/feuilles')
const only = process.argv.slice(2).map(Number)
const esc = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const data = (file, type) => `data:${type};base64,${readFileSync(join(ROOT, file)).toString('base64')}`

const PLACES = { isolee: 'seule', debut: 'au début', milieu: 'au milieu', fin: 'à la fin' }

const face = (family, file, range) => `@font-face{font-family:${family};src:url(${data(`node_modules/${file}`, 'font/woff2')});font-weight:200 1000${range ? `;unicode-range:${range}` : ''}}`
const LATIN = 'U+0-FF,U+152-153,U+2000-206F'
const EXT = 'U+100-151,U+154-2BF,U+1E00-1E9F'
const STYLE = `${face('Amiri', '@fontsource/amiri/files/amiri-arabic-400-normal.woff2')}
${face('Nunito', '@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2', LATIN)}${face('Nunito', '@fontsource-variable/nunito/files/nunito-latin-ext-wght-normal.woff2', EXT)}
${face('Signes', '@fontsource/amiri/files/amiri-latin-ext-400-normal.woff2', 'U+2BE-2BF')}
@font-face{font-family:Gras;src:url(${data('node_modules/@fontsource-variable/nunito/files/nunito-latin-ext-wght-normal.woff2', 'font/woff2')});font-weight:850 1000;unicode-range:U+1E0C-1E0D,U+1E24-1E25,U+1E62-1E63,U+1E6C-1E6D,U+1E92-1E93}
${face('Fredoka', '@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2', LATIN)}
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;color:#2b2118;font:10.5pt/1.35 Signes,Nunito,sans-serif;-webkit-print-color-adjust:exact}
.page{position:relative;width:210mm;height:296.8mm;padding:30mm 15mm 18mm;overflow:hidden;break-after:page}.page:last-child{break-after:auto}
header{position:absolute;inset:9mm 15mm auto;display:flex;align-items:center;gap:3mm;height:17mm;border-bottom:.5mm solid #0b7a79;padding-bottom:3mm}
header img{height:12mm}header b{font:600 17pt Signes,Fredoka,Nunito}header .ar{font-size:15pt;color:#0b7a79;line-height:1}header div{margin-left:auto;text-align:right}header strong{display:block;font:600 12pt Signes,Gras,Fredoka,Nunito;color:#0b7a79}
footer{position:absolute;inset:auto 15mm 8mm;display:flex;justify-content:space-between;border-top:.3mm solid #e2cfa8;padding-top:2mm;color:#6e5d4c;font-size:9pt}footer b{color:#0b7a79}
.ar{font-family:Amiri}.nom{display:flex;gap:8mm;color:#6e5d4c;margin:0 0 3mm}.nom span{flex:1;border-bottom:.25mm dotted #a8977f}.nom span:last-child{flex:.55}
section{margin-bottom:3.5mm;break-inside:avoid}h2{display:flex;align-items:center;gap:4mm;margin:0 0 1mm;font:600 13pt Signes,Gras,Signes,Fredoka,Nunito}h2 .ar{font-size:23pt;line-height:1.5;color:#d9540b;font-weight:400}h2 small{font:400 10.5pt Signes,Nunito;color:#6e5d4c}
svg{display:block;width:180mm;overflow:visible}.aide{margin:0 0 2.5mm;padding:1.5mm 4mm;border-radius:3mm;background:#fff4e0}`

/** Dans la page : pose les modèles de droite à gauche, autant que la ligne en tient, et toujours avec la place d'écrire après un modèle seul. */
function poser() {
  const NS = 'http://www.w3.org/2000/svg'
  for (const row of document.querySelectorAll('svg[data-row]')) {
    const { items, mode, size } = JSON.parse(row.dataset.row)
    let right = 177
    for (let i = 0; i < 40; i++) {
      if ((mode === 'vide' && i >= 0) || (mode === 'un' && i >= 1)) break
      const text = document.createElementNS(NS, 'text')
      text.textContent = items[i % items.length]
      text.setAttribute('direction', 'rtl')
      text.setAttribute('font-family', 'Amiri')
      text.setAttribute('font-size', size)
      text.setAttribute('fill', mode === 'modele' ? '#2b2118' : '#c4bcb1')
      text.setAttribute('y', row.dataset.base)
      row.append(text)
      const width = text.getComputedTextLength()
      if (right - width < 3) {
        text.remove()
        break
      }
      text.setAttribute('x', right)
      right -= width + Math.max(9, size * 0.6)
    }
  }
}

/** Une ligne d'écriture : la ligne de base, et deux repères légers, en haut des grandes lettres et en bas des queues. */
const row = (size, mode, items = []) => {
  const [top, base, low, height] = [1, 1 + size * 0.74, 1 + size * 1.2, 2 + size * 1.24]
  return `<svg viewBox="0 0 180 ${height}" height="${height}mm" data-base="${base}" data-row="${esc(JSON.stringify({ items, mode, size }))}"><path d="M0 ${top}H180M0 ${low}H180" stroke="#dccfb9" stroke-width=".2" stroke-dasharray="1.2 1.4"/><path d="M0 ${base}H180" stroke="#58b4b2" stroke-width=".35"/></svg>`
}

const letterBlock = ({ ar, tr, forms }) => (size) => {
  const seen = new Set()
  const shapes = forms.filter((form) => !seen.has(form.ar) && seen.add(form.ar))
  // Une lettre qui ne tend pas la main n'a que deux formes : seule, et tenue par la lettre d'avant.
  const places = ar === 'ء' ? 'seule, puis assise sur un alif' : shapes.length === 2 ? 'seule, puis attachée à la lettre d’avant' : shapes.length === 1 ? 'toujours seule' : `de droite à gauche : ${shapes.map(({ place }) => PLACES[place]).join(', ')}`
  return `<section><h2><span class="ar" lang="ar" dir="rtl">${ar}</span>${esc(tr)}<small>${places}</small></h2>${row(size, 'repasse', shapes.map((form) => form.ar))}${row(size, 'un', [ar])}${row(size, 'vide')}</section>`
}
const wordBlock = ({ ar, bare, tr, fr }) => (size) => `<section><h2><span class="ar" lang="ar" dir="rtl">${ar}</span>${esc(tr)}<small>${esc(fr)}</small></h2>${row(size, 'repasse', [bare])}${row(size, 'un', [bare])}${row(size, 'vide')}</section>`
const copyBlock = ({ tr, fr }, bare) => (size) => `<section><h2><span style="white-space:nowrap">La phrase entière</span><small>${esc(tr)} : ${esc(fr)}</small></h2>${row(size, 'repasse', [bare])}${row(size, 'un', [bare])}${row(size, 'vide')}${row(size, 'vide')}</section>`

function sheet({ n, name, letters, writing: { trace, copy } }) {
  const blocks = [
    ...letters.map(letterBlock),
    // « La lettre bâʾ » a déjà son bloc.
    ...trace.filter(({ bare }) => bare.length > 1).map(wordBlock),
  ]
  const pages = []
  for (let i = 0; i < blocks.length; i += 3) pages.push(blocks.slice(i, i + 3))
  if (copy) {
    const block = copyBlock(copy, trace.map(({ bare }) => bare).join(' '))
    if (pages.at(-1).length < 3) pages.at(-1).push(block)
    else pages.push([block])
  }
  // La dernière page finit en lignes vides : de quoi refaire ce qui a résisté.
  const free = (count) => (size) => `<section><h2>À toi<small>recommence la lettre ou le mot qui te résiste</small></h2>${row(size, 'vide').repeat(count)}</section>`
  const left = 3 - pages.at(-1).length
  if (left) pages.at(-1).push(free(left === 2 ? 7 : 3))
  else pages.push([free(11)])
  const title = `Porte ${n} : ${name}`
  return `<!doctype html><html lang="fr"><meta charset="utf-8"><title>${esc(title)}, feuille d’écriture | Subuluna</title><style>${STYLE}</style><body>${pages
    .map(
      (page, i) => `<div class="page"><header><img src="${data('public/emblem.webp', 'image/webp')}" alt=""><b>Subuluna</b><span class="ar" lang="ar" dir="rtl">سُبُلُنَا</span><div><strong>${esc(title)}</strong>Lire l’arabe · feuille d’écriture</div></header>
${i ? '' : '<p class="nom"><span>Nom :</span><span>Date :</span></p><p class="aide">Repasse d’abord sur le gris, de droite à gauche. Recopie ensuite sur la deuxième ligne, puis écris sans modèle. Les points se posent à la fin.</p>'}
${page.map((block) => block(i && !(copy && i === pages.length - 1) ? 15 : 13.5)).join('\n')}<footer><span><b>subuluna.fr</b> · des cours gratuits pour apprendre l’arabe</span><span>Page ${i + 1} sur ${pages.length}</span></footer></div>`,
    )
    .join('')}</body></html>`
}

const server = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, ws: false, watch: null }, appType: 'custom', optimizeDeps: { noDiscovery: true } })
let doors
try {
  const { allDoors, letterOf, lettersOfDoor, loadDoorStory } = await server.ssrLoadModule('/src/data/portes.ts')
  doors = await Promise.all(allDoors.map(async ({ n, name }) => ({ n, name, letters: lettersOfDoor(n).map(letterOf), writing: (await loadDoorStory(n)).writing })))
} finally {
  await server.close()
}
if (only.length) doors = doors.filter(({ n }) => only.includes(n))

const profile = mkdtempSync(join(tmpdir(), 'feuilles-'))
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' })
const wait = (ms) => new Promise((done) => setTimeout(done, ms))
try {
  const portFile = join(profile, 'DevToolsActivePort')
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await wait(100)
  const port = readFileSync(portFile, 'utf8').split('\n')[0]
  const [target] = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).filter(({ type }) => type === 'page')
  const socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((done) => socket.addEventListener('open', done))
  let last = 0
  const send = (method, params = {}) =>
    new Promise((done, fail) => {
      const id = ++last
      socket.addEventListener('message', function heard({ data: text }) {
        const answer = JSON.parse(text)
        if (answer.id !== id) return
        socket.removeEventListener('message', heard)
        if (answer.error || answer.result.exceptionDetails) fail(new Error(JSON.stringify(answer.error ?? answer.result.exceptionDetails)))
        else done(answer.result)
      })
      socket.send(JSON.stringify({ id, method, params }))
    })
  const { frameTree } = await send('Page.getFrameTree')
  mkdirSync(OUT, { recursive: true })
  for (const door of doors) {
    await send('Page.setDocumentContent', { frameId: frameTree.frame.id, html: sheet(door) })
    const expression = `(async () => { await Promise.all([...document.fonts].map((font) => font.load())); await Promise.all([...document.images].map((image) => image.decode())); (${poser})(); return [...document.querySelectorAll('.page')].filter((page) => page.querySelector('section:last-of-type').getBoundingClientRect().bottom > page.querySelector('footer').getBoundingClientRect().top).length })()`
    const { result } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (result.value) throw new Error(`Porte ${door.n} : ${result.value} page(s) débordent sur le pied de page.`)
    const { data: pdf } = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true })
    const file = join(OUT, `porte-${String(door.n).padStart(2, '0')}.pdf`)
    writeFileSync(file, Buffer.from(pdf, 'base64'))
    console.log(`porte-${String(door.n).padStart(2, '0')}.pdf, ${Math.round((pdf.length * 3) / 4 / 1024)} Ko`)
  }
  socket.close()
} finally {
  chrome.kill()
  await new Promise((done) => (chrome.exitCode !== null || chrome.signalCode ? done() : chrome.once('exit', done)))
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
