/**
 * Porte 15, « Ouvrir le Coran » : aucune lettre nouvelle. On ouvre un Coran imprimé, on y reconnaît ce qu'on sait déjà, on apprend ses signes un par un,
 * et l'endroit où l'on respire ; puis on lit al-Fâtiḥa, verset après verset.
 *
 * Les versets viennent de `versets.json`, que `essai/recitations/textes.mjs` écrit d'après ses sources, et compare signe par signe : ici, on n'en recopie aucun à la main.
 * Un verset touché est récité en entier. Aucun de ses mots n'a de son à lui, et aucun n'entre dans un exercice, dans la dictée ni sur l'ardoise.
 *
 * La vieille page est un texte de l'ancienne dernière leçon (`src/data/courses/lire-l-arabe/10.json`), « La prière est le pilier de la religion » : elle est entière, coupée en neuf phrases, et rien n'y est changé.
 * « Je suis musulman » et l'arrivée à Médine attendent la porte 16.
 *
 * Les lettres françaises ne viennent qu'au toucher, jamais sous un verset, et le texte n'en écrit aucune (`*…*`) : `npm run livres` le vérifie.
 */
import { motsDe } from '../../lib/mushaf'
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord, StoryLine, StoryWord, Verse } from '../portes'
import VERSETS from './versets.json'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })
const dit = (ar: string, tr: string): Glyph => ({ ar, tr })
const entendu = ({ ar, tr }: Glyph): Glyph => ({ ar, tr })
const texte = ({ ar, tr, fr }: DoorPhrase): DoorPhrase => ({ ar, tr, fr })

/** Un mot d'une phrase et son sens, puis, s'il en cache un, le mot connu qu'on y retrouve. */
const un = (text: string, fr: string, inside?: DoorPhrase): StoryWord => ({ text, fr, ...(inside && { inside: texte(inside) }) })
/** Un mot qui a son propre son : touché, il se dit tout seul. */
const seul = (item: DoorPhrase, fr = item.fr): StoryWord => ({ text: item.ar, fr, say: entendu(item) })
/** Un mot attaché à la phrase d'avant : son fil est en rouge. */
const fil = (thread: string, word: StoryWord): StoryWord => ({ ...word, thread })
/** Une phrase, le dessin qui la montre, le signe qui la suit dans le texte, combien de mots par souffle, et ses mots. */
const ligne = (scene: number, line: DoorPhrase, mark: StoryLine['mark'], groups: number[], ...words: StoryWord[]): StoryLine => ({ ...line, scene, mark, groups, words })

type Place = keyof typeof VERSETS
/** `mushaf` : l'écriture des Corans imprimés, au sukûn rond. `fahd` : la copie du Complexe du roi Fahd, à Médine, où il est ouvert. */
type Copie = 'mushaf' | 'fahd'
/** Un verset, tel que ses sources l'écrivent. Dans l'écriture de tous les jours, deux signes empilés sont rangés dans l'ordre d'Unicode, comme sur tout le site : ce sont les mêmes signes. `prise` : ce qui distingue sa récitation d'une autre, plus courte. */
const verset = (place: Place, sourate: string, tr: string, fr: string, { copie = 'mushaf', prise = '' }: { copie?: Copie; prise?: string } = {}): Verse => {
  const [chapitre = '', n = ''] = place.split(':')
  return { ar: VERSETS[place].courant.normalize('NFC'), mushaf: VERSETS[place][copie], tr, fr, source: `Coran, sourate ${sourate} (${chapitre}), verset ${n}`, recited: `${chapitre.padStart(3, '0')}-${n.padStart(3, '0')}${prise}` }
}
/** Un mot d'un verset au milieu d'une phrase en français : 0 pour le premier. */
const coran = (place: Place, at: number, copie: Copie = 'mushaf') => `﴿${motsDe(VERSETS[place][copie])[at]}﴾`

// Portes 3 à 14
const GRAND_PERE = mot('grandpere', 'جَدِّي', 'jaddî', 'mon grand-père')
const LUNETTES = mot('lunettes', 'نَظَّارَةٌ', 'naẓẓâratun', 'des lunettes')
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const PAGE = mot('unepage', 'صَفْحَةٌ', 'ṣafḥatun', 'une page')
const CLE = mot('cle', 'مِفْتَاحٌ', 'miftâḥun', 'une clé')
const SOLEIL = mot('soleil', 'شَمْسٌ', 'shamsun', 'un soleil')
const LUNE = mot('lune', 'قَمَرٌ', 'qamarun', 'une lune')
const CIEL = mot('ciel', 'سَمَاءٌ', 'samâʾun', 'un ciel')
const JOUR = mot('jour', 'يَوْمٌ', 'yawmun', 'un jour')
const NUIT = mot('nuit', 'لَيْلٌ', 'laylun', 'la nuit')
const COUCHANT = mot('couchant', 'مَغْرِبٌ', 'maghribun', 'un couchant')
const LE_SOLEIL = mot('lesoleil', 'الشَّمْسُ', 'ash-shamsu', 'le soleil')
const LE_CIEL = mot('leciel', 'السَّمَاءُ', 'as-samâʾu', 'le ciel')
const SUR_LE_LIVRE = mot('surlivre', 'عَلَى الْكِتَابِ', 'ʿala l-kitâbi', 'sur le livre')
const DANS_LA_MAISON = mot('dansmaison', 'فِي الْبَيْتِ', 'fi l-bayti', 'dans la maison')
const SALAM = mot('salam', 'سَلَامٌ', 'salâmun', 'la paix')
const FENETRE = mot('fenetre', 'نَافِذَةٌ', 'nâfidhatun', 'une fenêtre')
const POMME = mot('pomme', 'تُفَّاحَةٌ', 'tuffâḥatun', 'une pomme')
const PAPILLON = mot('papillon', 'فَرَاشَةٌ', 'farâshatun', 'un papillon')
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const MER = mot('mer', 'بَحْرٌ', 'baḥrun', 'une mer')
const LECON = mot('lecon', 'دَرْسٌ', 'darsun', 'une leçon')
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')
const CHAT = mot('chat', 'قِطٌّ', 'qiṭṭun', 'un chat')
const LION = mot('lion', 'أَسَدٌ', 'asadun', 'un lion')
const EAU = mot('eau', 'مَاءٌ', 'mâʾun', 'de l’eau')
const AVION = mot('avion', 'طَائِرَةٌ', 'ṭâʾiratun', 'un avion')
const REMEDE = mot('remede', 'دَوَاءٌ', 'dawâʾun', 'un médicament')
const DINER = mot('diner', 'عَشَاءٌ', 'ʿashâʾun', 'un dîner')
const VOITURE = mot('voiture', 'سَيَّارَةٌ', 'sayyâratun', 'une voiture')
const VELO = mot('velo', 'دَرَّاجَةٌ', 'darrâjatun', 'un vélo')
const LIRE = mot('lire', 'قَرَأَ', 'qaraʾa', 'il a lu')
const ENTENDRE = mot('entendre', 'سَمِعَ', 'samiʿa', 'il a entendu')
const SE_TAIRE = mot('setaire', 'سَكَتَ', 'sakata', 'il s’est tu')

const DORMIR = phrase('نَامَ', 'nâma', 'il s’est endormi')
const ARRIVER = phrase('وَصَلَ', 'waṣala', 'il est arrivé')
const LA_LUNE = phrase('الْقَمَرُ', 'al-qamaru', 'la lune')
const LE_LIVRE = phrase('الْكِتَابُ', 'al-kitâbu', 'le livre')
const LE_CIEL_I = phrase('السَّمَاءِ', 'as-samâʾi', 'le ciel')
const CELUI_QUI = phrase('الَّذِي', 'alladhî', 'celui qui')
const ELLE_LE_SUIT = phrase('تَلَاهَا', 'talâhâ', 'elle le suit')
const JOUR_DE = phrase('يَوْمِ', 'yawmi', 'jour de')
const ECOLE = phrase('مَدْرَسَةٌ', 'madrasatun', 'une école')
const ECOLE_ARRET = dit('مَدْرَسَة', 'madrasah')
const RAHIM = phrase('رَحِيمٌ', 'raḥîmun', 'miséricordieux')
const UN_NOM = phrase('اسْم', 'ism', 'un nom')
const PRIERE = phrase('صَلَاةٌ', 'ṣalâtun', 'une prière')
const CETTE = phrase('هَذِهِ', 'hâdhihi', 'voici, cette, ces')
const UN = phrase('أَحَدٌ', 'aḥadun', 'un, unique')
const TROIS = phrase('ثَلَاثَةٌ', 'thalâthatun', 'trois')
const NON = phrase('لَا', 'lâ', 'non, ne… pas')
const NOUS = phrase('نَحْنُ', 'naḥnu', 'nous')
const ELLE = phrase('هِيَ', 'hiya', 'elle')
const DANS = phrase('فِي', 'fî', 'dans')
const DE = phrase('مِنْ', 'min', 'de')
const SUR = phrase('عَلَى', 'ʿalâ', 'sur')
const LIS = phrase('اقْرَأْ', 'iqraʾ', 'lis !')
const SI_DIEU_VEUT = phrase('إِنْ شَاءَ اللَّهُ', 'in shâʾa llâhu', 'si Dieu le veut')
const LOUANGE = phrase('الْحَمْدُ لِلَّهِ', 'al-ḥamdu li-llâhi', 'Louange à Dieu,')

// Les noms des signes et des lettres
const FATHA = dit('فَتْحَة', 'fatḥa')
const DAMMA = dit('ضَمَّة', 'ḍamma')
const SHADDA = dit('شَدَّة', 'shadda')
const SUKUN = dit('سُكُون', 'sukûn')
const ALLONGER = dit('مَدّ', 'madd')
const ALIF = dit('ا', 'alif')
const SAD = dit('ص', 'ṣâd')
const AYN = dit('ع', 'ʿayn')
const MIM = dit('م', 'mîm')
const QAF = dit('ق', 'qâf')

