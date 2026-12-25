/// <reference types="vite/client" />

/** Les cours de cette version du site : voir `coursOuverts` dans vite.config.ts. */
declare module 'virtual:courses' {
  export const courses: import('./data/courses').Course[]
  /** Un chargeur par chapitre, rangé par adresse de fichier. */
  export const chapterFiles: Record<string, (() => Promise<import('./data/courses').Chapter>) | undefined>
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
