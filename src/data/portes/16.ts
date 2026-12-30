/**
 * Porte 16, « Les petites sourates », la dernière du premier livre : aucune lettre nouvelle, et rien de nouveau sur l'écriture. On lit une petite sourate entière chaque soir,
 * puis les deux derniers textes de l'ancienne leçon, une page que personne n'a montrée, cinq phrases à l'oreille, et tout ce qu'on a lu du Coran depuis la porte 15.
 *
 * Les versets viennent de `versets.json`, que `essai/recitations/textes.mjs` écrit d'après ses sources, et compare signe par signe : ici, on n'en recopie aucun à la main.
 * La basmala est au-dessus du verset 1, sans numéro : ses sources la collent devant, le script l'en détache. Elle se fait entendre avec la récitation d'al-Fâtiḥa, dont elle est le premier verset.
 * Un verset touché est récité en entier. Aucun de ses mots n'a de son à lui, et aucun n'entre dans un exercice, dans la dictée ni sur l'ardoise.
 *
 * « Je suis musulman » et le poème de l'arrivée à Médine viennent de `src/data/courses/lire-l-arabe/10.json`, mot pour mot : le premier est coupé en neuf phrases, le second en ses quatre vers.
 * La page jamais vue est écrite pour cette porte, avec des mots et des formes que le cours a déjà donnés à lire.
 *
 * Les lettres françaises ne viennent qu'au toucher, jamais sous un verset, et le texte n'en écrit aucune (`*…*`) : `npm run livres` le vérifie.
 */
import { motsDe } from '../../lib/mushaf'
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorSurah, DoorWord, SignNote, StoryLine, StoryWord, Verse } from '../portes'
import QUINZE from './15'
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
/** Un verset, tel que ses sources l'écrivent. Dans l'écriture de tous les jours, deux signes empilés sont rangés dans l'ordre d'Unicode, comme sur tout le site : ce sont les mêmes signes. */
const verset = (place: Place, sourate: string, tr: string, fr: string): Verse => {
  const [chapitre = '', n = ''] = place.split(':')
  return { ar: VERSETS[place].courant.normalize('NFC'), mushaf: VERSETS[place].mushaf, tr, fr, source: `Coran, sourate ${sourate} (${chapitre}), verset ${n}`, recited: `${chapitre.padStart(3, '0')}-${n.padStart(3, '0')}` }
}
/** Un mot d'un verset au milieu d'une phrase en français : 0 pour le premier. */
const coran = (place: Place, at: number) => `﴿${motsDe(VERSETS[place].mushaf)[at]}﴾`

type Verset = DoorSurah['verses'][number]
/** Le sens de chaque mot d'un verset, dans l'ordre, et les signes qu'on n'a pas encore rencontrés. */
const mots = (verse: Verse, gloss: string[], ...signs: SignNote[]): Verset => ({ ...verse, gloss, ...(signs.length > 0 && { signs }) })
/** Sans le sens de ses mots, qui ne sert que sur la page de la sourate. */
const sansSens = ({ gloss: _gloss, signs: _signs, ...verse }: Verset): Verse => verse

// Portes 3 à 15
const GRAND_PERE = mot('grandpere', 'جَدِّي', 'jaddî', 'mon grand-père')
const SOURATE = mot('sourate', 'سُورَةٌ', 'sûratun', 'une sourate')
const VERSET = mot('verset', 'آيَةٌ', 'âyatun', 'un verset')
const NUIT = mot('nuit', 'لَيْلٌ', 'laylun', 'la nuit')
const LETTRE = mot('courrier', 'رِسَالَةٌ', 'risâlatun', 'une lettre')
const CHAT = mot('chat', 'قِطٌّ', 'qiṭṭun', 'un chat')
const ANE = mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne')
const LION = mot('lion', 'أَسَدٌ', 'asadun', 'un lion')
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')
const POISSON = mot('poisson', 'سَمَكَةٌ', 'samakatun', 'un poisson')
const AMI = mot('ami', 'صَدِيقٌ', 'ṣadîqun', 'un ami')
const ENFANT = mot('enfant', 'وَلَدٌ', 'waladun', 'un enfant')
const MAITRE = mot('maitre', 'مُعَلِّمٌ', 'muʿallimun', 'un maître')
const COEUR = mot('coeur', 'قَلْبٌ', 'qalbun', 'un cœur')
const LANGUE = mot('langue', 'لِسَانٌ', 'lisânun', 'une langue')
const SOLEIL = mot('soleil', 'شَمْسٌ', 'shamsun', 'un soleil')
const LUNE = mot('lune', 'قَمَرٌ', 'qamarun', 'une lune')
const ETOILE = mot('etoile', 'نَجْمٌ', 'najmun', 'une étoile')
const CIEL = mot('ciel', 'سَمَاءٌ', 'samâʾun', 'un ciel')
const LE_SOLEIL = mot('lesoleil', 'الشَّمْسُ', 'ash-shamsu', 'le soleil')
const LE_CIEL = mot('leciel', 'السَّمَاءُ', 'as-samâʾu', 'le ciel')
const ARBRE = mot('arbre', 'شَجَرَةٌ', 'shajaratun', 'un arbre')
const FEUILLE = mot('feuille', 'وَرَقَةٌ', 'waraqatun', 'une feuille')
const CHEMIN = mot('chemin', 'طَرِيقٌ', 'ṭarîqun', 'un chemin')
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const ECOLE = mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école')
const BUREAU = mot('bureau', 'مَكْتَبٌ', 'maktabun', 'un bureau')
const STYLO = mot('stylo', 'قَلَمٌ', 'qalamun', 'un stylo')
const LECON = mot('lecon', 'دَرْسٌ', 'darsun', 'une leçon')
const SAVON = mot('savon', 'صَابُونٌ', 'ṣâbûnun', 'du savon')
const SUCRE = mot('sucre', 'سُكَّرٌ', 'sukkarun', 'du sucre')
const CAFE = mot('cafe', 'قَهْوَةٌ', 'qahwatun', 'du café')
const VERRE = mot('verrevide', 'كُوبٌ', 'kûbun', 'un verre')
const LAITUE = mot('laitue', 'خَسٌّ', 'khassun', 'une laitue')
const POMME = mot('pomme', 'تُفَّاحَةٌ', 'tuffâḥatun', 'une pomme')
const DATTES = mot('dattes', 'تَمْرٌ', 'tamrun', 'des dattes')
const EAU = mot('eau', 'مَاءٌ', 'mâʾun', 'de l’eau')
const PRIER = mot('prier', 'يُصَلِّي', 'yuṣallî', 'il prie')
const PRIERES = mot('prieres', 'الصَّلَوَاتُ', 'aṣ-ṣalawâtu', 'les prières')
const BIENFAIT = mot('bienfait', 'نِعْمَةٌ', 'niʿmatun', 'un bienfait')
const REPARATION = mot('reparation', 'إِصْلَاحٌ', 'iṣlâḥun', 'une réparation')
const PERDRE = mot('perdre', 'خَسِرَ', 'khasira', 'il a perdu')
const ENTRER = mot('entrer', 'دَخَلَ', 'dakhala', 'il est entré')
const SORTIR = mot('sortir', 'خَرَجَ', 'kharaja', 'il est sorti')
const ASSIS = mot('assis', 'جَلَسَ', 'jalasa', 'il s’est assis')
const PARTIR = mot('partir', 'ذَهَبَ', 'dhahaba', 'il est parti')
const GRIMPER = mot('grimper', 'صَعِدَ', 'ṣaʿida', 'il a grimpé')
const LIRE = mot('lire', 'قَرَأَ', 'qaraʾa', 'il a lu')
const ENTENDRE = mot('entendre', 'سَمِعَ', 'samiʿa', 'il a entendu')
const DESSINER = mot('dessiner', 'رَسَمَ', 'rasama', 'il a dessiné')
const RIRE = mot('rire', 'ضَحِكَ', 'ḍaḥika', 'il a ri')
const DORMIR = mot('dormir', 'نَامَ', 'nâma', 'il s’est endormi')
const ARRETER = mot('arreter', 'قِفْ', 'qif', 'arrête-toi !')

const ECRIRE = phrase('كَتَبَ', 'kataba', 'il a écrit')
const MANGER = phrase('أَكَلَ', 'akala', 'il a mangé')
const MANGE = phrase('كُلْ', 'kul', 'mange !')
const LIS = phrase('اقْرَأْ', 'iqraʾ', 'lis !')
const ECRIS = phrase('اكْتُبْ', 'uktub', 'écris !')
const LA_LUNE = phrase('الْقَمَرُ', 'al-qamaru', 'la lune')
const LE_LIVRE = phrase('الْكِتَابُ', 'al-kitâbu', 'le livre')
const CELUI_QUI = phrase('الَّذِي', 'alladhî', 'celui qui')
const UN = phrase('أَحَدٌ', 'aḥadun', 'un, unique')
const A_DIT = phrase('قَالَ', 'qâla', 'il a dit')
const MOI = phrase('أَنَا', 'anâ', 'moi, je')
const DANS = phrase('فِي', 'fî', 'dans')
const DE = phrase('مِنْ', 'min', 'de')
const SUR = phrase('عَلَى', 'ʿalâ', 'sur')
const VERS = phrase('إِلَى', 'ilâ', 'vers')
const NON = phrase('لَا', 'lâ', 'non, ne… pas')
const MERCI = phrase('شُكْرًا', 'shukran', 'merci')
const GRAND = phrase('كَبِيرٌ', 'kabîrun', 'grand')
const MESSAGER = phrase('رَسُولٌ', 'rasûlun', 'un messager')
const LE_CORAN = phrase('قُرْآنٌ', 'qurʾânun', 'le Coran')
const LA_MECQUE = phrase('مَكَّةُ', 'makkatu', 'La Mecque')
const MUHAMMAD = phrase('مُحَمَّدٌ', 'muḥammadun', 'Muḥammad')
const KARIM = phrase('كَرِيمٌ', 'karîmun', 'Karîm')
const BILAL = phrase('بِلَالٌ', 'bilâlun', 'Bilâl')
const MA_MERE = phrase('أُمِّي', 'ummî', 'ma mère')
const MUSHAF = phrase('مُصْحَف', 'muṣḥaf', 'un Coran imprimé')
const ALLONS_Y = phrase('هَيَّا بِنَا', 'hayyâ binâ', 'Allons-y !')
const MON_LIVRE = phrase('كِتَابِي لَكَ', 'kitâbî laka', 'Mon livre est à toi.')
const AIMENT_JOUER = phrase('يُحِبُّ الْأَطْفَالُ اللَّعِبَ كَثِيرًا', 'yuḥibbu l-aṭfâlu l-laʿiba kathîran', 'Les enfants aiment beaucoup jouer.')
const BEAUCOUP_VOYAGENT = phrase('وَكَثِيرٌ مِنَ النَّاسِ يُسَافِرُ', 'wa-kathîrun mina n-nâsi yusâfiru', 'Et beaucoup de gens voyagent.')
const DE_L_AUBE = phrase('مِنْ طُلُوعِ الْفَجْرِ إِلَى غُرُوبِ الشَّمْسِ', 'min ṭulûʿi l-fajri ilâ ghurûbi sh-shamsi', 'de la pointe de l’aube au coucher du soleil.')
const SI_LE_PAIN = phrase('وَإِذَا كَانَ الْخُبْزُ غِذَاءً لِلْجَسَدِ', 'wa-idhâ kâna l-khubzu ghidhâʾan li-l-jasadi', 'Et si le pain nourrit le corps,')
const AU_LIT = phrase('نَامَ الْحِمَارُ فِي السَّرِيرِ', 'nâma l-ḥimâru fi s-sarîri', 'L’âne s’est endormi dans le lit.')

