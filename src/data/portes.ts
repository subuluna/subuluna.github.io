/**
 * Les portes de « Lire l'arabe » écrites comme un livre : une histoire suivie, des mots qui ont tous un sens et une image,
 * puis des phrases, l'écriture, une dictée et une page du Coran. Une ancienne porte garde son atelier (`Workshop`) jusqu'à la sienne.
 *
 * Écrites à la main dans `src/data/portes/` : `npm run adventures`, qui refait les données des portes, n'y touche pas.
 * `npm run livres` vérifie que chaque mot n'emploie que des lettres déjà apprises, et liste les sons à enregistrer.
 * Une porte n'est sur le site public que si son numéro est dans `PORTES_EN_LIGNE` (vite.config.ts).
 */
import { doorBook, doorFiles } from 'virtual:courses'
import type { ImageName } from '../components/porte/images'
import type { CouvertureName, MemoName, PhotoName, VitrineName } from '../components/porte/tableaux'
import { GLIDES, missingIn, SHADDA, SILENT } from '../lib/encre'
import type { Silence } from '../lib/ponts'
import { adventureOf, ADVENTURE_COURSE, allAdventures, doorName, type Adventure, type Glyph, type Letter } from './adventures'
import { letterTrack, pageTrack, syllableTrack, wordTrack, type AudioTrack, type Heard } from './audioManifest'
import type { Chapter, Question, Section } from './courses'
import { syllablesOf } from './letters'
import type { Note, Practice, Round } from './livres'

/** Un mot, son image et ce qu'on entend : lui-même. */
export interface DoorWord extends Glyph {
  image: ImageName
  fr: string
  say: Glyph
}

export interface DoorPhrase extends Glyph {
  fr: string
}

/** Ce que les pages d'une lettre, d'un signe, d'une liaison, d'un lien, d'un piège, d'un moment et d'un signe du muṣḥaf ont en commun. */
interface NewPage {
  title: string
  text: string[]
  /** Le dessin qui aide à s'en souvenir, et sa légende. */
  memo: { image: MemoName; text: string }
  mouth: string
  words: DoorWord[]
  notes: Note[]
  practice: Practice<ImageName>
  /** Ce que la page permet de lire de plus dans les phrases de la porte. */
  reward: { text: string; word?: DoorPhrase; after?: string }
}

/** La page d'une lettre : ses quatre visages et ses neuf sons. */
export interface LetterPage extends NewPage {
  letter: string
  /** Comment elle s'attache à ses voisines. */
  hands: string
  /** La hamza n'a pas quatre visages, mais des chaises : ce qui la porte, et un mot où on la voit. */
  seats?: { title: string; items: (DoorPhrase & { seat: string; place: string })[] }
  /** Deux lettres qui se nouent, comme le lâm et l'alif. */
  knot?: DoorPhrase & { text: string }
  /** Des sons qui ne veulent rien dire, et la page le dit. */
  drill?: { title: string; text: string; items: Glyph[] }
}

/** La page d'un signe : ce qu'il change à un mot. */
export interface SignPage extends NewPage {
  sign: string
  kicker: string
  change: { title: string; text: string[]; pairs: [bare: DoorPhrase, signed: DoorPhrase][] }
}

/** Deux mots, chacun tout seul, puis d'un seul souffle. */
export interface Crossing {
  stones: [Glyph, Glyph]
  joined: DoorPhrase
}

/** La page d'une liaison : elle n'apprend aucune lettre, mais ce qui se tait entre deux mots. Son dessin dit le premier de ses ponts. */
export interface BridgePage extends NewPage {
  bridge: Silence
  /** Sur le signet. */
  tab: string
  kicker: string
  crossings: { title: string; text: string[]; items: Crossing[] }
  /** Au-dessus des mots à lire deux par deux. */
  pairs: { kicker: string; title: string; text?: string }
}

/** Deux morceaux, et ce qu'on en fait : attachés, remplacés ou échangés. Chaque résultat se lit et s'écoute morceau après morceau. */
export interface Joint {
  pieces: [Glyph, Glyph]
  results: { say: Glyph[]; fr: string; text?: string }[]
}

/** La page d'un lien : ce qui attache une phrase à celle d'avant. Aucune lettre nouvelle non plus. */
export interface LinkPage extends NewPage {
  /** Ce qu'on fait : attacher deux phrases, remonter jusqu'à un nom, mettre dans l'ordre. */
  link: 'noeud' | 'retour' | 'suite'
  /** Sur le signet, en arabe. */
  tab: string
  /** Le nom de la page, à voix haute : le signet ne montre qu'une lettre ou deux. */
  called: string
  kicker: string
  /** Ce que dit le dessin quand on le touche. */
  model: Glyph
  joints: { title: string; text: string[]; items: Joint[] }
  /** Au-dessus des mots à lire. */
  pairs: { kicker: string; title: string; text?: string }
  /** Combien de phrases sont écrites sur la page de la porte, une fois celle-ci lue. */
  lines: number
}

/** Les quatre endroits où l'oreille se trompe, dans l'ordre de leurs pages : le « t » de la fin, le « â » de la fin, la hamza, le « n » de la fin. */
export const TRAPS = ['ta', 'ya', 'hamza', 'tanwin'] as const
export type Trap = (typeof TRAPS)[number]

