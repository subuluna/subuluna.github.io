/** Chapitre 18, « L'élève studieux » : les 8 exemples du cours, une place au premier rang et un premier bulletin. Les numéros sont ceux de `courses/…/18.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { ABBAS, I, JADDI, L, Y, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Laylâ',
  cover: {
    decor: 'cour18',
    text: [
      'Une table neuve est arrivée au premier rang. Personne n’a le droit de s’y asseoir. Au tableau, le maître a écrit un seul mot, *mujtahid*, et il a souri d’une façon que Yûsuf n’a pas aimée du tout.',
      'Jusqu’ici, vous disiez « un garçon », « une ville », « une pomme ». Aujourd’hui, le nom reçoit un compagnon : un garçon studieux, une grande ville, une pomme délicieuse. Le compagnon marche juste derrière, et il s’habille exactement pareil.',
    ],
    people: [
      { who: 'yusuf', text: 'veut la place, à cause de la fenêtre.' },
      { who: 'layla', text: 'cherche des adjectifs partout.' },
      { who: 'ibrahim', text: 'a apprivoisé un moineau. Presque.' },
    ],
    goals: ['dire comment est quelqu’un : *ṭâlibun mujtahidun*', 'accorder au féminin : *ṭâlibatun mujtahidatun*', 'lire un premier bulletin'],
  },
  scenes: [
    scene(
      'La table neuve',
      'rang18',
      [
        'Le maître tape deux fois sur la table neuve. Elle sent encore le bois.',
        '— Jeudi, premier bulletin. Cette place ira à un élève *mujtahid*. Studieux. Quelqu’un qui fait des efforts.',
        'Toute la classe se tourne vers Yûsuf. Yûsuf se tourne vers le mur. Le mur ne l’aide pas.',
        '— Un exemple ? demande le maître.',
        I([0], 'L’enfant est un élève studieux.'),
        'Ibrâhîm s’est montré du doigt, pour que ce soit bien clair. Laylâ, elle, ne montre personne. Elle ajoute seulement deux petits « a ».',
        L([1], 'La fille est une élève studieuse.'),
        'Yûsuf a calculé quelque chose. De la table neuve, on voit la cour, l’arbre, et le marchand de beignets. Il lui faut cette place.',
      ],
      choix(
        'Au premier rang',
        'Le maître interroge. Toi aussi, tu lèves la main.',
        r('Qui est studieuse ?', [W.garcon, W.fille], 1, '*al-bintu*, la fille.', { say: [1] }),
        r('On parle d’un garçon. Quel mot pour « studieux » ?', [c({ ar: 'مُجْتَهِد', tr: 'mujtahid' }), c({ ar: 'مُجْتَهِدَةٌ', tr: 'mujtahidatun' })], 0, '*mujtahid*. Avec *-a* ou *-atun*, on parle d’une fille.', { image: 'garcon' }),
        r('Laylâ parle d’elle. Quelle phrase ?', [c([0]), c([1])], 1, 'الْبِنْتُ طَالِبَةٌ مُجْتَهِدَةٌ', { image: 'fille' }),
      ),
      note(
        'Le compagnon du nom',
        [
          f([0], 'L’enfant est un élève studieux.', 'الْوَلَدُ | al-waladu | l’enfant (est)', 'طَالِبٌ | ṭâlibun | un élève', 'مُجْتَهِدٌ | mujtahidun | studieux'),
          f([1], 'La fille est une élève studieuse.', 'الْبِنْتُ | al-bintu | la fille (est)', 'طَالِبَةٌ | ṭâlibatun | une élève', 'مُجْتَهِدَةٌ | mujtahidatun | studieuse'),
        ],
        [
          'Le mot qui décrit vient après le nom : « un élève studieux », comme en français.',
          'Il prend la même fin : *ṭâlib-un mujtahid-un*. Écoute : ça rime.',
          'Si le nom est féminin, lui aussi : *ṭâliba-tun mujtahida-tun*.',
        ],
      ),
    ),
    scene(
      'Le plus riche du quartier',
      'riche18',
      [
        'Devoir pour jeudi : rapporter cinq choses avec leur compagnon. Ibrâhîm commence chez ʿAbbâs, parce que chez ʿAbbâs on peut goûter les devoirs.',
        '— Mettez-moi dans la liste ! dit le marchand en gonflant la poitrine.',
        ABBAS([2], 'ʿAbbâs est un commerçant riche.'),
        'Il ouvre sa caisse pour le prouver. Dedans, il y a trois pièces, un bouton et une photo de son fils. ʿAbbâs regarde la photo un moment.',
        '— Très riche, répète-t-il.',
        'Puis il tend une pomme à chacun.',
        I([3], 'La pomme est un fruit délicieux.'),
        '— Tu n’as pas encore croqué dedans ! dit Laylâ.',
        '— C’est de la grammaire, répond Ibrâhîm. La grammaire, ça se dit avant.',
      ],
      choix(
        'Dans la boutique',
        'Un nom, un compagnon.',
        r('Qui est riche ?', [W.commercant, W.paysan], 0, '*tâjirun ghaniyyun*, un commerçant riche.', { say: [2] }),
        r('Quel mot veut dire « délicieux » ?', [c({ ar: 'لَذِيذٌ', tr: 'ladhîdh' }), c({ ar: 'غَنِيٌّ', tr: 'ghanî' })], 0, '*ladhîdh*. *Ghanî*, c’est « riche ».', { image: 'pomme' }),
        r('La pomme, qu’est-ce que c’est ?', [W.oiseau, W.fruits], 1, '*fâkiha*, un fruit.', { say: [3] }),
      ),
      note(
        'Même au féminin des choses',
        [f([3], 'La pomme est un fruit délicieux.', 'التُّفَّاحُ | at-tuffâḥu | la pomme (est)', 'فَاكِهَةٌ | fâkihatun | un fruit', 'لَذِيذَةٌ | ladhîdhatun | délicieux')],
        [
          '*Fâkiha* finit par ة : c’est un mot féminin en arabe. Son compagnon prend donc ة aussi.',
          'Regarde toujours le nom qui est juste avant. C’est lui que l’on copie, pas la pomme.',
          '*Ghanî*, riche. Son contraire est *faqîr*, pauvre : tu l’as connu avec l’oncle aux sandales.',
        ],
        { words: [{ say: { ar: 'غَنِيٌّ', tr: 'ghanî' }, fr: 'riche' }, { say: { ar: 'فَقِير', tr: 'faqîr' }, fr: 'pauvre' }, { say: { ar: 'لَذِيذٌ', tr: 'ladhîdh' }, fr: 'délicieux' }] },
      ),
    ),
    scene(
      'Trois miettes',
      'moineau18',
      [
        'Le lendemain, un moineau se pose sur la fenêtre de la classe. Ibrâhîm avance une miette. Le moineau avance d’un pas. Une deuxième miette. Un deuxième pas.',
        I([4], 'Le moineau est un petit oiseau.'),
        '— Bien ! dit le maître. Mais chut, il écoute.',
        'Le maître continue la leçon à voix basse, pour l’oiseau. Toute la classe écrit à voix basse. Même la craie fait moins de bruit.',
        'Au fond, un grand garçon dort sur son cahier. C’est Maḥmûd. Il dort depuis lundi. Yûsuf remarque une drôle de poudre blanche dans ses cheveux.',
        '— De la craie ? souffle-t-il.',
        '— De la craie qui sent le pain, répond Laylâ.',
        'Elle le note dans son cahier, à la page des mystères.',
      ],
      choix(
        'À voix basse',
        'Ne fais pas fuir l’oiseau.',
        r('Qui est petit ?', [W.oiseau, W.paysan], 0, '*al-ʿuṣfûru*, le moineau.', { say: [4] }),
        r('« Un petit oiseau » : quel mot veut dire « petit » ?', [c({ ar: 'كَبِيرٌ', tr: 'kabîrun' }), c({ ar: 'صَغِيرٌ', tr: 'ṣaghîrun' })], 1, '*ṣaghîrun*. *Kabîrun*, c’est « grand ».', { image: 'oiseau' }),
        r('Quel mot veut dire « un oiseau », en général ?', [c({ ar: 'طَيْرٌ', tr: 'ṭayrun' }), c({ ar: 'شَجَرَةٌ', tr: 'shajaratun' })], 0, '*ṭayrun* ou *ṭâʾir* : ce qui vole.'),
      ),
      note(
        'Deux façons de dire « petit »',
        [f([4], 'Le moineau est un petit oiseau.', 'الْعُصْفُورُ | al-ʿuṣfûru | le moineau (est)', 'طَائِرٌ | ṭâʾirun | un oiseau', 'صَغِيرٌ | ṣaghîrun | petit')],
        [
          'En français, « petit » passe devant : un petit oiseau. En arabe, il reste toujours derrière : *ṭâʾirun ṣaghîrun*.',
          '« Le moineau est petit » : *al-ʿuṣfûru ṣaghîrun*. Ici, on donne une nouvelle. « Un petit oiseau » : *ṭâʾirun ṣaghîrun*. Ici, on décrit.',
        ],
        { mouth: '*ʿuṣfûr* : le ص gonfle la voyelle devant lui. Garde la langue basse, comme pour un « o » étouffé.' },
      ),
    ),
    scene(
      'Une carte qui a voyagé',
      'carte18',
      [
        'À la maison, une carte postale attend sous la porte. Elle montre un fleuve et mille lumières. Au dos, Laylâ reconnaît une écriture penchée, celle de Jaddî.',
        '« Mes petits, j’ai pris la route pour vous rejoindre. Pas l’avion. À mon âge, on n’a plus le temps d’aller vite. Je suis au Caire. »',
        L([7], 'Le Caire est une grande ville.'),
        'Ibrâhîm retourne la carte dans tous les sens. Jaddî arrive ! Quand ? Ce n’est pas écrit. Comment ? Ce n’est pas écrit non plus. Il y a seulement, tout en bas, une phrase en arabe, d’une main appliquée.',
        JADDI([5], 'L’arabe est une belle langue.'),
        '— Il prend des leçons en route, dit Yûsuf. Il va nous rattraper.',
        'Cette fois, il sort son cahier pour de bon.',
      ],
      choix(
        'La carte de Jaddî',
        'Lis le recto, puis le verso.',
        r('Comment est Le Caire ?', [fr('grande', { ar: 'كَبِيرَةٌ', tr: 'kabîratun' }), fr('petite', { ar: 'صَغِيرٌ', tr: 'ṣaghîrun' })], 0, '*madînatun kabîratun*, une grande ville.', { say: [7] }),
        r('Qu’est-ce qui est beau, d’après Jaddî ?', [W.ville, W.langue], 1, '*lughatun jamîlatun*, une belle langue.', { say: [5] }),
        r('Quelle phrase parle d’une ville ?', [c([5]), c([7])], 1, 'الْقَاهِرَةُ مَدِينَةٌ كَبِيرَةٌ', { image: 'ville' }),
      ),
      note(
        'Une grande ville, une belle langue',
        [
          f([7], 'Le Caire est une grande ville.', 'الْقَاهِرَةُ | al-Qâhiratu | Le Caire (est)', 'مَدِينَةٌ | madînatun | une ville', 'كَبِيرَةٌ | kabîratun | grande'),
          f([5], 'L’arabe est une belle langue.', 'الْعَرَبِيَّةُ | al-ʿarabiyyatu | l’arabe (est)', 'لُغَةٌ | lughatun | une langue', 'جَمِيلَةٌ | jamîlatun | belle'),
        ],
        ['*Madîna*, une ville. Avec *al-*, c’est aussi le nom de Médine : *al-Madîna*, « la Ville ».', '*Lugha*, une langue, celle qu’on parle.'],
      ),
    ),
    scene(
      'Le blanc sur la feuille',
      'bulletin18',
      [
        'Jeudi. Le maître distribue les bulletins. Pour Ibrâhîm : *ṭâlibun mujtahidun*. Pour Laylâ : *ṭâlibatun mujtahidatun*. Elle relit trois fois, pour les deux « a ».',
        'Maḥmûd se réveille, prend le sien, et l’écrit lui-même au tableau, en bâillant.',
        Y([6], 'Maḥmûd est un étudiant paresseux.'),
        'Personne ne rit, parce que Maḥmûd rit le premier. Le maître, lui, ne sourit pas. Il regarde la poudre blanche.',
        'Reste Yûsuf. Il déplie sa feuille. Il y a son nom, puis *ṭâlibun*, puis… rien. Un blanc, juste assez long pour un mot.',
        '— Monsieur, vous avez oublié quelque chose.',
        '— Non, dit le maître. J’attends lundi. C’est toi qui l’écriras.',
        'Et la table neuve reste vide.',
      ],
      oral(
        'La réponse au maître',
        dire('fille', { ar: 'مَنْ هَذِهِ ؟ هَذِهِ أُخْتُ الْمُهَنْدِسِ', tr: 'man hâdhihi ? hâdhihi ukhtu l-muhandisi', from: 0 }, [1], 'Qui est-ce ? La fille est une élève studieuse.'),
        dire('commercant', { ar: 'مَنْ هَذَا ؟ هَذَا تَاجِرٌ', tr: 'man hâdhâ ? hâdhâ tâjirun', from: 0 }, [2], 'Qui est-ce ? ʿAbbâs est un commerçant riche.'),
        dire('pomme', { ar: 'مَا هَذَا ؟ هَذَا بَيْتٌ', tr: 'mâ hâdhâ ? hâdhâ baytun', from: 0 }, [3], 'Qu’est-ce que c’est ? La pomme est un fruit délicieux.'),
        dire('oiseau', { ar: 'مَا هَذَا ؟ هَذَا بَيْتٌ', tr: 'mâ hâdhâ ? hâdhâ baytun', from: 0 }, [4], 'Qu’est-ce que c’est ? Le moineau est un petit oiseau.'),
      ),
    ),
  ],
  words: [
    { place: 'En classe', items: [W.garcon, W.fille, W.cahier, W.oiseau] },
    { place: 'Dans la rue', items: [W.commercant, W.paysan, W.pomme, W.fruits] },
    { place: 'Sur la carte', items: [W.ville, W.langue, W.courrier] },
  ],
  small: [petit({ ar: 'مُجْتَهِد', tr: 'mujtahid' }, 'studieux'), petit({ ar: 'كَسْلَان', tr: 'kaslân' }, 'paresseux'), petit({ ar: 'غَنِيٌّ', tr: 'ghanî' }, 'riche'), petit({ ar: 'فَقِير', tr: 'faqîr' }, 'pauvre'), petit({ ar: 'لَذِيذٌ', tr: 'ladhîdh' }, 'délicieux'), petit({ ar: 'كَبِير', tr: 'kabîr' }, 'grand'), petit({ ar: 'صَغِيرٌ', tr: 'ṣaghîrun' }, 'petit'), petit({ ar: 'جَمِيل', tr: 'jamîl' }, 'beau'), petit({ ar: 'شَهِيرٌ', tr: 'shahîr' }, 'célèbre')],
  keep: [
    'Le mot qui décrit suit le nom, toujours : *ṭâʾirun ṣaghîrun*.',
    'Il copie sa fin : *-un* avec *-un*.',
    'Il copie son genre : ة avec ة.',
    '*Kaslânu* ne prend jamais de *tanwîn* : on dit « u », pas « un ».',
  ],
  writing: {
    copy: [[1], [4], [7]],
    tip: 'Dans مُجْتَهِدٌ, compte les points : un sous le ج, deux sur le ت, aucun sur le د. Le ه au milieu fait une petite boucle double.',
    dictation: [
      ecrit([0], 'L’enfant est un élève studieux.'),
      ecrit([1], 'La fille est une élève studieuse.'),
      ecrit([4], 'Le moineau est un petit oiseau.'),
      ecrit([5], 'L’arabe est une belle langue.'),
      ecrit([2], 'ʿAbbâs est un commerçant riche.'),
    ],
  },
  challenge: [
    r('Où se place le mot qui décrit ?', [fr('avant le nom', { ar: 'قَبْلَ', tr: 'qabla' }), fr('après le nom', { ar: 'بَعْدَ', tr: 'baʿda' })], 1, '*baʿda*, après : *ṭâlibun mujtahidun*.'),
    r('Lis. Que dit-on du moineau ?', [fr('un petit oiseau', { ar: 'صَغِيرٌ', tr: 'ṣaghîrun' }), fr('un grand oiseau', { ar: 'كَبِيرٌ', tr: 'kabîrun' })], 0, '*ṭâʾirun ṣaghîrun*.', { say: [4] }),
    r('La ville est un mot féminin. Quel « grand » lui va ?', [c({ ar: 'كَبِيرٌ', tr: 'kabîrun' }), c({ ar: 'كَبِيرَةٌ', tr: 'kabîratun' })], 1, '*madînatun kabîratun*.', { image: 'ville' }),
    r('Lis. Qui est riche ?', [W.paysan, W.commercant, W.garcon], 1, '*tâjirun ghaniyyun*.', { say: [2] }),
    r('Une seule phrase se mange.', [c([3]), c([5]), c([7])], 0, 'التُّفَّاحُ فَاكِهَةٌ لَذِيذَةٌ', { image: 'pomme' }),
    r('Quel est le contraire de *mujtahid* ?', [c({ ar: 'شَهِيرٌ', tr: 'shahîr' }), c({ ar: 'كَسْلَان', tr: 'kaslân' })], 1, '*kaslân*, paresseux.'),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Une récitation glorieuse',
    before: 'Un nom, et juste derrière lui son compagnon, avec la même fin. Voici un verset qui tient en quatre mots. Cherche les deux qui riment.',
    ar: 'بَلْ هُوَ قُرْآنٌ مَجِيدٌ',
    tr: 'bal huwa qurʾânun majîdun',
    fr: 'Mais c’est un Coran glorieux.',
    source: 'Coran, sourate al-Burûj (85), verset 21',
    recited: '085-021',
    after: '*Qurʾân-un majîd-un* : le nom, puis celui qui le décrit. *Huwa*, tu le connais. *Bal* veut dire « mais, au contraire ». Le récitant s’arrête sur le dernier mot : on entend *majîd*.',
  },
  next: 'Dimanche soir, Yûsuf règle le réveil sur cinq heures et demie. Il ouvre son cahier. Il s’assoit sur son lit, « juste pour réfléchir ». On ne l’a plus revu avant neuf heures.',
  grammar: [
    {
      title: 'Le nom et son qualificatif',
      level: 2,
      blocks: [
        { type: 'p', text: 'Le mot qui décrit s’appelle *naʿt*, le nom décrit *manʿût*. Le *naʿt* suit le *manʿût* et lui ressemble en tout.' },
        {
          type: 'table',
          head: ['', 'Masculin', 'Féminin'],
          rows: [
            ['un élève studieux', 'طَالِبٌ مُجْتَهِدٌ (ṭâlibun mujtahidun)', 'طَالِبَةٌ مُجْتَهِدَةٌ (ṭâlibatun mujtahidatun)'],
            ['grand', 'بَيْتٌ كَبِيرٌ (baytun kabîrun)', 'مَدِينَةٌ كَبِيرَةٌ (madînatun kabîratun)'],
            ['beau', 'مَسْجِدٌ جَمِيلٌ (masjidun jamîlun)', 'لُغَةٌ جَمِيلَةٌ (lughatun jamîlatun)'],
          ],
        },
      ],
    },
    {
      title: 'Kaslânu, sans tanwîn',
      level: 2,
      blocks: [
        { type: 'p', text: 'Quelques mots refusent le *tanwîn*. Ceux qui sont bâtis comme *kaslân* en font partie : طَالِبٌ كَسْلَانُ, *ṭâlibun kaslânu*. On retrouvera toute la famille au chapitre 19.' },
      ],
    },
  ],
  terms: [
    { ar: 'النَّعْتُ', tr: 'an-naʿt', fr: 'le mot qui décrit' },
    { ar: 'الْمَنْعُوتُ', tr: 'al-manʿût', fr: 'le nom décrit' },
  ],
} satisfies Story