// Le nom d'une lettre, sur l'ardoise
const ALIF = dit('ا', 'alif')

// La basmala, puis les cinq sourates et le sens de chacun de leurs mots, dans l'ordre
const BASMALA = verset('1:1', 'al-Fâtiḥa', 'bismi llâhi r-raḥmâni r-raḥîmi', 'Au nom de Dieu, le Tout Miséricordieux, le Très Miséricordieux.')
const ASR: Verset[] = [
  mots(verset('103:1', 'al-ʿAṣr', 'wa-l-ʿaṣri', 'Par le temps !'), ['par le temps']),
  mots(verset('103:2', 'al-ʿAṣr', 'inna l-insâna la-fî khusrin', 'L’être humain est en perte,'), ['vraiment', 'l’être humain', 'est dans', 'une perte'], {
    sign: 'ن',
    text: `Dans ${coran('103:2', 1)}, le premier ن ne porte aucun signe, et ce n’est pas un oubli. Écoute comment le récitateur le dit.`,
  }),
  mots(
    verset('103:3', 'al-ʿAṣr', 'illa lladhîna âmanû wa-ʿamilu ṣ-ṣâliḥâti wa-tawâṣaw bi-l-ḥaqqi wa-tawâṣaw bi-ṣ-ṣabri', 'sauf ceux qui croient et font de bonnes actions, qui se recommandent la vérité les uns aux autres, et se recommandent la patience.'),
    ['sauf', 'ceux qui', 'ont cru', 'et ont fait', 'les bonnes actions', 'et se sont recommandé', 'la vérité', 'et se sont recommandé', 'la patience'],
    { sign: 'ا۟', text: 'Un petit rond au-dessus d’un alif, comme dans le livre de Laylâ à la porte 15 : cet alif est écrit, et il ne se lit pas.' },
  ),
]
const KAWTHAR: Verset[] = [
  mots(verset('108:1', 'al-Kawthar', 'innâ aʿṭaynâka l-kawthara', 'Nous t’avons donné l’Abondance.'), ['vraiment, Nous', 't’avons donné', 'l’Abondance']),
  mots(verset('108:2', 'al-Kawthar', 'fa-ṣalli li-rabbika wa-nḥar', 'Prie donc pour ton Seigneur, et sacrifie.'), ['prie donc', 'pour ton Seigneur', 'et sacrifie']),
  mots(verset('108:3', 'al-Kawthar', 'inna shâniʾaka huwa l-abtaru', 'Celui qui te hait, c’est lui qui restera sans descendance.'), ['vraiment', 'celui qui te hait', 'c’est lui', 'l’homme sans descendance']),
]
const IKHLAS: Verset[] = [
  mots(verset('112:1', 'al-Ikhlâṣ', 'qul huwa llâhu aḥadun', 'Dis : Il est Dieu, Unique.'), ['dis', 'Il est', 'Dieu', 'Unique']),
  mots(verset('112:2', 'al-Ikhlâṣ', 'allâhu ṣ-ṣamadu', 'Dieu, Celui dont tous ont besoin.'), ['Dieu', 'Celui dont tous ont besoin']),
  mots(verset('112:3', 'al-Ikhlâṣ', 'lam yalid wa-lam yûlad', 'Il n’a pas engendré, et Il n’a pas été engendré.'), ['ne… pas', 'Il a engendré', 'et ne… pas', 'Il a été engendré']),
  mots(
    verset('112:4', 'al-Ikhlâṣ', 'wa-lam yakun lahu kufuwan aḥadun', 'Et nul n’est Son égal.'),
    ['et ne… pas', 'a été', 'à Lui', 'égal', 'personne'],
    { sign: 'لَّ', text: `Dans ${coran('112:4', 1)}, le ن n’a aucun signe, et le ل qui le suit porte une shadda. Écoute comment le récitateur passe de l’un à l’autre.` },
    { sign: 'ـٌۢ', text: 'Le petit م collé à la dernière voyelle : tu l’as vu à la porte 15, dans le long verset. Là aussi, écoute le récitateur.' },
  ),
]
const FALAQ: Verset[] = [
  mots(verset('113:1', 'al-Falaq', 'qul aʿûdhu bi-rabbi l-falaqi', 'Dis : Je cherche protection auprès du Seigneur de l’aube,'), ['dis', 'je cherche protection', 'auprès du Seigneur de', 'l’aube']),
  mots(verset('113:2', 'al-Falaq', 'min sharri mâ khalaqa', 'contre le mal de ce qu’Il a créé,'), ['contre', 'le mal de', 'ce que', 'Il a créé'], {
    sign: 'ن',
    text: `Dans ${coran('113:2', 0)}, le ن n’a pas de signe non plus. Écoute, et fais pareil dans les versets qui suivent.`,
  }),
  mots(verset('113:3', 'al-Falaq', 'wa-min sharri ghâsiqin idhâ waqaba', 'contre le mal de la nuit, quand elle s’étend,'), ['et contre', 'le mal de', 'une nuit obscure', 'quand', 'elle s’étend']),
  mots(verset('113:4', 'al-Falaq', 'wa-min sharri n-naffâthâti fi l-ʿuqadi', 'contre le mal de celles qui soufflent sur les nœuds,'), ['et contre', 'le mal de', 'celles qui soufflent', 'sur', 'les nœuds']),
  mots(verset('113:5', 'al-Falaq', 'wa-min sharri ḥâsidin idhâ ḥasada', 'et contre le mal de l’envieux, quand il envie.'), ['et contre', 'le mal de', 'un envieux', 'quand', 'il envie']),
]
const NAS: Verset[] = [
  mots(verset('114:1', 'an-Nâs', 'qul aʿûdhu bi-rabbi n-nâsi', 'Dis : Je cherche protection auprès du Seigneur des gens,'), ['dis', 'je cherche protection', 'auprès du Seigneur de', 'les gens']),
  mots(verset('114:2', 'an-Nâs', 'maliki n-nâsi', 'le Roi des gens,'), ['le Roi de', 'les gens']),
  mots(verset('114:3', 'an-Nâs', 'ilâhi n-nâsi', 'le Dieu des gens,'), ['le Dieu de', 'les gens']),
  mots(verset('114:4', 'an-Nâs', 'min sharri l-waswâsi l-khannâsi', 'contre le mal de celui qui chuchote, puis se retire,'), ['contre', 'le mal de', 'celui qui chuchote', 'celui qui se retire']),
  mots(verset('114:5', 'an-Nâs', 'alladhî yuwaswisu fî ṣudûri n-nâsi', 'qui chuchote dans la poitrine des gens,'), ['celui qui', 'chuchote', 'dans', 'les poitrines de', 'les gens']),
  mots(verset('114:6', 'an-Nâs', 'mina l-jinnati wa-n-nâsi', 'qu’il soit des djinns ou des gens.'), ['parmi', 'les djinns', 'et les gens']),
]

// La feuille de Yûnus, « Je suis musulman »
const CROIRE = mot('croire', 'أُؤْمِنُ', 'uʾminu', 'je crois')
const NOURRIR = mot('nourrir', 'رَزَقَ', 'razaqa', 'il a donné de quoi vivre')
const OBEIR = mot('obeir', 'أُطِيعُ', 'uṭîʿu', 'j’obéis')
const ENVOYER = mot('envoyer', 'بُعِثَ', 'buʿitha', 'il a été envoyé')
const GUIDER = mot('guider', 'يُرْشِدُ', 'yurshidu', 'il montre le chemin')
const PARADIS = mot('paradis', 'جَنَّةٌ', 'jannatun', 'un jardin, le Paradis')

const JE_SUIS = phrase('أَنَا مُسْلِمٌ', 'anâ muslimun', 'Je suis musulman,')
const JE_CROIS = phrase('أُؤْمِنُ بِاللَّهِ', 'uʾminu bi-llâhi', 'je crois en Dieu,')
const M_A_CREE = phrase('وَهُوَ الَّذِي خَلَقَنِي وَرَزَقَنِي وَهَدَانِي', 'wa-huwa lladhî khalaqanî wa-razaqanî wa-hadânî', 'et c’est Lui qui m’a créé, qui m’a donné de quoi vivre, et qui m’a guidé,')
const JE_REMERCIE = phrase('وَأَشْكُرُهُ عَلَى نِعَمِهِ الْكَثِيرَةِ', 'wa-ashkuruhu ʿalâ niʿamihi l-kathîrati', 'et je Le remercie pour Ses nombreux bienfaits,')
const LE_PLUS_GRAND = phrase('وَأَكْبَرُهَا نِعْمَةُ الْإِسْلَامِ', 'wa-akbaruhâ niʿmatu l-islâmi', 'et le plus grand d’entre eux est le bienfait de l’islam.')
const J_AIME = phrase('أُحِبُّ اللَّهَ تَعَالَى وَأُطِيعُ أَوَامِرَهُ', 'uḥibbu llâha taʿâlâ wa-uṭîʿu awâmirahu', 'J’aime Dieu, le Très-Haut, et j’obéis à Ses ordres,')
const SON_MESSAGER = phrase('وَأُؤْمِنُ أَنَّ مُحَمَّدًا ﷺ عَبْدُ اللَّهِ وَرَسُولُهُ', 'wa-uʾminu anna muḥammadan ṣalla-llâhu-ʿalayhi-wa-sallama ʿabdu llâhi wa-rasûluhu', 'et je crois que Muḥammad ﷺ est le serviteur de Dieu et Son messager,')
const VERS_LE_PARADIS = phrase('بُعِثَ لِيُرْشِدَ جَمِيعَ النَّاسِ إِلَى طَرِيقِ الْجَنَّةِ', 'buʿitha li-yurshida jamîʿa n-nâsi ilâ ṭarîqi l-jannati', 'envoyé pour montrer à tous les gens le chemin du Paradis,')
const SA_PAROLE = phrase('وَأُؤْمِنُ أَنَّ الْقُرْآنَ كَلَامُ اللَّهِ', 'wa-uʾminu anna l-qurʾâna kalâmu llâhi', 'et je crois que le Coran est la parole de Dieu.')

// La feuille de Ghâlib, le poème
const PLEINE_LUNE = mot('pleinelune', 'بَدْرٌ', 'badrun', 'une pleine lune')
const DEVOIR = mot('devoir', 'وَجَبَ', 'wajaba', 'c’est devenu un devoir')
const APPELER = mot('appeler', 'دَعَا', 'daʿâ', 'il a appelé')
const HONORER = mot('honorer', 'شَرَّفَ', 'sharrafa', 'il a fait honneur à')
const VILLE = mot('ville', 'مَدِينَةٌ', 'madînatun', 'une ville')
const BIENVENUE = mot('bienvenue', 'مَرْحَبًا', 'marḥaban', 'bienvenue !')

const VERS_1 = phrase('طَلَعَ الْبَدْرُ عَلَيْنَا مِنْ ثَنِيَّاتِ الْوَدَاعِ', 'ṭalaʿa l-badru ʿalaynâ min thaniyyâti l-wadâʿi', 'La pleine lune s’est levée sur nous, depuis Thaniyyât al-Wadâʿ.')
const VERS_2 = phrase('وَجَبَ الشُّكْرُ عَلَيْنَا مَا دَعَا لِلَّهِ دَاعِ', 'wajaba sh-shukru ʿalaynâ mâ daʿâ li-llâhi dâʿi', 'Dire merci est un devoir pour nous, tant que quelqu’un appelle vers Dieu.')
const VERS_3 = phrase('أَيُّهَا الْمَبْعُوثُ فِينَا جِئْتَ بِالْأَمْرِ الْمُطَاعِ', 'ayyuha l-mabʿûthu fînâ jiʾta bi-l-amri l-muṭâʿi', 'Ô toi qui as été envoyé parmi nous, tu es venu avec un ordre auquel on obéit.')
const VERS_4 = phrase('جِئْتَ شَرَّفْتَ الْمَدِينَةَ مَرْحَبًا يَا خَيْرَ دَاعِ', 'jiʾta sharrafta l-madînata marḥaban yâ khayra dâʿi', 'Tu es venu, et tu as fait honneur à Médine. Bienvenue, ô toi, le meilleur de ceux qui appellent !')

