/// <reference types="vite/client" />

/** Les cours de cette version du site : voir `coursOuverts` dans vite.config.ts. */
declare module 'virtual:courses' {
  export const courses: import('./data/courses').Course[]
  /** Un chargeur par chapitre, rangé par adresse de fichier. */
  export const chapterFiles: Record<string, (() => Promise<import('./data/courses').Chapter>) | undefined>
  /** Les cours dont des chapitres sont écrits comme un livre (`src/data/livres/`). */
  export const storyBooks: import('./data/livres').StoryBook[]
  export const storyFiles: Record<string, (() => Promise<import('./data/livres').Story>) | undefined>
  /** Le livre et ses dessins ; absent si aucun cours ouvert n'en a. */
  export const loadBook: (() => Promise<typeof import('./components/livre/Livre')>) | undefined
  /**
   * Les portes de « Lire l'arabe » écrites comme un livre (`src/data/portes/`) ; en ligne, seulement celles de `PORTES_EN_LIGNE`.
   * `subject` : ce qu'on y apprend, quand l'ancien titre de la porte est déjà celui du livre. `word` : le mot magique d'une porte qui n'existe que comme livre.
   */
  export const doorBook: { n: number; title: string; subject?: string; word?: import('./data/adventures').Adventure['word']; summary: string }[]
  export const doorFiles: Record<string, (() => Promise<import('./data/portes').DoorStory>) | undefined>
  export const loadDoor: (() => Promise<typeof import('./components/porte/Porte')>) | undefined
}

declare module 'virtual:audio-voices' {
  export interface Voice {
    /** Absent pour un fichier que le registre ne connaît pas (narration facultative). */
    kind?: 'humaine' | 'synthèse'
    name?: string
    licence?: string
    link?: string
    /** Fichiers publiés sous `public/audio/`, relatifs à ce dossier. */
    files: string[]
  }
  const voices: Voice[]
  export default voices
}