// Autour du livre
const MUSHAF = phrase('مُصْحَف', 'muṣḥaf', 'un Coran imprimé')
const SOURATE = mot('sourate', 'سُورَةٌ', 'sûratun', 'une sourate')
const VERSET = mot('verset', 'آيَةٌ', 'âyatun', 'un verset')
const ARRETER = mot('arreter', 'قِفْ', 'qif', 'arrête-toi !')

// Les versets d'exemple, tous déjà récités dans une autre porte, sauf celui des points jumeaux
const PAIX = verset('36:58', 'Yâ-Sîn', 'salâmun qawlan min rabbin raḥîmin', 'Paix : parole d’un Seigneur miséricordieux.')
const CALCUL = verset('55:5', 'ar-Raḥmân', 'ash-shamsu wa-l-qamaru bi-ḥusbânin', 'Le soleil et la lune suivent un calcul précis.')
const PLUME = verset('96:4', 'al-ʿAlaq', 'alladhî ʿallama bi-l-qalami', 'qui a enseigné par la plume')
const LUNE_QUI_SUIT = verset('91:2', 'ash-Shams', 'wa-l-qamari idhâ talâhâ', 'et par la lune quand elle le suit,')
const JARDINS = verset('80:30', 'ʿAbasa', 'wa-ḥadâʾiqa ghulban', 'et des jardins touffus')
const CIEL_ELEVE = verset('88:18', 'al-Ghâshiya', 'wa-ila s-samâʾi kayfa rufiʿat', 'et le ciel, comment il a été élevé')
const SANS_AUCUN_DOUTE = verset('2:2', 'al-Baqara', 'dhâlika l-kitâbu lâ rayba fîhi hudan li-l-muttaqîna', 'C’est le Livre où il n’y a aucun doute, un guide pour ceux qui craignent Dieu.')
/** Le verset 19 de Yûsuf, d'un bout à l'autre. */
const caravane = (copie: Copie) =>
  verset('12:19', 'Yûsuf', 'wa-jâʾat sayyâratun fa-arsalû wâridahum fa-adlâ dalwahu qâla yâ bushrâ hâdhâ ghulâmun wa-asarrûhu biḍâʿatan wa-llâhu ʿalîmun bimâ yaʿmalûna', 'Une caravane arriva. Ils envoyèrent leur porteur d’eau, et il fit descendre son seau. Il dit : Bonne nouvelle ! Voici un garçon. Ils le cachèrent comme une marchandise, et Dieu savait bien ce qu’ils faisaient.', { copie, prise: '-entier' })

/** Les sept versets d'al-Fâtiḥa, et le sens de chacun de leurs mots, dans l'ordre. */
const FATIHA = (copie: Copie = 'mushaf') =>
  [
    { ...verset('1:1', 'al-Fâtiḥa', 'bismi llâhi r-raḥmâni r-raḥîmi', 'Au nom de Dieu, le Tout Miséricordieux, le Très Miséricordieux.', { copie }), gloss: ['au nom de', 'Dieu', 'le Tout Miséricordieux', 'le Très Miséricordieux'] },
    { ...verset('1:2', 'al-Fâtiḥa', 'al-ḥamdu li-llâhi rabbi l-ʿâlamîna', 'Louange à Dieu, Seigneur des mondes,', { copie }), gloss: ['la louange', 'à Dieu', 'Seigneur de', 'les mondes'] },
    { ...verset('1:3', 'al-Fâtiḥa', 'ar-raḥmâni r-raḥîmi', 'le Tout Miséricordieux, le Très Miséricordieux,', { copie }), gloss: ['le Tout Miséricordieux', 'le Très Miséricordieux'] },
    { ...verset('1:4', 'al-Fâtiḥa', 'mâliki yawmi d-dîni', 'Maître du jour du Jugement.', { copie }), gloss: ['Maître de', 'jour de', 'le Jugement'] },
    { ...verset('1:5', 'al-Fâtiḥa', 'iyyâka naʿbudu wa-iyyâka nastaʿînu', 'C’est Toi que nous adorons, et c’est à Toi que nous demandons de l’aide.', { copie }), gloss: ['c’est Toi que', 'nous adorons', 'et c’est à Toi que', 'nous demandons de l’aide'] },
    { ...verset('1:6', 'al-Fâtiḥa', 'ihdina ṣ-ṣirâṭa l-mustaqîma', 'Guide-nous sur le chemin droit,', { copie }), gloss: ['guide-nous', 'le chemin', 'droit'] },
    { ...verset('1:7', 'al-Fâtiḥa', 'ṣirâṭa lladhîna anʿamta ʿalayhim ghayri l-maghḍûbi ʿalayhim wa-la ḍ-ḍâllîna', 'le chemin de ceux que Tu as comblés de bienfaits, non pas de ceux qui ont encouru la colère, ni des égarés.', { copie }), gloss: ['le chemin de', 'ceux que', 'Tu as comblés de bienfaits', 'sur eux', 'non pas de', 'ceux qui ont encouru la colère', 'sur eux', 'ni', 'les égarés'] },
  ] as const
const [BASMALA, V2, , V4, V5, , V7] = FATIHA()
const [, , , V4_MEDINE, V5_MEDINE] = FATIHA('fahd')
/** Sans le sens de ses mots, qui ne sert que sur la page de la sourate. */
const sansSens = ({ gloss: _gloss, ...verse }: Verse & { gloss: readonly string[] }): Verse => verse

// La vieille page
const PRIERES = mot('prieres', 'الصَّلَوَاتُ', 'aṣ-ṣalawâtu', 'les prières')
const BIENFAIT = mot('bienfait', 'نِعْمَةٌ', 'niʿmatun', 'un bienfait')
const EPREUVE = mot('epreuve', 'امْتِحَانٌ', 'imtiḥânun', 'une épreuve, un examen')
const REPARATION = mot('reparation', 'إِصْلَاحٌ', 'iṣlâḥun', 'une réparation')
const REUSSIR = mot('reussir', 'فَازَ', 'fâza', 'il a réussi')
const PERDRE = mot('perdre', 'خَسِرَ', 'khasira', 'il a perdu')

const MUSULMANS = phrase('نَحْنُ مُسْلِمُونَ', 'naḥnu muslimûna', 'nous sommes musulmans,')
const CINQ_PRIERES = phrase('وَاللَّهُ تَعَالَى فَرَضَ عَلَيْنَا خَمْسَ صَلَوَاتٍ فِي الْيَوْمِ وَاللَّيْلَةِ', 'wa-llâhu taʿâlâ faraḍa ʿalaynâ khamsa ṣalawâtin fi l-yawmi wa-l-laylati', 'et Dieu, le Très-Haut, nous a prescrit cinq prières, le jour et la nuit.')
const LEURS_NOMS = phrase('وَهِيَ الصُّبْحُ وَالظُّهْرُ وَالْعَصْرُ وَالْمَغْرِبُ وَالْعِشَاءُ', 'wa-hiya ṣ-ṣubḥu wa-ẓ-ẓuhru wa-l-ʿaṣru wa-l-maghribu wa-l-ʿishâʾu', 'Ce sont celles du matin, de midi, de l’après-midi, du coucher du soleil et de la nuit.')
const LES_DEUX = phrase('هَذِهِ الصَّلَوَاتُ نِعْمَةٌ وَامْتِحَانٌ', 'hâdhihi ṣ-ṣalawâtu niʿmatun wa-mtiḥânun', 'Ces prières sont un bienfait et une épreuve.')
const RAPPROCHENT = phrase('نِعْمَةٌ لِأَنَّهَا تُقَرِّبُ الْعَبْدَ مِنْ رَبِّهِ', 'niʿmatun li-annahâ tuqarribu l-ʿabda min rabbihi', 'Un bienfait, parce qu’elles rapprochent le serviteur de son Seigneur,')
const AIDENT = phrase('وَتُعِينُهُ عَلَى إِصْلَاحِ نَفْسِهِ', 'wa-tuʿînuhu ʿalâ iṣlâḥi nafsihi', 'et qu’elles l’aident à se corriger lui-même.')
const REUSSIT = phrase('وَهِيَ امْتِحَانٌ لِأَنَّ مَنْ أَقَامَهَا فَازَ', 'wa-hiya mtiḥânun li-anna man aqâmahâ fâza', 'Et elles sont une épreuve, parce que celui qui les accomplit réussit,')
const PERD = phrase('وَمَنْ تَرَكَهَا خَسِرَ الدُّنْيَا وَالْآخِرَةَ', 'wa-man tarakahâ khasira d-dunyâ wa-l-âkhirata', 'et celui qui les délaisse perd ce monde et l’autre.')
/** Le bout de la phrase à recopier, déjà enregistré ainsi. */
const BIENFAIT_ET_EPREUVE = phrase('نِعْمَةٌ وَامْتِحَانٌ', 'niʿmatun wa mtiḥânun', 'un bienfait et une épreuve')

const BANDE = { title: 'La première page', closed: 'Le livre est encore fermé', open: 'Touche un verset : tu l’entends en entier.' }

