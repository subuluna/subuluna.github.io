/**
 * Porte 6, « La cabane de Yûnus » : ن ث ق ه et le signe ى. Au dos de la maison de Karîm, la fenêtre éclairée s'ouvre : derrière, six dessins de nuit
 * dont les phrases ont été collées au hasard. Chaque page en rend quelques-unes lisibles, et l'ordre des dessins raconte la nuit.
 */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })

// Portes 1 à 5
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')
const DATTES = mot('dattes', 'تَمْرٌ', 'tamrun', 'des dattes')
const ANE = mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne')
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const NUIT = mot('nuit', 'لَيْلٌ', 'laylun', 'la nuit')
const KARIM = mot('karim', 'كَرِيمٌ', 'karîmun', 'Karîm')
const COURRIER = mot('courrier', 'رِسَالَةٌ', 'risâlatun', 'une lettre')
const OURS = mot('ours', 'دُبٌّ', 'dubbun', 'un ours')
const MER = mot('mer', 'بَحْرٌ', 'baḥrun', 'une mer')
const LAIT = mot('lait', 'حَلِيبٌ', 'ḥalîbun', 'du lait')
const SEL = mot('sel', 'مِلْحٌ', 'milḥun', 'du sel')
const SUCRE = mot('sucre', 'سُكَّرٌ', 'sukkarun', 'du sucre')
const CHAMEAU = mot('chameau', 'جَمَلٌ', 'jamalun', 'un chameau')
const POULE = mot('poule', 'دَجَاجَةٌ', 'dajâjatun', 'une poule')
const PIGEON = mot('pigeon', 'حَمَامَةٌ', 'ḥamâmatun', 'un pigeon')
const MONTER = mot('monter', 'رَكِبَ', 'rakiba', 'il est monté')
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const MANGER = mot('amange', 'أَكَلَ', 'akala', 'il a mangé')
const TETE = mot('tete', 'رَأْسٌ', 'raʾsun', 'une tête')
const EAU = mot('eau', 'مَاءٌ', 'mâʾun', 'de l’eau')
const ROSE = mot('rose', 'وَرْدَةٌ', 'wardatun', 'une rose')
const OREILLER = mot('oreiller', 'وِسَادَةٌ', 'wisâdatun', 'un oreiller')
const REMEDE = mot('remede', 'دَوَاءٌ', 'dawâʾun', 'un médicament')
const MAIN = mot('main', 'يَدٌ', 'yadun', 'une main')
const TENTE = mot('tente', 'خَيْمَةٌ', 'khaymatun', 'une tente')
const DESSINER = mot('dessiner', 'رَسَمَ', 'rasama', 'il a dessiné')
const A_ECRIT = phrase('كَتَبَ', 'kataba', 'il a écrit')
const IL_ECRIT = phrase('يَكْتُبُ', 'yaktubu', 'il écrit')
const ELLE_ECRIT = phrase('تَكْتُبُ', 'taktubu', 'elle écrit')
const MON_PERE = phrase('أَبِي', 'abî', 'mon père')
const MON_FRERE = phrase('أَخِي', 'akhî', 'mon frère')
const MESSAGER = phrase('رَسُولٌ', 'rasûlun', 'un messager')
const AHAD = phrase('أَحَدٌ', 'aḥadun', 'un, unique')

// Jamais montrés, mais faits des mêmes lettres
const CIEL = mot('ciel', 'سَمَاءٌ', 'samâʾun', 'un ciel')
const CHOUETTE = mot('chouette', 'بُومَةٌ', 'bûmatun', 'une chouette')
const BALEINE = mot('baleine', 'حُوتٌ', 'ḥûtun', 'une baleine')
const GRANDE_MAISON = phrase('بَيْتٌ كَبِيرٌ', 'baytun kabîrun', 'une grande maison')
const MAISON_GRANDE = phrase('الْبَيْتُ كَبِيرٌ', 'al-baytu kabîrun', 'La maison est grande.')

// Nûn
const DORMIR = mot('dormir', 'نَامَ', 'nâma', 'il s’est endormi')
const ETOILE = mot('etoile', 'نَجْمٌ', 'najmun', 'une étoile')
const FILLE = mot('fille', 'بِنْتٌ', 'bintun', 'une fille')
const PALMIER = mot('palmier', 'نَخْلَةٌ', 'nakhlatun', 'un palmier')
const ABEILLE = mot('abeille', 'نَحْلَةٌ', 'naḥlatun', 'une abeille')
const LANGUE = mot('langue', 'لِسَانٌ', 'lisânun', 'une langue')
const DE = phrase('مِنْ', 'min', 'de')

// Thâʾ
const TROIS = mot('trois', 'ثَلَاثَةٌ', 'thalâthatun', 'trois')
const TRIANGLE = mot('triangle', 'مُثَلَّثٌ', 'muthallathun', 'un triangle')
const TUNIQUE = mot('tunique', 'ثَوْبٌ', 'thawbun', 'une tunique')
const NEIGE = mot('neige', 'ثَلْجٌ', 'thaljun', 'de la neige')
const TAUREAU = mot('taureau', 'ثَوْرٌ', 'thawrun', 'un taureau')
const FRUITS = mot('fruits', 'ثَمَرٌ', 'thamarun', 'des fruits')
const PUIS = phrase('ثُمَّ', 'thumma', 'puis')

// Qâf
const LUNE = mot('lune', 'قَمَرٌ', 'qamarun', 'une lune')
const LANTERNE = mot('lanterne', 'قِنْدِيلٌ', 'qindîlun', 'une lanterne')
const LIRE = mot('lire', 'قَرَأَ', 'qaraʾa', 'il a lu')
const COEUR = mot('coeur', 'قَلْبٌ', 'qalbun', 'un cœur')
const STYLO = mot('stylo', 'قَلَمٌ', 'qalamun', 'un stylo')
const FEUILLE = mot('feuille', 'وَرَقَةٌ', 'waraqatun', 'une feuille')
const IL_LIT = phrase('يَقْرَأُ', 'yaqraʾu', 'il lit')
const LIS = phrase('اقْرَأْ', 'iqraʾ', 'Lis !')

