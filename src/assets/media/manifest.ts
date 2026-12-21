/**
 * Médias de la série (personnages, scènes, clips). Un fichier déposé dans ce dossier sous le nom prévu
 * est pris automatiquement ; tant qu'il manque, le site dessine la scène en SVG/CSS.
 *
 * Règles (voir README.md) : < 1 Mo par fichier, droits vérifiés, vidéo relue par un arabisant.
 * Le build échoue si un fichier de ce dossier dépasse 1 Mo.
 */
const files = import.meta.glob<string>('./*.{webp,avif,jpg,png,mp4,webm,vtt}', { eager: true, query: '?url', import: 'default' })

const url = (name: string): string | undefined => files[`./${name}`]

export interface MediaSlot {
  /** Nom de fichier attendu dans src/assets/media/. */
  file: string
  /** Ce que montre le média, pour le texte alternatif. */
  alt: string
  /** D'où le tirer dans le dépôt Subuluna, et ce qui bloque encore sa diffusion. */
  source: string
}

export const slots = {
  garcon: { file: 'personnage-garcon.webp', alt: 'Un garçon souriant dans une ruelle ensoleillée, devant une grande porte en bois', source: 'assets/video-ia/personnages/garcon.webp (droits à vérifier)' },
  soeurs: { file: 'personnages-soeurs.webp', alt: 'Deux sœurs qui marchent dans la ruelle au coucher du soleil', source: 'assets/video-ia/personnages/soeurs.webp (droits à vérifier)' },
  conteur: { file: 'scene-conteur.webp', alt: 'Le conteur et les enfants rassemblés dans la ruelle', source: 'fond « groupe » du chapitre 1 (droits à vérifier)' },
  porte: { file: 'scene-porte.webp', alt: 'La grande porte de la ruelle', source: 'fond « porte » du chapitre 1 (droits à vérifier)' },
} satisfies Record<string, MediaSlot>

export type SlotId = keyof typeof slots

/** Image d'un emplacement, ou `undefined` : on garde alors le dessin SVG. */
export const imageOf = (id: SlotId): string | undefined => url(slots[id].file)

/** Clip court d'un chapitre (`lire-l-arabe-01.mp4`) et ses sous-titres (`lire-l-arabe-01.fr.vtt`, `.ar.vtt`). */
export function clipOf(course: string, chapter: number) {
  const base = `${course}-${String(chapter).padStart(2, '0')}`
  const video = url(`${base}.webm`) ?? url(`${base}.mp4`)
  return video ? { video, poster: url(`${base}.webp`), fr: url(`${base}.fr.vtt`), ar: url(`${base}.ar.vtt`) } : undefined
}