/** Ce qu'on entend, puis ce qu'on écrit. */
export interface TrapRow {
  /** Le mot en route, puis à l'arrêt ; ou une seule fois, et ce qu'il faut remarquer. */
  hear: { say: Glyph; where: string }[]
  word: DoorPhrase
  /** Ce qu'il fallait écrire, montré à part : ة, ئ, ou les deux signes du tanwîn. */
  sign: string
  /** La même lettre dans le mot, à colorer ; rien quand c'est un signe au-dessus de la ligne. */
  ink?: string
  text: string
}

/** La page d'un piège : ce que l'oreille entend, ce que la main écrit. Aucune lettre nouvelle non plus. */
export interface TrapPage extends NewPage {
  trap: Trap
  /** Sur le signet, en arabe. */
  tab: string
  /** Le nom de la page, à voix haute. */
  called: string
  kicker: string
  /** Ce que dit le dessin quand on le touche. */
  model: Glyph
  test: { title: string; text: string[]; rows: TrapRow[]; /** Ce que Laylâ ajoute, juste sous la règle. */ note?: Note }
  /** Au-dessus des mots à lire. */
  pairs: { kicker: string; title: string; text?: string }
}

/** Les quatre clés d'un mot inconnu, dans l'ordre où on les reçoit : regarder l'image, chercher ce qu'on connaît dedans, continuer sa phrase, passer puis revenir. */
export const KEYS = ['image', 'dedans', 'suite', 'retour'] as const
export type Key = (typeof KEYS)[number]

/** Un mot de l'histoire, tel qu'il est écrit dans sa phrase. Touché, il se dit tout seul s'il a son propre son ; sinon, on réentend sa phrase. */
export interface StoryWord {
  text: string
  /** Ce qui fait avancer l'histoire, au début du mot : وَ, فَ, ou le mot entier. */
  thread?: string
  fr: string
  say?: Glyph
  /** Un mot déjà connu, caché dedans. */
  inside?: DoorPhrase
  /** Un deux-points le suit, au milieu de la phrase. */
  mark?: ':'
}

/** Une phrase de l'histoire, et lequel des dessins de sa page la montre. */
export interface StoryLine extends DoorPhrase {
  scene: number
  /** Ce qui la suit dans le texte, quand on le lit d'un trait. */
  mark: '.' | '،' | ''
  words: StoryWord[]
  /** Combien de mots on lit d'un seul souffle, un groupe après l'autre : un arc sous chacun. */
  groups?: number[]
}

/** Un mot fermé : sa place sur la feuille, ce que chaque clé en laisse voir et entendre, puis ce qu'on en a deviné. */
export interface LockedWord {
  line: number
  word: number
  clues: Partial<Record<Key, { text: string; hear: Glyph[] }>>
  ask: string
  choices: { label: string; say: Glyph }[]
  answer: number
  explain: string
}

/** La page d'un moment : une feuille de l'histoire, ses dessins et ses phrases. On lit d'abord ; le sens ne vient que si on le demande, et un mot reste fermé tant qu'on ne l'a pas ouvert soi-même. */
export interface MomentPage extends Omit<NewPage, 'memo'> {
  /** Ses dessins, de droite à gauche. */
  moment: PhotoName[]
  /** Il lui manque un coin, en bas à gauche. */
  bitten?: boolean
  /** Une bande y a été découpée aux ciseaux, juste avant cette phrase. */
  cut?: number
  /** Sur le signet. */
  tab: string
  /** Le nom de la page, à voix haute. */
  called: string
  kicker: string
  /** Au-dessus des mots à connaître avant de lire. */
  pairs: { kicker: string; title: string; text?: string }
  /** Au-dessus de la feuille. */
  sheet: { title: string; text: string }
  lines: StoryLine[]
  /** La clé que la page donne ; une fois qu'on les a toutes, on choisit. */
  key?: Key
  locks: { kicker: string; title: string; text: string[]; items: LockedWord[] }
  /** À la page de quel mot du dictionnaire attend la feuille suivante ? */
  hunt?: Round<ImageName>
}

/**
 * Un verset dans ses deux écritures : `ar`, celle de tous les jours, et `mushaf`, celle des Corans imprimés, prises telles quelles dans `versets.json`.
 * Touché, il est récité en entier, et aucun de ses mots n'a de son à lui.
 */
export interface Verse extends DoorPhrase {
  mushaf: string
  source: string
  recited: string
}

/** Le même mot, dans l'écriture de tous les jours, puis dans son verset. */
export interface Twin {
  /** Le mot de tous les jours, quand la voix du cours l'a déjà dit. Sinon, on le prend dans le verset, et c'est le verset qu'on entend. */
  word?: DoorPhrase
  verse: Verse
  /** Sa place dans le verset : 0 pour le premier mot. */
  at: number
  fr: string
  text: string
}

/** Un signe d'arrêt : ce qu'il dit à celui qui lit, et la lettre qu'il cache. */
export interface StopSign {
  sign: string
  letter: string
  title: string
  text: string
}

/** Ce que chaque page du muṣḥaf fait regarder, dans l'ordre : le livre, l'alif de liaison, le petit alif, le sukûn, la vague, les arrêts. */
export const MUSHAF = ['livre', 'liaison', 'petitalif', 'sukun', 'vague', 'arrets'] as const

