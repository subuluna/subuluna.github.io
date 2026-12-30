/**
 * Porte 13, « Lire une histoire » : aucune lettre nouvelle, mais trente-trois phrases qui se suivent, plus que tout ce qu'on a lu jusqu'ici.
 * Elles viennent de quatre textes de l'ancienne dernière leçon (`src/data/courses/lire-l-arabe/10.json`) : le matin de Rashîd, la classe, le retour, puis sa sœur Fâṭima.
 * Aucun mot n'y est changé : les textes sont seulement coupés en phrases. Les sept autres attendent la porte 14.
 * Quatre clés ouvrent un mot inconnu, une par page : regarder l'image, chercher ce qu'on connaît dedans, continuer sa phrase, revenir. Ensuite, on choisit.
 * Le sens d'une phrase ne se montre que si on le demande. Fâṭima est dessinée dès la première feuille, et personne ne la remarque avant la sixième.
 */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord, StoryLine, StoryWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })
const dit = (ar: string, tr: string): Glyph => ({ ar, tr })
const entendu = ({ ar, tr }: Glyph): Glyph => ({ ar, tr })
const texte = ({ ar, tr, fr }: DoorPhrase): DoorPhrase => ({ ar, tr, fr })

/** Un mot d'une phrase et son sens ; puis, s'il en cache un, le mot connu qu'on y retrouve. */
const un = (text: string, fr: string, inside?: DoorPhrase): StoryWord => ({ text, fr, ...(inside && { inside: texte(inside) }) })
/** Un mot qui a son propre son : touché, il se dit tout seul. */
const seul = (item: DoorPhrase, fr = item.fr): StoryWord => ({ text: item.ar, fr, say: entendu(item) })
/** Un mot attaché à la phrase d'avant : son fil est en rouge. */
const fil = (thread: string, word: StoryWord): StoryWord => ({ ...word, thread })
/** Une phrase, le dessin qui la montre, le signe qui la suit dans le texte, et ses mots. */
const ligne = (scene: number, line: DoorPhrase, mark: StoryLine['mark'], ...words: StoryWord[]): StoryLine => ({ ...line, scene, mark, words })

// Portes 3 à 12
const PARTIR = mot('partir', 'ذَهَبَ', 'dhahaba', 'il est parti')
const ENTRER = mot('entrer', 'دَخَلَ', 'dakhala', 'il est entré')
const ASSIS = mot('assis', 'جَلَسَ', 'jalasa', 'il s’est assis')
const SORTIR = mot('sortir', 'خَرَجَ', 'kharaja', 'il est sorti')
const MANGER = mot('amange', 'أَكَلَ', 'akala', 'il a mangé')
const ENTENDRE = mot('entendre', 'سَمِعَ', 'samiʿa', 'il a entendu')
const DORMIR = mot('dormir', 'نَامَ', 'nâma', 'il s’est endormi')
const PLEURER = mot('pleurer', 'بَكَى', 'bakâ', 'il a pleuré')
const RIRE = mot('rire', 'ضَحِكَ', 'ḍaḥika', 'il a ri')
const COURIR = mot('courir', 'جَرَى', 'jarâ', 'il a couru')
const PAR_COEUR = mot('parcoeur', 'حَفِظَ', 'ḥafiẓa', 'il a appris par cœur')
const BOIRE_DORMIR = mot('boirepuisdormir', 'شَرِبَ ثُمَّ نَامَ', 'shariba thumma nâma', 'il a bu, puis il s’est endormi')
const MANGER_BOIRE = mot('mangerpuisboire', 'أَكَلَ ثُمَّ شَرِبَ', 'akala thumma shariba', 'il a mangé, puis il a bu')
const RIRE_PLEURER = mot('rirepuispleurer', 'ضَحِكَ ثُمَّ بَكَى', 'ḍaḥika thumma bakâ', 'il a ri, puis il a pleuré')
const CLE = mot('cle', 'مِفْتَاحٌ', 'miftâḥun', 'une clé')
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const ECOLE = mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école')
const MOSQUEE = mot('mosquee', 'مَسْجِدٌ', 'masjidun', 'une mosquée')
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const JARDIN = mot('jardin', 'حَدِيقَةٌ', 'ḥadîqatun', 'un jardin')
const CHEMIN = mot('chemin', 'طَرِيقٌ', 'ṭarîqun', 'un chemin')
const MERE = mot('mere', 'أُمٌّ', 'ummun', 'une mère')
const AMI = mot('ami', 'صَدِيقٌ', 'ṣadîqun', 'un ami')
const MAIN = mot('main', 'يَدٌ', 'yadun', 'une main')
const OREILLE = mot('oreille', 'أُذُنٌ', 'udhunun', 'une oreille')
const OEIL = mot('oeil', 'عَيْنٌ', 'ʿaynun', 'un œil')
const LECON = mot('lecon', 'دَرْسٌ', 'darsun', 'une leçon')
const NEUF = mot('neuf', 'جَدِيدٌ', 'jadîdun', 'neuf')
const GRAND = mot('grand', 'كَبِيرٌ', 'kabîrun', 'grand')
const FROID = mot('froid', 'بَارِدٌ', 'bâridun', 'froid')
const SOLEIL = mot('soleil', 'شَمْسٌ', 'shamsun', 'un soleil')
const LUNE = mot('lune', 'قَمَرٌ', 'qamarun', 'une lune')
const JOUR = mot('jour', 'يَوْمٌ', 'yawmun', 'un jour')
const COQ = mot('coq', 'دِيكٌ', 'dîkun', 'un coq')
const CLOCHE = mot('cloche', 'جَرَسٌ', 'jarasun', 'une cloche')
const BALLON = mot('ballon', 'كُرَةٌ', 'kuratun', 'un ballon')
const POMME = mot('pomme', 'تُفَّاحَةٌ', 'tuffâḥatun', 'une pomme')
const THE = mot('the', 'شَايٌ', 'shâyun', 'du thé')
const CHAT = mot('chat', 'قِطٌّ', 'qiṭṭun', 'un chat')
const COURRIER = mot('courrier', 'رِسَالَةٌ', 'risâlatun', 'une lettre')
const HISTOIRE = mot('histoire', 'قِصَّةٌ', 'qiṣṣatun', 'une histoire')

const REVENIR = phrase('رَجَعَ', 'rajaʿa', 'il est rentré')
const SE_TAIRE = phrase('سَكَتَ', 'sakata', 'il s’est tu')
const A_JOUE = phrase('لَعِبَ', 'laʿiba', 'il a joué')
const JOUE = phrase('يَلْعَبُ', 'yalʿabu', 'il joue')
const ECRIT = phrase('يَكْتُبُ', 'yaktubu', 'il écrit')
const ELLE_ECRIT = phrase('تَكْتُبُ', 'taktubu', 'elle écrit')
const ELLE_LIT = phrase('تَقْرَأُ', 'taqraʾu', 'elle lit')
const A_DESSINE = phrase('رَسَمَ', 'rasama', 'il a dessiné')
const PROF = phrase('مُدَرِّسٌ', 'mudarrisun', 'un professeur')
const STYLO = phrase('قَلَمٌ', 'qalamun', 'un stylo')
const PETIT = phrase('صَغِيرٌ', 'ṣaghîrun', 'petit')
const PAIX = phrase('سَلَامٌ', 'salâmun', 'la paix')
const CORAN = phrase('قُرْآنٌ', 'qurʾânun', 'une lecture, et le nom du Coran')
const NOBLE = phrase('كَرِيمٌ', 'karîmun', 'généreux, noble')
const SOUS = dit('تَحْتَ', 'taḥta')
const DERRIERE = dit('خَلْفَ', 'khalfa')
const ILS_JOUENT = phrase('يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ', 'yalʿabu l-aṭfâlu fi l-ḥadîqati', 'Les enfants jouent dans le jardin.')
const TITRE = phrase('صَفْحَتِي الْأُولَى', 'ṣafḥati l-ûlâ', 'Ma première page')
const AU_SOLEIL = phrase('الْقِصَّةُ فِي الشَّمْسِ', 'al-qiṣṣatu fi sh-shamsi', 'L’histoire est au soleil.')

// Les petits mots
const ET = phrase('وَ', 'wa', 'et')
const ALORS = phrase('فَ', 'fa', 'alors')
const PUIS = phrase('ثُمَّ', 'thumma', 'puis')
const NON = phrase('لَا', 'lâ', 'non, ne… pas')
const AVEC = phrase('مَعَ', 'maʿa', 'avec')
const DANS = phrase('فِي', 'fî', 'dans')
const A = phrase('إِلَى', 'ilâ', 'à, jusqu’à')
const DE = phrase('مِنَ', 'mina', 'de')
const SUR = phrase('عَلَى', 'ʿalâ', 'sur')
const CE = phrase('هَذَا', 'hâdhâ', 'ce, cette')
const CE_QUE = phrase('مَا', 'mâ', 'ce que')

// Feuille 1
const RASHID = mot('rashid', 'رَشِيدٌ', 'rashîdun', 'Rashîd')
const ELEVE = mot('eleve', 'تِلْمِيذٌ', 'tilmîdhun', 'un élève')
const POLI = mot('poli', 'مُهَذَّبٌ', 'muhadhdhabun', 'poli, bien élevé')
const AVANT = mot('avantlheure', 'قَبْلَ', 'qabla', 'avant')
const ABLUTIONS = mot('ablutions', 'يَتَوَضَّأُ', 'yatawaḍḍaʾu', 'il fait ses ablutions')
const PRIER = mot('prier', 'يُصَلِّي', 'yuṣallî', 'il prie')

const EST_POLI = phrase('رَشِيدٌ تِلْمِيذٌ مُهَذَّبٌ', 'rashîdun tilmîdhun muhadhdhabun', 'Rashîd est un élève poli.')
const SE_REVEILLE = phrase('يَسْتَيْقِظُ قَبْلَ شُرُوقِ الشَّمْسِ', 'yastayqiẓu qabla shurûqi sh-shamsi', 'Il se réveille avant le lever du soleil.')
const PRIE = phrase('فَيَتَوَضَّأُ وَيُصَلِّي', 'fa-yatawaḍḍaʾu wa-yuṣallî', 'Alors il fait ses ablutions, et il prie.')
const RECITE = phrase('ثُمَّ يَتْلُو نَصِيبًا مِنَ الْقُرْآنِ الْكَرِيمِ', 'thumma yatlû naṣîban mina l-qurʾâni l-karîmi', 'Puis il récite une part du noble Coran.')

// Feuille 2
const APRES_CELA = mot('aprescela', 'بَعْدَ ذَلِكَ', 'baʿda dhâlika', 'après cela')
const DEJEUNER = mot('petitdejeuner', 'فُطُورٌ', 'fuṭûrun', 'un petit déjeuner')
const SE_PREPARER = mot('sepreparer', 'يَسْتَعِدُّ', 'yastaʿiddu', 'il se prépare')
const ENERGIE = mot('energie', 'نَشِيطٌ', 'nashîṭun', 'plein d’énergie')
const EN_RETARD = mot('enretard', 'يَتَأَخَّرُ', 'yataʾakhkharu', 'il est en retard')

const DEJEUNE = phrase('بَعْدَ ذَلِكَ يَتَنَاوَلُ الْفُطُورَ', 'baʿda dhâlika yatanâwalu l-fuṭûra', 'Après cela, il prend le petit déjeuner.')
const LES_DENTS = phrase('وَيُنَظِّفُ أَسْنَانَهُ', 'wa-yunaẓẓifu asnânahu', 'Et il se lave les dents.')
const SE_PREPARE = phrase('ثُمَّ يَسْتَعِدُّ لِلذَّهَابِ إِلَى الْمَدْرَسَةِ نَشِيطًا فَرِحًا', 'thumma yastaʿiddu li-dh-dhahâbi ila l-madrasati nashîṭan fariḥan', 'Puis il se prépare à partir à l’école, plein d’énergie et joyeux.')
const NE_JOUE_PAS = phrase('لَا يَلْعَبُ فِي الطَّرِيقِ', 'lâ yalʿabu fi ṭ-ṭarîqi', 'Il ne joue pas en chemin.')
const A_L_HEURE = phrase('وَلَا يَتَأَخَّرُ عَنِ الْمِيعَادِ', 'wa-lâ yataʾakhkharu ʿani l-mîʿâdi', 'Et il n’arrive pas en retard.')

// Feuille 3
const CLASSE = mot('classe', 'فَصْلٌ', 'faṣlun', 'une classe')
const MAITRE = mot('maitre', 'مُعَلِّمٌ', 'muʿallimun', 'un maître')
const ATTENTION = mot('attention', 'انْتَبَهَ', 'intabaha', 'il a fait attention')
const COMPRENDRE = mot('comprendre', 'فَهِمَ', 'fahima', 'il a compris')

const EN_CLASSE = phrase('دَخَلَ رَشِيدٌ فِي الْفَصْلِ مَعَ أَصْدِقَائِهِ وَجَلَسَ', 'dakhala rashîdun fi l-faṣli maʿa aṣdiqâʾihi wa-jalasa', 'Rashîd est entré en classe avec ses amis, et il s’est assis.')
const EXPLIQUE = phrase('أَخَذَ الْمُعَلِّمُ يَشْرَحُ دَرْسًا جَدِيدًا', 'akhadha l-muʿallimu yashraḥu darsan jadîdan', 'Le maître s’est mis à expliquer une nouvelle leçon.')
const A_COMPRIS = phrase('فَانْتَبَهَ رَشِيدٌ وَفَهِمَ هَذَا الدَّرْسَ', 'fa-ntabaha rashîdun wa-fahima hâdha d-darsa', 'Alors Rashîd a fait attention, et il a compris cette leçon.')

