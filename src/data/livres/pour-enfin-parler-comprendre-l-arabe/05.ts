/** Chapitre 5, « La boutique de ʿAbbâs » : les 12 exemples du cours, une matinée de courses. Les numéros sont ceux de `courses/…/05.json`. */
import type { Glyph } from '../../adventures'
import type { Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })
const abbas = (say: Say, fr: string): Line => ({ who: 'abbas', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const LE_SOLEIL = seul('الشَّمْسُ', 'ash-shamsu')
const LA_LUNE = seul('الْقَمَرُ', 'al-qamaru')
const L_ETOILE = seul('النَّجْمُ', 'an-najmu')
const LES_DEUX = seul('الشَّمْسُ وَالْقَمَرُ', 'ash-shamsu wal-qamaru')

const RICHE = seul('غَنِيّ', 'ghaniyy')
const PAUVRE = seul('فَقِير', 'faqîr')
const SUCRE = seul('حُلْو', 'ḥulw')
const DELICIEUX = seul('لَذِيذ', 'ladhîdh')
const MALADE = seul('مَرِيض', 'marîḍ')
const GRAND = seul('طَوِيل', 'ṭawîl')

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })

const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const BOUTIQUE = mot('boutique', 'دُكَّانٌ', 'dukkânun', 'une boutique', [7])
const CAHIER = mot('cahier', 'دَفْتَرٌ', 'daftarun', 'un cahier', [5])
const POMME = mot('pomme', 'تُفَّاحٌ', 'tuffâḥun', 'des pommes', [9])
const PAIN = mot('pain', 'خُبْزٌ', 'khubzun', 'du pain')
const MIEL = mot('miel', 'عَسَلٌ', 'ʿasalun', 'du miel')
const SAVON = mot('savon', 'صَابُونٌ', 'ṣâbûnun', 'du savon')
const HOMME = mot('homme', 'رَجُلٌ', 'rajulun', 'un homme')
const GARCON = mot('garcon', 'وَلَدٌ', 'waladun', 'un garçon')
const MARCHAND = mot('commercant', 'تَاجِرٌ', 'tâjirun', 'un commerçant')
const ETUDIANT = mot('etudiant', 'طَالِبٌ', 'ṭâlibun', 'un étudiant', [3])
const MEDECIN = mot('medecin', 'طَبِيبٌ', 'ṭabîbun', 'un médecin', [10])
const ETOILE = mot('etoile', 'نَجْمٌ', 'najmun', 'une étoile')
const LUNE = mot('lune', 'قَمَرٌ', 'qamarun', 'une lune')
const SOLEIL = mot('soleil', 'شَمْسٌ', 'shamsun', 'un soleil')
const COQ = mot('coq', 'دِيكٌ', 'dîkun', 'un coq')

const familles = [{ label: 'comme le soleil', say: LE_SOLEIL }, { label: 'comme la lune', say: LA_LUNE }]

