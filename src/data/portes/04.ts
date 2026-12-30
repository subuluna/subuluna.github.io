/**
 * Porte 4, « L'âne de Karîm » : م ح خ, la shadda et le ة. Une enveloppe mordue arrive de Médine avec six dessins ; leurs phrases se sont
 * décollées, et chaque page en rend une lisible, jusqu'à pouvoir les remettre à leur place.
 */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })

// Portes 1 à 3
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const ECRIRE = mot('ecrire', 'كَتَبَ', 'kataba', 'il a écrit')
const ECRIVAIN = mot('ecrivain', 'كَاتِبٌ', 'kâtibun', 'un écrivain')
const LECON = mot('lecon', 'دَرْسٌ', 'darsun', 'une leçon')
const BILAL = mot('bilal', 'بِلَالٌ', 'bilâlun', 'Bilâl')
const GRAND = mot('grand', 'كَبِيرٌ', 'kabîrun', 'grand')
const MANGE = mot('manger', 'كُلْ', 'kul', 'mange !')
const COQ = mot('coq', 'دِيكٌ', 'dîkun', 'un coq')
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')
const MONTAGNE = mot('montagne', 'جَبَلٌ', 'jabalun', 'une montagne')
const MAISON = mot('maison', 'دَارٌ', 'dârun', 'une maison')
const MA_MAISON = phrase('دَارِي', 'dârî', 'ma maison')
const MON_LIVRE = phrase('كِتَابِي', 'kitâbî', 'mon livre')
const MESSAGER = phrase('رَسُولٌ', 'rasûlun', 'un messager')

// Jamais montrés, mais faits des mêmes lettres
const MONTER = mot('monter', 'رَكِبَ', 'rakiba', 'il est monté')
const PROSTERNER = mot('prosterner', 'سَجَدَ', 'sajada', 'il s’est prosterné')
const FROID = mot('froid', 'بَارِدٌ', 'bâridun', 'froid')

// Mîm
const DATTES = mot('dattes', 'تَمْرٌ', 'tamrun', 'des dattes')
const KARIM = mot('karim', 'كَرِيمٌ', 'karîmun', 'Karîm')
const CHAMEAU = mot('chameau', 'جَمَلٌ', 'jamalun', 'un chameau')
const MOSQUEE = mot('mosquee', 'مَسْجِدٌ', 'masjidun', 'une mosquée')
const BUREAU = mot('bureau', 'مَكْتَبٌ', 'maktabun', 'un bureau')
const SALAM = mot('salam', 'سَلَامٌ', 'salâmun', 'la paix')

// Shadda
const SOURIRE = mot('sourire', 'تَبَسَّمَ', 'tabassama', 'il a souri')
const PROFESSEUR = mot('professeur', 'مُدَرِّسٌ', 'mudarrisun', 'un professeur')
const GRAND_PERE = mot('grandpere', 'جَدِّي', 'jaddî', 'mon grand-père')
const SUCRE = mot('sucre', 'سُكَّرٌ', 'sukkarun', 'du sucre')
const ECHELLE = mot('echelle', 'سُلَّمٌ', 'sullamun', 'une échelle')
const OURS = mot('ours', 'دُبٌّ', 'dubbun', 'un ours')
const ETUDIER = phrase('دَرَسَ', 'darasa', 'il a étudié')
const ENSEIGNER = phrase('دَرَّسَ', 'darrasa', 'il a enseigné')

// Ḥâʾ
const ANE = mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne')
const PORTER = mot('porter', 'حَمَلَ', 'ḥamala', 'il a porté')
const CORDE = mot('corde', 'حَبْلٌ', 'ḥablun', 'une corde')
const MER = mot('mer', 'بَحْرٌ', 'baḥrun', 'une mer')
const LAIT = mot('lait', 'حَلِيبٌ', 'ḥalîbun', 'du lait')
const SEL = mot('sel', 'مِلْحٌ', 'milḥun', 'du sel')

// Khâʾ
const ENTRER = mot('entrer', 'دَخَلَ', 'dakhala', 'il est entré')
const SORTIR = mot('sortir', 'خَرَجَ', 'kharaja', 'il est sorti')
const ONCLE = mot('oncle', 'خَالِي', 'khâlî', 'mon oncle')
const BAGUE = mot('bague', 'خَاتَمٌ', 'khâtamun', 'une bague')
const LAITUE = mot('laitue', 'خَسٌّ', 'khassun', 'une laitue')
const CERVEAU = mot('cerveau', 'مُخٌّ', 'mukhkhun', 'un cerveau')
const ENTREE = phrase('دُخُولٌ', 'dukhûlun', 'une entrée')
const SORTIE = phrase('خُرُوجٌ', 'khurûjun', 'une sortie')

// Tâʾ marbûṭa
const ECOLE = mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école')
const COURRIER = mot('courrier', 'رِسَالَةٌ', 'risâlatun', 'une lettre')
const VELO = mot('velo', 'دَرَّاجَةٌ', 'darrâjatun', 'un vélo')
const POULE = mot('poule', 'دَجَاجَةٌ', 'dajâjatun', 'une poule')
const PIGEON = mot('pigeon', 'حَمَامَةٌ', 'ḥamâmatun', 'un pigeon')
const MECQUE = mot('mecque', 'مَكَّةُ', 'makkatu', 'La Mecque')
const KARIMA = phrase('كَرِيمَةٌ', 'karîmatun', 'généreuse')
const UNE_PROFESSEURE = phrase('مُدَرِّسَةٌ', 'mudarrisatun', 'une professeure')