// Hâʾ
const AIR = mot('air', 'هَوَاءٌ', 'hawâʾun', 'de l’air')
const CROISSANT = mot('croissant', 'هِلَالٌ', 'hilâlun', 'un croissant de lune')
const RIVIERE = mot('riviere', 'نَهْرٌ', 'nahrun', 'une rivière')
const CAFE = mot('cafe', 'قَهْوَةٌ', 'qahwatun', 'du café')
const CADEAU = mot('cadeau', 'هَدِيَّةٌ', 'hadiyyatun', 'un cadeau')
const VISAGE = mot('visage', 'وَجْهٌ', 'wajhun', 'un visage')
const LUI = phrase('هُوَ', 'huwa', 'lui, il')
const ELLE = phrase('هِيَ', 'hiya', 'elle')

// Alif maqṣûra
const LAYLA = mot('layla', 'لَيْلَى', 'laylâ', 'Laylâ')
const VOIR = mot('voir', 'رَأَى', 'raʾâ', 'il a vu')
const CONSTRUIRE = mot('construire', 'بَنَى', 'banâ', 'il a construit')
const COURIR = mot('courir', 'جَرَى', 'jarâ', 'il a couru')
const PLEURER = mot('pleurer', 'بَكَى', 'bakâ', 'il a pleuré')
const SUCRERIE = mot('sucreries', 'حَلْوَى', 'ḥalwâ', 'une sucrerie')
const IL_COURT = phrase('يَجْرِي', 'yajrî', 'il court')
const IL_PLEURE = phrase('يَبْكِي', 'yabkî', 'il pleure')
const VERS = phrase('إِلَى', 'ilâ', 'à, jusqu’à')
const MON_NOM = phrase('اسْمِي', 'ismî', 'mon nom')

const YUNUS = phrase('يُونُسُ', 'yûnusu', 'Yûnus')
const MONTE = phrase('رَكِبَ كَرِيمٌ حِمَارًا', 'rakiba karîmun ḥimâran', 'Karîm est monté sur un âne.')
const DESSINE = phrase('الْوَلَدُ يَرْسُمُ بَيْتًا', 'al-waladu yarsumu baytan', 'L’enfant dessine une maison.')

const LIT = phrase('قَرَأَ يُونُسُ كِتَابًا', 'qaraʾa yûnusu kitâban', 'Yûnus a lu un livre.')
const FROID = phrase('هَوَاءٌ بَارِدٌ', 'hawâʾun bâridun', 'Un air froid.')
const ECLAIRE = phrase('الْقَمَرُ قِنْدِيلٌ كَبِيرٌ', 'al-qamaru qindîlun kabîrun', 'La lune est une grande lanterne.')
const SAPPELLE = phrase('اسْمِي لَيْلَى', 'ismî laylâ', 'Je m’appelle Laylâ.')
const ANE_DORT = phrase('نَامَ حِمَارِي', 'nâma ḥimârî', 'Mon âne s’est endormi.')
const YUNUS_DORT = phrase('ثُمَّ نَامَ يُونُسُ', 'thumma nâma yûnusu', 'Puis Yûnus s’est endormi.')

