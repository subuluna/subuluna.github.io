/** Chapitre 20, « Le nouveau » : les 8 exemples du cours, un garçon qui sort par la fenêtre et quatre œufs qui craquent. Les numéros sont ceux de `courses/…/20.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { I, L, SAID, Y, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Laylâ',
  cover: {
    decor: 'fenetre20',
    text: [
      'Un garçon inconnu entre dans la classe. Il s’incline. Il traverse la pièce, monte sur le rebord de la fenêtre, et disparaît dans la cour. Le tout en six secondes, sans un mot.',
      'Pour parler de quelqu’un dont on ne sait pas le nom, il faut des mots précis : le nouveau, le grand, le petit, celui qui est avec toi, celui qui vient de sortir. C’est exactement ce que tu vas apprendre, et tu en auras besoin très vite.',
    ],
    people: [
      { who: 'layla', text: 'a trois questions et un crayon.' },
      { who: 'yusuf', text: 'veut apprendre à sortir comme lui.' },
      { who: 'ibrahim', text: 'compte les jours sur ses doigts : vingt-sept.' },
    ],
    goals: ['dire « le nouvel élève » : *aṭ-ṭâlibu l-jadîdu*', 'montrer quelqu’un : *alladhî…*, celui qui…', 'savoir qui est nouveau, le fils ou le directeur'],
  },
  scenes: [
    scene(
      'Six secondes',
      'classe20',
      [
        '— Qui était-ce ? demande Yûsuf, admiratif.',
        'Le maître écrit la date, très calme, comme si cela arrivait tous les mardis.',
        SAID([0], 'Le nouvel étudiant est studieux.'),
        '— Studieux ? dit Laylâ. Il est sorti par la fenêtre !',
        '— Il avait une urgence scientifique, répond le maître. C’est ce qu’il a écrit sur ce papier.',
        'Le papier passe de main en main. On y lit, en grosses lettres : « Aujourd’hui ou demain. » Rien d’autre.',
        'Ibrâhîm pâlit un peu. Il cache ses doigts sous la table, et il recompte. Vingt-sept. Il lève les yeux vers la fenêtre ouverte. Il y a donc quelqu’un d’autre, dans cette école, qui tient les comptes.',
      ],
      choix(
        'Qui est-ce ?',
        'Décris-le, il est déjà loin.',
        r('Que dit le maître du nouvel élève ?', [fr('il est studieux', { ar: 'مُجْتَهِد', tr: 'mujtahid' }), fr('il est paresseux', { ar: 'كَسْلَان', tr: 'kaslân' })], 0, '*mujtahidun*, studieux.', { say: [0] }),
        r('Quel mot veut dire « nouveau » ?', [c({ ar: 'جَدِيدٌ', tr: 'jadîd' }), c({ ar: 'قَدِيم', tr: 'qadîm' })], 0, '*jadîd*. *Qadîm*, c’est « ancien ».', { image: 'garcon' }),
        r('Par où est-il sorti ?', [W.porte, W.fenetre], 1, '*nâfidhatun*, une fenêtre.', { say: W.fenetre.say }),
      ),
      note(
        'Un nouvel élève, le nouvel élève',
        [f([0], 'Le nouvel étudiant est studieux.', 'الطَّالِبُ | aṭ-ṭâlibu | l’étudiant', 'الْجَدِيدُ | l-jadîdu | nouveau', 'مُجْتَهِدٌ | mujtahidun | (est) studieux')],
        [
          'Si le nom porte *al-*, celui qui le décrit porte *al-* aussi : *aṭ-ṭâlibu l-jadîdu*. Mot à mot : « l’élève, le nouveau ».',
          'Le mot sans *al-*, à la fin, donne la nouvelle : il est studieux.',
          'Compare : *ṭâlibun jadîdun*, un nouvel élève, n’importe lequel. *Aṭ-ṭâlibu l-jadîdu*, celui qu’on connaît, enfin presque.',
        ],
      ),
    ),
    scene(
      'Un homme immense',
      'portail20',
      [
        'À midi, un homme immense sort de l’école. Il baisse la tête sous le portail, et il la baisse encore sous la branche. Il tient un marteau et un clou. Derrière lui, un garçon marche exactement comme lui, avec des pas trois fois trop longs. C’est l’élève de la fenêtre !',
        L([4], 'Qui est cet homme grand qui vient de sortir de l’école ?'),
        Y([5], 'Et qui est le petit garçon ?'),
        'Personne ne sait. L’homme monte dans une voiture jaune, brillante comme un citron.',
        Y([6], 'À qui est cette belle voiture ?'),
        'Le garçon, lui, ne monte pas. Il salue de la main, et il court… vers l’arrière de l’école. Au mur du portail, l’homme a cloué une affiche. Elle est écrite si haut que seuls les chameaux pourraient la lire.',
      ],
      choix(
        'Au portail',
        'Montre la bonne personne.',
        r('De qui parle Laylâ ?', [W.homme, W.garcon], 0, '*ar-rajulu ṭ-ṭawîlu*, l’homme grand.', { say: [4] }),
        r('Comment est le garçon ?', [fr('petit', { ar: 'صَغِيرٌ', tr: 'ṣaghîrun' }), fr('grand', { ar: 'طَوِيلٌ', tr: 'ṭawîl' })], 0, '*al-waladu ṣ-ṣaghîru*, le petit garçon.', { say: [5] }),
        r('Yûsuf demande à qui est la voiture.', [c([6]), c([4])], 0, 'لِمَنْ تِلْكَ السَّيَّارَةُ الْجَمِيلَةُ ؟', { image: 'voiture' }),
        r('Quel mot veut dire « grand de taille » ?', [c({ ar: 'طَوِيلٌ', tr: 'ṭawîl' }), c({ ar: 'جَمِيل', tr: 'jamîl' })], 0, '*ṭawîl*. *Jamîl*, c’est « beau ».'),
      ),
      note(
        'Celui qui…',
        [f([4], 'Qui est cet homme grand qui vient de sortir de l’école ?', 'مَنْ ذَلِكَ الرَّجُلُ الطَّوِيلُ | man dhâlika r-rajulu ṭ-ṭawîlu | qui est cet homme grand', 'الَّذِي | lladhî | qui', 'خَرَجَ الْآنَ | kharaja l-âna | est sorti maintenant', 'مِنَ الْمَدْرَسَةِ | mina l-madrasati | de l’école')],
        [
          '*Alladhî* relie un homme à ce qu’il a fait : l’homme qui est sorti. On l’écrit avec un seul ل, malgré la *chadda*.',
          'La phrase est longue ? Coupe-la à *alladhî*. Avant : qui ? Après : qu’a-t-il fait ?',
          '*Tilka s-sayyâratu l-jamîlatu* : « cette voiture, la belle ». Avec *tilka*, tout le monde prend *al-*.',
        ],
        { words: [{ say: { ar: 'الَّذِي', tr: 'alladhî' }, fr: 'qui, celui qui' }, { say: { ar: 'خَرَجَ', tr: 'kharaja' }, fr: 'il est sorti' }] },
      ),
    ),
    scene(
      'Pour lire l’affiche',
      'chaise20',
      [
        '— Une chaise, ordonne Yûsuf. Il me faut une chaise.',
        'Il y en a une au fond de la cour, contre le mur, celle que personne ne prend jamais.',
        Y([7, 0], 'Où est la chaise cassée ?'),
        L([7, 1], 'Elle est là-bas.'),
        '— Cassée comment ?',
        '— Cassée comme une chaise à trois pieds.',
        'Yûsuf monte quand même. La chaise penche à gauche. Laylâ la retient à droite. Ibrâhîm retient Laylâ. Au sommet de cette tour, Yûsuf lit à voix haute : « Appartement à louer. Cinq chambres. Vue sur tout. Demander monsieur Ḥasan, le grand. »',
        'Laylâ recopie chaque mot dans son cahier étoilé. Elle ne sait pas encore pourquoi. Puis le quatrième pied, celui qui n’existe pas, se rappelle à leur souvenir.',
      ],
      choix(
        'Trois pieds',
        'Tiens-toi au mur.',
        r('Que cherchent-ils ?', [W.chaise, W.voiture], 0, '*al-kursiyyu l-maksûru*, la chaise cassée.', { say: [7, 0] }),
        r('Elle n’est pas ici. Que répond Laylâ ?', [c([7, 1]), c([2])], 0, '*huwa hunâka*, elle est là-bas.', { image: 'chaise' }),
        r('Quel mot veut dire « ici » ?', [c({ ar: 'هُنَا', tr: 'hunâ' }), c({ ar: 'هُنَاكَ', tr: 'hunâka' })], 0, '*hunâ*, ici ; *hunâka*, là-bas.'),
      ),
      note(
        'La chaise cassée, la chaise est cassée',
        [f([7, 0], 'Où est la chaise cassée ?', 'أَيْنَ | ayna | où (est)', 'الْكُرْسِيُّ | l-kursiyyu | la chaise', 'الْمَكْسُورُ | l-maksûru | cassée')],
        [
          'Un petit *al-* change tout. *Al-kursiyyu l-maksûru*, « la chaise cassée » : on la désigne. *Al-kursiyyu maksûrun*, « la chaise est cassée » : on prévient.',
          'Yûsuf aurait préféré qu’on le prévienne.',
        ],
      ),
    ),
    scene(
      'Le fils de qui ?',
      'arriere20',
      [
        'Derrière l’école, sous un vieux drap, dort la voiture bleue du directeur. Sur le siège, la cane couve ses quatre œufs depuis bientôt un mois. Et, accroupi devant la portière, le nez contre la vitre, il y a quelqu’un.',
        L([3], 'Qui est celui qui est avec toi ?'),
        '— Avec moi ? dit le garçon. Il n’y a que la cane.',
        '— Et toi, tu es qui ?',
        'Il se relève et s’incline. Il s’appelle Ṭâriq. Il vit au bord de la mer, il est arrivé hier. Il pose fièrement la main sur la voiture bleue.',
        I([1], 'Le fils du nouveau directeur.'),
        '— Le nouveau fils du directeur ? demande Yûsuf.',
        '— Non. Le directeur est nouveau. Moi, j’ai huit ans.',
      ],
      choix(
        'Qui est nouveau ?',
        'Un seul mot, deux personnes possibles.',
        r('Qui est le père de Ṭâriq ?', [W.directeur, W.homme], 0, '*ibnu l-mudîri*, le fils du directeur.', { say: [1] }),
        r('Écoute la fin de *jadîdi*. Qui est nouveau ?', [fr('le fils', { ar: 'ابْن', tr: 'ibn' }), fr('le directeur', { ar: 'مُدِير', tr: 'mudîr' })], 1, '*al-mudîri l-jadîdi* : les deux finissent par *-i*, ils vont ensemble.', { say: [1] }),
        r('Tu vois un ami avec un inconnu. Que demandes-tu ?', [c([3]), c([7, 0])], 0, 'مَنِ الَّذِي مَعَكَ ؟', { image: 'garcon' }),
      ),
      note(
        'La fin du mot te le dit',
        [f([1], 'Le fils du nouveau directeur.', 'ابْنُ | ibnu | le fils', 'الْمُدِيرِ | l-mudîri | du directeur', 'الْجَدِيدِ | l-jadîdi | nouveau')],
        [
          'En français, « le fils du nouveau directeur » et « le nouveau fils » se distinguent par la place. En arabe, c’est la dernière voyelle qui parle.',
          '*Ibnu l-mudîr-i l-jadîd-i* : deux *-i*, donc le directeur est nouveau. *Ibnu l-mudîri l-jadîd-u* : *-u* comme *ibnu*, donc c’est le fils.',
        ],
        { mouth: '*mani lladhî* : devant *alladhî*, *man* prend un petit « i » pour ne pas trébucher. C’est le même « i » que dans *mani l-waladu*.' },
      ),
    ),
    scene(
      'Le vingt-huitième jour',
      'oeufs20',
      [
        'Le lendemain, cinq têtes se serrent contre la vitre. La cinquième est celle du cheikh Bilâl, qui est « passé par hasard », avec un gâteau et une serviette.',
        'Un œuf tremble. *Toc.* Une étoile apparaît sur la coquille. *Toc, toc.* Puis un bec, pas plus grand qu’un grain de riz.',
        'Le directeur prend son plus beau registre, celui des élèves. Il veut écrire quatre noms à la suite. Sa plume fait *crac*.',
        I([2], 'Le stylo est cassé.'),
        'Alors Ibrâhîm sort de sa poche le stylo au pansement. Le maître le lui avait prêté, « au cas où il se passerait quelque chose d’important ».',
        'Ce soir-là, dans le registre de l’école, il y a quatre élèves de plus. Dans la colonne « adresse », le directeur a écrit : *ma voiture*.',
      ],
      oral(
        'Le registre',
        dire('chaise', [7, 0], [7, 1], 'Où est la chaise cassée ? Elle est là-bas.'),
        dire('garcon', { ar: 'مَنْ هَذَا ؟ هَذَا وَلَدٌ', tr: 'man hâdhâ ? hâdhâ waladun', from: 0 }, [0], 'Qui est-ce ? Le nouvel étudiant est studieux.'),
        dire('directeur', { ar: 'مَنْ هَذَا ؟ هَذَا رَجُلٌ', tr: 'man hâdhâ ? hâdhâ rajulun', from: 0 }, [1], 'Qui est-ce ? Le fils du nouveau directeur.'),
        dire('stylo', { ar: 'مَا هَذَا ؟ هَذَا بَيْتٌ', tr: 'mâ hâdhâ ? hâdhâ baytun', from: 0 }, [2], 'Qu’est-ce que c’est ? Le stylo est cassé.'),
      ),
    ),
  ],
  words: [
    { place: 'Des gens', items: [W.garcon, W.homme, W.directeur] },
    { place: 'À l’école', items: [W.chaise, W.stylo, W.porte, W.fenetre] },
    { place: 'Dehors', items: [W.voiture, W.canard, W.oeuf] },
  ],
  small: [petit({ ar: 'الَّذِي', tr: 'alladhî' }, 'qui, celui qui'), petit({ ar: 'مَعَ', tr: 'maʿa' }, 'avec'), petit({ ar: 'هُنَا', tr: 'hunâ' }, 'ici'), petit({ ar: 'هُنَاكَ', tr: 'hunâka' }, 'là-bas'), petit({ ar: 'عِنْدَ', tr: 'ʿinda' }, 'chez, auprès de'), petit({ ar: 'طَوِيلٌ', tr: 'ṭawîl' }, 'grand de taille, long'), petit({ ar: 'جَدِيدٌ', tr: 'jadîd' }, 'nouveau'), petit({ ar: 'خَرَجَ', tr: 'kharaja' }, 'il est sorti'), petit({ ar: 'الْآنَ', tr: 'al-âna' }, 'maintenant')],
  keep: [
    '*Al-* appelle *al-* : *aṭ-ṭâlibu l-jadîdu*, le nouvel élève.',
    'Sans deuxième *al-*, c’est une nouvelle : *al-qalamu maksûrun*, le stylo est cassé.',
    '*Alladhî* : celui qui…',
    'La dernière voyelle dit qui est décrit : *ibnu l-mudîri l-jadîdi*.',
  ],
  writing: {
    copy: [[0], [1], [2]],
    tip: '*Alladhî* s’écrit الَّذِي : un alif, un seul ل avec une *chadda*, un ذ avec son point, et un ي pour finir. Trois lettres suffisent à te tromper, alors copie-le deux fois.',
    dictation: [
      ecrit([2], 'Le stylo est cassé.'),
      ecrit([0], 'Le nouvel étudiant est studieux.'),
      ecrit([5], 'Et qui est le petit garçon ?'),
      ecrit([1], 'Le fils du nouveau directeur.'),
      ecrit([3], 'Qui est celui qui est avec toi ?'),
    ],
  },
  challenge: [
    r('Comment dis-tu « le stylo est cassé » ?', [c([2]), c({ ar: 'هَذَا قَلَمٌ مَكْسُورٌ', tr: 'hâdhâ qalamun maksûrun' })], 0, '*al-qalamu maksûrun*. L’autre dit « c’est un stylo cassé ».', { image: 'stylo' }),
    r('Quel mot relie l’homme à ce qu’il a fait ?', [c({ ar: 'الَّذِي', tr: 'alladhî' }), c({ ar: 'هُنَاكَ', tr: 'hunâka' })], 0, '*alladhî*, celui qui.'),
    r('Lis. D’où sort l’homme grand ?', [fr('de l’école', { ar: 'مَدْرَسَةٌ', tr: 'madrasatun' }), fr('de la maison', { ar: 'بَيْتٌ', tr: 'baytun' })], 0, '*mina l-madrasati*, de l’école.', { say: [4] }),
    r('Lis. Comment est la voiture ?', [fr('belle', { ar: 'جَمِيل', tr: 'jamîl' }), fr('cassée', { ar: 'مَكْسُور', tr: 'maksûr' })], 0, '*as-sayyâratu l-jamîlatu*, la belle voiture.', { say: [6] }),
    r('Le directeur est nouveau. Quelle phrase le dit ?', [c([0]), c([1])], 1, '*ibnu l-mudîri l-jadîdi*, le fils du nouveau directeur.', { image: 'directeur' }),
    r('Quel mot veut dire « avec » ?', [c({ ar: 'عِنْدَ', tr: 'ʿinda' }), c({ ar: 'مَعَ', tr: 'maʿa' })], 1, '*maʿa*. *ʿInda*, c’est « chez ».'),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Celui qui a créé',
    before: 'Tu viens d’apprendre *alladhî*. Voici un verset qui commence par ce mot. Il parle du Seigneur, nommé juste avant.',
    ar: 'الَّذِي خَلَقَ فَسَوَّى',
    tr: 'alladhî khalaqa fa-sawwâ',
    fr: 'Celui qui a créé, puis donné à toute chose sa juste forme.',
    source: 'Coran, sourate al-Aʿlâ (87), verset 2',
    recited: '087-002',
    after: '*Alladhî*, « Celui qui ». *Khalaqa*, « Il a créé » : la même forme que *kharaja* et *jalasa*. *Fa-*, « puis ». *Sawwâ* finit par le ى sans points du chapitre 16.',
  },
  next: 'Jeudi matin, le maître entre, ouvre la bouche, et rien ne sort. Pas un son. Il essaie encore. Au tableau, il écrit : « J’ai perdu ma voix. Quelqu’un viendra me remplacer. » On attend. Personne ne vient.',
  grammar: [
    {
      title: 'Al- appelle al-',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['طَالِبٌ جَدِيدٌ (ṭâlibun jadîdun)', 'un nouvel élève'],
            ['الطَّالِبُ الْجَدِيدُ (aṭ-ṭâlibu l-jadîdu)', 'le nouvel élève'],
            ['الطَّالِبُ جَدِيدٌ (aṭ-ṭâlibu jadîdun)', 'L’élève est nouveau.'],
          ],
        },
        { type: 'p', text: 'Les deux premières lignes ne sont pas des phrases : on attend la suite. La troisième en est une.' },
      ],
    },
    {
      title: 'Alladhî',
      level: 2,
      blocks: [
        { type: 'p', text: 'Il suit un nom masculin précis, avec *al-*. Tout seul, il veut dire « celui qui » : مَنِ الَّذِي مَعَكَ ؟, *mani lladhî maʿaka ?*' },
        { type: 'p', text: 'Pour une femme ou une chose féminine, on dit *allatî*. Tu le verras au travail dès le prochain chapitre.' },
      ],
    },
  ],
  terms: [
    { ar: 'مَعْرِفَةٌ', tr: 'maʿrifa', fr: 'un nom précis, connu, comme avec al-' },
    { ar: 'نَكِرَةٌ', tr: 'nakira', fr: 'un nom quelconque, sans al-' },
  ],
} satisfies Story