const PORTE_DE_MA_MAISON = phrase('بَابُ دَارِي', 'bâbu dârî', 'la porte de ma maison')
const LIVRE_NEUF = phrase('كِتَابُ بِلَالٍ جَدِيدٌ', 'kitâbu bilâlin jadîdun', 'Le livre de Bilâl est neuf.')
const LIVRE_DE_BILAL = phrase('كِتَابُ بِلَالٍ', 'kitâbu bilâlin', 'le livre de Bilâl')
const UNE_LECON = phrase('كَتَبَ بِلَالٌ دَرْسًا', 'kataba bilâlun darsan', 'Bilâl a écrit une leçon.')

const MONTE = phrase('رَكِبَ كَرِيمٌ حِمَارًا', 'rakiba karîmun ḥimâran', 'Karîm est monté sur un âne.')
const PORTE = phrase('حَمَلَ حِمَارُ كَرِيمٍ تَمْرًا', 'ḥamala ḥimâru karîmin tamran', 'L’âne de Karîm a porté des dattes.')
const ENTRE = phrase('دَخَلَ حِمَارٌ مَدْرَسَةً', 'dakhala ḥimârun madrasatan', 'Un âne est entré dans une école.')
const SOURIT = phrase('تَبَسَّمَ بِلَالٌ', 'tabassama bilâlun', 'Bilâl a souri.')
const OFFRE = phrase('كُلْ تَمْرًا', 'kul tamran', 'Mange des dattes !')
const SORT = phrase('خَرَجَ حِمَارُ كَرِيمٍ', 'kharaja ḥimâru karîmin', 'L’âne de Karîm est sorti.')
const RAHIM = phrase('رَحِيمٌ', 'raḥîmun', 'miséricordieux')