export default {
  host: 'ʿAbbâs',
  cover: {
    decor: 'devanture',
    text: [
      'Un stylo en deux morceaux, un tiroir sans une datte : après la visite de l’âne, il faut faire des courses. Tout se trouve au coin de la rue, chez ʿAbbâs, qui vend de tout et aime bavarder.',
      'Sur le chemin, Laylâ a une nouvelle énigme. Elle vient d’apprendre à dire *al-*. Or ce matin, dans la moitié des mots, elle n’entend plus le « l ».',
    ],
    people: [
      { who: 'abbas', text: 'pèse tout sur sa vieille balance, même les mots.' },
      { who: 'layla', text: 'cherche un « l » perdu.' },
      { who: 'yusuf', text: 'veut remplacer son stylo.' },
      { who: 'ibrahim', text: 'goûte à tout et n’a pas un sou.' },
    ],
    goals: ['savoir quand le « l » de *al-* se tait', 'dire qu’une chose est bonne ou sucrée', 'décrire quelqu’un : grand, petit, malade, riche'],
  },

  scenes: [
    {
      title: 'Le « l » a disparu',
      decor: 'comptoir',
      text: [
        'Neuf heures. Yûsuf a les deux morceaux de son stylo dans une poche. Ibrâhîm n’a rien dans les siennes. Au coin de la rue, un rideau de fer se lève en grinçant.',
        ibrahim([7], 'Le magasin est ouvert.'),
        'Laylâ ralentit. *Dukkân*, avec *al-* devant, cela devrait faire *al-dukkânu*. Mais Ibrâhîm a dit *ad-dukkânu*. Où est passé le « l » ?',
        'À l’intérieur, ça sent le savon et le pain chaud. Les étagères montent jusqu’au plafond. ʿAbbâs range ses rouleaux de tissu, se retourne, et sursaute : un client attend déjà.',
        abbas([1], 'L’homme est debout.'),
        '— Et moi qui ne lui ai même pas offert une chaise !',
        'Le client remercie, et reste debout. Yûsuf donne un coup de coude à Ibrâhîm : c’est le professeur des photos ! Décidément, il ne s’assoit jamais.',
        'ʿAbbâs a vécu longtemps à Marseille. Il parle français en roulant les « r ». Laylâ, elle, n’a entendu qu’une chose : il a dit *ar-rajulu*. Encore un « l » envolé.',
        '— Et vous, mademoiselle ? Vous cherchez quelque chose ?',
        '— Oui, répond Laylâ. Un « l ».',
      ],
      note: {
        title: 'Écrit, mais pas entendu',
        formulas: [
          {
            parts: [
              { ar: 'الْ', tr: 'al-', fr: 'le, la' },
              { ar: 'نَجْمٌ', tr: 'najmun', fr: 'une étoile' },
            ],
            result: { say: L_ETOILE, fr: 'l’étoile' },
          },
        ],
        points: [
          'On écrit toujours ال. L’œil voit le *lâm*, mais ici la bouche le saute.',
          'À sa place, la lettre suivante se double. La *chedda* te prévient : النَّجْمُ, *an-najmu*, avec deux « n ».',
          'Le reste ne change pas : la fin passe toujours de *-un* à *-u*.',
        ],
        mouth: 'ne coupe pas le mot en deux. Dans *an-najmu*, reste un instant sur le « n », puis continue.',
        travel: '« azimut » vient de *as-sumût*, « les directions ». Le « l » s’était déjà tu avant d’arriver en français.',
      },
      practice: {
        kind: 'choix',
        title: 'Lis, puis touche',
        intro: 'Ces mots ont tous perdu leur « l » à l’oreille. Lis-les à voix haute, puis touche la bonne image.',
        rounds: [
          { ask: 'De quoi s’agit-il ?', say: L_ETOILE, choices: [LUNE, ETOILE, COQ], answer: 1, explain: '*an-najmu*, l’étoile.' },
          { ask: 'De qui parle-t-on ?', say: [1], choices: [HOMME, GARCON, MEDECIN], answer: 0, explain: '*ar-rajulu*, l’homme. Il est debout.' },
          { ask: 'Qu’est-ce qui est ouvert ?', say: [7], choices: [CAHIER, SAVON, BOUTIQUE], answer: 2, explain: '*ad-dukkânu*, la boutique.' },
          { ask: 'Et ici ?', say: seul('التُّفَّاحَةُ', 'at-tuffâḥatu'), choices: [POMME, PAIN, ETOILE], answer: 0, explain: '*at-tuffâḥatu*, la pomme.' },
          { ask: 'La dernière. Qui est malade ?', say: [3], choices: [MARCHAND, ETUDIANT, COQ], answer: 1, explain: '*aṭ-ṭâlibu*, l’étudiant.' },
        ],
      },
    },

    {
      title: 'Le soleil et la lune',
      decor: 'balance',
      text: [
        'ʿAbbâs ne se moque pas. Il pose sur le comptoir une vieille balance à deux plateaux. Dans l’un, il met un soleil de cuivre. Dans l’autre, une lune d’argent.',
        '— Écoute bien la première syllabe.',
        abbas(LE_SOLEIL, 'Le soleil.'),
        abbas(LA_LUNE, 'La lune.'),
        'Dans la lune, on entend le « l ». Dans le soleil, on ne l’entend pas.',
        '— Chaque mot va dans l’un des deux plateaux, dit ʿAbbâs. Il suffit de regarder sa première lettre.',
        'À cet instant, le coq de la cour entre dans la boutique comme un client. Il suit Ibrâhîm partout, à cause des miettes.',
        ibrahim([4], 'Le coq est beau.'),
        '— Soleil ! crie Yûsuf. *Ad-dîku*, pas de « l » !',
        'Très fier, le coq saute sur le comptoir, puis dans le plateau du soleil. La balance penche d’un coup.',
        '— Mais pourquoi ? demande Laylâ.',
        '— Où est ta langue, quand tu dis « l » ? Juste derrière les dents. Et pour le « d » ? Au même endroit. Alors elle va droit au « d ». Le *q* de *qamar*, lui, se fait bien plus loin, avec l’arrière de la langue, tout près de la luette. Il ne gêne pas le « l ».',
        'Laylâ essaie, un doigt sur chaque plateau.',
        layla(LES_DEUX, 'Le soleil et la lune.'),
      ],
      note: {
        title: 'Deux familles de lettres',
        formulas: [
          {
            parts: [
              { ar: 'الْ', tr: 'al-', fr: 'le' },
              { ar: 'شَمْسٌ', tr: 'shamsun', fr: 'un soleil' },
            ],
            result: { say: LE_SOLEIL, fr: 'le soleil' },
          },
          {
            parts: [
              { ar: 'الْ', tr: 'al-', fr: 'la' },
              { ar: 'قَمَرٌ', tr: 'qamarun', fr: 'une lune' },
            ],
            result: { say: LA_LUNE, fr: 'la lune' },
          },
        ],
        points: [
          'Les lettres « solaires » font taire le « l », comme le *shîn* de *shams*.',
          'Les lettres « lunaires » le laissent parler, comme le *qâf* de *qamar*.',
          'Il y en a quatorze de chaque côté. Inutile de tout retenir ce matin : quand tu lis, une *chedda* juste après ال veut dire « soleil ».',
        ],
        mouth: 'à l’oral, fie-toi à ta langue. Si « l » et la lettre suivante se font tous deux près des dents, c’est presque toujours le soleil.',
      },
      practice: {
        kind: 'choix',
        title: 'Dans quel plateau ?',
        intro: 'Lis le mot, cherche la *chedda*, puis pose-le du bon côté de la balance.',
        rounds: [
          { ask: 'Le ciel : quel plateau ?', say: seul('السَّمَاءُ', 'as-samâʾu'), choices: familles, answer: 0, then: seul('السَّمَاءُ', 'as-samâʾu'), hint: 'Regarde le *sîn* : porte-t-il une *chedda* ?', explain: '*as-samâʾu* : le « l » se tait.' },
          { ask: 'La maison : quel plateau ?', say: seul('الْبَيْتُ', 'al-baytu'), choices: familles, answer: 1, then: seul('الْبَيْتُ', 'al-baytu'), hint: 'Le *bâʾ* n’a pas de *chedda*.', explain: '*al-baytu* : le « l » s’entend.' },
          { ask: 'L’huile : quel plateau ?', say: seul('الزَّيْتُ', 'az-zaytu'), choices: familles, answer: 0, then: seul('الزَّيْتُ', 'az-zaytu'), hint: 'Regarde le *zây* : porte-t-il une *chedda* ?', explain: '*az-zaytu* : le « l » se tait.' },
          { ask: 'Le livre : quel plateau ?', say: seul('الْكِتَابُ', 'al-kitâbu'), choices: familles, answer: 1, then: seul('الْكِتَابُ', 'al-kitâbu'), hint: 'Le *kâf* n’a pas de *chedda*.', explain: '*al-kitâbu* : le « l » s’entend.' },
          { ask: 'Le chat : quel plateau ? Attention, il y a un piège.', say: seul('الْقِطُّ', 'al-qiṭṭu'), choices: familles, answer: 1, then: seul('الْقِطُّ', 'al-qiṭṭu'), hint: 'Il y a bien une *chedda*, mais pas sur la lettre qui suit ال.', explain: '*al-qiṭṭu* : la *chedda* est à la fin. Juste après ال, le *qâf* n’en a pas.' },
        ],
      },
    },

    {
      title: 'Le cahier du haut',
      decor: 'etageres',
      text: [
        'Le carnet de Laylâ est presque plein : l’enquête d’hier a pris six pages. ʿAbbâs lui tend un cahier bleu.',
        abbas([5], 'Le cahier est neuf.'),
        'Il est très bien. Mais Laylâ en a vu un autre, tout en haut, sous le plafond, avec une étoile dorée sur la couverture.',
        layla([0], 'L’étoile est loin.'),
        '— Trop loin pour moi aussi, soupire ʿAbbâs. J’ai prêté mon échelle.',
        'La clochette de la porte tinte. C’est le docteur Ḥâmid, avec Aḥmad. Le grand frère d’Ibrâhîm a le nez rouge et ne court plus après personne.',
        ibrahim([3], 'L’étudiant est malade.'),
        '— Un gros rhume, dit le docteur. Il nous faudrait du miel.',
        'Laylâ ne regarde pas le miel. Elle regarde le docteur, puis l’étagère, puis Aḥmad, qui lui arrive à peine à l’épaule.',
        layla([10], 'Le médecin est grand et le malade est petit.'),
        'Le docteur comprend tout de suite. Il tend le bras, sans même se mettre sur la pointe des pieds, et le cahier à l’étoile descend du ciel.',
        '— On m’appelle rarement pour ce genre d’urgence, dit-il.',
      ],
      note: {
        title: 'Grand, mais de taille',
        formulas: [
          {
            parts: [
              { ar: 'الطَّبِيبُ طَوِيلٌ', tr: 'aṭ-ṭabîbu ṭawîlun', fr: 'le médecin est grand' },
              { ar: 'وَ', tr: 'wa-', fr: 'et' },
              { ar: 'الْمَرِيضُ قَصِيرٌ', tr: 'al-marîḍu qaṣîrun', fr: 'le malade est petit' },
            ],
            result: { say: [10], fr: 'Le médecin est grand et le malade est petit.' },
          },
        ],
        words: [
          { say: GRAND, fr: 'grand, long' },
          { say: MALADE, fr: 'malade' },
        ],
        points: [
          '*Ṭawîl* et *qaṣîr* se mesurent : grand ou petit de taille, long ou court. *Kabîr* et *ṣaghîr*, au chapitre 4, parlaient de la grosseur ou de l’âge.',
          '*Marîḍ*, « malade », devient « le malade » dès qu’on lui met *al-* : *al-marîḍu*. Comme en français.',
          'Dans cette phrase, le médecin est du côté du soleil, *aṭ-ṭabîbu*, et le malade du côté de la lune, *al-marîḍu*.',
        ],
        mouth: 'le *ḍ* de *marîḍ* est un « d » lourd : le dos de la langue remonte, et le son devient sombre.',
      },
      practice: {
        kind: 'choix',
        title: 'Que dirais-tu ?',
        intro: 'Regarde ou imagine, puis choisis la phrase.',
        rounds: [
          { ask: 'Il sort du paquet. Personne n’a encore écrit dedans.', image: 'cahier', choices: [{ say: [5] }, { say: [0] }, { say: [7] }], answer: 0, hint: 'Cherche *daftar*, le cahier.', explain: 'Le cahier est neuf : الدَّفْتَرُ جَدِيدٌ' },
          { ask: 'Tu tends le bras, mais tu ne l’attrapes pas.', image: 'etoile', choices: [{ say: [4] }, { say: [0] }, { say: [5] }], answer: 1, hint: 'Cherche *najm*, l’étoile.', explain: 'L’étoile est loin : النَّجْمُ بَعِيدٌ' },
          { ask: 'Aḥmad éternue pour la dixième fois.', image: 'etudiant', choices: [{ say: [6] }, { say: [1] }, { say: [3] }], answer: 2, hint: 'Cherche *ṭâlib*, l’étudiant.', explain: 'L’étudiant est malade : الطَّالِبُ مَرِيضٌ' },
          { ask: 'Lis la phrase. Qui est grand ?', say: [10], choices: [ETUDIANT, MEDECIN, GARCON], answer: 1, explain: '*aṭ-ṭabîbu ṭawîlun*, le médecin est grand.' },
          { ask: 'Lequel de ces mots se mesure avec un mètre ?', choices: [{ say: MALADE }, { say: GRAND }, { say: PAUVRE }], answer: 1, hint: '*marîḍ*, c’est « malade ». *faqîr*, c’est « pauvre ».', explain: '*ṭawîl*, grand de taille.' },
        ],
      },
    },

    {
      title: 'On goûte',
      decor: 'gouter',
      text: [
        'Aḥmad repart avec son pot de miel. Pour ceux qui restent, ʿAbbâs verse du thé à la menthe et pose le sucrier au milieu.',
        'Yûsuf ne prend pas de thé. Il prend un morceau de sucre.',
        yusuf([2], 'Le sucre est doux.'),
        '*Ḥulw*, c’est le goût du sucre et du miel, et de tout ce qu’on finit trop vite. ʿAbbâs coupe ensuite une pomme en quatre. Ibrâhîm avale son quart, puis celui de Yûsuf.',
        ibrahim([9], 'La pomme est délicieuse.'),
        '— Il fallait bien vérifier, ajoute-t-il.',
        'Laylâ, elle, écoute. *As-sukkaru*. *At-tuffâḥu*. Deux fois le soleil.',
        '— Alors tout ce qui est bon est du côté du soleil ?',
        '— Et le savon ? demande ʿAbbâs. *Aṣ-ṣâbûnu*.',
        'Soleil aussi. Yûsuf repose vite le petit carré rose qu’il avait pris pour un bonbon.',
      ],
      note: {
        title: 'La liste des courses',
        words: [
          { say: SUCRE, fr: 'doux, sucré' },
          { say: DELICIEUX, fr: 'délicieux' },
          { say: seul('خُبْزٌ', 'khubzun'), fr: 'du pain' },
          { say: seul('عَسَلٌ', 'ʿasalun'), fr: 'du miel' },
          { say: seul('صَابُونٌ', 'ṣâbûnun'), fr: 'du savon' },
          { say: seul('تَمْرٌ', 'tamrun'), fr: 'des dattes' },
        ],
        points: [
          'Du côté de la lune, le pain et le miel : *al-khubzu*, *al-ʿasalu*.',
          'Du côté du soleil, le savon et les dattes : *aṣ-ṣâbûnu*, *at-tamru*.',
          '*Tuffâḥ* désigne les pommes en général. Pour une seule, on ajoute une petite fin : *tuffâḥa*.',
        ],
        mouth: '*ladhîdh* a deux fois le même *dh*, le bout de la langue entre les dents. Entre les deux, le « i » est long.',
      },
      practice: {
        kind: 'choix',
        title: 'Remplis le panier',
        intro: 'Lis la liste de ʿAbbâs et prends la bonne chose sur l’étagère.',
        rounds: [
          { ask: 'Que faut-il prendre ?', say: seul('عَسَلٌ', 'ʿasalun'), choices: [SAVON, MIEL, PAIN], answer: 1, explain: '*ʿasalun*, du miel.' },
          { ask: 'Et maintenant ?', say: seul('خُبْزٌ', 'khubzun'), choices: [PAIN, POMME, MIEL], answer: 0, explain: '*khubzun*, du pain.' },
          { ask: 'Celui-ci ne se mange pas.', say: seul('صَابُونٌ', 'ṣâbûnun'), choices: [POMME, PAIN, SAVON], answer: 2, explain: '*ṣâbûnun*, du savon.' },
          { ask: 'Tu croques dedans, et tu en redemandes.', image: 'pomme', choices: [{ say: [9] }, { say: [4] }], answer: 0, hint: 'Cherche *tuffâḥ*, la pomme.', explain: 'La pomme est délicieuse : التُّفَّاحُ لَذِيذٌ' },
          { ask: 'Tu en mets deux morceaux dans ton thé.', image: 'sucre', choices: [{ say: [6] }, { say: [2] }], answer: 1, hint: 'Cherche *sukkar*, le sucre.', explain: 'Le sucre est doux : السُّكَّرُ حُلْوٌ' },
        ],
      },
    },

    {
      title: 'Riche et pauvre',
      decor: 'comptes',
      text: [
        'Vient le moment de payer. Ibrâhîm retourne ses poches : un noyau de datte, un bout de ficelle, et c’est tout.',
        ibrahim([8], 'Le garçon est pauvre.'),
        'Puis il regarde la caisse, les étagères pleines, et prend son air le plus triste.',
        ibrahim([6], 'Le commerçant est riche.'),
        'ʿAbbâs rit si fort que le coq s’envole.',
        '— Très riche ! En clients qui goûtent tout et n’achètent rien !',
        'Laylâ paie le cahier et les dattes. Reste le stylo. ʿAbbâs examine les deux morceaux et secoue la tête : celui-là n’écrira plus. Alors il ouvre son nouveau livre de comptes, encore tout blanc, et tire de sa poche un stylo couvert de rayures.',
        abbas([11], 'Le livre est neuf et le stylo est vieux.'),
        'Il trace une ligne. L’encre coule, bien noire. Puis il pose le stylo dans la main de Yûsuf.',
        '— Trente ans qu’il fait mes additions. Il a bien mérité d’apprendre autre chose.',
        'Yûsuf l’essaie sur la première page du cahier. Il dessine un soleil, et à côté, une lune.',
      ],
      practice: {
        kind: 'oral',
        title: 'À toi de parler',
        intro: 'Écoute le mot tout seul. Ajoute *al-*, demande-toi si le « l » s’entend, puis fais une phrase entière à voix haute. La tienne peut être différente, si elle est juste.',
        cards: [
          { image: 'sucre', question: seul('سُكَّرٌ', 'sukkarun'), reply: [2], fr: 'Du sucre. Le sucre est doux.' },
          { image: 'coq', question: seul('دِيكٌ', 'dîkun'), reply: [4], fr: 'Un coq. Le coq est beau.' },
          { image: 'etoile', question: seul('نَجْمٌ', 'najmun'), reply: [0], fr: 'Une étoile. L’étoile est loin.' },
          { image: 'homme', question: seul('رَجُلٌ', 'rajulun'), reply: [1], fr: 'Un homme. L’homme est debout.' },
          { image: 'commercant', question: seul('تَاجِرٌ', 'tâjirun'), reply: [6], fr: 'Un commerçant. Le commerçant est riche.' },
          { image: 'garcon', question: seul('وَلَدٌ', 'waladun'), reply: [8], fr: 'Un garçon. Le garçon est pauvre.' },
        ],
      },
    },
  ],

  words: [
    {
      place: 'Dans la boutique',
      items: [
        BOUTIQUE,
        CAHIER,
        mot('stylo', 'قَلَمٌ', 'qalamun', 'un stylo'),
        mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre'),
        POMME,
        mot('sucre', 'سُكَّرٌ', 'sukkarun', 'du sucre'),
        mot('dattes', 'تَمْرٌ', 'tamrun', 'des dattes'),
        MIEL,
        PAIN,
        SAVON,
      ],
    },
    { place: 'Les clients et le marchand', items: [MARCHAND, HOMME, GARCON, ETUDIANT, MEDECIN, COQ] },
    { place: 'Sur la balance et au plafond', items: [SOLEIL, LUNE, ETOILE] },
  ],

  small: [
    petit(SUCRE, 'doux, sucré'),
    petit(DELICIEUX, 'délicieux'),
    petit(RICHE, 'riche'),
    petit(PAUVRE, 'pauvre'),
    petit(MALADE, 'malade'),
    petit(GRAND, 'grand de taille, long'),
    { ar: 'قَصِير', tr: 'qaṣîr', fr: 'petit de taille, court' },
  ],

  keep: [
    'Le « l » de *al-* s’écrit toujours. Devant une lettre solaire, il se tait, et cette lettre se double : *ash-shamsu*.',
    'Devant une lettre lunaire, il s’entend : *al-qamaru*.',
    'Une *chedda* juste après ال : c’est le soleil.',
    '*Ṭawîl* et *qaṣîr* pour la taille, *kabîr* et *ṣaghîr* pour la grosseur ou l’âge.',
  ],

  writing: {
    copy: [[2], [7], [9]],
    tip: 'Écris toujours le *lâm*, même quand tu ne l’entends pas. Dans الدُّكَّانُ, il y a deux *chedda* : la première remplace le « l », la seconde fait partie du mot.',
    dictation: [
      { say: [7], fr: 'Le magasin est ouvert.' },
      { say: [2], fr: 'Le sucre est doux.' },
      { say: [5], fr: 'Le cahier est neuf.' },
      { say: [0], fr: 'L’étoile est loin.' },
      { say: [6], fr: 'Le commerçant est riche.' },
    ],
  },

  challenge: [
    { ask: 'Dans lequel de ces mots entends-tu le « l » ?', choices: [{ say: LE_SOLEIL }, { say: LA_LUNE }, { say: L_ETOILE }], answer: 1, explain: '*al-qamaru* : le *qâf* est une lettre lunaire.' },
    { ask: 'Le rideau de fer se lève. Que dit Ibrâhîm ?', image: 'boutique', choices: [{ say: [7] }, { say: [5] }, { say: [6] }], answer: 0, explain: 'Le magasin est ouvert : الدُّكَّانُ مَفْتُوحٌ' },
    { ask: 'Et ici, le « l » se tait. Où ?', choices: [{ say: seul('الْبَيْتُ', 'al-baytu') }, { say: seul('الْوَلَدُ', 'al-waladu') }, { say: seul('الزَّيْتُ', 'az-zaytu') }], answer: 2, explain: '*az-zaytu*, l’huile : la *chedda* est juste après ال.' },
    { ask: 'Pourquoi Aḥmad a-t-il besoin de miel ?', image: 'miel', choices: [{ say: [8] }, { say: [3] }, { say: [1] }], answer: 1, explain: 'L’étudiant est malade : الطَّالِبُ مَرِيضٌ' },
    { ask: 'Tu goûtes un quartier de pomme. Que dis-tu ?', image: 'pomme', choices: [{ say: [9] }, { say: [2] }, { say: [4] }], answer: 0, explain: 'La pomme est délicieuse : التُّفَّاحُ لَذِيذٌ' },
    { ask: 'Qui a pu attraper le cahier à l’étoile, et pourquoi ?', choices: [{ say: [11] }, { say: [6] }, { say: [10] }], answer: 2, explain: 'Le médecin est grand : الطَّبِيبُ طَوِيلٌ' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Le soleil et la lune, ensemble',
    before: 'Toute la matinée, le soleil et la lune sont restés chacun dans son plateau. Un verset très court les réunit. Il parle du Jour de la Résurrection.',
    ar: 'وَجُمِعَ الشَّمْسُ وَالْقَمَرُ',
    tr: 'wa-jumiʿa sh-shamsu wa-l-qamaru',
    fr: 'Et quand le soleil et la lune seront réunis…',
    source: 'Coran, sourate al-Qiyâma (75), verset 9',
    recited: '075-009',
    after: 'Écoute les deux mots de la balance. Dans *sh-shamsu*, aucun « l ». Dans *l-qamaru*, il est bien là. Le « a » de *al-* a disparu les deux fois, parce qu’un autre mot vient juste avant : c’est la liaison du chapitre 4. *Jumiʿa* veut dire « ont été réunis ». Le Coran parle ici de l’avenir comme d’une chose déjà faite.',
  },

  next: 'Sur le pas de la porte, ʿAbbâs demande l’heure. Yûsuf remonte sa manche : plus de montre ! Il l’avait encore hier soir. Il va falloir fouiller toute la maison, et savoir demander « où ? ».',

  grammar: [
    {
      title: 'Lettres solaires et lettres lunaires',
      level: 2,
      blocks: [
        { type: 'p', text: 'Après l’article, tout dépend de la première lettre du nom. Devant une lettre solaire, on écrit le *lâm* sans le prononcer, et la lettre suivante est doublée. Devant une lettre lunaire, on le prononce.' },
        {
          type: 'table',
          head: ['Famille', 'Son modèle', 'Ses quatorze lettres'],
          rows: [
            ['Solaires', 'الشَّمْسُ (ash-shamsu)', 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن'],
            ['Lunaires', 'الْقَمَرُ (al-qamaru)', 'ء ب ج ح خ ع غ ف ق ك م ه و ي'],
          ],
        },
        { type: 'p', text: 'Le *lâm* est lui-même une lettre solaire : voilà pourquoi اللَّبَنُ, au chapitre 4, portait une *chedda*. Une seule surprise : le *jîm* se fait plutôt à l’avant de la bouche, et pourtant il est lunaire. On dit *al-jamalu*, le chameau.' },
      ],
    },
    {
      title: 'De « un » à « le »',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Indéfini', 'Défini', 'Sens'],
          rows: [
            ['نَجْمٌ (najmun)', 'النَّجْمُ (an-najmu)', 'étoile'],
            ['رَجُلٌ (rajulun)', 'الرَّجُلُ (ar-rajulu)', 'homme'],
            ['دِيكٌ (dîkun)', 'الدِّيكُ (ad-dîku)', 'coq'],
            ['طَالِبٌ (ṭâlibun)', 'الطَّالِبُ (aṭ-ṭâlibu)', 'étudiant'],
            ['مَسْجِدٌ (masjidun)', 'الْمَسْجِدُ (al-masjidu)', 'mosquée'],
          ],
        },
        { type: 'p', text: 'Dans l’autre sens, on retire *al-*, la *chedda* s’en va avec lui, et le *tanwîn* revient : السُّكَّرُ redevient سُكَّرٌ. La seconde *chedda*, celle du *kâf*, reste : elle appartient au mot.' },
      ],
    },
    {
      title: 'Les heures de la prière',
      level: 2,
      blocks: [
        { type: 'p', text: 'Les cinq prières portent le nom d’un moment de la journée. Voilà un bon entraînement : une seule est du côté du soleil.' },
        {
          type: 'table',
          head: ['La prière', 'Le moment'],
          rows: [
            ['الْفَجْرُ (al-fajru)', 'l’aube'],
            ['الظُّهْرُ (aẓ-ẓuhru)', 'le milieu du jour'],
            ['الْعَصْرُ (al-ʿaṣru)', 'l’après-midi'],
            ['الْمَغْرِبُ (al-maghribu)', 'le coucher du soleil'],
            ['الْعِشَاءُ (al-ʿishâʾu)', 'la nuit'],
          ],
        },
        { type: 'p', text: 'Attention à une voyelle : *al-ʿishâʾ*, avec un « i », est la prière de la nuit. *Al-ʿashâʾ*, avec un « a », est le repas du soir.' },
      ],
    },
    {
      title: 'Encore des mots de la leçon',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['À la maison', 'La famille et les amis', 'Le corps'],
          rows: [
            ['خُبْز (khubz), pain', 'أَب (ab), père', 'رَأْس (raʾs), tête'],
            ['لَحْم (laḥm), viande', 'أَخ (akh), frère', 'وَجْه (wajh), visage'],
            ['سَمَك (samak), poisson', 'صَدِيق (ṣadîq), ami', 'عَيْن (ʿayn), œil'],
            ['ثَوْب (thawb), vêtement', 'ضَيْف (ḍayf), invité', 'يَد (yad), main'],
          ],
        },
        { type: 'p', text: 'Pour chacun, amuse-toi à chercher son plateau. Le poisson ? *As-samak*, soleil. La main ? *Al-yad*, lune.' },
      ],
    },
  ],

  terms: [
    { ar: 'الْحُرُوفُ الشَّمْسِيَّةُ', tr: 'al-ḥurûf ash-shamsiyya', fr: 'les lettres solaires, qui font taire le « l »' },
    { ar: 'الْحُرُوفُ الْقَمَرِيَّةُ', tr: 'al-ḥurûf al-qamariyya', fr: 'les lettres lunaires, qui le laissent parler' },
    { ar: 'حَرْفُ التَّعْرِيفِ', tr: 'ḥarf at-taʿrîf', fr: 'l’article, *al-*' },
    { ar: 'هَمْزَةُ الْوَصْلِ', tr: 'hamzat al-waṣl', fr: 'la *hamza* de liaison' },
  ],
} satisfies Story