// Feuille 4
const FINIR = mot('finir', 'أَتَمَّ', 'atamma', 'il a fini')
const RAPPELER = mot('rappeler', 'ذَكَّرَ', 'dhakkara', 'il a rappelé')
const DEVOIRS = mot('devoirs', 'وَاجِبَاتٌ', 'wâjibâtun', 'des devoirs')
const ORDRE = mot('ordre', 'نِظَامٌ', 'niẓâmun', 'de l’ordre')
const CALME = mot('calme', 'هُدُوءٌ', 'hudûʾun', 'du calme')

const A_FINI = phrase('بَعْدَمَا أَتَمَّ الْأُسْتَاذُ شَرْحَهُ', 'baʿdamâ atamma l-ustâdhu sharḥahu', 'Après avoir fini son explication, le maître…')
const RAPPELLE = phrase('ذَكَّرَ التَّلَامِيذَ بِوَاجِبَاتِهِمْ', 'dhakkara t-talâmîdha bi-wâjibâtihim', '… a rappelé leurs devoirs aux élèves.')
const PERMET = phrase('ثُمَّ أَذِنَ لَهُمْ بِالْخُرُوجِ', 'thumma adhina lahum bi-l-khurûji', 'Puis il leur a permis de sortir.')
const SONT_SORTIS = phrase('فَخَرَجُوا بِنِظَامٍ وَهُدُوءٍ', 'fa-kharajû bi-niẓâmin wa-hudûʾin', 'Alors ils sont sortis, en ordre et dans le calme.')

// Feuille 5
const SERVIR = mot('servir', 'قَدَّمَتْ', 'qaddamat', 'elle a servi')

const EST_RENTRE = phrase('رَجَعَ رَشِيدٌ مِنَ الْمَدْرَسَةِ', 'rajaʿa rashîdun mina l-madrasati', 'Rashîd est rentré de l’école.')
const A_SALUE = phrase('فَسَلَّمَ عَلَى أُمِّهِ', 'fa-sallama ʿalâ ummihi', 'Alors il a salué sa mère.')
const LES_MAINS = phrase('وَغَسَلَ يَدَيْهِ', 'wa-ghasala yadayhi', 'Et il s’est lavé les mains.')
const A_MANGE = phrase('فَأَكَلَ مَا قَدَّمَتْ لَهُ مِنَ الْأَكْلِ', 'fa-akala mâ qaddamat lahu mina l-akli', 'Alors il a mangé ce qu’elle lui a servi.')

// Feuille 6
const COMMENCER = mot('commencer', 'بَدَأَ', 'badaʾa', 'il a commencé')
const APPEL = mot('adhan', 'أَذَانٌ', 'adhânun', 'un appel à la prière')
const COUCHANT = mot('couchant', 'مَغْرِبٌ', 'maghribun', 'un couchant')
const FAMILLE = mot('famille', 'أُسْرَةٌ', 'usratun', 'une famille')
const DINER = mot('diner', 'عَشَاءٌ', 'ʿashâʾun', 'un dîner')

const REVOIT = phrase('بَدَأَ رَشِيدٌ يُرَاجِعُ دُرُوسَ الْيَوْمِ وَيَحْفَظُهَا', 'badaʾa rashîdun yurâjiʿu durûsa l-yawmi wa-yaḥfaẓuhâ', 'Rashîd a commencé à revoir les leçons du jour et à les apprendre.')
const DEVOIRS_FINIS = phrase('وَعِنْدَمَا أَتَمَّ وَاجِبَاتِهِ', 'wa-ʿindamâ atamma wâjibâtihi', 'Et quand il a eu fini ses devoirs,')
const A_ENTENDU = phrase('سَمِعَ أَذَانَ الْمَغْرِبِ فَذَهَبَ إِلَى الْمَسْجِدِ', 'samiʿa adhâna l-maghribi fa-dhahaba ila l-masjidi', 'il a entendu l’appel du couchant. Alors il est parti à la mosquée.')
const LE_SOIR = phrase('وَفِي الْمَسَاءِ', 'wa-fi l-masâʾi', 'Et le soir,')
const A_TABLE = phrase('جَلَسَ جَمِيعُ أَفْرَادِ الْأُسْرَةِ حَوْلَ طَعَامِ الْعَشَاءِ', 'jalasa jamîʿu afrâdi l-usrati ḥawla ṭaʿâmi l-ʿashâʾi', 'toute la famille s’est assise autour du dîner.')

// Feuille 7
const SOEUR = mot('soeur', 'أُخْتٌ', 'ukhtun', 'une sœur')
const TOT = mot('tot', 'بَاكِرًا', 'bâkiran', 'tôt')
const APPLIQUEE = mot('appliquee', 'مُجْتَهِدَةٌ', 'mujtahidatun', 'appliquée')
const AIDER = mot('aider', 'تُسَاعِدُ', 'tusâʿidu', 'elle aide')
const AVENIR = mot('avenir', 'الْمُسْتَقْبَلُ', 'al-mustaqbalu', 'l’avenir')

const SA_SOEUR = phrase('فَاطِمَةُ أُخْتُ رَشِيدٍ', 'fâṭimatu ukhtu rashîdin', 'Fâṭima, la sœur de Rashîd,')
const ELLE_SE_REVEILLE = phrase('تَسْتَيْقِظُ بَاكِرًا', 'tastayqiẓu bâkiran', 'se réveille tôt.')
const ELLE_PRIE = phrase('فَتَتَوَضَّأُ وَتُصَلِّي الْفَجْرَ', 'fa-tatawaḍḍaʾu wa-tuṣalli l-fajra', 'Alors elle fait ses ablutions, et elle fait la prière de l’aube.')
const ELLE_EST = phrase('إِنَّهَا تِلْمِيذَةٌ مُجْتَهِدَةٌ نَشِيطَةٌ', 'innahâ tilmîdhatun mujtahidatun nashîṭatun', 'C’est une élève appliquée, pleine d’énergie.')
const ELLE_APPREND = phrase('تَحْفَظُ دُرُوسَهَا وَتَقُومُ بِوَاجِبَاتِهَا', 'taḥfaẓu durûsahâ wa-taqûmu bi-wâjibâtihâ', 'Elle apprend ses leçons, et elle fait ses devoirs.')
const ELLE_AIDE = phrase('تُسَاعِدُ فَاطِمَةُ أُمَّهَا فِي الْبَيْتِ', 'tusâʿidu fâṭimatu ummahâ fi l-bayti', 'Fâṭima aide sa mère à la maison.')
const ELLE_CUISINE = phrase('فَتُنَظِّفُ وَتَغْسِلُ وَتَطْبُخُ مَعَهَا', 'fa-tunaẓẓifu wa-taghsilu wa-taṭbukhu maʿahâ', 'Alors elle nettoie, elle lave et elle cuisine avec elle.')
const ELLE_A_APPRIS = phrase('وَهَكَذَا تَعَلَّمَتْ فَاطِمَةُ مَا يُفِيدُهَا فِي الْمُسْتَقْبَلِ', 'wa-hâkadhâ taʿallamat fâṭimatu mâ yufîduhâ fi l-mustaqbali', 'Et c’est ainsi que Fâṭima a appris ce qui lui servira plus tard.')

// Le Coran, puis la fin
const RECIT = phrase('الْقَصَصِ', 'al-qaṣaṣi', 'le récit')
const MON_ONCLE = phrase('خَالِي', 'khâlî', 'mon oncle, le frère de ma mère')
const MA_MERE = phrase('أُمِّي', 'ummî', 'ma mère')

