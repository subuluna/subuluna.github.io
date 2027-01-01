/** Un décor par porte, inspiré de son mot magique : ses images sont `decor-<id>`, `porte-<id>`, `fille-<id>` et `garcon-<id>`. Porte à droite, enfants à gauche, sur 800 × 450. */
export interface Theme {
  id: string
  /** Nom lisible du décor. */
  name: string
  /** Le contour de la porte, et la lumière derrière elle. */
  door: { shape: 'arche' | 'pointe' | 'ronde' | 'droite'; glow: string }
  cast: { x: number; girl?: boolean; height: number }[]
}

const ruelle: Theme = {
  id: 'ruelle',
  name: 'La ruelle au coucher du soleil',
  door: { shape: 'arche', glow: '#ffd97a' },
  cast: [
    { x: 130, girl: true, height: 1.15 },
    { x: 235, girl: true, height: 0.86 },
    { x: 335, height: 1 },
  ],
}

const village: Theme = {
  id: 'village',
  name: 'Le village sur la colline',
  door: { shape: 'droite', glow: '#fff0b8' },
  cast: [
    { x: 150, height: 1.05 },
    { x: 280, girl: true, height: 1 },
  ],
}

const bibliotheque: Theme = {
  id: 'bibliotheque',
  name: 'La bibliothèque des livres volants',
  door: { shape: 'pointe', glow: '#ffe7a3' },
  cast: [
    { x: 160, girl: true, height: 1.1 },
    { x: 300, height: 0.92 },
  ],
}

const medina: Theme = {
  id: 'medina',
  name: 'La mosquée sous les étoiles',
  door: { shape: 'pointe', glow: '#fff3b0' },
  cast: [
    { x: 145, height: 1.15 },
    { x: 265, girl: true, height: 0.88 },
    { x: 355, height: 0.8 },
  ],
}

const jardin: Theme = {
  id: 'jardin',
  name: 'Le jardin de la maison',
  door: { shape: 'ronde', glow: '#fff1b3' },
  cast: [
    { x: 120, girl: true, height: 1.12 },
    { x: 370, height: 0.9 },
  ],
}

const oasis: Theme = {
  id: 'oasis',
  name: 'L’oasis aux palmiers',
  door: { shape: 'arche', glow: '#fff0b0' },
  cast: [
    { x: 110, height: 1.05 },
    { x: 380, girl: true, height: 0.95 },
  ],
}

const desert: Theme = {
  id: 'soleil',
  name: 'Le grand soleil des dunes',
  door: { shape: 'ronde', glow: '#fffbe0' },
  cast: [
    { x: 150, height: 1.1 },
    { x: 260, girl: true, height: 0.9 },
    { x: 350, girl: true, height: 1.02 },
  ],
}

const ciel: Theme = {
  id: 'ciel',
  name: 'La ville dans les nuages',
  door: { shape: 'arche', glow: '#fff6c9' },
  cast: [
    { x: 170, height: 1.05 },
    { x: 300, girl: true, height: 0.95 },
  ],
}

const port: Theme = {
  id: 'port',
  name: 'Le port aux caisses',
  door: { shape: 'droite', glow: '#ffe9a0' },
  cast: [
    { x: 95, height: 1.12 },
    { x: 385, girl: true, height: 0.95 },
  ],
}

const saisons: Theme = {
  id: 'saisons',
  name: 'L’arbre des quatre saisons',
  door: { shape: 'pointe', glow: '#fff3bd' },
  cast: [
    { x: 90, girl: true, height: 1.1 },
    { x: 390, height: 0.95 },
  ],
}

/** Dans l'ordre des portes 1 à 10. */
export const themes: Theme[] = [ruelle, village, bibliotheque, medina, jardin, oasis, desert, ciel, port, saisons]

/** Décor d'un chapitre ; au-delà de dix, on reprend la liste. */
export const themeOf = (n: number): Theme => themes[(((n - 1) % themes.length) + themes.length) % themes.length]!
