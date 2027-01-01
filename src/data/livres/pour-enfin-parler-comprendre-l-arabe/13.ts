/** Chapitre 13, « Celle-ci, celle-là » : les 10 exemples du cours, la fête des voisins. Les numéros sont ceux de `courses/…/13.json`. */
import type { Glyph } from '../../adventures'
import type { Extrait, Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const CECI = seul('هَذَا', 'hâdhâ')
const CELLE_CI = seul('هَذِهِ', 'hâdhihi')
const CELA = seul('ذَلِكَ', 'dhâlika')
const CELLE_LA = seul('تِلْكَ', 'tilka')
const DE = seul('مِنْ', 'min')
const NON = seul('لَا', 'lâ')
const GRAND = seul('طَوِيل', 'ṭawîl')
const LOIN = seul('بَعِيد', 'baʿîd')
const DOIGT = seul('اسْمُ إِشَارَةٍ', 'ism ishâra')
const VOITURE_DE_QUI: Extrait = { ...seul('سَيَّارَةُ مَنْ هَذِهِ ؟ هَذِهِ سَيَّارَةُ الْمُدِيرِ', 'sayyâratu man hâdhihi ? hâdhihi sayyâratu l-mudîri'), from: 0 }

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })
const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const DOCTEURE = mot('doctoresse', 'طَبِيبَة', 'ṭabîba', 'une femme médecin')
const INFIRMIERE = mot('infirmiere', 'مُمَرِّضَة', 'mumarriḍa', 'une infirmière')
const DIRECTEUR = mot('directeur', 'مُدِير', 'mudîr', 'un directeur')
const PROFESSEUR = mot('professeur', 'مُدَرِّس', 'mudarris', 'un professeur')
const INDE = mot('inde', 'الْهِنْد', 'al-hind', 'l’Inde')
const JAPON = mot('japon', 'الْيَابَان', 'al-yâbân', 'le Japon')
const COQ = mot('coq', 'دِيكٌ', 'dîkun', 'un coq')
const POULE = mot('poule', 'دَجَاجَةٌ', 'dajâjatun', 'une poule')
const CANARD = mot('canard', 'بَطَّةٌ', 'baṭṭatun', 'un canard, une cane')
const OEUF = mot('oeuf', 'بَيْضَةٌ', 'bayḍatun', 'un œuf')
const MONTRE = mot('montre', 'سَاعَةٌ', 'sâʿatun', 'une montre')
const VOITURE = mot('voiture', 'سَيَّارَةٌ', 'sayyâratun', 'une voiture')
const MARMITE = mot('marmite', 'الْقِدْرُ', 'al-qidru', 'la marmite', seul('الْمِلْعَقَةُ فِي الْقِدْرِ', 'al-milʿaqatu fî l-qidri'))