/** La page d'un signe des Corans imprimés. Aucune lettre nouvelle : un mot déjà connu, et ce que son écriture a de plus. */
export interface MushafPage extends NewPage {
  mushaf: (typeof MUSHAF)[number]
  /** Sur le signet : le signe, ou un mot en français. */
  tab: string
  /** Le nom de la page, à voix haute. */
  called: string
  kicker: string
  /** Ce que dit le dessin quand on le touche. */
  model: Glyph
  /** Le haut de la première page, ce qu'on y voit, dans l'ordre, et les chiffres au bout des versets. */
  guide?: { title: string; text: string; verses: Verse[]; parts: { title: string; text: string }[]; digits: { title: string; text: string } }
  twins?: { title: string; text: string[]; rows: Twin[] }
  /** `at` : les mots du verset qui portent le signe. */
  stops?: { title: string; text: string[]; rows: StopSign[]; examples: { title: string; verse: Verse; at: number[]; text: string }[] }
  /** Au-dessus des mots à lire. */
  pairs: { kicker: string; title: string; text?: string }
}

/** Un signe qu'on n'a pas encore rencontré : son dessin, et une phrase, sous le verset où il se présente. */
export interface SignNote {
  sign: string
  text: string
}

/** Une sourate entière : un verset après l'autre, puis d'un bout à l'autre. On lit, on écoute, et le sens ne vient que si on le demande. */
export interface DoorSurah {
  /** Sur le signet. */
  tab: string
  kicker: string
  title: string
  text: string[]
  /** Son nom, tel qu'il est écrit dans le cadre en haut de sa page. */
  name: string
  /** Au-dessus des versets. */
  steps: { title: string; text: string }
  /** `gloss` : le sens de chaque mot, dans l'ordre. */
  verses: (Verse & { gloss: string[]; signs?: SignNote[] })[]
  whole: { title: string; text: string; button: string; sense: string }
  after: string[]
  /** Des mots de tous les jours, à part : ceux de la sourate ont la même racine. */
  family: { title: string; text: string; words: DoorPhrase[] }
  /** Au bas de chaque page, la première page du livre, dont les mots s'éclairent. `closed` : le livre, tant qu'il est fermé. */
  band: { title: string; closed: string; open: string }
}

/**
 * Une petite sourate, le temps d'un soir : ce qu'on sait déjà, présenté à part, hors du livre ; la basmala, au-dessus du premier verset et sans numéro ;
 * les versets un par un, puis la page d'un bout à l'autre ; et, une fois lue, des mots de tous les jours qu'on y retrouve.
 */
export interface SurahPage extends Omit<NewPage, 'memo' | 'mouth'> {
  /** Son rang dans le Coran. */
  surah: number
  tab: string
  /** Le soir où on la lit, à voix haute. */
  called: string
  kicker: string
  /** La soirée, et rien du texte : le même salon, où il y a un peu plus de monde chaque soir. */
  image: CouvertureName
  /** Au-dessus des mots de tous les jours. `phrases` : ceux qui n'ont pas d'image. */
  pairs: { kicker: string; title: string; text: string }
  phrases: DoorPhrase[]
  name: string
  basmala: Verse
  steps: DoorSurah['steps']
  verses: DoorSurah['verses']
  whole: DoorSurah['whole']
  after: string[]
  /** `say` : ce qu'on entend, un mot ou sa phrase ; `shown` : le mot, quand c'est sa phrase qui se dit. */
  cousins: { title: string; text: string; rows: { say: DoorPhrase; shown?: string; fr: string; verse: Verse; at: number; sense: string; text: string }[] }
}

/** Une page d'un vieux livre d'école : ses dessins, ses phrases, et des mots cousins de ceux de la sourate. */
export interface DoorSchool {
  /** Les mots qu'on ne peut pas deviner, donnés avant de lire. */
  words: { kicker: string; title: string; text: string; items: DoorWord[] }
  /** Le nom de la page, à voix haute, et son titre, tel qu'il est imprimé. */
  called: string
  heading: string
  moment: PhotoName[]
  sheet: MomentPage['sheet']
  lines: StoryLine[]
  /** Un mot de la page (sa phrase, sa place), puis un mot d'un verset. */
  cousins: { title: string; text: string; rows: { line: number; word: number; fr: string; verse: Verse; at: number; sense: string; text: string }[] }
  /** La page d'un trait, dans l'onglet « La leçon ». */
  text: DoorTale['text']
}

/** Un texte de l'ancienne dernière leçon, gardé mot pour mot, sur sa feuille : les mots qu'on ne devine pas, ses phrases, puis ce qu'on en reconnaît ailleurs. */
export interface KeptPage extends Pick<DoorSchool, 'words' | 'called' | 'moment' | 'sheet' | 'lines'> {
  tab: string
  kicker: string
  title: string
  text: string[]
  /** Son titre, s'il est imprimé en haut de la feuille. */
  heading?: string
  /** Un poème : chaque phrase est un vers, et ses deux groupes en sont les deux moitiés. D'un trait, il garde ses lignes. */
  poem?: boolean
  /** Des mots de la feuille qu'on a lus dans une sourate, et le nom des deux cartes. */
  cousins?: DoorSchool['cousins'] & { labels: [plain: string, mushaf: string] }
  /** Des mots de la même famille, d'une feuille à l'autre : à gauche celui de l'autre feuille, avec la phrase qu'on entend ; à droite celui de cette page. */
  echoes?: { title: string; text: string; labels: [other: string, here: string]; rows: { say: DoorPhrase; shown: string; fr: string; line: number; word: number; sense: string; text: string }[] }
  note: Note
  practice: Practice<ImageName>
}
export interface DoorKept {
  pages: KeptPage[]
  /** Les textes d'un trait, dans l'onglet « La leçon ». */
  text: DoorTale['text']
}

