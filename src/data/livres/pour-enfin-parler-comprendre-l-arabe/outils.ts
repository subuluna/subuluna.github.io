/** De quoi écrire un chapitre sans se répéter (18 à 56) : qui parle, une question, une page de notes. */
import type { Glyph } from '../../adventures'
import type { Choice, Extrait, Formula, Line, Note, Oral, Practice, Round, Say, Scene, Word } from '../../livres'
import type { Decor } from '../../../components/livre/decors'

const voix = (who: Line['who']) => (say: Say, fr: string): Line => ({ who, say, fr })
export const I = voix('ibrahim')
export const Y = voix('yusuf')
export const L = voix('layla')
export const ALI = voix('ali')
export const SAID = voix('said')
export const ABBAS = voix('abbas')
export const FAYSAL = voix('faysal')
export const JADDI = voix('jaddi')
export const PAPA = voix('papa')
export const MAMAN = voix('maman')
export const KARIM = voix('karim')
export const VOISIN = voix('voisin')
export const MARWAN = voix('marwan')
export const HAMID = voix('hamid')
export const HASAN = voix('hasan')
export const SERVEUR = voix('serveur')
export const ZAYNAB = voix('zaynab')
export const DAME = voix('dame')

/** Une case qui montre l'arabe, ou une réponse en français. */
export const c = (say: Say): Choice => ({ say })
export const fr = (label: string, say: Say): Choice => ({ label, say })

type Reste = Partial<Pick<Round, 'say' | 'image' | 'hint' | 'then'>>
export const r = (ask: string, choices: Choice[], answer: number, explain: string, reste: Reste = {}): Round => ({ ask, choices, answer, explain, ...reste })

export const choix = (title: string, intro: string, ...rounds: Round[]): Practice => ({ kind: 'choix', title, intro, rounds })
export const oral = (title: string, ...cards: Oral[]): Practice => ({ kind: 'oral', title, intro: 'Écoute la question, réponds par une phrase entière, puis vérifie.', cards })
export const dire = (image: Oral['image'], question: Say, reply: Say, fr: string): Oral => ({ image, question, reply, fr })

/** Une phrase montée : ses morceaux « arabe | son | sens », puis le tout. */
export const f = (say: Say, sens: string, ...parts: string[]): Formula => ({
  parts: parts.map((p) => {
    const [ar, tr, fr] = p.split('|').map((x) => x.trim())
    return { ar: ar!, tr: tr!, fr: fr! }
  }),
  result: { say, fr: sens },
})
export const note = (title: string, formulas: Formula[], points: string[], reste: Partial<Note> = {}): Note => ({ title, formulas, points, ...reste })
export const scene = (title: string, decor: Decor, text: Scene['text'], practice: Practice, page?: Note): Scene => ({ title, decor, text, practice, ...(page && { note: page }) })

export const petit = (say: Glyph | Extrait, fr: string) => ({ ar: say.ar, tr: 'read' in say && say.read ? say.read : say.tr, fr, say })
export const ecrit = (say: Say, fr: string) => ({ say, fr })
export const mot = (w: Word, reste: Partial<Word>): Word => ({ ...w, ...reste })
