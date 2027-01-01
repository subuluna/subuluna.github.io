/** Chapitre 7, « Premier jour d’école » : les 7 exemples du cours, de la cour au soir. Les numéros sont ceux de `courses/…/07.json`. */
import type { Glyph } from '../../adventures'
import type { Extrait, Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const MOI = seul('أَنَا', 'anâ')
const TOI = seul('أَنْتَ', 'anta')
const IL = seul('هُوَ', 'huwa')
const ELLE = seul('هِيَ', 'hiya')
const DE = seul('مِنْ', 'min')
const VERS = seul('إِلَى', 'ilâ')
const D_OU = seul('مِنْ أَيْنَ', 'min ayna')
const SORTI = seul('خَرَجَ', 'kharaja')
const ALLE = seul('ذَهَبَ', 'dhahaba')
const DE_FRANCE = seul('أَنَا مِنْ فَرَنْسَا', 'anâ min faransâ')
const EN_FRANCE = seul('ذَهَبَ حَامِدٌ إِلَى فَرَنْسَا', 'dhahaba ḥâmidun ilâ faransâ')
const A_LA_MAISON = seul('إِلَى الْبَيْتِ', 'ila l-bayti')
const DU_JARDIN = seul('مِنَ الْحَدِيقَةِ إِلَى الْبَيْتِ', 'mina l-ḥadîqati ila l-bayti')
const OU_ES_TU_ALLE = seul('أَيْنَ ذَهَبْتَ؟', 'ayna dhahabta ?')
/** Deux questions du chapitre 6, sans leur réponse. */
const OU_PROF: Extrait = { ...seul('أَيْنَ الْمُدَرِّسُ ؟ هُوَ فِي الْفَصْلِ', 'ayna l-mudarrisu ? huwa fi l-faṣli'), from: 0 }
const OU_MARCHAND: Extrait = { ...seul('أَيْنَ التَّاجِرُ ؟ هُوَ فِي الدُّكَّانِ', 'ayna t-tâjiru ? huwa fi d-dukkâni'), from: 0 }

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })

const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const ECOLE = mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école')
const CLASSE = mot('classe', 'فَصْلٌ', 'faṣlun', 'une classe')
const DIRECTEUR = mot('directeur', 'مُدِير', 'mudîr', 'un directeur')
const PROFESSEUR = mot('maitre', 'مُدَرِّسٌ', 'mudarrisun', 'un professeur')
const MARCHAND = mot('commercant', 'تَاجِرٌ', 'tâjirun', 'un commerçant')
const BOUTIQUE = mot('boutique', 'دُكَّان', 'dukkân', 'une boutique')
const MARCHE = mot('marche', 'سُوق', 'sûq', 'un marché')
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const CHAMBRE = mot('chambre', 'غُرْفَة', 'ghurfa', 'une chambre')
const BAIN = mot('salleDeBain', 'حَمَّام', 'ḥammâm', 'une salle de bain')
const INDE = mot('inde', 'الْهِنْد', 'al-hind', 'l’Inde')
const CHINE = mot('chine', 'الصِّين', 'aṣ-ṣîn', 'la Chine')
const JAPON = mot('japon', 'الْيَابَان', 'al-yâbân', 'le Japon')
const PHILIPPINES = mot('philippines', 'الْفِلِبِّين', 'al-filibbîn', 'les Philippines')