export default {
  aide: 'toucher',

  cover: {
    image: 'fauteuil',
    text: [
      'Mardi soir. Tous les soirs, après le repas, Jaddî lit une page de son Coran. Une seule. Il s’assoit dans le même fauteuil, et il sort le livre de son sac en tissu. Ce sac-là ne touche jamais le sol.',
      'Ce soir, il a ouvert le livre. Il l’a approché, il l’a éloigné, et il l’a refermé. « Quelqu’un a vu mes lunettes ? »',
      'On cherche partout. Sous les coussins, il y a deux billes et une datte. Sous le chat, il n’y a que le fauteuil. Yûsuf va même voir dans le frigo. « On ne sait jamais. »',
      'Laylâ écrit à Bilâl, qui perd les siennes une fois par semaine. Pour les lunettes, il n’a pas d’idée. Pour le livre, si.',
    ],
    letter: { text: 'Et si quelqu’un lisait à sa place ? Commencez par le commencement. La première page n’a que sept versets, et vous savez déjà en lire plus que vous ne croyez. Regardez bien les petits signes, au-dessus des lettres. Ils n’ont pas toujours été là. On les a ajoutés plus tard, pour aider ceux qui lisent. Alors laissez-vous aider.', from: 'Bilâl, qui, lui, a retrouvé les siennes' },
    after: [
      'Jaddî tend le livre à Yûsuf, à deux mains. « Ce soir, c’est toi qui lis. Tu seras mes yeux. »',
      'Yûsuf regarde ses doigts. Il y a encore du miel dessus. Il court se laver les mains.',
      'Quand il revient, tout le monde s’est assis. Depuis hier, il lit sans les petites lettres françaises. Ce soir, il n’y en aura pas non plus. Dans ce livre-là, il n’y en a jamais eu.',
    ],
    people: [
      { who: 'grandpere', name: 'Jaddî', text: 'veut dire « mon grand-père ». Il lit une page tous les soirs, quand il a ses lunettes.' },
      { who: 'yusuf', name: 'Yûsuf', text: 'va lire à voix haute, et ce soir, quelqu’un compte sur lui.' },
      { who: 'layla', name: 'Laylâ', text: 'a son Coran à elle, et son carnet. Elle cherche encore les lunettes.' },
      { who: 'bilal', name: 'Bilâl', text: 'répond de loin, comme d’habitude.' },
      { who: 'chat', name: 'Le chat', text: 'n’a rien vu, et ne se lèvera pas pour si peu.' },
    ],
    goals: ['ouvrir un Coran imprimé, et t’y retrouver', 'reconnaître ses signes : la petite tête de ص, le petit alif, le sukûn et la vague', 'savoir où l’on s’arrête, et où l’on continue', 'lire al-Fâtiḥa, verset par verset', 'lire une vraie page d’un vieux livre d’école'],
    path: [
      { kicker: 'une clé', phrase: texte(CLE) },
      { kicker: 'un vélo', phrase: texte(VELO) },
      { kicker: 'un livre', phrase: MUSHAF },
    ],
  },

  before: {
    title: 'Ce que tu sais déjà',
    text: [
      'Yûsuf pose le livre sur ses genoux, et il ne l’ouvre pas tout de suite. Il compte sur ses doigts ce qu’il sait faire. Les vingt-huit lettres. Les voyelles, la shadda, le tanwîn. Les ponts entre deux mots. Et depuis hier, lire sans regarder en dessous.',
      '« Alors, il me manque quoi ? » « Presque rien, dit Jaddî. Quelques petits signes. »',
      'Avant d’ouvrir, relis six mots de tous les jours. Quatre d’entre eux t’attendent dans le livre, habillés autrement.',
    ],
    words: [GRAND_PERE, LUNETTES, LIVRE, SOLEIL, CIEL, JOUR],
    notes: [
      {
        title: 'Le Coran et le muṣḥaf',
        words: [{ ...son(MUSHAF), fr: MUSHAF.fr }],
        points: [
          'Le Coran, c’est le texte. On peut le lire, l’écouter, ou le savoir par cœur.',
          'Le muṣḥaf, c’est le livre où il est écrit, avec ses pages et sa couverture. C’est ce que Jaddî garde dans son sac.',
          'Il a cent quatorze chapitres, qu’on appelle des sourates. Chaque sourate est faite de versets.',
        ],
      },
      {
        title: 'Comment on lit, ce soir',
        points: [
          'Tu lis d’abord, à voix haute. Ensuite tu touches, et un récitateur dit le verset en entier.',
          'Ici, un mot du Coran ne se dit jamais tout seul. Touche-le, et tu entends tout son verset.',
          'Le sens attend derrière un bouton. Essaie de lire avant de le demander.',
          'Sous un mot de tous les jours, les lettres françaises viennent si tu le touches. Sous un verset, jamais.',
        ],
      },
    ],
    pair: {
      title: 'Trois mots, deux souffles',
      phrase: SI_DIEU_VEUT,
      groups: [2, 1],
      text: 'C’est ce que Laylâ a répondu à son frère, hier soir, quand il a demandé : « Et là-dedans, je pourrais lire toute une page ? » Dis-le en deux souffles. Nous y voilà.',
    },
    practice: {
      kind: 'choix',
      title: 'Avant d’ouvrir le livre',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Qu’est-ce que Jaddî cherche ?', choices: [CLE, LUNETTES, LIVRE], answer: 1, hint: 'Sans elles, il ne voit que du gris.', explain: 'نَظَّارَةٌ, des lunettes. On les a cherchées même dans le frigo.' },
        { ask: 'Où est écrit « mon grand-père » ?', choices: [son(LIVRE), son(SOLEIL), son(GRAND_PERE)], answer: 2, explain: 'جَدِّي. Le ي du bout dit « mon ».' },
        { ask: 'Qu’est-ce que c’est ?', ...son(CIEL), choices: [CIEL, MER, LUNE], answer: 0, explain: 'سَمَاءٌ, un ciel. Tu vas le revoir avec une vague au-dessus.' },
        { ask: 'Et ici ?', ...son(JOUR), choices: [NUIT, JOUR, COUCHANT], answer: 1, explain: 'يَوْمٌ, un jour. Il est sur la première page, dans le quatrième verset.' },
        { ask: 'Comment s’appelle le livre où le Coran est écrit ?', choices: [son(PAGE), son(MUSHAF), son(LECON)], answer: 1, hint: 'Il est dans le carnet de Laylâ, un peu plus haut.', explain: 'مُصْحَف. Le Coran, c’est le texte. Le muṣḥaf, c’est le livre.' },
      ],
    },
    start: 'Sur sa première page, il y a vingt-neuf mots. Ouvre-le : ceux que tu sais déjà lire seront à l’encre noire.',
  },

  letters: [
    {
      mushaf: 'livre',
      tab: 'Le livre',
      called: 'Le livre',
      kicker: 'Avant les signes',
      title: 'La première page',
      text: [
        'Yûsuf soulève la couverture, et il tombe sur la dernière page. « De l’autre côté », dit Jaddî. Bien sûr. Une ligne d’arabe commence à droite, et le livre aussi.',
        'Voilà la première page. Tout en haut, un cadre, avec un nom dedans. Dessous, des lignes bien serrées. Et au milieu des lignes, de petits ronds, comme des soleils. Il n’y a ni point ni virgule, nulle part.',
        '« Regarde-la d’abord comme une image, dit Laylâ. Tu la liras après. »',
      ],
      memo: { image: 'livreparladroite', text: 'Le livre commence à droite, et il avance vers la gauche. Comme une ligne.' },
      model: entendu(MUSHAF),
      mouth: 'dans سُورَةٌ, une sourate, arrondis les lèvres et tiens le « ou ». Dans آيَةٌ, un verset, ouvre grand la bouche, et tiens le « â ».',
      guide: {
        title: 'Un cadre, une phrase, un rond',
        text: 'Voici le haut de la page. Les deux lignes écrites se touchent : lis, puis écoute.',
        verses: [BASMALA, V2].map(sansSens),
        parts: [
          { title: 'Le cadre.', text: 'Il porte le nom de la sourate. Celle-ci s’appelle al-Fâtiḥa, « celle qui ouvre ».' },
          { title: 'La basmala.', text: 'C’est ainsi qu’on appelle cette phrase. Elle est écrite en tête de toutes les sourates, sauf une. Ici, elle a un numéro : c’est le premier verset.' },
          { title: 'Un verset.', text: 'Un rond le suit, avec un numéro dedans. C’est toujours celui du verset que tu viens de finir.' },
        ],
        digits: { title: 'Les chiffres dans les ronds', text: 'Ils ne ressemblent pas aux nôtres. Al-Fâtiḥa a sept versets : en voici sept.' },
      },
      pairs: { kicker: 'Autour du livre', title: 'Quatre mots pour en parler', text: 'Les deux derniers sont neufs, et tu connais toutes leurs lettres.' },
      words: [PAGE, CLE, SOURATE, VERSET],
      notes: [
        {
          title: 'Celle qui ouvre',
          points: [
            'مِفْتَاحٌ, une clé. Trois de ses lettres parlent d’ouvrir : ف, ت, ح.',
            'Le nom d’al-Fâtiḥa est fait avec les mêmes. C’est elle qui ouvre le livre.',
            'فَتْحَة aussi, le petit trait du « a ». Pour dire « a », on ouvre la bouche.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Qu’as-tu vu ?',
        intro: 'Regarde encore le haut de la page, puis réponds.',
        rounds: [
          { ask: 'Qu’y a-t-il dans le cadre, tout en haut ?', choices: [{ label: 'le nom de la sourate', ...son(SOURATE) }, { label: 'le nom de Jaddî', ...son(GRAND_PERE) }, { label: 'le numéro de la page', ...son(PAGE) }], answer: 0, hint: 'Celui-ci dit al-Fâtiḥa.', explain: 'سُورَةٌ, une sourate. Son nom est dans le cadre.' },
          { ask: 'Tu arrives à ce rond. Quel verset viens-tu de finir ?', alone: '\u06DD\u0663', choices: [{ label: 'le premier', ...son(UN) }, { label: 'le troisième', ...son(TROIS) }], answer: 1, hint: 'Cherche ce chiffre sous le haut de la page.', explain: 'Le troisième. Le rond vient toujours après son verset.' },
          { ask: 'Al-Fâtiḥa, « celle qui ouvre ». Quel mot est de la même famille ?', choices: [son(PAGE), son(LIVRE), son(CLE)], answer: 2, hint: 'Cherche ف, puis ت, puis ح.', explain: 'مِفْتَاحٌ, une clé. Elle ouvre, elle aussi.' },
          { ask: 'Où est écrit « un verset » ?', choices: [son(SOURATE), son(VERSET), son(PORTE)], answer: 1, explain: 'آيَةٌ, un verset. سُورَةٌ, c’est la sourate entière.' },
        ],
      },
      reward: { text: 'Treize mots sur vingt-neuf. Tu viens d’ouvrir un Coran, et tu en lis déjà treize.', after: 'Les autres sont à l’encre pâle. Toutes leurs lettres, tu les connais. Chacun a seulement un petit signe en plus.' },
    },

    {
      mushaf: 'liaison',
      tab: 'ٱ',
      called: 'L’alif de liaison',
      kicker: 'Signe 1',
      title: 'L’alif qui fait le pont',
      text: [
        'Yûsuf pose le doigt sous le deuxième mot. C’est un alif, il en est sûr. Mais il y a quelque chose dessus. « Une hamza ? » « Regarde mieux », dit Laylâ. C’est une tête de ص, minuscule.',
        'Tu l’as vue une fois, à la porte 10. Elle vient de وَصْلٌ, une liaison. Entre deux mots, cet alif est un pont : il est écrit, et on passe dessus sans le dire.',
        'Dans tes livres à toi, rien ne prévient. Ici, chaque pont est marqué. Sur la première page, quatorze mots commencent comme ça.',
      ],
      memo: { image: 'planche', text: 'Entre deux mots, l’alif est une planche. On marche dessus, et on ne le dit pas.' },
      model: entendu(ARRIVER),
      mouth: 'pour passer le pont, garde la dernière voyelle du premier mot, et pose-la tout de suite sur la lettre d’après. Il n’y a pas de trou entre les deux.',
      twins: {
        title: 'La petite tête de ص',
        text: ['À gauche, le mot comme dans tes livres. À droite, le même mot dans le Coran. Touche celui de droite : tu entends tout son verset.'],
        rows: [
          { word: texte(LE_SOLEIL), verse: CALCUL, at: 0, fr: 'le soleil', text: 'Il commence le verset. Il n’y a rien avant lui, alors son « a » s’entend.' },
          { verse: CALCUL, at: 1, fr: 'et la lune', text: 'Le même alif, juste après un وَ. Cette fois, il est entre deux : c’est un pont, et il se tait.' },
          { word: CELUI_QUI, verse: PLUME, at: 0, fr: 'celui qui', text: 'Tu le connais depuis la porte 12 : au bout, son ى n’a pas ses deux points. Au début, il a la petite tête.' },
          { verse: sansSens(V2), at: 0, fr: 'la louange', text: 'Celui-là est sur la première page. Il vient juste après le rond du premier verset.' },
        ],
      },
      pairs: { kicker: 'Les mêmes ponts, sans la marque', title: 'Se tait-il, ou pas ?', text: 'Dans les deux premiers, l’alif commence : tu l’entends. Dans les deux autres, il est entre deux mots.' },
      words: [LE_SOLEIL, LE_CIEL, SUR_LE_LIVRE, DANS_LA_MAISON],
      notes: [
        {
          title: 'Et quand il est le premier ?',
          points: [
            `Après un silence, il faut bien partir de quelque chose. Quand الْـ commence, on dit « a » : ${coran('1:2', 0)}.`,
            `Ailleurs, ce peut être un autre son. ${coran('1:6', 0)}, au début du sixième verset, part d’un « i », comme اقْرَأْ, lis !`,
            `أ et إ ne sont jamais des ponts. Leur hamza s’entend toujours : ${coran('1:7', 2)}, ${coran('1:5', 0)}.`,
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Où est le pont ?',
        intro: 'Avec des mots de tous les jours.',
        rounds: [
          { ask: 'Entre deux mots, que fait cet alif ?', alone: 'ٱ', choices: [{ label: 'il s’allonge', ...son(ALLONGER) }, { label: 'il se tait', ...son(SE_TAIRE) }, { label: 'il compte double', ...son(SHADDA) }], answer: 1, hint: 'C’est un pont. On passe dessus.', explain: 'Il se tait. Il est écrit, et on ne le dit pas.' },
          { ask: 'De quelle lettre vient sa petite tête ?', choices: [son(SAD), son(AYN), son(MIM)], answer: 0, hint: 'Cherche une boucle allongée, suivie d’une petite dent.', explain: 'ص, la lettre du milieu de وَصْلٌ, une liaison.' },
          { ask: 'Dans quelle case l’alif de الْـ se tait-il ?', choices: [son(LE_SOLEIL), son(LE_CIEL), son(SUR_LE_LIVRE)], answer: 2, hint: 'Il faut un mot juste avant lui.', explain: 'عَلَى الْكِتَابِ, sur le livre. Dans les deux autres, il commence, et tu l’entends.' },
          { ask: 'Quel mot commence par un alif qui ne se tait jamais ?', choices: [son(LION), son(LE_LIVRE), son(LA_LUNE)], answer: 0, hint: 'Cherche une hamza, assise sur son alif.', explain: 'أَسَدٌ, un lion. Une hamza est assise sur son alif : ce n’est pas un pont.' },
        ],
      },
      reward: { text: 'Vingt-deux mots sur vingt-neuf. Un seul signe, et neuf mots de plus.', after: 'Il en reste sept. Six d’entre eux ont le même petit trait, debout au-dessus de la ligne.' },
    },

    {
      mushaf: 'petitalif',
      tab: 'ـٰ',
      called: 'Le petit alif',
      kicker: 'Signe 2',
      title: 'Un alif en hauteur',
      text: [
        `Yûsuf s’arrête au début du quatrième verset : ${coran('1:4', 0)}. « Là, il manque une lettre. » Jaddî sourit, sans même regarder la page. « Il ne manque rien. Lève ton doigt. »`,
        'Au-dessus de la ligne, entre le م et le ل, il y a un trait minuscule, bien debout. C’est lui, l’alif. Il est tout petit, et il dit un « â » aussi long que les autres.',
        'Les premiers muṣḥafs ont été copiés à la main, et beaucoup de « â » n’y étaient pas écrits. Ceux qui lisaient savaient où les mettre. Plus tard, on a voulu aider les autres, sans rien changer dans la ligne. Alors on a posé l’alif au-dessus.',
      ],
      memo: { image: 'epaules', text: 'Il est petit, alors il est monté sur les épaules d’un autre. De là-haut, on l’entend très bien.' },
      model: ALIF,
      mouth: 'tiens le petit alif aussi longtemps que le grand. À l’oreille, personne ne sait lequel des deux est écrit.',
      twins: {
        title: 'Sur la ligne, ou au-dessus',
        text: ['Le mot est le même, et il se lit pareil. Cherche où est passé son alif.'],
        rows: [
          { word: { ...texte(SALAM), fr: 'paix' }, verse: PAIX, at: 0, fr: 'paix', text: 'À gauche, le ل et l’alif sont noués. À droite, l’alif est monté, et le ل donne la main au م.' },
          { word: LE_LIVRE, verse: SANS_AUCUN_DOUTE, at: 1, fr: 'le livre', text: 'Deux signes dans un seul mot : la petite tête de ص au début, et le petit alif après le ت.' },
          { verse: sansSens(V4), at: 0, fr: 'Maître de', text: 'C’est le mot qui a arrêté Yûsuf. Dans tes livres, son alif est sur la ligne.' },
          { word: ELLE_LE_SUIT, verse: LUNE_QUI_SUIT, at: 2, fr: 'elle le suit', text: 'Ici, un ى sans points porte le petit alif. À eux deux, ils ne font qu’un seul « â ».' },
        ],
      },
      pairs: { kicker: 'Dans tes livres', title: 'Les « â » de tous les jours', text: 'Ici, l’alif est à sa place, sur la ligne. Lis ces quatre mots, et tiens bien chaque « â ».' },
      words: [SALAM, FENETRE, POMME, PAPILLON],
      notes: [
        {
          title: 'Tu le disais sans le voir',
          points: [
            `هَذَا, ce. Tu dis « â », et tu n’écris pas d’alif. Le muṣḥaf, lui, le montre : ${coran('12:3', 8)}.`,
            'هَذِهِ, ذَلِكَ et لَكِنْ font pareil dans tes livres. Leur « â » est dans la bouche, et pas sur la ligne.',
            `${coran('1:1', 2)} est à part. Même dans les livres de tous les jours, il garde parfois son petit alif.`,
          ],
        },
        {
          title: 'Ses deux cousins',
          points: [
            `Un و tout petit, après un هـ : ${coran('90:8', 2)}. On tient le « ou » un peu plus longtemps.`,
            `Un ي tout petit : ${coran('12:3', 13)}. Cette fois, c’est le « i » qu’on tient.`,
            'Il n’y en a pas dans al-Fâtiḥa. Tu les rencontreras dans d’autres sourates.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Où est le « â » ?',
        intro: 'Avec des mots de tous les jours.',
        rounds: [
          { ask: 'Que dit ce petit trait, debout au-dessus d’une lettre ?', alone: 'ـٰ', choices: [{ label: 'un « a » court', ...son(FATHA) }, { label: 'un long « â »', ...son(NON) }, { label: 'rien du tout', ...son(SE_TAIRE) }], answer: 1, hint: 'C’est un alif, en tout petit.', explain: 'Un long « â ». Le « a » court, lui, est un trait penché.' },
          { ask: 'Dans quel mot dis-tu un « â » qui n’est pas écrit ?', choices: [son(LIVRE), son(JOUR), son(CETTE)], answer: 2, hint: 'Écoute-les, puis cherche leurs alifs.', explain: 'هَذِهِ, voici, ou cette. Dans un muṣḥaf, le petit alif le montre.' },
          { ask: 'Où est écrit « une fenêtre » ?', choices: [son(FENETRE), son(PORTE), son(POMME)], answer: 0, explain: 'نَافِذَةٌ, une fenêtre. L’alif est juste après le ن.' },
          { ask: 'Qu’est-ce que c’est ?', ...son(PAPILLON), choices: [LUNETTES, PAPILLON, POMME], answer: 1, explain: 'فَرَاشَةٌ, un papillon. Le « â » est au milieu, bien long.' },
        ],
      },
      reward: { text: 'Vingt-huit mots sur vingt-neuf. Il n’en reste plus qu’un.', after: 'C’est le tout dernier de la page. Il porte un signe que tu n’as pas encore vu.' },
    },

    {
      mushaf: 'sukun',
      tab: 'ـۡ',
      called: 'Le sukûn du muṣḥaf',
      kicker: 'Signe 3',
      title: 'Le sukûn change de tête',
      text: [
        'Pour suivre avec eux, Laylâ est allée chercher son Coran à elle. Elle l’ouvre à la même page. Yûsuf regarde un livre, puis l’autre. « Ils ne sont pas pareils ! »',
        '« C’est le même texte », dit Jaddî. Un seul signe a changé de dessin. Dans son livre, comme dans ton cahier, le sukûn est un petit rond, ⟦ـْ⟧. Dans celui de Laylâ, le rond s’est ouvert, ⟦ـۡ⟧. On dirait la tête d’un خ, sans son point.',
        'Fermé ou ouvert, il dit la même chose : cette lettre n’a pas de voyelle.',
      ],
      memo: { image: 'deuxsiestes', text: 'Roulé en boule, ou la queue qui dépasse, le chat fait la même chose. Il dort.' },
      model: SUKUN,
      mouth: 'une lettre qui porte un sukûn se dit, et on passe tout de suite à la suivante. N’ajoute pas de petit « e » entre les deux.',
      twins: {
        title: 'Un signe, deux dessins',
        text: ['À gauche, le mot dans ton cahier. À droite, le même dans un Coran imprimé à Médine, comme celui de Laylâ.'],
        rows: [
          { word: JOUR_DE, verse: sansSens(V4_MEDINE), at: 1, fr: 'jour de', text: 'Regarde au-dessus du و. Le rond s’est ouvert, et le mot se lit pareil.' },
          { verse: sansSens(V5_MEDINE), at: 1, fr: 'nous adorons', text: 'Cette fois, la petite tête ouverte est sur le ع.' },
          { verse: caravane('fahd'), at: 2, fr: 'alors ils envoyèrent', text: 'Il y a deux signes. La petite tête ouverte, sur le ر, est un sukûn. Le rond, lui, est au-dessus de l’alif du bout, et il dit autre chose.' },
        ],
      },
      pairs: { kicker: 'Un rond dans chaque mot', title: 'Cherche le sukûn', text: 'Dis la lettre qui le porte, et enchaîne.' },
      words: [MER, LECON, CHIEN, NUIT],
      notes: [
        {
          title: 'Et le rond, alors ?',
          points: [
            'Dans un livre comme celui de Laylâ, le rond ne sert plus au sukûn. On lui a donné un autre travail.',
            `Posé sur un alif, il dit : cette lettre est écrite, et on ne la lit pas. ${coran('12:19', 2, 'fahd')} finit donc par un « ou ».`,
            'Au bas de cette page, c’est le livre de Jaddî. Son sukûn est resté rond.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Fermé ou ouvert ?',
        intro: 'Regarde bien le signe, puis touche.',
        rounds: [
          { ask: 'Que dit cette petite tête ouverte ?', alone: 'ـۡ', choices: [{ label: 'la lettre compte double', ...son(SHADDA) }, { label: 'la lettre dit « ou »', ...son(DAMMA) }, { label: 'la lettre n’a pas de voyelle', ...son(SUKUN) }], answer: 2, hint: 'Dans ton cahier, c’est un rond.', explain: 'C’est un sukûn : pas de voyelle.' },
          { ask: 'Dans quel mot vois-tu un sukûn ?', choices: [son(LUNE), son(MER), son(PORTE)], answer: 1, hint: 'Cherche le petit rond.', explain: 'بَحْرٌ, une mer. Le ح n’a pas de voyelle.' },
          { ask: 'Dans le livre de Laylâ, que dit ce rond, posé sur un alif ?', alone: 'اْ', choices: [{ label: 'cet alif ne se lit pas', ...son(SE_TAIRE) }, { label: 'cet alif s’allonge', ...son(ALLONGER) }, { label: 'arrête-toi', ...son(ARRETER) }], answer: 0, hint: 'Relis la page du carnet.', explain: 'Il est écrit, et on ne le lit pas.' },
          { ask: 'Qu’est-ce que c’est ?', ...son(CHIEN), choices: [CHAT, LION, CHIEN], answer: 2, explain: 'كَلْبٌ, un chien. Le ل porte un sukûn. Le chat, lui, dort toujours.' },
        ],
      },
      reward: { text: 'Toujours vingt-huit, et c’est normal. Ce signe-là, tu le lisais déjà.', after: 'Maintenant, tu le reconnais dans les deux livres.' },
    },

    {
      mushaf: 'vague',
      tab: 'ـٓ',
      called: 'La vague',
      kicker: 'Signe 4',
      title: 'Une vague sur l’alif',
      text: [
        `Il reste un mot, le tout dernier de la page : ${coran('1:7', 8)}. Yûsuf l’épelle du bout du doigt. Une petite tête de ص, une shadda, et encore une shadda. Entre les deux, au-dessus de l’alif, il y a une vague.`,
        '« Celui-là, dit Jaddî, on l’écoute d’abord. » La vague se pose sur une voyelle déjà longue, et elle demande de la tenir encore.',
        'Combien de temps ? Le livre ne le dit pas. On écoute le récitateur, et on fait comme lui.',
      ],
      memo: { image: 'maree', text: 'Quand la vague arrive, la barque monte, et il lui faut plus longtemps pour passer.' },
      model: ALLONGER,
      mouth: 'dans سَمَاءٌ, va jusqu’au bout du « â » avant de fermer la gorge sur la hamza. Ne coupe pas trop tôt.',
      twins: {
        title: 'Le même « â », plus long',
        text: ['Dans tes livres, rien ne te dit de tenir plus longtemps. Dans le Coran, la vague te prévient.'],
        rows: [
          { word: LE_CIEL_I, verse: CIEL_ELEVE, at: 1, fr: 'le ciel', text: 'La vague est sur l’alif, et la hamza arrive juste après.' },
          { verse: JARDINS, at: 0, fr: 'et des jardins', text: 'Encore une hamza après la vague, assise sur sa chaise. Elles vont souvent ensemble.' },
          { verse: sansSens(V7), at: 8, fr: 'les égarés', text: 'Ici, pas de hamza. Après la vague vient un ل qui porte une shadda.' },
        ],
      },
      pairs: { kicker: 'Un « â », puis une hamza', title: 'Va jusqu’au bout du « â »', text: 'Dans tes livres, la vague n’est pas écrite. Le « â » et la hamza, eux, sont bien là.' },
      words: [EAU, AVION, REMEDE, DINER],
      notes: [
        {
          title: 'Deux vagues à ne pas confondre',
          points: [
            'Dans tes livres, آ est une hamza et son « â », réunis en une seule lettre. قُرْآنٌ, une lecture, en a une.',
            `Le muṣḥaf écrit la même chose avec une hamza, puis un alif, et sans vague : ${coran('75:18', 3)}.`,
            'Quand tu vois une vague dans le Coran, elle ne remplace donc aucune lettre. Elle demande seulement de tenir la voyelle.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Tiens la voyelle',
        intro: 'Regarde le signe, puis lis les mots.',
        rounds: [
          { ask: 'Que demande cette vague ?', alone: 'ـٓ', choices: [{ label: 'de s’arrêter', ...son(ARRETER) }, { label: 'de doubler la lettre', ...son(SHADDA) }, { label: 'de tenir la voyelle plus longtemps', ...son(ALLONGER) }], answer: 2, hint: 'Pense à la barque, quand la vague arrive.', explain: 'Elle allonge une voyelle déjà longue. مَدّ, un allongement.' },
          { ask: 'Dans quel mot le long « â » est-il suivi d’une hamza ?', choices: [son(AVION), son(VOITURE), son(PORTE)], answer: 0, hint: 'La hamza peut être assise sur une chaise.', explain: 'طَائِرَةٌ, un avion. Sa hamza est assise sur une petite dent.' },
          { ask: 'Où est écrit « de l’eau » ?', choices: [son(REMEDE), son(EAU), son(DINER)], answer: 1, explain: 'مَاءٌ, de l’eau. Trois lettres, et la hamza par terre.' },
          { ask: 'Qu’est-ce que c’est ?', ...son(REMEDE), choices: [REMEDE, POMME, EAU], answer: 0, explain: 'دَوَاءٌ, un médicament. Va jusqu’au bout du « â », puis dis la hamza.' },
        ],
      },
      reward: { text: 'Vingt-neuf mots sur vingt-neuf. Toute la page est à l’encre noire.', after: 'Il ne reste plus qu’à savoir où respirer.' },
    },

    {
      mushaf: 'arrets',
      tab: 'Arrêts',
      called: 'Les arrêts',
      kicker: 'Les derniers signes',
      title: 'Où l’on s’arrête',
      text: [
        'Yûsuf voudrait tout lire d’un trait. « Et si je n’ai plus d’air ? » « Tu respires, dit Jaddî. Le livre te dit où. »',
        'Au bout d’un verset, il y a un rond, et on s’arrête. Le dernier mot perd alors sa dernière voyelle. Elle est écrite, et le récitateur ne la dit pas : c’est ce que tu as appris à la porte 12, avec les mots à l’arrêt.',
        'Mais certains versets sont bien plus longs que ceux d’al-Fâtiḥa. Alors, au-dessus de la ligne, on a posé de petits signes. Ils disent où reprendre son souffle, et où il vaut mieux continuer.',
      ],
      memo: { image: 'palier', text: 'Dans un grand escalier, il y a des paliers. On souffle, et on repart.' },
      model: entendu(ARRETER),
      mouth: 'pour t’arrêter, laisse tomber la dernière voyelle. كِتَابٌ finit alors sur son ب, et مَدْرَسَةٌ, sur un petit souffle.',
      stops: {
        title: 'Six petits signes',
        text: ['Ce sont des lettres minuscules, ou des points. Ils sont posés juste après un mot, un peu au-dessus de lui.'],
        rows: [
          { sign: 'ـۘ', letter: 'C’est un petit م.', title: 'Arrête-toi', text: 'Si l’on continue, on risque de comprendre autre chose.' },
          { sign: 'ـۙ', letter: 'C’est un petit لا, « non ».', title: 'Ne t’arrête pas ici', text: 'La phrase a besoin de sa suite.' },
          { sign: 'ـۚ', letter: 'C’est un petit ج.', title: 'Comme tu veux', text: 'S’arrêter ou continuer, les deux se valent.' },
          { sign: 'ـۖ', letter: 'C’est صلى, en tout petit. Le ص est celui de la liaison.', title: 'Continue, si tu peux', text: 'On peut s’arrêter, mais continuer est mieux.' },
          { sign: 'ـۗ', letter: 'C’est قلى, en tout petit. Le ق est celui de قِفْ.', title: 'Arrête-toi, si tu peux', text: 'On peut continuer, mais s’arrêter est mieux.' },
          { sign: 'ـۛ ـۛ', letter: 'Ce sont trois points, écrits deux fois.', title: 'L’un ou l’autre', text: 'On s’arrête au premier ou au second, jamais aux deux.' },
        ],
        examples: [
          { title: 'Un long verset', verse: caravane('mushaf'), at: [5, 9, 11], text: 'Il porte trois signes. Au premier, le récitateur continue. Aux deux autres, il reprend son souffle. Écoute, le doigt sur la ligne.' },
          { title: 'Les points jumeaux', verse: SANS_AUCUN_DOUTE, at: [3, 4], text: 'Ils entourent un tout petit mot. On s’arrête avant lui, ou après lui. Écoute lequel des deux le récitateur a choisi.' },
        ],
      },
      pairs: { kicker: 'Pour celui qui lit', title: 'Lire, et se taire', text: 'Quatre mots très courts. Le dernier te donne un ordre.' },
      words: [LIRE, ENTENDRE, SE_TAIRE, ARRETER],
      notes: [
        {
          title: 'Avant de continuer',
          points: [
            'Ces signes aident celui qui lit. Ils ne changent pas un mot du texte.',
            'Sur notre page, al-Fâtiḥa n’en a aucun. Ses versets sont courts, et ses ronds suffisent.',
            'D’un muṣḥaf à l’autre, ces signes peuvent changer un peu. Souvent, une page les explique à la fin du livre.',
            `Dans le long verset, ${coran('12:19', 13)} porte un petit م, lui aussi, collé à sa dernière voyelle. Celui-là n’est pas un signe d’arrêt. Il dit comment prononcer la fin du mot : écoute le récitateur.`,
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Continuer, ou s’arrêter ?',
        intro: 'Le signe est au milieu. Que te dit-il ?',
        rounds: [
          { ask: 'Un petit م, tout seul.', alone: 'ـۘ', choices: [{ label: 'ne t’arrête pas ici', ...son(NON) }, { label: 'arrête-toi', ...son(ARRETER) }, { label: 'recommence', ...son(LIS) }], answer: 1, hint: 'De tous les signes, c’est le plus net.', explain: 'Arrête-toi. En continuant, on risquerait de comprendre autre chose.' },
          { ask: 'Un petit لا.', alone: 'ـۙ', choices: [{ label: 'ne t’arrête pas ici', ...son(NON) }, { label: 'arrête-toi', ...son(ARRETER) }, { label: 'recommence', ...son(LIS) }], answer: 0, hint: 'لَا veut dire « non ».', explain: 'Ne t’arrête pas ici. La phrase n’est pas finie.' },
          { ask: 'Lequel te dit : « continue, c’est mieux » ?', choices: [{ show: 'ـۗ', ...son(QAF) }, { show: 'ـۘ', ...son(MIM) }, { show: 'ـۖ', ...son(SAD) }], answer: 2, hint: 'Pense à la petite tête de la liaison.', explain: 'On y voit un ص, comme dans وَصْلٌ, une liaison. Avec un ق, c’est l’arrêt qui est mieux.' },
          { ask: 'Trois points, puis trois points. Combien de fois peut-on s’arrêter ?', alone: 'ـۛ ـۛ', choices: [{ label: 'une seule fois', ...son(UN) }, { label: 'trois fois', ...son(TROIS) }, { label: 'jamais', ...son(NON) }], answer: 0, hint: 'L’un ou l’autre, et pas les deux.', explain: 'Une seule fois : au premier, ou au second.' },
          { ask: 'مَدْرَسَةٌ est le dernier mot de la phrase. Tu t’arrêtes dessus : que dis-tu ?', choices: [{ label: 'le mot, avec tout ce qui est écrit', ...son(ECOLE) }, { label: 'le mot, et il finit sur un petit souffle', say: ECOLE_ARRET }], answer: 1, hint: 'Touche les deux cases, et écoute la fin.', explain: 'À l’arrêt, le « t » rentre, et la voyelle aussi. C’est la porte 12.' },
        ],
      },
      reward: { text: 'Vingt-neuf mots, sept ronds, et tu sais quoi faire devant chacun.', after: 'Jaddî s’enfonce dans son fauteuil. « Maintenant, lis pour moi. »' },
    },
  ],

  surah: {
    tab: 'Al-Fâtiḥa',
    kicker: 'La première sourate',
    title: 'Al-Fâtiḥa',
    text: [
      'Jaddî ferme les yeux. Plus personne ne cherche rien. Laylâ a remis les coussins, et la lampe fait un rond jaune sur la page.',
      'Yûsuf pose son doigt sous le premier mot. Il ne va pas vite. À chaque rond, il s’arrête, il respire, et il repart.',
      'Fais comme lui. Un verset à la fois, à voix haute. Tu connais toutes les lettres, et maintenant, tous les signes.',
      'Réciter a aussi ses règles, qu’on appelle le tajwîd, et elles s’apprennent auprès d’une personne qui récite bien.',
    ],
    name: 'سُورَةُ ٱلْفَاتِحَةِ',
    steps: { title: 'Lis, puis écoute', text: 'Lis le verset en entier, puis touche-le : le récitateur le dit, et ses mots se séparent. Le sens ne vient que si tu le demandes.' },
    verses: FATIHA().map(({ gloss, ...verse }) => ({ ...verse, gloss: [...gloss] })),
    whole: { title: 'La sourate entière', text: 'Sept versets, vingt-neuf mots. Lis-la jusqu’au bout, puis écoute-la, le doigt sur la ligne.', button: 'Écouter les sept versets', sense: 'Le sens de la sourate' },
    after: ['Quand Yûsuf se tait, personne ne parle tout de suite. Jaddî a encore les yeux fermés.', '« Je la relis ? » demande Yûsuf, tout bas. « Demain, dit Jaddî. Et les autres soirs aussi, si tu veux. »'],
    family: {
      title: 'Des mots de tous les jours',
      text: 'En voici quatre, à part, sortis de ton cahier. Les trois premiers ont un cousin dans les versets. Le dernier en a un dans le nom de la sourate.',
      words: [UN_NOM, RAHIM, texte(JOUR), texte(CLE)],
    },
    band: BANDE,
  },

  school: {
    called: 'La vieille page',
    heading: 'الصلاة عماد الدين',
    words: {
      kicker: 'Avant de lire',
      title: 'Six mots à connaître',
      text: 'Ceux-là, on ne les devine pas. Pour les autres, tu as tes quatre clés.',
      items: [PRIERES, BIENFAIT, EPREUVE, REPARATION, REUSSIR, PERDRE],
    },
    moment: ['ecole1', 'ecole2', 'ecole3', 'ecole4', 'ecole5', 'ecole6'],
    sheet: { title: 'La prière est le pilier de la religion', text: 'C’est son titre. Lis une phrase, puis touche-la : tu l’entends, et ses mots se détachent.' },
    lines: [
      ligne(0, LOUANGE, '،', [2], un('الْحَمْدُ', 'la louange'), un('لِلَّهِ', 'est à Dieu')),
      ligne(0, MUSULMANS, '،', [2], seul(NOUS), un('مُسْلِمُونَ', 'musulmans')),
      ligne(1, CINQ_PRIERES, '،', [2, 2, 2, 3], fil('وَ', un('وَاللَّهُ', 'et Dieu')), un('تَعَالَى', 'le Très-Haut'), un('فَرَضَ', 'a prescrit'), un('عَلَيْنَا', 'à nous'), un('خَمْسَ', 'cinq'), un('صَلَوَاتٍ', 'prières', PRIERES), seul(DANS), un('الْيَوْمِ', 'le jour', JOUR), fil('وَ', un('وَاللَّيْلَةِ', 'et la nuit', NUIT))),
      ligne(1, LEURS_NOMS, '.', [1, 2, 3], fil('وَ', { ...un('وَهِيَ', 'et ce sont', ELLE), mark: ':' }), un('الصُّبْحُ', 'celle du matin'), fil('وَ', un('وَالظُّهْرُ', 'et celle de midi')), fil('وَ', un('وَالْعَصْرُ', 'et celle de l’après-midi')), fil('وَ', un('وَالْمَغْرِبُ', 'et celle du couchant', COUCHANT)), fil('وَ', un('وَالْعِشَاءُ', 'et celle de la nuit'))),
      ligne(2, LES_DEUX, '.', [2, 2], seul(CETTE, 'ces'), seul(PRIERES, 'prières'), seul(BIENFAIT), fil('وَ', un('وَامْتِحَانٌ', 'et une épreuve', EPREUVE))),
      ligne(3, RAPPROCHENT, '', [1, 1, 2, 2], seul(BIENFAIT), un('لِأَنَّهَا', 'parce qu’elles'), un('تُقَرِّبُ', 'rapprochent'), un('الْعَبْدَ', 'le serviteur'), seul(DE), un('رَبِّهِ', 'son Seigneur')),
      ligne(4, AIDENT, '،', [1, 3], fil('وَ', un('وَتُعِينُهُ', 'et elles l’aident')), seul(SUR, 'à'), un('إِصْلَاحِ', 'réparer, corriger', REPARATION), un('نَفْسِهِ', 'lui-même')),
      ligne(5, REUSSIT, '،', [2, 1, 2, 1], fil('وَ', un('وَهِيَ', 'et elles sont', ELLE)), seul(EPREUVE, 'une épreuve'), un('لِأَنَّ', 'parce que'), un('مَنْ', 'celui qui'), un('أَقَامَهَا', 'les accomplit'), seul(REUSSIR, 'réussit')),
      ligne(5, PERD, '.', [2, 1, 2], fil('وَ', un('وَمَنْ', 'et celui qui')), un('تَرَكَهَا', 'les délaisse'), seul(PERDRE, 'perd'), un('الدُّنْيَا', 'ce monde'), fil('وَ', un('وَالْآخِرَةَ', 'et l’autre'))),
    ],
    cousins: {
      title: 'Les mêmes familles',
      text: 'Cinq mots de cette page ont un cousin dans al-Fâtiḥa. Touche celui de gauche : tu entends sa phrase. Touche celui de droite : c’est le verset entier.',
      rows: [
        { line: 5, word: 5, fr: 'son Seigneur', verse: sansSens(V2), at: 2, sense: 'Seigneur de', text: 'Enlève le ـهِ, « son ». Il reste le même mot.' },
        { line: 2, word: 7, fr: 'le jour', verse: sansSens(V4), at: 1, sense: 'jour de', text: 'Le même mot, avec الْـ, et sans lui.' },
        { line: 5, word: 3, fr: 'le serviteur', verse: sansSens(V5), at: 1, sense: 'nous adorons', text: 'Cherche ع, ب, د dans les deux. À gauche, c’est quelqu’un. À droite, c’est un verbe.' },
        { line: 6, word: 0, fr: 'et elles l’aident', verse: sansSens(V5), at: 3, sense: 'nous demandons de l’aide', text: 'Cherche عِيـ au milieu. À gauche, on aide. À droite, on demande de l’aide.' },
        { line: 4, word: 2, fr: 'un bienfait', verse: sansSens(V7), at: 2, sense: 'Tu as comblés de bienfaits', text: 'ن, ع, م dans les deux. Le verbe est fait avec les lettres du bienfait.' },
      ],
    },
    text: { title: 'La prière est le pilier de la religion', whole: 'Écouter toute la page' },
  },

  photos: {
    tab: 'La page',
    kicker: 'Au fond du sac',
    title: 'Le livre d’école de Jaddî',
    text: [
      'Laylâ n’a pas abandonné les lunettes. Au fond du sac en tissu, sa main touche quelque chose de mince. Ce ne sont pas elles. C’est un livre de lecture tout usé, au dos recollé trois fois.',
      '« Mon livre d’école ! dit Jaddî. J’avais ton âge. » Il s’ouvre tout seul à la même page, celle qu’on lui a fait lire le plus souvent. Et cette page commence par deux mots que Yûsuf vient de lire.',
      '« C’est le Coran, ça aussi ? » « Non. C’est une page écrite pour des écoliers. » Regarde bien : elle n’a pas de ronds, et elle a des points et des virgules. Elle parle de la prière.',
    ],
    items: [
      { ...MUSULMANS, fr: 'Nous sommes musulmans.', image: 'ecole1', gloss: ['nous', 'musulmans'], caption: 'Un village, le matin.' },
      { ...LEURS_NOMS, image: 'ecole2', gloss: ['et ce sont', 'celle du matin', 'et celle de midi', 'et celle de l’après-midi', 'et celle du couchant', 'et celle de la nuit'], caption: 'De droite à gauche, comme on lit.' },
      { ...LES_DEUX, image: 'ecole3', gloss: ['ces', 'prières', 'un bienfait', 'et une épreuve'], caption: 'À droite, on reçoit. À gauche, il faut monter.' },
      { ...RAPPROCHENT, fr: 'Un bienfait, parce qu’elles rapprochent le serviteur de son Seigneur.', image: 'ecole4', gloss: ['un bienfait', 'parce qu’elles', 'rapprochent', 'le serviteur', 'de', 'son Seigneur'], caption: 'Une chambre, la nuit, et un tapis déplié.' },
      { ...AIDENT, fr: 'Et elles l’aident à se corriger lui-même.', image: 'ecole5', gloss: ['et elles l’aident', 'à', 'réparer, corriger', 'lui-même'], caption: 'La charrette n’avait plus que trois roues.' },
      { ...PERD, fr: 'Et celui qui les délaisse perd ce monde et l’autre.', image: 'ecole6', gloss: ['et celui qui', 'les délaisse', 'perd', 'ce monde', 'et l’autre'], caption: 'Un carrefour.' },
    ],
    band: BANDE,
    note: {
      title: 'Dans la marge, au crayon',
      points: [
        'Le titre est imprimé sans voyelles, comme sur beaucoup de livres : الصلاة عماد الدين. عِمَادٌ, c’est un pilier, ou le poteau qui tient une tente.',
        'Les cinq prières portent le nom de leur moment. Tu connais déjà مَغْرِبٌ, le couchant.',
        'مِنْ, de. مَنْ, celui qui. Une seule voyelle les sépare, et les deux sont sur la page.',
        'لِأَنَّ, parce que. Quand tu le vois, la raison arrive.',
      ],
    },
    practice: {
      kind: 'choix',
      title: 'Qu’as-tu lu ?',
      intro: 'Retourne voir la page autant que tu veux.',
      rounds: [
        { ask: 'Par quels mots commence-t-elle ?', choices: [son(MUSULMANS), son(LOUANGE), son(SI_DIEU_VEUT)], answer: 1, hint: 'Regarde la toute première ligne, à droite.', explain: 'الْحَمْدُ لِلَّهِ, louange à Dieu.' },
        { ask: 'Combien de prières compte-t-elle, le jour et la nuit ?', choices: [{ label: 'trois', ...son(TROIS) }, { label: 'une', ...son(UN) }, { label: 'cinq', ...son(CINQ_PRIERES) }], answer: 2, hint: 'Cherche خَمْسَ, dans la troisième phrase.', explain: 'خَمْسَ صَلَوَاتٍ, cinq prières. La phrase d’après donne leurs noms.' },
        { ask: 'À quel moment est الْمَغْرِبُ ?', choices: [SOLEIL, COUCHANT, NUIT], answer: 1, hint: 'Il vient après l’après-midi, et avant la nuit.', explain: 'مَغْرِبٌ, un couchant. La prière porte le nom de son heure.' },
        { ask: 'La page parle de réparer. Réparer quoi ?', choices: [{ label: 'un vélo', ...son(VELO) }, { label: 'une porte', ...son(PORTE) }, { label: 'soi-même', ...son(AIDENT) }], answer: 2, hint: 'Relis la fin de la septième phrase.', explain: 'إِصْلَاحِ نَفْسِهِ : se corriger soi-même. La charrette n’est que sur le dessin.' },
        { ask: 'Que dit-elle de celui qui les accomplit ?', choices: [{ label: 'il a réussi', ...son(REUSSIR) }, { label: 'il a perdu', ...son(PERDRE) }, { label: 'il s’est endormi', ...son(DORMIR) }], answer: 0, hint: 'C’est le tout dernier mot de sa phrase.', explain: 'فَازَ, il a réussi. En français, on dirait plutôt « il réussit ».' },
        { ask: 'Lequel veut dire « un bienfait » ?', choices: [son(EPREUVE), son(BIENFAIT), son(REPARATION)], answer: 1, hint: 'Cherche ن, puis ع, puis م.', explain: 'نِعْمَةٌ, un bienfait. Il est deux fois sur la page.' },
      ],
    },
  },

  writing: {
    title: 'La phrase à l’étoile',
    text: [
      'Dans la marge du vieux livre, il y a une étoile au crayon, en face d’une phrase. « Celle-là, dit Jaddî, je l’ai recopiée cent fois. J’avais bavardé. » Yûsuf promet de ne la recopier qu’une fois.',
      'Elle a quatre mots. Avant de commencer, échauffe ta main avec صَلَاةٌ, une prière.',
    ],
    build: {
      word: PRIERE,
      steps: [
        { ink: 'صَـ', letter: 'ص', syllable: 'a', text: 'Une boucle allongée, une petite dent, et la main continue.' },
        { ink: 'صَلَا', letter: 'ل', syllable: 'aa', text: 'Le ل monte, puis l’alif se noue à lui. Il ne donne pas la main à la suite.' },
        { ink: 'صَلَاةٌ', letter: 'ت', syllable: 'un', text: 'Alors le ة reste tout seul, bien rond, avec ses deux points.' },
      ],
    },
    tip: 'Dans هَذِهِ, tu entends un « â », et tu n’as pas d’alif à écrire. Dans امْتِحَانٌ, l’alif du début est écrit, même quand وَ le fait taire.',
    trace: [
      { ...CETTE, bare: 'هذه' },
      { ...texte(PRIERES), bare: 'الصلوات' },
      { ...BIENFAIT_ET_EPREUVE, bare: 'نعمة وامتحان' },
    ],
    copy: LES_DEUX,
    alif: ALIF,
  },

  spelling: {
    tab: 'La dictée',
    sheet: {
      kicker: 'À son tour',
      title: 'Jaddî dicte',
      text: [
        'Pour dicter, Jaddî n’a pas besoin de lunettes. Il sait encore sa page par cœur. Il en choisit deux phrases courtes, et il les dit lentement, les yeux au plafond.',
        'Yûsuf referme le vieux livre, et il prend son stylo.',
      ],
      items: [
        { ...MUSULMANS, fr: 'Nous sommes musulmans.', image: 'ecole1', gloss: ['nous', 'musulmans'], caption: 'Deux mots.' },
        { ...AIDENT, fr: 'Et elles l’aident à se corriger lui-même.', image: 'ecole5', gloss: ['et elles l’aident', 'à', 'réparer, corriger', 'lui-même'], caption: 'Quatre mots.' },
      ],
      note: {
        title: 'Avant de comparer, relis-toi',
        points: ['Il y a deux mots dans la première phrase, et quatre dans la seconde.', 'Au bout d’un mot, le « n » reste, même à l’arrêt. C’est un vrai ن.', 'Cherche la hamza, et regarde si elle est assise dessus ou dessous.'],
      },
    },
    title: 'Deux phrases, sans les voir',
    steps: [
      { title: 'Écoute', text: 'La phrase entière, autant de fois que tu veux. Compte les mots.' },
      { title: 'Écris', text: 'Sur ta feuille, ou au clavier. Arrête-toi au bout de chaque mot, comme à la porte 12.' },
      { title: 'Compare', text: 'Demande à voir. Le bon texte arrive, et le dessin avec lui.' },
    ],
    parts: [
      [
        { ar: 'نَحْنُ', tr: 'naḥnu' },
        { ar: 'مُسْلِمُونَ', tr: 'muslimûna', traps: [{ trap: 'tanwin', text: 'Arrête-toi sur le mot : la voyelle s’en va, et le « n » reste. C’est une vraie lettre, un ن.' }] },
      ],
      [
        { ar: 'وَتُعِينُهُ', tr: 'wa-tuʿînuhu' },
        { ar: 'عَلَى', tr: 'ʿalâ', traps: [{ trap: 'ya', text: 'Tu entends un « â » au bout, et ce n’est pas un alif qui l’écrit : c’est un ى, sans points.' }] },
        { ar: 'إِصْلَاحِ', tr: 'iṣlâḥi', traps: [{ trap: 'hamza', text: 'Le mot commence par une hamza. Avec « i », elle s’assoit sous l’alif : إ.' }] },
        { ar: 'نَفْسِهِ', tr: 'nafsihi' },
      ],
    ],
    traps: {
      ta: { name: 'Le « t » du bout', tab: 'ة ت' },
      ya: { name: 'Le « â » du bout', tab: 'ى ي' },
      hamza: { name: 'La chaise de la hamza', tab: 'ء' },
      tanwin: { name: 'Le « n » du bout', tab: 'ـٌ ن' },
    },
    where: 'Il a sa page à la porte 12',
    done: {
      title: 'Sans une rature',
      text: ['Jaddî prend la feuille, il l’approche, il l’éloigne, et il la rend à Yûsuf. « Je suis sûr que c’est parfait », dit-il. Laylâ vérifie quand même.'],
      whole: 'Écouter les deux phrases',
      caught: 'Ce qui a essayé de te tromper',
      clear: 'Aucun piège n’a marché. Le jeune Jaddî, lui, oubliait la hamza.',
    },
    signs: [
      { sign: '\u064E', say: FATHA },
      { sign: '\u064F', say: DAMMA },
      { sign: '\u0650', say: dit('كَسْرَة', 'kasra') },
      { sign: '\u0651', say: SHADDA },
      { sign: '\u0652', say: SUKUN },
      { sign: '\u064B', say: dit('تَنْوِين', 'tanwîn') },
      { sign: '\u064C', say: dit('تَنْوِين', 'tanwîn') },
      { sign: '\u064D', say: dit('تَنْوِين', 'tanwîn') },
    ],
  },

  challenge: [
    { ask: 'Entre deux mots, que fait cet alif ?', alone: 'ٱ', choices: [{ label: 'il s’allonge', ...son(ALLONGER) }, { label: 'il compte double', ...son(SHADDA) }, { label: 'il se tait', ...son(SE_TAIRE) }], answer: 2, explain: 'Il se tait : c’est un pont.' },
    { ask: 'Quel mot va avec l’image ?', image: 'sourate', choices: [son(SOURATE), son(LIVRE), son(VERSET)], answer: 0, explain: 'سُورَةٌ : une sourate. Son nom est dans le cadre.' },
    { ask: 'Que dit ce petit trait ?', alone: 'ـٰ', choices: [{ label: 'un « a » court', ...son(FATHA) }, { label: 'un long « â »', ...son(NON) }, { label: 'arrête-toi', ...son(ARRETER) }], answer: 1, explain: 'C’est un alif, posé au-dessus de la ligne.' },
    { ask: 'Dans le livre de Laylâ, que dit ce signe ?', alone: 'ـۡ', choices: [{ label: 'pas de voyelle', ...son(SUKUN) }, { label: 'une lettre double', ...son(SHADDA) }, { label: 'un « ou »', ...son(DAMMA) }], answer: 0, explain: 'C’est un sukûn, au rond ouvert.' },
    { ask: 'Que demande cette vague ?', alone: 'ـٓ', choices: [{ label: 'de s’arrêter', ...son(ARRETER) }, { label: 'de tenir la voyelle', ...son(ALLONGER) }, { label: 'de se taire', ...son(SE_TAIRE) }], answer: 1, explain: 'Elle allonge une voyelle déjà longue.' },
    { ask: 'Tu vois ce petit م au-dessus de la ligne. Que fais-tu ?', alone: 'ـۘ', choices: [{ label: 'je m’arrête', ...son(ARRETER) }, { label: 'je ne m’arrête pas', ...son(NON) }, { label: 'je recommence', ...son(LIS) }], answer: 0, explain: 'C’est l’arrêt le plus net.' },
    { ask: 'Quel mot va avec l’image ?', image: 'epreuve', choices: [son(BIENFAIT), son(REPARATION), son(EPREUVE)], answer: 2, explain: 'امْتِحَانٌ : une épreuve, un examen.' },
    { ask: 'Que veut dire cette phrase ?', show: LES_DEUX.ar, choices: [{ label: 'Nous sommes musulmans.', ...son(MUSULMANS) }, { label: 'Ces prières sont un bienfait et une épreuve.', ...son(LES_DEUX) }, { label: 'Louange à Dieu.', ...son(LOUANGE) }], answer: 1, explain: 'نِعْمَةٌ وَامْتِحَانٌ : un bienfait et une épreuve.' },
    { ask: 'Quel mot veut dire « il a perdu » ?', choices: [son(REUSSIR), son(ENTENDRE), son(PERDRE)], answer: 2, explain: 'خَسِرَ : il a perdu. فَازَ : il a réussi.' },
    { ask: 'Comment s’appelle le livre où le Coran est écrit ?', choices: [son(MUSHAF), son(PAGE), son(VERSET)], answer: 0, explain: 'مُصْحَف : un Coran imprimé.' },
  ],

  end: {
    count: 'Ce soir, il manquait une paire de lunettes, et on a ouvert un livre quand même. Tu sais :',
    title: 'Les yeux de Jaddî',
    text: [
      'Il est tard. Jaddî remet son Coran dans le sac, et le sac sur son étagère. « Merci, mes yeux », dit-il à Yûsuf. Puis il sort son mouchoir, un grand, à carreaux.',
      'Quelque chose tombe sur le tapis. Deux ronds de verre, et un petit trait entre les deux. Le chat s’approche, et renifle.',
      '« Elles étaient dans ton mouchoir ! » dit Laylâ. Jaddî les ramasse, il les essuie, et il prend tout son temps. « Depuis quand ? » demande Yûsuf. « Depuis que j’ai eu envie de t’entendre lire. »',
      'Yûsuf ouvre la bouche, et la referme. Puis il dit ce qu’on dit quand on retrouve ce qu’on cherchait.',
    ],
    image: 'mouchoir',
    phrase: { ...entendu(LOUANGE), fr: 'Dieu merci !' },
    hidden: true,
    after: [
      'Ces deux mots, tu les as lus trois fois ce soir : dans la sourate, dans le vieux livre, et ici.',
      'La porte 16 s’appelle « Les petites sourates », et elle est ouverte. Avant d’y aller, relis la première page du Coran. Elle n’a que sept versets, et tu en connais tous les signes.',
    ],
  },

  lesson: [
    {
      title: 'Le muṣḥaf',
      level: 2,
      blocks: [
        { type: 'p', text: 'Le Coran est le texte. Le muṣḥaf est le livre où il est écrit. Il s’ouvre par la droite, et il a cent quatorze sourates.' },
        { type: 'ul', items: ['Le nom de la sourate est en haut, dans un cadre.', 'La basmala est écrite en tête de toutes les sourates, sauf une. Dans al-Fâtiḥa, elle porte le numéro 1.', 'Un rond suit chaque verset. Le chiffre qui est dedans est celui du verset qu’on vient de finir.', 'Il n’y a ni point ni virgule. Les signes d’arrêt, au-dessus de la ligne, en tiennent la place.'] },
      ],
    },
    {
      title: 'Les signes de son écriture',
      level: 2,
      blocks: [
        { type: 'p', text: 'Les lettres sont les tiennes. Ces signes ont été ajoutés pour aider celui qui lit.' },
        {
          type: 'ul',
          items: [
            '⟦ٱ⟧, l’alif de liaison. Entre deux mots, il se tait. Au début, on l’entend.',
            '⟦ـٰ⟧, le petit alif. Il dit un long « â », comme le grand.',
            '⟦ـۥ⟧ et ⟦ـۦ⟧, un petit و et un petit ي. Ils allongent le « ou » et le « i » après un هـ.',
            '⟦ـۡ⟧, le sukûn des muṣḥafs de Médine. Dans ton cahier, c’est un rond : ⟦ـْ⟧.',
            '⟦اْ⟧, dans ces mêmes muṣḥafs : cet alif est écrit, et il ne se lit pas.',
            '⟦ـٓ⟧, la vague. La voyelle longue dure encore plus longtemps : on écoute, et on fait pareil.',
          ],
        },
      ],
    },
    {
      title: 'Où l’on s’arrête',
      level: 2,
      blocks: [
        { type: 'p', text: 'Au bout d’un verset, on s’arrête, et la dernière voyelle écrite ne se dit pas. À l’intérieur d’un long verset, de petits signes aident à choisir.' },
        {
          type: 'ul',
          items: [
            '⟦ـۘ⟧ : arrête-toi.',
            '⟦ـۙ⟧ : ne t’arrête pas ici.',
            '⟦ـۚ⟧ : comme tu veux.',
            '⟦ـۖ⟧ : tu peux t’arrêter, mais continuer est mieux.',
            '⟦ـۗ⟧ : tu peux continuer, mais t’arrêter est mieux.',
            '⟦ـۛ⟧ deux fois : l’un ou l’autre, jamais les deux.',
          ],
        },
      ],
    },
    {
      title: 'Lire un verset nouveau',
      level: 2,
      blocks: [
        { type: 'ul', items: ['Cherche d’abord son rond : tu sais où tu vas.', 'Lis lentement, un mot après l’autre, sans rien deviner. Ici, chaque signe compte.', 'Écoute ensuite le récitateur, le doigt sur la ligne, et relis avec lui.', 'Demande le sens en dernier.'] },
      ],
    },
    {
      title: 'Dans la page du vieux livre',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: [
            'لِأَنَّ, parce que. لِأَنَّهَا, parce qu’elle, ou parce qu’elles, quand on parle de choses.',
            'مَنْ, celui qui. مِنْ, de. Une seule voyelle les sépare.',
            'هَذِهِ الصَّلَوَاتُ, ces prières. Un pluriel de choses se conduit comme un féminin, et prend هَذِهِ.',
            'مَنْ أَقَامَهَا فَازَ. Le verbe est au passé, et la phrase dit ce qui est toujours vrai : celui qui les accomplit réussit.',
          ],
        },
      ],
    },
  ],
} satisfies DoorStory
