/**
 * Porte 14, « Sans béquille » : aucune lettre nouvelle, et les lettres françaises s'en vont. Elles sont encore sous la première feuille,
 * elles ne viennent qu'au toucher sur les deux suivantes, puis plus du tout. Les voyelles arabes, elles, restent toutes.
 *
 * Les phrases viennent de quatre textes de l'ancienne dernière leçon (`src/data/courses/lire-l-arabe/10.json`) : le temps, le mois de ramadan, le jeu, les vacances d'été.
 * Aucun mot n'y est changé : les textes sont seulement coupés en phrases. Deux phrases sont laissées de côté : celles où celui qui jeûne est comparé aux anges.
 * Les bandes découpées dans les feuilles 1, 3 et 4 forment la dernière page, que rien n'annonce : l'élève la lit sans aucune aide.
 * Les trois autres textes (l'arrivée à Médine, la prière, « Je suis musulman ») attendent les portes 15 et 16.
 *
 * Aucune transcription (`*…*`) après la première feuille : `npm run livres` le vérifie.
 */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord, StoryLine, StoryWord } from '../portes'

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

// Portes 3 à 13
const PARTIR = mot('partir', 'ذَهَبَ', 'dhahaba', 'il est parti')
const MANGER = mot('amange', 'أَكَلَ', 'akala', 'il a mangé')
const BOIRE = mot('boire', 'شَرِبَ', 'shariba', 'il a bu')
const DORMIR = mot('dormir', 'نَامَ', 'nâma', 'il s’est endormi')
const COURIR = mot('courir', 'جَرَى', 'jarâ', 'il a couru')
const MONTER = mot('monter', 'رَكِبَ', 'rakiba', 'il est monté')
const PAR_COEUR = mot('parcoeur', 'حَفِظَ', 'ḥafiẓa', 'il a appris par cœur')
const MANGER_BOIRE = mot('mangerpuisboire', 'أَكَلَ ثُمَّ شَرِبَ', 'akala thumma shariba', 'il a mangé, puis il a bu')
const EN_RETARD = mot('enretard', 'يَتَأَخَّرُ', 'yataʾakhkharu', 'il est en retard')
const CLE = mot('cle', 'مِفْتَاحٌ', 'miftâḥun', 'une clé')
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const ECOLE = mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école')
const JARDIN = mot('jardin', 'حَدِيقَةٌ', 'ḥadîqatun', 'un jardin')
const FORET = mot('foret', 'غَابَةٌ', 'ghâbatun', 'une forêt')
const RIVIERE = mot('riviere', 'نَهْرٌ', 'nahrun', 'une rivière')
const MONTAGNE = mot('montagne', 'جَبَلٌ', 'jabalun', 'une montagne')
const MER = mot('mer', 'بَحْرٌ', 'baḥrun', 'une mer')
const FILLE = mot('fille', 'بِنْتٌ', 'bintun', 'une fille')
const LECON = mot('lecon', 'دَرْسٌ', 'darsun', 'une leçon')
const CLASSE = mot('classe', 'فَصْلٌ', 'faṣlun', 'une classe, ou une saison')
const ELEVE = mot('eleve', 'تِلْمِيذٌ', 'tilmîdhun', 'un élève')
const MAITRE = mot('maitre', 'مُعَلِّمٌ', 'muʿallimun', 'un maître')
const DEVOIRS = mot('devoirs', 'وَاجِبَاتٌ', 'wâjibâtun', 'des devoirs')
const COUCHANT = mot('couchant', 'مَغْرِبٌ', 'maghribun', 'un couchant')
const RASHID = mot('rashid', 'رَشِيدٌ', 'rashîdun', 'Rashîd')
const SOLEIL = mot('soleil', 'شَمْسٌ', 'shamsun', 'un soleil')
const LUNE = mot('lune', 'قَمَرٌ', 'qamarun', 'une lune')
const CROISSANT = mot('croissant', 'هِلَالٌ', 'hilâlun', 'un croissant de lune')
const NUIT = mot('nuit', 'لَيْلٌ', 'laylun', 'la nuit')
const JOUR = mot('jour', 'يَوْمٌ', 'yawmun', 'un jour')
const PLUIE = mot('pluie', 'مَطَرٌ', 'maṭarun', 'de la pluie')
const NEIGE = mot('neige', 'ثَلْجٌ', 'thaljun', 'de la neige')
const ARBRE = mot('arbre', 'شَجَرَةٌ', 'shajaratun', 'un arbre')
const PAIN = mot('pain', 'خُبْزٌ', 'khubzun', 'du pain')
const POMME = mot('pomme', 'تُفَّاحَةٌ', 'tuffâḥatun', 'une pomme')
const DATTES = mot('dattes', 'تَمْرٌ', 'tamrun', 'des dattes')
const BALLON = mot('ballon', 'كُرَةٌ', 'kuratun', 'un ballon')
const VOITURE = mot('voiture', 'سَيَّارَةٌ', 'sayyâratun', 'une voiture')
const VELO = mot('velo', 'دَرَّاجَةٌ', 'darrâjatun', 'un vélo')
const AVION = mot('avion', 'طَائِرَةٌ', 'ṭâʾiratun', 'un avion')
const LUNETTES = mot('lunettes', 'نَظَّارَةٌ', 'naẓẓâratun', 'des lunettes')
const COURRIER = mot('courrier', 'رِسَالَةٌ', 'risâlatun', 'une lettre')
const CHAT = mot('chat', 'قِطٌّ', 'qiṭṭun', 'un chat')
const ANE = mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne')

const SE_TAIRE = phrase('سَكَتَ', 'sakata', 'il s’est tu')
const RIRE = phrase('ضَحِكَ', 'ḍaḥika', 'il a ri')
const A_DESSINE = phrase('رَسَمَ', 'rasama', 'il a dessiné')
const ASSIS = phrase('جَلَسَ', 'jalasa', 'il s’est assis')
const FEUILLE = phrase('وَرَقَةٌ', 'waraqatun', 'une feuille')
const PETIT = phrase('صَغِيرٌ', 'ṣaghîrun', 'petit')
const ETOILE = phrase('نَجْمٌ', 'najmun', 'une étoile')
const TETE = phrase('رَأْسٌ', 'raʾsun', 'une tête')
const UN = phrase('أَحَدٌ', 'aḥadun', 'un, unique')
const TROIS = phrase('ثَلَاثَةٌ', 'thalâthatun', 'trois')
const LES_ENFANTS = phrase('الْأَطْفَالُ', 'al-aṭfâlu', 'les enfants')
const SA_SOEUR = phrase('فَاطِمَةُ أُخْتُ رَشِيدٍ', 'fâṭimatu ukhtu rashîdin', 'Fâṭima, la sœur de Rashîd')
const AU_SOLEIL = phrase('الْقِصَّةُ فِي الشَّمْسِ', 'al-qiṣṣatu fi sh-shamsi', 'L’histoire est au soleil.')
const CLAIR_DE_LUNE = phrase('رَجَعَ الْأَطْفَالُ فِي ضَوْءِ الْقَمَرِ', 'rajaʿa l-aṭfâlu fî ḍawʾi l-qamari', 'Les enfants sont rentrés au clair de lune.')

// Les petits mots
const LUI = phrase('هُوَ', 'huwa', 'lui, il')
const ELLE = phrase('هِيَ', 'hiya', 'elle')
const NON = phrase('لَا', 'lâ', 'non, ne… pas')
const DANS = phrase('فِي', 'fî', 'dans')
const A = phrase('إِلَى', 'ilâ', 'à, jusqu’à')
const DE_LA = phrase('مِنَ', 'mina', 'de')
const DE = phrase('مِنْ', 'min', 'de')
const SUR = phrase('عَلَى', 'ʿalâ', 'sur')
const DESSUS = phrase('فَوْقَ', 'fawqa', 'au-dessus de')
const CE_QUE = phrase('مَا', 'mâ', 'ce que')
const CERTAINS = phrase('بَعْضُهُمْ', 'baʿḍuhum', 'certains d’entre eux')
const MAINTENANT = phrase('الْآنَ', 'al-âna', 'maintenant')
const SI_DIEU_VEUT = phrase('إِنْ شَاءَ اللَّهُ', 'in shâʾa llâhu', 'si Dieu le veut')
const ALLONS_Y = phrase('هَيَّا بِنَا', 'hayyâ binâ', 'Allons-y !')

// Les cachettes du dictionnaire : le mot où l'une d'elles attendait n'avait pas encore d'image
const A_JOUE = mot('jouer', 'لَعِبَ', 'laʿiba', 'il a joué')

// Feuille 1 : le temps
const ANNEE = mot('annee', 'السَّنَةُ', 'as-sanatu', 'l’année')
const MOIS = mot('mois', 'شَهْرٌ', 'shahrun', 'un mois')
const PRINTEMPS = mot('printemps', 'الرَّبِيعُ', 'ar-rabîʿu', 'le printemps')
const ETE = mot('ete', 'الصَّيْفُ', 'aṣ-ṣayfu', 'l’été')
const HIVER = mot('hiver', 'الشِّتَاءُ', 'ash-shitâʾu', 'l’hiver')
const SEPT_JOURS = mot('septjours', 'سَبْعَةُ أَيَّامٍ', 'sabʿatu ayyâmin', 'sept jours')

const DOUZE_MOIS = phrase('السَّنَةُ اثْنَا عَشَرَ شَهْرًا وَأَرْبَعَةُ فُصُولٍ', 'as-sanatu thnâ ʿashara shahran wa-arbaʿatu fuṣûlin', 'L’année a douze mois et quatre saisons.')
const LES_SAISONS = phrase('وَهِيَ الرَّبِيعُ وَالصَّيْفُ وَالْخَرِيفُ وَالشِّتَاءُ', 'wa-hiya r-rabîʿu wa-ṣ-ṣayfu wa-l-kharîfu wa-sh-shitâʾu', 'Ce sont le printemps, l’été, l’automne et l’hiver.')
const LA_SEMAINE = phrase('الْأُسْبُوعُ سَبْعَةُ أَيَّامٍ', 'al-usbûʿu sabʿatu ayyâmin', 'La semaine a sept jours.')
const LES_JOURS = phrase('وَهِيَ يَوْمُ الْأَحَدِ وَالِاثْنَيْنِ وَالثُّلَاثَاءِ وَالْأَرْبِعَاءِ وَالْخَمِيسِ وَالْجُمُعَةِ وَالسَّبْتِ', 'wa-hiya yawmu l-aḥadi wa-l-ithnayni wa-th-thulâthâʾi wa-l-arbiʿâʾi wa-l-khamîsi wa-l-jumuʿati wa-s-sabti', 'Ce sont dimanche, lundi, mardi, mercredi, jeudi, vendredi et samedi.')
const AUTRE_LECON = phrase('أَمَّا الشُّهُورُ الْقَمَرِيَّةُ فَسَتَعْرِفُونَهَا فِي دَرْسٍ آخَرَ إِنْ شَاءَ اللَّهُ', 'amma sh-shuhûru l-qamariyyatu fa-sa-taʿrifûnahâ fî darsin âkhara in shâʾa llâhu', 'Quant aux mois de la lune, vous les apprendrez dans une autre leçon, si Dieu le veut.')

// Feuille 2 : le mois de ramadan
const RAMADAN = mot('ramadan', 'رَمَضَانُ', 'ramaḍânu', 'ramadan')
const JEUNE = mot('jeuner', 'صَوْمٌ', 'ṣawmun', 'un jeûne')
const PILIER = mot('pilier', 'رُكْنٌ', 'ruknun', 'un pilier')
const NOURRITURE = mot('nourriture', 'غِذَاءٌ', 'ghidhâʾun', 'une nourriture')
const CORPS = mot('corps', 'جَسَدٌ', 'jasadun', 'un corps')

const MOIS_DE_LUNE = phrase('رَمَضَانُ شَهْرٌ مِنَ الشُّهُورِ الْقَمَرِيَّةِ', 'ramaḍânu shahrun mina sh-shuhûri l-qamariyyati', 'Ramadan est un des mois de la lune.')
const PRESCRIT = phrase('فَرَضَ اللَّهُ تَعَالَى صِيَامَهُ', 'faraḍa llâhu taʿâlâ ṣiyâmahu', 'Dieu, le Très-Haut, a prescrit de le jeûner.')
const UN_DES_PILIERS = phrase('وَهُوَ رُكْنٌ مِنْ أَرْكَانِ الْإِسْلَامِ', 'wa-huwa ruknun min arkâni l-islâmi', 'Et c’est un des piliers de l’islam.')
const ON_SE_RETIENT = phrase('فِي شَهْرِ رَمَضَانَ نُمْسِكُ عَنِ الْأَكْلِ وَالشُّرْبِ', 'fî shahri ramaḍâna numsiku ʿani l-akli wa-sh-shurbi', 'Au mois de ramadan, nous nous retenons de manger et de boire,')
const AUBE_COUCHANT = phrase('مِنْ طُلُوعِ الْفَجْرِ إِلَى غُرُوبِ الشَّمْسِ', 'min ṭulûʿi l-fajri ilâ ghurûbi sh-shamsi', 'de la pointe de l’aube au coucher du soleil.')
const SI_LE_PAIN = phrase('وَإِذَا كَانَ الْخُبْزُ غِذَاءً لِلْجَسَدِ', 'wa-idhâ kâna l-khubzu ghidhâʾan li-l-jasadi', 'Et si le pain nourrit le corps,')
const LE_JEUNE = phrase('فَإِنَّ الصَّوْمَ غِذَاءٌ لِلرُّوحِ', 'fa-inna ṣ-ṣawma ghidhâʾun li-r-rûḥi', 'le jeûne, lui, nourrit l’âme.')