export default {
  cover: {
    image: 'cabane',
    text: [
      'La grande feuille est posée à l’envers sur le lit de Yûsuf. Les six pièces sont de l’autre côté. De ce côté-ci, il fait nuit.',
      'Laylâ passe le doigt sur la fenêtre de la cabane, la seule qui soit éclairée. Le papier bouge. La fenêtre s’ouvre, comme un volet.',
      'Derrière, il y a une poche. Dans la poche, six dessins pas plus grands que la main, et un mot de Bilâl.',
    ],
    letter: { text: 'Karîm m’a rendu la suite de sa leçon : une nuit de Yûnus, son grand frère. Il a écrit les phrases dans le noir, sous sa couverture, et il les a collées au hasard. Je lui ai demandé : « Et toi, à cette heure-là, tu ne dormais pas ? » J’attends toujours sa réponse.', from: 'Bilâl' },
    after: [
      'Sous le dessin de la cabane, où quelqu’un tient un livre, la phrase parle d’un âne.',
      '— On décolle tout, dit Laylâ, et on recommence.',
      '— Il nous manque quatre lettres, dit Yûsuf. Et regarde celle-ci : on dirait un *yâʾ*, mais il n’a plus ses points.',
    ],
    people: [
      { who: 'yunus', name: 'Yûnus', text: 'a une cabane, une lanterne, et jamais sommeil.' },
      { who: 'karim', name: 'Karîm', text: 'dormait. C’est lui qui le dit.' },
      { who: 'ane', name: 'L’âne', text: 'écoute tout, du pied de l’arbre.' },
      { who: 'ensemble', name: 'Yûsuf et Laylâ', text: 'lisent à la lampe, eux aussi.' },
    ],
    goals: ['lire ن, ث, ق et ه, partout dans un mot', 'reconnaître ى, le « â » qui ressemble à un yâʾ', 'ne plus confondre un cœur et un chien', 'dire comment tu t’appelles, en arabe', 'lire un verset entier, sans une seule lettre pâle'],
    path: [
      { kicker: 'une histoire', phrase: MONTE },
      { kicker: 'une maison', phrase: DESSINE },
      { kicker: 'une nuit', phrase: LIT },
    ],
  },

  before: {
    title: 'Avant d’entrer',
    text: ['Il est tard. Laylâ baisse la lampe, pour qu’on ne voie pas la lumière sous la porte. Et tout bas, Yûsuf relit les mots des portes d’avant.'],
    words: [LIVRE, CHIEN, DATTES, ANE, MAISON, NUIT],
    fresh: { title: 'Trois mots que personne ne t’a montrés', text: 'Tu connais toutes leurs lettres. Garde-les bien : ils reviennent tous les trois avant la fin.', words: [CIEL, CHOUETTE, BALEINE] },
    notes: [
      {
        title: 'Cette nuit est finie',
        points: ['كَتَبَ, il a écrit : c’est fini. يَكْتُبُ, il écrit : il est en train de le faire.', 'La nuit que tu vas lire est passée. Dans ses phrases, tout ce que l’on fait est donc fini, comme كَتَبَ.'],
      },
    ],
    pair: {
      title: 'Une grande maison, ou la maison est grande ?',
      phrase: MAISON_GRANDE,
      text: 'بَيْتٌ كَبِيرٌ, une grande maison. الْبَيْتُ كَبِيرٌ, la maison est grande. Un *al* devant le premier mot, et tout change. Entre les deux, le français met « est ». L’arabe n’écrit rien : on le comprend tout seul.',
    },
    practice: {
      kind: 'choix',
      title: 'Tu t’en souviens ?',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Qu’est-ce que c’est ?', say: BALEINE.say, choices: [OURS, BALEINE, CHIEN], answer: 1, explain: '*ḥûtun*, une baleine. Le *wâw* allonge le « ou ».' },
        { ask: '« La maison est grande » : quelle case ?', choices: [son(GRANDE_MAISON), son(MAISON_GRANDE)], answer: 1, hint: 'Cherche *al*, tout au début.', explain: '*al-baytu kabîrun*. Sans *al*, ce serait « une grande maison ».' },
        { ask: 'Et ici ?', say: CHOUETTE.say, choices: [POULE, PIGEON, CHOUETTE], answer: 2, explain: '*bûmatun*, une chouette. Un ة est attaché au bout.' },
        { ask: '« Il écrit », en ce moment : quelle case ?', choices: [son(IL_ECRIT), son(A_ECRIT), son(ELLE_ECRIT)], answer: 0, hint: 'Pour lui, un *yâʾ* devant.', explain: '*yaktubu*, il écrit. كَتَبَ, c’est déjà fini.' },
        { ask: 'Lis, puis touche l’image.', say: CIEL.say, choices: [ROSE, CIEL, TENTE], answer: 1, explain: '*samâʾun*, un ciel. La hamza est par terre, après le « â ».' },
      ],
    },
    start: 'Cinq mots sur quinze. Les dix autres attendent dans le noir, à l’encre pâle.',
  },

  letters: [
    {
      letter: 'ن',
      title: 'Un œuf dans le nid',
      text: [
        'Laylâ décolle la phrase de l’âne du bout de l’ongle, et la met de côté. Elle prend les autres, une par une.',
        '— Bilâl l’a écrit : le grand frère s’appelle *Yûnus*, dit Yûsuf. Son nom est forcément quelque part.',
        'Il cherche un mot qui commence par *yû* et finit par *sou*. Il en trouve deux, pareils. Au milieu, une seule lettre qu’il ne connaît pas.',
        '— *Yû… nu… su*, lit Laylâ. C’est un *n* ! Regarde : un nid tout rond, et un œuf dedans.',
      ],
      memo: { image: 'nid', text: 'Un nid tout rond, et un œuf au-dessus : le *nûn* fait « n », comme « nid ».' },
      mouth: 'c’est le « n » de « nid ». Mais attention : en français, il disparaît souvent dans le nez, comme dans « pain ». En arabe, il s’entend toujours. مِنْ se dit comme « mine », jamais comme « main ».',
      hands: 'Au début et au milieu, il ne reste qu’une petite dent, avec son point au-dessus. Un point dessous, ce serait un *bâʾ*. Deux points au-dessus, un *tâʾ*. Au bout du mot, le nid revient tout entier.',
      words: [DORMIR, ETOILE, FILLE, PALMIER, ABEILLE, LANGUE],
      notes: [
        {
          title: 'Un palmier, une abeille',
          words: [
            { ...son(PALMIER), fr: PALMIER.fr },
            { ...son(ABEILLE), fr: ABEILLE.fr },
          ],
          points: ['Un seul point les sépare. نَخْلَةٌ, un palmier : la jarre a une olive au-dessus, *kh*. نَحْلَةٌ, une abeille : la jarre est vide, *ḥ*.', 'Lis-les l’un après l’autre, jusqu’à ce que ta gorge fasse la différence.'],
        },
        {
          title: 'Le *n* qui ne s’écrit pas',
          points: [
            'Depuis la porte 1, tu dis un *n* à la fin des mots : *kitâbun*, *baytun*. Celui-là n’a pas de nid : ce sont les deux petites boucles, ou les deux petits traits, qui le disent.',
            'Quand tu vois un vrai *nûn*, il fait partie du mot. Dans لِسَانٌ, *lisânun*, il y a les deux : le premier *n* est écrit, le second est dans les boucles.',
            'مِنْ, *min*, veut dire « de ». Tu le retrouveras à la dernière page.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Où est le point ?',
        intro: 'Regarde bien la petite dent : un point dessus, un point dessous, ou deux.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: ETOILE.say, choices: [ROSE, ETOILE, PALMIER], answer: 1, explain: '*najmun*, une étoile. La jarre du milieu a son olive dedans : *j*.' },
          { ask: '« Une abeille » : quelle case ?', choices: [son(PALMIER), son(ABEILLE)], answer: 1, hint: 'La jarre est vide : c’est le souffle, *ḥ*.', explain: '*naḥlatun*, une abeille. Avec une olive au-dessus, ce serait un palmier.' },
          { ask: 'Et ici ?', say: LANGUE.say, choices: [LANGUE, TETE, MAIN], answer: 0, explain: '*lisânun*, une langue : celle de la bouche, et aussi celle que l’on parle.' },
          { ask: '« Une fille » : quelle case ?', choices: [son(MAISON), son(PORTE), son(FILLE)], answer: 2, hint: 'Cherche un point au-dessus de la dent du milieu.', explain: '*bintun*, une fille. بَيْتٌ lui ressemble, mais ses deux points sont dessous.' },
          { ask: 'Lis, puis touche l’image.', say: DORMIR.say, choices: [MANGER, DORMIR, MONTER], answer: 1, explain: '*nâma*, il s’est endormi. L’alif allonge le « a ».' },
        ],
      },
      reward: { text: 'Deux mots, et tu les lis tous les deux. Quelqu’un n’a pas tenu jusqu’au bout.', word: ANE_DORT, after: '— *Mon* âne ! dit Yûsuf. Alors c’est Karîm qui raconte. Mais Karîm dormait, non ?' },
    },

    {
      letter: 'ث',
      title: 'Trois étoiles',
      text: [
        'Une phrase commence par un tout petit mot : une lettre inconnue, puis un *mîm* avec sa shadda.',
        '— On dirait un *bâʾ*, dit Yûsuf. Mais ses points sont au-dessus, et il y en a trois.',
        '— Trois, répète Laylâ. En anglais, *three*.',
        'Elle ne croit pas si bien dire. Cette lettre se prononce exactement comme le début de *three*. Et en arabe, c’est elle qui commence le mot « trois ».',
      ],
      memo: { image: 'hamac', text: 'Un hamac sous trois étoiles : le *thâʾ* se dit comme le début de *three*.' },
      mouth: 'glisse le bout de la langue entre les dents, et souffle. C’est le « th » de *three*. Ce n’est ni un « s » ni un « t » : ta langue doit dépasser un tout petit peu.',
      hands: 'Elle se tient comme le *bâʾ* et le *tâʾ*. Seuls les points changent : un dessous, deux dessus, trois dessus. Au début et au milieu, il ne reste qu’une petite dent.',
      words: [TROIS, TRIANGLE, NEIGE, TAUREAU, TUNIQUE, FRUITS],
      notes: [
        {
          title: 'La famille du trois',
          words: [
            { ...son(TROIS), fr: TROIS.fr },
            { ...son(TRIANGLE), fr: TRIANGLE.fr },
          ],
          points: ['ثَلَاثَةٌ, trois. مُثَلَّثٌ, un triangle : une forme à trois côtés. Dans les deux, on entend ث, ل, ث.', 'Dans مُثَلَّثٌ, la shadda double le *lâm* : *mu-thal-la-thun*.'],
        },
        {
          title: 'Puis',
          words: [{ ...son(PUIS), fr: PUIS.fr }],
          points: ['ثُمَّ, *thum-ma*, c’est « puis ». Quand on l’entend, on sait que l’histoire n’est pas finie.', 'تَمْرٌ, des dattes. ثَمَرٌ, des fruits. Un point de plus, une voyelle de plus, et l’assiette n’est plus la même.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Deux points, ou trois ?',
        intro: 'Compte les points, puis sors un peu la langue.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: NEIGE.say, choices: [SEL, LAIT, NEIGE], answer: 2, explain: '*thaljun*, de la neige. Tout est blanc ici, il fallait lire.' },
          { ask: '« Des fruits » : quelle case ?', choices: [son(FRUITS), son(DATTES)], answer: 0, hint: 'Trois points, et un « a » après le *mîm*.', explain: '*thamarun*, des fruits. تَمْرٌ, ce sont des dattes.' },
          { ask: 'Et ici ?', say: TRIANGLE.say, choices: [TROIS, TRIANGLE, MAISON], answer: 1, explain: '*muthallathun*, un triangle. Compte les ث : il y en a deux.' },
          { ask: '« Puis » : quelle case ?', choices: [son(TUNIQUE), son(TAUREAU), son(PUIS)], answer: 2, hint: 'C’est le plus court, et il porte une shadda.', explain: '*thumma*, puis. La shadda double le *mîm*.' },
          { ask: 'Lis, puis touche l’image.', say: TAUREAU.say, choices: [TAUREAU, CHAMEAU, OURS], answer: 0, explain: '*thawrun*, un taureau. Le *wâw* porte un petit rond : il glisse.' },
        ],
      },
      reward: { text: 'On connaît donc la fin de l’histoire. Reste à savoir comment elle a commencé.', word: YUNUS_DORT, after: '— *Puis* Yûnus, dit Laylâ. Donc quelqu’un s’est endormi avant lui. Je crois que je sais qui.' },
    },

    {
      letter: 'ق',
      title: 'La grenouille du puits',
      text: [
        'Il fait nuit, et Yûnus tient un livre. Mais le mot qui dit ce qu’il en fait commence par une lettre inconnue.',
        '— Elle est ronde, avec deux points au-dessus, dit Yûsuf. On dirait une grenouille qui sort la tête de l’eau.',
        '— À la porte 3, on nous avait prévenus, dit Laylâ : un « k » bien plus profond. C’est lui.',
        'Yûsuf essaie. *Ka*. Trop près des dents. Il recommence, du fond de la gorge, là où l’on se gargarise : *qa*. Dehors, une grenouille lui répond.',
      ],
      memo: { image: 'grenouille', text: 'Une grenouille au fond du puits : ses deux yeux dépassent, et sa voix monte de tout en bas, *qâ*.' },
      mouth: 'un « k » qui descend tout au fond de la gorge. La langue recule, et la voyelle devient plus grave. Si tu sens l’air passer près des dents, c’est encore un *kâf*.',
      hands: 'Au début et au milieu, une petite boucle ronde, et ses deux points au-dessus. Au bout du mot, elle descend sous la ligne, comme un nid plus profond. Sa cousine, avec un seul point, t’attend derrière la porte 7.',
      words: [LUNE, LANTERNE, LIRE, COEUR, STYLO, FEUILLE],
      notes: [
        {
          title: 'Le cœur et le chien',
          words: [
            { ...son(COEUR), fr: COEUR.fr },
            { ...son(CHIEN), fr: CHIEN.fr },
          ],
          points: ['قَلْبٌ, un cœur. كَلْبٌ, un chien. Une seule lettre change : le *q* du fond, ou le *k* de devant.', 'Si tu parles de ton cœur et qu’on t’apporte une laisse, recommence, plus profond.'],
        },
        {
          title: 'La famille de la lecture',
          words: [
            { ...son(LIRE), fr: LIRE.fr },
            { ...son(IL_LIT), fr: IL_LIT.fr },
            { ...son(LIS), fr: LIS.fr },
          ],
          points: ['Partout, les mêmes trois lettres : ق, ر et la hamza.', 'قُرْآنٌ vient de cette famille : une lecture, une récitation. C’est le nom du Coran.', 'وَرَقَةٌ, une feuille : celle de l’arbre, et celle du cahier. L’arabe fait comme le français.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Devant, ou tout au fond ?',
        intro: 'Le *k* de la porte 3, ou le *q* de la grenouille ?',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: LUNE.say, choices: [LUNE, ETOILE, CIEL], answer: 0, explain: '*qamarun*, une lune. Deux « a » courts, et deux points au-dessus.' },
          { ask: '« Un cœur » : quelle case ?', choices: [son(CHIEN), son(COEUR)], answer: 1, hint: 'Deux points au-dessus, et la voix tout au fond.', explain: '*qalbun*, un cœur. كَلْبٌ, c’était le chien.' },
          { ask: 'Et ici ?', say: STYLO.say, choices: [LANGUE, COURRIER, STYLO], answer: 2, explain: '*qalamun*, un stylo. Le français lui connaît un cousin : « calame », un roseau taillé pour écrire.' },
          { ask: '« Une lanterne » : quelle case ?', choices: [son(LANTERNE), son(LUNE), son(LIRE)], answer: 0, hint: 'Le plus long : il y a un *yâʾ* qui allonge, *dî*.', explain: '*qindîlun*, une lanterne. Celle de Yûnus se balance au-dessus de son livre.' },
          { ask: 'Lis, puis touche l’image.', say: FEUILLE.say, choices: [LIVRE, FEUILLE, COURRIER], answer: 1, explain: '*waraqatun*, une feuille. Elle finit par un ة.' },
        ],
      },
      reward: { text: 'Voilà pourquoi la cabane était éclairée. Et dans la foulée, la phrase de la lune s’éclaire aussi.', word: LIT, after: '— La lune, une lanterne ? dit Yûsuf. Il s’est passé quelque chose, entre les deux.' },
    },

    {
      letter: 'ه',
      title: 'Deux yeux dans la nuit',
      text: [
        'Un des dessins est presque tout noir. La lanterne est éteinte. On ne voit que des feuilles qui volent, et deux yeux ronds, dans un coin.',
        '— Et le premier mot me regarde aussi, dit Yûsuf.',
        'Laylâ rit. C’est vrai : au début d’un mot, cette lettre a deux yeux. Au milieu, un en haut, un en bas. Au bout, il ne lui en reste qu’un.',
        '— Et dans un arbre, la nuit, deux yeux, ça dit quoi ?',
        '— *Hou*, répond Yûsuf.',
      ],
      memo: { image: 'chouette', text: 'Une chouette dans la nuit : ses deux yeux sont le début du *hâʾ*, et elle fait « hou ».' },
      mouth: 'un souffle tout léger, sans rien qui gratte : le « h » de l’anglais *hello*. Le *ḥâʾ* de la jarre souffle bien plus fort. Et même au bout d’un mot, il s’entend : *wajh*.',
      hands: 'C’est la lettre qui change le plus de visage : deux yeux au début, هـ, un œil dessus et un œil dessous au milieu, un seul au bout. Là, elle ressemble à un ة qui aurait perdu ses points. Elle donne la main à tout le monde.',
      words: [AIR, CROISSANT, RIVIERE, CAFE, CADEAU, VISAGE],
      notes: [
        {
          title: 'Lui, elle',
          words: [
            { ...son(LUI), fr: LUI.fr },
            { ...son(ELLE), fr: ELLE.fr },
          ],
          points: ['هُوَ, *huwa*, lui. هِيَ, *hiya*, elle. Un souffle, puis un « w » ou un « y » qui porte sa voyelle.', 'هُوَ يُونُسُ : lui, c’est Yûnus. Le « est » ne s’écrit pas, comme dans الْبَيْتُ كَبِيرٌ.'],
        },
        {
          title: 'Le café',
          points: ['قَهْوَةٌ, *qah-wa-tun*. Le petit rond dit que le *hâʾ* n’a pas de voyelle, mais on l’entend quand même.'],
          travel: '*qahwa* est passé par le turc, puis par l’italien, avant d’arriver dans nos tasses. En route, le *q* est devenu un « c », et le souffle s’est perdu : café.',
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Un œil, deux yeux',
        intro: 'Au début, au milieu ou au bout : cherche la lettre qui regarde.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: CROISSANT.say, choices: [ETOILE, LUNE, CROISSANT], answer: 2, explain: '*hi-lâ-lun*, un croissant de lune. Les deux yeux sont au début.' },
          { ask: '« Une rivière » : quelle case ?', choices: [son(RIVIERE), son(MER)], answer: 0, hint: 'Un point au-dessus de la première dent : *n*.', explain: '*nahrun*, une rivière. بَحْرٌ, c’est la mer.' },
          { ask: 'Et ici ?', say: CADEAU.say, choices: [REMEDE, CADEAU, OREILLER], answer: 1, explain: '*hadiyyatun*, un cadeau. La shadda double le *yâʾ*.' },
          { ask: '« Un visage » : quelle case ?', choices: [son(COEUR), son(TETE), son(VISAGE)], answer: 2, hint: 'L’œil est au bout du mot.', explain: '*wajhun*, un visage. Entre le *wâw* et l’œil, une jarre avec son olive dedans.' },
          { ask: 'Lis, puis touche l’image.', say: CAFE.say, choices: [CAFE, LAIT, EAU], answer: 0, explain: '*qahwatun*, du café. Au milieu, un œil en haut, un œil en bas.' },
        ],
      },
      reward: { text: 'Deux mots, et la lanterne s’éteint. C’est le dessin le plus noir des six.', word: FROID, after: '— Un courant d’air ! dit Laylâ. C’est pour ça qu’il leur fallait la lune.' },
    },

    {
      sign: 'ى',
      kicker: 'Un alif déguisé',
      title: 'Les yoyos sont tombés',
      text: [
        'Il reste une phrase, et un seul mot pâle. Laylâ se penche, et se redresse aussitôt.',
        '— C’est mon nom ! Qui a écrit mon nom sur un dessin de Karîm ?',
        'Elle relit, lettre par lettre : *lay*, puis un *lâm*, puis un *yâʾ* qui a perdu ses deux points.',
        '— S’il se lisait « y », tu t’appellerais *Laylay*, dit Yûsuf. Sans ses points, il se lit « â ». C’est un alif déguisé.',
      ],
      memo: { image: 'yoyostombes', text: 'Les deux yoyos sont tombés par terre. « Aaah ! » La lettre n’a plus ses points, et elle dit « â ».' },
      mouth: 'un « â » long, le même que celui de l’alif. À l’oreille, personne ne les distingue : c’est ton œil qui doit voir que les points manquent.',
      change: {
        title: 'Avec ses points, sans ses points',
        text: ['Au bout d’un mot, le *yâʾ* garde ses deux points : on lit « î ». Cette lettre-ci n’en a pas : on lit « â ».', 'Parfois, deux points de moins, et c’est un autre mot. Regarde bien la fin.'],
        pairs: [
          [MON_PERE, phrase('أَبَى', 'abâ', 'il a refusé')],
          [IL_COURT, phrase(COURIR.ar, COURIR.tr, COURIR.fr)],
          [IL_PLEURE, phrase(PLEURER.ar, PLEURER.tr, PLEURER.fr)],
        ],
      },
      words: [LAYLA, VOIR, CONSTRUIRE, COURIR, PLEURER, SUCRERIE],
      notes: [
        {
          title: 'De… à…',
          words: [
            { ...son(DE), fr: DE.fr },
            { ...son(VERS), fr: VERS.fr },
          ],
          points: ['مِنْ dit d’où l’on part. إِلَى dit où l’on va. Au bout de إِلَى, encore un « â » sans points.', 'مِنْ بَابٍ إِلَى بَابٍ, *min bâbin ilâ bâbin* : de porte en porte. C’est ce que tu fais depuis le début de ce livre.'],
        },
        {
          title: 'Je m’appelle…',
          words: [{ ...son(MON_NOM), fr: MON_NOM.fr }],
          points: [
            'اسْمِي, mon nom. Ajoute ton prénom, et c’est fini : اسْمِي يُونُسُ, je m’appelle Yûnus. À toi, avec le tien.',
            'Le premier alif est tout nu, sans hamza. Il prête juste un petit « i » pour pouvoir commencer. Dans الْ, il prête un « a ».',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Avec ou sans ses points ?',
        intro: 'Regarde le bout du mot avant de le lire.',
        rounds: [
          { ask: 'Qu’a-t-il fait ?', say: CONSTRUIRE.say, choices: [DESSINER, CONSTRUIRE, MANGER], answer: 1, explain: '*banâ*, il a construit. Pas de points au bout : « â ».' },
          { ask: '« Il a couru » : quelle case ?', choices: [son(IL_COURT), son(COURIR)], answer: 1, hint: 'C’est fini : pas de *yâʾ* devant, et pas de points au bout.', explain: '*jarâ*, il a couru. يَجْرِي, il court, en ce moment.' },
          { ask: 'Et ici ?', say: SUCRERIE.say, choices: [SUCRE, FRUITS, SUCRERIE], answer: 2, explain: '*ḥalwâ*, une sucrerie. Un *wâw* qui parle, puis un « â » déguisé.' },
          { ask: '« Il a vu » : quelle case ?', choices: [son(VOIR), son(PLEURER), son(LIRE)], answer: 0, hint: 'Une hamza au milieu, et pas de points au bout.', explain: '*raʾâ*, il a vu. La hamza s’arrête net, puis vient le « â ».' },
          { ask: 'Lis, puis touche l’image.', say: PLEURER.say, choices: [COURIR, PLEURER, VOIR], answer: 1, explain: '*bakâ*, il a pleuré. يَبْكِي, il pleure.' },
        ],
      },
      reward: { text: 'Quinze mots sur quinze. Il ne reste plus une seule lettre pâle.', word: SAPPELLE, after: '— Moi ? dit Laylâ. Je n’ai jamais écrit ça !' },
    },
  ],

  photos: {
    tab: 'Dessins',
    kicker: 'Quinze mots, six phrases',
    title: 'Les six dessins de la nuit',
    text: ['Laylâ étale les phrases sur la couverture. Yûsuf aligne les six dessins.', '— Karîm les avait collées au hasard, dit-il. Mais une histoire a un ordre.', '— Celle-ci commence par un livre, dit Laylâ, et elle finit par quelqu’un qui dort.'],
    items: [
      { ...LIT, image: 'litcabane', gloss: ['a lu', 'Yûnus', 'un livre'], caption: 'À voix haute. Une histoire, ça se partage.' },
      { ...FROID, image: 'courantair', gloss: ['de l’air', 'froid'], caption: 'Un seul souffle, et plus de lanterne.' },
      { ...ECLAIRE, image: 'lunelanterne', gloss: ['la lune', 'une lanterne', 'grande'], caption: 'Celle-là, aucun vent ne l’éteint.' },
      { ...SAPPELLE, image: 'chouettelayla', gloss: ['mon nom', 'Laylâ'], caption: 'Yûnus a donné un nom à la chouette. Laylâ, la vraie, fait semblant d’être fâchée.' },
      { ...ANE_DORT, image: 'anedort', gloss: ['s’est endormi', 'mon âne'], caption: 'Au milieu de l’histoire. Il n’a jamais su la fin.' },
      { ...YUNUS_DORT, image: 'yunusdort', gloss: ['puis', 's’est endormi', 'Yûnus'], caption: 'La chouette, elle, attend toujours la suite.' },
    ],
    order: [4, 2, 5, 0, 3, 1],
    band: { title: 'Les phrases de la nuit', open: 'elle est à toi. Son dessin l’attend, page « Dessins ».' },
    note: {
      title: 'Raconter une nuit',
      points: [
        'Tout est fini, cette nuit-là : قَرَأَ, il a lu ; نَامَ, il s’est endormi. L’action passe devant, et celui qui l’a faite vient juste après : قَرَأَ يُونُسُ.',
        'ثُمَّ relie deux moments : d’abord l’âne, *puis* Yûnus.',
        'الْقَمَرُ قِنْدِيلٌ كَبِيرٌ : la lune *est* une grande lanterne. On nomme la lune, avec الْ. Puis on dit ce qu’elle est, sans الْ. Et « est » ne s’écrit pas.',
        'يُونُسُ n’a pas de *n* à la fin, comme أَحْمَدُ. Certains prénoms s’en passent, c’est tout.',
      ],
    },
    tell: { title: 'Raconte la nuit', text: 'Cache les phrases. Raconte la nuit à voix haute, dessin après dessin, et dis *thumma* chaque fois que tu passes au suivant. Puis touche les phrases, pour vérifier.' },
    practice: {
      kind: 'choix',
      title: 'As-tu tout compris ?',
      intro: 'Relis la phrase, puis réponds.',
      rounds: [
        { ask: 'Qu’a lu Yûnus ?', say: LIT, choices: [COURRIER, LIVRE, FEUILLE], answer: 1, explain: '*kitâban*, un livre. Il finit en *-an* : c’est ce qu’on a lu.' },
        { ask: 'Qu’est-ce qui a éteint la lanterne ?', say: FROID, choices: [AIR, EAU, NEIGE], answer: 0, explain: '*hawâʾun*, de l’air. Et il était froid : *bâridun*.' },
        { ask: 'Comment s’appelle la chouette ?', say: SAPPELLE, choices: [son(YUNUS), son(KARIM), son(LAYLA)], answer: 2, hint: 'Cherche celui dont le bout n’a pas de points.', explain: '*laylâ*. La chouette porte le même nom que Laylâ. Laylâ n’est pas sûre d’aimer ça.' },
        { ask: 'Qui s’est endormi en premier ?', say: ANE_DORT, choices: [KARIM, ANE, CHIEN], answer: 1, explain: '*ḥimârî*, mon âne. Puis Yûnus : *thumma nâma yûnusu*.' },
        { ask: 'Qui a tout vu, et dit qu’il dormait ?', choices: [KARIM, ANE, CHOUETTE], answer: 0, hint: 'Regarde bien la petite fenêtre, dans chaque dessin.', explain: '*karîmun*. À la petite fenêtre, il est là six fois sur six, les yeux grands ouverts.' },
      ],
    },
  },

  writing: {
    title: 'Écrire « une lune »',
    text: ['Yûsuf veut envoyer un dessin de nuit à Karîm. Il trace une cabane, et un rond au-dessus.', '— On dirait un œuf, dit Laylâ.', '— C’est la lune.', '— Alors écris-le dessous. Sinon, il croira que tu as dessiné un nid.'],
    build: {
      word: LUNE,
      steps: [
        { ink: 'قَـ', letter: 'ق', syllable: 'a', text: '*qa*. Une petite boucle ronde, posée sur la ligne, et la main se tend vers la gauche.' },
        { ink: 'قَمَـ', letter: 'م', syllable: 'a', text: '*ma*. Le *mîm* prend la main, fait un petit nœud, et repart.' },
        { ink: 'قَمَرٌ', letter: 'ر', syllable: 'un', text: '*run*. Le *râʾ* glisse sous la ligne. Il ne tend la main à personne, et le mot s’arrête.' },
      ],
    },
    tip: 'Les points se posent en dernier, quand tout le mot est tracé. Et quand on écrit vite, deux points deviennent un petit trait, et trois points un petit chapeau.',
    trace: [
      { ...LUNE, bare: 'قمر' },
      { ...RIVIERE, bare: 'نهر' },
      { ...NEIGE, bare: 'ثلج' },
      { ...LAYLA, bare: 'ليلى' },
    ],
    dictation: [ETOILE, COEUR, LAYLA, LIT],
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'Le même nom, il y a très longtemps',
    text: ['Au dos du dernier dessin, Karîm a écrit tout petit : « Mon frère porte le nom d’un prophète. »', 'Laylâ se lève sans bruit et prend son Coran. Ce nom, elle le connaît : c’est aussi celui d’une sourate, la dixième.'],
    word: YUNUS,
    syllables: [
      { letter: 'ي', file: 'uu' },
      { letter: 'ن', file: 'u' },
      { letter: 'س', file: 'u' },
    ],
    meaning: ['*Yûnus*, Jonas en français : un prophète, envoyé à tout un peuple.', 'Un jour, un très grand poisson l’avale. Dans le noir, il appelle Dieu, et il est sauvé. Tu l’as lu au début de cette porte : حُوتٌ, c’est le mot que dit le Coran pour ce poisson.'],
    verse: { ar: 'وَإِنَّ يُونُسَ لَمِنَ الْمُرْسَلِينَ', tr: 'wa-inna yûnusa la-mina l-mursalîna', fr: 'Et Yûnus était bien l’un des messagers.', source: 'Coran, sourate aṣ-Ṣâffât (37), verset 139', recited: '037-139' },
    around: [
      'Cherche une lettre pâle. Il n’y en a pas. C’est le premier verset que tu lis en entier, d’un bout à l’autre. Prends ton temps.',
      'إِنَّ, *inna*, c’est comme dire « vraiment ». Il change la fin du nom qui le suit : *yûnusa*, et non *yûnusu*.',
      'لَمِنَ, « bien parmi » : c’est le مِنْ que tu viens d’apprendre, avec un petit *la* devant, qui insiste. Et الْمُرْسَلِينَ, les messagers, « ceux qu’on envoie », est de la famille de رَسُولٌ et de رِسَالَةٌ.',
      'Écoute ensuite le récitateur. Le *n* de إِنَّ porte une shadda : on le tient longtemps. Et à la fin, on s’arrête : la dernière voyelle se tait, *al-mursalîn*, et le « î » s’étire.',
    ],
    othersText: 'Trois versets t’attendaient, avec des lettres pâles, aux portes 3, 4 et 5. Maintenant, tu les lis en entier. Lis d’abord, touche ensuite.',
    others: [
      { ...phrase('إِنِّي لَكُمْ رَسُولٌ أَمِينٌ', 'innî lakum rasûlun amînun', 'Je suis pour vous un messager digne de confiance.'), source: 'Coran, sourate ash-Shuʿarâʾ (26), verset 107', recited: '026-107' },
      { ...phrase('سَلَامٌ قَوْلًا مِنْ رَبٍّ رَحِيمٍ', 'salâmun qawlan min rabbin raḥîmin', 'Paix : parole d’un Seigneur miséricordieux.'), source: 'Coran, sourate Yâ-Sîn (36), verset 58', recited: '036-058' },
      { ...phrase('قُلْ هُوَ اللَّهُ أَحَدٌ', 'qul huwa llâhu aḥadun', 'Dis : Il est Dieu, Unique.'), source: 'Coran, sourate al-Ikhlâṣ (112), verset 1', recited: '112-001' },
      { ...LIS, source: 'sourate al-ʿAlaq (96), verset 1' },
    ],
    note: 'اقْرَأْ, « lis ! ». La sourate 96 commence par ce mot. La tradition raconte que ce fut le premier révélé. C’est le verbe de Yûnus dans sa cabane : قَرَأَ.',
  },

  challenge: [
    { ask: 'Comment se lit cette syllabe ?', show: 'قِ', choices: [{ label: 'qa', say: { ar: 'قَ', tr: 'qa' } }, { label: 'qi', say: { ar: 'قِ', tr: 'qi' } }, { label: 'qu', say: { ar: 'قُ', tr: 'qu' } }], answer: 1, explain: 'قِ se lit « qi » : le trait est en dessous.' },
    { ask: 'Quel mot va avec l’image ?', image: 'etoile', choices: [son(LUNE), son(CROISSANT), son(ETOILE)], answer: 2, explain: 'نَجْمٌ : une étoile.' },
    { ask: 'Que veut dire ce mot ?', show: CADEAU.ar, choices: [{ label: CADEAU.fr, ...son(CADEAU) }, { label: RIVIERE.fr, ...son(RIVIERE) }, { label: VISAGE.fr, ...son(VISAGE) }], answer: 0, explain: 'هَدِيَّةٌ : un cadeau. Les deux yeux sont au début.' },
    { ask: '« Un cœur » : quelle case ?', choices: [son(CHIEN), son(COEUR), son(STYLO)], answer: 1, explain: 'قَلْبٌ : un cœur. كَلْبٌ, avec le *kâf*, c’est un chien.' },
    { ask: 'Quel mot va avec l’image ?', image: 'trois', choices: [son(TROIS), son(TRIANGLE), son(TUNIQUE)], answer: 0, explain: 'ثَلَاثَةٌ : trois. مُثَلَّثٌ, c’est un triangle.' },
    { ask: 'Que veut dire ce petit mot ?', show: PUIS.ar, choices: [{ label: DE.fr, ...son(DE) }, { label: VERS.fr, ...son(VERS) }, { label: PUIS.fr, ...son(PUIS) }], answer: 2, explain: 'ثُمَّ : puis. Et l’histoire continue.' },
    { ask: 'Dans quel mot la fin se lit-elle « â » ?', choices: [son(MON_PERE), son(VERS), son(MON_FRERE)], answer: 1, explain: 'إِلَى : pas de points au bout, donc « â ». Les deux autres finissent en « î ».' },
    { ask: 'Que dit cette phrase ?', show: YUNUS_DORT.ar, choices: [{ label: ANE_DORT.fr, ...son(ANE_DORT) }, { label: LIT.fr, ...son(LIT) }, { label: YUNUS_DORT.fr, ...son(YUNUS_DORT) }], answer: 2, explain: 'ثُمَّ : puis. نَامَ : il s’est endormi.' },
    { ask: 'Quelqu’un se présente. Qui est-ce ?', show: SAPPELLE.ar, choices: [{ label: LAYLA.fr, ...son(LAYLA) }, { label: YUNUS.fr, ...son(YUNUS) }, { label: KARIM.fr, ...son(KARIM) }], answer: 0, explain: 'اسْمِي لَيْلَى : je m’appelle Laylâ.' },
    { ask: 'Un mot du Coran. Que veut-il dire ?', show: LIS.ar, choices: [{ label: MESSAGER.fr, ...son(MESSAGER) }, { label: LIS.fr, ...son(LIS) }, { label: AHAD.fr, ...son(AHAD) }], answer: 1, explain: 'اقْرَأْ : lis !' },
  ],

  end: {
    count: 'Au premier jour, cinq mots sur quinze. Aujourd’hui, les quinze, et toute une nuit à raconter. Tu sais :',
    title: 'Et Yûsuf ?',
    text: ['Le lendemain matin, Laylâ prépare la réponse. Sur l’enveloppe, elle écrit d’abord qui l’envoie, et à qui.'],
    image: 'verre',
    found: {
      phrase: phrase('مِنْ لَيْلَى إِلَى كَرِيمٍ', 'min laylâ ilâ karîmin', 'De Laylâ, à Karîm.'),
      after: ['— Et moi ? dit Yûsuf, la bouche pleine.', 'Laylâ retourne l’enveloppe. Il est là, dessiné au crayon, le nez dans un verre plus grand que lui. Dessous, elle a écrit ce qu’il vient de faire.'],
    },
    phrase: 'شَرِبَ يُوسُفُ لَبَنًا',
    after: ['Le deuxième mot, tu le lis presque : c’est lui. Il ne manque que deux lettres. Elles t’attendent derrière la porte 7.'],
  },

  lesson: [
    { title: 'Le nûn, et le n des petites boucles', level: 2, blocks: [{ type: 'p', text: 'Le *nûn* est une lettre du mot : نَجْمٌ, بِنْتٌ, لِسَانٌ. Le *n* de la fin, dans *najmun*, n’en est pas une : ce sont les deux petites boucles, ou les deux petits traits.' }, { type: 'p', text: 'Ce *n*-là s’en va dès qu’on met الْ : قَمَرٌ, une lune ; الْقَمَرُ, la lune. Un vrai *nûn* ne bouge jamais.' }] },
    { title: 'Un, deux ou trois points', level: 2, blocks: [{ type: 'p', text: 'Au début et au milieu d’un mot, cinq lettres se réduisent à une petite dent. Les points disent laquelle.' }, { type: 'ul', items: ['Un point dessous : *bâʾ*, بَيْتٌ.', 'Deux points dessous : *yâʾ*, يَدٌ.', 'Un point dessus : *nûn*, نَهْرٌ.', 'Deux points dessus : *tâʾ*, تَمْرٌ.', 'Trois points dessus : *thâʾ*, ثَمَرٌ.'] }] },
    { title: 'Le qâf et le kâf', level: 2, blocks: [{ type: 'p', text: 'Ce sont deux lettres, et deux sons. Le *kâf* se dit devant, comme en français : كَلْبٌ. Le *qâf* se dit tout au fond, et la voyelle qui le suit devient plus grave : قَلْبٌ.' }] },
    { title: 'Deux « h »', level: 2, blocks: [{ type: 'p', text: 'Le français écrit « h » et ne dit rien. L’arabe en a deux, et on les entend toujours.' }, { type: 'ul', items: ['*Hâʾ*, un souffle léger : هَوَاءٌ, نَهْرٌ, وَجْهٌ.', '*Ḥâʾ*, un souffle fort, du milieu de la gorge : حِمَارٌ, بَحْرٌ, مِلْحٌ.'] }, { type: 'p', text: 'Au bout d’un mot, le *hâʾ* ressemble à un ة. Les deux points font la différence : وَجْهٌ finit par un souffle, وَرَقَةٌ par un « t ».' }] },
    { title: 'Le « â » sans points', level: 2, blocks: [{ type: 'p', text: 'On l’appelle *alif maqṣûra*. On ne le trouve qu’à la fin des mots : لَيْلَى, إِلَى, رَأَى. Il se lit toujours « â », comme un alif.' }, { type: 'p', text: 'Dans beaucoup de Corans imprimés, le *yâʾ* de la fin s’écrit lui aussi sans ses points. C’est alors la voyelle d’avant qui te guide : après un « i », c’est un *yâʾ* ; après un « a », c’est un « â ».' }] },
    { title: 'De, à', level: 2, blocks: [{ type: 'p', text: 'مِنْ, de. إِلَى, à, jusqu’à. Le mot qui les suit finit en « i » : كَرِيمٌ, Karîm ; إِلَى كَرِيمٍ, à Karîm. لَيْلَى, elle, ne change jamais.' }] },
    { title: 'Mon nom', level: 2, blocks: [{ type: 'p', text: 'اسْمِي, puis le prénom : اسْمِي كَرِيمٌ, je m’appelle Karîm. Mot à mot, « mon nom, Karîm ».' }, { type: 'p', text: 'Le premier alif de اسْمِي n’a pas de hamza. Il est là pour aider à commencer, et il se tait quand un autre mot passe devant. Celui de الْ fait pareil.' }] },
    { title: 'Une phrase sans « est »', level: 2, blocks: [{ type: 'p', text: 'الْبَيْتُ كَبِيرٌ, la maison est grande. هُوَ يُونُسُ, lui, c’est Yûnus. الْقَمَرُ قِنْدِيلٌ كَبِيرٌ, la lune est une grande lanterne. On dit de qui l’on parle, puis ce qu’on en dit. Rien entre les deux.' }] },
  ],
} satisfies DoorStory