export default {
  host: 'Laylâ',
  cover: {
    decor: 'hauteur',
    text: [
      'Sur la place, on a tendu des fanions d’une maison à l’autre. C’est la fête des voisins. Laylâ s’est postée sur la terrasse avec son cahier : aujourd’hui, elle veut apprendre le nom de toutes les dames de la rue.',
      'Celles d’en bas, juste sous le mur, c’est facile : *hâdhihi*. Mais il y en a d’autres, tout au fond, près des tables. Il lui manque un mot. Et pendant ce temps, dans l’herbe, il y a un œuf que personne n’a pondu.',
    ],
    people: [
      { who: 'layla', text: 'veut rencontrer tout le monde, dans l’ordre.' },
      { who: 'ibrahim', text: 'connaît chaque voisine, et surtout son gâteau.' },
      { who: 'yusuf', text: 'vient de marcher à côté d’un œuf.' },
    ],
    goals: ['montrer une chose féminine au loin : *tilka*', 'choisir parmi les quatre mots qui montrent', 'demander « qui est-ce ? »'],
  },

  scenes: [
    {
      title: 'Du haut de la terrasse',
      decor: 'voisines',
      text: [
        'Laylâ tend le doigt vers la fille en bleu-vert, là-bas, près de la première table. Elle a l’impression de la connaître.',
        layla([0, 0], 'Et celle-là, qui est-ce ?'),
        ibrahim([0, 1], 'Celle-là, c’est Fâṭima.'),
        '— Fâṭima de l’école ! De si loin, je ne voyais que ses mains. Elle parle beaucoup avec les mains.',
        '— Tu as dit *tilka*, remarque Yûsuf. Pas *hâdhihi*.',
        '— Elle est loin, répond Ibrâhîm, comme si c’était évident.',
        'Laylâ écrit *tilka*, trace une flèche, et teste aussitôt. Sous le mur, une dame en blanc. Un peu plus loin, une dame en rose.',
        ibrahim([1], 'Celle-ci est médecin et celle-là est infirmière.'),
        'Près des tables, la mère d’Anas décroche un fanion sans même lever les bras. À côté d’elle, la grand-mère d’Anas lui arrive au coude.',
        layla([3], 'Celle-ci est grande et celle-là est petite.'),
        'La grand-mère lève la tête, met une main sur sa hanche, et leur fait signe de descendre. Elle a l’ouïe très fine.',
      ],
      note: {
        title: '*Tilka*, celle qui est loin',
        formulas: [
          {
            parts: [
              { ar: 'تِلْكَ', tr: 'tilka', fr: 'celle-là (est)' },
              { ar: 'فَاطِمَةُ', tr: 'fâṭimatu', fr: 'Fâṭima' },
            ],
            result: { say: [0, 1], fr: 'Celle-là, c’est Fâṭima.' },
          },
        ],
        words: [
          { say: CELLE_CI, fr: 'celle-ci, près' },
          { say: CELLE_LA, fr: 'celle-là, loin' },
        ],
        points: [
          'Tu avais *hâdhâ* et *dhâlika* pour le masculin, près et loin. Tu avais *hâdhihi* pour le féminin tout près. *Tilka* complète la série.',
          'Le métier s’accorde : *ṭabîbatun*, *mumarriḍatun*, avec un ة pour une femme.',
          'La taille aussi : *ṭawîlatun*, grande ; *qaṣîratun*, petite.',
        ],
        mouth: '*tilka* est tout court : *til*, puis *ka*. Rien à étirer.',
      },
      practice: {
        kind: 'choix',
        title: 'Près ou loin ?',
        intro: 'Mesure des yeux, puis réponds.',
        rounds: [
          { ask: 'Une dame est tout au bout de la place. Quel mot ?', image: 'infirmiere', choices: [{ say: CELLE_CI }, { say: CELLE_LA }], answer: 1, explain: '*tilka*, celle-là, au loin.' },
          { ask: 'Lis. Quel métier fait celle qui est loin ?', say: [1], choices: [DOCTEURE, INFIRMIERE], answer: 1, hint: 'Lis après تِلْكَ.', explain: '*tilka mumarriḍatun*, celle-là est infirmière.' },
          { ask: 'Une voisine te tend la main. Quel mot ?', image: 'doctoresse', choices: [{ say: CELLE_CI }, { say: CELLE_LA }], answer: 0, explain: '*hâdhihi*, celle-ci, tout près.' },
          { ask: 'Comment est celle qui est tout près ?', say: [3], choices: [{ label: 'grande', say: GRAND }, { label: 'loin', say: LOIN }], answer: 0, explain: '*hâdhihi ṭawîlatun*, celle-ci est grande.' },
          { ask: 'Tu ne reconnais pas celle-là. Que demandes-tu ?', choices: [{ say: [0, 0] }, { say: [6, 0] }], answer: 0, hint: '« Qui », c’est مَنْ.', explain: '*wa-man tilka ?* Et celle-là, qui est-ce ?' },
        ],
      },
    },

    {
      title: 'La plus longue table du monde',
      decor: 'festin',
      text: [
        'En bas, ça sent le cumin, le beurre et le sucre chaud. Deux mères de l’école servent côte à côte, celle de Fâṭima et celle de Khâlid. Elles ne parlent pas encore la même langue. Alors elles se font goûter leurs plats, en hochant la tête.',
        ibrahim([2], 'Celle-ci vient de l’Inde et celle-là vient du Japon.'),
        'Au bout de la table, deux hommes ont retiré leur montre et poussé les assiettes. C’est l’heure du bras de fer. Yûsuf montre du menton celui qui rit.',
        yusuf([4, 0], 'Qui est-ce ?'),
        ibrahim([4, 1], 'C’est Ḥâmid.'),
        '— Ton père ? Il garde sa blouse même pour jouer ! Et l’autre ?',
        yusuf([4, 2], 'Et celui-là, qui est-ce ?'),
        ibrahim([4, 3], 'Celui-là, c’est ʿAlî.'),
        '— ʿAlî à la belle montre ! s’écrie Laylâ.',
        'Justement, les montres sont posées sur la nappe. ʿAbbâs a mis la sienne avec. Il faut les rendre, et ʿAmmâr n’a pas laissé d’étiquettes.',
        yusuf([8, 0], 'Est-ce la montre de ʿAbbâs ?'),
        ibrahim([8, 1, 3], 'Non, c’est la montre de Ḥâmid ; celle-là est la montre de ʿAbbâs.'),
      ],
      note: {
        title: 'Les quatre mots qui montrent',
        points: [
          'Masculin, près : *hâdhâ*. Masculin, loin : *dhâlika*.',
          'Féminin, près : *hâdhihi*. Féminin, loin : *tilka*.',
          'Pour demander qui est quelqu’un, mets *man* devant : *man hâdhâ ?*, *man tilka ?*',
          'Un petit truc : dans *dhâlika* et *tilka*, le *-ka* de la fin te pousse au loin.',
        ],
        words: [
          { say: CECI, fr: 'celui-ci, près' },
          { say: CELA, fr: 'celui-là, loin' },
        ],
        travel: '*al-hind*, c’est l’Inde. Une « tamarinde », le fruit, c’est *tamr hindî* : la datte de l’Inde.',
      },
      practice: {
        kind: 'choix',
        title: 'Rends les montres',
        intro: 'Quatre mots, un seul est le bon.',
        rounds: [
          { ask: 'D’où vient celle qui est tout près ?', say: [2], choices: [JAPON, INDE], answer: 1, hint: 'Lis entre هَذِهِ et وَتِلْكَ.', explain: '*mina l-hindi*, de l’Inde.' },
          { ask: 'Un homme, au loin. Quel mot ?', choices: [{ say: CELLE_LA }, { say: CELA }, { say: CECI }], answer: 1, explain: '*dhâlika*, celui-là.' },
          { ask: 'Une montre, au loin. Quel mot ?', image: 'montre', choices: [{ say: CELLE_LA }, { say: CELA }], answer: 0, hint: '*Sâʿa* finit par ة.', explain: '*tilka sâʿatun*.' },
          { ask: 'On te demande si cette montre est à ʿAbbâs. C’est celle de Ḥâmid.', image: 'montre', choices: [{ say: [8, 1, 3] }, { say: [4, 1] }], answer: 0, explain: 'لَا، هَذِهِ سَاعَةُ حَامِدٍ' },
          { ask: 'Qui est celui-là ?', say: [4, 2], choices: [{ say: [4, 3] }, { say: [0, 1] }], answer: 0, hint: 'ذَلِكَ parle d’un homme.', explain: '*dhâlika ʿaliyyun*, celui-là, c’est ʿAlî.' },
        ],
      },
    },

    {
      title: 'L’œuf de personne',
      decor: 'oeuf13',
      text: [
        'Yûsuf recule d’un pas, un beignet dans chaque main, et s’arrête, un pied en l’air. Sous l’arbre, dans l’herbe, quelque chose de blanc.',
        yusuf([6, 0], 'Qu’est-ce que c’est, là-bas ?'),
        layla([6, 1], 'C’est un œuf.'),
        'Il est encore tiède. Laylâ se souvient de l’âne : on ne garde pas une chose perdue, on cherche à qui elle est. Yûsuf décide d’interroger les suspects. Il y en a deux, juste là, qui picorent les miettes.',
        ibrahim([9], 'Celui-là est un coq et celle-là est une poule.'),
        '— Le coq est innocent, dit Yûsuf. Reste la poule.',
        'Mais la poule, elle, a déjà ses œufs. Le paysan la connaît : elle pond toujours dans son chapeau. Et le sien est brun, pas blanc. À ce moment, quelqu’un traverse la place en se dandinant, l’air très pressé.',
        yusuf([5, 0], 'Est-ce une poule, là-bas ?'),
        ibrahim([5, 1, 2], 'Non, c’est une cane.'),
        'La cane s’arrête. Elle regarde l’œuf. Elle regarde Yûsuf. Puis elle repart, plus vite encore, vers la rue.',
      ],
      note: {
        title: 'Les bêtes ont aussi leur ة',
        formulas: [
          {
            parts: [
              { ar: 'أَ', tr: 'a', fr: 'est-ce que' },
              { ar: 'تِلْكَ', tr: 'tilka', fr: 'cela (est)' },
              { ar: 'دَجَاجَةٌ', tr: 'dajâjatun', fr: 'une poule' },
            ],
            result: { say: [5, 0], fr: 'Est-ce une poule, là-bas ?' },
          },
        ],
        points: [
          '*Dajâja*, *baṭṭa*, *bayḍa* : la poule, la cane et l’œuf finissent par ة. Au loin, on les montre avec *tilka*.',
          '*Dîk*, le coq, est masculin : *dhâlika dîkun*.',
          'Pour une chose, on demande *mâ*. Pour une personne, *man*. *Mâ tilka ?*, qu’est-ce que c’est ? *Man tilka ?*, qui est-ce ?',
        ],
        mouth: '*baṭṭatun* : un *ṭ* lourd et doublé. La langue s’appuie, attend, puis lâche.',
      },
      practice: {
        kind: 'choix',
        title: 'L’interrogatoire',
        intro: 'Un œuf, trois suspects.',
        rounds: [
          { ask: 'Qu’a trouvé Yûsuf ?', say: [6, 1], choices: [POULE, OEUF, CANARD], answer: 1, explain: '*bayḍatun*, un œuf.' },
          { ask: 'Lis. Qui est nommé en premier ?', say: [9], choices: [COQ, POULE, CANARD], answer: 0, explain: '*dhâlika dîkun*, celui-là est un coq.' },
          { ask: 'Est-ce une poule ?', image: 'canard', say: [5, 0], choices: [{ say: [5, 1, 2] }, { say: [6, 1] }], answer: 0, explain: 'لَا، تِلْكَ بَطَّةٌ : non, c’est une cane.' },
          { ask: 'Une chose brille au loin, tu ne sais pas ce que c’est.', choices: [{ say: [6, 0] }, { say: [0, 0] }], answer: 0, hint: 'Pour une chose, on demande مَا.', explain: '*mâ tilka ?*' },
        ],
      },
    },

    {
      title: 'La voiture bleue',
      decor: 'bleue',
      text: [
        'Ils la suivent sur la pointe des pieds. Yûsuf porte l’œuf dans son bonnet. La cane passe sous un banc, contourne deux voitures garées le long du trottoir, et disparaît.',
        layla(VOITURE_DE_QUI, 'À qui est cette voiture ?'),
        ibrahim([7], 'Celle-ci est la voiture du professeur et celle-là est la voiture du directeur.'),
        'La violette est bien fermée. Mais la bleue… Il fait chaud, et le directeur a laissé la portière entrouverte. On entend un petit bruit à l’intérieur. Comme quelqu’un qui parle tout seul, la bouche pleine.',
        'Cheikh Bilâl arrive justement, ses clés à la main, une part de gâteau dans l’autre. Il doit rentrer. Il a une réunion.',
        '— Attendez ! crie Ibrâhîm. Ne vous asseyez pas !',
      ],
      note: {
        title: 'Montrer ce qui est à quelqu’un',
        formulas: [
          {
            parts: [
              { ar: 'تِلْكَ', tr: 'tilka', fr: 'celle-là (est)' },
              { ar: 'سَيَّارَةُ', tr: 'sayyâratu', fr: 'la voiture' },
              { ar: 'الْمُدِيرِ', tr: 'l-mudîri', fr: 'du directeur' },
            ],
            result: { say: [7], fr: 'Celle-ci est la voiture du professeur et celle-là est la voiture du directeur.' },
          },
        ],
        points: [
          'Le directeur est un homme, pourtant on dit *tilka*. On montre la voiture, et *sayyâra* est féminin.',
          'Le premier nom décide de tout, comme pour la clé de la voiture.',
          '*Wa-tilka* : le *wa-*, « et », se colle au mot qui suit.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Sur le trottoir',
        intro: 'Attention où tu t’assieds.',
        rounds: [
          { ask: 'Lis. À qui est la voiture la plus proche ?', say: [7], choices: [DIRECTEUR, PROFESSEUR], answer: 1, hint: 'Cherche après هَذِهِ.', explain: '*hâdhihi sayyâratu l-mudarrisi*, celle-ci est la voiture du professeur.' },
          { ask: 'Au loin, la voiture du directeur. Quel mot ?', image: 'voiture', choices: [{ say: CELA }, { say: CELLE_LA }], answer: 1, hint: 'Que montres-tu ? La voiture.', explain: '*tilka sayyâratu l-mudîri*.' },
          { ask: 'Au loin, le directeur lui-même. Quel mot ?', image: 'directeur', choices: [{ say: CELA }, { say: CELLE_LA }], answer: 0, explain: '*dhâlika l-mudîru*, c’est le directeur.' },
          { ask: 'Qui est entré dans la voiture ?', say: CANARD.say, choices: [COQ, CANARD, POULE], answer: 1, explain: '*baṭṭatun*, une cane.' },
        ],
      },
    },

    {
      title: 'Vingt-huit jours',
      decor: 'couveuse',
      text: [
        'Sur le siège du directeur, bien au milieu, il y a un nid. Dans le nid, trois œufs. Sur les œufs, la cane, qui les regarde tous comme s’ils étaient en retard.',
        'Yûsuf glisse le quatrième œuf à sa place. Elle le retourne du bec, l’inspecte, et s’assied dessus.',
        'Le directeur ne dit rien. Il regarde sa voiture. Il regarde sa montre. « Combien de temps, pour des canetons ? » demande-t-il enfin. Le paysan compte sur ses doigts. Vingt-huit jours.',
        'Alors cheikh Bilâl, directeur de l’école, enlève sa clé du trousseau, referme la portière tout doucement, et s’en va à pied à sa réunion, son gâteau à la main.',
        'Le lendemain, on trouvera un panneau sur le pare-brise. Il ne dit pas « Voiture du directeur ». Il dit :',
        ibrahim([5, 2], 'Celle-là est une cane.'),
        'Quant à Laylâ, elle referme son cahier. Elle voulait le nom de toutes les voisines. Il lui en manque une. Comment appelle-t-on une cane ?',
      ],
      practice: {
        kind: 'oral',
        title: 'Au tour des voisins',
        intro: 'Écoute la question, réponds par une phrase entière, puis vérifie.',
        cards: [
          { image: 'infirmiere', question: [0, 0], reply: [0, 1], fr: 'Et celle-là, qui est-ce ? Celle-là, c’est Fâṭima.' },
          { image: 'medecin', question: [4, 0], reply: [4, 1], fr: 'Qui est-ce ? C’est Ḥâmid.' },
          { image: 'canard', question: [5, 0], reply: [5, 1, 2], fr: 'Est-ce une poule ? Non, c’est une cane.' },
          { image: 'oeuf', question: [6, 0], reply: [6, 1], fr: 'Qu’est-ce que c’est ? C’est un œuf.' },
          { image: 'voiture', question: VOITURE_DE_QUI, reply: [7], fr: 'À qui est cette voiture ? Celle-ci est la voiture du professeur et celle-là est la voiture du directeur.' },
          { image: 'montre', question: [8, 0], reply: [8, 1, 3], fr: 'Est-ce la montre de ʿAbbâs ? Non, c’est la montre de Ḥâmid ; celle-là est la montre de ʿAbbâs.' },
        ],
      },
    },
  ],

  words: [
    { place: 'Les gens de la fête', items: [DOCTEURE, INFIRMIERE, DIRECTEUR, PROFESSEUR] },
    { place: 'Dans l’herbe', items: [COQ, POULE, CANARD, OEUF] },
    { place: 'Sur la table', items: [MARMITE, MONTRE] },
    { place: 'Autour', items: [VOITURE, INDE, JAPON] },
  ],

  small: [petit(CECI, 'celui-ci'), petit(CELLE_CI, 'celle-ci'), petit(CELA, 'celui-là'), petit(CELLE_LA, 'celle-là'), petit(DE, 'de, depuis'), petit(NON, 'non'), petit(GRAND, 'grand, long'), petit(LOIN, 'loin')],

  keep: [
    'Une chose féminine au loin se montre avec *tilka*.',
    'Quatre mots suffisent : *hâdhâ*, *hâdhihi* tout près ; *dhâlika*, *tilka* au loin.',
    'Devant deux noms collés, regarde le premier : *tilka sayyâratu l-mudîri*.',
    '*Man* pour une personne, *mâ* pour une chose.',
  ],

  writing: {
    copy: [[6, 1], [1], [9]],
    tip: 'تِلْكَ s’écrit d’un seul geste : le ت et ses deux points, le ل bien droit, puis le ك de fin, avec son petit signe à l’intérieur.',
    dictation: [
      { say: [6, 1], fr: 'C’est un œuf.' },
      { say: [0, 1], fr: 'Celle-là, c’est Fâṭima.' },
      { say: [1], fr: 'Celle-ci est médecin et celle-là est infirmière.' },
      { say: [9], fr: 'Celui-là est un coq et celle-là est une poule.' },
      { say: [2], fr: 'Celle-ci vient de l’Inde et celle-là vient du Japon.' },
    ],
  },

  challenge: [
    { ask: 'Une poule, tout au fond du pré. Quel mot ?', image: 'poule', choices: [{ say: CELLE_CI }, { say: CELLE_LA }, { say: CELA }], answer: 1, explain: '*tilka dajâjatun*.' },
    { ask: 'Un coq, à tes pieds. Quel mot ?', image: 'coq', choices: [{ say: CECI }, { say: CELLE_CI }], answer: 0, explain: '*hâdhâ dîkun*.' },
    { ask: 'Lis. D’où vient celle qui est loin ?', say: [2], choices: [INDE, JAPON], answer: 1, hint: 'Lis après تِلْكَ.', explain: '*wa-tilka mina l-yâbâni*, et celle-là vient du Japon.' },
    { ask: 'Le directeur veut démarrer. Que lui montres-tu ?', image: 'canard', choices: [{ say: [5, 1, 2] }, { say: [0, 1] }], answer: 0, explain: 'تِلْكَ بَطَّةٌ : c’est une cane !' },
    { ask: 'Comment appelle-t-on ces mots qui montrent du doigt ?', choices: [{ say: DOIGT }, { say: LOIN }], answer: 0, explain: '*ism ishâra*, le nom qui montre.' },
    { ask: 'Lis. À qui est la voiture au loin ?', say: [7], choices: [PROFESSEUR, DIRECTEUR], answer: 1, explain: '*tilka sayyâratu l-mudîri*.' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Voilà les versets',
    before: 'Une cane au fond de la place, une voiture, une voisine : *tilka*. Le Coran emploie le même mot au début de plusieurs sourates, pour montrer ses propres versets.',
    ar: 'تِلْكَ آيَاتُ الْكِتَابِ الْمُبِينِ',
    tr: 'tilka âyâtu l-kitâbi l-mubîni',
    fr: 'Voilà les versets du Livre clair.',
    source: 'Coran, sourate ash-Shuʿarâʾ (26), verset 2',
    recited: '026-002',
    after: '*Âyât*, les versets, puis *al-kitâbi*, « du Livre » : deux noms collés, comme *sayyâratu l-mudîri*. Un seul verset se dit *âya*, avec un ة. *Tilka* montre ici plusieurs choses à la fois, une règle que tu verras plus loin. Beaucoup y entendent aussi une façon de placer ces versets très haut.',
  },

  next: 'La fête finie, ʿAlî invite tout le monde à boire un thé. Il a une belle montre, on le savait. Il a aussi un gros album rouge, et la première page fait crier Ibrâhîm. « Mais… c’est toi, ce bébé ? »',

  grammar: [
    {
      title: 'Les noms qui montrent',
      level: 2,
      blocks: [
        { type: 'p', text: 'Un mot qui montre s’appelle *ism ishâra*, « nom de désignation ».' },
        {
          type: 'table',
          head: ['', 'Tout près', 'Au loin'],
          rows: [
            ['Masculin', 'هَذَا (hâdhâ)', 'ذَلِكَ (dhâlika)'],
            ['Féminin', 'هَذِهِ (hâdhihi)', 'تِلْكَ (tilka)'],
          ],
        },
        { type: 'p', text: 'Le « â » de *hâdhâ*, *hâdhihi* et *dhâlika* s’entend long, mais aucune lettre ne le montre. *Tilka*, lui, n’a que des voyelles courtes.' },
      ],
    },
    {
      title: 'Des paires à retenir',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Mot', 'Son contraire', 'Sens'],
          rows: [
            ['طَوِيلَةٌ (ṭawîlatun)', 'قَصِيرَةٌ (qaṣîratun)', 'grande, petite'],
            ['دِيكٌ (dîkun)', 'دَجَاجَةٌ (dajâjatun)', 'coq, poule'],
          ],
        },
        { type: 'p', text: '*Qaṣîra* parle de la taille d’une personne ou de la longueur d’une chose. Pour l’âge ou la grosseur, on dit *ṣaghîra*.' },
      ],
    },
  ],

  terms: [
    { ar: 'اسْمُ إِشَارَةٍ', tr: 'ism ishâra', fr: 'un mot qui montre' },
    { ar: 'مُذَكَّر', tr: 'mudhakkar', fr: 'masculin' },
    { ar: 'مُؤَنَّث', tr: 'muʾannath', fr: 'féminin' },
  ],
} satisfies Story