// Feuille 3 : le jeu
const AIMER = mot('aimer', 'يُحِبُّ', 'yuḥibbu', 'il aime')
const UTILE = mot('utile', 'مُفِيدٌ', 'mufîdun', 'utile')
const OUBLIER = mot('oublier', 'يَنْسَى', 'yansâ', 'il oublie')
const ESPRIT = mot('esprit', 'ذِهْنٌ', 'dhihnun', 'un esprit')
const CORDE = mot('corde', 'حَبْلٌ', 'ḥablun', 'une corde')

const LES_GARCONS = phrase('الصِّبْيَانُ يُحِبُّونَ اللَّعِبَ بِالْكُرَةِ وَالسَّيَّارَاتِ الصَّغِيرَةِ', 'aṣ-ṣibyânu yuḥibbûna l-laʿiba bi-l-kurati wa-s-sayyârâti ṣ-ṣaghîrati', 'Les garçons aiment jouer au ballon et aux petites voitures,')
const LA_COURSE = phrase('وَالْمُسَابَقَةَ فِي الْجَرْيِ', 'wa-l-musâbaqata fi l-jaryi', 'et faire la course.')
const LES_FILLES = phrase('وَتُحِبُّ الْبَنَاتُ اللَّعِبَ بِالْعَرَائِسِ وَالْوَثْبَ فَوْقَ الْحَبْلِ', 'wa-tuḥibbu l-banâtu l-laʿiba bi-l-ʿarâʾisi wa-l-wathba fawqa l-ḥabli', 'Et les filles aiment jouer à la poupée et sauter à la corde.')
const JEU_UTILE = phrase('اللَّعِبُ مُفِيدٌ لِأَنَّهُ يُرَوِّحُ عَنِ الذِّهْنِ', 'al-laʿibu mufîdun li-annahu yurawwiḥu ʿani dh-dhihni', 'Le jeu est utile, parce qu’il repose l’esprit.')
const CONDITION = phrase('لَكِنْ يُشْتَرَطُ فِيهِ أَلَّا يَنْسَى الْإِنْسَانُ', 'lâkin yushtaraṭu fîhi allâ yansa l-insânu', 'Mais à une condition : ne pas oublier')
const LE_RESTE = phrase('مَا وَجَبَ عَلَيْهِ مِنْ أَعْمَالٍ أُخْرَى', 'mâ wajaba ʿalayhi min aʿmâlin ukhrâ', 'ce que l’on a d’autre à faire.')

// Feuille 4 : les vacances d'été
const VENIR = mot('venir', 'جَاءَتْ', 'jâʾat', 'elle est arrivée')
const VACANCES = mot('vacances', 'عُطْلَةُ الصَّيْفِ', 'ʿuṭlatu ṣ-ṣayfi', 'les vacances d’été')
const REPOS = mot('repos', 'رَاحَةٌ', 'râḥatun', 'un repos')
const VOYAGER = mot('voyager', 'يُسَافِرُ', 'yusâfiru', 'il voyage')
const PAYS = mot('pays', 'وَطَنٌ', 'waṭanun', 'un pays, celui d’où l’on vient')

const LES_VOILA = phrase('جَاءَتْ عُطْلَةُ الصَّيْفِ', 'jâʾat ʿuṭlatu ṣ-ṣayfi', 'Les vacances d’été sont arrivées.')
const TEMPS_DU_REPOS = phrase('وَهِيَ وَقْتُ الرَّاحَةِ لِلتَّلَامِيذِ وَالْمُعَلِّمِينَ', 'wa-hiya waqtu r-râḥati li-t-talâmîdhi wa-l-muʿallimîna', 'C’est le moment du repos pour les élèves et pour les maîtres.')
const LES_GENS = phrase('وَكَثِيرٌ مِنَ النَّاسِ يُسَافِرُ', 'wa-kathîrun mina n-nâsi yusâfiru', 'Et beaucoup de gens voyagent.')
const AU_PAYS = phrase('بَعْضُهُمْ إِلَى وَطَنِهِمْ فَيَرْكَبُونَ الطَّائِرَةَ أَوِ الْبَاخِرَةَ', 'baʿḍuhum ilâ waṭanihim fa-yarkabûna ṭ-ṭâʾirata awi l-bâkhirata', 'Certains vont dans leur pays. Alors ils prennent l’avion ou le bateau.')
const MER_MONTAGNE = phrase('وَيَذْهَبُ بَعْضُهُمْ إِلَى شَاطِئِ الْبَحْرِ أَوِ الْمَنَاطِقِ الْجَبَلِيَّةِ', 'wa-yadhhabu baʿḍuhum ilâ shâṭiʾi l-baḥri awi l-manâṭiqi l-jabaliyyati', 'D’autres vont au bord de la mer, ou à la montagne.')
const SON_SEIGNEUR = phrase('وَلَكِنَّ الْمُسْلِمَ لَا يَنْسَى رَبَّهُ', 'wa-lâkinna l-muslima lâ yansâ rabbahu', 'Mais le musulman n’oublie pas son Seigneur,')
const OU_QU_IL_SOIT = phrase('وَيَتَّقِي اللَّهَ حَيْثُ كَانَ', 'wa-yattaqi llâha ḥaythu kâna', 'et il craint Dieu, où qu’il soit.')

// Chez l'horloger
const HEURE = mot('heure', 'سَاعَةٌ', 'sâʿatun', 'une heure')
const MINUTE = mot('minute', 'دَقِيقَةٌ', 'daqîqatun', 'une minute')

// Les bandes découpées
const VINGT_QUATRE = phrase('الْيَوْمُ أَرْبَعٌ وَعِشْرُونَ سَاعَةً', 'al-yawmu arbaʿun wa-ʿishrûna sâʿatan', 'Le jour a vingt-quatre heures.')
const SOIXANTE = phrase('السَّاعَةُ سِتُّونَ دَقِيقَةً', 'as-sâʿatu sittûna daqîqatan', 'L’heure a soixante minutes.')
const VACANCES_UTILES = phrase('الْعُطْلَةُ مُفِيدَةٌ لِتَجْدِيدِ النَّشَاطِ وَلِلرَّاحَةِ', 'al-ʿuṭlatu mufîdatun li-tajdîdi n-nashâṭi wa-li-r-râḥati', 'Les vacances sont utiles pour retrouver de l’énergie, et pour se reposer.')
const BEAUCOUP_JOUER = phrase('يُحِبُّ الْأَطْفَالُ اللَّعِبَ كَثِيرًا', 'yuḥibbu l-aṭfâlu l-laʿiba kathîran', 'Les enfants aiment beaucoup jouer.')