export default {
  cover: {
    image: 'enveloppe',
    text: [
      'Cette nuit, Yûsuf a mal dormi. Sous son oreiller, il avait glissé la septième photo : deux longues oreilles, et une phrase qu’il ne sait pas finir.',
      'Au matin, le facteur laisse une enveloppe. Elle vient de Médine. Il lui manque un coin.',
      '— On dirait qu’on l’a mordue, dit Laylâ.',
    ],
    letter: { text: 'Karîm, mon élève, n’a pas rendu sa leçon. À la place, il m’a donné six dessins, pour s’expliquer. J’ai collé une phrase sous chacun. Lisez, et dites-moi si vous le croyez.', from: 'Bilâl' },
    after: [
      'Dans l’enveloppe, une longue bande de papier pliée en accordéon : six dessins au crayon. Et tout au fond, six petites phrases. Elles se sont décollées pendant le voyage.',
      '— Laquelle va sous quel dessin ? demande Yûsuf.',
      '— Pour le savoir, il faut les lire, dit Laylâ. Il nous manque trois lettres et deux petits signes.',
    ],
    people: [
      { who: 'karim', name: 'Karîm', text: 'a dix ans, un âne, et une excuse.' },
      { who: 'ane', name: 'L’âne', text: 'a tout vu. Il ne dira rien.' },
      { who: 'bilal', name: 'Bilâl', text: 'attend toujours sa leçon.' },
      { who: 'ensemble', name: 'Yûsuf et Laylâ', text: 'lisent tout ce qui vient de Médine.' },
    ],
    goals: ['lire م, ح et خ, à n’importe quelle place dans un mot', 'lire un mot qui porte une shadda, ou qui finit par ة', 'lire une histoire entière, en six phrases', 'écrire « un âne » en arabe, sans modèle', 'lire trois mots dans un verset du Coran'],
    path: [
      { kicker: 'deux mots', phrase: PORTE_DE_MA_MAISON },
      { kicker: 'une phrase', phrase: LIVRE_NEUF },
      { kicker: 'une histoire', phrase: MONTE },
    ],
  },

  before: {
    title: 'Avant de déplier la bande',
    text: ['Laylâ rouvre son carnet. Onze lettres y sont déjà rangées. Elle cache les traductions avec la main, et Yûsuf lit.'],
    words: [LIVRE, ECRIRE, LECON, BILAL, GRAND, MANGE],
    fresh: { title: 'Trois mots que personne ne t’a montrés', text: 'Ceux-là, tu ne les as jamais vus. Mais tu connais toutes leurs lettres. Lis-les quand même : c’est cela, savoir lire.', words: [MONTER, PROSTERNER, FROID] },
    notes: [
      {
        title: 'D’abord l’action',
        formulas: [
          {
            parts: [
              { ar: 'كَتَبَ', tr: 'kataba', fr: 'a écrit' },
              { ar: 'بِلَالٌ', tr: 'bilâlun', fr: 'Bilâl' },
              { ar: 'دَرْسًا', tr: 'darsan', fr: 'une leçon' },
            ],
            result: { say: son(UNE_LECON).say, fr: UNE_LECON.fr },
          },
        ],
        points: ['L’arabe commence volontiers par ce qui se passe. Ensuite vient celui qui agit : sa fin dit *-un*. Puis ce qu’il touche, ce qu’il écrit, ce qu’il mange : sa fin dit *-an*.', 'Les phrases de Karîm sont presque toutes bâties ainsi.'],
      },
    ],
    pair: {
      title: 'Le livre de qui ?',
      phrase: LIVRE_DE_BILAL,
      text: 'Deux noms côte à côte, et l’ordre dit « de ». Le premier perd son *n*, le second finit en *-in*. Garde cette idée : dans l’enveloppe, quelqu’un a un âne.',
    },
    practice: {
      kind: 'choix',
      title: 'Qui a fait quoi ?',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Qui a écrit ?', say: UNE_LECON, choices: [LECON, BILAL, LIVRE], answer: 1, explain: '*bilâlun*, avec *-un* : c’est lui qui agit.' },
        { ask: 'Et qu’a-t-il écrit ?', say: UNE_LECON, choices: [LECON, LIVRE, BILAL], answer: 0, explain: '*darsan*, une leçon, avec *-an*.' },
        { ask: '« Il est monté » : quelle case ?', choices: [son(ECRIRE), son(PROSTERNER), son(MONTER)], answer: 2, hint: 'Un seul de ces mots commence par un *râʾ*.', explain: '*rakiba*. Le trait du milieu passe en dessous : *ki*.' },
        { ask: '« Le livre de Bilâl » : quelle case ?', choices: [son(LIVRE_DE_BILAL), son(LIVRE), son(MON_LIVRE)], answer: 0, hint: 'Il faut deux noms, l’un contre l’autre.', explain: '*kitâbu bilâlin*, le livre de Bilâl.' },
      ],
    },
    start: 'Trois mots sur dix-sept : c’est là que Yûsuf et Laylâ en sont. Les autres attendent, à l’encre pâle.',
  },

  letters: [
    {
      letter: 'م',
      title: 'Le petit micro',
      text: [
        'Yûsuf ramasse le plus petit des papiers. Deux mots. Le premier, il le connaît : *kul*, mange !',
        '— Mange quoi ? demande Laylâ.',
        '— Ça commence par un *tâʾ*. Et ensuite, il y a une petite boule.',
        'Laylâ tourne les pages de son carnet. Au bout d’un mot, la boule a une queue, qui descend tout droit. On dirait un micro.',
        '— On l’approche de la bouche, on ferme les lèvres : *mmm*. C’est le *mîm*.',
      ],
      memo: { image: 'micro', text: 'Une tête ronde, un manche qui descend : le *mîm* commence comme « micro ».' },
      mouth: 'le « m » de « micro », lèvres fermées. Attention à la voyelle d’avant : en français, « am » devient « an » dans « lampe ». En arabe, jamais. On dit le « a », puis on ferme la bouche.',
      hands: 'Au début et au milieu, le manche disparaît : il ne reste que la boule, qui tient ses voisines par la main. Au bout du mot, le manche revient.',
      words: [DATTES, KARIM, CHAMEAU, MOSQUEE, BUREAU, SALAM],
      notes: [
        {
          title: 'Le *mîm* des lieux',
          points: [
            'كَتَبَ il a écrit, مَكْتَبٌ un bureau : l’endroit où l’on écrit.',
            'سَجَدَ il s’est prosterné, مَسْجِدٌ une mosquée : l’endroit où l’on se prosterne.',
            'Un *mîm* devant une famille, et tu obtiens souvent un lieu. Garde cette clé dans ta poche : elle servira avant la fin de la porte.',
          ],
        },
        {
          title: 'Un prénom qui a un sens',
          points: ['كَرِيمٌ, c’est un prénom. C’est aussi un mot de tous les jours : « généreux ».', 'Relis-le après كَبِيرٌ, grand, et جَدِيدٌ, neuf. Toujours la même musique : *a-î-un*.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Lis, puis touche',
        intro: 'Lis le mot sans l’écouter, puis touche la bonne case.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: CHAMEAU.say, choices: [CHIEN, CHAMEAU, COQ], answer: 1, explain: '*jamalun*, un chameau.' },
          { ask: 'Et ici ?', say: DATTES.say, choices: [DATTES, MONTAGNE, LIVRE], answer: 0, explain: '*tamrun*, des dattes. Le *mîm* porte un petit rond : *tam-run*.' },
          { ask: '« L’endroit où l’on écrit » : quelle case ?', choices: [son(LIVRE), son(ECRIVAIN), son(BUREAU)], answer: 2, hint: 'Cherche le *mîm* des lieux, au début du mot.', explain: '*maktabun*, un bureau.' },
          { ask: '« L’endroit où l’on se prosterne » : quelle case ?', choices: [son(MOSQUEE), son(PROSTERNER), son(BUREAU)], answer: 0, hint: 'Les lettres de *sajada*, et un *mîm* devant.', explain: '*masjidun*, une mosquée.' },
          { ask: 'On te salue. Que te dit-on ?', choices: [son(MANGE), son(SALAM), son(KARIM)], answer: 1, hint: 'Cherche les deux lettres croisées, *lâ*.', explain: '*salâmun*, la paix. Se saluer, c’est se la souhaiter.' },
        ],
      },
      reward: { text: 'Un premier papier se lit en entier.', word: OFFRE, after: '— Des dattes ! dit Yûsuf. Mais qui parle ? Et à qui ?' },
    },

    {
      sign: '\u0651',
      kicker: 'Un petit signe',
      title: 'Le « w » qui rebondit',
      text: [
        'Sur un autre papier, il y a *Bilâl*, et un mot juste avant lui. Yûsuf en a toutes les lettres : *tâʾ*, *bâʾ*, *sîn*, *mîm*.',
        '— Mais il y a une miette sur le *sîn*, dit-il.',
        '— Ce n’est pas une miette, dit Laylâ. C’est la *shadda*.',
        'Un « w » minuscule, posé sur une lettre. Tout seul, il ne fait aucun bruit. Il dit à la lettre : appuie, puis rebondis, comme sur un trampoline.',
      ],
      memo: { image: 'trampoline', text: 'On appuie, on reste un instant, on rebondit : la lettre compte double.' },
      mouth: 'tiens la lettre deux fois plus longtemps, sans la couper. Tu sais déjà le faire : « il a dit » et « il l’a dit » ne sonnent pas pareil.',
      change: {
        title: 'Une fois, ou deux',
        text: ['Les mêmes lettres, un petit « w » en plus, et ce n’est plus le même mot.'],
        pairs: [
          [ETUDIER, ENSEIGNER],
          [phrase('كَسَرَ', 'kasara', 'il a cassé'), phrase('كَسَّرَ', 'kassara', 'il a mis en morceaux')],
        ],
      },
      words: [SOURIRE, PROFESSEUR, GRAND_PERE, SUCRE, ECHELLE, OURS],
      notes: [
        {
          title: 'Où passe la coupure ?',
          points: ['La lettre compte double : la première fois, elle ferme la syllabe ; la seconde, elle ouvre la suivante. *Suk-ka-run*, *sul-la-mun*.', 'Sa voyelle ne bouge pas : *a* et *u* au-dessus du « w », *i* en dessous.'],
          travel: 'notre « sucre » vient de l’arabe *sukkar*. Le mot a traversé la mer avec la chose.',
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Une fois, ou deux ?',
        intro: 'Regarde bien au-dessus des lettres.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: SUCRE.say, choices: [DATTES, CHAMEAU, SUCRE], answer: 2, explain: '*suk-ka-run*, du sucre.' },
          { ask: '« Il a enseigné » : quelle case ?', choices: [son(ETUDIER), son(ENSEIGNER)], answer: 1, hint: 'Celui qui enseigne appuie : cherche le petit « w ».', explain: '*dar-ra-sa*, il a enseigné. Sans shadda, *darasa* : il a étudié.' },
          { ask: 'Et ici ?', say: OURS.say, choices: [OURS, CHIEN, COQ], answer: 0, explain: '*dub-bun*, un ours.' },
          { ask: '« Mon grand-père » : quelle case ?', choices: [son(MA_MAISON), son(GRAND_PERE), son(MON_LIVRE)], answer: 1, hint: 'Les trois finissent par le *î* qui dit « mon ». Une seule porte une shadda.', explain: '*jad-dî*, mon grand-père.' },
          { ask: '« Celui qui enseigne » : quelle case ?', choices: [son(PROFESSEUR), son(ECRIVAIN), son(BUREAU)], answer: 0, hint: 'Il est de la famille de *darrasa*.', explain: '*mudarrisun*, un professeur.' },
        ],
      },
      reward: { text: 'Un petit « w », et voilà une deuxième phrase.', word: SOURIT, after: '— Bilâl, sourire ? dit Laylâ. Il a dû se passer quelque chose.' },
    },

    {
      letter: 'ح',
      title: 'La jarre vide',
      text: [
        'Yûsuf sort la photo qui était sous son oreiller. *Rakiba Karîmun*… Karîm est monté. Mais sur quoi ?',
        'Le dernier mot commence par la jarre du *jîm*. Sauf que l’olive n’est plus là.',
        '— Quelqu’un l’a mangée, dit Yûsuf.',
        '— Alors souffle dedans, dit Laylâ, comme sur une vitre froide : *ḥḥḥ*. C’est le *ḥâʾ*.',
      ],
      memo: { image: 'jarrevide', text: 'La jarre du *jîm*, sans son olive. Il n’en sort plus qu’un souffle.' },
      mouth: 'un souffle chaud, qui vient du milieu de la gorge, comme pour faire de la buée sur une vitre. Rien ne vibre, rien ne gratte. Le « h » français se tait ; celui-ci s’entend toujours.',
      hands: 'Comme le *jîm* : au début et au milieu, il ne reste que la vague. Au bout du mot, le ventre revient. Et jamais aucun point.',
      words: [ANE, PORTER, CORDE, MER, LAIT, SEL],
      notes: [
        {
          title: 'Avec ou sans olive',
          points: ['حَبْلٌ une corde, جَبَلٌ une montagne.', 'حَمَلَ il a porté, جَمَلٌ un chameau.', 'Un point, et l’on change de mot. Quand tu croises une jarre, regarde d’abord si elle est vide.'],
          travel: 'notre « hammam » vient de حَمَّامٌ, *ḥammâm*. Avec sa shadda : *ḥam-mâm*.',
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Vide, ou pas ?',
        intro: 'Cherche le point avant de lire.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: ANE.say, choices: [CHAMEAU, CHIEN, ANE], answer: 2, explain: '*ḥimârun*, un âne.' },
          { ask: '« Une corde » : quelle case ?', choices: [son(MONTAGNE), son(CORDE)], answer: 1, hint: 'Dans « corde », la jarre est vide.', explain: '*ḥablun*, une corde.' },
          { ask: '« Il a porté » : quelle case ?', choices: [son(PORTER), son(CHAMEAU)], answer: 0, hint: 'Trois « a » de suite, et pas de point.', explain: '*ḥamala*, il a porté.' },
          { ask: 'Et ici ?', say: LAIT.say, choices: [SUCRE, LAIT, SEL], answer: 1, explain: '*ḥalîbun*, du lait.' },
          { ask: 'Lis, puis touche l’image.', say: MER.say, choices: [MER, MONTAGNE, MAISON], answer: 0, explain: '*baḥrun*, une mer. On souffle au milieu du mot : *baḥ-run*.' },
        ],
      },
      reward: { text: 'Cinq mots d’un coup. Et la photo de l’oreiller se lit enfin.', word: MONTE, after: '— Un âne ! dit Yûsuf. C’étaient donc ses oreilles.' },
    },

    {
      letter: 'خ',
      title: 'L’olive saute en l’air',
      text: [
        'Il reste deux papiers muets. Sur chacun, encore une jarre. Mais cette fois, l’olive est au-dessus.',
        '— Elle s’est envolée ! dit Yûsuf.',
        '— L’âne l’a croquée, dit Laylâ. Et il l’a recrachée : *khhh* !',
        'C’est le *khâʾ*, la dernière des trois jarres.',
      ],
      memo: { image: 'jarreolive', text: 'L’olive est ressortie par le haut, *khhh* : ça gratte au passage.' },
      mouth: 'ça gratte au fond de la gorge, comme la « jota » de l’espagnol. Pas de voix, et surtout pas de « r ».',
      hands: 'La même vague, le même ventre au bout du mot. Seule l’olive a changé de place.',
      words: [ENTRER, SORTIR, ONCLE, BAGUE, LAITUE, CERVEAU],
      notes: [
        { title: 'Trois jarres', points: ['ج : l’olive est dedans, « dj ».', 'ح : la jarre est vide, un souffle.', 'خ : l’olive est au-dessus, ça gratte.', 'Un seul dessin, trois lettres. C’est le point qui parle.'] },
        {
          title: 'Sur toutes les portes',
          words: [
            { ...son(ENTREE), fr: 'entrée' },
            { ...son(SORTIE), fr: 'sortie' },
          ],
          points: ['دَخَلَ il est entré, دُخُولٌ une entrée. خَرَجَ il est sorti, خُرُوجٌ une sortie. Deux familles de plus.', 'Magasin, gare, aéroport : ces deux mots sont partout, et sans leurs voyelles, دخول et خروج. Tu les reconnaîtras quand même.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Où est l’olive ?',
        intro: 'Dedans, dessus, ou nulle part.',
        rounds: [
          { ask: '« Il est entré » : quelle case ?', choices: [son(ENTRER), son(SORTIR)], answer: 0, hint: 'Il commence par un *dâl*.', explain: '*dakhala*, il est entré.' },
          { ask: 'Qu’est-ce que c’est ?', say: BAGUE.say, choices: [SUCRE, LAITUE, BAGUE], answer: 2, explain: '*khâtamun*, une bague.' },
          { ask: 'Tu lis ceci sur une porte. Que vas-tu faire ?', say: SORTIE, choices: [ENTRER, SORTIR], answer: 1, explain: '*khurûjun*, une sortie.' },
          { ask: 'Dans quel mot la jarre est-elle vide ?', choices: [son(BAGUE), son(CORDE), son(MONTAGNE)], answer: 1, hint: 'Pas d’olive, ni dedans, ni dessus.', explain: '*ḥablun*, une corde.' },
          { ask: 'Et ici ?', say: LAITUE.say, choices: [LAITUE, LAIT, DATTES], answer: 0, explain: '*khas-sun*, une laitue. L’âne est d’accord.' },
        ],
      },
      reward: { text: 'Il ne manque plus qu’un seul mot.', word: SORT, after: '— Sorti d’où ? demande Yûsuf.' },
    },

    {
      sign: 'ة',
      kicker: 'Une lettre à part',
      title: 'Le *tâʾ* attaché',
      text: [
        '*Dakhala ḥimârun*… Un âne est entré. Où ? Au bout du dernier mot, une lettre inconnue : une petite boucle, et deux points au-dessus.',
        '— Deux points au-dessus, c’est un *tâʾ*, dit Yûsuf.',
        '— C’en est un. Mais on lui a noué les deux bouts. Il s’appelle *tâʾ marbûṭa*, le *tâʾ* attaché.',
        '— Dommage qu’on n’ait pas attaché l’âne, dit Yûsuf.',
      ],
      memo: { image: 'noeud', text: 'Un *tâʾ* dont on a noué les deux bouts. Il ne vit qu’à la fin des mots.' },
      mouth: 'devant une voyelle, c’est un « t » tout simple : *madrasatun*. Si tu t’arrêtes sur le mot, il se tait, et il ne reste qu’un léger souffle : *madrasah*.',
      change: {
        title: 'Karîm et Karîma',
        text: ['Attache un ة au bout du mot, et il passe au féminin. Juste avant lui, on entend toujours un petit « a ».', 'Si la lettre d’avant donne la main, il s’y accroche : كَرِيمَةٌ. Sinon, il reste seul : كَبِيرَةٌ.'],
        pairs: [
          [phrase('كَرِيمٌ', 'karîmun', 'généreux'), KARIMA],
          [phrase('كَبِيرٌ', 'kabîrun', 'grand'), phrase('كَبِيرَةٌ', 'kabîratun', 'grande')],
          [phrase('مُدَرِّسٌ', 'mudarrisun', 'un professeur'), UNE_PROFESSEURE],
        ],
      },
      words: [ECOLE, COURRIER, VELO, POULE, PIGEON, MECQUE],
      notes: [
        { title: 'La clé des lieux', points: ['Tu as gardé le *mîm* des lieux ? دَرَسَ il a étudié, مَدْرَسَةٌ une école : l’endroit où l’on étudie.', 'Voilà donc où l’âne de Karîm est entré.'] },
        { title: 'Le message et le messager', points: ['رِسَالَةٌ une lettre qu’on envoie, رَسُولٌ un messager : c’était le mot du marque-page, à la porte 3.', 'ر puis س puis ل : la même famille. L’un porte l’autre.'] },
      ],
      practice: {
        kind: 'choix',
        title: 'Attaché au bout',
        intro: 'Le ة est toujours la dernière lettre du mot.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: ECOLE.say, choices: [MOSQUEE, ECOLE, BUREAU], answer: 1, explain: '*madrasatun*, une école.' },
          { ask: '« Une professeure » : quelle case ?', choices: [son(UNE_PROFESSEURE), son(PROFESSEUR)], answer: 0, hint: 'Au féminin, un ة s’attache au bout.', explain: '*mudarrisatun*, une professeure.' },
          { ask: 'Et ici ?', say: VELO.say, choices: [ECHELLE, CHAMEAU, VELO], answer: 2, explain: '*dar-râ-ja-tun*, un vélo.' },
          { ask: '« Une lettre qu’on envoie » : quelle case ?', choices: [son(MESSAGER), son(COURRIER), son(LECON)], answer: 1, hint: 'De la famille du messager, avec un ة au bout.', explain: '*risâlatun*, une lettre.' },
          { ask: 'Lis, puis touche l’image.', say: MECQUE.say, choices: [MECQUE, MER, MONTAGNE], answer: 0, explain: '*Mak-ka-tu*, La Mecque. La shadda double le *kâf*.' },
        ],
      },
      reward: { text: 'Dix-sept mots sur dix-sept. Plus rien n’est caché.', word: ENTRE, after: '— Dans l’école de Bilâl ! dit Laylâ. Vite, la bande.' },
    },
  ],

  photos: {
    tab: 'Dessins',
    kicker: 'Dix-sept mots, six phrases',
    title: 'Les six dessins de Karîm',
    text: ['Laylâ déplie la bande sur toute la longueur de la table. Les six dessins sont dans l’ordre. Les phrases, non.', '— À nous de les recoller, dit Yûsuf.'],
    items: [
      { ...MONTE, image: 'monte', gloss: ['est monté sur', 'Karîm', 'un âne'], caption: 'Il est en retard. L’âne, lui, n’est pas pressé.' },
      { ...PORTE, image: 'paniers', gloss: ['a porté', 'l’âne', 'de Karîm', 'des dattes'], caption: 'Deux paniers pleins, pour toute la classe.' },
      { ...ENTRE, image: 'entre', gloss: ['est entré dans', 'un âne', 'une école'], caption: 'La porte était ouverte. Personne ne l’avait invité.' },
      { ...SOURIT, image: 'sourit', gloss: ['a souri', 'Bilâl'], caption: 'Les élèves ont ri. Lui a souri : ça se devine, même de dos.' },
      { ...OFFRE, image: 'offre', gloss: ['mange', 'des dattes'], caption: 'L’âne regarde ailleurs. Il regarde la leçon de Karîm.' },
      { ...SORT, image: 'sort', gloss: ['est sorti', 'l’âne', 'de Karîm'], caption: 'Regarde bien entre ses dents.' },
    ],
    order: [4, 3, 0, 5, 2, 1],
    band: { title: 'Les phrases décollées', open: 'elle est à toi. Son dessin l’attend, page « Dessins ».' },
    note: {
      title: 'Un seul âne, trois fins',
      points: [
        '*-un*, c’est lui qui agit. دَخَلَ حِمَارٌ : un âne est entré.',
        '*-an*, l’action tombe sur lui. رَكِبَ كَرِيمٌ حِمَارًا : Karîm est monté sur un âne.',
        '*-u* tout court, il est à quelqu’un. حِمَارُ كَرِيمٍ : l’âne de Karîm.',
        'مَدْرَسَةً porte ses deux petits traits sans alif : un ة n’en a pas besoin.',
      ],
    },
    tell: { title: 'Raconte-la à ton tour', text: 'Cache les phrases, et raconte l’histoire à voix haute, dessin après dessin. Puis touche-les un par un, pour vérifier.' },
    practice: {
      kind: 'choix',
      title: 'As-tu tout compris ?',
      intro: 'Relis la phrase, puis réponds.',
      rounds: [
        { ask: 'Qui a porté les dattes ?', say: PORTE, choices: [KARIM, ANE, BILAL], answer: 1, explain: '*ḥimâru Karîmin*, l’âne de Karîm.' },
        { ask: 'Où l’âne est-il entré ?', say: ENTRE, choices: [MOSQUEE, MAISON, ECOLE], answer: 2, explain: '*madrasatan*, une école.' },
        { ask: 'Qu’est-ce que Bilâl offre à l’âne ?', say: OFFRE, choices: [DATTES, LAITUE, SUCRE], answer: 0, explain: '*tamran*, des dattes.' },
        { ask: 'Et qu’est-ce que l’âne a pris en sortant ?', choices: [LAITUE, LECON, BAGUE], answer: 1, hint: 'Aucune phrase ne le dit. Regarde le dernier dessin, entre ses dents.', explain: '*darsun*, une leçon. Celle de Karîm.' },
      ],
    },
  },

  writing: {
    title: 'Écrire « un âne »',
    text: ['Yûsuf prend une carte blanche. Il veut écrire à Karîm qu’il le croit.', '— Commence par l’âne, dit Laylâ. C’est lui qui a tout fait.'],
    build: {
      word: ANE,
      steps: [
        { ink: 'حِـ', letter: 'ح', syllable: 'i', text: '*ḥi*. Le *ḥâʾ* du début : une vague, et la main tendue vers la gauche.' },
        { ink: 'حِمَا', letter: 'م', syllable: 'aa', text: '*mâ*. Le *mîm* : une petite boule, sans lever le stylo. Puis l’alif, et l’on s’arrête.' },
        { ink: 'حِمَارٌ', letter: 'ر', syllable: 'un', text: '*run*. L’alif ne tend jamais la main : le *râʾ* reste seul.' },
      ],
    },
    tip: 'Le ة se trace comme une petite boucle bien fermée. Ses deux points se posent à la fin, comme ceux du *tâʾ*.',
    trace: [
      { ...ANE, bare: 'حمار' },
      { ...KARIM, bare: 'كريم' },
      { ...SORTIR, bare: 'خرج' },
      { ...ECOLE, bare: 'مدرسة' },
    ],
    dictation: [SORTIR, MER, ECOLE, MONTE],
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'De l’autre côté du marque-page',
    text: ['Laylâ a gardé le marque-page du livre de Bilâl. D’un côté, *rasûl*, le messager. Elle le retourne : au dos, un deuxième mot l’attendait.'],
    word: RAHIM,
    syllables: [
      { letter: 'ر', file: 'a' },
      { letter: 'ح', file: 'ii' },
      { letter: 'م', file: 'un' },
    ],
    meaning: ['*Raḥîm* : plein de miséricorde. Ses trois lettres, ر, ح et م, sont aussi celles de رَحْمَةٌ, la miséricorde.', 'Toutes les sourates du Coran, sauf une, s’ouvrent sur la même phrase. Ce mot en est le dernier.'],
    verse: { ar: 'سَلَامٌ قَوْلًا مِنْ رَبٍّ رَحِيمٍ', tr: 'salâmun qawlan min rabbin raḥîmin', fr: 'Paix : parole d’un Seigneur miséricordieux.', source: 'Coran, sourate Yâ-Sîn (36), verset 58', recited: '036-058' },
    around: [
      'Ces mots accueillent les gens du Paradis. Cinq mots, et tu en lis déjà trois : *salâmun*, la paix ; *rabbin*, un Seigneur, avec sa shadda ; et *raḥîmin*.',
      'En encre pâle, ce qui attend encore : le *qâf* et le *nûn*, à la porte 6.',
      'Écoute le milieu du verset : le *n* se fond dans la lettre qui suit, et l’on entend *qawlam-mir-rabbir-raḥîm*. Et à la fin, la dernière voyelle se tait, comme dans *amîn*.',
    ],
    othersText: 'Tu as toutes leurs lettres. Lis d’abord, touche ensuite.',
    others: [
      { ...phrase('مُحَمَّدٌ', 'muḥammadun', 'Muḥammad ﷺ'), source: 'sourate al-Fatḥ (48), verset 29' },
      { ...phrase('رَحْمَةً', 'raḥmatan', 'une miséricorde'), source: 'sourate al-Anbiyâʾ (21), verset 107' },
      { ...ENTRER, source: 'sourate Âl ʿImrân (3), verset 37' },
      { ...phrase('حِمَارِكَ', 'ḥimârika', 'ton âne'), source: 'sourate al-Baqara (2), verset 259' },
    ],
    note: 'Dans un exemplaire du Coran, l’alif de *salâm* s’écrit tout petit, au-dessus du *lâm*. La porte 15 te montrera ces signes-là.',
  },

  challenge: [
    { ask: 'Comment se lit cette syllabe ?', show: 'حُو', choices: [{ label: 'ḥu', say: { ar: 'حُ', tr: 'ḥu' } }, { label: 'ḥun', say: { ar: 'حٌ', tr: 'ḥun' } }, { label: 'ḥû', say: { ar: 'حُو', tr: 'ḥû' } }], answer: 2, explain: 'حُو se lit « ḥû » : le wâw allonge.' },
    { ask: 'Quel mot va avec l’image ?', image: 'ane', choices: [son(ANE), son(CHAMEAU), son(CORDE)], answer: 0, explain: 'حِمَارٌ : un âne.' },
    { ask: 'Que veut dire ce mot ?', show: PROFESSEUR.ar, choices: [{ label: ECOLE.fr, ...son(ECOLE) }, { label: PROFESSEUR.fr, ...son(PROFESSEUR) }, { label: LECON.fr, ...son(LECON) }], answer: 1, explain: 'مُدَرِّسٌ : celui qui enseigne.' },
    { ask: '« Il a enseigné » : quelle case ?', choices: [son(ETUDIER), son(LECON), son(ENSEIGNER)], answer: 2, explain: 'دَرَّسَ : la shadda double le râʾ.' },
    { ask: 'Tu lis ceci au-dessus d’une porte. Où mène-t-elle ?', show: SORTIE.ar, choices: [{ label: 'à la sortie', ...son(SORTIE) }, { label: 'à l’entrée', ...son(ENTREE) }, { label: 'au bureau', ...son(BUREAU) }], answer: 0, explain: 'خُرُوجٌ : une sortie.' },
    { ask: 'Quel mot est au féminin ?', choices: [son(GRAND_PERE), son(KARIMA), son(KARIM)], answer: 1, explain: 'كَرِيمَةٌ : un ة au bout du mot.' },
    { ask: 'Quel mot va avec l’image ?', image: 'velo', choices: [son(ECHELLE), son(POULE), son(VELO)], answer: 2, explain: 'دَرَّاجَةٌ : un vélo.' },
    { ask: 'Que dit cette phrase ?', show: ENTRE.ar, choices: [{ label: ENTRE.fr, ...son(ENTRE) }, { label: SORT.fr, ...son(SORT) }, { label: PORTE.fr, ...son(PORTE) }], answer: 0, explain: 'دَخَلَ : il est entré. مَدْرَسَةً : une école.' },
    { ask: 'Qui est monté sur l’âne ?', show: MONTE.ar, choices: [{ label: 'mon oncle', ...son(ONCLE) }, { label: 'Karîm', ...son(KARIM) }, { label: 'Bilâl', ...son(BILAL) }], answer: 1, explain: 'رَكِبَ كَرِيمٌ : Karîm est monté.' },
    { ask: 'Un mot du Coran. Que veut-il dire ?', show: RAHIM.ar, choices: [{ label: 'un messager', ...son(MESSAGER) }, { label: 'grand', ...son(GRAND) }, { label: RAHIM.fr, ...son(RAHIM) }], answer: 2, explain: 'رَحِيمٌ : miséricordieux.' },
  ],

  end: {
    count: 'Au premier jour, trois mots sur dix-sept. Aujourd’hui, les dix-sept, et une histoire entière. Tu sais :',
    title: 'Au fond de l’enveloppe',
    text: ['Yûsuf secoue l’enveloppe, pour être sûr. Un tout petit papier tombe sur la table : un coin de page, mâché, avec des marques de dents. Deux mots y sont encore.'],
    image: 'coin',
    found: {
      phrase: phrase('دَرْسُ كَرِيمٍ', 'darsu karîmin', 'la leçon de Karîm'),
      after: ['— Il disait vrai ! dit Yûsuf.', 'Laylâ replie la bande. Au dos du dernier dessin, Karîm a ajouté une phrase, de sa main. Presque lisible.'],
    },
    phrase: 'أَكَلَ حِمَارِي دَرْسِي',
    after: ['Il ne manque qu’une lettre. Elle t’attend derrière la porte 5.'],
  },

  lesson: [
    {
      title: 'Les trois jarres',
      level: 2,
      blocks: [
        { type: 'p', text: 'ج, ح et خ ont le même dessin. Seul le point les sépare.' },
        {
          type: 'ul',
          items: [
            '*Jîm*, un point dessous : « dj ».',
            '*Ḥâʾ*, aucun point : un souffle chaud, du milieu de la gorge. Il s’entend toujours, contrairement au « h » français.',
            '*Khâʾ*, un point dessus : la « jota » de l’espagnol, sans voix.',
          ],
        },
      ],
    },
    { title: 'Le mîm', level: 2, blocks: [{ type: 'p', text: 'Un « m », lèvres fermées. Il ne change jamais la voyelle d’avant : تَمْرٌ se lit *tam-run*, avec un vrai « a », jamais avec le « an » de « tambour ».' }] },
    { title: 'La shadda', level: 2, blocks: [{ type: 'p', text: 'Un petit « w » au-dessus d’une lettre : elle compte double. سُكَّرٌ se lit *suk-ka-run*. La première fois sans voyelle, la seconde avec la sienne.' }, { type: 'p', text: 'Le trait du *i* est ici sous la lettre, comme dans مُدَرِّسٌ. Dans d’autres livres, tu le verras juste sous la shadda, mais au-dessus de la lettre. Il se lit pareil.' }] },
    { title: 'Le tâʾ marbûṭa', level: 2, blocks: [{ type: 'p', text: 'ة ne s’écrit qu’à la fin d’un mot, toujours après un « a ». Devant une voyelle, il se dit « t » : *madrasatun*. À l’arrêt, il devient un souffle : *madrasah*.' }, { type: 'p', text: 'Avec *-an*, il porte ses deux traits sans alif : مَدْرَسَةً. Et si l’on ajoute quelque chose après lui, il s’ouvre et redevient un *tâʾ* : مَدْرَسَتِي, mon école.' }] },
    { title: 'Masculin, féminin', level: 2, blocks: [{ type: 'p', text: 'Pour passer au féminin, on attache souvent un ة : كَبِيرٌ grand, كَبِيرَةٌ grande ; مُدَرِّسٌ un professeur, مُدَرِّسَةٌ une professeure.' }] },
    { title: 'Le mîm des lieux', level: 2, blocks: [{ type: 'p', text: 'كَتَبَ il a écrit, مَكْتَبٌ un bureau. سَجَدَ il s’est prosterné, مَسْجِدٌ une mosquée. دَرَسَ il a étudié, مَدْرَسَةٌ une école. Devant les trois lettres d’une famille, un *mîm* désigne souvent l’endroit.' }] },
    { title: 'Qui fait quoi', level: 2, blocks: [{ type: 'p', text: 'رَكِبَ كَرِيمٌ حِمَارًا : d’abord l’action, puis celui qui agit, en *-un*, puis ce que l’action touche, en *-an*. L’ordre du français, « Karîm est monté sur un âne », viendra plus tard.' }] },
    { title: 'L’âne de Karîm', level: 2, blocks: [{ type: 'p', text: 'حِمَارُ كَرِيمٍ : comme كِتَابُ بِلَالٍ, à la porte 3. Le premier nom perd son *n*, le second finit en *-in*, et l’on a dit « de » sans l’écrire.' }] },
  ],
} satisfies DoorStory
