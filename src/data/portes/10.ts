/**
 * Porte 10, « La grande lecture » : aucune lettre nouvelle, mais ce qui se passe entre deux mots. Les mots sont des pierres dans la rivière, une liaison est un pont :
 * l'alif de الْ se couche et se tait, la voyelle longue se raccourcit pour lui laisser la place, et devant une lettre du soleil le lâm se couche aussi.
 * Une sorte de pont par jour, du mercredi au vendredi ; le samedi, Yûsuf lit au téléphone les six phrases du retour, et la porte répond à la question laissée par la neuvième.
 * Le chat des voisins, entré par la fenêtre, change de place à chaque mot à lire.
 */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })

// Portes 1 à 9
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const ANE = mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne')
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')
const CHAT = mot('chat', 'قِطٌّ', 'qiṭṭun', 'un chat')
const ECOLE = mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école')
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const UN_LIT = mot('lit', 'سَرِيرٌ', 'sarîrun', 'un lit')
const LUNE = mot('lune', 'قَمَرٌ', 'qamarun', 'une lune')
const LANTERNE = mot('lanterne', 'قِنْدِيلٌ', 'qindîlun', 'une lanterne')
const RIVIERE = mot('riviere', 'نَهْرٌ', 'nahrun', 'une rivière')
const COURIR = mot('courir', 'جَرَى', 'jarâ', 'il a couru')
const ARBRE = mot('arbre', 'شَجَرَةٌ', 'shajaratun', 'un arbre')
const JARDIN = mot('jardin', 'حَدِيقَةٌ', 'ḥadîqatun', 'un jardin')
const CHEMIN = mot('chemin', 'طَرِيقٌ', 'ṭarîqun', 'un chemin')
const PARTIR = mot('partir', 'ذَهَبَ', 'dhahaba', 'il est parti')
const GRIMPER = mot('grimper', 'صَعِدَ', 'ṣaʿida', 'il a grimpé')
const KARIM = phrase('كَرِيمٌ', 'karîmun', 'Karîm')
const YUNUS = phrase('يُونُسُ', 'yûnusu', 'Yûnus')
const UNE_MERE = phrase('أُمٌّ', 'ummun', 'une mère')
const DANS = phrase('فِي', 'fî', 'dans')
const SUR = phrase('عَلَى', 'ʿalâ', 'sur')
const VERS = phrase('إِلَى', 'ilâ', 'à, jusqu’à')
const SOUS = phrase('تَحْتَ', 'taḥta', 'sous')
const DERRIERE = phrase('خَلْفَ', 'khalfa', 'derrière')
const ET = phrase('وَ', 'wa', 'et')
const LA_MAISON = phrase('الْبَيْتُ', 'al-baytu', 'la maison')
const LA_LUNE = phrase('الْقَمَرُ', 'al-qamaru', 'la lune')
const LE_SOLEIL = phrase('الشَّمْسُ', 'ash-shamsu', 'le soleil')
const L_ANE = phrase('الْحِمَارُ', 'al-ḥimâru', 'l’âne')
const L_ANNEE = phrase('السَّنَةُ', 'as-sanatu', 'l’année')
const DANS_LA_MAISON = mot('dansmaison', 'فِي الْبَيْتِ', 'fi l-bayti', 'dans la maison')
const A_LA_MAISON = phrase('إِلَى الْبَيْتِ', 'ila l-bayti', 'à la maison')
const JOUENT = phrase('يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ', 'yalʿabu l-aṭfâlu fi l-ḥadîqati', 'Les enfants jouent dans le jardin.')
const PARTI = phrase('ذَهَبَ صَدِيقِي مَعَ أَخِي', 'dhahaba ṣadîqî maʿa akhî', 'Mon ami est parti avec mon frère.')
/** La dernière phrase de la carte : elle fermait la porte 9. */
const RETOUR = phrase('رَجَعَ الْأَطْفَالُ فِي ضَوْءِ الْقَمَرِ', 'rajaʿa l-aṭfâlu fî ḍawʾi l-qamari', 'Les enfants sont rentrés au clair de lune.')

// Jamais montrés, mais on en connaît toutes les lettres
const PONT = mot('pont', 'جِسْرٌ', 'jisrun', 'un pont')
const TRAVERSER = mot('traverser', 'عَبَرَ', 'ʿabara', 'il a traversé')
const ARRIVER = mot('arriver', 'وَصَلَ', 'waṣala', 'il est arrivé')
const AU_DESSUS = phrase('فَوْقَ', 'fawqa', 'au-dessus de, sur')
const DEVANT = phrase('أَمَامَ', 'amâma', 'devant')

// Pont 1 : l'alif
const RENTRER = phrase('رَجَعَ', 'rajaʿa', 'il est rentré')
const LES_ENFANTS = phrase('الْأَطْفَالُ', 'al-aṭfâlu', 'les enfants')
const LA_MAISON_I = phrase('الْبَيْتِ', 'al-bayti', 'la maison')
const DERRIERE_LA_MAISON = phrase('خَلْفَ الْبَيْتِ', 'khalfa l-bayti', 'derrière la maison')
const ET_L_ANE = phrase('وَالْحِمَارُ', 'wa-l-ḥimâru', 'et l’âne')
const DEVANT_LA_MAISON = mot('devantmaison', 'أَمَامَ الْبَيْتِ', 'amâma l-bayti', 'devant la maison')
const DERRIERE_LA_PORTE = mot('derriereporte', 'خَلْفَ الْبَابِ', 'khalfa l-bâbi', 'derrière la porte')
const SOUS_LE_BUREAU = mot('sousbureau', 'تَحْتَ الْمَكْتَبِ', 'taḥta l-maktabi', 'sous le bureau')
const SUR_LE_BUREAU = mot('surbureau', 'فَوْقَ الْمَكْتَبِ', 'fawqa l-maktabi', 'sur le bureau')

// Pont 2 : la voyelle longue
const SUR_LA_MAISON = phrase('عَلَى الْبَيْتِ', 'ʿala l-bayti', 'sur la maison')
const DANS_MA_MAISON = phrase('فِي بَيْتِي', 'fî baytî', 'dans ma maison')
const SUR_LE_LIVRE = mot('surlivre', 'عَلَى الْكِتَابِ', 'ʿala l-kitâbi', 'sur le livre')
const JUSQU_A_LA_PORTE = mot('jusquaporte', 'إِلَى الْبَابِ', 'ila l-bâbi', 'jusqu’à la porte')
const DANS_L_EAU = mot('danseau', 'فِي الْمَاءِ', 'fi l-mâʾi', 'dans l’eau')