/** L'épreuve de lecture : `photos` est une page jamais vue, à lire à voix haute, avec un minuteur si on le veut. Dépasser le temps n'est pas un échec. */
export interface DoorUnseen {
  alone: string
  button: string
  after: string
  /** `limit` : en secondes. `late` : quand il est passé, pendant qu'on lit. `under` et `over` : quand on a fini. */
  timer: { limit: number; title: string; text: string; start: string; late: string; under: string; over: string; again: string }
  /** Ce qui a pu arrêter, et la porte où le revoir. */
  help: DoorHelp
}

/** Pour chaque difficulté, la porte à relire, avec un lien. */
export interface DoorHelp {
  title: string
  text: string
  rows: { text: string; door: number }[]
}

/** Tout ce qu'on a lu du Coran, à relire en entier. Ni note, ni correction, ni micro : on coche soi-même. */
export interface DoorReread {
  tab: string
  kicker: string
  title: string
  text: string[]
  /** La sourate d'une autre porte, qui a sa basmala parmi ses versets ; les suivantes sont celles des soirs. */
  first: { name: string; called: string; verses: Verse[]; door: number }
  steps: { title: string; text: string }
  /** Sur le bouton qui lit la sourate, sur celui qu'on coche, puis quand il l'est. */
  whole: string
  tick: string
  ticked: string
  /** Quand toutes sont cochées. */
  done: string
  note: Note
}

/** Le bilan : ce qu'on sait faire, un exemple à lire pour chaque chose, et la porte à rouvrir quand on préfère la revoir. Aucun score. */
export interface DoorSkills {
  tab: string
  kicker: string
  title: string
  text: string[]
  yes: string
  again: string
  rows: { title: string; phrase: DoorPhrase; door: number; text: string }[]
  /** Sous la liste : tant qu'il reste une ligne sans réponse, quand tout est su, et quand il y a des portes à rouvrir. */
  waiting: string
  all: string
  some: string
}

/** Des feuilles glissées dans un vieux dictionnaire : chacune fait chercher le mot où attend la suivante, et les lettres françaises s'en vont en chemin. */
export interface DoorHunt {
  /** Les mots où une feuille attendait, dans l'ordre. Le premier est donné, les autres se trouvent. */
  words: DoorWord[]
  /** À partir de quelle feuille les lettres françaises ne viennent qu'au toucher, puis à partir de laquelle elles ne viennent plus, jusqu'au bout de la porte. */
  fading: { touch: number; gone: number }
  /** Toutes les feuilles d'un trait, dans l'onglet « La leçon ». */
  text: DoorTale['text']
  /** La dernière page, jamais vue : les phrases de `photos.items`. Les premières y sont des bandes collées ; les autres sont écrites dessous, d'une autre main. */
  page: { glued: number; /** Sous la page, tant qu'on la lit seul. */ alone: string; button: string; /** Quand on l'a lue, avec ce qui aide. */ after: string }
}

/** Une autre écriture que celle du livre : des phrases déjà lues, sur des enseignes. */
export interface DoorStreet {
  /** Sur le signet. */
  tab: string
  kicker: string
  title: string
  text: string[]
  shops: (DoorPhrase & { image: VitrineName; caption: string })[]
  /** Le même mot dans les deux écritures, et ce qu'il faut y regarder. */
  compare: { title: string; text: string; rows: { word: DoorPhrase; text: string }[] }
  /** Deux mots de plus, sur la dernière vitrine. */
  pairs: { kicker: string; title: string; text?: string }
  words: DoorWord[]
  notes: Note[]
  practice: Practice<ImageName>
}

/** L'histoire entière, une fois toutes ses feuilles lues : d'un trait, puis ses feuilles à remettre dans l'ordre. */
export interface DoorTale {
  /** Au-dessus de la page écrite, et sur le bouton qui la fait entendre. */
  text: { title: string; whole: string }
  /** `order` : dans quel désordre arrivent les phrases de `photos.items`, une par feuille. */
  shuffle: { title: string; text: string; order: number[]; wrong: string; done: string }
}

/** Le clavier du téléphone : où sont les lettres, et celles qui se cachent sous une autre. */
export interface DoorKeyboard {
  /** Sur le signet. */
  tab: string
  kicker: string
  title: string
  text: string[]
  /** Le mot reçu, en haut de l'écran, et de qui. */
  received: { from: string; phrase: DoorPhrase }
  /** Ce qu'on cherche, l'un après l'autre : une lettre, un signe, puis un mot entier. */
  missions: { ask: string; type: string; /** Ce qu'on entend quand c'est écrit. */ say?: Glyph; hint: string; done: string }[]
  /** Quand tout est trouvé. */
  after: string
  /** Le nom de chaque signe qu'on pose sur une lettre : sa touche le dit. */
  signs: { sign: string; say: Glyph }[]
  notes: Note[]
  /** Comment ajouter l'arabe à son propre téléphone. */
  phones: { title: string; text: string[]; items: { name: string; steps: string[] }[] }
}

/** Un mot de la dictée, dit tout seul, et ce qui peut y tromper. */
export interface DictationWord extends Glyph {
  traps?: { trap: Trap; text: string }[]
}

/** La dictée : les phrases de `photos.items`, mot après mot, sans jamais les montrer avant qu'on les ait écrites. */
export interface DoorDictation {
  title: string
  /** Comment on fait, un temps après l'autre. */
  steps: { title: string; text: string }[]
  /** Un mot par mot de la phrase, dans l'ordre. */
  lines: DictationWord[][]
  /** Le nom de chaque piège, pour dire lequel a trompé, et le signet où le revoir. */
  traps: Record<Trap, { name: string; tab: string }>
  /** Quand les cinq phrases sont écrites. */
  done: { title: string; text: string[]; whole: string; caught: string; clear: string }
}