export default {
  cover: {
    image: 'dictionnaire',
    text: [
      'Lundi, après l’école. La vieille photo de Bilâl est encore ouverte sur le téléphone : le garçon au ballon, la fille au crayon. Sur l’étagère, il ne reste que le dictionnaire, et l’empreinte d’un chat dans la poussière.',
      'Yûsuf le regarde de travers. « Il bâille. » C’est vrai. Tant que le chat dormait dessus, il restait bien fermé. Maintenant ses pages se soulèvent, et au milieu, un coin de papier dépasse. Il n’est pas de la même couleur que les autres.',
      'Laylâ ouvre la toute première page, celle qu’on tourne toujours trop vite. En haut, au crayon, il y a un prénom : فَاطِمَةُ.',
    ],
    letter: { text: 'Ce dictionnaire était à ma mère. Je vous l’ai prêté sans y penser. Petite, elle faisait la classe à son frère, qui ne tenait pas en place. Alors elle ne lui donnait jamais ses leçons. Elle les cachait : une feuille pliée en quatre, à la page d’un mot. Pour avoir la suite, il devait lire, puis trouver le bon mot. Les phrases venaient de son livre d’école, et les dessins, de ses crayons. Je croyais qu’il n’en restait plus une seule là-dedans. Ne me racontez rien. Je veux les lire en même temps que vous.', from: 'Bilâl, qui a relu ce message trois fois' },
    after: [
      'Yûsuf tire sur le coin de papier, tout doucement. Une feuille sort et se déplie en craquant. Cinq dessins, cinq phrases, et personne pour les présenter. « On ne sait même pas de quoi ça parle ! » « Justement », dit Laylâ.',
      'On n’écrit pas sur une feuille aussi vieille. Laylâ recopie les phrases à côté, trace un arc sous chaque groupe de mots, et comme toujours, elle ajoute dessous de petites lettres françaises. Puis elle regarde son frère lire. Ses yeux tombent tout droit sur les petites lettres. L’arabe, au-dessus, il ne le voit même plus.',
      'Laylâ pense au vélo de Yûsuf. Tant qu’il ne bouge pas, la béquille l’empêche de tomber. Elle a une idée, et elle ne la lui dit pas. Toi, tu es dans le secret.',
    ],
    people: [
      { who: 'yusuf', name: 'Yûsuf', text: 'lit de mieux en mieux. Mais ses yeux descendent toujours un peu trop bas.' },
      { who: 'layla', name: 'Laylâ', text: 'a une idée derrière la tête, et une gomme dans la poche.' },
      { who: 'bilal', name: 'Bilâl', text: 'a prêté un dictionnaire sans regarder dedans.' },
      { who: 'fatima', name: 'Fâṭima', text: 'y a caché ses leçons, il y a très longtemps.' },
      { who: 'rashid', name: 'Rashîd', text: 'n’avait qu’une question en tête : c’est quand, les vacances ?' },
      { who: 'chat', name: 'Le chat', text: 'a laissé son oreiller sans surveillance. Il le regrette déjà.' },
    ],
    goals: ['lire des pages que personne ne t’a montrées', 'te passer des lettres françaises, un peu plus à chaque feuille', 'choisir ta clé devant un mot inconnu', 'lire par groupes de mots, puis d’un trait', 'reconnaître les mêmes lettres sur une enseigne'],
    path: [
      { kicker: 'une dictée', phrase: AU_SOLEIL },
      { kicker: 'une clé', phrase: texte(CLE) },
      { kicker: 'un vélo', phrase: texte(VELO) },
    ],
  },

  before: {
    title: 'Un mot, deux sens',
    text: [
      'Dans un dictionnaire d’école, les mots attendent en rang, par leur première lettre. C’est l’ordre de l’alphabet, celui de la porte 9. Le coin de papier dépasse à la lettre ف. « Regarde contre quel mot elle l’avait glissé », dit Laylâ.',
      'فَصْلٌ. Hier, sur la corde, c’était la classe de Rashîd. Ici, le dictionnaire lui donne un deuxième sens, et quelqu’un l’a souligné au crayon : « une saison ». Le mot est le même. C’est toujours la phrase qui choisit.',
      'En voici six que tu connais. Ils t’attendent dans les feuilles, et quelques-uns se sont déguisés.',
    ],
    words: [CLASSE, JOUR, LUNE, PAIN, BALLON, MER],
    notes: [
      {
        title: 'La béquille',
        points: [
          'Depuis le début, de petites lettres françaises t’aident sous l’arabe. C’est une béquille : elle empêche de tomber.',
          'Mais une béquille ne sert qu’à l’arrêt. Quand le vélo roule, on la relève, sinon elle frotte. Les lettres françaises, c’est pareil : l’œil descend les chercher, et il perd sa ligne.',
          'Dans cette porte, elles s’en vont en douceur. À la première feuille, elles sont encore dessous. Ensuite, elles ne viennent que si tu touches la phrase. Puis elles ne viennent plus.',
          'Les voyelles arabes, elles, restent toutes. Et tu gardes la voix, les dessins et le sens.',
        ],
      },
      {
        title: 'Un arc, un souffle',
        points: [
          'On ne lit pas un mot après l’autre, comme on compte des billes. On lit par petits groupes : les mots qui vont ensemble se disent d’un seul souffle.',
          'Sous chaque groupe, Laylâ a tracé un arc au crayon. Un arc, un souffle.',
          'Ensuite, tu relis la même feuille sans les arcs. Personne ne regarde l’heure. Elle coule mieux, et on ne lui demande rien d’autre.',
        ],
      },
    ],
    // Un groupe se lit d'un seul souffle : l'espace insécable (\u00A0) l'empêche d'être coupé en bout de ligne.
    pair: {
      title: 'Cinq mots, deux souffles',
      phrase: CLAIR_DE_LUNE,
      groups: [2, 3],
      text: 'Tu l’as lue à la porte 9, un mot après l’autre, puis encore aux trois portes suivantes. Essaie maintenant en deux souffles : رَجَعَ\u00A0الْأَطْفَالُ, puis فِي\u00A0ضَوْءِ\u00A0الْقَمَرِ. La phrase n’a pas changé. C’est ton œil qui en prend plus à la fois.',
    },
    practice: {
      kind: 'choix',
      title: 'Avant de déplier la feuille',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Hier, sur la feuille 3, qu’est-ce que c’était ?', ...son(CLASSE), choices: [ECOLE, CLASSE, PORTE], answer: 1, explain: '*faṣlun*, une classe. Et ailleurs, une saison. Garde les deux.' },
        { ask: 'Lis-la en deux souffles. Qu’est-ce qui les éclaire ?', ...son(CLAIR_DE_LUNE), choices: [SOLEIL, LUNE, PLUIE], answer: 1, explain: '*fî ḍawʾi l-qamari*, au clair de lune. La lune reviendra à la deuxième feuille.' },
        { ask: 'Qu’est-ce que c’est ?', ...son(PAIN), choices: [POMME, DATTES, PAIN], answer: 2, explain: '*khubzun*, du pain. Yûsuf l’a trouvé avant tout le monde.' },
        { ask: 'Et ici ?', ...son(MER), choices: [RIVIERE, MER, NEIGE], answer: 1, explain: '*baḥrun*, une mer. Elle est au bout de la quatrième feuille.' },
        { ask: 'Où est écrit « un ballon » ?', choices: [son(BALLON), son(CLE), son(VOITURE)], answer: 0, explain: '*kuratun*, un ballon. Rashîd n’est jamais bien loin.' },
      ],
    },
    start: 'Voici le vieux dictionnaire, vu par la tranche. Cinq mots, cinq cachettes. La première est déjà ouverte : c’est là que le coin de papier dépassait.',
  },

  letters: [
    {
      moment: ['temps1', 'temps2', 'temps3', 'temps4', 'temps5'],
      cut: 2,
      tab: '1',
      called: 'Feuille 1',
      kicker: 'Feuille 1 sur 4',
      title: 'C’est quand, les vacances ?',
      text: [
        'Tout en haut, au crayon, quelqu’un a posé une question. L’écriture est grosse, et elle penche. « C’est quand, les vacances ? » traduit Laylâ. « Ça, dit Yûsuf, c’est Rashîd. » Il l’a su tout de suite. Il aurait écrit la même chose.',
        'Dessous, l’écriture est fine et bien droite. C’est celle de sa sœur. Elle aurait pu répondre en un mot. Elle lui a donné l’année entière, les saisons et les jours, et il n’avait plus qu’à chercher.',
        'Au milieu de la feuille, il manque une bande de papier, large comme le doigt, coupée bien droit. « C’est l’âne ? » « L’âne mord. Ça, ce sont des ciseaux. » « Le chat, alors. » « Les chats ne savent pas se servir des ciseaux. » Ils se tournent quand même vers la fenêtre, pour vérifier.',
      ],
      mouth: 'dans السَّنَةُ اثْنَا, l’alif du milieu est écrit, et personne ne le dit : *as-sanatu thnâ*. C’est un des ponts de la porte 10.',
      pairs: { kicker: 'Avant de lire', title: 'Six mots à connaître', text: 'L’année et l’été, tu les as déjà croisés. Les autres sont tout neufs.' },
      words: [ANNEE, MOIS, PRINTEMPS, ETE, HIVER, SEPT_JOURS],
      sheet: { title: 'La première feuille', text: 'Un arc, un souffle. Lis une phrase à voix haute, groupe après groupe, puis touche-la : tu l’entends, et ses mots se détachent. Au bout, relis tout d’un trait.' },
      lines: [
        ligne(0, DOUZE_MOIS, '،', [1, 3, 2], seul(ANNEE), un('اثْنَا', 'deux…'), un('عَشَرَ', '… et dix : douze'), un('شَهْرًا', 'mois', MOIS), fil('وَ', un('وَأَرْبَعَةُ', 'et quatre')), un('فُصُولٍ', 'saisons', CLASSE)),
        ligne(1, LES_SAISONS, '.', [1, 2, 2], fil('وَ', { ...un('وَهِيَ', 'et ce sont', ELLE), mark: ':' }), seul(PRINTEMPS), fil('وَ', un('وَالصَّيْفُ', 'et l’été', ETE)), fil('وَ', un('وَالْخَرِيفُ', 'et l’automne')), fil('وَ', un('وَالشِّتَاءُ', 'et l’hiver', HIVER))),
        ligne(2, LA_SEMAINE, '،', [1, 2], un('الْأُسْبُوعُ', 'la semaine'), un('سَبْعَةُ', 'sept'), un('أَيَّامٍ', 'jours', JOUR)),
        ligne(
          3,
          LES_JOURS,
          '.',
          [1, 2, 2, 2, 2],
          fil('وَ', { ...un('وَهِيَ', 'et ce sont', ELLE), mark: ':' }),
          un('يَوْمُ', 'le jour', JOUR),
          un('الْأَحَدِ', 'dimanche', UN),
          fil('وَ', un('وَالِاثْنَيْنِ', 'et lundi')),
          fil('وَ', un('وَالثُّلَاثَاءِ', 'et mardi', TROIS)),
          fil('وَ', un('وَالْأَرْبِعَاءِ', 'et mercredi')),
          fil('وَ', un('وَالْخَمِيسِ', 'et jeudi')),
          fil('وَ', un('وَالْجُمُعَةِ', 'et vendredi')),
          fil('وَ', un('وَالسَّبْتِ', 'et samedi')),
        ),
        ligne(4, AUTRE_LECON, '.', [3, 1, 3, 3], un('أَمَّا', 'quant à'), un('الشُّهُورُ', 'les mois', MOIS), un('الْقَمَرِيَّةُ', 'de la lune', LUNE), fil('فَ', un('فَسَتَعْرِفُونَهَا', 'alors vous les connaîtrez')), seul(DANS), un('دَرْسٍ', 'une leçon', LECON), un('آخَرَ', 'autre'), un('إِنْ', 'si'), un('شَاءَ', 'le veut'), un('اللَّهُ', 'Dieu')),
      ],
      locks: {
        kicker: 'Les quatre clés',
        title: 'À toi de choisir',
        text: ['Trois mots sont fermés. À la porte 13, les clés arrivaient une par une. Cette fois, elles sont toutes dans ta poche. Personne ne te dit laquelle prendre, et une clé qui ne tourne pas n’abîme rien.'],
        items: [
          {
            line: 0,
            word: 5,
            clues: {
              image: { text: 'Un seul arbre, et quatre couleurs de branches. Autour de lui, il y a douze cases.', hear: [entendu(DOUZE_MOIS)] },
              dedans: { text: 'Enlève le long « û ». Il reste ف, ص, ل : c’est le mot où la feuille attendait. Une classe, ou bien…', hear: [entendu(CLASSE)] },
              suite: { text: 'C’est le dernier mot de la phrase. Cette clé tourne dans le vide.', hear: [entendu(DOUZE_MOIS)] },
              retour: { text: 'La phrase d’après en fait la liste : الرَّبِيعُ, le printemps, puis l’été… Compte-les.', hear: [entendu(PRINTEMPS), entendu(ETE)] },
            },
            ask: 'أَرْبَعَةُ فُصُولٍ : quatre quoi ?',
            choices: [
              { label: 'quatre écoles', ...son(ECOLE) },
              { label: 'quatre saisons', ...son(DOUZE_MOIS) },
              { label: 'quatre jours', ...son(JOUR) },
            ],
            answer: 1,
            explain: 'Quatre saisons. Hier, فَصْلٌ était une classe. Le mot n’a pas bougé : c’est l’année, au début de la phrase, qui a choisi.',
          },
          {
            line: 1,
            word: 3,
            clues: {
              image: { text: 'Le troisième arbre, en partant de la droite. Presque toutes ses feuilles sont par terre.', hear: [entendu(LES_SAISONS)] },
              dedans: { text: 'Enlève وَ et الْـ. Il reste خ, ر, ف, et rien que tu connaisses. La noix est vide, cette fois.', hear: [entendu(LES_SAISONS)] },
              suite: { text: 'Avant lui, il y a l’été. Après lui, وَالشِّتَاءُ, l’hiver. Qu’est-ce qui tient entre les deux ?', hear: [entendu(ETE), entendu(HIVER)] },
              retour: { text: 'Après cette phrase, il y a un trou dans la feuille. Tout ce qu’il te faut est dans celle-ci.', hear: [entendu(LES_SAISONS)] },
            },
            ask: 'وَالْخَرِيفُ : quelle saison est-ce ?',
            choices: [
              { label: 'l’automne', ...son(LES_SAISONS) },
              { label: 'le printemps', ...son(PRINTEMPS) },
              { label: 'l’hiver', ...son(HIVER) },
            ],
            answer: 0,
            explain: 'L’automne. Les trois autres étaient déjà à toi : il ne restait plus que lui.',
          },
          {
            line: 2,
            word: 0,
            clues: {
              image: { text: 'Sept crochets au mur, et une chose différente sous chacun.', hear: [entendu(LA_SEMAINE)] },
              dedans: { text: 'Enlève الْـ, puis le أُ. Il reste س, ب, ع, avec un long « û » au milieu. Regarde maintenant le mot d’à côté.', hear: [entendu(SEPT_JOURS)] },
              suite: { text: 'سَبْعَةُ أَيَّامٍ, sept jours. Qu’est-ce qui a sept jours ?', hear: [entendu(SEPT_JOURS)] },
              retour: { text: 'La phrase d’après les appelle par leur nom, du premier au septième.', hear: [entendu(LES_JOURS)] },
            },
            ask: 'الْأُسْبُوعُ : qu’est-ce qui a sept jours ?',
            choices: [
              { label: 'l’année', ...son(ANNEE) },
              { label: 'le mois', ...son(MOIS) },
              { label: 'la semaine', ...son(LA_SEMAINE) },
            ],
            answer: 2,
            explain: 'La semaine. Les trois lettres de سَبْعَةٌ, sept, sont cachées dedans.',
          },
        ],
      },
      notes: [
        {
          title: 'Des jours qui comptent',
          words: [
            { ...son(UN), fr: UN.fr },
            { ...son(TROIS), fr: TROIS.fr },
          ],
          points: [
            'En arabe, la semaine commence le dimanche, et ses cinq premiers jours portent un numéro. الْأَحَدِ, dimanche, c’est le jour « un ». الثُّلَاثَاءِ, mardi, c’est le jour « trois » : tu y entends ثَلَاثَةٌ.',
            'Les deux derniers n’en ont pas. الْجُمُعَةِ, vendredi, vient d’un mot qui veut dire « se rassembler » : ce jour-là, on se retrouve à la mosquée.',
          ],
          travel: '« samedi » et السَّبْتِ sont de la même famille : tous les deux rappellent un très vieux mot hébreu, celui du jour où l’on se repose. Le français l’a reçu du latin, qui l’avait pris au grec.',
        },
        {
          title: 'Des mots qui préviennent',
          points: [
            'وَهِيَ, et ce sont. Deux points le suivent, et une liste arrive. Garde la voix en l’air jusqu’au dernier nom.',
            'أَمَّا, quant à. Il change de sujet, et il appelle toujours un فَـ un peu plus loin. Ici, c’est celui de فَسَتَعْرِفُونَهَا.',
            'Juste après ce فَـ, il y a un petit سَـ. Il dit que ce n’est pas encore arrivé : vous les connaîtrez, plus tard.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Est-ce qu’elle lui a répondu ?',
        intro: 'Relis la phrase, puis touche.',
        rounds: [
          { ask: 'Combien de mois y a-t-il dans une année ?', ...son(DOUZE_MOIS), choices: [{ label: 'quatre', ...son(LES_SAISONS) }, { label: 'sept', ...son(SEPT_JOURS) }, { label: 'douze', ...son(DOUZE_MOIS) }], answer: 2, explain: 'اثْنَا عَشَرَ, deux et dix : douze. أَرْبَعَةُ, quatre, ce sont les saisons.' },
          { ask: 'Quelle saison la feuille nomme-t-elle en premier ?', ...son(LES_SAISONS), choices: [HIVER, PRINTEMPS, ETE], answer: 1, explain: '*ar-rabîʿu*, le printemps. L’hiver ferme la marche.' },
          { ask: 'Quel nombre se cache dans الثُّلَاثَاءِ ?', choices: [son(UN), son(TROIS), son(SEPT_JOURS)], answer: 1, explain: '*thalâthatun*, trois. Le troisième jour de la semaine, c’est mardi.' },
          { ask: 'Rashîd veut des vacances. Dans quelle saison doit-il chercher ?', choices: [HIVER, PRINTEMPS, ETE], answer: 2, hint: 'Regarde les arbres. Lequel fait le plus d’ombre ?', explain: 'الصَّيْفُ, l’été. Sa sœur ne le lui a pas dit. Elle l’a laissé trouver.' },
          { ask: 'Et les mois de la lune, quand les apprendra-t-il ?', ...son(AUTRE_LECON), choices: [{ label: 'dans une autre leçon', ...son(AUTRE_LECON) }, { label: 'maintenant', ...son(MAINTENANT) }, { label: 'jamais', ...son(NON) }], answer: 0, explain: 'فِي دَرْسٍ آخَرَ, dans une autre leçon. Et إِنْ شَاءَ اللَّهُ, si Dieu le veut : on le dit de ce qui n’est pas encore arrivé.' },
        ],
      },
      reward: { text: 'Une feuille, cinq phrases, et une bande en moins.', after: 'Rashîd est repassé par là. Il a entouré الْقَمَرِيَّةُ au crayon, et tout en bas, il a écrit : « Quelle autre leçon ? » Puis il a remis la feuille à sa place, et il a attendu. Sa sœur répondait toujours par une autre feuille.' },
      hunt: {
        ask: 'Elle l’a cachée à la page du mot qu’il avait entouré. Enlève ce qui dépasse de الْقَمَرِيَّةُ. Que reste-t-il ?',
        choices: [son(ETOILE), son(LUNE), son(SOLEIL)],
        answer: 1,
        hint: 'Cherche trois lettres qui se suivent : ق, م, ر.',
        explain: 'قَمَرٌ, une lune. Laylâ tourne les pages jusqu’à la lettre ق, et une deuxième feuille glisse sur le bureau.',
      },
    },

    {
      moment: ['ramadan1', 'ramadan2', 'ramadan3', 'ramadan4', 'ramadan5'],
      tab: '2',
      called: 'Feuille 2',
      kicker: 'Feuille 2 sur 4',
      title: 'Quelle autre leçon ?',
      text: [
        'Celle-ci, personne ne l’a découpée. Elle est pliée avec plus de soin que la première. En haut, Fâṭima a dessiné un croissant de lune, très fin, au-dessus des toits. « Un mois de la lune, dit Laylâ. En voilà un. »',
        'Yûsuf cherche quelque chose sous la première phrase. « Tu as oublié d’écrire comment ça se dit. » « Non. Cette fois, c’est au dos. Touche la phrase, si tu en as besoin. »',
        'Il approche le doigt. Il s’arrête juste au-dessus. Puis il essaie d’abord, pour voir.',
      ],
      mouth: 'dans رَمَضَانَ, le ض est un « d » que l’on creuse, comme à la porte 9. La langue recule, et le « a » qui le suit s’assombrit avec lui.',
      pairs: { kicker: 'Avant de lire', title: 'Cinq mots à connaître', text: 'Le premier, tu le connais depuis toujours : le français l’a pris à l’arabe, sans rien y changer ou presque.' },
      words: [RAMADAN, JEUNE, PILIER, NOURRITURE, CORPS],
      sheet: { title: 'La deuxième feuille', text: 'Par groupes d’abord, puis d’un trait. Sous les phrases, il n’y a plus rien. Si tu en as besoin, touche : la voix vient, le dessin s’éclaire, et les lettres françaises arrivent avec eux.' },
      lines: [
        ligne(0, MOIS_DE_LUNE, '،', [2, 3], seul(RAMADAN), seul(MOIS), seul(DE_LA, 'parmi'), un('الشُّهُورِ', 'les mois', MOIS), un('الْقَمَرِيَّةِ', 'de la lune', LUNE)),
        ligne(1, PRESCRIT, '،', [3, 1], un('فَرَضَ', 'a prescrit'), un('اللَّهُ', 'Dieu'), un('تَعَالَى', 'le Très-Haut'), un('صِيَامَهُ', 'de le jeûner', JEUNE)),
        ligne(1, UN_DES_PILIERS, '.', [2, 3], fil('وَ', un('وَهُوَ', 'et c’est', LUI)), seul(PILIER), seul(DE, 'parmi'), un('أَرْكَانِ', 'les piliers', PILIER), un('الْإِسْلَامِ', 'de l’islam')),
        ligne(2, ON_SE_RETIENT, '', [3, 1, 3], seul(DANS), un('شَهْرِ', 'le mois', MOIS), un('رَمَضَانَ', 'de ramadan', RAMADAN), un('نُمْسِكُ', 'nous nous retenons'), un('عَنِ', 'de'), un('الْأَكْلِ', 'manger', MANGER), fil('وَ', un('وَالشُّرْبِ', 'et boire', BOIRE))),
        ligne(3, AUBE_COUCHANT, '.', [3, 3], seul(DE), un('طُلُوعِ', 'la montée'), un('الْفَجْرِ', 'de l’aube'), seul(A, 'jusqu’à'), un('غُرُوبِ', 'le coucher', COUCHANT), un('الشَّمْسِ', 'du soleil', SOLEIL)),
        ligne(4, SI_LE_PAIN, '', [3, 2], fil('وَ', un('وَإِذَا', 'et si')), un('كَانَ', 'est'), un('الْخُبْزُ', 'le pain', PAIN), un('غِذَاءً', 'une nourriture', NOURRITURE), un('لِلْجَسَدِ', 'pour le corps', CORPS)),
        ligne(4, LE_JEUNE, '.', [2, 2], fil('فَ', un('فَإِنَّ', 'alors, vraiment,')), un('الصَّوْمَ', 'le jeûne', JEUNE), seul(NOURRITURE, 'est une nourriture'), un('لِلرُّوحِ', 'pour l’âme')),
      ],
      locks: {
        kicker: 'Les quatre clés',
        title: 'Trois mots fermés',
        text: ['Prends-tu toujours la même clé en premier ? Change, pour voir.'],
        items: [
          {
            line: 3,
            word: 3,
            clues: {
              image: { text: 'Il fait grand jour. Les plats sont couverts, et le verre est retourné.', hear: [entendu(ON_SE_RETIENT)] },
              dedans: { text: 'م, س, ك : tu ne les as jamais lues ensemble. Mais le نُـ de devant te dit déjà qui parle : nous.', hear: [entendu(ON_SE_RETIENT)] },
              suite: { text: 'الْأَكْلِ et الشُّرْبِ. Tu y retrouves أَكَلَ, il a mangé, et شَرِبَ, il a bu.', hear: [entendu(MANGER), entendu(BOIRE)] },
              retour: { text: 'La phrase d’après donne un début et une fin : de l’aube au coucher du soleil.', hear: [entendu(AUBE_COUCHANT)] },
            },
            ask: 'نُمْسِكُ : que faisons-nous, au mois de ramadan ?',
            choices: [
              { label: 'Nous mangeons et nous buvons', ...son(MANGER_BOIRE) },
              { label: 'Nous nous retenons de manger et de boire', ...son(ON_SE_RETIENT) },
              { label: 'Nous dormons', ...son(DORMIR) },
            ],
            answer: 1,
            explain: 'Nous nous retenons de manger et de boire. La phrase suivante dit de quand à quand.',
          },
          {
            line: 4,
            word: 4,
            clues: {
              image: { text: 'À droite, le ciel commence à pâlir. À gauche, le soleil touche déjà les toits. Entre les deux, il y a tout un jour.', hear: [entendu(AUBE_COUCHANT)] },
              dedans: { text: 'Enlève le long « û ». Il reste غ, ر, ب, comme dans مَغْرِبٌ, un couchant.', hear: [entendu(COUCHANT)] },
              suite: { text: 'الشَّمْسِ, du soleil. La phrase est partie de l’aube, et elle arrive là.', hear: [entendu(SOLEIL)] },
              retour: { text: 'La phrase d’après parle du pain. Remonte plutôt : au début, طُلُوعِ, l’aube monte. Ici, c’est le contraire.', hear: [entendu(AUBE_COUCHANT)] },
            },
            ask: 'إِلَى غُرُوبِ الشَّمْسِ : jusqu’à quand ?',
            choices: [
              { label: 'jusqu’au lever de la lune', ...son(LUNE) },
              { label: 'jusqu’au milieu de la nuit', ...son(NUIT) },
              { label: 'jusqu’au coucher du soleil', ...son(COUCHANT) },
            ],
            answer: 2,
            explain: 'Jusqu’au coucher du soleil. غُرُوبٌ, c’est quand il disparaît, et مَغْرِبٌ, le couchant. Les trois lettres sont les mêmes.',
          },
          {
            line: 6,
            word: 3,
            clues: {
              image: { text: 'Le pain est sur la table. À côté, un enfant est assis, très calme, près d’une petite lumière.', hear: [entendu(SI_LE_PAIN), entendu(LE_JEUNE)] },
              dedans: { text: 'Enlève لِلـ, « pour le ». Il reste ر, و, ح. Elles sont nouvelles, et tu les reverras très bientôt.', hear: [entendu(LE_JEUNE)] },
              suite: { text: 'C’est le dernier mot de la feuille. Après lui, il n’y a plus rien.', hear: [entendu(LE_JEUNE)] },
              retour: { text: 'Reviens à la phrase d’avant. Elle est bâtie de la même façon : le pain, une nourriture, pour le corps. Ici : le jeûne, une nourriture, pour…', hear: [entendu(SI_LE_PAIN), entendu(CORPS)] },
            },
            ask: 'غِذَاءٌ لِلرُّوحِ : une nourriture pour quoi ?',
            choices: [
              { label: 'pour l’âme', ...son(LE_JEUNE) },
              { label: 'pour le corps', ...son(CORPS) },
              { label: 'pour la tête', ...son(TETE) },
            ],
            answer: 0,
            explain: 'Pour l’âme. Le pain nourrit le corps, et le jeûne nourrit l’âme. Les deux moitiés se répondent, mot pour mot.',
          },
        ],
      },
      notes: [
        {
          title: 'Un mois de la lune',
          words: [{ ...son(CROISSANT), fr: CROISSANT.fr }],
          points: [
            'Un mois de la lune commence avec un nouveau croissant. Il dure vingt-neuf ou trente jours.',
            'Douze mois comme celui-là font une année un peu plus courte que l’année du soleil : il manque une dizaine de jours. Alors ramadan arrive chaque fois un peu plus tôt, et il passe peu à peu par toutes les saisons.',
          ],
        },
        {
          title: 'Deux moitiés qui se répondent',
          points: [
            'مِنْ… إِلَى : de… jusqu’à. Quand le premier arrive, garde la voix en l’air. Le second n’est pas loin.',
            'وَإِذَا… فَإِنَّ : et si… alors. La première moitié parle du pain, et la deuxième lui répond.',
            'Lis les deux dernières phrases l’une derrière l’autre : غِذَاءً لِلْجَسَدِ, غِذَاءٌ لِلرُّوحِ. Elles marchent du même pas, et c’est pour cela qu’on les retient.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Ce que dit la feuille',
        intro: 'Relis la phrase, puis touche.',
        rounds: [
          { ask: 'Ramadan, qu’est-ce que c’est ?', ...son(MOIS_DE_LUNE), choices: [{ label: 'un mois', ...son(MOIS) }, { label: 'un jour', ...son(JOUR) }, { label: 'une saison', ...son(CLASSE) }], answer: 0, explain: 'شَهْرٌ, un mois. Et un mois de la lune : الْقَمَرِيَّةِ.' },
          { ask: 'Dans cette phrase, un mot revient deux fois. Lequel ?', ...son(UN_DES_PILIERS), choices: [son(CORPS), son(PILIER), son(NOURRITURE)], answer: 1, explain: 'رُكْنٌ, un pilier. Puis أَرْكَانِ, les piliers. Une maison tient sur les siens.' },
          { ask: 'De quoi se retient-on ?', ...son(ON_SE_RETIENT), choices: [{ label: 'de parler', ...son(SE_TAIRE) }, { label: 'de dormir', ...son(DORMIR) }, { label: 'de manger et de boire', ...son(ON_SE_RETIENT) }], answer: 2, explain: 'الْأَكْلِ, manger, وَالشُّرْبِ, et boire.' },
          { ask: 'À partir de quel moment ?', ...son(AUBE_COUCHANT), choices: [{ label: 'de l’aube', ...son(AUBE_COUCHANT) }, { label: 'du milieu du jour', ...son(SOLEIL) }, { label: 'du milieu de la nuit', ...son(NUIT) }], answer: 0, explain: 'مِنْ طُلُوعِ الْفَجْرِ, de la pointe de l’aube. Et إِلَى dit jusqu’où l’on va.' },
        ],
      },
      reward: { text: 'Deux feuilles, douze phrases.', after: 'Tout en bas, le crayon de Rashîd est revenu : « Le pain, c’est pour le corps. Le jeûne, c’est pour l’âme. Et jouer, alors ? C’est pour quoi ? » « Bonne question », dit Yûsuf. Il a l’air de se la poser depuis longtemps, lui aussi.' },
      hunt: {
        ask: 'Il veut savoir à quoi sert de jouer. À quel mot sa sœur a-t-elle glissé la réponse ?',
        choices: [son(DORMIR), son(A_JOUE), son(MANGER)],
        answer: 1,
        hint: 'Tu l’as lu à la porte 8. Il commence par ل.',
        explain: 'لَعِبَ, il a joué. À la lettre ل, une troisième feuille attendait.',
      },
    },

    {
      moment: ['jeu1', 'jeu2', 'jeu3', 'jeu4', 'jeu5'],
      cut: 0,
      tab: '3',
      called: 'Feuille 3',
      kicker: 'Feuille 3 sur 4',
      title: 'Et jouer, alors ?',
      text: [
        'La question de Rashîd est recopiée tout en haut, de la main de sa sœur. Juste en dessous, il n’y a plus rien. Encore une bande en moins, et coupée aussi droit que la première. Yûsuf secoue le dictionnaire, autour du mot لَعِبَ. Rien ne tombe.',
        '« Quelqu’un les a gardées, dit Laylâ. Quelqu’un qui savait ce qu’il cherchait. »',
        'Il reste six phrases. Yûsuf les lit d’un bout à l’autre avant de toucher quoi que ce soit, puis il passe aux dessins. Il fronce les sourcils. « Ils ne disent pas la même chose. »',
      ],
      mouth: 'dans لَكِنْ, on entend un long « â » après le ل, et personne ne l’a écrit. C’est la même habitude que dans هَذَا et ذَلِكَ.',
      pairs: { kicker: 'Avant de lire', title: 'Cinq mots à connaître', text: 'La corde, tu l’as déjà. Aujourd’hui, elle ne sert pas à faire sécher des feuilles.' },
      words: [AIMER, UTILE, OUBLIER, ESPRIT, CORDE],
      sheet: { title: 'La troisième feuille', text: 'Il y a beaucoup de virgules. Ta voix reste en l’air, et elle continue. Lis par groupes, prends une clé si un mot te résiste, puis relis tout d’un trait.' },
      lines: [
        ligne(0, LES_GARCONS, '', [2, 2, 2], un('الصِّبْيَانُ', 'les garçons'), un('يُحِبُّونَ', 'aiment', AIMER), un('اللَّعِبَ', 'le jeu', A_JOUE), un('بِالْكُرَةِ', 'avec le ballon', BALLON), fil('وَ', un('وَالسَّيَّارَاتِ', 'et les voitures', VOITURE)), un('الصَّغِيرَةِ', 'petites', PETIT)),
        ligne(1, LA_COURSE, '،', [1, 2], fil('وَ', un('وَالْمُسَابَقَةَ', 'et la course')), seul(DANS, 'à'), un('الْجَرْيِ', 'courir', COURIR)),
        ligne(2, LES_FILLES, '.', [2, 2, 3], fil('وَ', un('وَتُحِبُّ', 'et aiment', AIMER)), un('الْبَنَاتُ', 'les filles', FILLE), un('اللَّعِبَ', 'le jeu', A_JOUE), un('بِالْعَرَائِسِ', 'avec les poupées'), fil('وَ', un('وَالْوَثْبَ', 'et le saut')), seul(DESSUS), un('الْحَبْلِ', 'la corde', CORDE)),
        ligne(3, JEU_UTILE, '،', [2, 2, 2], un('اللَّعِبُ', 'le jeu', A_JOUE), seul(UTILE, 'est utile'), un('لِأَنَّهُ', 'parce qu’il'), un('يُرَوِّحُ', 'repose'), un('عَنِ', 'de. Le français s’en passe ici.'), un('الذِّهْنِ', 'l’esprit', ESPRIT)),
        ligne(4, CONDITION, '', [3, 3], fil('لَكِنْ', un('لَكِنْ', 'mais')), un('يُشْتَرَطُ', 'il y a une condition'), un('فِيهِ', 'à cela', DANS), un('أَلَّا', 'ne pas', NON), seul(OUBLIER, 'oublier'), un('الْإِنْسَانُ', 'l’être humain')),
        ligne(4, LE_RESTE, '.', [3, 3], seul(CE_QUE), un('وَجَبَ', 'est un devoir', DEVOIRS), un('عَلَيْهِ', 'pour lui', SUR), seul(DE, 'parmi'), un('أَعْمَالٍ', 'des choses à faire'), un('أُخْرَى', 'autres')),
      ],
      locks: {
        kicker: 'Les quatre clés',
        title: 'Trois jeux fermés',
        text: ['Trois mots, et un jeu dans chacun. Attention : le dessin ne montre pas toujours celui qu’on attend.'],
        items: [
          {
            line: 1,
            word: 0,
            clues: {
              image: { text: 'Une ligne tracée par terre, des cheveux dans le vent, et tout le monde du même côté.', hear: [entendu(LA_COURSE)] },
              dedans: { text: 'Enlève وَ, الْـ, puis مُـ. Il reste س, ب, ق. Elles sont nouvelles.', hear: [entendu(LA_COURSE)] },
              suite: { text: 'فِي الْجَرْيِ. Tu y retrouves جَرَى, il a couru.', hear: [entendu(COURIR)] },
              retour: { text: 'La phrase d’après passe à d’autres joueurs. Celle d’avant disait : ils aiment le ballon, les petites voitures, et… un troisième jeu.', hear: [entendu(LES_GARCONS)] },
            },
            ask: 'وَالْمُسَابَقَةَ فِي الْجَرْيِ : à quoi jouent-ils ?',
            choices: [
              { label: 'à faire la sieste', ...son(DORMIR) },
              { label: 'à dessiner', ...son(A_DESSINE) },
              { label: 'à faire la course', ...son(LA_COURSE) },
            ],
            answer: 2,
            explain: 'La course. Regarde donc qui est devant.',
          },
          {
            line: 2,
            word: 3,
            clues: {
              image: { text: 'Quelqu’un est assis par terre, avec une petite personne en tissu sur les genoux.', hear: [entendu(LES_FILLES)] },
              dedans: { text: 'Enlève بِـ et الْـ. Il reste ع, ر, س, et une hamza sur sa chaise. Rien de connu.', hear: [entendu(LES_FILLES)] },
              suite: { text: 'Après lui, il y a déjà un autre jeu, avec une corde. Celui-ci tient donc en un seul mot.', hear: [entendu(CORDE)] },
              retour: { text: 'Remonte de deux phrases : اللَّعِبَ بِالْكُرَةِ, jouer avec le ballon. Ici, jouer avec… quelque chose.', hear: [entendu(LES_GARCONS)] },
            },
            ask: 'اللَّعِبَ بِالْعَرَائِسِ : jouer avec quoi ?',
            choices: [
              { label: 'avec des poupées', ...son(LES_FILLES) },
              { label: 'avec un ballon', ...son(BALLON) },
              { label: 'avec un âne', ...son(ANE) },
            ],
            answer: 0,
            explain: 'Avec des poupées. Le même mot veut aussi dire « des mariées ».',
          },
          {
            line: 2,
            word: 4,
            clues: {
              image: { text: 'La corde passe dessous. Pendant une seconde, plus personne ne touche le sol.', hear: [entendu(LES_FILLES)] },
              dedans: { text: 'Enlève وَ et الْـ. Il reste encore un و, et celui-là fait partie du mot : و, ث, ب.', hear: [entendu(LES_FILLES)] },
              suite: { text: 'فَوْقَ الْحَبْلِ, au-dessus de la corde. Que fait-on, au-dessus d’une corde qui tourne ?', hear: [entendu(DESSUS), entendu(CORDE)] },
              retour: { text: 'La phrase d’après dit que tout cela est utile. C’est bon à savoir, mais le mot reste fermé.', hear: [entendu(JEU_UTILE)] },
            },
            ask: 'وَالْوَثْبَ فَوْقَ الْحَبْلِ : que fait-on ?',
            choices: [
              { label: 'on s’assoit', ...son(ASSIS) },
              { label: 'on saute', ...son(LES_FILLES) },
              { label: 'on se tait', ...son(SE_TAIRE) },
            ],
            answer: 1,
            explain: 'On saute à la corde. Cette fois, c’est la flèche qui ouvrait : la réponse était deux mots plus loin.',
          },
        ],
      },
      notes: [
        {
          title: 'Ce que dit la phrase, ce que montre le dessin',
          points: [
            'La phrase donne des jeux aux garçons, et d’autres aux filles. Elle vient d’un vieux livre d’école. Dans une vraie cour, chacun joue à ce qui lui plaît.',
            'Fâṭima l’a recopiée sans rien changer, parce que c’était sa leçon. Puis elle a pris ses crayons. Regarde qui court devant, et qui saute à la corde.',
            '« Elle avait le droit ? » demande Yûsuf. « C’est son crayon », dit Laylâ.',
          ],
        },
        {
          title: 'Il aime, elle aime, ils aiment',
          words: [{ ...son(AIMER), fr: AIMER.fr }],
          points: [
            'يُحِبُّ, il aime. تُحِبُّ, elle aime. يُحِبُّونَ, ils aiment. Les bords changent, et le milieu reste : ح, puis un ب double. Ce sont les lettres de حُبٌّ, l’amour.',
            'Devant الْبَنَاتُ, les filles, l’arabe garde تُحِبُّ, « elle aime ». Quand le verbe passe le premier, il ne compte pas combien elles sont.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Qui joue à quoi ?',
        intro: 'Relis la phrase, puis touche.',
        rounds: [
          { ask: 'Avec quoi jouent-ils ?', ...son(LES_GARCONS), choices: [CORDE, BALLON, VELO], answer: 1, explain: 'بِالْكُرَةِ, avec le ballon. Et avec de petites voitures, السَّيَّارَاتِ الصَّغِيرَةِ.' },
          { ask: 'La phrase parle des filles. Mais dans le dessin, qui saute à la corde ?', ...son(LES_FILLES), choices: [{ label: 'Fâṭima', ...son(SA_SOEUR) }, { label: 'le chat', ...son(CHAT) }, { label: 'Rashîd', ...son(RASHID) }], answer: 2, hint: 'Remonte voir le troisième dessin.', explain: 'Rashîd, et il ne s’en sort pas mal. Un texte dit une chose, un dessin peut en montrer une autre.' },
          { ask: 'À quoi sert de jouer ?', ...son(JEU_UTILE), choices: [{ label: 'à reposer l’esprit', ...son(JEU_UTILE) }, { label: 'à nourrir le corps', ...son(NOURRITURE) }, { label: 'à arriver en retard', ...son(EN_RETARD) }], answer: 0, explain: 'يُرَوِّحُ عَنِ الذِّهْنِ, il repose l’esprit. Rashîd a sa réponse. Et tu retrouves ر, و, ح.' },
          { ask: 'Il y a une condition. Laquelle ?', ...son(CONDITION), choices: [{ label: 'ne pas courir', ...son(COURIR) }, { label: 'ne pas oublier ce qu’on a à faire', ...son(LE_RESTE) }, { label: 'ne pas rire', ...son(RIRE) }], answer: 1, hint: 'La phrase se finit sur la ligne d’après.', explain: 'مَا وَجَبَ عَلَيْهِ, ce qu’il doit faire. Dans وَجَبَ, tu retrouves وَاجِبَاتٌ, les devoirs.' },
        ],
      },
      reward: { text: 'Trois feuilles, dix-huit phrases.', after: 'En bas, Rashîd a écrit : « J’ai tout fini. Même ranger. » À côté, il a dessiné un soleil, si grand qu’il a fallu lui couper deux rayons.' },
      hunt: {
        ask: 'Il a tout fini, et il a dessiné sa question. À quel mot chercher ?',
        choices: [son(SOLEIL), son(PLUIE), son(NEIGE)],
        answer: 0,
        hint: 'Lis les trois. Un seul tient chaud.',
        explain: 'شَمْسٌ, un soleil. À la lettre ش, la quatrième feuille est pliée tout de travers. Pour une fois, Fâṭima était pressée, elle aussi.',
      },
    },

    {
      moment: ['vacances1', 'vacances2', 'vacances3', 'vacances4', 'vacances5'],
      cut: 5,
      tab: '4',
      called: 'Feuille 4',
      kicker: 'Feuille 4 sur 4',
      title: 'Enfin !',
      text: [
        'En haut de la feuille, pas de question. Rashîd a écrit un seul mot, en lettres énormes : « ENFIN ! » C’est la réponse à sa toute première feuille. Sa sœur a mis trois leçons à la lui donner, et pour l’avoir, il a tout lu.',
        'Yûsuf est déjà au bout de la première phrase. Il lit par groupes, le doigt sous l’arc. Laylâ surveille ses yeux. Ils ne descendent plus.',
        'Touche une phrase, toi aussi, et cherche ce qui manque. Tu as vu ? Chut. Lui, il ne s’en est pas encore aperçu.',
      ],
      mouth: 'dans شَاطِئِ, la hamza est assise tout au bout du mot. Coupe ta voix net, puis laisse repartir un tout petit « i ».',
      pairs: { kicker: 'Avant de lire', title: 'Cinq mots à connaître', text: 'Le premier finit par un petit ت, celui qui dit « elle ». Qui est arrivé ? Le deuxième te le dit.' },
      words: [VENIR, VACANCES, REPOS, VOYAGER, PAYS],
      sheet: { title: 'La quatrième feuille', text: 'Par groupes, puis d’un trait. Tes clés sont dans ta poche, la voix est sous ton doigt, et les dessins sont juste au-dessus.' },
      lines: [
        ligne(0, LES_VOILA, '،', [1, 2], seul(VENIR, 'sont arrivées'), un('عُطْلَةُ', 'les vacances'), un('الصَّيْفِ', 'de l’été', ETE)),
        ligne(0, TEMPS_DU_REPOS, '،', [3, 2], fil('وَ', un('وَهِيَ', 'et c’est', ELLE)), un('وَقْتُ', 'le moment'), un('الرَّاحَةِ', 'du repos', REPOS), un('لِلتَّلَامِيذِ', 'pour les élèves', ELEVE), fil('وَ', un('وَالْمُعَلِّمِينَ', 'et les maîtres', MAITRE))),
        ligne(1, LES_GENS, '.', [3, 1], fil('وَ', un('وَكَثِيرٌ', 'et beaucoup')), seul(DE_LA), un('النَّاسِ', 'gens'), seul(VOYAGER, 'voyagent')),
        ligne(2, AU_PAYS, '،', [1, 2, 2, 2], seul(CERTAINS, 'certains'), seul(A, 'vers'), un('وَطَنِهِمْ', 'leur pays', PAYS), fil('فَ', un('فَيَرْكَبُونَ', 'alors ils montent dans', MONTER)), un('الطَّائِرَةَ', 'l’avion', AVION), un('أَوِ', 'ou'), un('الْبَاخِرَةَ', 'le bateau')),
        ligne(3, MER_MONTAGNE, '.', [2, 3, 3], fil('وَ', un('وَيَذْهَبُ', 'et vont', PARTIR)), seul(CERTAINS, 'd’autres'), seul(A, 'vers'), un('شَاطِئِ', 'le bord'), un('الْبَحْرِ', 'de la mer', MER), un('أَوِ', 'ou'), un('الْمَنَاطِقِ', 'les régions'), un('الْجَبَلِيَّةِ', 'de montagne', MONTAGNE)),
        ligne(4, SON_SEIGNEUR, '', [2, 3], fil('وَ', un('وَلَكِنَّ', 'mais')), un('الْمُسْلِمَ', 'le musulman'), seul(NON, 'ne… pas'), seul(OUBLIER, 'oublie'), un('رَبَّهُ', 'son Seigneur')),
        ligne(4, OU_QU_IL_SOIT, '.', [2, 2], fil('وَ', un('وَيَتَّقِي', 'et il craint')), un('اللَّهَ', 'Dieu'), un('حَيْثُ', 'où'), un('كَانَ', 'qu’il soit')),
      ],
      locks: {
        kicker: 'Les quatre clés',
        title: 'Trois mots en vacances',
        text: ['Le dernier s’ouvre comme un mot de la première feuille. Lequel ?'],
        items: [
          {
            line: 3,
            word: 6,
            clues: {
              image: { text: 'Une grosse cheminée, un peu de fumée, et de l’eau tout autour.', hear: [entendu(AU_PAYS)] },
              dedans: { text: 'Enlève الْـ et le ة. Il reste ب, خ, ر : ce sont les lettres du mot « vapeur ». Personne ne te l’avait dit.', hear: [entendu(AU_PAYS)] },
              suite: { text: 'Après lui, il n’y a plus rien. Mais juste avant, il y a أَوِ, « ou » : ils prennent l’avion, ou…', hear: [entendu(AVION)] },
              retour: { text: 'La phrase d’après arrive au bord de la mer. Cela donne une idée.', hear: [entendu(MER)] },
            },
            ask: 'الطَّائِرَةَ أَوِ الْبَاخِرَةَ : l’avion, ou quoi ?',
            choices: [
              { label: 'le bateau', ...son(AU_PAYS) },
              { label: 'le vélo', ...son(VELO) },
              { label: 'l’âne', ...son(ANE) },
            ],
            answer: 0,
            explain: 'Le bateau. Un gros, de ceux qui ont une cheminée. Trois clés sur quatre pouvaient l’ouvrir.',
          },
          {
            line: 4,
            word: 3,
            clues: {
              image: { text: 'Du sable, une serviette, et des vagues qui viennent voir.', hear: [entendu(MER_MONTAGNE)] },
              dedans: { text: 'ش, ط, et une hamza sur sa chaise. Rien que tu connaisses là-dedans.', hear: [entendu(MER_MONTAGNE)] },
              suite: { text: 'الْبَحْرِ, de la mer. Quel endroit de la mer choisit-on, pour les vacances ?', hear: [entendu(MER)] },
              retour: { text: 'Après, la feuille est découpée. Cette clé-là ne tourne pas.', hear: [entendu(MER_MONTAGNE)] },
            },
            ask: 'إِلَى شَاطِئِ الْبَحْرِ : où vont-ils ?',
            choices: [
              { label: 'au fond de la mer', ...son(MER) },
              { label: 'au bord de la rivière', ...son(RIVIERE) },
              { label: 'au bord de la mer', ...son(MER_MONTAGNE) },
            ],
            answer: 2,
            explain: 'Au bord de la mer. Au fond, il n’y a que des poissons, et ils ne sont pas en vacances.',
          },
          {
            line: 4,
            word: 7,
            clues: {
              image: { text: 'Derrière la plage, il y a des sommets, et un reste de neige.', hear: [entendu(MER_MONTAGNE)] },
              dedans: { text: 'Souviens-toi de الْقَمَرِيَّةُ : il y avait قَمَرٌ dedans. Enlève la même chose ici, devant et derrière.', hear: [entendu(LUNE), entendu(MONTAGNE)] },
              suite: { text: 'C’est le dernier mot. Celui d’avant, الْمَنَاطِقِ, veut dire « les régions ». Quelles régions ?', hear: [entendu(MER_MONTAGNE)] },
              retour: { text: 'Relis plutôt le début : certains vont à la mer, ou bien… à l’autre endroit où l’on part l’été.', hear: [entendu(MER)] },
            },
            ask: 'الْمَنَاطِقِ الْجَبَلِيَّةِ : quelles régions ?',
            choices: [
              { label: 'les régions de forêt', ...son(FORET) },
              { label: 'les régions de montagne', ...son(MONTAGNE) },
              { label: 'les régions de la lune', ...son(LUNE) },
            ],
            answer: 1,
            explain: 'Les régions de montagne. قَمَرٌ, puis قَمَرِيَّةٌ. جَبَلٌ, puis جَبَلِيَّةٌ. Tu viens de voir comment l’arabe fabrique un mot avec un autre.',
          },
        ],
      },
      notes: [
        {
          title: 'Les uns, les autres',
          words: [{ ...son(CERTAINS), fr: CERTAINS.fr }],
          points: [
            'Quand بَعْضُهُمْ revient une deuxième fois, il ne parle plus des mêmes. Les uns prennent l’avion, les autres vont à la mer.',
            'أَوِ, ou. Devant الْـ, il prend un petit « i » pour passer le pont, et l’alif se tait. مِنَ fait la même chose avec un « a ».',
          ],
        },
        {
          title: '« Mais » ne vient jamais tout seul',
          points: [
            'وَلَكِنَّ, mais. Il répond toujours à ce qu’on vient de dire. Or, juste avant lui, il y a un trou.',
            'Trois feuilles sont découpées, et trois bandes manquent. Celle-ci disait sûrement quelque chose des vacances. Garde ta question, elle va servir.',
            'Le petit ـهُ de رَبَّهُ remonte jusqu’à الْمُسْلِمَ : c’est son Seigneur à lui.',
            'وَيَتَّقِي : on traduit d’habitude par « il craint ». Le verbe veut d’abord dire « se garder de », comme quand on fait bien attention.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Où partent-ils ?',
        intro: 'Relis la phrase, puis touche.',
        rounds: [
          { ask: 'Qu’est-ce qui vient d’arriver ?', ...son(LES_VOILA), choices: [NEIGE, COURRIER, VACANCES], answer: 2, explain: 'عُطْلَةُ الصَّيْفِ, les vacances d’été. جَاءَتْ, elles sont arrivées.' },
          { ask: 'Pour qui est ce repos ?', ...son(TEMPS_DU_REPOS), choices: [{ label: 'pour les élèves et pour les maîtres', ...son(TEMPS_DU_REPOS) }, { label: 'pour les élèves seulement', ...son(ELEVE) }, { label: 'pour l’âne', ...son(ANE) }], answer: 0, explain: 'لِلتَّلَامِيذِ وَالْمُعَلِّمِينَ. Tu y retrouves تِلْمِيذٌ et مُعَلِّمٌ. L’âne, lui, se repose toute l’année.' },
          { ask: 'Comment rentrent-ils dans leur pays ?', ...son(AU_PAYS), choices: [VELO, AVION, VOITURE], answer: 1, explain: 'الطَّائِرَةَ, l’avion. Ou bien الْبَاخِرَةَ, le bateau.' },
          { ask: 'Et les autres, où vont-ils ?', ...son(MER_MONTAGNE), choices: [MER, ECOLE, JARDIN], answer: 0, explain: 'إِلَى شَاطِئِ الْبَحْرِ, au bord de la mer. Ou bien à la montagne.' },
          { ask: 'Quelle phrase répond à la toute première question de Rashîd ?', choices: [son(LA_SEMAINE), son(LA_COURSE), son(LES_VOILA)], answer: 2, hint: 'Il demandait : « C’est quand, les vacances ? »', explain: 'جَاءَتْ عُطْلَةُ الصَّيْفِ : elles sont là. Il aura fallu quatre feuilles.' },
        ],
      },
      reward: { text: 'Quatre feuilles, vingt-cinq phrases, et plus une seule question au crayon.', after: 'À la place, Rashîd a fait un dessin. Deux ronds, et un trait entre les deux. « Des lunettes ! » dit Yûsuf. Laylâ n’en est pas si sûre.' },
      hunt: {
        ask: 'Deux ronds et un trait. À quel mot chercher ?',
        choices: [son(LUNETTES), son(VOITURE), son(VELO)],
        answer: 2,
        hint: 'Cela roule, et cela n’a que deux roues.',
        explain: 'دَرَّاجَةٌ, un vélo. Laylâ cherche la lettre د. Au même moment, le téléphone vibre.',
      },
    },
  ],

  hunt: {
    words: [CLASSE, LUNE, A_JOUE, SOLEIL, VELO],
    fading: { touch: 2, gone: 4 },
    text: { title: 'Les quatre feuilles', whole: 'Écouter les quatre feuilles' },
    page: {
      glued: 4,
      alone: 'Lis-la à voix haute, jusqu’au bout. Un mot te manque ? Passe, et continue.',
      button: 'J’ai tout lu',
      after: 'Maintenant, touche une ligne : tu l’entends, son dessin arrive, et son sens si tu le demandes.',
    },
  },

  street: {
    tab: 'La rue',
    kicker: 'Une photo de Karîm',
    title: 'Une autre écriture',
    text: [
      'Karîm suit tout depuis Médine : Laylâ lui envoie les feuilles, l’une après l’autre. « Moi aussi, j’ai une cachette pour vous », écrit-il. Sur sa photo, il y a sa rue, avec trois vitrines et trois enseignes. Il a effacé le nom des boutiques, et il a mis vos phrases à la place.',
      'Yûsuf approche l’écran, puis il l’éloigne. « Ce n’est pas de l’arabe, ça. » C’en est. Mais les lettres sont droites, plates, presque carrées, comme découpées dans du carton.',
      '« Regarde les points, dit Laylâ. Eux, ils n’ont pas bougé. »',
      'D’habitude, une enseigne n’écrit pas les voyelles : ceux qui passent connaissent les mots. Karîm les a toutes mises, exprès pour vous.',
    ],
    shops: [
      { ...LES_VOILA, image: 'voyages', caption: 'L’agence de voyages' },
      { ...LA_SEMAINE, image: 'epicerie', caption: 'L’épicerie, qui ne ferme jamais' },
      { ...JEU_UTILE, image: 'jouets', caption: 'Le marchand de jouets' },
    ],
    compare: {
      title: 'Le même mot, deux habits',
      text: 'À gauche, l’habit de la rue. À droite, celui du livre. Touche les deux : tu entends la même chose.',
      rows: [
        { word: texte(MOIS), text: 'Dans le livre, le هـ du milieu pend sous la ligne. Dans la rue, il est posé dessus : une petite boucle, sous un toit rond. Les trois points du ش n’ont pas bougé.' },
        { word: texte(A_JOUE), text: 'Le ع du milieu est un triangle, la pointe en bas. Dans la rue, on voit au travers. Le ب s’allonge bien droit, et son point reste dessous.' },
        { word: texte(ANNEE), text: 'Le ة du bout est un demi-rond, collé contre un trait bien droit. Il a toujours ses deux points.' },
      ],
    },
    pairs: { kicker: 'Au coin de la rue', title: 'Chez l’horloger', text: 'Sur sa vitrine, il n’y a que deux mots, et tu ne les as jamais lus. Tu connais pourtant toutes leurs lettres.' },
    words: [HEURE, MINUTE],
    notes: [
      {
        title: 'Deux écritures, les mêmes lettres',
        points: [
          'L’écriture de ce livre imite la main : elle monte, elle descend, et ses lettres se penchent les unes vers les autres. On l’appelle le naskh.',
          'Celle des enseignes est posée bien à plat. Elle s’inspire d’une très vieille écriture, le koufique, qui porte le nom d’une ville d’Irak : Koufa.',
          'Une lettre peut changer d’habit. Elle garde ses points, leur place, et la main qu’elle tend ou ne tend pas.',
          'سَاعَةٌ, c’est une heure, et c’est aussi une montre. Chez l’horloger, on peut donc acheter une heure.',
        ],
      },
    ],
    practice: {
      kind: 'choix',
      title: 'Lis les enseignes',
      intro: 'Les mots sont les mêmes. Il n’y a que l’habit qui change.',
      rounds: [
        { ask: 'Combien de jours, sur cette enseigne ?', ...son(LA_SEMAINE), sign: 'phrase', choices: [MOIS, SEPT_JOURS, ANNEE], answer: 1, explain: 'سَبْعَةُ أَيَّامٍ, sept jours. L’épicier ne prend pas de vacances.' },
        { ask: 'Où est écrit « un mois » ?', sign: 'cases', choices: [son(SOLEIL), son(MOIS), son(ARBRE)], answer: 1, hint: 'Les trois commencent par ش. Regarde la lettre qui vient après.', explain: 'شَهْرٌ. Après les trois points du ش, il y a la petite boucle du هـ.' },
        { ask: 'Quel mot de l’enseigne veut dire « utile » ?', ...son(JEU_UTILE), sign: 'phrase', choices: [son(ESPRIT), son(UTILE), son(A_JOUE)], answer: 1, hint: 'C’est le deuxième mot.', explain: 'مُفِيدٌ, utile. Le voilà deux fois, dans ses deux habits.' },
        { ask: 'Où est écrit « un ballon » ?', sign: 'cases', choices: [son(BALLON), son(VOITURE), son(LUNE)], answer: 0, explain: 'كُرَةٌ, un ballon. Le ك garde son bras levé, et le ة, ses deux points.' },
        { ask: 'L’horloger te demande une petite minute. Où est-ce écrit ?', sign: 'cases', choices: [son(HEURE), son(MINUTE)], answer: 1, hint: 'Cherche deux ق, avec deux points chacun.', explain: 'دَقِيقَةٌ, une minute. Il en faut soixante pour faire سَاعَةٌ, une heure.' },
      ],
    },
  },

  photos: {
    tab: 'La page',
    kicker: 'La dernière cachette',
    title: 'La page de Rashîd',
    text: [
      'À la page de دَرَّاجَةٌ, ce n’est pas une leçon de plus. Cette fois, c’est Rashîd qui a caché une feuille, et c’est sa sœur qui devait la chercher.',
      '« Les bandes ! » crie Yûsuf. Elles sont toutes là, collées un peu de travers. La première a même été coupée en deux. Voilà donc qui avait les ciseaux.',
      'Cette page, personne ne te l’a présentée. Il n’y a pas d’arc, pas de dessin, pas de voix. Lis-la d’abord comme elle est, du haut jusqu’en bas. Le reste reviendra après.',
    ],
    items: [
      { ...VINGT_QUATRE, image: 'baton1', gloss: ['le jour', 'quatre', 'et vingt', 'heures'], caption: 'Vingt-quatre petits traits. On les a comptés.' },
      { ...SOIXANTE, image: 'baton2', gloss: ['l’heure', 'soixante', 'minutes'], caption: 'Un petit وَ est resté dans les ciseaux.' },
      { ...VACANCES_UTILES, image: 'baton3', gloss: ['les vacances', 'utiles', 'pour renouveler', 'l’énergie', 'et pour le repos'], caption: 'À droite, il se repose. À gauche, ça va mieux.' },
      { ...BEAUCOUP_JOUER, image: 'baton4', gloss: ['aiment', 'les enfants', 'le jeu', 'beaucoup'], caption: 'Rashîd dessine moins bien que sa sœur. Il le sait.' },
      { ...CONDITION, image: 'jeu5', gloss: ['mais', 'il y a une condition', 'à cela', 'ne pas', 'oublier', 'l’être humain'], caption: 'Cette écriture-là, tu la connais.' },
      { ...LE_RESTE, image: 'cahierferme', gloss: ['ce que', 'est un devoir', 'pour lui', 'parmi', 'des choses à faire', 'autres'], caption: 'Elle a souligné la phrase. Deux fois.' },
    ],
    band: { title: 'Le dictionnaire de Fâṭima', open: 'Touche un signet : tu entends son mot.' },
    note: {
      title: 'Ce que tu viens de faire',
      points: [
        'Tu as lu une page entière que personne ne t’avait montrée, sans une seule lettre française.',
        'S’il t’a manqué un mot, c’est normal. Relis-la demain : elle te paraîtra plus courte.',
        'Rashîd n’a pas écrit un mot de sa page. Il a pris les phrases de sa sœur, et il les a mises dans un autre ordre. C’est déjà écrire.',
      ],
    },
    tell: { title: 'Défends-toi', text: 'Rashîd voulait convaincre quelqu’un, et il n’avait que quatre phrases. Choisis-en deux, et lis-les à voix haute, comme si tu voulais vraiment obtenir quelque chose.' },
    practice: {
      kind: 'choix',
      title: 'Que raconte cette page ?',
      intro: 'Retourne la lire autant que tu veux. Toutes les réponses y sont.',
      rounds: [
        { ask: 'Combien y a-t-il d’heures dans un jour ?', choices: [{ label: 'soixante', ...son(SOIXANTE) }, { label: 'vingt-quatre', ...son(VINGT_QUATRE) }, { label: 'douze', ...son(DOUZE_MOIS) }], answer: 1, hint: 'C’est la première bande.', explain: 'أَرْبَعٌ وَعِشْرُونَ, quatre et vingt : vingt-quatre.' },
        { ask: 'À quoi servent les vacances, d’après la troisième bande ?', choices: [{ label: 'à retrouver de l’énergie, et à se reposer', ...son(VACANCES_UTILES) }, { label: 'à apprendre par cœur', ...son(PAR_COEUR) }, { label: 'à arriver en retard', ...son(EN_RETARD) }], answer: 0, hint: 'Cherche نَشِيطٌ, plein d’énergie, caché dans un mot.', explain: 'النَّشَاطِ, l’énergie. وَلِلرَّاحَةِ, et pour le repos.' },
        { ask: 'Qu’est-ce que Rashîd essaie de dire ?', choices: [{ label: 'qu’il a sommeil', ...son(DORMIR) }, { label: 'qu’il a faim', ...son(PAIN) }, { label: 'qu’il a tout le temps de jouer', ...son(BEAUCOUP_JOUER) }], answer: 2, hint: 'Relis la dernière bande collée.', explain: 'يُحِبُّ الْأَطْفَالُ اللَّعِبَ كَثِيرًا. Vingt-quatre heures, soixante minutes chacune : d’après ses calculs, il y a de la place.' },
        { ask: 'Et sa sœur, que lui répond-elle, juste en dessous ?', choices: [{ label: 'non', ...son(NON) }, { label: 'oui, mais n’oublie pas le reste', ...son(LE_RESTE) }, { label: 'rends-moi mes feuilles', ...son(FEUILLE) }], answer: 1, hint: 'Relis les deux dernières lignes.', explain: 'لَكِنْ, mais. C’est sa phrase de la feuille 3. Elle n’a pas eu besoin d’en chercher une autre.' },
        { ask: 'Sur la feuille 4, quelle bande manquait juste avant « mais » ?', choices: [son(VINGT_QUATRE), son(VACANCES_UTILES), son(BEAUCOUP_JOUER)], answer: 1, hint: 'La feuille 4 parlait des vacances.', explain: 'الْعُطْلَةُ مُفِيدَةٌ… وَلَكِنَّ الْمُسْلِمَ لَا يَنْسَى رَبَّهُ. Les vacances sont utiles, mais… La phrase a retrouvé sa moitié.' },
        { ask: 'Pourquoi cette page attendait-elle à ce mot-là ?', ...son(VELO), choices: [{ label: 'parce que Rashîd voulait un vélo', ...son(VELO) }, { label: 'parce qu’il aimait les lunettes', ...son(LUNETTES) }, { label: 'parce qu’il avait une voiture', ...son(VOITURE) }], answer: 0, explain: 'Il avait dessiné sa question, et voilà pourquoi il comptait ses heures. Il ne lui manquait que deux roues.' },
      ],
    },
  },

  spelling: {
    tab: 'La dictée',
    sheet: {
      kicker: 'Avant de refermer',
      title: 'Deux bandes neuves',
      text: [
        'Yûsuf regarde les feuilles trouées. « On décolle ses bandes, et on les remet à leur place ? » Laylâ pose la question à Bilâl. La réponse arrive avant qu’elle ait posé le téléphone : « Surtout pas ! »',
        '« Cette page est aussi vieille que les autres, écrit-il. Elle reste comme elle est. On va plutôt fabriquer des bandes neuves. Je vous en dicte deux, et je m’occupe du reste. » Alors Yûsuf referme le dictionnaire sur la page, et il prend son stylo.',
      ],
      items: [
        { ...VINGT_QUATRE, image: 'baton1', gloss: ['le jour', 'quatre', 'et vingt', 'heures'], caption: 'Pour la feuille 1.' },
        { ...BEAUCOUP_JOUER, image: 'baton4', gloss: ['aiment', 'les enfants', 'le jeu', 'beaucoup'], caption: 'Pour la feuille 3.' },
      ],
      note: {
        title: 'Avant de comparer, relis-toi',
        points: ['Il y a quatre mots dans chaque phrase.', 'Trois des pièges de la porte 12 t’attendent : la hamza, le ة et le tanwîn.', 'Deux mots finissent par « an ». Un seul prend un alif.'],
      },
    },
    title: 'On répare',
    steps: [
      { title: 'Écoute', text: 'La phrase entière, autant de fois que tu veux. Compte les mots.' },
      { title: 'Écris', text: 'Sur ta feuille, ou au clavier. Au bout de chaque mot, arrête-toi dessus, comme à la porte 12.' },
      { title: 'Compare', text: 'Demande à voir. Le bon texte arrive, et le dessin avec lui.' },
    ],
    parts: [
      [
        { ar: 'الْيَوْمُ', tr: 'al-yawmu' },
        {
          ar: 'أَرْبَعٌ',
          tr: 'arbaʿun',
          traps: [
            { trap: 'hamza', text: 'Au début d’un mot, la hamza prend un alif. Avec « a », elle s’assoit dessus : أ.' },
            { trap: 'tanwin', text: 'Tu entends un « n » au bout. Arrête-toi sur le mot : il s’envole, donc il ne s’écrit pas.' },
          ],
        },
        { ar: 'وَعِشْرُونَ', tr: 'wa-ʿishrûna' },
        {
          ar: 'سَاعَةً',
          tr: 'sâʿatan',
          traps: [
            { trap: 'ta', text: 'Arrête-toi dessus : le « t » rentre, et il ne reste qu’un souffle. C’est un ة.' },
            { trap: 'tanwin', text: 'On entend « an », et pourtant il n’y a pas d’alif : le ة n’en prend jamais.' },
          ],
        },
      ],
      [
        { ar: 'يُحِبُّ', tr: 'yuḥibbu' },
        { ar: LES_ENFANTS.ar, tr: LES_ENFANTS.tr, traps: [{ trap: 'hamza', text: 'Enlève الْـ. Le mot commence par une hamza, et elle reprend son alif : أ.' }] },
        { ar: 'اللَّعِبَ', tr: 'al-laʿiba' },
        { ar: 'كَثِيرًا', tr: 'kathîran', traps: [{ trap: 'tanwin', text: 'On entend « an », et le mot finit par ر : les deux petits traits, puis un alif pour les porter.' }] },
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
      title: 'Les trous sont rebouchés',
      text: ['Yûsuf découpe ses deux bandes, et il les colle derrière les vieilles feuilles, sans rien toucher à l’encre. Il tire la langue, comme toujours quand il s’applique. Rashîd n’aurait pas collé aussi droit.'],
      whole: 'Écouter les deux phrases',
      caught: 'Ce qui a essayé de te tromper',
      clear: 'Aucun piège n’a marché. D’après Bilâl, son oncle oubliait toujours l’alif.',
    },
    signs: [
      { sign: '\u064E', say: dit('فَتْحَة', 'fatḥa') },
      { sign: '\u064F', say: dit('ضَمَّة', 'ḍamma') },
      { sign: '\u0650', say: dit('كَسْرَة', 'kasra') },
      { sign: '\u0651', say: dit('شَدَّة', 'shadda') },
      { sign: '\u0652', say: dit('سُكُون', 'sukûn') },
      { sign: '\u064B', say: dit('تَنْوِين', 'tanwîn') },
      { sign: '\u064C', say: dit('تَنْوِين', 'tanwîn') },
      { sign: '\u064D', say: dit('تَنْوِين', 'tanwîn') },
    ],
  },

  writing: {
    title: 'La phrase qu’on attend toute l’année',
    text: [
      'Yûsuf veut une phrase à accrocher au-dessus de son bureau. Il n’hésite pas une seconde. « Celle-là. Comme ça, le jour où elle sera vraie, je n’aurai plus qu’à la lire. »',
      'Trois mots. Avant de commencer, échauffe ta main avec un de ceux de l’horloger.',
    ],
    build: {
      word: texte(HEURE),
      steps: [
        { ink: 'سَا', letter: 'س', syllable: 'aa', text: 'Les trois petites dents du س, puis un alif bien droit, qui tient le son. Il ne donne pas la main à la suite.' },
        { ink: 'سَاعَـ', letter: 'ع', syllable: 'a', text: 'Alors la main se lève, et elle repart avec un ع de début de mot : une bouche ouverte, qui ne se ferme pas.' },
        { ink: 'سَاعَةٌ', letter: 'ت', syllable: 'un', text: 'Au bout, un ة attaché au ع, avec ses deux points. Quand tu t’arrêtes dessus, il n’est plus qu’un souffle.' },
      ],
    },
    tip: 'Dans جَاءَتْ, la hamza est posée toute seule sur la ligne, juste après l’alif. Le ت du bout est grand ouvert : c’est lui qui dit « elle », et on l’entend même à l’arrêt.',
    trace: [
      { ...texte(VENIR), bare: 'جاءت' },
      { ...texte(VACANCES), bare: 'عطلة الصيف' },
    ],
    copy: LES_VOILA,
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'Mille mois',
    text: [
      'Dehors, il fait nuit. Une lune toute fine est posée sur le toit d’en face, comme sur le dessin de Fâṭima. Yûsuf la regarde un moment. « Douze mois, ça fait déjà long. »',
      'Laylâ ouvre son Coran à la sourate 97. Elle est très courte, et elle parle d’une seule nuit. Dans son troisième verset, tu vas retrouver un mot de la première feuille.',
    ],
    word: texte(MOIS),
    meaning: [
      'شَهْرٌ, un mois. Il y en a douze dans une année, et ramadan est l’un d’eux.',
      'Dans le verset, il est au bout, et il y en a mille : أَلْفِ شَهْرٍ. C’est plus de quatre-vingt-trois ans, toute une longue vie.',
    ],
    verse: {
      ar: 'لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ',
      tr: 'laylatu l-qadri khayrun min alfi shahrin',
      fr: 'La nuit du Destin est meilleure que mille mois.',
      source: 'Coran, sourate al-Qadr (97), verset 3',
      recited: '097-003',
    },
    around: [
      'لَيْلَةُ, une nuit. Tu y retrouves لَيْلٌ, la nuit. Et الْقَدْرِ, on le traduit souvent par « le destin », parfois par « la valeur ».',
      'خَيْرٌ مِنْ, meilleure que. Une seule nuit d’un côté, mille mois de l’autre.',
      'Cette nuit est dans le mois de ramadan, celui de la deuxième feuille.',
      'Lis le verset, puis écoute le récitateur, le doigt sur la ligne. Le « n » de خَيْرٌ se fond dans le م qui le suit : en récitant le Coran, on lie ces deux lettres. À la fin, il s’arrête sur le dernier mot, et la dernière voyelle se tait.',
    ],
    othersText: 'Deux versets que tu as déjà écoutés. Ils parlent du temps, eux aussi. Relis-les, puis écoute.',
    others: [
      { ...phrase('الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ', 'ash-shamsu wa-l-qamaru bi-ḥusbânin', 'Le soleil et la lune suivent un calcul précis.'), source: 'Coran, sourate ar-Raḥmân (55), verset 5', recited: '055-005' },
      { ...phrase('وَالْعَصْرِ', 'wa-l-ʿaṣri', 'Par le temps !'), source: 'Coran, sourate al-ʿAṣr (103), verset 1', recited: '103-001' },
    ],
    note: 'Dans le premier, il y a le soleil, qui fait les jours, et la lune, qui fait les mois. Tu lis les deux mots sans y penser.',
  },

  challenge: [
    { ask: 'Quel mot va avec l’image ?', image: 'hiver', choices: [son(ETE), son(HIVER), son(PRINTEMPS)], answer: 1, explain: 'الشِّتَاءُ : l’hiver.' },
    { ask: 'Combien y a-t-il de saisons ?', show: DOUZE_MOIS.ar, choices: [{ label: 'quatre', ...son(DOUZE_MOIS) }, { label: 'sept', ...son(SEPT_JOURS) }, { label: 'trois', ...son(TROIS) }], answer: 0, explain: 'أَرْبَعَةُ فُصُولٍ : quatre saisons.' },
    { ask: 'Quel mot se cache dans الْقَمَرِيَّةُ ?', choices: [son(SOLEIL), son(ETOILE), son(LUNE)], answer: 2, explain: 'قَمَرٌ : une lune.' },
    { ask: 'Jusqu’à quand ?', show: AUBE_COUCHANT.ar, choices: [{ label: 'jusqu’à la nuit noire', ...son(NUIT) }, { label: 'jusqu’au coucher du soleil', ...son(COUCHANT) }, { label: 'jusqu’à la pluie', ...son(PLUIE) }], answer: 1, explain: 'إِلَى غُرُوبِ الشَّمْسِ : jusqu’au coucher du soleil.' },
    { ask: 'Quel mot va avec l’image ?', image: 'oublier', choices: [son(OUBLIER), son(AIMER), son(VOYAGER)], answer: 0, explain: 'يَنْسَى : il oublie.' },
    { ask: 'Pourquoi le jeu est-il utile ?', show: JEU_UTILE.ar, choices: [{ label: 'parce qu’il fait courir', ...son(COURIR) }, { label: 'parce qu’il fait rire', ...son(RIRE) }, { label: 'parce qu’il repose l’esprit', ...son(JEU_UTILE) }], answer: 2, explain: 'لِأَنَّهُ يُرَوِّحُ عَنِ الذِّهْنِ : parce qu’il repose l’esprit.' },
    { ask: 'Qui se repose ?', show: TEMPS_DU_REPOS.ar, choices: [{ label: 'les élèves et les maîtres', ...son(TEMPS_DU_REPOS) }, { label: 'le chat', ...son(CHAT) }, { label: 'les avions', ...son(AVION) }], answer: 0, explain: 'لِلتَّلَامِيذِ وَالْمُعَلِّمِينَ : pour les élèves et pour les maîtres.' },
    { ask: 'Où vont-ils ?', show: MER_MONTAGNE.ar, choices: [{ label: 'à l’école', ...son(ECOLE) }, { label: 'à la mer ou à la montagne', ...son(MER_MONTAGNE) }, { label: 'dans la forêt', ...son(FORET) }], answer: 1, explain: 'الْبَحْرِ : la mer. الْجَبَلِيَّةِ : de montagne.' },
    { ask: 'Combien de minutes dans une heure ?', show: SOIXANTE.ar, choices: [{ label: 'vingt-quatre', ...son(VINGT_QUATRE) }, { label: 'soixante', ...son(SOIXANTE) }, { label: 'sept', ...son(SEPT_JOURS) }], answer: 1, explain: 'سِتُّونَ دَقِيقَةً : soixante minutes.' },
    { ask: 'Ce mot est dans le verset. Que veut-il dire ?', show: MOIS.ar, choices: [{ label: 'un jour', ...son(JOUR) }, { label: 'une année', ...son(ANNEE) }, { label: 'un mois', ...son(MOIS) }], answer: 2, explain: 'شَهْرٌ : un mois. Dans le verset, il y en a mille.' },
  ],

  end: {
    count: 'Cet après-midi, un coin de papier dépassait d’un vieux dictionnaire. Ce soir, tu as lu cinq pages que tu n’avais jamais vues. Tu sais :',
    title: 'La béquille relevée',
    text: [
      'Au moment de ranger, Yûsuf retourne la page de Rashîd. Au dos, il y a un dernier dessin. Celui-là est de Fâṭima. Cela se voit tout de suite : les mains ont cinq doigts.',
      'Rashîd est sur un vélo, et sa béquille est relevée. Il roule. Sa sœur court derrière lui, les bras en l’air. Elle ne le tient plus. Lui, il ne le sait pas encore.',
      'Sous le dessin, elle a écrit deux mots.',
    ],
    image: 'roule',
    found: {
      phrase: ALLONS_Y,
      hidden: true,
      after: [
        'Yûsuf les lit à voix haute. Et puis il s’arrête. Il regarde la ligne, et le blanc juste en dessous. « Il n’y a plus les petites lettres. » « Non. » « Depuis quand ? » « Depuis la feuille 4. » Il remonte toutes les pages, une par une, la bouche ouverte. « Tu ne m’as rien dit ! » « Tu roulais », dit Laylâ.',
        'Il ne trouve rien à répondre. Ses yeux tombent sur le Coran de sa sœur, encore ouvert. « Et là-dedans, je pourrais lire toute une page ? » Elle lui répond comme Fâṭima, au bas de la première feuille :',
      ],
    },
    phrase: SI_DIEU_VEUT,
    hidden: true,
    after: [
      'Le chat est revenu par la fenêtre. Il a fait deux fois le tour du dictionnaire, il s’est couché dessus, et le dictionnaire s’est refermé. Il n’y a plus rien à trouver dedans. Personne ne le lui dit.',
      'La porte 15 s’appelle « Ouvrir le Coran », et elle est ouverte. Avant d’y aller, reprends une feuille au hasard, et lis-la d’un trait. Tu sais ce qui manque dessous, et tu sais que tu n’en as plus besoin.',
    ],
  },

  lesson: [
    {
      title: 'Lire sans les lettres françaises',
      level: 2,
      blocks: [
        { type: 'p', text: 'Quand elles sont là, l’œil va vers elles, et il lâche l’arabe. Quand elles n’y sont pas, il reste sur la ligne. Les voyelles arabes te disent déjà tout ce que les lettres françaises te disaient.' },
        { type: 'ul', items: ['Un mot te bloque ? Regarde ses voyelles, une syllabe après l’autre, et dis-le tout bas.', 'Toujours rien ? Touche la phrase. La voix t’aide sans t’ôter la page des yeux.', 'Le sens vient en dernier, quand tu as essayé.'] },
      ],
    },
    {
      title: 'Lire par groupes',
      level: 2,
      blocks: [
        { type: 'p', text: 'Certains mots ne se quittent pas. Dis-les d’un seul souffle, puis passe au groupe suivant.' },
        { type: 'ul', items: ['Un petit mot et ce qu’il annonce : فِي\u00A0دَرْسٍ\u00A0آخَرَ, dans une autre leçon.', 'Un nom et celui qui le précise : غُرُوبِ\u00A0الشَّمْسِ, le coucher du soleil.', 'Un nom et ce qui le décrit : السَّيَّارَاتِ\u00A0الصَّغِيرَةِ, les petites voitures.', 'Un verbe et celui qui agit : وَتُحِبُّ\u00A0الْبَنَاتُ, et les filles aiment.'] },
        { type: 'p', text: 'Relis ensuite la même page sans t’arrêter. La deuxième fois, l’œil a déjà fait le chemin.' },
      ],
    },
    {
      title: 'Les mots qui annoncent la suite',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: [
            'وَهِيَ, et ce sont. Une liste arrive.',
            'أَمَّا… فَـ : quant à… Le فَـ vient toujours, un peu plus loin.',
            'مِنْ… إِلَى : de… jusqu’à.',
            'إِذَا… فَـ : si… alors.',
            'لِأَنَّهُ, parce qu’il. La raison vient après.',
            'لَكِنْ ou لَكِنَّ, mais. Il répond à ce qu’on vient de lire.',
            'أَوْ, ou. Devant الْـ, il devient أَوِ.',
          ],
        },
      ],
    },
    {
      title: 'Les jours et les saisons',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: [
            'يَوْمُ الْأَحَدِ, dimanche. الِاثْنَيْنِ, lundi. الثُّلَاثَاءِ, mardi. الْأَرْبِعَاءِ, mercredi. الْخَمِيسِ, jeudi. الْجُمُعَةِ, vendredi. السَّبْتِ, samedi.',
            'الرَّبِيعُ, le printemps. الصَّيْفُ, l’été. الْخَرِيفُ, l’automne. الشِّتَاءُ, l’hiver.',
            'شَهْرٌ, un mois, et شُهُورٌ, des mois. يَوْمٌ, un jour, et أَيَّامٌ, des jours. فَصْلٌ, une saison, et فُصُولٌ, des saisons.',
          ],
        },
      ],
    },
    {
      title: 'Un mot qui sort d’un autre',
      level: 2,
      blocks: [
        { type: 'p', text: 'Ajoute ـِيٌّ au bout d’un nom, ou ـِيَّةٌ quand il va avec un mot au féminin, et tu dis « de », « qui vient de ». قَمَرٌ, une lune, donne قَمَرِيَّةٌ. جَبَلٌ, une montagne, donne جَبَلِيَّةٌ.' },
        { type: 'p', text: 'Les pluriels de choses se conduisent comme un féminin : الشُّهُورُ الْقَمَرِيَّةُ, les mois de la lune.' },
      ],
    },
    {
      title: 'Deux écritures',
      level: 2,
      blocks: [
        { type: 'p', text: 'L’écriture des livres s’appelle le naskh. Celle de beaucoup d’enseignes s’inspire du koufique : elle est droite et plate.' },
        { type: 'ul', items: ['Les points ne changent ni de nombre ni de place.', 'Une lettre qui ne donne pas la main ne la donne nulle part : ا, د, ذ, ر, ز, و.', 'Dans la rue, les voyelles ne sont presque jamais écrites. Ici, elles le sont toutes.'] },
      ],
    },
  ],
} satisfies DoorStory
