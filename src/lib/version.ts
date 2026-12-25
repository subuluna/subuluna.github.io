/**
 * Un onglet resté ouvert garde l'ancienne version du site : les nouveautés y manquent sans que rien ne le dise,
 * et les chapitres pas encore ouverts n'y sont plus sur le serveur. Au retour sur l'onglet, on regarde quelle version
 * est servie ; si elle a changé, la page se recharge à la même adresse.
 */
const versionOf = (html: string) => html.match(/\/assets\/index-[\w-]+\.(?:js|css)/g)?.join()
/** Rien en développement : Vite y met déjà la page à jour. */
const mine = versionOf(document.documentElement.innerHTML)

let asking = false
async function refresh() {
  if (asking || document.hidden) return
  asking = true
  const page = await fetch(import.meta.env.BASE_URL, { cache: 'no-cache' })
    .then((answer) => (answer.ok ? answer.text() : ''))
    .catch(() => '')
  asking = false
  // Hors ligne ou page inattendue : aucune version lue, on ne touche à rien.
  const served = versionOf(page)
  if (served && served !== mine) location.reload()
}

if (mine) {
  document.addEventListener('visibilitychange', () => void refresh())
  addEventListener('focus', () => void refresh())
}