/** Une photo ou un dessin : la phrase écrite au dos ou dessous, mot à mot, et ce qu'on y voit. */
export interface Photo extends DoorPhrase {
  image: PhotoName
  gloss: string[]
  caption: string
  /** Le point qui ferme la ligne, sur une page à lire d'un bout à l'autre. */
  mark?: string
}

/** Quelques phrases de l'histoire à écrire à l'oreille, avec la dictée et le clavier de la porte 12. On ne les entend qu'en entier : leurs mots (`parts`) n'ont pas tous leur son à eux. */
export interface DoorSpelling extends Omit<DoorDictation, 'lines'> {
  /** Sur le signet. */
  tab: string
  sheet: Pick<DoorStory['photos'], 'kicker' | 'title' | 'text' | 'items' | 'note'>
  parts: DictationWord[][]
  /** Où revoir un piège. */
  where: string
  /** Cette porte-là, quand la page y mène d'un lien. */
  door?: number
  signs: DoorKeyboard['signs']
}

/** Les trois questions qu'on pose à une phrase, et le fil qui l'attache à celle d'avant. */
export type Role = 'qui' | 'quoi' | 'ou'

/** Une phrase de la page : ses mots un par un, puis ses morceaux, chacun avec son rôle. */
export interface PageLine {
  words: Glyph[]
  roles: [role: Role | 'fil', text: string][]
  /** Ce qu'on répond à chaque question. Quand rien n'est écrit, la réponse dit où chercher. */
  tells: Record<Role, string>
}

/** Les phrases de la porte, une fois attachées : une page, avec un début, un milieu et une fin. */
export interface DoorPage {
  /** Ce qui est écrit tout en haut. */
  title: DoorPhrase
  /** Une par phrase de `photos.items`. */
  lines: PageLine[]
  /** Ses trois moments, et combien de phrases chacun prend. */
  parts: { title: string; text: string; lines: number }[]
  /** Comment on la relit : au doigt, phrase par phrase, d'un trait. */
  reread: { tab: string; title: string; text: string[]; steps: { title: string; text: string; done: string }[]; after: string }
}

/** Un pas de la première porte, pour qui n'a jamais lu une lettre arabe : une seule idée nouvelle à la fois. */
export interface StepPage extends Omit<NewPage, 'mouth' | 'practice'> {
  step: 'sens' | 'lettre' | 'courtes' | 'longues' | 'tanwin' | 'visages'
  /** Sur le signet. */
  tab: string
  /** Le nom de la page, à voix haute. */
  called: string
  kicker: string
  /** Ce que dit le dessin quand on le touche. */
  model: Glyph
  mouth?: string
  /** Un coup d'œil sur toutes les lettres. */
  alphabet?: { title: string; text: string }
  /** Des sons de la lettre, ligne par ligne : `a`, `aa`, `an`… */
  tiles?: { title: string; text: string; rows: { label: string; files: string[] }[] }
  /** Comment elle change de forme selon sa place. */
  hands?: string
  /** Des sons qui ne veulent rien dire, et la page le dit. */
  drill?: { title: string; text: string; items: Glyph[] }
  practice?: Practice<ImageName>
  /** Combien d'étiquettes on sait lire une fois la page tournée. */
  reads: number
}

/** Une question du défi : une image, un texte arabe à lire ou un signe tout seul (`alone`), et des cases qui disent leur mot, en arabe ou en français (`label`). */
export interface DoorQuestion {
  ask: string
  image?: ImageName
  show?: string
  alone?: string
  choices: { label?: string; say: Glyph }[]
  answer: number
  explain: string
}