// Pont 3 : le lâm
const L_ARBRE_I = phrase('الشَّجَرَةِ', 'ash-shajarati', 'l’arbre')
const AU_DESSUS_DE_L_ARBRE = phrase('فَوْقَ الشَّجَرَةِ', 'fawqa sh-shajarati', 'au-dessus de l’arbre')
const LE_CIEL_I = phrase('السَّمَاءِ', 'as-samâʾi', 'le ciel')
const DANS_LE_CIEL = phrase('فِي السَّمَاءِ', 'fi s-samâʾi', 'dans le ciel')
const ET_LE_SOLEIL = phrase('وَالشَّمْسُ', 'wa-sh-shamsu', 'et le soleil')
const SOUS_LE_LIT = mot('souslit', 'تَحْتَ السَّرِيرِ', 'taḥta s-sarîri', 'sous le lit')
const DERRIERE_LA_FLEUR = mot('derrierefleur', 'خَلْفَ الزَّهْرَةِ', 'khalfa z-zahrati', 'derrière la fleur')
const DANS_L_ARBRE = mot('dansarbre', 'عَلَى الشَّجَرَةِ', 'ʿala sh-shajarati', 'dans l’arbre')
const DANS_LA_CAISSE = mot('danscaisse', 'فِي الصُّنْدُوقِ', 'fi ṣ-ṣundûqi', 'dans la caisse')
const JOUR_DE_L_AN = phrase('رَأْسُ السَّنَةِ', 'raʾsu s-sanati', 'le jour de l’an')

// Les six dessins du retour
const LUNE_HAUTE = phrase('الْقَمَرُ فَوْقَ الشَّجَرَةِ', 'al-qamaru fawqa sh-shajarati', 'La lune est au-dessus de l’arbre.')
const PORTE_LA_LANTERNE = phrase('يُونُسُ يَحْمِلُ الْقِنْدِيلَ', 'yûnusu yaḥmilu l-qindîla', 'Yûnus porte la lanterne.')
const TRAVERSEE = phrase('عَبَرَ الْأَطْفَالُ النَّهْرَ', 'ʿabara l-aṭfâlu n-nahra', 'Les enfants ont traversé la rivière.')
const ARRIVEE = phrase('وَصَلَ الْأَطْفَالُ وَالْحِمَارُ إِلَى الْبَيْتِ', 'waṣala l-aṭfâlu wa-l-ḥimâru ila l-bayti', 'Les enfants et l’âne sont arrivés à la maison.')
const MERE_DEVANT = phrase('أُمُّ كَرِيمٍ أَمَامَ الْبَابِ', 'ummu karîmin amâma l-bâbi', 'La mère de Karîm est devant la porte.')
const DORT = phrase('نَامَ الْحِمَارُ فِي السَّرِيرِ', 'nâma l-ḥimâru fi s-sarîri', 'L’âne s’est endormi dans le lit.')

const AU_REVOIR = phrase('مَعَ السَّلَامَةِ', 'maʿa s-salâmati', 'Au revoir, va en paix.')
const A_BIENTOT = phrase('إِلَى اللِّقَاءِ', 'ila l-liqâʾi', 'À bientôt.')
const VERS_LE_CIEL = phrase('إِلَى السَّمَاءِ', 'ila s-samâʾi', 'vers le ciel')