// La feuille de Bilâl : une page que personne n'a montrée
const A_ECRIT = phrase('كَتَبَ بِلَالٌ رِسَالَةً إِلَى يُوسُفَ وَلَيْلَى', 'kataba bilâlun risâlatan ilâ yûsufa wa-laylâ', 'Bilâl a écrit une lettre à Yûsuf et à Laylâ.')
const EST_PARTI = phrase('ثُمَّ ذَهَبَ إِلَى الْمَدْرَسَةِ', 'thumma dhahaba ila l-madrasati', 'Puis il est parti à l’école.')
const EST_ENTRE = phrase('دَخَلَ الْحِمَارُ مِنَ الْبَابِ، وَرَأَى الرِّسَالَةَ فَوْقَ الْمَكْتَبِ', 'dakhala l-ḥimâru mina l-bâbi wa-raʾa r-risâlata fawqa l-maktabi', 'L’âne est entré par la porte, et il a vu la lettre sur le bureau.')
const L_A_MANGEE = phrase('فَأَكَلَهَا، ثُمَّ نَامَ تَحْتَ الشَّجَرَةِ', 'fa-akalahâ thumma nâma taḥta sh-shajarati', 'Alors il l’a mangée, puis il s’est endormi sous l’arbre.')
const OU_EST_MA_LETTRE = phrase('قَالَ بِلَالٌ: أَيْنَ رِسَالَتِي؟', 'qâla bilâlun ayna risâlatî', 'Bilâl a dit : « Où est ma lettre ? »')
const AVEC_MON_ANE = phrase('ضَحِكَ كَرِيمٌ وَقَالَ: مَعَ حِمَارِي!', 'ḍaḥika karîmun wa-qâla maʿa ḥimârî', 'Karîm a ri, et il a dit : « Avec mon âne ! »')
const CETTE_LETTRE = phrase('فَأَخَذَ بِلَالٌ وَرَقَةً جَدِيدَةً، وَصَعِدَ عَلَى الشَّجَرَةِ، وَكَتَبَ هَذِهِ الرِّسَالَةَ', 'fa-akhadha bilâlun waraqatan jadîdatan wa-ṣaʿida ʿala sh-shajarati wa-kataba hâdhihi r-risâlata', 'Alors Bilâl a pris une feuille neuve, il a grimpé dans l’arbre, et il a écrit cette lettre.')

// La dictée de Laylâ : cinq phrases des portes 4 à 10
const MONTE = phrase('رَكِبَ كَرِيمٌ حِمَارًا', 'rakiba karîmun ḥimâran', 'Karîm est monté sur un âne.')
const ECRIT_UNE_LETTRE = phrase('أُمِّي تَكْتُبُ رِسَالَةً', 'ummî taktubu risâlatan', 'Ma mère écrit une lettre.')
const A_LU = phrase('قَرَأَ يُونُسُ كِتَابًا', 'qaraʾa yûnusu kitâban', 'Yûnus a lu un livre.')
const A_GRIMPE = phrase('صَعِدَ غَالِبٌ إِلَى الْبَيْتِ', 'ṣaʿida ghâlibun ila l-bayti', 'Ghâlib a grimpé jusqu’à la maison.')
const LUNE_HAUTE = phrase('الْقَمَرُ فَوْقَ الشَّجَرَةِ', 'al-qamaru fawqa sh-shajarati', 'La lune est au-dessus de l’arbre.')

// L'étiquette du cahier
const LECTEUR = phrase('قَارِئٌ', 'qâriʾun', 'un lecteur')
const JE_SUIS_LECTEUR = phrase('أَنَا قَارِئٌ', 'anâ qâriʾun', 'Je suis un lecteur.')

const SENS = 'Le sens de la sourate'
const AVANT_LA_PAGE = 'Avant d’ouvrir le livre'
const TITRE_COUSINS = 'Tu les avais déjà vus'