export interface DoorStory {
  /** Les lettres françaises ne viennent qu'au toucher, d'un bout à l'autre de la porte. */
  aide?: 'toucher'
  cover: {
    image: CouvertureName
    text: string[]
    letter: { text: string; from: string }
    after: string[]
    people: { who: 'yusuf' | 'layla' | 'ensemble' | 'bilal' | 'karim' | 'yunus' | 'ane' | 'mere' | 'ghalib' | 'chat' | 'rashid' | 'fatima' | 'grandpere' | 'papa'; name: string; text: string }[]
    goals: string[]
    /** `door` : la porte où cette phrase se lira, quand le chemin est encore devant. */
    path: { kicker: string; phrase: DoorPhrase; door?: number }[]
    /** À la première porte, le chemin est devant. */
    ahead?: boolean
  }
  /** Rien avant la première porte. */
  before?: {
    title: string
    text: string[]
    words: DoorWord[]
    /** Des mots que rien n'a présentés, mais dont on connaît toutes les lettres. */
    fresh?: { title: string; text: string; words: DoorWord[] }
    notes: Note[]
    /** `groups` : combien de mots se lisent à chaque souffle. */
    pair?: { title: string; phrase: DoorPhrase; groups?: number[]; text: string }
    practice: Practice<ImageName>
    /** Combien de mots de la porte on lit avant de commencer. */
    start: string
  }
  letters: (LetterPage | SignPage | BridgePage | LinkPage | TrapPage | MomentPage | MushafPage | SurahPage | StepPage)[]
  /** Les phrases de la porte et leurs images. */
  photos: {
    /** Sur le signet. */
    tab: string
    kicker: string
    title: string
    text: string[]
    items: Photo[]
    /** Ce qu'on retourne, quand ce n'est ni une photo ni un dessin. */
    turn?: { face: string; text: string }
    /** Les phrases se sont décollées : l'ordre où on les remet sous leur dessin. Sinon, elles sont au dos des images, qu'on retourne. */
    order?: number[]
    /** Les images sont sous des volets en papier, qu'on ouvre après avoir lu la phrase écrite dessus. */
    flaps?: boolean
    /** Au bas de chaque page, les phrases qui se découvrent peu à peu ; `open` : ce qu'on dit d'une phrase lue en entier. */
    band: { title: string; open: string }
    note: Note
    /** Une petite scène, après les photos. */
    end?: { kicker: string; title: string; text: string[]; phrases: (DoorPhrase & { who: 'yusuf' | 'layla' | 'karim' })[] }
    /** L'histoire, à raconter sans les phrases. */
    tell?: { title: string; text: string }
    practice: Practice<ImageName>
  }
  /** Quand les phrases se tiennent : une seule image pour toutes, et de quoi les relire ensemble. */
  page?: DoorPage
  /** Quand on ne les lit pas, mais qu'on les écrit à l'oreille : elles viennent alors après l'écriture et le clavier. */
  dictation?: DoorDictation
  keyboard?: DoorKeyboard
  /** Quand elles font toute une histoire, une feuille par page : `photos.items` en garde une phrase par feuille. */
  tale?: DoorTale
  /** Quand les feuilles sont cachées dans un dictionnaire : `photos` est alors une page jamais vue. */
  hunt?: DoorHunt
  /** Quand la porte ouvre un Coran : la sourate remplace la page du Coran des autres portes, et `photos` est la page d'un vieux livre d'école. */
  surah?: DoorSurah
  school?: DoorSchool
  street?: DoorStreet
  spelling?: DoorSpelling
  /** Quand la porte finit le cours : ses derniers textes, puis l'épreuve, c'est-à-dire une page jamais vue (`photos`), une dictée (`spelling`), les sourates à relire et un bilan. */
  kept?: DoorKept
  unseen?: DoorUnseen
  reread?: DoorReread
  skills?: DoorSkills
  writing: {
    title: string
    text: string[]
    /** Le mot monté en l'écrivant : ce qui est tracé, la syllabe qu'on entend, et ce que fait la main. */
    build: { word: DoorPhrase; steps: { ink: string; letter: string; syllable: string; text: string }[] }
    tip: string
    /** Mots à tracer, sans leurs voyelles. */
    trace: (DoorPhrase & { bare: string })[]
    /** Une phrase de la porte à recopier : `trace` donne alors ses mots, dans l'ordre. */
    copy?: DoorPhrase
    /** La petite dictée, lettre après lettre ; rien quand une vraie dictée suit. */
    dictation?: DoorPhrase[]
    dictationTitle?: string
    /** Sur le clavier de la dictée, chaque touche dit le nom de sa lettre ; l'atelier n'a jamais enregistré celui de l'alif. */
    alif: Glyph
  }
  /** Quand toutes les lettres sont connues : l'alphabet entier, un mot par lettre, et les phrases des portes d'avant à relire. */
  alphabet?: {
    /** Sur le signet. */
    tab: string
    title: string
    text: string[]
    /** Un mot par lettre, dans l'ordre de l'alphabet. */
    words: DoorWord[]
    /** Des lettres qui vont ensemble, et ce qu'elles ont en commun. */
    groups: { label: string; letters: string; text: string }[]
    /** La phrase de chaque porte, de la première à celle-ci. */
    doors: { title: string; text: string; phrases: DoorPhrase[] }
  }
  quran?: {
    title: string
    text: string[]
    word: DoorPhrase
    /** Les syllabes du mot : la lettre, et le nom de sa syllabe (`a`, `uu`, `un`). */
    syllables?: { letter: string; file: string }[]
    /** Ou bien les deux mots qui le forment, et le pont entre eux. */
    crossing?: Crossing
    /** Ou bien ses deux écritures : celle de tous les jours, et celle du Coran. */
    spellings?: { where: string; ar: string; text: string }[]
    meaning: string[]
    verse: DoorPhrase & Heard & { source: string }
    /** Le verset d'avant, quand les deux se tiennent. */
    previous?: DoorPhrase & Heard & { source: string }
    around: string[]
    /** D'autres mots du Coran, et ce qui les présente. Un verset entier (`recited`) est lu par son récitateur, comme celui de la porte. */
    othersText: string
    others: (DoorPhrase & Heard & { source: string })[]
    /** Le verset de la porte est long : ceux qu'on connaît déjà passent sous les deux pages, le premier à gauche, les autres à droite. */
    below?: boolean
    note: string
  }
  challenge: DoorQuestion[]
  /** La dernière page : le chemin parcouru, ce qu'on trouve encore, et une phrase où il manque des lettres ; quand on les connaît toutes, une phrase à lire. */
  end: {
    count: string
    title: string
    text: string[]
    image: 'carton' | 'sonnette' | 'oreilles' | 'coin' | 'fenetre' | 'verre' | 'septieme' | 'pas' | 'signature' | 'page' | 'pull' | 'sechoir' | 'deuxenfants' | 'roule' | 'mouchoir' | 'valises'
    /** Une trouvaille qu'on sait lire, puis ce qui mène à la phrase. */
    found?: { phrase: DoorPhrase; /** On la lit d'abord : son sens ne vient qu'une fois touchée. */ hidden?: boolean; after: string[] }
    phrase: string | DoorPhrase
    /** La phrase se lit d'abord ; son sens ne vient qu'une fois touchée. */
    hidden?: boolean
    after: string[]
  }
  /** Ce qui s'ajoute aux mots de la porte dans la révision, quand ils sont trop peu. */
  review?: DoorPhrase[]
  lesson: Section[]
}