export default {
  cover: {
    image: 'coussins',
    text: [
      'Cinq coussins sur le tapis bleu. Le tapis, c’est la rivière. Les coussins, ce sont les pierres, et Laylâ a posé un mot sur chacun : toute la dernière phrase de la carte, celle du clair de lune.',
      'Yûsuf prend son élan. *Rajaʿa !* Il saute. *Al-aṭfâlu !* Il saute. *Fî !* Un mot, un saut. Au cinquième coussin, il n’a plus de souffle, et la phrase est en miettes. Laylâ passe après lui. Elle ne saute pas. Elle marche, et elle dit tout d’un trait.',
      '« Comment tu fais ? » « Je prends les ponts. » Yûsuf regarde entre les coussins. Il ne voit que du tapis. « Cherche bien, dit Laylâ. Et dépêche-toi. Tu as lu la lettre de Bilâl ? »',
    ],
    letter: { text: 'Karîm a dessiné le retour : six dessins, une phrase au dos de chacun. Samedi, à six heures, il vous appellera. Il n’y a pas école ce jour-là, mais toute la classe viendra écouter. Et c’est vous qui lirez. Il appelle ça « la grande lecture ». Il ne demande qu’une chose : pas de trous entre les mots. Une phrase en morceaux, dit-il, c’est une phrase que son âne a mâchée.', from: 'Bilâl' },
    after: ['« Toute la classe », répète Yûsuf. Il a soudain très soif.', 'Laylâ étale les six dessins, côté phrases. « Vingt-deux mots, et tu sais tous les lire. » « Alors, qu’est-ce qui me manque ? » « Dix ponts. »'],
    people: [
      { who: 'yusuf', name: 'Yûsuf', text: 'saute très bien. Samedi, ça ne suffira pas.' },
      { who: 'layla', name: 'Laylâ', text: 'passe d’un mot à l’autre sans jamais se mouiller les pieds.' },
      { who: 'karim', name: 'Karîm', text: 'a dessiné la fin de l’histoire. Samedi, on entendra enfin sa voix.' },
      { who: 'chat', name: 'Le chat des voisins', text: 'est entré par la fenêtre. Depuis, on le retrouve partout.' },
    ],
    goals: ['savoir quand l’alif de الْ ne se dit plus', 'raccourcir فِي, إِلَى et عَلَى devant الْ', 'laisser le *lâm* se taire entre deux mots', 'dire où se cache un chat : dedans, dessus, dessous, derrière', 'lire une phrase de cinq mots d’un seul souffle'],
    path: [
      { kicker: 'un jardin', phrase: JOUENT },
      { kicker: 'un ami', phrase: PARTI },
      { kicker: 'un retour', phrase: RETOUR },
    ],
  },

  before: {
    title: 'Avant de sauter',
    text: ['On est mercredi. La grande lecture, c’est samedi. « Il y a trois sortes de ponts, dit Laylâ. Une par jour, et tu seras prêt. »', '« On commence par laquelle ? » « Par les pierres. Un pont, ça se pose sur deux mots bien solides. » Elle en sort six, et Yûsuf les lit presque sans regarder.'],
    words: [LUNE, ARBRE, LANTERNE, RIVIERE, ANE, UN_LIT],
    fresh: { title: 'Trois mots pour le voyage', text: 'Tu connais déjà toutes leurs lettres. Le premier n’est dans aucune phrase de Karîm. Tu vas pourtant l’entendre toute la semaine.', words: [PONT, TRAVERSER, ARRIVER] },
    notes: [
      {
        title: 'Où ça ?',
        words: [
          { ...son(AU_DESSUS), fr: AU_DESSUS.fr },
          { ...son(SOUS), fr: SOUS.fr },
          { ...son(DEVANT), fr: DEVANT.fr },
          { ...son(DERRIERE), fr: DERRIERE.fr },
        ],
        points: [
          'Tu connais تَحْتَ et خَلْفَ depuis la partie de cache-cache. Voici leurs contraires : فَوْقَ, au-dessus, et أَمَامَ, devant.',
          'Après ces quatre mots, le suivant finit en « i », comme après فِي : فَوْقَ الْبَيْتِ, *fawqa l-bayti*, au-dessus de la maison.',
          'Regarde aussi comment ils finissent : par un « a », tous les quatre. Garde-le en tête. C’est lui qui va porter le pont.',
        ],
      },
    ],
    pair: {
      title: 'Où sont passés les deux « a » ?',
      phrase: RETOUR,
      text: 'C’est la phrase des coussins. Lis الْأَطْفَالُ tout seul : *al-aṭfâlu*. Lis الْقَمَرُ : *al-qamaru*. Les deux mots commencent par un « a ». Touche maintenant la phrase, et tends l’oreille. Les deux « a » n’y sont plus. « Ils sont tombés à l’eau », dit Yûsuf. Il ne croit pas si bien dire.',
    },
    practice: {
      kind: 'choix',
      title: 'Les pierres tiennent-elles ?',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Qu’est-ce que c’est ?', say: PONT.say, choices: [RIVIERE, PONT, CHEMIN], answer: 1, explain: '*jisrun*, un pont. نَهْرٌ, c’est la rivière. L’un ne va pas sans l’autre.' },
        { ask: '« Au-dessus de » : quelle case ?', choices: [son(SOUS), son(DERRIERE), son(AU_DESSUS)], answer: 2, hint: 'Cherche le *wâw*, juste au milieu du mot.', explain: '*fawqa*, au-dessus de. تَحْتَ, c’est « sous ».' },
        { ask: 'Et ici ?', say: TRAVERSER.say, choices: [TRAVERSER, COURIR, ARRIVER], answer: 0, explain: '*ʿabara*, il a traversé. D’une rive à l’autre, ou d’un mot à l’autre.' },
        { ask: '« La lune », toute seule : quelle case ?', choices: [son(LUNE), son(LA_LUNE)], answer: 1, hint: 'Pour dire « la », il te faut un الْ au début.', explain: '*al-qamaru*, la lune. Toute seule, elle a son « a ». Profites-en, il ne va pas durer.' },
        { ask: 'Lis, puis touche l’image.', say: ARRIVER.say, choices: [PARTIR, GRIMPER, ARRIVER], answer: 2, explain: '*waṣala*, il est arrivé. ذَهَبَ, c’était « il est parti ». Entre les deux, il y a toute l’histoire.' },
      ],
    },
    start: 'Vingt-deux mots, et tu les lis tous. Ce qui manque, ce sont les ponts : dix, et pas un seul pour l’instant. Chaque vague est un trou entre deux mots.',
  },

  letters: [
    {
      bridge: 'alif',
      tab: 'Pont 1',
      kicker: 'Pont 1 sur 3',
      title: 'L’alif se couche',
      text: [
        'Laylâ prend la règle en bois de Yûsuf et la plante toute droite, entre deux coussins. « Voilà l’alif de الْ. Quand rien ne passe devant lui, il se tient debout et prête un “a” au *lâm* : *al.* »',
        '« Mais si un mot arrive devant, on n’a plus besoin de lui. Ce mot finit déjà par une voyelle, et elle suffit. » Elle lâche la règle. *Clac.* La voilà couchée, d’un coussin à l’autre.',
        'Yûsuf pose un pied dessus, puis l’autre. Il passe. « On lui marche dessus, et il ne dit rien ? » « C’est même à ça qu’on reconnaît un pont », dit Laylâ.',
      ],
      memo: { image: 'regle', text: 'Debout, l’alif prête son « a » au *lâm*. Couché entre deux mots, il fait un pont, et il se tait.' },
      mouth: 'la dernière voyelle du premier mot tombe droit sur le *lâm* du second. Ne t’arrête pas, ne reprends pas ton souffle : *ra-ja-ʿal-aṭ-fâ-lu*. On dirait un seul long mot.',
      crossings: {
        title: 'Pose la règle',
        text: ['Touche chaque mot : tu l’entends tout seul. Puis touche le bouton orange, et la règle tombe entre les deux. Une lettre bleue est passée à l’eau : on la voit toujours, on ne l’entend plus.'],
        items: [
          { stones: [RENTRER, LES_ENFANTS], joined: phrase('رَجَعَ الْأَطْفَالُ', 'rajaʿa l-aṭfâlu', 'Les enfants sont rentrés.') },
          { stones: [DERRIERE, LA_MAISON_I], joined: DERRIERE_LA_MAISON },
          { stones: [ET, L_ANE], joined: ET_L_ANE },
        ],
      },
      pairs: { kicker: 'Deux mots, un seul souffle', title: 'Où est passé le chat ?', text: 'Le chat des voisins ne reste jamais longtemps au même endroit. Lis sans t’arrêter, puis touche : la carte te montre où il est.' },
      words: [DEVANT_LA_MAISON, DERRIERE_LA_PORTE, SOUS_LE_BUREAU, SUR_LE_BUREAU],
      notes: [
        {
          title: 'Tu le fais déjà',
          points: [
            'Dis « les enfants », comme d’habitude. Tu n’as pas dit « lé, enfants ». Tu as dit « lézenfants », d’une traite, sans y penser. Le français relie ses mots. L’arabe aussi.',
            'En arabe, relier se dit avec trois lettres que tu viens de lire : وَصَلَ, il est arrivé. La liaison, c’est وَصْلٌ, *waṣlun*. Un mot arrive jusqu’à l’autre.',
          ],
        },
        {
          title: 'L’alif qui ne se couche jamais',
          words: [
            { ...son(DEVANT), fr: DEVANT.fr },
            { ...son(VERS), fr: VERS.fr },
          ],
          points: ['Ces deux-là portent une *hamza*, au-dessus ou en dessous. Elle les tient debout. Même au milieu d’une phrase, on les entend toujours.', 'L’alif de الْ n’en porte pas. C’est comme ça que tu le reconnais.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Debout ou couché ?',
        intro: 'Tout seul, l’alif de الْ se dit. Après un mot, il se couche.',
        rounds: [
          { ask: 'Où est le chat ?', say: DEVANT_LA_MAISON.say, choices: [SOUS_LE_BUREAU, DEVANT_LA_MAISON, DERRIERE_LA_PORTE], answer: 1, explain: '*amâma l-bayti*, devant la maison. La *hamza* du début se dit. L’alif de الْ se tait.' },
          { ask: 'Dans quelle case l’alif de الْ se tait-il ?', choices: [son(LA_MAISON), son(DERRIERE_LA_MAISON)], answer: 1, hint: 'Cherche la case où un mot passe devant الْ.', explain: '*khalfa l-bayti*. Dans الْبَيْتُ, rien ne passe devant : il reste debout, et on l’entend.' },
          { ask: 'Et maintenant, où est-il ?', say: SUR_LE_BUREAU.say, choices: [SUR_LE_BUREAU, SOUS_LE_BUREAU, DEVANT_LA_MAISON], answer: 0, explain: '*fawqa l-maktabi*, sur le bureau. Juste à la place du cahier.' },
          { ask: '« Et l’âne » : quelle case ?', choices: [son(ET_L_ANE), son(L_ANE)], answer: 0, hint: 'Pour dire « et », il te faut un *wâw* au tout début.', explain: '*wa-l-ḥimâru*, et l’âne. وَ se colle au mot d’après. Le pont est caché dedans.' },
          { ask: 'Que porte Yûnus ?', say: PORTE_LA_LANTERNE, choices: [LIVRE, LUNE, LANTERNE], answer: 2, explain: '*yaḥmilu l-qindîla* : il porte la lanterne. Un seul pont, et la phrase est entière.' },
        ],
      },
      reward: { text: 'Six ponts d’un coup ! Deux phrases de Karîm n’ont plus un seul trou. En voici une.', word: PORTE_LA_LANTERNE, after: 'Et la phrase des coussins ? Vas-y : *rajaʿa l-aṭfâlu fî ḍawʾi l-qamari*. Yûsuf la passe d’une traite, sans un saut. Puis il recommence, pour être sûr que ce n’était pas de la chance.' },
    },

    {
      bridge: 'longue',
      tab: 'Pont 2',
      kicker: 'Pont 2 sur 3',
      title: 'Le chat rentre sa queue',
      text: [
        'Jeudi. Le chat des voisins a choisi son coussin : celui de فِي. Il dort dessus, et sa queue dépasse, toute longue, en travers du passage. *Fîîî.*',
        '« Pousse-toi, j’ai un pont à poser », dit Yûsuf. Le chat fait celui qui n’entend rien. Laylâ approche la règle, tout doucement. Au dernier moment, il rentre sa queue. *Fi l-bayti.*',
        '« C’est exactement ça, dit-elle. Tout seul, فِي est long : *fî*. Mais quand الْ arrive, il faut lui faire de la place. La voyelle devient courte. » « Et la queue ? » « Toujours là. Il s’est couché dessus. »',
      ],
      memo: { image: 'chatlong', text: 'Tout seul, فِي prend toute la place : *fî*. Quand un pont arrive, il rentre sa queue : *fi l-bayti*.' },
      mouth: 'compte les temps sur tes doigts. *Fî*, tout seul, en dure deux. Devant الْ, un seul : *fil-bay-ti*. Si tu dis *fîl*, c’est un éléphant qui vient d’entrer dans la maison.',
      crossings: {
        title: 'Trois queues à rentrer',
        text: ['فِي, إِلَى et عَلَى finissent tous les trois par une voyelle longue. Tu les raccourcis depuis la porte 7. Cette fois, regarde ce qui se passe : deux lettres vont à l’eau.'],
        items: [
          { stones: [DANS, LA_MAISON_I], joined: DANS_LA_MAISON },
          { stones: [VERS, LA_MAISON_I], joined: A_LA_MAISON },
          { stones: [SUR, LA_MAISON_I], joined: SUR_LA_MAISON },
        ],
      },
      pairs: { kicker: 'Deux mots, un seul souffle', title: 'Et maintenant, où est-il ?', text: 'Dedans, dessus, jusqu’au bout du couloir : il visite. Et il finit là où aucun chat ne veut finir.' },
      words: [DANS_LA_MAISON, SUR_LE_LIVRE, JUSQU_A_LA_PORTE, DANS_L_EAU],
      notes: [
        {
          title: 'Dans la maison, dans ma maison',
          words: [
            { ...son(DANS_LA_MAISON), fr: DANS_LA_MAISON.fr },
            { ...son(DANS_MA_MAISON), fr: DANS_MA_MAISON.fr },
          ],
          points: ['Écoute le premier « i ». Avec الْ, il est court. Sans الْ, il n’y a pas de pont à poser : le chat garde sa queue, et le « î » reste long.', 'La phrase des coussins fait pareil. Dans فِي ضَوْءِ الْقَمَرِ, le mot juste après فِي n’a pas de الْ. On dit donc un beau *fî* bien long.'],
        },
        {
          title: 'Écrit, mais pas dit',
          points: ['Sur le papier, rien ne bouge. Le *yâʾ* de فِي et le ى de إِلَى sont toujours là. C’est ta voix qui raccourcit, pas l’encre.', 'Le français connaît ça. Dans « petit chat », le « t » est écrit et tu ne le dis pas. Dans « petit âne », il se réveille.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Long ou court ?',
        intro: 'Devant الْ, la voyelle se raccourcit. Partout ailleurs, elle garde ses deux temps.',
        rounds: [
          { ask: 'Où est le chat ?', say: SUR_LE_LIVRE.say, choices: [DANS_LA_MAISON, SUR_LE_LIVRE, SUR_LE_BUREAU], answer: 1, explain: '*ʿala l-kitâbi*, sur le livre. Toujours celui que tu es en train de lire.' },
          { ask: 'Dans quelle case فِي reste-t-il long ?', choices: [son(DANS_LA_MAISON), son(DANS_MA_MAISON)], answer: 1, hint: 'Cherche la case où il n’y a pas de الْ.', explain: '*fî baytî*, dans ma maison. Pas de الْ, pas de pont : la voyelle garde ses deux temps.' },
          { ask: 'Et là ?', say: DANS_L_EAU.say, choices: [DANS_L_EAU, JUSQU_A_LA_PORTE, DERRIERE_LA_PORTE], answer: 0, explain: '*fi l-mâʾi*, dans l’eau. Il voulait voir les poissons de près. C’est fait.' },
          { ask: '« Sur la maison » : quelle case ?', choices: [son(A_LA_MAISON), son(DANS_LA_MAISON), son(SUR_LA_MAISON)], answer: 2, hint: 'Il commence par le bec ouvert du *ʿayn*.', explain: '*ʿala l-bayti*, sur la maison. إِلَى, c’est « jusqu’à ». فِي, c’est « dans ».' },
          { ask: 'Où sont-ils arrivés ?', say: ARRIVEE, choices: [MAISON, RIVIERE, ECOLE], answer: 0, explain: '*ila l-bayti* : à la maison. Cinq mots, trois ponts, et pas un trou.' },
        ],
      },
      reward: { text: 'Un seul pont de plus. Mais c’était le dernier de la phrase la plus longue.', word: ARRIVEE, after: '« Cinq mots, dit Yûsuf, et je n’ai respiré qu’à la fin ! » Il la relit trois fois, de plus en plus vite. « Doucement, dit Laylâ. Il n’y a pas de trou, mais il n’y a pas le feu non plus. »' },
    },

    {
      bridge: 'lam',
      tab: 'Pont 3',
      kicker: 'Pont 3 sur 3',
      title: 'Deux règles au soleil',
      text: [
        'Vendredi. Plus rien n’arrête Yûsuf. Il prend la première phrase de Karîm, il pose la règle, il avance : *fawqa l...* *Plouf.* Un pied dans le tapis.',
        '« Regarde qui est en face », dit Laylâ. En face, il y a un *shîn*, avec une shadda. Yûsuf se souvient du parasol de la porte 7. « Une lettre du soleil ! Le *lâm* se tait ! » « Alors il ne va pas rester debout pour rien. »',
        'Elle couche une deuxième règle contre la première. « Ton “a” passe par-dessus les deux, et il se pose sur le *shîn*. » *Fawqa sh-shajarati.* Cette fois, Yûsuf arrive au sec.',
      ],
      memo: { image: 'deuxregles', text: 'Au soleil, le *lâm* s’allonge à côté de l’alif. Ils se taisent tous les deux, et la voyelle passe jusqu’à la lettre double.' },
      mouth: 'la voyelle se colle à la lettre double : *faw-qash-sha-ja-ra-ti*. Appuie un peu sur le *sh*, comme sur un tremplin. La shadda te montre où poser le pied.',
      crossings: {
        title: 'Pose les deux règles',
        text: ['Compte les lettres bleues. D’habitude, il y en a deux. Avec فِي, tu en trouveras trois d’un coup.'],
        items: [
          { stones: [AU_DESSUS, L_ARBRE_I], joined: AU_DESSUS_DE_L_ARBRE },
          { stones: [DANS, LE_CIEL_I], joined: DANS_LE_CIEL },
          { stones: [ET, LE_SOLEIL], joined: ET_LE_SOLEIL },
        ],
      },
      pairs: { kicker: 'Deux mots, un seul souffle', title: 'Dernière partie de cache-cache', text: 'Il a séché, et il recommence. Quatre cachettes, quatre lettres du soleil.' },
      words: [SOUS_LE_LIT, DERRIERE_LA_FLEUR, DANS_L_ARBRE, DANS_LA_CAISSE],
      notes: [
        {
          title: 'Trois lettres à l’eau',
          words: [{ ...son(DANS_LE_CIEL), fr: DANS_LE_CIEL.fr }],
          points: ['Dans فِي السَّمَاءِ, le *yâʾ* se tait, l’alif se tait, le *lâm* se tait. Trois lettres de suite, écrites et muettes. Ta voix passe de *fi* à *s* sans se mouiller.', 'C’est le pont le plus long de la porte. Si tu hésites, saute des yeux jusqu’à la shadda.'],
          travel: 'le français a emporté des mots arabes avec leur الْ, sans s’en apercevoir. Dans « alcool » et « algèbre », le *lâm* parle encore. Dans « azimut », il se taisait déjà : en arabe, c’était *as-sumût*, les chemins.',
        },
        {
          title: 'La tête de l’année',
          words: [
            { ...son(L_ANNEE), fr: L_ANNEE.fr },
            { ...son(JOUR_DE_L_AN), fr: JOUR_DE_L_AN.fr },
          ],
          points: ['رَأْسٌ, une tête, puis السَّنَةُ, l’année. Pose le pont : *raʾsu s-sanati*. Mot à mot, « la tête de l’année ». C’est son premier jour.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Une règle ou deux ?',
        intro: 'Une lettre du soleil après الْ : le *lâm* se tait aussi. Sinon, on l’entend.',
        rounds: [
          { ask: 'Où est le chat ?', say: SOUS_LE_LIT.say, choices: [SOUS_LE_LIT, DANS_LA_CAISSE, SOUS_LE_BUREAU], answer: 0, explain: '*taḥta s-sarîri*, sous le lit. C’est toujours là qu’on regarde en dernier.' },
          { ask: 'Dans quelle case n’entends-tu aucun « l » ?', choices: [son(DANS_LA_MAISON), son(DANS_LE_CIEL)], answer: 1, hint: 'Cherche une shadda, juste après le *lâm*.', explain: '*fi s-samâʾi*, dans le ciel. Le *sîn* est une lettre du soleil. Dans فِي الْبَيْتِ, le *lâm* parle.' },
          { ask: 'Et ici, où est-il ?', say: DANS_L_ARBRE.say, choices: [DERRIERE_LA_FLEUR, DANS_L_EAU, DANS_L_ARBRE], answer: 2, explain: '*ʿala sh-shajarati*, dans l’arbre. Monter, il sait. Pour descendre, il attend quelqu’un.' },
          { ask: '« Et le soleil » : quelle case ?', choices: [son(ET_LE_SOLEIL), son(LE_SOLEIL)], answer: 0, hint: 'Il te faut un *wâw*, collé au tout début.', explain: '*wa-sh-shamsu*, et le soleil. De *wa* à *sh*, on passe tout droit.' },
          { ask: 'Qu’ont-ils traversé ?', say: TRAVERSEE, choices: [JARDIN, RIVIERE, CHEMIN], answer: 1, explain: '*an-nahru*, la rivière. Dans la phrase, son « a » du début tombe à l’eau : *l-aṭfâlu n-nahra*.' },
        ],
      },
      reward: { text: 'Dix ponts sur dix ! Il n’y a plus une seule vague sous les phrases de Karîm.', word: TRAVERSEE, after: 'Ce soir-là, Yûsuf fait tout le tapis dans un sens, puis dans l’autre. « Et demain, je prends la règle ? » « Demain, dit Laylâ, tu n’auras que les mots. »' },
    },
  ],

  photos: {
    tab: 'Dessins',
    kicker: 'Vingt-deux mots, six phrases',
    title: 'La grande lecture',
    text: [
      'Samedi, six heures moins cinq. Les six dessins sont alignés sur la table, côté phrases. Pas de règle, pas de lettres bleues : Karîm n’a écrit que les mots. Yûsuf a déjà bu trois verres d’eau.',
      'Le téléphone sonne. « السَّلَامُ عَلَيْكُمْ ! » C’est la voix d’un garçon, un peu enrouée, toute proche. Derrière lui, une classe entière se retient de parler.',
      'Yûsuf prend une grande respiration. Pas entre les mots. Avant.',
    ],
    items: [
      { ...LUNE_HAUTE, image: 'lunearbre', gloss: ['la lune', 'au-dessus de', 'l’arbre'], caption: 'Tout le monde a cherché Ghâlib. Alors tout le monde rentre.' },
      { ...PORTE_LA_LANTERNE, image: 'yunusdevant', gloss: ['Yûnus', 'porte', 'la lanterne'], caption: 'Il marche devant. Derrière lui, ça chuchote très fort.' },
      { ...TRAVERSEE, image: 'sixpont', gloss: ['ont traversé', 'les enfants', 'la rivière'], caption: 'Six sur le pont, un dans l’eau.' },
      { ...ARRIVEE, image: 'anemouille', gloss: ['sont arrivés', 'les enfants', 'et l’âne', 'à', 'la maison'], caption: 'L’âne a mis un peu plus longtemps. Il goutte encore.' },
      { ...MERE_DEVANT, image: 'meredevant', gloss: ['la mère', 'de Karîm', 'devant', 'la porte'], caption: 'Elle ne dit rien. Elle regarde les chaussures.' },
      { ...DORT, image: 'anelit', gloss: ['s’est endormi', 'l’âne', 'dans', 'le lit'], caption: 'Avec la casquette. Karîm a pris le tapis.' },
    ],
    band: { title: 'Les six phrases', open: 'pas un trou. Samedi, tu la liras au téléphone.' },
    note: {
      title: 'La voyelle du bout',
      points: [
        'Avec الْ, le *n* de la fin s’en va, mais la voyelle reste. C’est elle qui touche l’autre rive. Si tu l’avales, le pont tombe.',
        'Elle dit aussi qui fait quoi. « u » pour celui qui agit : عَبَرَ الْأَطْفَالُ. « a » pour ce que l’action touche : النَّهْرَ, الْقِنْدِيلَ.',
        'Et « i » après un mot de lieu : فَوْقَ الشَّجَرَةِ, أَمَامَ الْبَابِ, فِي السَّرِيرِ.',
      ],
    },
    end: {
      kicker: 'Samedi, six heures et quart',
      title: 'Un bruit énorme',
      text: [
        '*Nâma l-ḥimâru fi s-sarîri.* Yûsuf a fini. À l’autre bout, plus rien. Puis quelqu’un pouffe, puis deux, puis toute la classe. Et par-dessus, un cri si fort que le chat tombe de la table. *Hiii-han !*',
        '« C’est l’âne, dit la voix de Bilâl, un peu plus loin. Il est à la fenêtre. Je crois qu’il applaudit. »',
        'Karîm dit au revoir. Yûsuf répond tout de suite, sans réfléchir. C’est Laylâ qui le remarque, une fois le téléphone posé. « Tu as vu ? Il y avait un pont, et tu n’as même pas regardé tes pieds. »',
      ],
      phrases: [
        { ...AU_REVOIR, who: 'karim' },
        { ...A_BIENTOT, who: 'yusuf' },
      ],
    },
    tell: { title: 'La grande lecture, c’est toi', text: 'Referme tous les dessins. Lis les six phrases à la suite, à voix haute, un souffle pour chacune. Ensuite seulement, touche le bouton, et compare.' },
    practice: {
      kind: 'choix',
      title: 'As-tu tout suivi ?',
      intro: 'Relis la phrase, puis réponds.',
      rounds: [
        { ask: 'Où est la lune ?', say: LUNE_HAUTE, choices: [son(SOUS), son(AU_DESSUS), son(DERRIERE)], answer: 1, hint: 'C’est le mot du milieu, celui qui a un *wâw*.', explain: '*fawqa*, au-dessus. Elle éclaire tout le chemin du retour.' },
        { ask: 'Qui est arrivé avec les enfants ?', say: ARRIVEE, choices: [ANE, CHIEN, CHAT], answer: 0, explain: '*wa-l-ḥimâru*, et l’âne. Il est arrivé le dernier, et le plus mouillé.' },
        { ask: 'Qui est devant la porte ?', say: MERE_DEVANT, choices: [son(YUNUS), son(KARIM), son(UNE_MERE)], answer: 2, hint: 'Lis bien le tout premier mot de la phrase.', explain: '*ummu karîmin*, la mère de Karîm. Personne ne sait depuis combien de temps.' },
        { ask: 'Où l’âne s’est-il endormi ?', say: DORT, choices: [RIVIERE, UN_LIT, JARDIN], answer: 1, explain: '*fi s-sarîri*, dans le lit. Trois lettres muettes d’affilée. Il ne faudrait pas le réveiller.' },
        { ask: 'Par où les enfants ont-ils passé la rivière ?', choices: [PONT, CHEMIN, ARBRE], answer: 0, hint: 'Regarde bien le troisième dessin, sous leurs pieds.', explain: '*jisrun*, un pont. L’âne a pris l’autre route. Enfin, il a glissé.' },
      ],
    },
  },

  writing: {
    title: 'Écrire ce qu’on n’entend pas',
    text: [
      'Le lendemain, Yûsuf veut répondre à Karîm. Il commence par ses mots à lui : *rajaʿa l-aṭfâlu*. Il trace le premier, et sa main s’arrête en l’air.',
      '« L’alif se tait. Je l’écris quand même ? » « Toujours, dit Laylâ. Il est couché, il n’est pas parti. Si tu l’enlèves, sur quoi veux-tu qu’on marche ? »',
    ],
    build: {
      word: RENTRER,
      steps: [
        { ink: 'رَ', letter: 'ر', syllable: 'a', text: '*ra*. Le *râʾ* glisse sous la ligne. Il ne tend la main à personne : on lève déjà le crayon.' },
        { ink: 'رَجَـ', letter: 'ج', syllable: 'a', text: '*ja*. Le *jîm* repart tout seul : une vague, un point dessous, et la main tendue.' },
        { ink: 'رَجَعَ', letter: 'ع', syllable: 'a', text: '*ʿa*. Le *ʿayn* prend cette main. Au bout du mot, son bec se ferme, et sa longue queue descend.' },
      ],
    },
    tip: 'Entre deux mots, laisse toujours un blanc, même quand ta voix ne s’arrête pas. Et écris tout : l’alif couché, le *lâm* qui se tait, le *yâʾ* devenu court.',
    trace: [
      { ...PONT, bare: 'جسر' },
      { ...ARRIVER, bare: 'وصل' },
      { ...TRAVERSER, bare: 'عبر' },
      { ...DANS_LA_MAISON, bare: 'في البيت' },
    ],
    dictation: [PONT, TRAVERSER, ARRIVER, DORT],
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'Vers le ciel',
    text: [
      'Dimanche soir. Les coussins sont rangés. La lune est juste au-dessus de l’arbre d’en face, comme sur le premier dessin, et Yûsuf la regarde, le front contre la vitre.',
      '« Comment elle tient, là-haut ? » demande-t-il. Laylâ va chercher son Coran et l’ouvre à la sourate 88, الْغَاشِيَةُ, *al-Ghâshiya*. Son doigt descend jusqu’au dix-huitième verset, et s’arrête sous deux mots.',
    ],
    word: VERS_LE_CIEL,
    crossing: { stones: [VERS, LE_CIEL_I], joined: VERS_LE_CIEL },
    meaning: [
      '*Ila s-samâʾi*, vers le ciel. Deux mots que tu connais, et un pont au milieu. Trois lettres se taisent : le ى, l’alif et le *lâm*.',
      'Dans ce passage, Dieu invite à regarder ce que l’on voit chaque jour sans y penser : les chameaux, le ciel, les montagnes, la terre. Et chaque fois revient la même question : *kayfa*, comment.',
    ],
    verse: {
      ar: 'وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ',
      tr: 'wa-ila s-samâʾi kayfa rufiʿat',
      fr: 'et le ciel, comment il a été élevé',
      source: 'Coran, sourate al-Ghâshiya (88), verset 18',
      recited: '088-018',
    },
    around: [
      'Au début, وَ se colle à إِلَى. Là, pas de pont : cet alif porte une *hamza*, et il se dit toujours.',
      'كَيْفَ, comment. رُفِعَتْ, il a été élevé. Le petit rond sur le *tâʾ* dit qu’il n’a pas de voyelle, et le verset finit sur lui : *rufiʿat*.',
      'Écoute ensuite le récitateur. Entre *ila* et le *sîn*, il ne laisse pas de trou. Puis le « â » de السَّمَاءِ s’étire longtemps, parce qu’une *hamza* le suit, comme dans حَدَائِقَ à la porte 8.',
      'Dans un livre du Coran, l’alif qui se couche porte un signe minuscule : ٱ. On dirait la tête d’un *ṣâd*, celui de وَصْلٌ, la liaison. Quand tu verras ce signe au milieu d’un verset, tu sauras qu’il y a un pont.',
    ],
    othersText: 'Ces trois versets entourent celui que tu viens de lire. Chacun a son pont, toujours après إِلَى. Le dernier, tu l’as ouvert à la porte 5. Lis le milieu sans t’arrêter : *huwa llâhu*. Quand un mot passe devant, l’alif du Nom de Dieu se tait lui aussi.',
    others: [
      { ...phrase('أَفَلَا يَنْظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ', 'a-fa-lâ yanẓurûna ila l-ibili kayfa khuliqat', 'Ne regardent-ils pas les chameaux, comment ils ont été créés,'), source: 'Coran, sourate al-Ghâshiya (88), verset 17', recited: '088-017' },
      { ...phrase('وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ', 'wa-ila l-jibâli kayfa nuṣibat', 'et les montagnes, comment elles ont été dressées,'), source: 'Coran, sourate al-Ghâshiya (88), verset 19', recited: '088-019' },
      { ...phrase('وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ', 'wa-ila l-arḍi kayfa suṭiḥat', 'et la terre, comment elle a été étendue ?'), source: 'Coran, sourate al-Ghâshiya (88), verset 20', recited: '088-020' },
      { ...phrase('قُلْ هُوَ اللَّهُ أَحَدٌ', 'qul huwa llâhu aḥadun', 'Dis : Il est Dieu, Unique.'), source: 'Coran, sourate al-Ikhlâṣ (112), verset 1', recited: '112-001' },
    ],
    note: 'Quand on commence un verset après un silence, rien ne passe devant : l’alif reste debout, et on l’entend. Tu l’as peut-être déjà entendu dans la Fâtiḥa : الْحَمْدُ لِلَّهِ, *al-ḥamdu li-llâhi*. Et si un récitateur s’arrête en chemin pour respirer, il reprend souvent un mot ou deux plus tôt. Lui non plus ne laisse pas de trou.',
  },

  challenge: [
    { ask: 'Dans quelle case l’alif de الْ se dit-il ?', choices: [son(DERRIERE_LA_MAISON), son(LA_MAISON), son(ET_L_ANE)], answer: 1, explain: 'الْبَيْتُ : rien ne passe devant, l’alif reste debout. Dans les deux autres, il s’est couché.' },
    { ask: 'Quel mot va avec l’image ?', image: 'pont', choices: [son(PONT), son(RIVIERE), son(CHEMIN)], answer: 0, explain: 'جِسْرٌ : un pont. نَهْرٌ, c’est la rivière qui passe dessous.' },
    { ask: 'Où est le chat ?', image: 'dansmaison', choices: [son(DEVANT_LA_MAISON), son(DERRIERE_LA_MAISON), son(DANS_LA_MAISON)], answer: 2, explain: 'فِي الْبَيْتِ : dans la maison. أَمَامَ الْبَيْتِ, c’est devant.' },
    { ask: 'Dans quelle case فِي reste-t-il long ?', choices: [son(DANS_LA_MAISON), son(DANS_MA_MAISON), son(DANS_LE_CIEL)], answer: 1, explain: 'فِي بَيْتِي : dans ma maison. Pas de الْ, donc pas de pont.' },
    { ask: 'Et maintenant, où est-il ?', image: 'souslit', choices: [son(SOUS_LE_LIT), son(SOUS_LE_BUREAU), son(DANS_LA_CAISSE)], answer: 0, explain: 'تَحْتَ السَّرِيرِ : sous le lit. تَحْتَ الْمَكْتَبِ, c’est sous le bureau.' },
    { ask: 'Que dit cette phrase ?', show: TRAVERSEE.ar, choices: [{ label: ARRIVEE.fr, ...son(ARRIVEE) }, { label: PORTE_LA_LANTERNE.fr, ...son(PORTE_LA_LANTERNE) }, { label: TRAVERSEE.fr, ...son(TRAVERSEE) }], answer: 2, explain: 'عَبَرَ : il a traversé. وَصَلَ, c’est « il est arrivé ».' },
    { ask: 'Et celle-ci ?', show: MERE_DEVANT.ar, choices: [{ label: MERE_DEVANT.fr, ...son(MERE_DEVANT) }, { label: LUNE_HAUTE.fr, ...son(LUNE_HAUTE) }, { label: DORT.fr, ...son(DORT) }], answer: 0, explain: 'أُمُّ كَرِيمٍ : la mère de Karîm. أَمَامَ الْبَابِ : devant la porte.' },
    { ask: 'Et la dernière ?', show: DORT.ar, choices: [{ label: TRAVERSEE.fr, ...son(TRAVERSEE) }, { label: DORT.fr, ...son(DORT) }, { label: ARRIVEE.fr, ...son(ARRIVEE) }], answer: 1, explain: 'نَامَ : il s’est endormi. فِي السَّرِيرِ : dans le lit.' },
    { ask: 'Dans quelle case n’entends-tu aucun « l » ?', choices: [son(DANS_LE_CIEL), son(DANS_L_EAU), son(SUR_LE_LIVRE)], answer: 0, explain: 'فِي السَّمَاءِ : dans le ciel. Le sîn est une lettre du soleil, et le lâm se tait devant lui.' },
    { ask: 'Deux mots du Coran. Que veulent-ils dire ?', show: VERS_LE_CIEL.ar, choices: [{ label: DANS_LE_CIEL.fr, ...son(DANS_LE_CIEL) }, { label: A_LA_MAISON.fr, ...son(A_LA_MAISON) }, { label: VERS_LE_CIEL.fr, ...son(VERS_LE_CIEL) }], answer: 2, explain: 'إِلَى السَّمَاءِ : vers le ciel. فِي السَّمَاءِ, c’est « dans le ciel ».' },
  ],

  end: {
    count: 'Mercredi, dix trous. Aujourd’hui, dix ponts, et six phrases dites d’un bout à l’autre. Tu sais :',
    title: 'Une feuille blanche',
    text: [
      'Dans l’enveloppe de Médine, il reste une feuille. Yûsuf la retourne, l’approche de la lampe, la gratte du bout de l’ongle. Ni volet, ni fenêtre, ni miette. Elle est blanche des deux côtés.',
      '« Regarde tout en haut », dit Laylâ. Deux mots, minuscules. C’est l’écriture de Bilâl.',
    ],
    image: 'page',
    phrase: phrase('صَفْحَتِي الْأُولَى', 'ṣafḥati l-ûlâ', 'Ma première page'),
    after: [
      '« “Ma première page”, lit Yûsuf. C’est la page de qui ? » « La tienne, dit Laylâ. Une phrase, tu sais. Une page, c’est quand les phrases se tiennent, elles aussi, d’un bord à l’autre. »',
      'C’est ce qui t’attend derrière la porte 11. Avant de l’ouvrir, retourne à la porte 8, et relis la phrase de la grille d’un seul souffle. Tu vas voir : les ponts étaient déjà là.',
    ],
  },

  lesson: [
    {
      title: 'L’alif de الْ',
      level: 2,
      blocks: [
        { type: 'p', text: 'Au début, il se dit : الْبَيْتُ, *al-baytu*, la maison. Quand un mot passe devant, il s’écrit toujours, mais ne se dit plus.' },
        { type: 'ul', items: ['خَلْفَ الْبَيْتِ, *khalfa l-bayti* : derrière la maison.', 'يَحْمِلُ الْقِنْدِيلَ, *yaḥmilu l-qindîla* : il porte la lanterne.', 'وَالْحِمَارُ, *wa-l-ḥimâru* : et l’âne.'] },
        { type: 'p', text: 'Un alif qui porte une *hamza* se dit partout : أَمَامَ, devant, إِلَى, jusqu’à, أُمٌّ, une mère.' },
      ],
    },
    {
      title: 'La voyelle longue devant الْ',
      level: 2,
      blocks: [
        { type: 'p', text: 'Elle devient courte. Sa lettre reste écrite.' },
        { type: 'ul', items: ['فِي, *fî* : فِي الْبَيْتِ, *fi l-bayti*.', 'إِلَى, *ilâ* : إِلَى الْبَابِ, *ila l-bâbi*.', 'عَلَى, *ʿalâ* : عَلَى الْكِتَابِ, *ʿala l-kitâbi*.'] },
        { type: 'p', text: 'Sans الْ, elle garde ses deux temps : فِي بَيْتِي, *fî baytî*, dans ma maison.' },
      ],
    },
    {
      title: 'Devant une lettre du soleil',
      level: 2,
      blocks: [
        { type: 'p', text: 'L’alif se tait, et le *lâm* aussi. La voyelle d’avant se pose sur la lettre double, celle qui porte la shadda.' },
        { type: 'ul', items: ['فَوْقَ الشَّجَرَةِ, *fawqa sh-shajarati* : au-dessus de l’arbre.', 'تَحْتَ السَّرِيرِ, *taḥta s-sarîri* : sous le lit.', 'فِي السَّمَاءِ, *fi s-samâʾi* : dans le ciel. Trois lettres se taisent : le *yâʾ*, l’alif et le *lâm*.'] },
      ],
    },
    {
      title: 'Les mots de lieu',
      level: 2,
      blocks: [
        { type: 'ul', items: ['فِي, dans.', 'عَلَى, sur.', 'فَوْقَ, au-dessus de, et تَحْتَ, sous.', 'أَمَامَ, devant, et خَلْفَ, derrière.', 'إِلَى, jusqu’à, et مِنْ, de.'] },
        { type: 'p', text: 'Après eux, le mot finit en « i » : فَوْقَ الْمَكْتَبِ, sur le bureau, أَمَامَ الْبَابِ, devant la porte.' },
      ],
    },
    {
      title: 'Et quand le premier mot finit sans voyelle ?',
      level: 2,
      blocks: [
        { type: 'p', text: 'مِنْ finit par un petit rond : rien pour porter le pont. Alors on lui prête une voyelle. Tu l’as vu à la porte 9 : مِنَ الْبَيْتِ, *mina l-bayti*, de la maison.' },
        { type: 'p', text: 'Le plus souvent, cette voyelle est un « i » : وَصَلَتْ, elle est arrivée, وَصَلَتِ الْأُمُّ, *waṣalati l-ummu*, la mère est arrivée.' },
      ],
    },
  ],
} satisfies DoorStory