export default {
  host: 'Laylâ',
  cover: {
    decor: 'rentree',
    text: [
      'Huit heures. Cette fois, la montre de Yûsuf est à son poignet, et elle est à l’heure. Lui aussi. Devant la grille, il ne connaît personne.',
      'Dans la cour, on entend dix langues à la fois. Les élèves viennent de partout, et tous ont la même idée : apprendre l’arabe. Pour se faire des amis, il va falloir demander d’où l’on vient. Et bientôt, raconter qui est parti, et où.',
    ],
    people: [
      { who: 'yusuf', text: 'a préparé une phrase pour se présenter.' },
      { who: 'layla', text: 'tient un journal de la rentrée.' },
      { who: 'ibrahim', text: 'connaît tous les couloirs de l’école.' },
    ],
    goals: ['dire d’où l’on vient', 'raconter : il est sorti, il est allé', 'choisir entre « de » et « vers »'],
  },

  scenes: [
    {
      title: 'D’où viens-tu ?',
      decor: 'recre',
      text: [
        'Une fille en robe rose vif sourit à Laylâ, comme si elles se connaissaient depuis toujours. Laylâ lui fait signe de la main. Et après ?',
        '— Demande-lui d’où elle vient, souffle Ibrâhîm. C’est facile : *min ayna*.',
        'La fille s’appelle Fâṭima. Elle répond avant même la fin de la question. Ibrâhîm la présente à tout le monde.',
        ibrahim([0], 'Fâṭima vient d’Inde.'),
        'Elle montre à son tour ses voisins de rang : une fille qui tient une fleur, un garçon très droit dans sa tunique bleue. Ibrâhîm les connaît déjà.',
        ibrahim([6], 'Khadîja vient de Chine et Khâlid vient du Japon.'),
        'Tous les regards se tournent vers Yûsuf. C’est le moment. Il a répété sa phrase dans la salle de bain.',
        yusuf(DE_FRANCE, 'Je viens de France.'),
        '— De France ! répète Khâlid, ravi. Et il lui serre la main très longtemps, parce qu’il ne sait pas encore dire la suite.',
      ],
      note: {
        title: 'De quel pays ?',
        formulas: [
          {
            parts: [
              { ar: 'فَاطِمَةُ', tr: 'fâṭimatu', fr: 'Fâṭima' },
              { ar: 'مِنَ', tr: 'mina', fr: '(vient) de' },
              { ar: 'الْهِنْدِ', tr: 'l-hindi', fr: 'l’Inde' },
            ],
            result: { say: [0], fr: 'Fâṭima vient d’Inde.' },
          },
        ],
        words: [
          { say: D_OU, fr: 'd’où' },
          { say: DE, fr: 'de' },
          { say: MOI, fr: 'je, moi' },
        ],
        points: [
          'Pas de verbe « venir » : *Fâṭimatu mina l-hindi*, mot à mot « Fâṭima, de l’Inde ».',
          '*Min* devient *mina* devant *al-*. Essaie de dire *min l-hindi* : ça accroche. Avec le petit « a », ça glisse.',
          'La règle d’hier tient toujours : après *min*, la fin devient *-i*. *Faransâ* finit par un « â » long, alors rien ne s’entend.',
        ],
        mouth: 'l’arabe n’a pas de « p ». Les Philippines deviennent *al-filibbîn*, et le Japon, *al-yâbân*. Pour ton nom aussi, on fera au mieux !',
      },
      practice: {
        kind: 'choix',
        title: 'Le bon drapeau',
        intro: 'Lis la phrase, puis touche le drapeau.',
        rounds: [
          { ask: 'D’où vient-elle ?', say: [0], choices: [JAPON, INDE, CHINE], answer: 1, explain: '*mina l-hindi*, d’Inde.' },
          { ask: 'D’où vient Khadîja ?', say: [6], choices: [CHINE, INDE, JAPON], answer: 0, explain: '*Khadîjatu mina ṣ-ṣîni*, Khadîja vient de Chine.' },
          { ask: 'Et Khâlid ?', say: [6], choices: [INDE, CHINE, JAPON], answer: 2, explain: '*Khâlidun mina l-yâbâni*, Khâlid vient du Japon.' },
          { ask: 'Tu veux savoir d’où vient quelqu’un. Par quoi commences-tu ?', choices: [{ say: VERS }, { say: D_OU }, { say: IL }], answer: 1, hint: 'C’est « de » + « où ».', explain: '*min ayna*, d’où.' },
          { ask: 'Un nouveau te demande d’où tu viens. Yûsuf répond :', image: 'france', choices: [{ say: [0] }, { say: DE_FRANCE }], answer: 1, hint: 'Cherche أَنَا, « moi ».', explain: 'Je viens de France : أَنَا مِنْ فَرَنْسَا' },
        ],
      },
    },

    {
      title: 'La porte se ferme',
      decor: 'appel',
      text: [
        'La classe sent la craie neuve. Le professeur est là, celui des photos, celui de la boutique. Debout, bien sûr. Il ouvre son grand cahier, prend son stylo, lit un premier nom, et…',
        'Crac.',
        'Il regarde sa main. Il regarde le cahier. Il dit un mot très poli, traverse la classe en trois pas, et la porte se referme.',
        'Vingt têtes se tournent les unes vers les autres. Yûsuf, qui taillait son crayon, n’a rien vu.',
        yusuf([4], 'Qui est sorti de la classe ?'),
        'Ibrâhîm s’est déjà glissé jusqu’à la vitre. Il suit le professeur des yeux, au bout du couloir, jusqu’à une porte où il est écrit مُدِير. C’est le bureau du cheikh Bilâl. L’an dernier, il faisait la classe. Cette année, il dirige l’école, et il a fallu trouver un nouveau professeur.',
        ibrahim([1], 'Le professeur est sorti de la classe et il est allé chez le directeur.'),
        '— Le premier jour ? s’inquiète Khadîja.',
        '— Au bout de deux minutes, précise Laylâ en regardant la montre de son frère. C’est un record.',
      ],
      note: {
        title: 'Il est sorti, il est allé',
        formulas: [
          {
            parts: [
              { ar: 'خَرَجَ', tr: 'kharaja', fr: 'est sorti' },
              { ar: 'الْمُدَرِّسُ', tr: 'l-mudarrisu', fr: 'le professeur' },
              { ar: 'مِنَ الْفَصْلِ', tr: 'mina l-faṣli', fr: 'de la classe' },
              { ar: 'وَذَهَبَ إِلَى الْمُدِيرِ', tr: 'wa-dhahaba ila l-mudîri', fr: 'et est allé chez le directeur' },
            ],
            result: { say: [1], fr: 'Le professeur est sorti de la classe et il est allé chez le directeur.' },
          },
        ],
        words: [
          { say: SORTI, fr: 'il est sorti' },
          { say: ALLE, fr: 'il est allé' },
        ],
        points: [
          'Voici tes premiers verbes. Un seul mot suffit : *kharaja* veut déjà dire « il est sorti ». Le « il » est dedans.',
          'En arabe, le verbe passe volontiers devant : *kharaja l-mudarrisu*, « est sorti le professeur ».',
          'La deuxième fois, on ne répète pas *al-mudarrisu*. *Wa-dhahaba*, « et il est allé » : on sait de qui on parle.',
          '*Min* dit d’où l’on part, *ilâ* dit où l’on arrive.',
        ],
        mouth: '*dhahaba* : le *dh* se dit comme dans l’anglais « this », le bout de la langue entre les dents. Puis trois « a » courts, et un vrai « h » soufflé.',
      },
      practice: {
        kind: 'choix',
        title: 'Départ, arrivée',
        intro: 'Dans une même phrase, il y a l’endroit d’où l’on part et celui où l’on va. Lis bien la question.',
        rounds: [
          { ask: 'Qui est sorti ?', say: [1], choices: [MARCHAND, DIRECTEUR, PROFESSEUR], answer: 2, explain: '*kharaja l-mudarrisu*, le professeur est sorti.' },
          { ask: 'D’où est-il sorti ?', say: [1], choices: [CLASSE, MAISON, BOUTIQUE], answer: 0, explain: '*mina l-faṣli*, de la classe.' },
          { ask: 'Chez qui est-il allé ?', say: [1], choices: [PROFESSEUR, DIRECTEUR, MARCHAND], answer: 1, explain: '*ila l-mudîri*, chez le directeur.' },
          { ask: 'La porte vient de claquer. Que demandes-tu ?', image: 'porte', choices: [{ say: [4] }, { say: [0] }], answer: 0, hint: 'Cherche مَنْ, « qui ».', explain: 'Qui est sorti de la classe ? مَنْ خَرَجَ مِنَ الْفَصْلِ ؟' },
          { ask: 'Quel mot montre où l’on va ?', choices: [{ say: DE }, { say: VERS }], answer: 1, explain: '*ilâ*, vers, à, chez.' },
        ],
      },
    },

    {
      title: 'Par la fenêtre',
      decor: 'fenetre',
      text: [
        'Sans professeur, une classe dure à peu près une minute. Puis tout le monde est à la fenêtre.',
        'Dehors, la rue se réveille. ʿAbbâs traverse, un rouleau sous chaque bras, son coq sur les talons. Fâṭima, qui apprend vite, essaie à voix basse. Ibrâhîm répète après elle, plus fort.',
        ibrahim([2], 'Le commerçant est allé au magasin.'),
        'Puis la grille de l’école grince. Un grand de la classe d’à côté sort en courant, une pièce serrée dans la main. Il tourne à gauche, là où l’on voit des toits de toile.',
        layla([5], 'L’élève est sorti de l’école et il est allé au marché.'),
        '— Pendant les cours ? dit Khâlid avec les yeux.',
        '— Il a sûrement une bonne raison, dit Laylâ. Elle note l’heure, au cas où.',
        'Derrière eux, la porte s’ouvre. Tout le monde retombe sur sa chaise. Le professeur sourit : il a tout vu. Il ne s’assoit pas.',
      ],
      note: {
        title: 'Vers : ilâ',
        points: [
          '*Ilâ* perd sa longueur devant *al-* : on écrit إِلَى, mais on dit *ila d-dukkâni*, *ila s-sûqi*.',
          'Et la règle du soleil n’est jamais loin : *ila s-sûqi*, *ila d-dukkâni*, mais *ila l-mudîri*.',
          '*Ṭâlib*, c’est celui qui cherche à savoir : l’étudiant, et souvent l’élève.',
          'Pour un homme ou un garçon seulement ! Quand c’est une femme qui sort, le verbe change un peu. Ce sera pour un autre chapitre.',
        ],
        travel: '*sûq* est passé en français avec ses marchands et son bruit : le souk.',
      },
      practice: {
        kind: 'choix',
        title: 'Suis-les du regard',
        intro: 'Lis, puis montre l’endroit ou la personne.',
        rounds: [
          { ask: 'Où est allé le commerçant ?', say: [2], choices: [MARCHE, ECOLE, BOUTIQUE], answer: 2, explain: '*ila d-dukkâni*, au magasin.' },
          { ask: 'D’où sort l’élève ?', say: [5], choices: [ECOLE, MARCHE, MAISON], answer: 0, explain: '*mina l-madrasati*, de l’école.' },
          { ask: 'Et où va-t-il ?', say: [5], choices: [BOUTIQUE, MARCHE, ECOLE], answer: 1, explain: '*ila s-sûqi*, au marché.' },
          { ask: 'ʿAbbâs n’est plus dans la rue. Raconte.', image: 'commercant', choices: [{ say: [5] }, { say: [1] }, { say: [2] }], answer: 2, hint: 'Cherche التَّاجِرُ, le commerçant.', explain: 'Le commerçant est allé au magasin : ذَهَبَ التَّاجِرُ إِلَى الدُّكَّانِ' },
          { ask: 'Le chat a froid et rentre. Vers où ?', image: 'chat', choices: [{ say: A_LA_MAISON }, { say: seul('فِي الْبَيْتِ', 'fi l-bayti') }], answer: 0, hint: 'Il n’est pas encore *dans* la maison.', explain: '*ila l-bayti*, vers la maison. *fi l-bayti*, dans la maison.' },
        ],
      },
    },

    {
      title: 'Le reportage du soir',
      decor: 'reportage',
      text: [
        'À la maison, chacun raconte sa journée en même temps que les autres. Ibrâhîm, lui, préfère le direct. Il prend une cuillère en bois, la tient comme un micro, et se cache derrière le fauteuil.',
        'Une porte s’ouvre au fond du couloir. Le docteur Ḥâmid passe, une serviette sur l’épaule, sans voir personne.',
        '— Mesdames et messieurs, chuchote Laylâ, l’action est très rapide…',
        layla([3], 'Ḥâmid est sorti de la chambre et il est allé à la salle de bain.'),
        'L’eau coule. On attend. L’eau s’arrête. Le docteur repasse dans l’autre sens, tout propre, et se fige : trois enfants accroupis lui tendent une cuillère.',
        ibrahim(OU_ES_TU_ALLE, 'Où es-tu allé ?'),
        '— À la salle de bain, répond le docteur dans la cuillère, très sérieux. Il y faisait beau.',
      ],
      note: {
        title: 'Moi, toi, lui, elle',
        words: [
          { say: MOI, fr: 'je, moi' },
          { say: TOI, fr: 'tu, toi (à un garçon, à un homme)' },
          { say: IL, fr: 'il, lui' },
          { say: ELLE, fr: 'elle' },
        ],
        points: [
          'Les verbes de ce chapitre finissent par *-a* : *kharaja*, *dhahaba*. C’est la fin de « il », pour une chose déjà faite.',
          'Pour « tu », la fin change : *dhahabta*, « tu es allé ». Il suffit de l’entendre une fois pour s’en souvenir.',
          'La phrase de Laylâ a quatre temps : qui sort, d’où, puis va, où. Change les lieux, et tu peux raconter toute une journée.',
        ],
        mouth: '*kharaja* : le *kh* est celui de *Khâlid*, un raclement léger au fond de la gorge. Le « r » roule une seule fois.',
      },
      practice: {
        kind: 'choix',
        title: 'Le film de la journée',
        intro: 'Chaque image vient de l’histoire. Trouve la phrase qui la raconte.',
        rounds: [
          { ask: 'D’où sort le docteur Ḥâmid ?', say: [3], choices: [BAIN, CHAMBRE, CLASSE], answer: 1, explain: '*mina l-ghurfati*, de la chambre.' },
          { ask: 'Où va-t-il ?', say: [3], choices: [BAIN, MARCHE, CHAMBRE], answer: 0, explain: '*ila l-ḥammâmi*, à la salle de bain.' },
          { ask: 'Raconte ce qui s’est passé ici.', image: 'marche', choices: [{ say: [3] }, { say: [5] }, { say: [1] }], answer: 1, hint: 'Cherche السُّوق, le marché.', explain: 'L’élève est sorti de l’école et il est allé au marché.' },
          { ask: 'Et ici ?', image: 'directeur', choices: [{ say: [1] }, { say: [2] }, { say: [3] }], answer: 0, hint: 'Cherche الْمُدِير, le directeur.', explain: 'Le professeur est sorti de la classe et il est allé chez le directeur.' },
          { ask: 'Tu parles à Khâlid. Quel mot veut dire « toi » ?', choices: [{ say: MOI }, { say: IL }, { say: TOI }], answer: 2, explain: '*anta*, toi, quand on parle à un garçon.' },
        ],
      },
    },

    {
      title: 'Le vieux globe',
      decor: 'globe',
      text: [
        'Pour se faire pardonner la cuillère, les enfants aident à ranger le bureau. Sur la plus haute étagère, il y a un globe tout poussiéreux. Le docteur le pose au milieu de la table et le fait tourner d’un doigt.',
        '— L’Inde, dit Laylâ. C’est Fâṭima. La Chine : Khadîja. Et tout au bout, Khâlid.',
        'Yûsuf cherche la France. Elle est facile à trouver : quelqu’un l’a déjà entourée au crayon, il y a longtemps. Il lève les yeux vers le docteur, qui range très vite un livre déjà rangé.',
        yusuf(EN_FRANCE, 'Ḥâmid est allé en France.'),
        '— Quand j’étais étudiant, avoue le docteur. Le premier jour, je ne connaissais personne non plus. Un garçon m’a serré la main très longtemps, parce que nous ne savions pas dire la suite.',
        '— Et comment il s’appelait ?',
        'Le docteur sourit. Il n’a pas besoin de répondre : à Lyon ou à Médine, il n’y a qu’un Papa qui serre les mains comme ça.',
      ],
      practice: {
        kind: 'oral',
        title: 'Raconte la journée',
        intro: 'On te pose une question. Réponds à voix haute par une phrase entière, puis écoute.',
        cards: [
          { image: 'france', question: D_OU, reply: DE_FRANCE, fr: 'D’où ? Je viens de France.' },
          { image: 'classe', question: [4], reply: [1], fr: 'Qui est sorti de la classe ? Le professeur est sorti de la classe et il est allé chez le directeur.' },
          { image: 'commercant', question: OU_MARCHAND, reply: [2], fr: 'Où est le commerçant ? Le commerçant est allé au magasin.' },
          { image: 'maitre', question: OU_PROF, reply: [1], fr: 'Où est le professeur ? Le professeur est sorti de la classe et il est allé chez le directeur.' },
          { image: 'inde', question: D_OU, reply: [0], fr: 'D’où ? Fâṭima vient d’Inde.' },
        ],
      },
    },
  ],

  words: [
    { place: 'À l’école', items: [ECOLE, CLASSE, PROFESSEUR, DIRECTEUR] },
    { place: 'Dehors', items: [MARCHE, BOUTIQUE, MARCHAND] },
    { place: 'À la maison', items: [MAISON, CHAMBRE, BAIN] },
    { place: 'Sur le globe', items: [INDE, CHINE, JAPON, PHILIPPINES] },
  ],

  small: [petit(SORTI, 'il est sorti'), petit(ALLE, 'il est allé'), petit(DE, 'de'), petit(VERS, 'vers, à, chez'), petit(D_OU, 'd’où'), petit(MOI, 'je, moi'), petit(TOI, 'tu, toi (à un garçon)'), petit(IL, 'il, lui'), petit(ELLE, 'elle')],

  keep: [
    '*Min* dit d’où l’on vient, *ilâ* dit où l’on va. Après eux, la fin du nom devient *-i*.',
    'Devant *al-*, *min* devient *mina*, et *ilâ* se raccourcit : *mina l-faṣli ila l-mudîri*.',
    '*Kharaja*, il est sorti. *Dhahaba*, il est allé. Le « il » est déjà dedans, et le verbe passe devant.',
    'Pour dire d’où tu viens : *anâ min…*, et le nom de ton pays.',
  ],

  writing: {
    copy: [[0], [2], [4]],
    tip: 'Dans ذَهَبَ, le *dhâl* ne s’attache pas à la lettre suivante. Dans خَرَجَ, c’est le *râʾ* qui coupe le mot en deux. Lève ton stylo après eux.',
    dictation: [
      { say: [0], fr: 'Fâṭima vient d’Inde.' },
      { say: [2], fr: 'Le commerçant est allé au magasin.' },
      { say: [4], fr: 'Qui est sorti de la classe ?' },
      { say: [6], fr: 'Khadîja vient de Chine et Khâlid vient du Japon.' },
      { say: [5], fr: 'L’élève est sorti de l’école et il est allé au marché.' },
    ],
  },

  challenge: [
    { ask: 'Une chaise est vide. Que demandes-tu ?', image: 'classe', choices: [{ say: [2] }, { say: [4] }, { say: [6] }], answer: 1, hint: 'Cherche مَنْ, « qui ».', explain: 'Qui est sorti de la classe ? مَنْ خَرَجَ مِنَ الْفَصْلِ ؟' },
    { ask: 'Quel trajet veut dire « du jardin à la maison » ?', choices: [{ say: A_LA_MAISON }, { say: DU_JARDIN }], answer: 1, hint: 'Il faut un départ et une arrivée : *min* et *ilâ*.', explain: 'Du jardin à la maison : مِنَ الْحَدِيقَةِ إِلَى الْبَيْتِ' },
    { ask: 'Quelle phrase parle de ce pays ?', image: 'chine', choices: [{ say: DE_FRANCE }, { say: [0] }, { say: [6] }], answer: 2, hint: 'Cherche الصِّين, la Chine.', explain: 'Khadîja vient de Chine et Khâlid vient du Japon.' },
    { ask: 'Le docteur Ḥâmid a encore disparu, avec sa serviette.', image: 'salleDeBain', choices: [{ say: [3] }, { say: [1] }, { say: [5] }], answer: 0, explain: 'Ḥâmid est sorti de la chambre et il est allé à la salle de bain.' },
    { ask: 'Tu racontes : « il est allé ». Quel mot ?', choices: [{ say: SORTI }, { say: VERS }, { say: ALLE }], answer: 2, hint: '*kharaja*, c’est « il est sorti ».', explain: '*dhahaba*, il est allé.' },
    { ask: 'Que raconte le cercle au crayon, sur le vieux globe ?', image: 'france', choices: [{ say: EN_FRANCE }, { say: DE_FRANCE }], answer: 0, hint: 'Cherche ذَهَبَ, « il est allé ».', explain: 'Ḥâmid est allé en France : ذَهَبَ حَامِدٌ إِلَى فَرَنْسَا' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Où allez-vous ?',
    before: 'Toute la journée, on s’est demandé où les gens allaient. Vers la fin du Coran, une question tient en deux mots. Elle s’adresse à ceux qui se détournent du Coran. Tu connais le premier mot, et tu vas reconnaître le second.',
    ar: 'فَأَيْنَ تَذْهَبُونَ',
    tr: 'fa-ayna tadhhabûna',
    fr: 'Où allez-vous donc ?',
    source: 'Coran, sourate at-Takwîr (81), verset 26',
    recited: '081-026',
    after: '*Fa-*, « donc », puis *ayna*, « où ». Dans *tadhhabûna*, cherche les trois lettres de *dhahaba* : ذ ه ب. Le début et la fin ont changé, pour dire « vous allez ». Le récitant s’arrête, et le « a » final ne s’entend pas : *tadhhabûn*.',
  },

  next: 'Pourquoi le professeur est-il allé chez le directeur ? La réponse est posée sur un bureau, au milieu d’une montagne d’objets trouvés. Un livre, une clé, un stylo… À qui est tout cela ?',

  grammar: [
    {
      title: 'Min et ilâ',
      level: 2,
      blocks: [
        { type: 'p', text: '*Min* marque le point de départ, *ilâ* le point d’arrivée. Tous deux sont des prépositions : le nom qui suit prend une *kasra*.' },
        {
          type: 'table',
          head: ['Tout seul', 'Après min ou ilâ', 'Sens'],
          rows: [
            ['الْفَصْلُ (al-faṣlu)', 'مِنَ الْفَصْلِ (mina l-faṣli)', 'de la classe'],
            ['الْمَدْرَسَةُ (al-madrasatu)', 'مِنَ الْمَدْرَسَةِ (mina l-madrasati)', 'de l’école'],
            ['الْمُدِيرُ (al-mudîru)', 'إِلَى الْمُدِيرِ (ila l-mudîri)', 'chez le directeur'],
            ['السُّوقُ (as-sûqu)', 'إِلَى السُّوقِ (ila s-sûqi)', 'au marché'],
          ],
        },
        {
          type: 'ul',
          items: [
            'مِنْ + الْـ devient مِنَ الْـ : deux lettres sans voyelle ne peuvent pas se suivre ici, alors *min* prend un « a ».',
            'Dans إِلَى, on écrit un *yâʾ* sans points, mais on lit « â ».',
          ],
        },
      ],
    },
    {
      title: 'Les premiers verbes',
      level: 2,
      blocks: [
        { type: 'p', text: 'خَرَجَ, *kharaja*, et ذَهَبَ, *dhahaba*, sont au passé, *al-mâḍî*. Trois lettres, trois *fatḥa*. C’est sous cette forme, « il a fait », qu’on cherche un verbe dans un dictionnaire arabe.' },
        {
          type: 'table',
          head: ['Verbe', 'Sens', 'Exemple'],
          rows: [
            ['خَرَجَ (kharaja)', 'il est sorti', 'خَرَجَ الْمُدَرِّسُ (kharaja l-mudarrisu)'],
            ['ذَهَبَ (dhahaba)', 'il est allé', 'ذَهَبَ التَّاجِرُ (dhahaba t-tâjiru)'],
          ],
        },
        { type: 'p', text: 'Celui qui fait l’action finit par *-u* : *al-mudarrisu*, *at-tâjiru*. C’était déjà la règle de la porte, au premier chapitre.' },
      ],
    },
    {
      title: 'Les pronoms',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Pronom', 'Sens'],
          rows: [
            ['أَنَا (anâ)', 'je, moi'],
            ['أَنْتَ (anta)', 'tu, toi, à un homme'],
            ['هُوَ (huwa)', 'il, lui'],
            ['هِيَ (hiya)', 'elle'],
          ],
        },
        { type: 'p', text: 'Avec un verbe, on s’en passe le plus souvent. Le verbe porte déjà la personne.' },
      ],
    },
  ],

  terms: [
    { ar: 'الْمَاضِي', tr: 'al-mâḍî', fr: 'le passé, pour une action déjà faite' },
    { ar: 'الضَّمَائِر', tr: 'aḍ-ḍamâʾir', fr: 'les pronoms : moi, toi, lui, elle' },
    { ar: 'حِوَار', tr: 'ḥiwâr', fr: 'un dialogue' },
  ],
} satisfies Story