/** Une porte, avec ou sans livre : son nom et son mot magique. `adventure` : son ancienne leçon ; depuis la onzième, il n'y en a plus. */
export interface Door {
  n: number
  name: string
  word: Adventure['word']
  adventure?: Adventure
}
export const allDoors: Door[] = [
  ...allAdventures.map((adventure) => ({ n: adventure.n, name: doorName(adventure), word: adventure.word, adventure })),
  ...doorBook.filter(({ n }) => !adventureOf(ADVENTURE_COURSE, n)).map(({ n, title, word }) => ({ n, name: title, word: word! })),
]
export const doorOf = (course: string, n: number): Door | undefined => (course === ADVENTURE_COURSE ? allDoors.find((door) => door.n === n) : undefined)

export const doorStoryOf = (course: string, n: number) => (course === ADVENTURE_COURSE ? doorBook.find((door) => door.n === n) : undefined)
export const loadDoorStory = (n: number): Promise<DoorStory> => {
  const load = doorFiles[`/src/data/portes/${String(n).padStart(2, '0')}.ts`]
  return load ? load() : Promise.reject(new Error(`Porte introuvable : ${n}`))
}

const LETTERS = new Map(allAdventures.flatMap(({ letters }) => letters.map((letter) => [letter.ar, letter] as const)))
/** Une hamza sur sa chaise reste une hamza ; un wâw qui se dit « w » reste un wâw. */
const plain = (ar: string) => (GLIDES.includes(ar) ? ar[0]! : /^[أإآؤئ]$/.test(ar) ? 'ء' : ar)
export const letterOf = (ar: string): Letter => LETTERS.get(plain(ar))!
/** Le nom d'une lettre, à entendre. */
export const letterTrackOf = (ar: string): AudioTrack => letterTrack(letterOf(ar))

/** Les signes qui ont leur page, comme une lettre : leur porte, comment on les montre, comment on les appelle. */
const SIGNS: Record<string, { door: number; shown: string; called: string; name: Glyph }> = {
  [SHADDA]: { door: 4, shown: 'ــّـ', called: 'la shadda', name: { ar: 'شَدَّة', tr: 'shadda' } },
  ة: { door: 4, shown: 'ة', called: 'le tâʾ marbûṭa', name: { ar: 'تَاء مَرْبُوطَة', tr: 'tâʾ marbûṭa' } },
  ى: { door: 6, shown: 'ى', called: 'l’alif maqṣûra', name: { ar: 'أَلِف مَقْصُورَة', tr: 'alif maqṣûra' } },
  [SILENT]: { door: 7, shown: 'الـّـ', called: 'le lâm qui se tait', name: { ar: 'لَام شَمْسِيَّة', tr: 'lâm shamsiyya' } },
}
/** Une lettre ou un signe : ce qui s'affiche, son nom en français, et son nom à entendre. */
export const showOf = (ar: string): string => SIGNS[ar]?.shown ?? plain(ar)
export const nameOf = (ar: string): string => SIGNS[ar]?.called ?? letterOf(ar).tr
export const nameTrack = (ar: string): AudioTrack => (SIGNS[ar] ? wordTrack(SIGNS[ar].name) : letterTrack(letterOf(ar)))
/** La lettre ou le signe qu'une page apprend ; une liaison, un lien, un piège, un moment, une page du muṣḥaf ou une sourate n'en apprennent aucun. */
export const learnedIn = (page: DoorStory['letters'][number]): string => ('step' in page ? 'ب' : 'bridge' in page || 'link' in page || 'trap' in page || 'moment' in page || 'mushaf' in page || 'surah' in page ? '' : 'sign' in page ? page.sign : (GLIDES.find((glide) => glide[0] === page.letter) ?? page.letter))

/** L'alphabet, dans l'ordre : vingt-huit lettres. La hamza n'a pas de place à elle. */
export const ALPHABET = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'

/** Les exercices d'une porte, dans l'ordre. */
export const practicesOf = ({ before, letters, photos, street, kept }: DoorStory) => [...(before ? [before.practice] : []), ...letters.flatMap(({ practice }) => practice ?? []), ...(street ? [street.practice] : []), ...(kept?.pages.map(({ practice }) => practice) ?? []), photos.practice]
/** Les mots illustrés d'une porte : ceux de ses pages, et ceux des portes d'avant, qui ne servent que de cases. */
export const wordsOf = (story: DoorStory): DoorWord[] => [
  ...(story.before?.words ?? []),
  ...(story.before?.fresh?.words ?? []),
  ...story.letters.flatMap(({ words }) => words),
  ...(story.alphabet?.words ?? []),
  ...(story.street?.words ?? []),
  ...(story.hunt?.words ?? []),
  ...(story.school?.words.items ?? []),
  ...(story.kept?.pages.flatMap(({ words }) => words.items) ?? []),
  ...practicesOf(story).flatMap((practice) => (practice.kind === 'choix' ? practice.rounds.flatMap(({ choices }) => choices) : [])).filter((choice): choice is DoorWord => 'fr' in choice),
]

