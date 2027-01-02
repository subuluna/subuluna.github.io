/** Chapitre 22, « Où habites-tu ? » : le dialogue du logement, une visite au cinquième étage et une voix derrière le plafond. Les numéros sont ceux de `courses/…/22.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { ALI, I, JADDI, L, Y, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Yûsuf',
  cover: {
    decor: 'immeuble22',
    text: [
      '« Trouvez-nous une maison. Nous arrivons. » Maman n’a rien écrit de plus. Laylâ relit la phrase une douzaine de fois, puis elle ouvre son cahier à la page des choses recopiées sans savoir pourquoi.',
      'L’affiche du grand monsieur Ḥasan y est tout entière : cinq chambres, vue sur tout. Il va falloir poser des questions. Où ? Combien ? À quel étage ? Et surtout, savoir dire « je veux », ce qu’Ibrâhîm sait très bien faire en français.',
    ],
    people: [
      { who: 'layla', text: 'a préparé une liste de onze questions.' },
      { who: 'yusuf', text: 'monte les marches deux par deux, au début.' },
      { who: 'ibrahim', text: 'colle son oreille aux murs.' },
    ],
    goals: ['demander où habite quelqu’un', 'dire ce que tu veux : *urîdu an…*', 'visiter un appartement en arabe'],
  },
  scenes: [
    scene(
      'Monsieur Ḥasan se plie',
      'hasan22',
      [
        'Aḥmad les accompagne, pour faire sérieux. Au bout de la rue, l’immense monsieur Ḥasan les attend devant un immeuble tout mince. Il se plie en deux pour serrer la main d’Ibrâhîm.',
        '— Vous cherchez un logement ? Pour combien de personnes ?',
        '— Papa, Maman, nous trois, dit Laylâ. Et Jaddî, s’il finit par arriver.',
        'Yûsuf a une autre question. Elle le travaille depuis jeudi.',
        Y([2], 'Habites-tu dans une maison ?'),
        '— Moi ? dit monsieur Ḥasan. Oui. Dans une maison. Mais je dors en diagonale.',
        'Il sort une clé minuscule de son immense poche.',
      ],
      choix(
        'Une maison ou un appartement ?',
        'Fais connaissance avec le propriétaire.',
        r('Que demande Yûsuf ?', [fr('s’il habite une maison', { ar: 'بَيْتٌ', tr: 'baytun' }), fr('s’il a une voiture', { ar: 'سَيَّارَةٌ', tr: 'sayyâratun' })], 0, '*a-taskunu fî baytin ?*', { say: [2] }),
        r('L’affiche parlait d’un appartement. Lequel ?', [W.immeuble, W.maison], 0, '*shaqqa*, un appartement. *Bayt*, une maison.', { say: W.immeuble.say }),
        r('Quel petit mot transforme la phrase en question ?', [c({ ar: 'هَلْ', tr: 'hal' }), c({ ar: 'نَعَمْ', tr: 'naʿam' })], 0, '*hal*. On peut aussi coller *a-* devant le verbe : *a-taskunu… ?*'),
      ),
      note(
        'J’habite, tu habites',
        [f([2], 'Habites-tu dans une maison ?', 'أَ | a- | est-ce que', 'تَسْكُنُ | taskunu | tu habites', 'فِي بَيْتٍ | fî baytin | dans une maison')],
        [
          'Voici un verbe au présent. Le début change selon la personne : *askunu*, j’habite ; *taskunu*, tu habites ; *yaskunu*, il habite.',
          'Retiens ces trois lettres, *a-, ta-, ya-*. Tu les retrouveras devant tous les verbes.',
        ],
        { words: [{ say: { ar: 'أَسْكُنُ بِبَارِيس', tr: 'askunu bi-Bârîs' }, fr: 'J’habite à Paris.' }, { say: { ar: 'سَكَن', tr: 'sakan' }, fr: 'le logement' }] },
      ),
    ),
    scene(
      'Cent quatre marches',
      'escalier22',
      [
        '— C’est à quel étage ? demande Aḥmad.',
        '— Au cinquième, dit monsieur Ḥasan. Il y a un ascenseur.',
        'Tout le monde sourit.',
        '— Il est en panne depuis neuf ans, ajoute-t-il.',
        'Personne ne sourit plus. Au troisième, Yûsuf ne monte plus deux marches à la fois. Au quatrième, il monte assis. Au cinquième, monsieur Ḥasan pousse la porte, et s’efface, ce qui prend du temps.',
        L({ ar: 'تَفَضَّلْ', tr: 'tafaḍḍal' }, 'Après toi, je t’en prie.'),
        'Le soleil entre par les deux fenêtres à la fois. Au loin, on voit les palmiers, la mosquée, l’école, et même un petit point bleu : la voiture du directeur. Laylâ avale sa salive, et elle sort sa liste.',
        Y({ ar: 'الْبَيْتُ كَبِيرٌ', tr: 'al-baytu kabîrun' }, 'La maison est grande.'),
      ],
      choix(
        'Sur le palier',
        'Reprends ton souffle.',
        r('Que dis-tu pour laisser passer quelqu’un ?', [c({ ar: 'تَفَضَّلْ', tr: 'tafaḍḍal' }), c({ ar: 'عَفْوًا', tr: 'ʿafwan' })], 0, '*tafaḍḍal*, après toi, je t’en prie.', { image: 'porte' }),
        r('Comment est l’appartement ?', [fr('grand', { ar: 'كَبِير', tr: 'kabîr' }), fr('petit', { ar: 'صَغِيرٌ', tr: 'ṣaghîrun' })], 0, '*al-baytu kabîrun*. *Bayt* se dit pour tout endroit où l’on habite.', { say: { ar: 'الْبَيْتُ كَبِيرٌ', tr: 'al-baytu kabîrun' } }),
        r('Quel mot veut dire « étage » ?', [c({ ar: 'دَوْر', tr: 'dawr' }), c({ ar: 'رَقْم', tr: 'raqm' })], 0, '*dawr*. *Raqm*, c’est « un numéro ».'),
      ),
      note(
        'Les mots de la visite',
        [f({ ar: 'الْبَيْتُ كَبِيرٌ', tr: 'al-baytu kabîrun' }, 'La maison est grande.', 'الْبَيْتُ | al-baytu | la maison (est)', 'كَبِيرٌ | kabîrun | grande')],
        [
          '*Shaqqa*, un appartement ; *ghurfa*, une chambre, une pièce ; *dawr*, un étage ; *raqm*, un numéro.',
          '*Tafaḍḍal* se dit cent fois par jour : pour faire entrer, pour offrir, pour laisser la parole. À une fille : *tafaḍḍalî*.',
        ],
        { words: [{ say: { ar: 'دَوْر', tr: 'dawr' }, fr: 'un étage' }, { say: { ar: 'رَقْم', tr: 'raqm' }, fr: 'un numéro' }, { say: { ar: 'كَمْ', tr: 'kam' }, fr: 'combien' }] },
      ),
    ),
    scene(
      'La liste de Laylâ',
      'visite22',
      [
        'Une cuisine. Une salle de bain, avec un robinet qui chante. Cinq pièces vides, où chaque mot revient deux fois. *Bonjour, jour, our*, fait Ibrâhîm.',
        '— Question six, dit Laylâ. Est-ce qu’il y a un jardin ?',
        ALI({ ar: 'لَا، مَا فِيهِ حَدِيقَةٌ', tr: 'lâ, mâ fîhi ḥadîqatun' }, 'Non, il n’y a pas de jardin.'),
        'C’est ʿAlî qui répond : il est monté derrière eux, il habite en face. Mais monsieur Ḥasan lève un doigt, qui touche presque le plafond. Il ouvre une petite porte, au bout du couloir. Encore douze marches.',
        'Un toit. Tout un toit, avec des pots cassés, une corde à linge, et le ciel. Au milieu, dans un seau, un arbre haut comme la main essaie de pousser.',
        '— Maman fera un jardin, dit Laylâ.',
        'Elle raye la question six.',
      ],
      choix(
        'Pièce par pièce',
        'Coche ce que tu vois.',
        r('Que n’y a-t-il pas ?', [W.cuisine, W.jardin, W.salleDeBain], 1, '*mâ fîhi ḥadîqatun*, il n’y a pas de jardin.', { say: { ar: 'لَا، مَا فِيهِ حَدِيقَةٌ', tr: 'lâ, mâ fîhi ḥadîqatun' } }),
        r('Où entend-on le robinet qui chante ?', [W.salleDeBain, W.chambre], 0, '*ḥammâm*, une salle de bain.', { say: W.salleDeBain.say }),
        r('Quel mot demande un nombre ?', [c({ ar: 'كَمْ', tr: 'kam' }), c({ ar: 'أَيْنَ', tr: 'ayna' })], 0, '*kam*, combien.', { image: 'chambre' }),
      ),
      note(
        'Il y a, il n’y a pas',
        [f({ ar: 'لَا، مَا فِيهِ حَدِيقَةٌ', tr: 'lâ, mâ fîhi ḥadîqatun' }, 'Non, il n’y a pas de jardin.', 'لَا | lâ | non', 'مَا فِيهِ | mâ fîhi | il n’y a pas (dedans)', 'حَدِيقَةٌ | ḥadîqatun | un jardin')],
        ['*Fîhi*, « dedans », suffit pour dire « il y a ». Avec *mâ* devant, il n’y a pas.', 'Pour dire « nous avons », le propriétaire emploie *ladaynâ*.'],
        { words: [{ say: { ar: 'لَدَيْنَا', tr: 'ladaynâ' }, fr: 'nous avons' }, { say: { ar: 'مِنْ فَضْلِكَ', tr: 'min faḍlika' }, fr: 's’il te plaît' }] },
      ),
    ),
    scene(
      'Un appel de très loin',
      'appel22',
      [
        'Le téléphone d’Aḥmad sonne. Un numéro inconnu, avec beaucoup de chiffres. Au bout du fil, un vacarme, des roulettes, une voix de femme qui annonce des villes. Et, au milieu, quelqu’un qui tousse d’une façon qu’ils connaissent.',
        L([0, 0], 'Où es-tu ?'),
        JADDI([0, 1], 'Je suis à l’aéroport.'),
        'Trois cris de joie partent en même temps. L’écho en ajoute six.',
        '— À l’aéroport de Médine ?',
        '— À l’aéroport d’ʿAmmân ! Je suis venu regarder décoller les avions. C’est gratuit, et il y a des bancs. Mon bus part ce soir.',
        'Un silence.',
        '— Jaddî, dit Laylâ, combien y a-t-il de bus jusqu’ici ?',
        '— Je n’ai pas compté, ma fille. Sinon, je serais resté chez moi.',
      ],
      choix(
        'La ligne grésille',
        'Où est-il, exactement ?',
        r('Où est Jaddî ?', [W.aeroport, W.bus], 0, '*fî l-maṭâri*, à l’aéroport.', { say: [0, 1] }),
        r('Quelle question lui pose Laylâ ?', [c([0, 0]), c([2])], 0, '*ayna anta ?*, où es-tu ?', { image: 'aeroport' }),
        r('Il va prendre…', [W.avion, W.bus], 1, '*ḥâfila*, un bus.', { say: W.bus.say }),
      ),
      note(
        'Où es-tu ?',
        [f([0, 1], 'Je suis à l’aéroport.', 'أَنَا | anâ | je (suis)', 'فِي | fî | dans, à', 'الْمَطَارِ | l-maṭâri | l’aéroport')],
        ['À un garçon : *ayna anta ?* À une fille : *ayna anti ?*', '*Maṭâr*, l’endroit d’où l’on vole. Tu y retrouves les lettres de *ṭâʾir*, l’oiseau, et de *ṭâʾira*, l’avion.'],
      ),
    ),
    scene(
      'La voix du plafond',
      'plafond22',
      [
        'Le soir tombe. Monsieur Ḥasan cherche la clé, qu’il a perdue dans sa poche. Alors, dans le silence, ils l’entendent.',
        'Une voix. Elle descend du plafond, lente, claire. Chaque mot tient en l’air un moment avant de se poser. C’est du Coran.',
        '— C’est Marwân, dit tout bas monsieur Ḥasan. Il vit là-haut, dans la chambre du toit. Il ne voit pas. Il répare des radios avec les doigts. Et le Coran, il le sait par cœur, du premier mot au dernier.',
        'Ibrâhîm n’a pas bougé. Son oreille est contre le mur, ses yeux sont fermés.',
        I([1], 'Je veux lire le Coran.'),
        'Il l’a dit en arabe. Une phrase entière, sans une faute, et il ne s’en est même pas aperçu.',
        'Laylâ raye les cinq dernières questions. Au bas de la page, elle écrit : *C’est ici.*',
      ],
      oral(
        'Tu fais visiter',
        dire('aeroport', [0, 0], [0, 1], 'Où es-tu ? Je suis à l’aéroport.'),
        dire('immeuble', { ar: 'مَا هَذَا ؟ هَذَا بَيْتٌ', tr: 'mâ hâdhâ ? hâdhâ baytun', from: 0 }, { ar: 'الْبَيْتُ كَبِيرٌ', tr: 'al-baytu kabîrun' }, 'Qu’est-ce que c’est ? La maison est grande.'),
        dire('coran', { ar: 'مَاذَا سَتَفْعَلُ؟', tr: 'mâdhâ sa-tafʿalu' }, [1], 'Que vas-tu faire ? Je veux lire le Coran.'),
      ),
      note(
        'Je veux…',
        [f([1], 'Je veux lire le Coran.', 'أُرِيدُ | urîdu | je veux', 'أَنْ أَقْرَأَ | an aqraʾa | que je lise', 'الْقُرْآنَ | l-qurʾâna | le Coran')],
        [
          'L’arabe dit : « je veux que je lise ». Après *an*, le verbe finit par *-a* : *aqraʾu* devient *aqraʾa*.',
          'Pour une chose, c’est plus simple : *urîdu shaqqatan*, je veux un appartement.',
          '*Aqraʾu*, *askunu* : je lis, j’habite. Le « a- » du début, c’est « je ».',
        ],
      ),
    ),
  ],
  words: [
    { place: 'La visite', items: [W.immeuble, W.maison, W.porte, W.chambre, W.cuisine, W.salleDeBain, W.jardin] },
    { place: 'En route', items: [W.aeroport, W.avion, W.bus] },
    { place: 'Là-haut', items: [W.coran] },
  ],
  small: [petit({ ar: 'هَلْ', tr: 'hal' }, 'est-ce que'), petit({ ar: 'كَمْ', tr: 'kam' }, 'combien'), petit({ ar: 'دَوْر', tr: 'dawr' }, 'un étage'), petit({ ar: 'رَقْم', tr: 'raqm' }, 'un numéro'), petit({ ar: 'حَيّ', tr: 'ḥayy' }, 'un quartier'), petit({ ar: 'لَدَيْنَا', tr: 'ladaynâ' }, 'nous avons'), petit({ ar: 'مِنْ فَضْلِكَ', tr: 'min faḍlika' }, 's’il te plaît'), petit({ ar: 'تَفَضَّلْ', tr: 'tafaḍḍal' }, 'je t’en prie, après toi'), petit({ ar: 'نَعَمْ', tr: 'naʿam' }, 'oui')],
  keep: [
    '*A-taskunu… ?*, habites-tu… ? *Askunu*, j’habite.',
    '*Urîdu an aqraʾa* : je veux lire.',
    '*Fîhi*, il y a dedans ; *mâ fîhi*, il n’y a pas.',
    '*Tafaḍḍal* ouvre toutes les portes.',
  ],
  writing: {
    copy: [[1], [2], [0, 1]],
    tip: 'Dans الْقُرْآنَ, le آ est un alif avec un petit trait couché : une hamza et un long « â » en un seul signe.',
    dictation: [
      ecrit([0, 0], 'Où es-tu ?'),
      ecrit([0, 1], 'Je suis à l’aéroport.'),
      ecrit([2], 'Habites-tu dans une maison ?'),
      ecrit([1], 'Je veux lire le Coran.'),
      ecrit({ ar: 'الْبَيْتُ كَبِيرٌ', tr: 'al-baytu kabîrun' }, 'La maison est grande.'),
    ],
  },
  challenge: [
    r('Tu veux savoir où est ton ami.', [c([0, 0]), c({ ar: 'كَمْ', tr: 'kam' })], 0, '*ayna anta ?*', { image: 'aeroport' }),
    r('*Askunu* veut dire…', [fr('j’habite', { ar: 'أَسْكُنُ بِبَارِيس', tr: 'askunu bi-Bârîs' }), fr('le logement', { ar: 'سَكَن', tr: 'sakan' })], 0, 'Le « a- » du début, c’est « je ».'),
    r('Lis. Que veut Ibrâhîm ?', [W.coran, W.jardin], 0, '*urîdu an aqraʾa l-qurʾâna*.', { say: [1] }),
    r('Il y a cinq chambres. À quelle question répond-on ?', [c({ ar: 'كَمْ', tr: 'kam' }), c({ ar: 'أَيْنَ', tr: 'ayna' })], 0, '*kam*, combien.', { image: 'chambre' }),
    r('« S’il te plaît » se dit…', [c({ ar: 'مِنْ فَضْلِكَ', tr: 'min faḍlika' }), c({ ar: 'تَفَضَّلْ', tr: 'tafaḍḍal' })], 0, '*min faḍlika*, s’il te plaît. *Tafaḍḍal*, je t’en prie.'),
    r('Pas de jardin. Quelle phrase ?', [c({ ar: 'لَا، مَا فِيهِ حَدِيقَةٌ', tr: 'lâ, mâ fîhi ḥadîqatun' }), c({ ar: 'الْبَيْتُ كَبِيرٌ', tr: 'al-baytu kabîrun' })], 0, '*mâ fîhi*, il n’y a pas.', { image: 'jardin' }),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Une ville sûre',
    before: 'Tu cherches un endroit où habiter. Dans ce verset, il est question d’une ville où l’on est en sécurité : La Mecque.',
    ar: 'وَهَذَا الْبَلَدِ الْأَمِينِ',
    tr: 'wa-hâdhâ l-baladi l-amîni',
    fr: 'Et par cette cité sûre !',
    source: 'Coran, sourate at-Tîn (95), verset 3',
    recited: '095-003',
    after: '*Hâdhâ l-balad*, « cette ville » : *hâdhâ*, puis un nom avec *al-*. *Al-amîn*, « la sûre » : même *al-*, même *-i*. C’est l’accord du chapitre 21. Le *wa-* du début sert ici à jurer : « par… ». Le récitant s’arrête : on entend *al-amîn*.',
  },
  next: 'Monsieur Ḥasan a retrouvé sa clé. Il la tend à Laylâ, il hésite, il la reprend. « À quel nom, le bail ? » Trois mains se lèvent. « Mon appartement ! » dit Yûsuf. « Mon appartement ! » dit Ibrâhîm. Il va falloir régler ça.',
  grammar: [
    {
      title: 'Dialogue : où habites-tu ?',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['أَيْنَ تَسْكُنُ ؟ (ayna taskunu ?)', 'Où habites-tu ?'],
            ['أَسْكُنُ فِي حَيِّ الْمَطَارِ (askunu fî ḥayyi l-maṭâri)', 'J’habite dans le quartier de l’aéroport.'],
            ['هَلْ تَسْكُنُ فِي بَيْتٍ ؟ (hal taskunu fî baytin ?)', 'Habites-tu dans une maison ?'],
            ['لَا، أَسْكُنُ فِي شَقَّةٍ (lâ, askunu fî shaqqatin)', 'Non, j’habite dans un appartement.'],
            ['مَا رَقْمُ شَقَّتِكَ ؟ (mâ raqmu shaqqatika ?)', 'Quel est le numéro de ton appartement ?'],
          ],
        },
      ],
    },
    {
      title: 'Dialogue : la visite',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['أُرِيدُ شَقَّةً مِنْ فَضْلِكَ (urîdu shaqqatan min faḍlika)', 'Je veux un appartement, s’il te plaît.'],
            ['لَدَيْنَا شَقَّةٌ جَمِيلَةٌ (ladaynâ shaqqatun jamîlatun)', 'Nous avons un bel appartement.'],
            ['كَمْ غُرْفَةً فِي الشَّقَّةِ ؟ (kam ghurfatan fî sh-shaqqati ?)', 'Combien de chambres dans l’appartement ?'],
            ['فِي الشَّقَّةِ خَمْسُ غُرَفٍ (fî sh-shaqqati khamsu ghurafin)', 'Il y a cinq chambres.'],
            ['فِي أَيِّ دَوْرٍ الشَّقَّةُ ؟ (fî ayyi dawrin ash-shaqqatu ?)', 'À quel étage est-il ?'],
            ['الشَّقَّةُ فِي الدَّوْرِ الْخَامِسِ (ash-shaqqatu fî d-dawri l-khâmisi)', 'Il est au cinquième étage.'],
            ['أُرِيدُ مُشَاهَدَةَ الشَّقَّةِ (urîdu mushâhadata sh-shaqqati)', 'Je veux voir l’appartement.'],
          ],
        },
        { type: 'p', text: 'Ces deux dialogues ne sont pas encore enregistrés. Lis-les à voix haute, à deux si tu peux, puis échangez les rôles.' },
      ],
    },
    {
      title: 'Je, tu, il',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Je', 'Tu', 'Il'],
          rows: [
            ['أَسْكُنُ (askunu)', 'تَسْكُنُ (taskunu)', 'يَسْكُنُ (yaskunu)'],
            ['آكُلُ (âkulu)', 'تَأْكُلُ (taʾkulu)', 'يَأْكُلُ (yaʾkulu)'],
            ['أَقُولُ (aqûlu)', 'تَقُولُ (taqûlu)', 'يَقُولُ (yaqûlu)'],
          ],
        },
      ],
    },
  ],
  terms: [
    { ar: 'مُسْتَأْجِر', tr: 'mustaʾjir', fr: 'celui qui loue un logement pour y habiter' },
    { ar: 'مُؤَجِّر', tr: 'muʾajjir', fr: 'celui qui met un logement en location' },
  ],
} satisfies Story