export default {
  cover: {
    image: 'corde',
    text: [
      'Dimanche matin. Yûsuf n’a pas fini de mettre ses chaussettes quand le téléphone vibre sur le bureau. C’est Karîm, et il fait court : « Elles sont sèches. » Dessous, il y a une photo. Sept feuilles pendent à une corde, un peu gondolées, avec de grandes auréoles d’eau.',
      'L’âne les a gardées toute la nuit. C’est Karîm qui le dit. Il les a même gardées de très près, surtout la dernière : il lui manque un coin.',
    ],
    letter: { text: 'Mes lunettes sont revenues. Elles sentent un peu la grenouille, mais j’y vois clair. Alors voici l’histoire que je vous dois : la journée d’un garçon qui s’appelle Rashîd, du matin jusqu’au soir. Karîm vous enverra une feuille à la fois, parce qu’on me l’a toujours racontée comme ça. Les mots sont de moi. Les dessins, non : ils sont plus vieux que moi. Et ne traduisez pas tout, s’il vous plaît. Une histoire, on entre dedans, et on avance.', from: 'Bilâl, avec ses lunettes' },
    after: [
      '« Enfin ! » La première feuille arrive : quatre dessins, quatre phrases. Yûsuf compte les mots qu’il n’a jamais vus. À six, il s’arrête. « Il me faut le dictionnaire ! » Le dictionnaire est sur l’étagère. Le chat des voisins aussi. Il dort dessus, de tout son poids.',
      'Laylâ n’essaie même pas de le réveiller. Elle prend un vieux carton et ses ciseaux, et elle découpe quatre clés. « Un mot qu’on ne connaît pas, c’est une porte fermée. Il y a quatre façons de l’ouvrir. Je t’en donne une par feuille. » « Et s’il en reste une fermée ? » « Alors tu passes devant, et tu continues. L’histoire n’attend pas. »',
    ],
    people: [
      { who: 'yusuf', name: 'Yûsuf', text: 'veut tout comprendre, tout de suite, un mot après l’autre. C’est bien le problème.' },
      { who: 'layla', name: 'Laylâ', text: 'a quatre clés, et ne les donne pas d’un coup.' },
      { who: 'bilal', name: 'Bilâl', text: 'a retrouvé ses lunettes. Il ne dit pas tout, et il le sait.' },
      { who: 'chat', name: 'Le chat', text: 'dort sur le dictionnaire, et compte y rester.' },
      { who: 'ane', name: 'L’âne', text: 'n’a mangé qu’un coin. Un tout petit coin.' },
      { who: 'rashid', name: 'Rashîd', text: 'a une longue journée devant lui. Toi aussi.' },
    ],
    goals: ['lire une vraie histoire de trente-trois phrases', 'ouvrir un mot inconnu sans dictionnaire', 'suivre le fil : alors, puis, après cela', 'comprendre une page sans tout traduire', 'écrire deux phrases sous la dictée'],
    path: [
      { kicker: 'une page', phrase: TITRE },
      { kicker: 'une dictée', phrase: AU_SOLEIL },
      { kicker: 'une clé', phrase: texte(CLE) },
    ],
  },

  before: {
    title: 'Une journée en six mots',
    text: [
      'Avant d’ouvrir la première feuille, Yûsuf fait ses comptes. « Une journée, c’est quoi ? On sort, on entre, on s’assoit, on mange. » « Tout ça, tu sais déjà le lire, dit Laylâ. Il ne te manque que ce qu’il y a entre les deux. »',
      'Voici six mots des autres portes. Ils sont tous dans l’histoire de Rashîd. Quelques-uns se sont déguisés, alors regarde-les bien.',
    ],
    words: [PARTIR, ENTRER, ASSIS, SORTIR, MANGER, ENTENDRE],
    notes: [
      {
        title: 'Un mot inconnu n’arrête pas une histoire',
        points: [
          'Lis ceci : « Le chat a sauté sur le guéridon, et la tasse est tombée. » Tu ne sais peut-être pas ce qu’est un guéridon. Pourtant, tu sais déjà qu’on y pose une tasse, et qu’un chat peut y monter.',
          'Tu fais cela en français depuis toujours. En arabe, c’est pareil : un mot te manque, et ceux d’à côté le tiennent.',
          'Personne ne connaît tous les mots d’une histoire du premier coup. Même Laylâ en a sauté un, ce matin. Elle ne dira pas lequel.',
        ],
      },
      {
        title: 'Tu tiens déjà deux fils',
        words: [
          { ...son(ET), fr: ET.fr },
          { ...son(PUIS), fr: PUIS.fr },
        ],
        points: ['À la porte 11, وَ et ثُمَّ attachaient une phrase à celle d’avant.', 'Il t’en manque quelques-uns. Ils arrivent, un par un. Quand tu vois un fil, tu sais déjà une chose : l’histoire avance.'],
      },
    ],
    pair: {
      title: 'Maintenant, ou tous les jours',
      phrase: ILS_JOUENT,
      text: 'Le petit يَـ de devant, tu l’as vu à la porte 5 avec يَكْتُبُ, puis à la porte 8 avec cette phrase. Il dit « il », et il dit que cela se passe maintenant. Ou bien tous les jours : l’arabe n’a qu’une forme pour les deux, et c’est l’histoire qui décide. Ce matin, chez Rashîd, il y en a presque à chaque ligne.',
    },
    practice: {
      kind: 'choix',
      title: 'Avant la première feuille',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Que s’est-il passé ?', ...son(SORTIR), choices: [ENTRER, SORTIR, ASSIS], answer: 1, explain: '*kharaja*, il est sorti. Garde ses trois lettres en tête : خ, ر, ج.' },
        { ask: 'Et ici ?', ...son(ENTENDRE), choices: [ENTENDRE, MANGER, PARTIR], answer: 0, explain: '*samiʿa*, il a entendu. Dans l’histoire, il entend quelque chose le soir.' },
        { ask: 'Deux choses, l’une après l’autre. Lesquelles ?', ...son(BOIRE_DORMIR), choices: [MANGER_BOIRE, RIRE_PLEURER, BOIRE_DORMIR], answer: 2, explain: 'ثُمَّ, puis : il a bu, puis il s’est endormi. L’image de droite vient toujours la première.' },
        { ask: '« Il joue » : quelle case ?', choices: [son(A_JOUE), son(JOUE)], answer: 1, hint: 'Cherche le petit يَـ, tout au début du mot.', explain: '*yalʿabu*, il joue. لَعِبَ, c’est « il a joué ».' },
        { ask: 'Laylâ en découpe quatre. Qu’est-ce que c’est ?', ...son(CLE), choices: [PORTE, LIVRE, CLE], answer: 2, explain: '*miftâḥun*, une clé. C’est le mot de cette porte.' },
      ],
    },
    start: 'Voici la corde. Sept feuilles, et on n’en voit que le dos. On commence par la droite, comme toujours.',
  },

  letters: [
    {
      moment: ['jour11', 'jour12', 'jour13', 'jour14'],
      key: 'image',
      tab: '1',
      called: 'Feuille 1',
      kicker: 'Feuille 1 sur 7',
      title: 'Avant le soleil',
      text: [
        'Quatre dessins se suivent en haut de la feuille. Yûsuf se penche. « Il fait jour, la lune se lève, et il va se coucher. C’est court, comme journée. » Laylâ lui prend la tête à deux mains et la tourne vers la droite. « On commence ici. Les dessins se lisent comme les mots. »',
        'Il repart du bon côté, et la première phrase passe toute seule. À la deuxième, il s’arrête net. يَسْتَيْقِظُ. Il essaie *yastay*, il recommence, il se tourne vers l’étagère. Le chat ouvre un œil, puis le referme.',
        '« Laisse-le dormir. » Laylâ pose un carton devant lui. Dessus, elle a dessiné un œil. « Ta première clé. Avant de chercher un mot, regarde l’image. Quelqu’un l’a faite pour ça. »',
      ],
      mouth: 'فَيَتَوَضَّأُ a six syllabes : *fa-ya-ta-waḍ-ḍa-ʾu*. Compte-les sur tes doigts, puis dis-les d’un trait. Le ض est double, alors tiens-le un peu.',
      pairs: { kicker: 'Avant de lire', title: 'Six mots à connaître', text: 'Ceux-là, personne ne peut les deviner. Lis-les, touche-les, puis passe à la feuille. Les autres mots nouveaux t’y attendent.' },
      words: [RASHID, ELEVE, POLI, AVANT, ABLUTIONS, PRIER],
      sheet: { title: 'La première feuille', text: 'Lis une phrase à voix haute, puis touche-la : tu l’entends, et son dessin s’éclaire. Ses mots se détachent alors, et chacun se touche. Le sens de la phrase vient en dernier, si tu le demandes.' },
      lines: [
        ligne(0, EST_POLI, '،', seul(RASHID), seul(ELEVE), seul(POLI, 'poli')),
        ligne(1, SE_REVEILLE, '،', un('يَسْتَيْقِظُ', 'il se réveille'), seul(AVANT), un('شُرُوقِ', 'le lever'), un('الشَّمْسِ', 'du soleil', SOLEIL)),
        ligne(2, PRIE, '،', fil('فَ', un('فَيَتَوَضَّأُ', 'alors il fait ses ablutions', ABLUTIONS)), fil('وَ', un('وَيُصَلِّي', 'et il prie', PRIER))),
        ligne(3, RECITE, '.', fil('ثُمَّ', seul(PUIS)), un('يَتْلُو', 'il récite'), un('نَصِيبًا', 'une part'), seul(DE), un('الْقُرْآنِ', 'le Coran', CORAN), un('الْكَرِيمِ', 'noble', NOBLE)),
      ],
      locks: {
        kicker: 'La première clé',
        title: 'L’œil',
        text: ['Regarde le dessin avant le mot. Où est la lune ? Où est la couverture ? Où sont ses pieds ? Puis reviens lire la phrase.'],
        items: [
          {
            line: 1,
            word: 0,
            clues: { image: { text: 'La lune est encore là. La couverture est repoussée, et un pied est déjà sur le tapis. Il va vers son lit, ou il le quitte ?', hear: [entendu(SE_REVEILLE)] } },
            ask: 'يَسْتَيْقِظُ : que fait Rashîd ?',
            choices: [
              { label: 'Il s’endort', ...son(DORMIR) },
              { label: 'Il se réveille', ...son(SE_REVEILLE) },
              { label: 'Il mange', ...son(MANGER) },
            ],
            answer: 1,
            explain: 'Il se réveille. Tu viens d’apprendre un mot tout seul, et le chat n’a pas bougé.',
          },
        ],
      },
      notes: [
        {
          title: 'Alors',
          words: [{ ...son(ALORS), fr: ALORS.fr }],
          points: [
            'فَـ se colle au mot suivant, comme وَ. Il dit que la suite arrive aussitôt : Rashîd ouvre les yeux, alors il se lève et se prépare à prier.',
            'Avec ثُمَّ, un peu de temps a passé. Avec فَـ, une chose en entraîne une autre.',
            'Sur la feuille, tous ces petits mots sont en rouge, comme la laine du chat à la porte 11.',
          ],
        },
        {
          title: 'La première prière du jour',
          points: [
            'Avant de prier, on se lave le visage et les bras, on passe de l’eau sur sa tête, et on se lave les pieds. Ce sont les ablutions.',
            'La première prière se fait entre l’aube et le lever du soleil. Voilà pourquoi Rashîd se lève si tôt.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Qu’est-ce que tu as compris ?',
        intro: 'Relis la phrase, puis touche.',
        rounds: [
          { ask: 'Comment est Rashîd ?', ...son(EST_POLI), choices: [GRAND, POLI, FROID], answer: 1, explain: '*muhadhdhabun*, poli. Il va le rester toute la journée.' },
          { ask: 'Avant quoi se réveille-t-il ?', ...son(SE_REVEILLE), choices: [CLOCHE, COQ, SOLEIL], answer: 2, explain: '*shurûqi sh-shamsi*, le lever du soleil. Même le coq dort encore.' },
          { ask: 'Que fait-il d’abord ?', ...son(PRIE), choices: [ABLUTIONS, PRIER, DORMIR], answer: 0, explain: 'Les ablutions, puis la prière. Les mots suivent l’ordre des choses.' },
          { ask: 'Que récite-t-il ?', ...son(RECITE), choices: [{ label: 'une lettre', ...son(COURRIER) }, { label: 'une part du Coran', ...son(RECITE) }, { label: 'sa leçon', ...son(LECON) }], answer: 1, explain: '*naṣîban*, une part : pas le livre entier, un passage.' },
          { ask: '« Alors » : quelle case ?', choices: [son(ET), son(ALORS), son(PUIS)], answer: 1, explain: 'فَ, alors. وَ, c’est « et », et ثُمَّ, « puis ».' },
        ],
      },
      reward: { text: 'Une feuille de lue, et le dictionnaire est toujours sous le chat.', after: 'Le téléphone vibre. La deuxième feuille arrive, et Yûsuf approche le nez de l’écran. « Ça sent le pain. » « Tu ne peux pas sentir une photo », dit Laylâ. « Celle-là, si. »' },
    },

    {
      moment: ['jour21', 'jour22', 'jour23', 'jour24'],
      key: 'dedans',
      tab: '2',
      called: 'Feuille 2',
      kicker: 'Feuille 2 sur 7',
      title: 'Le ballon',
      text: [
        'Du pain, des olives, un verre de lait. Yûsuf descend à la cuisine et remonte avec une tartine. On lit mieux, paraît-il.',
        'Mais ce n’est pas le pain qu’il regarde. Dans le dernier dessin, au milieu du chemin, il y a un ballon. Tout seul. « Il va jouer, dit Yûsuf la bouche pleine. C’est sûr. Moi, je jouerais. » « Lis », dit Laylâ.',
        'Et elle pose la deuxième clé à côté des miettes. Dessus, il y a une noix. « Un mot inconnu en cache souvent un autre, que tu connais. Casse la coquille, et regarde dedans. »',
      ],
      mouth: 'dans لِلذَّهَابِ, l’œil voit deux ل de suite, et la bouche n’en dit qu’un : *li-dh-dhahâbi*. Le ذ, lui, est double. Garde le bout de la langue entre les dents, le temps de compter deux.',
      pairs: { kicker: 'Avant de lire', title: 'Cinq mots à connaître', text: 'Le premier est un fil. Il tient en deux mots, et il ouvre la feuille.' },
      words: [APRES_CELA, DEJEUNER, SE_PREPARER, ENERGIE, EN_RETARD],
      sheet: { title: 'La deuxième feuille', text: 'Lis les cinq phrases d’affilée, sans t’arrêter. Puis reviens toucher celles qui te résistent.' },
      lines: [
        ligne(0, DEJEUNE, '', fil('بَعْدَ ذَلِكَ', seul(APRES_CELA)), un('يَتَنَاوَلُ', 'il prend'), un('الْفُطُورَ', 'le petit déjeuner', DEJEUNER)),
        ligne(1, LES_DENTS, '،', fil('وَ', un('وَيُنَظِّفُ', 'et il nettoie')), un('أَسْنَانَهُ', 'ses dents')),
        ligne(2, SE_PREPARE, '.', fil('ثُمَّ', seul(PUIS)), seul(SE_PREPARER), un('لِلذَّهَابِ', 'à partir', PARTIR), seul(A, 'à, vers'), un('الْمَدْرَسَةِ', 'l’école', ECOLE), un('نَشِيطًا', 'plein d’énergie', ENERGIE), un('فَرِحًا', 'joyeux')),
        ligne(3, NE_JOUE_PAS, '', seul(NON, 'ne… pas'), seul(JOUE), seul(DANS, 'dans, en'), un('الطَّرِيقِ', 'le chemin', CHEMIN)),
        ligne(3, A_L_HEURE, '.', fil('وَ', un('وَلَا', 'et ne… pas', NON)), seul(EN_RETARD), un('عَنِ', 'par rapport à'), un('الْمِيعَادِ', 'l’heure prévue')),
      ],
      locks: {
        kicker: 'La deuxième clé',
        title: 'La noix',
        text: ['Un mot long est souvent un mot court avec un manteau. Devant, il y a un لِـ, un الْـ ou un يَـ. Derrière, il y a parfois un petit bout qui dit « son » ou « sa ». Enlève le manteau, et regarde ce qui reste.'],
        items: [
          {
            line: 2,
            word: 2,
            clues: {
              image: { text: 'Le cartable est sur son dos, les chaussures sont lacées, et la porte est ouverte.', hear: [entendu(SE_PREPARE)] },
              dedans: { text: 'Enlève لِلـ, puis le long « â ». Il reste trois lettres : ذ, هـ, ب. Tu les as lues juste avant la première feuille.', hear: [entendu(PARTIR)] },
            },
            ask: 'لِلذَّهَابِ : à quoi se prépare-t-il ?',
            choices: [
              { label: 'à manger', ...son(MANGER) },
              { label: 'à dormir', ...son(DORMIR) },
              { label: 'à partir', ...son(PARTIR) },
            ],
            answer: 2,
            explain: 'À partir. ذَهَبَ, il est parti. ذَهَابٌ, le départ. Et لِلـ, devant, veut dire « pour le ».',
          },
        ],
      },
      notes: [
        {
          title: 'Après cela',
          words: [{ ...son(APRES_CELA), fr: APRES_CELA.fr }],
          points: [
            'بَعْدَ, après. ذَلِكَ, cela. À eux deux, ils ferment un moment et ouvrent le suivant.',
            'Dans ذَلِكَ, on entend un « â » que personne n’a écrit : *dhâlika*. C’est la même habitude que dans هَذَا, à la porte 9.',
          ],
        },
        {
          title: 'Il ne le fait pas',
          words: [
            { ...son(JOUE), fr: JOUE.fr },
            { ...son(NON), fr: NON.fr },
          ],
          points: ['Pose لَا devant un verbe, et il ne se passe plus rien : لَا يَلْعَبُ, il ne joue pas.', 'لَا tout seul veut dire « non ». C’est le même mot.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Alors, ce ballon ?',
        intro: 'Relis la phrase, puis touche.',
        rounds: [
          { ask: 'Que prend-il ?', ...son(DEJEUNE), choices: [DEJEUNER, THE, POMME], answer: 0, explain: '*al-fuṭûra*, le petit déjeuner.' },
          { ask: 'Que nettoie-t-il ensuite ?', ...son(LES_DENTS), choices: [{ label: 'ses oreilles', ...son(OREILLE) }, { label: 'ses mains', ...son(MAIN) }, { label: 'ses dents', ...son(LES_DENTS) }], answer: 2, hint: 'Regarde ce qu’il tient, dans le dessin.', explain: '*asnânahu*, ses dents. Le ـهُ du bout dit « à lui ».' },
          { ask: 'Où va-t-il ?', ...son(SE_PREPARE), choices: [JARDIN, ECOLE, MOSQUEE], answer: 1, explain: 'إِلَى الْمَدْرَسَةِ, à l’école. Et il y va de bon cœur : فَرِحًا, joyeux.' },
          { ask: 'Et le ballon ?', ...son(NE_JOUE_PAS), choices: [{ label: 'Il joue avec', ...son(JOUE) }, { label: 'Il le laisse là', ...son(NE_JOUE_PAS) }, { label: 'Il le mange', ...son(MANGER) }], answer: 1, explain: '*lâ yalʿabu*, il ne joue pas. Yûsuf n’en revient pas.' },
          { ask: 'Arrive-t-il en retard ?', ...son(A_L_HEURE), choices: [{ label: 'Oui', ...son(EN_RETARD) }, { label: 'Non', ...son(NON) }], answer: 1, explain: 'وَلَا, et il ne le fait pas non plus. Il est à l’heure.' },
        ],
      },
      reward: { text: 'Deux feuilles, neuf phrases, et deux clés dans la poche.', after: 'Yûsuf regarde le ballon encore une fois. « Il l’a laissé là. Moi, je n’aurais pas pu. » Au bout du chemin, il y a une grille. Et derrière la grille, une cloche se met à sonner.' },
    },

    {
      moment: ['jour31', 'jour32', 'jour33'],
      key: 'suite',
      tab: '3',
      called: 'Feuille 3',
      kicker: 'Feuille 3 sur 7',
      title: 'Derrière la grille',
      text: [
        'Des bancs, un tableau, une craie. Yûsuf soupire. « On est dimanche, et on se retrouve quand même à l’école. » « Dans celle de Rashîd, dit Laylâ. Regarde plutôt le premier mot. Il manque quelque chose. »',
        'Yûsuf cherche le petit يَـ, celui de tous les matins. Il n’y est plus. « Aux deux premières feuilles, c’était tous les jours, dit Laylâ. Maintenant, c’est arrivé une fois, ce jour-là. L’histoire commence pour de bon. »',
        'La troisième clé porte une flèche. Elle pointe vers la gauche, parce que c’est par là qu’on avance. « Pour celle-là, il faut un peu de courage. Quand un mot te résiste, tu ne t’arrêtes pas. Tu vas jusqu’au point. Souvent, c’est la suite qui l’ouvre. »',
      ],
      mouth: 'dans فَانْتَبَهَ, l’alif est écrit, et personne ne le dit : *fa-ntabaha*, d’un seul souffle. C’est un des ponts de la porte 10, caché dans un mot.',
      pairs: { kicker: 'Avant de lire', title: 'Quatre mots à connaître', text: 'Un lieu, une personne, et deux choses qui se passent dans la tête.' },
      words: [CLASSE, MAITRE, ATTENTION, COMPRENDRE],
      sheet: { title: 'La troisième feuille', text: 'Trois phrases seulement, mais plus longues. Prends ton souffle avant de commencer, pas au milieu.' },
      lines: [
        ligne(0, EN_CLASSE, '.', seul(ENTRER, 'est entré'), seul(RASHID), seul(DANS), un('الْفَصْلِ', 'la classe', CLASSE), seul(AVEC), un('أَصْدِقَائِهِ', 'ses amis', AMI), fil('وَ', un('وَجَلَسَ', 'et il s’est assis', ASSIS))),
        ligne(1, EXPLIQUE, '،', un('أَخَذَ', 's’est mis à'), un('الْمُعَلِّمُ', 'le maître', MAITRE), un('يَشْرَحُ', 'expliquer'), un('دَرْسًا', 'une leçon', LECON), un('جَدِيدًا', 'nouvelle', NEUF)),
        ligne(2, A_COMPRIS, '.', fil('فَ', un('فَانْتَبَهَ', 'alors a fait attention', ATTENTION)), seul(RASHID), fil('وَ', un('وَفَهِمَ', 'et il a compris', COMPRENDRE)), seul(CE, 'cette'), un('الدَّرْسَ', 'leçon', LECON)),
      ],
      locks: {
        kicker: 'La troisième clé',
        title: 'La flèche',
        text: ['Devant un mot fermé, ne reste pas planté là. Continue jusqu’au bout de la phrase, puis demande-toi ce qui pourrait bien tenir dans le trou.'],
        items: [
          {
            line: 1,
            word: 2,
            clues: {
              image: { text: 'Il est debout devant le tableau, la craie à la main. Il parle, et les autres écoutent.', hear: [entendu(EXPLIQUE)] },
              dedans: { text: 'Enlève le يَـ. Il reste ش, ر, ح. Rien que tu connaisses. Cela arrive : range la noix, et prends une autre clé.', hear: [entendu(EXPLIQUE)] },
              suite: { text: 'Après lui viennent دَرْسًا جَدِيدًا : une leçon, toute neuve. Que peut bien faire un maître avec une leçon toute neuve ?', hear: [entendu(LECON), entendu(NEUF)] },
            },
            ask: 'يَشْرَحُ : que fait le maître avec sa leçon ?',
            choices: [
              { label: 'Il l’explique', ...son(EXPLIQUE) },
              { label: 'Il la mange', ...son(MANGER) },
              { label: 'Il joue avec', ...son(A_JOUE) },
            ],
            answer: 0,
            explain: 'Il l’explique. Manger une leçon, un seul élève sait le faire, et il a quatre pattes.',
          },
        ],
      },
      notes: [
        {
          title: 'Ce jour-là',
          words: [
            { ...son(JOUE), fr: JOUE.fr },
            { ...son(A_JOUE), fr: A_JOUE.fr },
          ],
          points: [
            'Avec يَـ devant, c’est tous les jours. Sans lui, c’est arrivé une fois, et c’est fini : دَخَلَ, جَلَسَ, فَهِمَ.',
            'Quand une histoire passe de l’un à l’autre, ouvre l’œil. D’habitude, elle raconte ce qui se répète. Et soudain, il se passe quelque chose.',
            'يَشْرَحُ a gardé le sien, parce qu’une explication dure un moment : le maître s’est mis à expliquer.',
          ],
        },
        {
          title: 'Un faux fil',
          words: [{ ...son(COMPRENDRE), fr: COMPRENDRE.fr }],
          points: ['Un فَ au début d’un mot ne veut pas toujours dire « alors ». Dans فَهِمَ et فَصْلٌ, il fait partie du mot. C’était déjà le cas de فَرِحًا, à la feuille 2.', 'Pour savoir, enlève-le. Si ce qui reste est un mot, c’était un fil : يَتَوَضَّأُ tient debout tout seul. Sinon, remets-le vite à sa place.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Au tableau',
        intro: 'Relis la phrase, puis touche.',
        rounds: [
          { ask: 'Avec qui est-il entré ?', ...son(EN_CLASSE), choices: [MERE, AMI, CHAT], answer: 1, explain: 'مَعَ أَصْدِقَائِهِ, avec ses amis. Dedans, tu retrouves صَدِيقٌ.' },
          { ask: 'Et une fois entré ?', ...son(EN_CLASSE), choices: [ASSIS, COURIR, SORTIR], answer: 0, explain: '*wa-jalasa*, et il s’est assis.' },
          { ask: 'Comment est la leçon ?', ...son(EXPLIQUE), choices: [FROID, GRAND, NEUF], answer: 2, explain: '*jadîdan*, nouvelle. جَدِيدٌ, neuf, se met après ce qu’il décrit.' },
          { ask: 'Et Rashîd ?', ...son(A_COMPRIS), choices: [DORMIR, COMPRENDRE, PLEURER], answer: 1, explain: '*wa-fahima*, et il a compris. Il avait d’abord fait attention.' },
          { ask: 'Dans quelle case le فَ veut-il dire « alors » ?', choices: [son(COMPRENDRE), son(CLASSE), son(PRIE)], answer: 2, hint: 'Enlève-le, et regarde si le reste tient debout.', explain: 'فَيَتَوَضَّأُ : enlève le فَـ, il reste يَتَوَضَّأُ, un mot entier.' },
        ],
      },
      reward: { text: 'Trois feuilles, douze phrases. On est au milieu de la matinée.', after: 'Yûsuf a levé la main, lui aussi, sans s’en rendre compte. Laylâ la lui baisse. « Et maintenant ? » Sur la feuille suivante, le maître pose sa craie, et il marche vers la porte.' },
    },

    {
      moment: ['jour41', 'jour42', 'jour43', 'jour44'],
      key: 'retour',
      tab: '4',
      called: 'Feuille 4',
      kicker: 'Feuille 4 sur 7',
      title: 'La main sur la porte',
      text: [
        'Deux dessins après la craie, le maître a la main sur la poignée. « Il s’en va ? » demande Yûsuf. « Ou il ferme à clé, dit Laylâ. C’est toi qui lis. »',
        'Yûsuf lit. Il arrive à أَذِنَ, et là, plus rien. Il essaie la première clé, puis la deuxième, puis la troisième. « Aucune ne tourne ! » « C’est qu’il en faut une quatrième. »',
        'Celle-là a une flèche aussi, mais qui fait demi-tour. « Laisse ton mot, et lis la phrase d’après. Ensuite, reviens. Quelquefois, la porte s’est ouverte pendant que tu avais le dos tourné. »',
      ],
      mouth: 'فَخَرَجُوا finit par un alif que personne ne dit : *fa-kharajû*. Il est là pour l’œil. Derrière le « û » qui veut dire « ils », au bout d’un verbe, on l’écrit toujours.',
      pairs: { kicker: 'Avant de lire', title: 'Cinq mots à connaître', text: 'Deux verbes, et trois mots que tous les maîtres aiment beaucoup.' },
      words: [FINIR, RAPPELER, DEVOIRS, ORDRE, CALME],
      sheet: { title: 'La quatrième feuille', text: 'Les deux premières lignes ne font qu’une phrase. À la fin de la première, laisse ta voix en l’air, et descends.' },
      lines: [
        ligne(0, A_FINI, '', fil('بَعْدَمَا', un('بَعْدَمَا', 'après que')), seul(FINIR, 'a fini'), un('الْأُسْتَاذُ', 'le maître'), un('شَرْحَهُ', 'son explication')),
        ligne(1, RAPPELLE, '،', seul(RAPPELER), un('التَّلَامِيذَ', 'aux élèves', ELEVE), un('بِوَاجِبَاتِهِمْ', 'leurs devoirs', DEVOIRS)),
        ligne(2, PERMET, '،', fil('ثُمَّ', seul(PUIS)), un('أَذِنَ', 'il a permis'), un('لَهُمْ', 'à eux, leur'), un('بِالْخُرُوجِ', 'de sortir', SORTIR)),
        ligne(3, SONT_SORTIS, '.', fil('فَ', un('فَخَرَجُوا', 'alors ils sont sortis', SORTIR)), un('بِنِظَامٍ', 'en ordre', ORDRE), fil('وَ', un('وَهُدُوءٍ', 'et dans le calme', CALME))),
      ],
      locks: {
        kicker: 'La quatrième clé',
        title: 'Le demi-tour',
        text: ['Passe devant le mot, lis la phrase d’après, et reviens. Le mot n’a pas bougé. Toi, tu en sais un peu plus.'],
        items: [
          {
            line: 2,
            word: 1,
            clues: {
              image: { text: 'Une main sur la poignée, l’autre qui montre dehors. Il ouvre, ou il interdit ? Le dessin ne le dit pas.', hear: [entendu(PERMET)] },
              dedans: { text: 'أُذُنٌ, une oreille ! Ce sont les trois mêmes lettres. Mais le maître ne donne pas d’oreille à ses élèves. La clé entre, et elle ne tourne pas.', hear: [entendu(OREILLE)] },
              suite: { text: 'بِالْخُرُوجِ : dedans, il y a خَرَجَ. Il est donc question de sortir. Reste à savoir s’il veut bien.', hear: [entendu(SORTIR)] },
              retour: { text: 'La phrase d’après commence par فَخَرَجُوا : alors, ils sont sortis. Maintenant, reviens. Que venait de faire le maître ?', hear: [entendu(SONT_SORTIS), entendu(PERMET)] },
            },
            ask: 'أَذِنَ : et le maître ?',
            choices: [
              { label: 'Il a dit non', ...son(NON) },
              { label: 'Il a tendu l’oreille', ...son(OREILLE) },
              { label: 'Il a permis', ...son(PERMET) },
            ],
            answer: 2,
            explain: 'Il a permis. S’ils sont sortis aussitôt, et dans le calme, c’est qu’il était d’accord.',
          },
        ],
      },
      notes: [
        {
          title: 'Deux noms, un seul maître',
          words: [
            { ...son(MAITRE), fr: MAITRE.fr },
            { ...son(PROF), fr: PROF.fr },
          ],
          points: [
            'À la feuille 3, c’était الْمُعَلِّمُ. Ici, c’est الْأُسْتَاذُ. Un autre nom, et toujours le même homme : regarde sa barbe, regarde sa craie.',
            'Avec مُدَرِّسٌ, de la porte 4, cela fait trois mots pour lui. Quand un nom change et que le dessin ne change pas, l’histoire parle sans doute de la même personne.',
          ],
        },
        {
          title: 'Une ligne qui attend',
          points: [
            'بَعْدَمَا, c’est بَعْدَ, après, avec un petit مَا collé derrière : après que. La ligne finit, la phrase non.',
            'التَّلَامِيذَ, ce sont les élèves. Les lettres de تِلْمِيذٌ sont toutes là. Un alif s’est glissé au milieu, et ils sont devenus plusieurs.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'La cloche a sonné',
        intro: 'Relis la phrase, puis touche.',
        rounds: [
          { ask: 'Qu’a-t-il rappelé aux élèves ?', ...son(RAPPELLE), choices: [CLOCHE, DEVOIRS, BALLON], answer: 1, explain: '*bi-wâjibâtihim*, leurs devoirs. Au deuxième rang, quelqu’un a soupiré.' },
          { ask: 'Qui est الْأُسْتَاذُ ?', ...son(A_FINI), choices: [MAITRE, ELEVE, RASHID], answer: 0, explain: 'Le maître, celui de la feuille d’avant. Un seul homme, deux noms.' },
          { ask: 'Qu’ont fait les élèves ?', ...son(SONT_SORTIS), choices: [DORMIR, RIRE, SORTIR], answer: 2, explain: '*fa-kharajû*, alors ils sont sortis.' },
          { ask: 'Et comment ?', ...son(SONT_SORTIS), choices: [COURIR, ORDRE, PLEURER], answer: 1, explain: 'بِنِظَامٍ وَهُدُوءٍ, en ordre et dans le calme. Jusqu’à la grille, en tout cas.' },
          { ask: 'Quelle phrase vient en premier ?', choices: [son(SONT_SORTIS), son(A_FINI), son(PERMET)], answer: 1, hint: 'Cherche le fil qui annonce une suite.', explain: 'بَعْدَمَا d’abord : il finit. ثُمَّ, puis il permet. فَـ, alors ils sortent.' },
        ],
      },
      reward: { text: 'Quatre feuilles, et tes quatre clés.', after: 'Laylâ aligne les cartons sur le bureau. « À partir de maintenant, c’est toi qui choisis. » Elle sort de la chambre. La porte se rouvre aussitôt. « Et tu ne les perds pas. »' },
    },

    {
      moment: ['jour51', 'jour52', 'jour53', 'jour54'],
      tab: '5',
      called: 'Feuille 5',
      kicker: 'Feuille 5 sur 7',
      title: 'Presque tout seul',
      text: [
        'Laylâ écrit un mot sur un bout de papier, et le pose devant Yûsuf. Il attend la suite. « C’est tout ? » « C’est tout. Les autres, tu les as déjà. Ou bien tu as une clé. »',
        'Yûsuf ouvre ses quatre cartons en éventail, comme un jeu de cartes, et il regarde le premier dessin. « Le ballon ! » Il n’est plus sur le chemin. Il est sous un bras.',
        'Le texte n’en parle pas du tout. Les dessins racontent leur petite histoire à eux, juste à côté des mots. Garde cela dans un coin de ta tête.',
      ],
      mouth: 'dans مِنَ الْمَدْرَسَةِ, l’alif se tait et les deux mots se donnent la main : *mina l-madrasati*. Un seul souffle, comme sur les ponts de la porte 10.',
      pairs: { kicker: 'Avant de lire', title: 'Un seul mot', text: 'Le ت du bout dit « elle ». Qui est-ce ? Cherche dans les dessins.' },
      words: [SERVIR],
      sheet: { title: 'La cinquième feuille', text: 'Essaie d’abord sans rien toucher. Lis les quatre phrases, et raconte-toi ce qui se passe. Ensuite, vérifie.' },
      lines: [
        ligne(0, EST_RENTRE, '', seul(REVENIR, 'est rentré'), seul(RASHID), seul(DE), un('الْمَدْرَسَةِ', 'l’école', ECOLE)),
        ligne(1, A_SALUE, '،', fil('فَ', un('فَسَلَّمَ', 'alors il a salué', PAIX)), seul(SUR, 'sur. Le français s’en passe ici.'), un('أُمِّهِ', 'sa mère', MERE)),
        ligne(2, LES_MAINS, '،', fil('وَ', un('وَغَسَلَ', 'et il a lavé')), un('يَدَيْهِ', 'ses deux mains', MAIN)),
        ligne(3, A_MANGE, '.', fil('فَ', un('فَأَكَلَ', 'alors il a mangé', MANGER)), seul(CE_QUE), seul(SERVIR), un('لَهُ', 'à lui, lui'), seul(DE), un('الْأَكْلِ', 'la nourriture', MANGER)),
      ],
      locks: {
        kicker: 'Les quatre clés',
        title: 'À toi de choisir',
        text: ['Trois mots sont fermés. Prends la clé que tu veux. Une clé qui ne tourne pas n’abîme rien : on en essaie une autre.'],
        items: [
          {
            line: 1,
            word: 0,
            clues: {
              image: { text: 'Il est sur le pas de la porte, une main sur le cœur. Sa mère lève les yeux, et elle sourit.', hear: [entendu(A_SALUE)] },
              dedans: { text: 'Enlève le فَـ. Il reste س, ل, م, comme dans سَلَامٌ, la paix. Que dit-on à quelqu’un quand on entre chez lui ?', hear: [entendu(PAIX)] },
              suite: { text: 'أُمِّهِ : il y a quelqu’un devant lui, et c’est sa mère. Que fait-on, quand on la retrouve ?', hear: [entendu(MERE)] },
              retour: { text: 'La phrase d’après parle de ses mains. Pour ce mot-ci, le demi-tour ne sert à rien.', hear: [entendu(LES_MAINS)] },
            },
            ask: 'فَسَلَّمَ : alors, qu’a-t-il fait ?',
            choices: [
              { label: 'Il a salué', ...son(A_SALUE) },
              { label: 'Il s’est sauvé', ...son(COURIR) },
              { label: 'Il s’est tu', ...son(SE_TAIRE) },
            ],
            answer: 0,
            explain: 'Il a salué sa mère. سَلَّمَ, c’est dire *salâm* à quelqu’un. Le mot était dedans depuis le début.',
          },
          {
            line: 2,
            word: 0,
            clues: {
              image: { text: 'De l’eau, de la mousse, et un savon qui essaie de partir.', hear: [entendu(LES_MAINS)] },
              dedans: { text: 'Enlève le وَ. Il reste غ, س, ل. Elles ne te disent rien ? C’est normal. La noix est vide, cette fois.', hear: [entendu(LES_MAINS)] },
              suite: { text: 'يَدَيْهِ : tu y retrouves يَدٌ, une main. Ici, il y en a deux, en un seul mot.', hear: [entendu(MAIN)] },
              retour: { text: 'La phrase d’après, c’est فَأَكَلَ : alors il a mangé. Que fait-on à ses mains, juste avant ?', hear: [entendu(A_MANGE), entendu(LES_MAINS)] },
            },
            ask: 'وَغَسَلَ : et ses mains, qu’en a-t-il fait ?',
            choices: [
              { label: 'Il les a dessinées', ...son(A_DESSINE) },
              { label: 'Il les a lavées', ...son(LES_MAINS) },
              { label: 'Il les a oubliées à l’école', ...son(ECOLE) },
            ],
            answer: 1,
            explain: 'Il les a lavées. Deux clés tournaient aussi bien l’une que l’autre : l’image, et le demi-tour.',
          },
          {
            line: 3,
            word: 5,
            clues: {
              image: { text: 'Une assiette pleine, de la vapeur, et une cuillère qui attend.', hear: [entendu(A_MANGE)] },
              dedans: { text: 'Enlève الْـ. Il reste أ, ك, ل. Remonte au début de la phrase : elles y sont déjà.', hear: [entendu(MANGER)] },
              suite: { text: 'Il est tout au bout. Il n’y a pas de suite, et cette clé tourne dans le vide.', hear: [entendu(A_MANGE)] },
              retour: { text: 'Après lui, la feuille est finie. Mais relis la phrase depuis son début.', hear: [entendu(A_MANGE)] },
            },
            ask: 'الْأَكْلِ : que lui a-t-elle servi ?',
            choices: [
              { label: 'un livre', ...son(LIVRE) },
              { label: 'une leçon', ...son(LECON) },
              { label: 'de quoi manger', ...son(MANGER) },
            ],
            answer: 2,
            explain: 'De quoi manger. أَكَلَ, il a mangé, et الْأَكْلُ, ce qu’on mange. Le même mot, deux fois dans la même phrase.',
          },
        ],
      },
      notes: [
        {
          title: 'À qui sont ces mains ?',
          words: [
            { ...son(MERE), fr: MERE.fr },
            { ...son(MAIN), fr: MAIN.fr },
          ],
          points: ['Dans أُمِّهِ et يَدَيْهِ, le petit ـهِ du bout remonte jusqu’à Rashîd : sa mère, ses mains. C’est le fil du milieu, à la porte 11.', 'Dans قَدَّمَتْ, le ت du bout remonte jusqu’à sa mère. Un seul petit signe, et tu sais qui sert et qui mange.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Rentré à la maison',
        intro: 'Relis la phrase, puis touche.',
        rounds: [
          { ask: 'D’où revient-il ?', ...son(EST_RENTRE), choices: [ECOLE, MOSQUEE, JARDIN], answer: 0, explain: 'مِنَ الْمَدْرَسَةِ, de l’école. Ce matin, c’était إِلَى, « à ». Maintenant, c’est مِنَ, « de ».' },
          { ask: 'Qui a-t-il salué ?', ...son(A_SALUE), choices: [AMI, MAITRE, MERE], answer: 2, explain: '*ummihi*, sa mère.' },
          { ask: 'Qu’a-t-il lavé ?', ...son(LES_MAINS), choices: [OEIL, MAIN, POMME], answer: 1, explain: '*yadayhi*, ses deux mains.' },
          { ask: 'Qui lui a servi à manger ?', ...son(A_MANGE), choices: [MERE, RASHID, AMI], answer: 0, hint: 'Regarde la dernière lettre de قَدَّمَتْ.', explain: 'Le ت dit « elle ». Dans cette maison, à cette heure-là, c’est sa mère.' },
          { ask: 'Que s’est-il passé juste avant qu’il mange ?', choices: [son(EST_RENTRE), son(A_SALUE), son(LES_MAINS)], answer: 2, explain: 'وَغَسَلَ يَدَيْهِ : il s’est lavé les mains.' },
        ],
      },
      reward: { text: 'Cinq feuilles, vingt phrases. Et cette fois, un seul mot t’était donné.', after: 'L’assiette est vide. Derrière la fenêtre du dessin, le soleil a commencé à descendre. « Et ses devoirs ? » demande Yûsuf. Laylâ le regarde d’un drôle d’air. « Et les tiens ? »' },
    },

    {
      moment: ['jour61', 'jour62', 'jour63', 'jour64'],
      tab: '6',
      called: 'Feuille 6',
      kicker: 'Feuille 6 sur 7',
      title: 'Une assiette de plus',
      text: [
        'Maintenant, avant de lire, Yûsuf fait le tour des dessins. C’est devenu une habitude. Et comme il a toujours faim, il compte les assiettes du dernier. Un père, une mère, Rashîd : trois. Il y en a quatre.',
        '« C’est qui, elle ? » À côté de la mère, une fille a une longue natte et un crayon sur l’oreille. Personne ne l’a présentée. Laylâ ne dit rien. Elle remonte jusqu’à la première photo, et pose le doigt dans un coin. Puis sur la deuxième. Puis sur la troisième.',
        'Derrière une porte. À une fenêtre. Au dernier rang. Elle était partout, depuis le début, et ils sont passés cinq fois devant elle sans la voir.',
      ],
      mouth: 'جَمِيعُ أَفْرَادِ الْأُسْرَةِ : trois mots, une seule respiration. *Jamîʿu afrâdi l-usrati*. Le ع se serre au fond de la gorge, puis la voix repart aussitôt.',
      pairs: { kicker: 'Avant de lire', title: 'Cinq mots à connaître', text: 'Le troisième est aussi le nom d’un pays. Lequel ? C’est écrit un peu plus bas.' },
      words: [COMMENCER, APPEL, COUCHANT, FAMILLE, DINER],
      sheet: { title: 'La sixième feuille', text: 'Deux fois, la ligne s’arrête avant la fin de sa phrase. Tu sais quoi faire : la voix en l’air, et on descend.' },
      lines: [
        ligne(0, REVOIT, '،', seul(COMMENCER, 'a commencé à'), seul(RASHID), un('يُرَاجِعُ', 'revoir', REVENIR), un('دُرُوسَ', 'les leçons', LECON), un('الْيَوْمِ', 'du jour', JOUR), fil('وَ', un('وَيَحْفَظُهَا', 'et à les apprendre', PAR_COEUR))),
        ligne(1, DEVOIRS_FINIS, '', fil('وَعِنْدَمَا', un('وَعِنْدَمَا', 'et quand')), seul(FINIR), un('وَاجِبَاتِهِ', 'ses devoirs', DEVOIRS)),
        ligne(2, A_ENTENDU, '.', seul(ENTENDRE), un('أَذَانَ', 'l’appel', APPEL), un('الْمَغْرِبِ', 'du couchant', COUCHANT), fil('فَ', un('فَذَهَبَ', 'alors il est parti', PARTIR)), seul(A), un('الْمَسْجِدِ', 'la mosquée', MOSQUEE)),
        ligne(3, LE_SOIR, '', fil('وَ', un('وَفِي', 'et dans', DANS)), un('الْمَسَاءِ', 'le soir')),
        ligne(3, A_TABLE, '.', seul(ASSIS, 's’est assise'), un('جَمِيعُ', 'toute'), un('أَفْرَادِ', 'les membres'), un('الْأُسْرَةِ', 'la famille', FAMILLE), un('حَوْلَ', 'autour de'), un('طَعَامِ', 'le repas'), un('الْعَشَاءِ', 'du dîner', DINER)),
      ],
      locks: {
        kicker: 'Les quatre clés',
        title: 'Deux portes',
        text: ['Pour chacune, une clé tourne mieux que les autres. Laquelle essaies-tu d’abord ?'],
        items: [
          {
            line: 0,
            word: 2,
            clues: {
              image: { text: 'Le livre du matin est de nouveau ouvert, et son doigt remonte la page.', hear: [entendu(REVOIT)] },
              dedans: { text: 'Enlève le يُـ, puis l’alif du milieu. Il reste ر, ج, ع : رَجَعَ, il est rentré, il est revenu.', hear: [entendu(REVENIR)] },
              suite: { text: 'دُرُوسَ الْيَوْمِ : les leçons du jour. Ce matin, il les a déjà entendues une fois.', hear: [entendu(LECON), entendu(JOUR)] },
              retour: { text: 'La phrase d’après dit qu’il a fini ses devoirs. Donc, ici, il travaille. C’est un bon début.', hear: [entendu(DEVOIRS_FINIS), entendu(REVOIT)] },
            },
            ask: 'يُرَاجِعُ : que fait-il des leçons du jour ?',
            choices: [
              { label: 'Il les mange', ...son(MANGER) },
              { label: 'Il les revoit', ...son(REVOIT) },
              { label: 'Il en rit', ...son(RIRE) },
            ],
            answer: 1,
            explain: 'Il les revoit. Dans رَجَعَ, il revenait à la maison. Ici, il revient sur ses leçons.',
          },
          {
            line: 4,
            word: 4,
            clues: {
              image: { text: 'Un plateau tout rond, posé par terre, et du monde de chaque côté.', hear: [entendu(A_TABLE)] },
              dedans: { text: 'ح, و, ل. Il est trop petit pour cacher quelque chose. La noix ne sert pas à tout.', hear: [entendu(A_TABLE)] },
              suite: { text: 'طَعَامِ الْعَشَاءِ : le repas du soir. Où s’assoit-on, quand il est servi ?', hear: [entendu(DINER)] },
              retour: { text: 'C’est la dernière phrase de la feuille. Relis plutôt celle-ci, depuis جَلَسَ.', hear: [entendu(ASSIS), entendu(A_TABLE)] },
            },
            ask: 'حَوْلَ : où sont-ils assis ?',
            choices: [
              { label: 'sous le repas', say: SOUS },
              { label: 'derrière le repas', say: DERRIERE },
              { label: 'autour du repas', ...son(A_TABLE) },
            ],
            answer: 2,
            explain: 'Autour. Dessous, il n’y a que des miettes.',
          },
        ],
      },
      notes: [
        {
          title: 'L’appel',
          words: [
            { ...son(APPEL), fr: APPEL.fr },
            { ...son(OREILLE), fr: OREILLE.fr },
          ],
          points: [
            'Cinq fois par jour, une voix appelle à la prière. Au couchant, c’est juste après que le soleil a disparu.',
            'Dans أَذَانٌ, tu retrouves les lettres de أُذُنٌ, une oreille : l’appel, c’est ce qu’elle entend.',
            'Une seule voyelle, et tout change : عَشَاءٌ, avec « a », c’est un dîner. عِشَاءٌ, avec « i », c’est la prière de la nuit.',
          ],
          travel: 'الْمَغْرِبُ, le couchant, c’est aussi le nom arabe du Maroc : le pays où le soleil se couche. En français, on dit « le Maghreb » pour toute la région.',
        },
        {
          title: 'Et quand…',
          points: ['عِنْدَمَا, quand. Comme بَعْدَمَا, il annonce : la ligne finit, et la phrase attend.', 'Le reste va tout seul : il a fini, il a entendu, alors il est parti. En deux lignes, la journée a fait trois pas.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Quand le soleil descend',
        intro: 'Relis la phrase, puis touche.',
        rounds: [
          { ask: 'Qu’a-t-il commencé à revoir ?', ...son(REVOIT), choices: [LECON, COURRIER, HISTOIRE], answer: 0, explain: '*durûsa l-yawmi*, les leçons du jour. دُرُوسٌ, ce sont plusieurs دَرْسٌ.' },
          { ask: 'Qu’a-t-il entendu ?', ...son(A_ENTENDU), choices: [COQ, CLOCHE, APPEL], answer: 2, explain: '*adhâna l-maghribi*, l’appel du couchant.' },
          { ask: 'Alors, où est-il parti ?', ...son(A_ENTENDU), choices: [ECOLE, MOSQUEE, JARDIN], answer: 1, explain: 'فَذَهَبَ إِلَى الْمَسْجِدِ, alors il est parti à la mosquée. Le فَـ attache l’appel au départ.' },
          { ask: 'Qui s’est assis ?', ...son(A_TABLE), choices: [FAMILLE, MAITRE, AMI], answer: 0, explain: 'جَمِيعُ أَفْرَادِ الْأُسْرَةِ, tous les membres de la famille. Tous, même celle qu’on n’avait pas remarquée.' },
        ],
      },
      reward: { text: 'Six feuilles. Il n’en reste qu’une sur la corde, et il lui manque un coin.', after: 'La dernière photo arrive. Cette fois, la fille n’est plus derrière une porte. Elle est en plein milieu. « C’est elle ! » crie Yûsuf. Le chat ouvre les deux yeux.' },
    },

    {
      moment: ['jour71', 'jour72', 'jour73', 'jour74', 'jour75'],
      bitten: true,
      tab: '7',
      called: 'Feuille 7',
      kicker: 'Feuille 7 sur 7',
      title: 'Celle qu’on n’avait pas vue',
      text: [
        'Elle a un prénom. Il est écrit en tête de la feuille, comme celui de Rashîd l’était sur la première. Yûsuf le lit à voix haute, un peu gêné, comme quand on demande enfin son nom à quelqu’un qu’on croise depuis des mois.',
        'À la deuxième phrase, il relève la tête. « Attends. Ce mot-là, je l’ai déjà ouvert ce matin. » « Presque, dit Laylâ. Regarde bien le début. »',
        'Huit phrases, et un coin en moins. Le trou est tout en bas, à gauche, là où il n’y a plus rien d’écrit. Heureusement, dit Yûsuf. Laylâ n’a pas l’air si sûre.',
      ],
      mouth: 'dans فَتَتَوَضَّأُ, deux ت se suivent, et chacun a sa voyelle : *fa-ta-ta-waḍ-ḍa-ʾu*. Ne les colle pas. La langue tape deux fois.',
      pairs: { kicker: 'Avant de lire', title: 'Les cinq derniers mots', text: 'Quatre d’entre eux parlent d’elle. Le cinquième, d’un jour qui n’est pas encore là.' },
      words: [SOEUR, TOT, APPLIQUEE, AIDER, AVENIR],
      sheet: { title: 'La dernière feuille', text: 'C’est la plus longue. Va jusqu’au bout sans t’arrêter, même si un mot te manque. Tu sais faire, maintenant.' },
      lines: [
        ligne(0, SA_SOEUR, '', un('فَاطِمَةُ', 'Fâṭima'), un('أُخْتُ', 'la sœur', SOEUR), un('رَشِيدٍ', 'de Rashîd', RASHID)),
        ligne(1, ELLE_SE_REVEILLE, '', un('تَسْتَيْقِظُ', 'se réveille'), seul(TOT)),
        ligne(1, ELLE_PRIE, '.', fil('فَ', un('فَتَتَوَضَّأُ', 'alors elle fait ses ablutions', ABLUTIONS)), fil('وَ', un('وَتُصَلِّي', 'et elle prie', PRIER)), un('الْفَجْرَ', 'l’aube')),
        ligne(2, ELLE_EST, '،', un('إِنَّهَا', 'c’est, elle est'), un('تِلْمِيذَةٌ', 'une élève', ELEVE), seul(APPLIQUEE), un('نَشِيطَةٌ', 'pleine d’énergie', ENERGIE)),
        ligne(2, ELLE_APPREND, '.', un('تَحْفَظُ', 'elle apprend', PAR_COEUR), un('دُرُوسَهَا', 'ses leçons', LECON), fil('وَ', un('وَتَقُومُ', 'et elle fait')), un('بِوَاجِبَاتِهَا', 'ses devoirs', DEVOIRS)),
        ligne(3, ELLE_AIDE, '', seul(AIDER, 'aide'), un('فَاطِمَةُ', 'Fâṭima'), un('أُمَّهَا', 'sa mère', MERE), seul(DANS, 'dans, à'), un('الْبَيْتِ', 'la maison', MAISON)),
        ligne(3, ELLE_CUISINE, '،', fil('فَ', un('فَتُنَظِّفُ', 'alors elle nettoie')), fil('وَ', un('وَتَغْسِلُ', 'et elle lave')), fil('وَ', un('وَتَطْبُخُ', 'et elle cuisine')), un('مَعَهَا', 'avec elle', AVEC)),
        ligne(4, ELLE_A_APPRIS, '.', fil('وَهَكَذَا', un('وَهَكَذَا', 'et c’est ainsi que')), un('تَعَلَّمَتْ', 'a appris', MAITRE), un('فَاطِمَةُ', 'Fâṭima'), seul(CE_QUE, 'ce qui'), un('يُفِيدُهَا', 'lui sert'), seul(DANS), un('الْمُسْتَقْبَلِ', 'l’avenir', AVENIR)),
      ],
      locks: {
        kicker: 'Les quatre clés',
        title: 'Les trois dernières portes',
        text: ['Après celles-là, il n’y a plus de mot fermé dans l’histoire.'],
        items: [
          {
            line: 1,
            word: 0,
            clues: {
              image: { text: 'Il fait encore nuit, et une lampe vient de s’allumer dans la chambre.', hear: [entendu(ELLE_SE_REVEILLE)] },
              dedans: { text: 'Cache la première lettre avec ton doigt. Le reste, tu l’as ouvert ce matin : c’était un يَـ, et non un تَـ.', hear: [entendu(SE_REVEILLE)] },
              suite: { text: 'بَاكِرًا, tôt. Que fait-on, tôt le matin, quand on est courageux ?', hear: [entendu(TOT)] },
              retour: { text: 'Cette fois, ne reviens pas d’une phrase. Reviens de six feuilles : c’est la deuxième phrase de toute l’histoire.', hear: [entendu(SE_REVEILLE), entendu(ELLE_SE_REVEILLE)] },
            },
            ask: 'تَسْتَيْقِظُ : que fait-elle ?',
            choices: [
              { label: 'Elle lit', ...son(ELLE_LIT) },
              { label: 'Elle se réveille', ...son(ELLE_SE_REVEILLE) },
              { label: 'Elle écrit', ...son(ELLE_ECRIT) },
            ],
            answer: 1,
            explain: 'Elle se réveille. يَسْتَيْقِظُ, il se réveille. تَسْتَيْقِظُ, elle se réveille. Une seule lettre a changé.',
          },
          {
            line: 6,
            word: 2,
            clues: {
              image: { text: 'Une marmite, une cuillère en bois, et beaucoup de vapeur.', hear: [entendu(ELLE_CUISINE)] },
              dedans: { text: 'Enlève le وَ et le تَـ. Il reste ط, ب, خ. Rien de connu. Au suivant.', hear: [entendu(ELLE_CUISINE)] },
              suite: { text: 'مَعَهَا, avec elle : avec sa mère. Elles sont deux, dans la même pièce.', hear: [entendu(AVEC)] },
              retour: { text: 'Les deux verbes d’avant disent « nettoyer » et « laver ». On est dans une cuisine, et il reste une chose à y faire.', hear: [entendu(ELLE_CUISINE)] },
            },
            ask: 'وَتَطْبُخُ : et devant la marmite ?',
            choices: [
              { label: 'Elle cuisine', ...son(ELLE_CUISINE) },
              { label: 'Elle écrit une lettre', ...son(ELLE_ECRIT) },
              { label: 'Elle lit une histoire', ...son(ELLE_LIT) },
            ],
            answer: 0,
            explain: 'Elle cuisine, avec sa mère. Ce soir-là, tout le monde en a repris.',
          },
          {
            line: 7,
            word: 1,
            clues: {
              image: { text: 'Elle dessine. Il y a déjà beaucoup de feuilles par terre, et la dernière est mieux que la première.', hear: [entendu(ELLE_A_APPRIS)] },
              dedans: { text: 'ع, ل, م, comme dans مُعَلِّمٌ, le maître. Lui, il donne. Et celui qui reçoit ? Le ت du bout, tu le connais : elle.', hear: [entendu(MAITRE)] },
              suite: { text: 'Plus loin, il y a الْمُسْتَقْبَلِ, l’avenir. C’est quelque chose qu’on emporte avec soi.', hear: [entendu(AVENIR)] },
              retour: { text: 'Il n’y a plus de phrase après. Remonte plutôt : ses leçons, la maison, la cuisine. Tout cela, elle ne le savait pas en naissant.', hear: [entendu(ELLE_APPREND), entendu(ELLE_A_APPRIS)] },
            },
            ask: 'تَعَلَّمَتْ : et c’est ainsi que Fâṭima…',
            choices: [
              { label: '… a servi à manger', ...son(SERVIR) },
              { label: '… a fait la classe', ...son(MAITRE) },
              { label: '… a appris', ...son(ELLE_A_APPRIS) },
            ],
            answer: 2,
            explain: 'Elle a appris. Le maître apprend aux autres, et l’élève apprend pour lui. L’arabe a deux verbes, avec les mêmes lettres.',
          },
        ],
      },
      notes: [
        {
          title: 'Il, elle',
          words: [
            { ...son(ECRIT), fr: ECRIT.fr },
            { ...son(ELLE_ECRIT), fr: ELLE_ECRIT.fr },
          ],
          points: ['Devant un verbe, يَـ dit « il », et تَـ dit « elle ». Tu le savais depuis la porte 5. Sur cette feuille, il y en a neuf.', 'Au bout d’un nom, le ة fait le même travail : تِلْمِيذٌ, un élève, تِلْمِيذَةٌ, une élève. نَشِيطٌ, نَشِيطَةٌ.', 'C’est presque la feuille 1 qui recommence. Pose-les l’une à côté de l’autre, et cherche ce qui a changé.'],
        },
        {
          title: '« Et Rashîd, il ne fait rien ? »',
          points: ['C’est la question de Yûsuf, et elle est bonne. Le texte ne parle que de Fâṭima et de sa mère.', 'Alors regarde le dessin de la cuisine. Quelqu’un traverse la pièce avec une pile d’assiettes jusqu’au menton. Un texte ne dit pas tout, et c’est aussi pour cela qu’on regarde l’image.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Fâṭima',
        intro: 'Relis la phrase, puis touche.',
        rounds: [
          { ask: 'Qui est Fâṭima ?', ...son(SA_SOEUR), choices: [MERE, SOEUR, MAITRE], answer: 1, explain: '*ukhtu rashîdin*, la sœur de Rashîd.' },
          { ask: 'Quelle phrase parle d’elle ?', choices: [son(SE_REVEILLE), son(ELLE_SE_REVEILLE)], answer: 1, hint: 'Regarde la toute première lettre.', explain: 'تَـ, elle. يَـ, il.' },
          { ask: 'Comment est-elle ?', ...son(ELLE_EST), choices: [EN_RETARD, FROID, APPLIQUEE], answer: 2, explain: '*mujtahidatun*, appliquée. Et نَشِيطَةٌ, pleine d’énergie, comme son frère à la feuille 2.' },
          { ask: 'Qui aide-t-elle ?', ...son(ELLE_AIDE), choices: [MERE, AMI, MAITRE], answer: 0, explain: '*ummahâ*, sa mère.' },
          { ask: 'Quand cela lui servira-t-il ?', ...son(ELLE_A_APPRIS), choices: [LUNE, AVENIR, COUCHANT], answer: 1, explain: 'فِي الْمُسْتَقْبَلِ, dans l’avenir. Plus tard, et on verra bien.' },
        ],
      },
      reward: { text: 'Sept feuilles, trente-trois phrases. Il ne reste rien sur la corde.', after: 'Yûsuf fait défiler les sept photos avec le pouce. « Et les dessins, c’est qui ? » En bas de la dernière feuille, à l’endroit où l’on signe, il n’y a qu’un trou. Il a exactement la taille d’une bouche d’âne.' },
    },
  ],

  photos: {
    tab: 'L’histoire',
    kicker: 'Dimanche, après le goûter',
    title: 'D’un seul trait',
    text: [
      'Laylâ aligne les sept feuilles sur l’écran. « Et maintenant, sans t’arrêter. » Yûsuf s’assoit bien droit. À la première phrase, il pense encore aux mots. À la dixième, il n’y pense plus. Il est dans la classe, au deuxième rang, et il écoute.',
      'Lis-la à ton tour, seul ou derrière la voix. Un mot te résiste ? Passe. Personne ne te fera d’histoires.',
    ],
    items: [
      { ...SE_REVEILLE, image: 'jour12', gloss: ['il se réveille', 'avant', 'le lever', 'du soleil'], caption: 'Un pied sur le tapis, l’autre encore au chaud.' },
      { ...NE_JOUE_PAS, image: 'jour24', gloss: ['ne… pas', 'il joue', 'en', 'chemin'], caption: 'Le ballon ne lui en veut pas.' },
      { ...EXPLIQUE, image: 'jour32', gloss: ['s’est mis à', 'le maître', 'expliquer', 'une leçon', 'nouvelle'], caption: 'Tout le monde écoute, même au dernier rang.' },
      { ...SONT_SORTIS, image: 'jour44', gloss: ['alors ils sont sortis', 'en ordre', 'et dans le calme'], caption: 'De l’autre côté de la grille, le calme n’a pas duré.' },
      { ...EST_RENTRE, image: 'jour51', gloss: ['est rentré', 'Rashîd', 'de', 'l’école'], caption: 'Le ballon aussi est rentré.' },
      { ...A_TABLE, fr: 'Toute la famille s’est assise autour du dîner.', image: 'jour64', gloss: ['s’est assise', 'toute', 'les membres', 'de la famille', 'autour', 'du repas', 'du dîner'], caption: 'Quatre assiettes. Compte les têtes.' },
      { ...SA_SOEUR, fr: 'Fâṭima est la sœur de Rashîd.', image: 'jour71', gloss: ['Fâṭima', 'la sœur', 'de Rashîd'], caption: 'Enfin au milieu.' },
    ],
    band: { title: 'La corde', open: 'Touche une feuille : tu réentends ses phrases.' },
    note: {
      title: 'Quand tu la reliras',
      points: ['La première fois, on suit les mots. La deuxième, on suit le garçon.', 'Relis-la demain matin. Des mots que tu avais laissés fermés se seront ouverts pendant la nuit.', 'Si tu as compris l’histoire sans connaître tous ses mots, tu n’as pas triché. C’est ainsi qu’on lit, dans toutes les langues.'],
    },
    tell: { title: 'Raconte-la', text: 'Ferme la page, et raconte la journée de Rashîd à quelqu’un, en français. Puis recommence, et glisses-y les fils arabes : ثُمَّ, فَـ, بَعْدَ ذَلِكَ. Tu verras, on t’écoutera mieux.' },
    practice: {
      kind: 'choix',
      title: 'Que s’est-il passé ?',
      intro: 'Six questions sur toute l’histoire. Prends ton temps, et retourne lire si tu veux.',
      rounds: [
        { ask: 'Quand Rashîd se réveille-t-il ?', choices: [{ label: 'Quand la cloche sonne', ...son(CLOCHE) }, { label: 'Avant le lever du soleil', ...son(SE_REVEILLE) }, { label: 'Quand sa mère entre', ...son(MERE) }], answer: 1, hint: 'C’est sur la feuille 1.', explain: 'قَبْلَ شُرُوقِ الشَّمْسِ, avant le lever du soleil.' },
        { ask: 'Sur le chemin de l’école, que fait-il du ballon ?', choices: [{ label: 'Il le laisse, et il arrive à l’heure', ...son(A_L_HEURE) }, { label: 'Il joue, et il arrive en retard', ...son(EN_RETARD) }, { label: 'Il le donne à un ami', ...son(AMI) }], answer: 0, hint: 'C’est sur la feuille 2.', explain: 'لَا يَلْعَبُ, il ne joue pas, وَلَا يَتَأَخَّرُ, et il n’est pas en retard.' },
        { ask: 'Pourquoi a-t-il compris la leçon ?', choices: [{ label: 'Parce qu’il la savait déjà par cœur', ...son(PAR_COEUR) }, { label: 'Parce qu’elle était toute petite', ...son(PETIT) }, { label: 'Parce qu’il a fait attention', ...son(ATTENTION) }], answer: 2, hint: 'Cherche le فَـ, sur la feuille 3.', explain: 'فَانْتَبَهَ, puis وَفَهِمَ : il a fait attention, et il a compris. L’un amène l’autre.' },
        { ask: 'Qu’est-ce qui l’a fait partir à la mosquée ?', choices: [CLOCHE, APPEL, COQ], answer: 1, hint: 'C’est sur la feuille 6, juste avant le فَـ.', explain: 'سَمِعَ أَذَانَ الْمَغْرِبِ, il a entendu l’appel du couchant. فَـ, alors il est parti.' },
        { ask: 'Qui était déjà là, sur la première feuille, sans que personne le dise ?', choices: [MAITRE, SOEUR, AMI], answer: 1, hint: 'Retourne voir, dans le coin d’une porte.', explain: 'Sa sœur, Fâṭima. Un texte ne dit pas tout, et un dessin non plus. Ensemble, ils en disent bien plus.' },
        { ask: 'Que font le frère et la sœur, tous les deux ?', choices: [{ label: 'Ils apprennent leurs leçons', ...son(ELLE_APPREND) }, { label: 'Ils arrivent en retard', ...son(EN_RETARD) }, { label: 'Ils dorment jusqu’à midi', ...son(DORMIR) }], answer: 0, hint: 'Compare la feuille 6 et la feuille 7.', explain: 'وَيَحْفَظُهَا pour lui, تَحْفَظُ دُرُوسَهَا pour elle. Dedans, chaque fois, il y a حَفِظَ.' },
      ],
    },
  },

  tale: {
    text: { title: 'La journée de Rashîd', whole: 'Écouter toute l’histoire' },
    shuffle: {
      title: 'Le vent s’est levé',
      text: 'À Médine, un coup de vent a décroché la corde. Karîm a couru après les feuilles, l’âne aussi, et les voilà en tas. Lis-les, puis touche-les dans l’ordre de l’histoire, en commençant par le matin.',
      order: [4, 0, 6, 2, 5, 1, 3],
      wrong: 'Pas encore. Avant celle-là, il s’est passé autre chose.',
      done: 'Tout est remis dans l’ordre. Et l’âne n’en a mangé aucune, cette fois : Karîm a compté.',
    },
  },

  spelling: {
    tab: 'La dictée',
    sheet: {
      kicker: 'Pendant ce temps, à Médine',
      title: 'Un nez mouillé',
      text: [
        'Un message de Karîm. L’âne a voulu sentir la cinquième feuille d’un peu plus près. Il sortait de l’abreuvoir. Les deux premières lignes ont coulé, et on n’y lit plus rien.',
        '« Vous, vous l’avez lue, écrit Bilâl. Alors aidez-moi. Je vous redis les deux phrases, et vous me les récrivez. » Yûsuf veut remonter à la feuille 5, juste une seconde. Laylâ pose sa main sur l’écran.',
      ],
      items: [
        { ...EST_RENTRE, image: 'jour51', gloss: ['est rentré', 'Rashîd', 'de', 'l’école'], caption: 'Quatre mots, et deux pièges.' },
        { ...A_SALUE, image: 'jour52', gloss: ['alors il a salué', 'sur', 'sa mère'], caption: 'Trois mots, et deux pièges aussi.' },
      ],
      note: {
        title: 'Avant de comparer, relis-toi',
        points: ['Quatre mots dans la première phrase, trois dans la seconde.', 'Les pièges de la porte 12 sont là tous les quatre, une fois chacun.', 'فَـ se colle au mot suivant, comme وَ : pas de blanc derrière lui.'],
      },
    },
    title: 'On récrit',
    steps: [
      { title: 'Écoute', text: 'La phrase entière, autant de fois que tu veux. Compte les mots.' },
      { title: 'Écris', text: 'Sur ta feuille, ou au clavier. Au bout de chaque mot, arrête-toi dessus, comme à la porte 12.' },
      { title: 'Compare', text: 'Demande à voir. Le bon texte arrive, et le dessin avec lui.' },
    ],
    parts: [
      [
        { ar: REVENIR.ar, tr: REVENIR.tr },
        { ar: RASHID.ar, tr: RASHID.tr, traps: [{ trap: 'tanwin', text: 'Tu entends un « n » au bout. Arrête-toi : *rashîd*. Il s’envole, donc il ne s’écrit pas.' }] },
        { ar: DE.ar, tr: DE.tr },
        { ar: 'الْمَدْرَسَةِ', tr: 'al-madrasati', traps: [{ trap: 'ta', text: 'Arrête-toi : *al-madrasah*. Le « t » est rentré, c’est un ة, avec ses deux points.' }] },
      ],
      [
        { ar: 'فَسَلَّمَ', tr: 'fa-sallama' },
        { ar: SUR.ar, tr: SUR.tr, traps: [{ trap: 'ya', text: 'La bouche s’ouvre : les points tombent. C’est un ى.' }] },
        { ar: 'أُمِّهِ', tr: 'ummihi', traps: [{ trap: 'hamza', text: 'Au début d’un mot, la hamza prend un alif. Avec « u », elle s’assoit dessus : أ.' }] },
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
      title: 'La feuille est réparée',
      text: ['À Médine, Bilâl recopie vos deux lignes sur une bande de papier, et il la colle au bon endroit. « On n’y voit que du feu, écrit-il. Enfin, moi. J’avais enlevé mes lunettes. »'],
      whole: 'Écouter les deux phrases',
      caught: 'Ce qui a essayé de te tromper',
      clear: 'Aucun piège n’a marché avec toi. L’âne, lui, a promis de ne plus sentir que les roses.',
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
    title: 'La première phrase',
    text: [
      'Yûsuf voudrait garder une phrase, une seule. Il hésite longtemps. Finalement, il choisit la première, celle où l’on ne sait encore rien, et où tout peut arriver.',
      'Il la recopie sur une feuille bien sèche, loin de toute bouche.',
    ],
    build: {
      word: texte(RASHID),
      steps: [
        { ink: 'رَ', letter: 'ر', syllable: 'a', text: '*ra*. Un *râʾ*, qui glisse sous la ligne. Il ne donne jamais la main à la lettre suivante.' },
        { ink: 'رَشِيـ', letter: 'ش', syllable: 'ii', text: '*shî*. Les trois dents du *shîn*, ses trois points, puis le *yâʾ* qui tient le son.' },
        { ink: 'رَشِيدٌ', letter: 'د', syllable: 'un', text: '*dun*. Un *dâl*, comme une petite chaise. Au-dessus, la *ḍamma* est double : on entend « un », et on n’écrit surtout pas de *nûn*.' },
      ],
    },
    tip: 'Dans مُهَذَّبٌ, le هـ du milieu fait une boucle au-dessus de la ligne, puis une autre en dessous, sans lever la main. Après le ذ, au contraire, on lève la main : le ب repart tout seul.',
    trace: [
      { ...texte(RASHID), bare: 'رشيد' },
      { ...texte(ELEVE), bare: 'تلميذ' },
      { ...texte(POLI), bare: 'مهذب' },
    ],
    copy: EST_POLI,
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'Le plus beau récit',
    text: [
      'Dehors, le soir est arrivé, chez eux aussi. Yûsuf n’a pas envie de refermer l’histoire. « C’est fini ? » « Celle-là, oui », dit Laylâ.',
      'Elle ouvre son Coran à la sourate 12, celle qui porte le nom de son frère : يُوسُفُ. À la porte 7, tu y as lu un verset, celui des onze étoiles. Remonte d’une ligne. Juste avant, il est question de raconter.',
    ],
    word: RECIT,
    syllables: [
      { letter: 'ق', file: 'a' },
      { letter: 'ص', file: 'a' },
      { letter: 'ص', file: 'i' },
    ],
    meaning: [
      'À la porte 11, tu as vu que قِصَّةٌ, une histoire, vient de قَصَّ : raconter, et aussi suivre des traces, pas à pas. الْقَصَصُ est de la même famille. C’est le récit, et la façon de le raconter.',
      'Un ق, puis deux ص de suite. Ce sont trois lettres épaisses : la voix s’assombrit, et elle ne se presse pas.',
    ],
    verse: {
      ar: 'نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ بِمَا أَوْحَيْنَا إِلَيْكَ هَٰذَا الْقُرْآنَ وَإِنْ كُنْتَ مِنْ قَبْلِهِ لَمِنَ الْغَافِلِينَ',
      tr: 'naḥnu naquṣṣu ʿalayka aḥsana l-qaṣaṣi bimâ awḥaynâ ilayka hâdha l-qurʾâna wa-in kunta min qablihi la-mina l-ghâfilîna',
      fr: 'Nous te racontons le plus beau récit, en te révélant ce Coran, alors qu’avant lui, tu étais de ceux qui n’en savaient rien.',
      source: 'Coran, sourate Yûsuf (12), verset 3',
      recited: '012-003',
    },
    around: [
      'C’est un long verset : seize mots, comme celui des onze étoiles. Fais comme aujourd’hui, va jusqu’au bout, et laisse ceux qui restent fermés.',
      'نَقُصُّ, Nous racontons. Puis أَحْسَنَ الْقَصَصِ, le plus beau récit. Les deux mots viennent du même verbe, et tu les entends se répondre.',
      'Tu en reconnais d’autres. هَٰذَا الْقُرْآنَ, ce Coran : dans le Coran, un petit alif posé au-dessus du هَ montre le « â » que l’on n’écrit pas. Et مِنْ قَبْلِهِ, avant lui, c’est le قَبْلَ de la première feuille.',
      'Le récit commence au verset suivant, par un rêve. Il occupe presque toute la sourate.',
      'Écoute ensuite le récitateur, le doigt sur la ligne. Au milieu, il s’arrête pour respirer, puis il reprend un peu plus haut et va jusqu’au bout. Tu l’as déjà entendu faire à la porte 7 : c’est pour que le sens reste entier.',
      'À la fin, il s’arrête sur le dernier mot, et la dernière voyelle se tait : *al-ghâfilîn*.',
    ],
    below: true,
    othersText: 'Trois versets que tu as déjà écoutés. Le premier est celui qui suit, et le récit commence avec lui. Relis-les, puis écoute.',
    others: [
      { ...phrase('إِذْ قَالَ يُوسُفُ لِأَبِيهِ يَا أَبَتِ إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ رَأَيْتُهُمْ لِي سَاجِدِينَ', 'idh qâla yûsufu li-abîhi yâ abati innî raʾaytu aḥada ʿashara kawkaban wa-sh-shamsa wa-l-qamara raʾaytuhum lî sâjidîna', 'Quand Yûsuf dit à son père : Ô mon père, j’ai vu onze étoiles, et le soleil, et la lune. Je les ai vus prosternés devant moi.'), source: 'Coran, sourate Yûsuf (12), verset 4', recited: '012-004' },
      { ...phrase('وَالضُّحَىٰ', 'wa-ḍ-ḍuḥâ', 'Par la clarté du matin !'), source: 'Coran, sourate aḍ-Ḍuḥâ (93), verset 1', recited: '093-001' },
      { ...phrase('وَاللَّيْلِ إِذَا سَجَىٰ', 'wa-l-layli idhâ sajâ', 'Par la nuit, quand elle s’apaise !'), source: 'Coran, sourate aḍ-Ḍuḥâ (93), verset 2', recited: '093-002' },
    ],
    note: 'Le deuxième parle du matin, et le troisième de la nuit. Entre les deux, il y a une journée entière. Dans le premier, tu lis وَالشَّمْسَ وَالْقَمَرَ sans même y penser.',
  },

  challenge: [
    { ask: 'Quel mot va avec l’image ?', image: 'petitdejeuner', choices: [son(DINER), son(DEJEUNER), son(THE)], answer: 1, explain: 'فُطُورٌ : un petit déjeuner. عَشَاءٌ, c’est le dîner.' },
    { ask: 'Sur une feuille, ce petit mot est en rouge. Que veut-il dire ?', show: ALORS.ar, choices: [{ label: 'alors', ...son(ALORS) }, { label: 'et', ...son(ET) }, { label: 'non', ...son(NON) }], answer: 0, explain: 'فَ : alors. La suite arrive aussitôt.' },
    { ask: 'Avant quoi se réveille-t-il ?', show: SE_REVEILLE.ar, choices: [{ label: 'avant la cloche', ...son(CLOCHE) }, { label: 'avant sa mère', ...son(MERE) }, { label: 'avant le soleil', ...son(SOLEIL) }], answer: 2, explain: 'شُرُوقِ الشَّمْسِ : le lever du soleil.' },
    { ask: 'Quel mot se cache dans لِلذَّهَابِ ?', choices: [son(ENTRER), son(PARTIR), son(MANGER)], answer: 1, explain: 'ذَهَبَ : il est parti. Enlève لِلـ et le long « â ».' },
    { ask: 'Joue-t-il en chemin ?', show: NE_JOUE_PAS.ar, choices: [{ label: 'Non', ...son(NON) }, { label: 'Oui, au ballon', ...son(BALLON) }, { label: 'Oui, avec un ami', ...son(AMI) }], answer: 0, explain: 'لَا يَلْعَبُ : il ne joue pas.' },
    { ask: 'Qui explique la leçon ?', show: EXPLIQUE.ar, choices: [son(ELEVE), son(RASHID), son(MAITRE)], answer: 2, explain: 'الْمُعَلِّمُ : le maître.' },
    { ask: 'Que venait-il de se passer ?', show: SONT_SORTIS.ar, choices: [{ label: 'Le maître leur a permis de sortir', ...son(PERMET) }, { label: 'Le maître s’est endormi', ...son(DORMIR) }, { label: 'Ils ont mangé', ...son(MANGER) }], answer: 0, explain: 'أَذِنَ لَهُمْ : il leur a permis. فَـ, alors ils sont sortis.' },
    { ask: 'Laquelle de ces cases dit « elle » ?', choices: [son(JOUE), son(PRIER), son(AIDER)], answer: 2, explain: 'تُسَاعِدُ : elle aide. Devant un verbe, تَـ ou تُـ dit « elle ».' },
    { ask: 'Qui est Fâṭima ?', show: SA_SOEUR.ar, choices: [{ label: 'la mère de Rashîd', ...son(MERE) }, { label: 'la sœur de Rashîd', ...son(SOEUR) }, { label: 'une élève de sa classe', ...son(ELEVE) }], answer: 1, explain: 'أُخْتُ رَشِيدٍ : la sœur de Rashîd.' },
    { ask: 'Un mot du Coran. Que veut-il dire ?', show: RECIT.ar, choices: [{ label: 'le stylo', ...son(STYLO) }, { label: 'le récit', ...son(RECIT) }, { label: 'la lune', ...son(LUNE) }], answer: 1, explain: 'الْقَصَصِ : le récit, de la même famille que قِصَّةٌ, une histoire.' },
  ],

  end: {
    count: 'Ce matin, sept feuilles séchaient sur une corde. Ce soir, tu les as lues, toutes les sept. Tu sais :',
    title: 'Un coin de papier',
    text: [
      'Avant de dormir, Karîm envoie encore une photo. Il a retrouvé le coin qui manquait. Il ne veut pas dire où, mais l’âne a toussé. Le papier est tout mâchouillé, et on y lit un prénom, écrit au crayon, en tout petit : فَاطِمَةُ.',
      '« C’est une signature, dit Laylâ. C’est elle qui a fait les dessins. » Yûsuf repense à la porte, à la fenêtre, au dernier rang. Quand on dessine les autres, on se met rarement au milieu.',
      'Puis une autre photo arrive. Celle-là vient de Bilâl. Elle est toute jaune, avec un bord dentelé. Deux enfants se tiennent devant une maison. Le garçon a un ballon. La fille a un crayon sur l’oreille. Sous chacun, il y a un mot, un seul. Voici celui du garçon.',
    ],
    image: 'deuxenfants',
    found: { phrase: MON_ONCLE, after: ['Tu l’as lu à la porte 4. Touche-le, si tu l’as oublié. Et sous la fille, il est écrit :'] },
    phrase: MA_MERE,
    hidden: true,
    after: [
      'Yûsuf regarde les deux mots, puis les deux enfants, puis encore les deux mots. Il ouvre la bouche, et il la referme. Laylâ a compris une seconde avant lui. Elle attend qu’il la rejoigne.',
      '« Elle m’en racontait une feuille par soir, écrit Bilâl. Jamais deux. Et mon oncle n’a jamais été en retard de sa vie. » C’est donc elle qui avait tout vu, et tout dessiné. C’est peut-être cela, ce qui devait lui servir plus tard.',
      'Sur l’étagère, le chat s’étire, descend du dictionnaire et s’en va par la fenêtre. Le dictionnaire est libre. Personne ne se lève pour aller le chercher.',
      'Dommage : il y a quelque chose dedans. C’est derrière la porte 14, « Sans béquille ». Et demain matin, relis la journée de Rashîd, sans la voix. Elle ira plus vite que tu ne crois.',
    ],
  },

  lesson: [
    {
      title: 'Devant un mot inconnu',
      level: 2,
      blocks: [
        { type: 'p', text: 'Un mot te manque ? Il y a quatre moyens de l’ouvrir, et tu peux les essayer dans l’ordre que tu veux.' },
        {
          type: 'ul',
          items: [
            'Regarde l’image, s’il y en a une. Que se passe-t-il, et à quel moment ?',
            'Cherche dedans un mot que tu connais. Dans لِلذَّهَابِ, il y a ذَهَبَ, il est parti.',
            'Continue ta phrase. يَشْرَحُ دَرْسًا : que peut-on faire avec une leçon ? L’expliquer.',
            'Passe, lis la phrase d’après, et reviens. فَخَرَجُوا, alors ils sont sortis : le maître avait donc permis, أَذِنَ.',
          ],
        },
        { type: 'p', text: 'S’il reste fermé, laisse-le, et avance. On comprend une histoire même quand il y manque des mots. Le dictionnaire vient après, pour ceux qui reviennent souvent.' },
      ],
    },
    {
      title: 'Les fils de l’histoire',
      level: 2,
      blocks: [
        { type: 'ul', items: ['وَ, et. Il ajoute.', 'فَـ, alors. La suite vient aussitôt, et souvent à cause de ce qui précède.', 'ثُمَّ, puis. Un peu de temps a passé.', 'بَعْدَ ذَلِكَ, après cela.', 'بَعْدَمَا, après que, et عِنْدَمَا, quand. La phrase n’est pas finie : elle attend la suivante.', 'هَكَذَا, ainsi. Il arrive à la fin, quand on se retourne sur l’histoire.'] },
        { type: 'p', text: 'وَ et فَـ se collent au mot suivant. Mais un فَ au début d’un mot n’est pas toujours un fil : dans فَهِمَ, il a compris, il fait partie du mot.' },
      ],
    },
    {
      title: 'Tous les jours, ou ce jour-là',
      level: 2,
      blocks: [
        { type: 'p', text: 'Avec يَـ ou تَـ devant, le verbe dit ce qui se passe maintenant, ou tous les jours : يَلْعَبُ, il joue. Sans cette lettre, c’est arrivé, et c’est fini : لَعِبَ, il a joué.' },
        { type: 'ul', items: ['لَا devant le verbe, et il ne le fait pas : لَا يَلْعَبُ, il ne joue pas.', 'أَخَذَ ou بَدَأَ, puis un verbe avec يَـ : il s’est mis à, il a commencé à. أَخَذَ يَشْرَحُ, il s’est mis à expliquer.'] },
      ],
    },
    {
      title: 'Il, elle, ils',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: [
            'Devant un verbe : يَـ, il. تَـ, elle. يَسْتَيْقِظُ, تَسْتَيْقِظُ.',
            'Au bout d’un verbe au passé : ت, elle. وا, ils. قَدَّمَتْ, elle a servi. خَرَجُوا, ils sont sortis. L’alif de la fin ne se dit pas.',
            'Au bout d’un nom : ـهُ ou ـهِ, à lui. ـهَا, à elle. ـهِمْ, à eux. أُمِّهِ, sa mère à lui. أُمَّهَا, sa mère à elle.',
            'Un ة au bout, et l’élève est une fille : تِلْمِيذٌ, تِلْمِيذَةٌ.',
          ],
        },
      ],
    },
    {
      title: 'Autour des mots de l’histoire',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: [
            'مُعَلِّمٌ, مُدَرِّسٌ, أُسْتَاذٌ : trois mots pour celui qui fait la classe.',
            'عَشَاءٌ, un dîner. عِشَاءٌ, la prière de la nuit.',
            'مَغْرِبٌ, un couchant. الْمَغْرِبُ, le Maroc.',
            'خَالٌ, un oncle, est toujours le frère de la mère. Le frère du père a un autre nom : عَمٌّ.',
          ],
        },
      ],
    },
  ],
} satisfies DoorStory