export default {
  aide: 'toucher',

  cover: {
    image: 'veillee',
    text: [
      'Mercredi soir. Après le repas, Jaddî s’assoit dans son fauteuil, et il sort son Coran de son sac en tissu. Ses lunettes sont sur son nez. Cette fois, tout le monde les voit.',
      'Il ouvre le livre, et il le regarde un moment. Puis il enlève ses lunettes, il les range dans leur étui, et il tend le livre à Yûsuf, à deux mains. « Et tes lunettes ? » demande Laylâ. « Quelles lunettes ? » dit Jaddî.',
      '« Hier, tu as lu la première page. Ce soir, va tout à la fin. C’est là que sont les petites sourates. Une par soir, et dimanche, tu en auras lu cinq. »',
      'Ce matin, le facteur a laissé une enveloppe de Médine, un peu trop épaisse. Bilâl a écrit dessus, en français.',
    ],
    letter: { text: 'À n’ouvrir que dimanche soir. Dedans, il y a trois feuilles, et pas un mot de français. Karîm dit que Yûsuf ne tiendra pas jusqu’à jeudi. Moi, j’ai dit dimanche. J’ai quand même mis beaucoup de colle.', from: 'Bilâl, qui vous fait confiance' },
    after: [
      'Yûsuf tient l’enveloppe devant la lampe. On ne voit rien. Laylâ la lui reprend, et elle la pose tout en haut de l’étagère, contre le gros dictionnaire.',
      '« D’abord, la sourate », dit Jaddî. Yûsuf est déjà parti se laver les mains.',
    ],
    people: [
      { who: 'grandpere', name: 'Jaddî', text: 'a retrouvé ses lunettes. Il préfère quand même écouter.' },
      { who: 'yusuf', name: 'Yûsuf', text: 'lit une sourate chaque soir, à voix haute, jusqu’à dimanche.' },
      { who: 'layla', name: 'Laylâ', text: 'surveille l’enveloppe, et trouve des chaises pour tout le monde.' },
      { who: 'bilal', name: 'Bilâl', text: 'a mis beaucoup de colle.' },
      { who: 'karim', name: 'Karîm', text: 'pense que cinq soirs, c’est très long.' },
      { who: 'chat', name: 'Le chat des voisins', text: 'vient pour le coussin.' },
    ],
    goals: ['lire cinq petites sourates, du premier mot au dernier', 'lire « Je suis musulman », et le poème de l’arrivée à Médine', 'lire à voix haute une page que personne ne t’a montrée', 'écrire cinq phrases à l’oreille', 'dire toi-même ce que tu sais faire, et ce que tu veux revoir'],
    path: [
      { kicker: 'un vélo', phrase: phrase('دَرَّاجَةٌ', 'darrâjatun', 'un vélo') },
      { kicker: 'un livre', phrase: MUSHAF },
      { kicker: 'un lecteur', phrase: LECTEUR },
    ],
  },

  before: {
    title: 'Par l’autre bout',
    text: [
      'Hier, Yûsuf avait ouvert le livre à la première page. Ce soir, il l’ouvre à la dernière. Il recule un peu, une feuille à la fois. En général, plus on va vers la fin, plus les sourates sont courtes. Il y en a une qui tient dans la paume de sa main.',
      '« Et si je me trompe ? » « Alors tu recommences, dit Jaddî. On a toute la soirée. »',
      'Avant de lire, relis ces six mots. Tu les connais tous.',
    ],
    words: [SOURATE, VERSET, NUIT, GRAND_PERE, LETTRE, CHAT],
    notes: [
      {
        title: 'Au-dessus du premier verset',
        points: [
          `En tête de ces cinq sourates, on lit la même ligne : ﴿${VERSETS['1:1'].mushaf}﴾. C’est la basmala.`,
          'Tu l’as lue à la porte 15, dans al-Fâtiḥa. Là-bas, elle avait un rond, et le numéro 1.',
          'Ici, elle est posée au-dessus du verset 1. Elle n’a pas de rond, et on ne lui donne pas de numéro.',
        ],
      },
      {
        title: 'Comment on lit, ces soirs-là',
        points: [
          'Lis un verset à voix haute, en entier. Puis touche-le : le récitateur le dit, et ses mots se séparent.',
          'Tu as hésité ? Reprends le verset au premier mot. Jaddî fait pareil depuis longtemps.',
          'Le sens attend derrière un bouton. Tu le demandes quand tu veux, ou pas du tout.',
          'La récitation a ses règles, le tajwîd. Elles s’apprennent avec une personne qui récite bien, et qui t’écoute.',
        ],
      },
    ],
    pair: {
      title: 'Pour se lancer',
      phrase: ALLONS_Y,
      groups: [2],
      text: 'Deux mots de la porte 14, et un seul souffle. Yûsuf les dit tout bas, avant de tourner la page.',
    },
    practice: {
      kind: 'choix',
      title: AVANT_LA_PAGE,
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Yûsuf va en lire cinq. Quel mot est-ce ?', choices: [son(VERSET), son(SOURATE), son(LETTRE)], answer: 1, hint: 'Son nom est écrit dans un cadre, en haut de la page.', explain: 'سُورَةٌ, une sourate. Elle est faite de versets.' },
        { ask: 'Qu’est-ce qui attend en haut de l’étagère ?', ...son(LETTRE), choices: [CHAT, LETTRE, LUNE], answer: 1, explain: 'رِسَالَةٌ, une lettre. Elle est fermée jusqu’à dimanche.' },
        { ask: 'Où est écrit « la nuit » ?', choices: [son(NUIT), son(GRAND_PERE), son(CHAT)], answer: 0, explain: 'لَيْلٌ. Le même ل au début et à la fin.' },
        { ask: 'Qu’est-ce que c’est ?', ...son(VERSET), choices: [SOURATE, LETTRE, VERSET], answer: 2, hint: 'Son alif porte une vague.', explain: 'آيَةٌ, un verset. Un rond le ferme.' },
        { ask: 'Lequel dit « Allons-y ! » ?', choices: [son(MERCI), son(ALLONS_Y), son(LIS)], answer: 1, explain: 'هَيَّا بِنَا. C’est l’heure.' },
      ],
    },
    start: 'Cinq soirs, cinq sourates, vingt et un versets. Ce soir, la première : al-ʿAṣr.',
  },

  letters: [
    {
      surah: 103,
      tab: 'Al-ʿAṣr',
      called: 'Mercredi soir',
      kicker: 'Mercredi soir · sourate 103',
      title: 'Al-ʿAṣr',
      image: 'soir1',
      text: [
        'Yûsuf s’assoit par terre, le dos contre le fauteuil. De là-haut, Jaddî voit la page par-dessus son épaule. Enfin, il ne la voit pas, puisqu’il n’a pas ses lunettes. Personne ne dit rien.',
        'Laylâ passait seulement reprendre un crayon. Elle le prend, et elle s’assoit au bord du tapis.',
        'Trois versets. Le premier tient en un seul mot, et tu l’as déjà lu à la porte 9. Le dernier en a neuf. Ne regarde pas la longueur. Regarde le mot d’après.',
      ],
      pairs: { kicker: AVANT_LA_PAGE, title: 'Trois mots que tu connais', text: 'Ce sont des mots de tous les jours, pris dans tes cahiers. Chacun a un parent dans la sourate. Tu le chercheras quand tu l’auras lue.' },
      words: [PERDRE, REPARATION],
      phrases: [CELUI_QUI],
      name: 'سُورَةُ ٱلْعَصْرِ',
      basmala: BASMALA,
      steps: { title: 'Lis, puis écoute', text: 'D’abord la basmala, puis un verset à la fois. Lis-le en entier, puis touche-le.' },
      verses: ASR,
      whole: { title: 'La sourate entière', text: 'Trois versets, quatorze mots. Lis-la d’un bout à l’autre. Puis écoute-la, le doigt sur la ligne.', button: 'Écouter la sourate', sense: SENS },
      after: [
        'Quand Yûsuf relève la tête, Laylâ est toujours là. Son crayon a roulé sous le fauteuil, et elle ne l’a même pas vu partir.',
        '« Demain, prends un coussin, dit Jaddî. Le sol est dur. » « Je ne faisais que passer », dit Laylâ. Et elle va choisir le coussin.',
      ],
      cousins: {
        title: TITRE_COUSINS,
        text: 'À gauche, un mot de tous les jours. À droite, un mot de la sourate : touche-le, et tu entends son verset en entier.',
        rows: [
          { say: texte(PERDRE), fr: PERDRE.fr, verse: sansSens(ASR[1]!), at: 3, sense: 'une perte', text: 'Cherche خ, س, ر dans les deux. À gauche, il a perdu. À droite, c’est la perte.' },
          { say: texte(REPARATION), fr: REPARATION.fr, verse: sansSens(ASR[2]!), at: 4, sense: 'les bonnes actions', text: 'Cherche ص, ل, ح. À gauche, on remet une chose en bon état. À droite, ce sont les actions bonnes.' },
          { say: CELUI_QUI, fr: CELUI_QUI.fr, verse: sansSens(ASR[2]!), at: 1, sense: 'ceux qui', text: 'À gauche, une seule personne. À droite, plusieurs : regarde le bout du mot.' },
        ],
      },
      notes: [],
      practice: {
        kind: 'choix',
        title: 'س ou ص ?',
        intro: 'Des mots de tous les jours. Les deux lettres sifflent, et la seconde remplit la bouche.',
        rounds: [
          { ask: 'Où est écrit « un ami » ?', choices: [son(LANGUE), son(POISSON), son(AMI)], answer: 2, hint: 'Il commence par la plus ronde des deux.', explain: 'صَدِيقٌ, un ami. Il commence par ص.' },
          { ask: 'Qu’est-ce que c’est ?', ...son(SAVON), choices: [SAVON, SUCRE, SOLEIL], answer: 0, explain: 'صَابُونٌ, du savon. Le « â » et le « ou » sont longs.' },
          { ask: 'Il a grimpé : quel mot ?', choices: [son(ENTENDRE), son(GRIMPER), son(ASSIS)], answer: 1, hint: 'Cherche la boucle allongée de ص.', explain: 'صَعِدَ, il a grimpé. سَمِعَ, il a entendu.' },
          { ask: 'Et « il a perdu » ?', choices: [son(PERDRE), son(LAITUE), son(DESSINER)], answer: 0, hint: 'Trois lettres, et une voyelle sur chacune.', explain: 'خَسِرَ, il a perdu. خَسٌّ, c’est une laitue.' },
        ],
      },
      reward: { text: 'Trois versets lus, sur vingt et un.', after: 'L’enveloppe n’a pas bougé de l’étagère.' },
    },

    {
      surah: 108,
      tab: 'Al-Kawthar',
      called: 'Jeudi soir',
      kicker: 'Jeudi soir · sourate 108',
      title: 'Al-Kawthar',
      image: 'soir2',
      text: [
        'Le coussin est déjà pris. Le chat des voisins dort dessus, en rond, une patte sur les yeux. Laylâ va chercher le tabouret de la cuisine.',
        'En passant, Yûsuf regarde l’étagère. « On est jeudi, et l’enveloppe est toujours fermée. Karîm s’est trompé. » « La soirée n’est pas finie », dit Laylâ.',
        'Voici la sourate la plus courte du Coran : trois versets, dix mots. Son nom est au bout du premier verset.',
      ],
      pairs: { kicker: AVANT_LA_PAGE, title: 'Deux mots, et une phrase', text: 'Lis-les, puis touche-les. Dans la phrase, retiens surtout le dernier mot.' },
      words: [PRIER, PRIERES],
      phrases: [AIMENT_JOUER],
      name: 'سُورَةُ ٱلْكَوْثَرِ',
      basmala: BASMALA,
      steps: { title: 'Lis, puis écoute', text: 'La basmala, puis les trois versets. Prends ton temps : ici, chaque mot compte.' },
      verses: KAWTHAR,
      whole: { title: 'La sourate entière', text: 'Trois versets, dix mots. Lis-la d’un bout à l’autre. Puis écoute-la, le doigt sur la ligne.', button: 'Écouter la sourate', sense: SENS },
      after: [
        '« C’est déjà fini ? » dit Yûsuf. « Relis-la, dit Jaddî. Elle est courte, alors va lentement. » Yûsuf la relit. Le chat change de patte, et se rendort.',
        'Avant d’aller au lit, Yûsuf s’arrête devant l’étagère. Il regarde l’enveloppe. Il la regarde même assez longtemps. Puis il va se coucher.',
      ],
      cousins: {
        title: TITRE_COUSINS,
        text: 'À gauche, des mots de tous les jours. Le second est dans sa phrase : c’est elle que tu entends.',
        rows: [
          { say: texte(PRIER), fr: PRIER.fr, verse: sansSens(KAWTHAR[1]!), at: 0, sense: 'prie donc', text: 'ص, puis un ل avec sa shadda. À gauche, il prie. À droite, c’est une demande : prie.' },
          { say: AIMENT_JOUER, shown: 'كَثِيرًا', fr: 'beaucoup', verse: sansSens(KAWTHAR[0]!), at: 2, sense: 'l’Abondance', text: 'Cherche ك, ث, ر. À droite, un و s’est glissé au milieu.' },
        ],
      },
      notes: [],
      practice: {
        kind: 'choix',
        title: 'ك ou ق ?',
        intro: 'Des mots de tous les jours. Le premier se dit sur le palais. Le second, tout au fond de la gorge.',
        rounds: [
          { ask: 'Un cœur : quel mot ?', choices: [son(CHIEN), son(COEUR)], answer: 1, hint: 'Touche les deux, et écoute le début.', explain: 'قَلْبٌ, un cœur. Avec un ك, c’est un chien.' },
          { ask: 'Qu’est-ce que c’est ?', ...son(SUCRE), choices: [SUCRE, STYLO, LUNE], answer: 0, explain: 'سُكَّرٌ, du sucre. Le ك compte double.' },
          { ask: 'Où est écrit « une lune » ?', choices: [son(STYLO), son(BUREAU), son(LUNE)], answer: 2, hint: 'Ses trois lettres sont ق, م, ر.', explain: 'قَمَرٌ, une lune. قَلَمٌ, un stylo. Une seule lettre change.' },
          { ask: 'Et ici ?', ...son(CAFE), choices: [VERRE, CAFE, FEUILLE], answer: 1, explain: 'قَهْوَةٌ, du café. Jaddî en laisse toujours un peu au fond.' },
        ],
      },
      reward: { text: 'Six versets lus, sur vingt et un.', after: 'L’enveloppe a passé la nuit de jeudi. À Médine, Karîm n’en revient pas.' },
    },

    {
      surah: 112,
      tab: 'Al-Ikhlâṣ',
      called: 'Vendredi soir',
      kicker: 'Vendredi soir · sourate 112',
      title: 'Al-Ikhlâṣ',
      image: 'soir3',
      text: [
        'Papa apporte le thé, et Maman, les verres. « On ne reste pas », dit Papa. Puis il va chercher deux chaises.',
        'Il tourne sa cuillère, et elle tinte, une fois, deux fois, trois fois. Tout le monde le regarde. Il pose la cuillère.',
        'Quatre versets. Le premier, tu l’as lu à la porte 5. Et ne cherche pas le nom de la sourate dans ses versets, car il n’y est pas. Al-ikhlâṣ, c’est garder une chose pure, sans rien y mélanger.',
      ],
      pairs: { kicker: AVANT_LA_PAGE, title: 'Quatre mots courts', text: 'Deux d’entre eux finissent d’un coup, sans voyelle. Dans la sourate, il y en aura d’autres.' },
      words: [ENFANT, ARRETER],
      phrases: [UN, A_DIT],
      name: 'سُورَةُ ٱلْإِخْلَاصِ',
      basmala: BASMALA,
      steps: { title: 'Lis, puis écoute', text: 'La basmala, puis les quatre versets. Au bout d’un mot, un sukûn se lit aussi : on ferme, et on passe au suivant.' },
      verses: IKHLAS,
      whole: { title: 'La sourate entière', text: 'Quatre versets, quinze mots. Lis-la d’un bout à l’autre. Puis écoute-la, le doigt sur la ligne.', button: 'Écouter la sourate', sense: SENS },
      after: [
        'Laylâ compte sur ses doigts. Trois versets mercredi, trois hier, quatre ce soir. « Dix ! Demain, il me faudra d’autres mains. »',
        '« Demain, dit Papa, je ferai la vaisselle avant. » Il laisse sa chaise à côté du fauteuil.',
      ],
      cousins: {
        title: TITRE_COUSINS,
        text: 'Trois mots de tes cahiers, et trois mots de la sourate. Touche celui de droite : le récitateur dit le verset entier.',
        rows: [
          { say: UN, fr: UN.fr, verse: sansSens(IKHLAS[0]!), at: 3, sense: 'Unique', text: 'C’est le même mot, lettre pour lettre et voyelle pour voyelle.' },
          { say: A_DIT, fr: A_DIT.fr, verse: sansSens(IKHLAS[0]!), at: 0, sense: 'dis', text: 'À gauche, il a dit. À droite, dis. Le mot s’est raccourci, et il finit d’un coup.' },
          { say: texte(ENFANT), fr: ENFANT.fr, verse: sansSens(IKHLAS[2]!), at: 1, sense: 'Il a engendré', text: 'ل et د dans les deux. Le و du début ne s’écrit pas ici. Il revient deux mots plus loin.' },
        ],
      },
      notes: [],
      practice: {
        kind: 'choix',
        title: 'Des mots qui finissent d’un coup',
        intro: 'Des mots de tous les jours. Un sukûn au bout : rien ne vient après.',
        rounds: [
          { ask: 'Lequel dit « mange ! » ?', choices: [son(MANGER), son(MANGE)], answer: 1, hint: 'Un ordre est court, et celui-ci finit d’un coup.', explain: 'كُلْ, mange ! أَكَلَ, il a mangé.' },
          { ask: 'Que te demande ce mot ?', ...son(ARRETER), choices: [ENTENDRE, GRIMPER, ARRETER], answer: 2, explain: 'قِفْ, arrête-toi ! Deux lettres suffisent.' },
          { ask: 'Lequel dit « lis ! » ?', choices: [son(LIS), son(LIRE), son(LE_LIVRE)], answer: 0, hint: 'Cherche un sukûn sur la hamza.', explain: 'اقْرَأْ, lis ! قَرَأَ, il a lu.' },
          { ask: 'Lequel dit « écris ! » ?', choices: [son(ECRIRE), son(BUREAU), son(ECRIS)], answer: 2, explain: 'اكْتُبْ, écris ! كَتَبَ, il a écrit. مَكْتَبٌ, c’est un bureau.' },
        ],
      },
      reward: { text: 'Dix versets lus, sur vingt et un.', after: 'Autour du fauteuil, il y a maintenant un tabouret et deux chaises.' },
    },

    {
      surah: 113,
      tab: 'Al-Falaq',
      called: 'Samedi soir',
      kicker: 'Samedi soir · sourate 113',
      title: 'Al-Falaq',
      image: 'soir4',
      text: [
        'On sonne. C’est la voisine, qui cherche son chat. « Il est là », dit Laylâ, et elle montre le coussin. « Je le prends, et je m’en vais », dit la voisine. Laylâ lui a déjà apporté la chaise du balcon.',
        'Cinq versets. Le nom de la sourate, l’aube, est au bout du premier. Les quatre autres commencent presque pareil. Lis bien ce qui vient ensuite : c’est là qu’ils changent.',
      ],
      pairs: { kicker: AVANT_LA_PAGE, title: 'Trois mots, et une phrase', text: 'Deux verbes de trois lettres, un moment du jour, et une phrase de la porte 14.' },
      words: [ENTRER, SORTIR, NUIT],
      phrases: [DE_L_AUBE],
      name: 'سُورَةُ ٱلْفَلَقِ',
      basmala: BASMALA,
      steps: { title: 'Lis, puis écoute', text: 'La basmala, puis les cinq versets. Quand deux débuts se ressemblent, ne devine pas la suite : lis-la.' },
      verses: FALAQ,
      whole: { title: 'La sourate entière', text: 'Cinq versets, vingt-trois mots. Lis-la d’un bout à l’autre. Puis écoute-la, le doigt sur la ligne.', button: 'Écouter la sourate', sense: SENS },
      after: [
        'Sur le palier, la voisine se retourne. « Demain, c’est à la même heure ? » Puis elle rentre chez elle.',
        'Deux minutes plus tard, on sonne encore. Elle avait oublié le chat.',
      ],
      cousins: {
        title: TITRE_COUSINS,
        text: 'Le premier a la même forme que son voisin. Les deux autres sont exactement le même mot.',
        rows: [
          { say: texte(ENTRER), fr: ENTRER.fr, verse: sansSens(FALAQ[1]!), at: 3, sense: 'Il a créé', text: 'Trois lettres, trois « a ». Beaucoup de verbes ont cette forme-là, et chacun a son sens.' },
          { say: SI_LE_PAIN, shown: 'وَإِذَا', fr: 'et si', verse: sansSens(FALAQ[2]!), at: 3, sense: 'quand', text: 'Enlève le وَ. Il reste le même mot. Dans ce verset, il veut dire « quand ».' },
          { say: DANS, fr: DANS.fr, verse: sansSens(FALAQ[3]!), at: 3, sense: 'sur', text: 'Le même petit mot. Dans le livre, le ي du bout n’a pas ses points.' },
        ],
      },
      notes: [],
      practice: {
        kind: 'choix',
        title: 'Trois lettres, trois « a »',
        intro: 'Des verbes de tous les jours. Ils se ressemblent : lis-les jusqu’au bout.',
        rounds: [
          { ask: 'Il est entré : quel mot ?', image: 'entrer', choices: [son(SORTIR), son(ENTRER)], answer: 1, hint: 'Cherche celui où le خ est au milieu.', explain: 'دَخَلَ, il est entré. خَرَجَ, il est sorti.' },
          { ask: 'Qu’a-t-il fait ?', ...son(ASSIS), choices: [ASSIS, RIRE, DORMIR], answer: 0, explain: 'جَلَسَ, il s’est assis. Il restait donc une chaise.' },
          { ask: 'Il est parti : quel mot ?', choices: [son(PARTIR), son(ECRIRE), son(ENTRER)], answer: 0, hint: 'Cherche celui qui commence par ذ.', explain: 'ذَهَبَ, il est parti.' },
          { ask: 'Et ici, qu’a-t-il fait ?', ...son(SORTIR), choices: [ENTRER, LIRE, SORTIR], answer: 2, explain: 'خَرَجَ, il est sorti. Le chat, lui, n’en a aucune envie.' },
        ],
      },
      reward: { text: 'Quinze versets lus, sur vingt et un.', after: 'Demain, c’est dimanche. Yûsuf l’a déjà dit quatre fois.' },
    },

    {
      surah: 114,
      tab: 'An-Nâs',
      called: 'Dimanche soir',
      kicker: 'Dimanche soir · sourate 114',
      title: 'An-Nâs',
      image: 'soir5',
      text: [
        'La voisine est revenue, et elle a amené son mari. Il ne reste plus une seule chaise : Papa s’est assis sur sa caisse à outils. Par la fenêtre, la lune est toute ronde.',
        'Le téléphone tient debout contre la théière. Dedans, il y a Karîm, Yûnus et Ghâlib, serrés comme des dattes. De Bilâl, on ne voit qu’une manche.',
        'Voici la toute dernière sourate du Coran. Elle a six versets, et le même mot en ferme cinq. Trouve-le d’abord avec les yeux, sans rien dire.',
      ],
      pairs: { kicker: AVANT_LA_PAGE, title: 'Deux mots, et une phrase', text: 'Tous les trois ont un س. Écoute-le bien : ce soir, il revient souvent.' },
      words: [LECON, SOLEIL],
      phrases: [BEAUCOUP_VOYAGENT],
      name: 'سُورَةُ ٱلنَّاسِ',
      basmala: BASMALA,
      steps: { title: 'Lis, puis écoute', text: 'La basmala, puis les six versets. Tu as tout ce qu’il faut.' },
      verses: NAS,
      whole: { title: 'La sourate entière', text: 'Six versets, vingt mots. Lis-la d’un bout à l’autre. Puis écoute-la, le doigt sur la ligne.', button: 'Écouter la sourate', sense: SENS },
      after: ['Vingt et un versets en cinq soirs. Pendant un moment, personne ne parle, même dans le téléphone.', '« L’enveloppe ! » dit Karîm. Laylâ est déjà debout sur le tabouret.'],
      cousins: {
        title: TITRE_COUSINS,
        text: 'Deux mots que tu lis depuis longtemps, et leur place dans la sourate.',
        rows: [
          { say: BEAUCOUP_VOYAGENT, shown: 'النَّاسِ', fr: 'les gens', verse: sansSens(NAS[0]!), at: 3, sense: 'les gens', text: 'C’est le même mot. Dans le livre, la petite tête de ص dit que l’alif se tait.' },
          { say: CELUI_QUI, fr: CELUI_QUI.fr, verse: sansSens(NAS[4]!), at: 0, sense: 'celui qui', text: 'Le même mot, sans les points du ي.' },
        ],
      },
      notes: [],
      practice: {
        kind: 'choix',
        title: 'Le ل qui se tait',
        intro: 'Des mots de tous les jours. Devant une lettre du soleil, le ل de الْـ ne se dit pas.',
        rounds: [
          { ask: 'Où est écrit « le soleil » ?', choices: [son(LA_LUNE), son(LE_LIVRE), son(LE_SOLEIL)], answer: 2, explain: 'الشَّمْسُ. Le ل se tait, et le ش compte double.' },
          { ask: 'Dans lequel entends-tu le ل de الْـ ?', choices: [son(LE_CIEL), son(LA_LUNE), son(PRIERES)], answer: 1, hint: 'Cherche celui qui n’a pas de shadda juste après.', explain: 'الْقَمَرُ, la lune. Le ق est une lettre de la lune.' },
          { ask: 'Le ciel : quel mot ?', choices: [son(LE_CIEL), son(CIEL)], answer: 0, hint: '« Le », et non « un ».', explain: 'السَّمَاءُ, le ciel. سَمَاءٌ, un ciel.' },
          { ask: 'Qu’est-ce que c’est ?', ...son(LECON), choices: [SOLEIL, LECON, SAVON], answer: 1, explain: 'دَرْسٌ, une leçon. Celle-ci est finie.' },
        ],
      },
      reward: { text: 'Vingt et un versets lus, sur vingt et un.', after: 'Et maintenant, les ciseaux.' },
    },
  ],

  kept: {
    pages: [
      {
        tab: 'Feuille 1',
        called: 'Je suis musulman',
        kicker: 'Dans l’enveloppe, première feuille',
        title: 'La feuille de Yûnus',
        text: [
          'La colle a bien tenu. Laylâ coupe le bord, et trois feuilles glissent sur la table. Quelque chose de lourd est resté au fond. « Les feuilles d’abord ! » dit Bilâl, ou plutôt sa manche.',
          'La première est écrite par Yûnus, sans une rature. « Ici, toute la classe la sait par cœur, dit-il. On la lit une phrase chacun. »',
          'Elle a neuf phrases. Six mots ne se devinent pas, et les voici. Les autres, tu les connais, ou tu connais leur famille.',
        ],
        words: { kicker: 'Avant de lire', title: 'Six mots à connaître', text: 'Lis chacun d’eux, puis touche-le.', items: [CROIRE, NOURRIR, OBEIR, ENVOYER, GUIDER, PARADIS] },
        heading: 'أنا مسلم',
        moment: ['musulman1', 'musulman2', 'musulman3', 'musulman4', 'musulman5'],
        sheet: { title: 'Je suis musulman', text: 'C’est son titre. Lis une phrase, puis touche-la : tu l’entends, et ses mots se détachent.' },
        lines: [
          ligne(0, JE_SUIS, '،', [2], seul(MOI), un('مُسْلِمٌ', 'musulman')),
          ligne(0, JE_CROIS, '،', [2], seul(CROIRE), un('بِاللَّهِ', 'en Dieu')),
          ligne(1, M_A_CREE, '،', [2, 1, 2], fil('وَ', un('وَهُوَ', 'et c’est Lui')), seul(CELUI_QUI, 'qui'), un('خَلَقَنِي', 'm’a créé'), fil('وَ', un('وَرَزَقَنِي', 'et m’a donné de quoi vivre', NOURRIR)), fil('وَ', un('وَهَدَانِي', 'et m’a guidé'))),
          ligne(1, JE_REMERCIE, '،', [2, 2], fil('وَ', un('وَأَشْكُرُهُ', 'et je Le remercie', MERCI)), seul(SUR, 'pour'), un('نِعَمِهِ', 'Ses bienfaits', BIENFAIT), un('الْكَثِيرَةِ', 'nombreux')),
          ligne(1, LE_PLUS_GRAND, '.', [1, 2], fil('وَ', un('وَأَكْبَرُهَا', 'et le plus grand d’entre eux', GRAND)), un('نِعْمَةُ', 'le bienfait de', BIENFAIT), un('الْإِسْلَامِ', 'l’islam')),
          ligne(2, J_AIME, '،', [3, 2], un('أُحِبُّ', 'j’aime'), un('اللَّهَ', 'Dieu'), un('تَعَالَى', 'le Très-Haut'), fil('وَ', un('وَأُطِيعُ', 'et j’obéis à', OBEIR)), un('أَوَامِرَهُ', 'Ses ordres')),
          ligne(3, SON_MESSAGER, '،', [2, 2, 3], fil('وَ', un('وَأُؤْمِنُ', 'et je crois', CROIRE)), un('أَنَّ', 'que'), un('مُحَمَّدًا', 'Muḥammad', MUHAMMAD), un('ﷺ', 'que la prière et le salut de Dieu soient sur lui'), un('عَبْدُ', 'le serviteur de'), un('اللَّهِ', 'Dieu'), fil('وَ', un('وَرَسُولُهُ', 'et Son messager', MESSAGER))),
          ligne(3, VERS_LE_PARADIS, '،', [2, 2, 3], seul(ENVOYER, 'envoyé'), un('لِيُرْشِدَ', 'pour montrer le chemin à', GUIDER), un('جَمِيعَ', 'tous'), un('النَّاسِ', 'les gens'), seul(VERS), un('طَرِيقِ', 'le chemin de', CHEMIN), un('الْجَنَّةِ', 'le Paradis', PARADIS)),
          ligne(4, SA_PAROLE, '.', [2, 3], fil('وَ', un('وَأُؤْمِنُ', 'et je crois', CROIRE)), un('أَنَّ', 'que'), un('الْقُرْآنَ', 'le Coran', LE_CORAN), un('كَلَامُ', 'la parole de'), un('اللَّهِ', 'Dieu')),
        ],
        cousins: {
          title: 'Déjà lus cette semaine',
          text: 'Trois mots de cette feuille étaient dans les sourates. Touche celui de gauche : tu entends sa phrase. Touche celui de droite : c’est le verset entier.',
          labels: ['Sur cette feuille', 'Dans la sourate'],
          rows: [
            { line: 2, word: 2, fr: 'm’a créé', verse: sansSens(FALAQ[1]!), at: 3, sense: 'Il a créé', text: 'Le même verbe. À gauche, نِي s’est accroché au bout : « me ».' },
            { line: 1, word: 0, fr: 'je crois', verse: sansSens(ASR[2]!), at: 2, sense: 'ont cru', text: 'Une hamza, puis م et ن. À gauche, « je ». À droite, « ils ».' },
            { line: 7, word: 3, fr: 'les gens', verse: sansSens(NAS[1]!), at: 1, sense: 'les gens', text: 'Tu l’as lu cinq fois ce soir. Le voici dans une phrase de tous les jours.' },
          ],
        },
        note: {
          title: 'Dans la marge',
          points: [
            'Après le nom de Muḥammad, ﷺ est une phrase entière écrite en un seul signe : « que la prière et le salut de Dieu soient sur lui ».',
            'خَلَقَنِي, رَزَقَنِي, هَدَانِي : le petit bout نِي dit « me ».',
            'نِعَمِهِ, Ses bienfaits. أَوَامِرَهُ, Ses ordres. Le petit bout, cette fois, dit « Ses ».',
            'مُسْلِمٌ, c’est Yûnus qui parle. Une fille dit مُسْلِمَةٌ.',
          ],
        },
        practice: {
          kind: 'choix',
          title: 'Qu’as-tu lu ?',
          intro: 'Retourne voir la feuille autant que tu veux.',
          rounds: [
            { ask: 'Par quels mots commence-t-elle ?', choices: [son(J_AIME), son(JE_SUIS), son(SA_PAROLE)], answer: 1, hint: 'Regarde la toute première ligne, à droite.', explain: 'أَنَا مُسْلِمٌ. C’est aussi son titre.' },
            { ask: 'Quel mot dit « il a donné de quoi vivre » ?', image: 'nourrir', choices: [son(NOURRIR), son(GUIDER), son(ENVOYER)], answer: 0, explain: 'رَزَقَ. Sur la feuille, نِي s’y accroche : رَزَقَنِي.' },
            { ask: 'Quel est le plus grand des bienfaits, d’après elle ?', choices: [{ label: 'l’eau', ...son(EAU) }, { label: 'les dattes', ...son(DATTES) }, { label: 'l’islam', ...son(LE_PLUS_GRAND) }], answer: 2, hint: 'Relis la phrase qui finit par le premier point.', explain: 'وَأَكْبَرُهَا نِعْمَةُ الْإِسْلَامِ. L’eau et les dattes sont sur le dessin.' },
            { ask: 'Après quel nom as-tu lu ce signe ?', alone: 'ﷺ', choices: [{ label: 'Bilâl', ...son(BILAL) }, { label: 'Muḥammad', ...son(MUHAMMAD) }, { label: 'Karîm', ...son(KARIM) }], answer: 1, explain: 'مُحَمَّدًا ﷺ. À voix haute, on dit toute la phrase.' },
            { ask: 'Vers quoi mène le chemin de la huitième phrase ?', choices: [ECOLE, MAISON, PARADIS], answer: 2, hint: 'C’est son dernier mot.', explain: 'طَرِيقِ الْجَنَّةِ, le chemin du Paradis.' },
          ],
        },
      },

      {
        tab: 'Feuille 2',
        called: 'L’arrivée à Médine',
        kicker: 'Dans l’enveloppe, deuxième feuille',
        title: 'La feuille de Ghâlib',
        text: [
          'Ghâlib a dessiné une lune dans la marge, et il l’a un peu écrasée avec son coude. « C’est un poème, dit-il. Il a quatre vers. »',
          'On raconte que des gens de Médine l’ont dit pour accueillir le Prophète ﷺ. Les savants ne sont pas d’accord sur le moment.',
          '« On le chante ? » demande Laylâ. « On le lit, dit Ghâlib. Un vers a deux moitiés. Au milieu, tu reprends ton souffle. »',
        ],
        words: { kicker: 'Avant de lire', title: 'Six mots à connaître', text: 'Ce sont des mots de poème. Lis-les, puis touche-les.', items: [PLEINE_LUNE, DEVOIR, APPELER, HONORER, VILLE, BIENVENUE] },
        poem: true,
        moment: ['medine1', 'medine2', 'medine3', 'medine4'],
        sheet: { title: 'L’arrivée à Médine', text: 'Quatre vers, et deux arcs sous chacun. Lis un arc, respire, puis lis l’autre.' },
        lines: [
          ligne(0, VERS_1, '', [3, 3], un('طَلَعَ', 's’est levée'), un('الْبَدْرُ', 'la pleine lune', PLEINE_LUNE), un('عَلَيْنَا', 'sur nous'), seul(DE, 'depuis'), un('ثَنِيَّاتِ', 'Thaniyyât : c’est un nom'), un('الْوَدَاعِ', 'al-Wadâʿ : c’est un nom')),
          ligne(1, VERS_2, '', [3, 4], seul(DEVOIR), un('الشُّكْرُ', 'dire merci', MERCI), un('عَلَيْنَا', 'pour nous'), un('مَا', 'tant que'), seul(APPELER, 'appelle'), un('لِلَّهِ', 'vers Dieu'), un('دَاعِ', 'quelqu’un qui appelle')),
          ligne(2, VERS_3, '', [3, 3], un('أَيُّهَا', 'ô toi'), un('الْمَبْعُوثُ', 'qui as été envoyé', ENVOYER), un('فِينَا', 'parmi nous', DANS), un('جِئْتَ', 'tu es venu'), un('بِالْأَمْرِ', 'avec l’ordre'), un('الْمُطَاعِ', 'auquel on obéit', OBEIR)),
          ligne(3, VERS_4, '', [3, 4], un('جِئْتَ', 'tu es venu'), un('شَرَّفْتَ', 'tu as fait honneur à', HONORER), un('الْمَدِينَةَ', 'Médine', VILLE), seul(BIENVENUE), un('يَا', 'ô'), un('خَيْرَ', 'le meilleur de'), un('دَاعِ', 'ceux qui appellent')),
        ],
        echoes: {
          title: 'D’une feuille à l’autre',
          text: 'Trois mots du poème ont un parent sur la feuille de Yûnus. Touche une carte : tu entends sa phrase, ou son vers.',
          labels: ['Chez Yûnus', 'Chez Ghâlib'],
          rows: [
            { say: VERS_LE_PARADIS, shown: 'بُعِثَ', fr: 'envoyé', line: 2, word: 1, sense: 'celui qui a été envoyé', text: 'ب, ع, ث dans les deux.' },
            { say: J_AIME, shown: 'وَأُطِيعُ', fr: 'et j’obéis à', line: 2, word: 5, sense: 'auquel on obéit', text: 'À gauche, quelqu’un obéit. À droite, on parle de l’ordre auquel on obéit.' },
            { say: JE_REMERCIE, shown: 'وَأَشْكُرُهُ', fr: 'et je Le remercie', line: 1, word: 1, sense: 'dire merci', text: 'ش, ك, ر. Ce sont aussi les lettres de شُكْرًا.' },
          ],
        },
        note: {
          title: 'Dans la marge',
          points: [
            'Thaniyyât al-Wadâʿ est le nom d’un endroit. Un nom se lit, et ne se traduit pas.',
            'مَدِينَةٌ, une ville. Avec الْـ, c’est la Ville : Médine.',
            'La pleine lune est une image. Le poème parle de celui qui arrive.',
            'الْوَدَاعِ, دَاعِ, الْمُطَاعِ : tous les vers finissent sur le même son. C’est la rime.',
          ],
        },
        practice: {
          kind: 'choix',
          title: 'Qu’as-tu lu ?',
          intro: 'Retourne voir le poème autant que tu veux.',
          rounds: [
            { ask: 'Au premier vers, qu’est-ce qui s’est levé ?', choices: [SOLEIL, PLEINE_LUNE, ETOILE], answer: 1, explain: 'الْبَدْرُ, la pleine lune. قَمَرٌ, c’est la lune, ronde ou pas.' },
            { ask: 'Au deuxième vers, quel est le devoir ?', choices: [{ label: 'dire merci', ...son(MERCI) }, { label: 'partir', ...son(PARTIR) }, { label: 'écrire', ...son(ECRIRE) }], answer: 0, hint: 'Cherche ces trois lettres dans le vers : ش, ك, ر.', explain: 'الشُّكْرُ, dire merci.' },
            { ask: 'Quelle ville le poème nomme-t-il ?', choices: [{ label: 'La Mecque', ...son(LA_MECQUE) }, { label: 'Médine', ...son(VILLE) }], answer: 1, hint: 'Regarde le troisième mot du dernier vers.', explain: 'الْمَدِينَةَ, la Ville. C’est là que Bilâl habite.' },
            { ask: 'Quelqu’un arrive chez toi. Que lui dis-tu ?', image: 'bienvenue', choices: [son(NON), son(SORTIR), son(BIENVENUE)], answer: 2, explain: 'مَرْحَبًا, bienvenue !' },
          ],
        },
      },
    ],
    text: { title: 'Les deux feuilles', whole: 'Écouter les deux feuilles' },
  },

  photos: {
    tab: 'Feuille 3',
    kicker: 'Pour finir, 1 sur 3',
    title: 'La feuille de Bilâl',
    text: [
      'Sur la troisième feuille, l’écriture penche, et un petit bout d’écorce est resté collé dans un coin.',
      '« Celle-là, ce n’est pas une leçon, dit Bilâl. C’est ce qui m’est arrivé lundi. » Dans le téléphone, Karîm rit déjà tout seul.',
      'Lis-la à voix haute, du premier mot au dernier. Personne ne te l’a montrée, et rien ne t’aide : pas d’image, pas de son, pas de lettres françaises. Tu connais tous ses mots.',
    ],
    items: [
      { ...A_ECRIT, mark: '.', image: 'jamaisvue1', gloss: ['a écrit', 'Bilâl', 'une lettre', 'à', 'Yûsuf', 'et à Laylâ'], caption: 'La toute première lettre. Vous ne l’avez jamais reçue.' },
      { ...EST_PARTI, mark: '.', image: 'jamaisvue2', gloss: ['puis', 'il est parti', 'à', 'l’école'], caption: 'La porte est restée ouverte.' },
      { ...EST_ENTRE, mark: '.', image: 'jamaisvue3', gloss: ['est entré', 'l’âne', 'par', 'la porte', 'et il a vu', 'la lettre', 'sur', 'le bureau'], caption: 'Personne ne l’avait invité.' },
      { ...L_A_MANGEE, mark: '.', image: 'jamaisvue4', gloss: ['alors il l’a mangée', 'puis', 'il s’est endormi', 'sous', 'l’arbre'], caption: 'Il reste un coin de l’enveloppe.' },
      { ...OU_EST_MA_LETTRE, image: 'jamaisvue5', gloss: ['a dit', 'Bilâl', 'où', 'ma lettre'], caption: 'Même sous le tapis, il n’y a rien.' },
      { ...AVEC_MON_ANE, image: 'jamaisvue6', gloss: ['a ri', 'Karîm', 'et il a dit', 'avec', 'mon âne'], caption: 'Avec, et même dedans.' },
      { ...CETTE_LETTRE, mark: '.', image: 'jamaisvue7', gloss: ['alors a pris', 'Bilâl', 'une feuille', 'neuve', 'et il a grimpé', 'dans', 'l’arbre', 'et il a écrit', 'cette', 'lettre'], caption: 'L’âne dort toujours dessous.' },
    ],
    band: { title: 'Cinq soirs', open: 'Touche une sourate que tu as lue : tu l’entends en entier.' },
    note: {
      title: 'Dans la marge',
      points: [
        'فَأَكَلَهَا, un seul mot, et toute une phrase : فَـ, alors ; أَكَلَ, il a mangé ; ـهَا, elle, la lettre.',
        'رِسَالَةٌ devient رِسَالَتِي, ma lettre. Quand quelque chose s’y accroche, le ة s’ouvre.',
        'إِلَى يُوسُفَ : après إِلَى, on attend un « i ». Quelques prénoms, comme يُوسُفُ, prennent un « a » à la place.',
      ],
    },
    tell: { title: 'Raconte-la', text: 'Retourne la feuille, et raconte l’histoire en français. Qui a mangé quoi ? Et pourquoi Bilâl écrit-il dans un arbre ? Si on rit, c’est que tu l’as bien lue.' },
    practice: {
      kind: 'choix',
      title: 'Qu’as-tu lu ?',
      intro: 'La feuille est toujours là. Tu peux la relire avant de répondre.',
      rounds: [
        { ask: 'À qui Bilâl avait-il écrit ?', choices: [{ label: 'à Karîm', ...son(KARIM) }, { label: 'à Yûsuf et à Laylâ', ...son(A_ECRIT) }, { label: 'à sa mère', ...son(MA_MERE) }], answer: 1, hint: 'C’est au bout de la première phrase.', explain: 'إِلَى يُوسُفَ وَلَيْلَى, à Yûsuf et à Laylâ.' },
        { ask: 'Où était la lettre ?', choices: [BUREAU, ARBRE, PORTE], answer: 0, explain: 'فَوْقَ الْمَكْتَبِ, sur le bureau.' },
        { ask: 'Qui est entré par la porte ?', choices: [CHAT, ENFANT, ANE], answer: 2, explain: 'دَخَلَ الْحِمَارُ, l’âne est entré.' },
        { ask: 'Qu’a-t-il mangé ?', choices: [POMME, LETTRE, DATTES], answer: 1, hint: 'Dans فَأَكَلَهَا, le bout du mot parle de quelque chose qu’il vient de voir.', explain: 'La lettre. ـهَا, c’est elle.' },
        { ask: 'Où a-t-il dormi ?', choices: [{ label: 'sous l’arbre', ...son(L_A_MANGEE) }, { label: 'dans le lit', ...son(AU_LIT) }], answer: 0, explain: 'تَحْتَ الشَّجَرَةِ, sous l’arbre. Le lit, c’était à la porte 10.' },
        { ask: 'Où Bilâl a-t-il écrit cette feuille-ci ?', choices: [{ label: 'à l’école', ...son(ECOLE) }, { label: 'sur l’âne', ...son(ANE) }, { label: 'dans l’arbre', ...son(CETTE_LETTRE) }], answer: 2, hint: 'Repense au petit bout d’écorce.', explain: 'وَصَعِدَ عَلَى الشَّجَرَةِ. Là-haut, une lettre ne risque rien.' },
      ],
    },
  },

  unseen: {
    alone: 'Lis toute la feuille à voix haute, à ton allure. Quand tu as fini, dis-le.',
    button: 'J’ai tout lu',
    after: 'Maintenant, touche chaque ligne : elle se dit, et son dessin arrive. Demande le sens en dernier.',
    timer: {
      limit: 120,
      title: 'Un minuteur, si tu en veux un',
      text: 'Une page comme celle-ci se lit en moins de deux minutes. Lance-le, puis commence à lire. Il ne sonne pas, et tu peux t’en passer.',
      start: 'Lancer le minuteur',
      late: 'Les deux minutes sont passées. Continue tranquillement : la page ne va nulle part.',
      under: 'Moins de deux minutes, et sans aide.',
      over: 'Tu l’as lue jusqu’au bout, et c’est ce qui compte. Relis-la demain, et regarde le temps changer.',
      again: 'La relire avec le minuteur',
    },
    help: {
      title: 'Un mot a résisté ?',
      text: 'Ce n’est pas une note. Chaque difficulté a sa porte, et elle est toujours ouverte.',
      rows: [
        { text: 'Une voyelle longue, comme dans قَالَ et dans الْبَابِ', door: 1 },
        { text: 'Un ل qui se tait, comme dans الشَّجَرَةِ', door: 7 },
        { text: 'Deux mots qui se tiennent, comme فَوْقَ الْمَكْتَبِ', door: 10 },
        { text: 'Un petit mot collé à un autre, comme dans فَأَكَلَهَا', door: 11 },
        { text: 'Un mot que tu ne reconnais plus', door: 13 },
      ],
    },
  },

  writing: {
    title: 'L’étiquette du cahier',
    text: [
      'Au fond de l’enveloppe, il y avait deux cahiers neufs, un rouge et un bleu. Voilà pourquoi elle était si épaisse. Sur chaque couverture, une étiquette blanche attend.',
      'Laylâ y écrit son prénom. Yûsuf garde le stylo en l’air. Puis il écrit deux mots, et ce n’est pas son prénom.',
    ],
    build: {
      word: LECTEUR,
      steps: [
        { ink: 'قَا', letter: 'ق', syllable: 'aa', text: 'Une boucle, deux points, et l’alif, qui ne donne pas la main à la suite.' },
        { ink: 'قَارِ', letter: 'ر', syllable: 'i', text: 'Le ر glisse sous la ligne. Lui non plus ne donne pas la main.' },
        { ink: 'قَارِئٌ', letter: 'ء', syllable: 'un', text: 'Un ى tout seul, sans points, et la hamza s’assoit dessus.' },
      ],
    },
    tip: 'Au bout de قَارِئٌ, la hamza a pris le ى pour chaise. Sous son prénom, Laylâ vient d’ajouter قَارِئَةٌ, une lectrice.',
    trace: [
      { ...MOI, bare: 'أنا' },
      { ...LECTEUR, bare: 'قارئ' },
    ],
    copy: JE_SUIS_LECTEUR,
    alif: ALIF,
  },

  spelling: {
    tab: 'La dictée',
    sheet: {
      kicker: 'Pour finir, 2 sur 3',
      title: 'Laylâ dicte',
      text: [
        'Laylâ se lève. « À moi », dit-elle. Dans son carnet, elle a recopié les phrases qu’elle aimait, depuis le premier colis. Elle en choisit cinq. Yûsuf les a toutes lues. Cette fois, il ne les verra pas.',
        'Fais comme lui. Prends une feuille, ou le clavier de la porte 12, et écoute autant que tu veux.',
      ],
      items: [
        { ...MONTE, image: 'monte', gloss: ['est monté', 'Karîm', 'sur un âne'], caption: 'Porte 4.' },
        { ...ECRIT_UNE_LETTRE, image: 'ecritlettre', gloss: ['ma mère', 'écrit', 'une lettre'], caption: 'Porte 5.' },
        { ...A_LU, image: 'litcabane', gloss: ['a lu', 'Yûnus', 'un livre'], caption: 'Porte 6.' },
        { ...A_GRIMPE, image: 'mainspropres', gloss: ['a grimpé', 'Ghâlib', 'jusqu’à', 'la maison'], caption: 'Porte 9.' },
        { ...LUNE_HAUTE, image: 'lunearbre', gloss: ['la lune', 'au-dessus de', 'l’arbre'], caption: 'Porte 10.' },
      ],
      note: {
        title: 'Avant de comparer, relis-toi',
        points: ['Arrête-toi au bout de chaque mot. Le « t » est-il encore là ?', 'Un « n » qui s’en va à l’arrêt ne s’écrit pas avec un ن.', 'Cherche les hamzas. Il y en a une dans trois phrases sur cinq.'],
      },
    },
    title: 'Cinq phrases, sans les voir',
    steps: [
      { title: 'Écoute', text: 'La phrase entière, autant de fois que tu veux. Compte les mots.' },
      { title: 'Écris', text: 'Sur ta feuille, ou au clavier. Arrête-toi au bout de chaque mot, comme à la porte 12.' },
      { title: 'Compare', text: 'Demande à voir. Le bon texte arrive, et le dessin avec lui.' },
    ],
    parts: [
      [
        { ar: 'رَكِبَ', tr: 'rakiba' },
        { ar: 'كَرِيمٌ', tr: 'karîmun', traps: [{ trap: 'tanwin', text: 'Arrête-toi sur le mot : le « n » s’en va. Il était dans la voyelle, et il n’a pas de lettre.' }] },
        { ar: 'حِمَارًا', tr: 'ḥimâran', traps: [{ trap: 'tanwin', text: 'Pas de ن ici non plus. Mais « an » se pose sur un alif, et cet alif s’écrit.' }] },
      ],
      [
        { ar: 'أُمِّي', tr: 'ummî', traps: [{ trap: 'hamza', text: 'Le mot commence par une hamza. Avec « ou », elle s’assoit sur l’alif : أ.' }] },
        { ar: 'تَكْتُبُ', tr: 'taktubu' },
        { ar: 'رِسَالَةً', tr: 'risâlatan', traps: [{ trap: 'ta', text: 'Arrête-toi sur le mot : le « t » rentre, et il reste un souffle. C’est un ة.' }, { trap: 'tanwin', text: 'Le ة porte « an » tout seul. Après lui, on n’ajoute ni ن ni alif.' }] },
      ],
      [
        { ar: 'قَرَأَ', tr: 'qaraʾa', traps: [{ trap: 'hamza', text: 'Entre deux « a », la hamza s’assoit sur un alif : أ.' }] },
        { ar: 'يُونُسُ', tr: 'yûnusu' },
        { ar: 'كِتَابًا', tr: 'kitâban', traps: [{ trap: 'tanwin', text: 'Pas de ن : c’est « an », posé sur un alif.' }] },
      ],
      [
        { ar: 'صَعِدَ', tr: 'ṣaʿida' },
        { ar: 'غَالِبٌ', tr: 'ghâlibun', traps: [{ trap: 'tanwin', text: 'À l’arrêt, le « n » s’en va : il était dans la voyelle.' }] },
        { ar: 'إِلَى', tr: 'ila', traps: [{ trap: 'hamza', text: 'Avec « i », la hamza passe sous l’alif : إ.' }, { trap: 'ya', text: 'Le « â » du bout s’écrit ى, sans points.' }] },
        { ar: 'الْبَيْتِ', tr: 'l-bayti', traps: [{ trap: 'ta', text: 'À l’arrêt, le « t » reste. C’est un ت ouvert.' }] },
      ],
      [
        { ar: 'الْقَمَرُ', tr: 'al-qamaru' },
        { ar: 'فَوْقَ', tr: 'fawqa' },
        { ar: 'الشَّجَرَةِ', tr: 'sh-shajarati', traps: [{ trap: 'ta', text: 'À l’arrêt, le « t » rentre. C’est un ة.' }] },
      ],
    ],
    traps: QUINZE.spelling.traps,
    where: QUINZE.spelling.where,
    door: 12,
    done: {
      title: 'Cinq phrases à l’oreille',
      text: ['Laylâ prend son stylo vert, et elle relit la feuille de Yûsuf. Elle cherche longtemps. « Là, dit-elle enfin, il y a une tache. » C’est de la confiture.'],
      whole: 'Écouter les cinq phrases',
      caught: 'Ce qui a essayé de te tromper',
      clear: 'Aucun piège n’a marché. Laylâ rebouche son stylo vert.',
    },
    signs: QUINZE.spelling.signs,
  },

  reread: {
    tab: 'Relire',
    kicker: 'Pour finir, 3 sur 3',
    title: 'Les six sourates',
    text: [
      'Le thé est froid, et personne n’est parti. « Encore une fois, dit Jaddî. Toutes, depuis al-Fâtiḥa. » Yûsuf lit la première, Laylâ lit la suivante, et le livre passe de l’un à l’autre.',
      'Lis-les avec eux, à voix haute, dans l’ordre que tu veux. Quand une sourate est lue, coche-la toi-même. Personne ne note, et personne ne compte les hésitations.',
      'Si tu en gardes une pour demain, elle t’attendra ici.',
    ],
    first: { name: QUINZE.surah.name, called: QUINZE.surah.title, verses: QUINZE.surah.verses.map(sansSens), door: 15 },
    steps: { title: 'Choisis une sourate', text: 'Lis-la d’abord. Le récitateur est là si tu veux vérifier, un verset ou la sourate entière.' },
    whole: 'Écouter la sourate',
    tick: 'Je l’ai lue',
    ticked: 'Lue',
    done: 'Six sourates, vingt-huit versets, et c’est toi qui les as lus.',
    note: {
      title: 'Et après ?',
      points: [
        'Une sourate par soir, comme Yûsuf : en une semaine, tu les as toutes relues.',
        'Ouvre un vrai muṣḥaf. Al-Fâtiḥa est au tout début, et les cinq autres sont à la fin. Cherche leur nom dans le cadre.',
        'Lis-les devant quelqu’un qui récite bien. Il entend ce qu’une page ne peut pas entendre.',
      ],
    },
  },

  skills: {
    tab: 'Bilan',
    kicker: 'Avant de refermer',
    title: 'Ce que tu sais faire',
    text: [
      'Au dos de son carnet, Laylâ trace deux colonnes : « Je sais le faire », et « À revoir ». « Il n’y a pas de mauvaise colonne, dit-elle. Dans la mienne, il y a encore la hamza. »',
      'À toi. Lis l’exemple à voix haute, touche-le, puis choisis. Tu peux changer d’avis autant de fois que tu veux.',
    ],
    yes: 'Je sais le faire',
    again: 'À revoir',
    rows: [
      { title: 'Tenir une voyelle longue', phrase: texte(PORTE), door: 1, text: 'Un « â », un « î » ou un « ou » qui dure.' },
      { title: 'Appuyer sur une lettre double', phrase: texte(SUCRE), door: 4, text: 'La shadda, ـّ.' },
      { title: 'Laisser un ل se taire', phrase: texte(LE_SOLEIL), door: 7, text: 'Devant une lettre du soleil.' },
      { title: 'Reconnaître les vingt-huit lettres', phrase: phrase('عُصْفُورٌ', 'ʿuṣfûrun', 'un petit oiseau'), door: 9, text: 'Seules, au début, au milieu ou à la fin d’un mot.' },
      { title: 'Passer d’un mot à l’autre', phrase: phrase('فِي الْبَيْتِ', 'fi l-bayti', 'dans la maison'), door: 10, text: 'Sans s’arrêter entre les deux.' },
      { title: 'Suivre une page entière', phrase: phrase('ثُمَّ صَعِدَ عَلَى الْمَكْتَبِ', 'thumma ṣaʿida ʿala l-maktabi', 'Puis il a grimpé sur le bureau.'), door: 11, text: 'Les petits mots qui attachent une phrase à celle d’avant.' },
      { title: 'Écrire ce que tu entends', phrase: phrase('كَتَبَ بِلَالٌ قِصَّةً', 'kataba bilâlun qiṣṣatan', 'Bilâl a écrit une histoire.'), door: 12, text: 'Et reconnaître les quatre pièges.' },
      { title: 'Deviner un mot inconnu', phrase: phrase('وَغَسَلَ يَدَيْهِ', 'wa-ghasala yadayhi', 'Et il s’est lavé les mains.'), door: 13, text: 'Avec l’image, ce qu’il y a dedans, la suite, ou un retour en arrière.' },
      { title: 'Lire sans les lettres françaises', phrase: phrase('الْأُسْبُوعُ سَبْعَةُ أَيَّامٍ', 'al-usbûʿu sabʿatu ayyâmin', 'La semaine a sept jours.'), door: 14, text: 'C’est ce que tu viens de faire, d’un bout à l’autre.' },
      { title: 'Te retrouver dans un muṣḥaf', phrase: MUSHAF, door: 15, text: 'L’alif qui se tait, le petit alif, la vague, et les signes d’arrêt.' },
    ],
    waiting: 'Réponds quand tu veux. La page garde tes réponses.',
    all: 'Dix lignes, et tu sais toutes les faire. À la porte 1, tu n’avais qu’une seule lettre.',
    some: 'Voilà où retourner, une porte à la fois. Elles restent toutes ouvertes.',
  },

  challenge: [
    { ask: 'Quel mot va avec l’image ?', image: 'guider', choices: [son(OBEIR), son(GUIDER), son(NOURRIR)], answer: 1, explain: 'يُرْشِدُ : il montre le chemin.' },
    { ask: 'Où est la lettre ?', show: EST_ENTRE.ar, choices: [{ label: 'sous l’arbre', ...son(ARBRE) }, { label: 'devant l’école', ...son(ECOLE) }, { label: 'sur le bureau', ...son(BUREAU) }], answer: 2, explain: 'فَوْقَ الْمَكْتَبِ : sur le bureau.' },
    { ask: 'Qui a mangé la première lettre de Bilâl ?', choices: [son(ANE), son(CHAT), son(LION)], answer: 0, explain: 'حِمَارٌ : un âne. C’est celui de Karîm.' },
    { ask: 'Lequel veut dire « bienvenue » ?', choices: [son(DEVOIR), son(BIENVENUE), son(HONORER)], answer: 1, explain: 'مَرْحَبًا : bienvenue !' },
    { ask: 'Lequel te donne un ordre ?', choices: [son(LIRE), son(LE_LIVRE), son(LIS)], answer: 2, explain: 'اقْرَأْ : lis ! Il finit d’un coup.' },
    { ask: 'Quel mot va avec l’image ?', image: 'pleinelune', choices: [son(PLEINE_LUNE), son(SOLEIL), son(ETOILE)], answer: 0, explain: 'بَدْرٌ : une pleine lune.' },
    { ask: 'Que veut dire cette phrase ?', show: J_AIME.ar, choices: [{ label: 'Je crois en Dieu.', ...son(JE_CROIS) }, { label: 'J’aime Dieu, le Très-Haut, et j’obéis à Ses ordres.', ...son(J_AIME) }, { label: 'Je suis musulman.', ...son(JE_SUIS) }], answer: 1, explain: 'أُحِبُّ : j’aime. أُطِيعُ : j’obéis.' },
    { ask: 'Dans lequel le ل de الْـ se tait-il ?', choices: [son(LA_LUNE), son(LE_LIVRE), son(LE_SOLEIL)], answer: 2, explain: 'الشَّمْسُ : le ش est une lettre du soleil.' },
    { ask: 'Lequel veut dire « une ville » ?', choices: [son(VILLE), son(PARADIS), son(ECOLE)], answer: 0, explain: 'مَدِينَةٌ : une ville.' },
    { ask: 'Celui qui lit, comment l’appelle-t-on ?', choices: [son(MAITRE), son(LECTEUR), son(AMI)], answer: 1, explain: 'قَارِئٌ : un lecteur. Une lectrice, c’est قَارِئَةٌ.' },
  ],

  end: {
    count: 'À la porte 1, tu avais une seule lettre. Maintenant, tu sais :',
    title: 'Deux valises',
    text: [
      'Il est tard. Dans le téléphone, tout le monde dit bonne nuit en même temps. On n’entend que Ghâlib.',
      '« Attendez ! » dit Yûsuf. Il ouvre son cahier neuf à la dernière page, il écrit deux mots, et il les montre à l’écran. Bilâl les connaît. C’est lui qui les avait écrits le premier, dans le livre du tout premier colis.',
    ],
    image: 'valises',
    phrase: MON_LIVRE,
    hidden: true,
    after: [
      '« Quand il sera plein, je vous l’apporterai », dit Yûsuf. La manche ne bouge plus. « Je le lirai, dit Bilâl. En entier. »',
      'Dans l’entrée, il y a deux valises. Le chat des voisins dort sur la plus grosse. « C’est pour nous ? » demande Laylâ. « Pour un an, dit Papa. À Médine. »',
      '« Et ta page du soir, Jaddî ? » Jaddî remet ses lunettes sur son nez. « Elles marchent très bien, tu sais. » Puis il les enlève. « Mais le dimanche, j’aurai le téléphone. »',
      'Le premier livre finit ici, et tu sais lire. Le prochain s’appelle « Un an à Médine ». Yûsuf et Laylâ y apprennent à parler.',
    ],
  },

  lesson: [
    {
      title: 'Cinq petites sourates',
      level: 2,
      blocks: [
        { type: 'p', text: 'Elles sont à la fin du Coran. On les retrouve par leur nom, écrit dans un cadre, en haut de chacune.' },
        { type: 'ul', items: ['Al-ʿAṣr, sourate 103 : trois versets.', 'Al-Kawthar, sourate 108 : trois versets. C’est la plus courte.', 'Al-Ikhlâṣ, sourate 112 : quatre versets.', 'Al-Falaq, sourate 113 : cinq versets.', 'An-Nâs, sourate 114 : six versets. C’est la dernière.'] },
      ],
    },
    {
      title: 'La ligne du dessus',
      level: 2,
      blocks: [{ type: 'p', text: 'La basmala est écrite en tête de ces cinq sourates. Elle n’a ni rond ni numéro : le verset 1 est celui qui vient après elle. Dans al-Fâtiḥa, elle porte le numéro 1.' }],
    },
    {
      title: 'Trois signes à reconnaître',
      level: 2,
      blocks: [
        { type: 'p', text: 'Le premier est nouveau. Les deux autres étaient déjà à la porte 15, dans le long verset.' },
        { type: 'ul', items: ['⟦ن⟧, sans aucun signe : on écoute comment le récitateur le dit, et on fait pareil.', '⟦ا۟⟧ : un petit rond au-dessus d’un alif. Cet alif est écrit, et il ne se lit pas.', '⟦ـٌۢ⟧ : un petit م collé à la dernière voyelle. Là aussi, on écoute.'] },
      ],
    },
    {
      title: 'Devant une page inconnue',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: [
            'Lis-la jusqu’au bout, même si un mot résiste. La suite l’explique souvent.',
            'Un mot est long ? Regarde s’il n’y a pas un petit mot collé devant ou derrière : فَأَكَلَهَا.',
            'Respire aux virgules et aux points.',
            'Quand tu as fini, raconte-la. Si tu peux la raconter, c’est que tu l’as lue.',
          ],
        },
      ],
    },
    {
      title: 'Sur la feuille de Yûnus',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: [
            'أُؤْمِنُ بِاللَّهِ, je crois en Dieu. أُؤْمِنُ أَنَّ, je crois que.',
            'نِعْمَةٌ, un bienfait. نِعَمٌ, des bienfaits.',
            'ﷺ se dit en entier : صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ.',
            'خَلَقَنِي, Il m’a créé. Le petit bout نِي dit « me ».',
          ],
        },
      ],
    },
    {
      title: 'Dans le poème de Ghâlib',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: [
            'أَيُّهَا et يَا servent tous les deux à appeler quelqu’un.',
            'جِئْتَ, tu es venu. شَرَّفْتَ, tu as fait honneur à. Le تَ du bout dit « tu ».',
            'مَا دَعَا, tant qu’il appelle. Ici, مَا ne veut dire ni « quoi », ni « ne… pas ».',
          ],
        },
      ],
    },
  ],
} satisfies DoorStory