/** Combien de signes séparent deux mots écrits. */
function gap(a: string, b: string): number {
  let row = [...Array(b.length + 1).keys()]
  for (const [i, x] of [...a].entries()) row = [...b].reduce((next, y, j) => [...next, Math.min(next[j]! + 1, row[j + 1]! + 1, row[j]! + Number(x !== y))], [i + 1])
  return row[b.length]!
}
const ASKED: Question['kind'][] = ['sens', 'arabe', 'lecture']
/**
 * La révision d'une porte : ses mots en cartes, et douze questions sur eux. Les mauvaises cases sont les mots de la porte
 * qui s'écrivent presque comme le bon : il faut lire jusqu'au bout. Dans une porte qui retire les lettres françaises, ni les cartes ni les questions n'en montrent.
 */
export function reviewOf({ before, letters, street, hunt, aide, school, kept, review = [] }: DoorStory): Pick<Chapter, 'cards' | 'examples' | 'vocabulary' | 'quiz'> {
  const words: DoorPhrase[] = [...(before?.fresh?.words ?? []), ...letters.flatMap((page) => page.words), ...(street?.words ?? []), ...(school?.words.items ?? []), ...(kept?.pages.flatMap((page) => page.words.items) ?? []), ...review]
  const arabe = Boolean(hunt || aide)
  // Une syllabe n'a pas de sens : on demande seulement comment elle se lit.
  const asked: Question['kind'][] = review.length ? ['lecture'] : arabe ? ASKED.filter((kind) => kind !== 'lecture') : ASKED
  const quiz = Array.from({ length: 12 }, (_, i): Question => {
    const word = words[Math.floor((i * words.length) / 12)]!
    const kind = asked[i % asked.length]!
    const answer = (i * 3 + 1) % 4
    const near = words.filter(({ fr }) => fr !== word.fr).sort((a, b) => gap(a.ar, word.ar) - gap(b.ar, word.ar))
    const choices = [...near.slice(0, answer), word, ...near.slice(answer, 3)]
    return { kind, prompt: { sens: word.ar, arabe: word.fr, lecture: word.tr }[kind], choices: choices.map(({ ar, fr }) => (kind === 'sens' ? fr : ar)), answer }
  })
  return { cards: words.map(({ ar, tr, fr }) => ({ ar, term: arabe ? '' : tr, fr })), examples: [], vocabulary: [], quiz }
}

/** Une syllabe déjà enregistrée : `syllableOf('ك', 'i')` donne *ki*. */
export const syllableOf = (letter: string, file: string) => syllableTrack(letterOf(letter), syllablesOf(letterOf(letter)).find((syllable) => syllable.file === file)!)

/**
 * Les lettres qu'on sait lire avant une porte ; l'alif, le wâw et le yâʾ allongent les voyelles dès la première.
 * « w » et « y » ne sont à l'encre pâle qu'à la porte 5, où ils s'apprennent : les portes d'avant n'en parlent pas.
 */
export const lettersBefore = (n: number): string[] => ['ا', 'و', 'ي', ...(n === 5 ? [] : GLIDES), ...allAdventures.filter((door) => door.n < n).flatMap(({ letters }) => letters.map(({ ar }) => ar)), ...Object.keys(SIGNS).filter((sign) => SIGNS[sign]!.door < n)]
/** Les lettres nouvelles d'une porte, dans l'ordre ; aucune depuis la dixième. */
export const lettersOfDoor = (n: number): string[] => adventureOf(ADVENTURE_COURSE, n)?.letters.map(({ ar }) => ar) ?? []

/** Tous les textes arabes à entendre dans une porte, avec l'endroit où ils sont écrits. Utilisé par `npm run audio`. */
export function* glyphsOf(value: unknown, place = ''): Generator<[place: string, item: Heard]> {
  if (!value || typeof value !== 'object') return
  const { ar, tr, recited } = value as Partial<Heard>
  if (typeof ar === 'string' && typeof tr === 'string') yield [place, { ar, tr, recited }]
  for (const [key, item] of Object.entries(value)) {
    // Les pièces d'un montage se regardent ; seul son résultat s'écoute.
    if (key !== 'parts') yield* glyphsOf(item, place ? `${place}.${key}` : key)
  }
}

/**
 * Tous les sons d'une porte, chacun une fois : ses textes, ses lettres et leurs syllabes, celles du mot qu'on monte et du mot du Coran,
 * les touches de la dictée, et les lettres qu'une phrase annonce pour plus tard.
 */
export function soundsOf(n: number, story: DoorStory): AudioTrack[] {
  const before = lettersBefore(n)
  const letters = lettersOfDoor(n)
  const known = [...before, ...story.letters.map(learnedIn)]
  const later = [...story.photos.items.flatMap(({ ar }) => missingIn(ar, new Set(before))), ...(typeof story.end.phrase === 'string' ? missingIn(story.end.phrase, new Set(known)) : [])]
  const syllables = [...(story.quran?.syllables ?? []), ...story.writing.build.steps.map(({ letter, syllable }) => ({ letter, file: syllable }))]
  const tracks = [
    ...[...glyphsOf(story)].map(([, item]) => pageTrack(n, item)),
    ...letters.map(letterOf).flatMap((letter) => syllablesOf(letter).map((syllable) => syllableTrack(letter, syllable))),
    ...syllables.map(({ letter, file }) => syllableOf(letter, file)),
    ...(story.letters.some((page) => 'step' in page && page.alphabet) ? [...ALPHABET].filter((letter) => LETTERS.has(letter)).map(letterTrackOf) : []),
    // Le nom de l'alif, qu'aucune porte ne présente, est écrit dans la page.
    ...[...known, ...later].filter((letter) => SIGNS[letter] || LETTERS.has(plain(letter))).map(nameTrack),
  ]
  return [...new Map(tracks.map((track) => [track.src, track])).values()]
}
