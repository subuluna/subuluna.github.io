/**
 * Porte 5, « La maison de Karîm » : ء و ي. L'âne a mangé la leçon ; Bilâl en demande une autre, trop grande pour lui. Karîm dessine sa maison,
 * six pièces sans leur mur, et Bilâl a découpé les phrases exprès : chaque page en rend quelques-unes lisibles.
 */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })

// Portes 1 à 4
const ANE = mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne')
const KARIM = mot('karim', 'كَرِيمٌ', 'karîmun', 'Karîm')
const COURRIER = mot('courrier', 'رِسَالَةٌ', 'risâlatun', 'une lettre')
const GRAND_PERE = mot('grandpere', 'جَدِّي', 'jaddî', 'mon grand-père')
const DATTES = mot('dattes', 'تَمْرٌ', 'tamrun', 'des dattes')
const LECON = mot('lecon', 'دَرْسٌ', 'darsun', 'une leçon')
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')
const OURS = mot('ours', 'دُبٌّ', 'dubbun', 'un ours')
const MER = mot('mer', 'بَحْرٌ', 'baḥrun', 'une mer')
const LAIT = mot('lait', 'حَلِيبٌ', 'ḥalîbun', 'du lait')
const VELO = mot('velo', 'دَرَّاجَةٌ', 'darrâjatun', 'un vélo')
const ECOLE = mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école')
const LIT = mot('lit', 'سَرِيرٌ', 'sarîrun', 'un lit')
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const MESSAGER = phrase('رَسُولٌ', 'rasûlun', 'un messager')
const RAHIM = phrase('رَحِيمٌ', 'raḥîmun', 'miséricordieux')

// Jamais montrés, mais faits des mêmes lettres
const DESSINER = mot('dessiner', 'رَسَمَ', 'rasama', 'il a dessiné')
const POISSON = mot('poisson', 'سَمَكَةٌ', 'samakatun', 'un poisson')
const BALLON = mot('ballon', 'كُرَةٌ', 'kuratun', 'un ballon')

// Hamza
const MANGER = mot('amange', 'أَكَلَ', 'akala', 'il a mangé')
const MERE = mot('mere', 'أُمٌّ', 'ummun', 'une mère')
const PERE = mot('pere', 'أَبٌ', 'abun', 'un père')
const TETE = mot('tete', 'رَأْسٌ', 'raʾsun', 'une tête')
const LION = mot('lion', 'أَسَدٌ', 'asadun', 'un lion')
const EAU = mot('eau', 'مَاءٌ', 'mâʾun', 'de l’eau')
const AIGUILLE = phrase('إِبْرَةٌ', 'ibratun', 'une aiguille')
const QUESTION = phrase('سُؤَالٌ', 'suʾâlun', 'une question')
const PUITS = phrase('بِئْرٌ', 'biʾrun', 'un puits')
const MON_PERE = phrase('أَبِي', 'abî', 'mon père')
const MA_MERE = phrase('أُمِّي', 'ummî', 'ma mère')
const MON_FRERE = phrase('أَخِي', 'akhî', 'mon frère')

// Wâw
const ENFANT = mot('enfant', 'وَلَدٌ', 'waladun', 'un enfant')
const ROSE = mot('rose', 'وَرْدَةٌ', 'wardatun', 'une rose')
const TABLEAU = mot('tableau', 'لَوْحَةٌ', 'lawḥatun', 'un tableau')
const OREILLER = mot('oreiller', 'وِسَادَةٌ', 'wisâdatun', 'un oreiller')
const REMEDE = mot('remede', 'دَوَاءٌ', 'dawâʾun', 'un médicament')
const NOIR = mot('noir', 'أَسْوَدُ', 'aswadu', 'noir')
const L_ENFANT = phrase('الْوَلَدُ', 'al-waladu', 'l’enfant')
const L_ANE = phrase('الْحِمَارُ', 'al-ḥimâru', 'l’âne')

// Yâʾ
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const MAIN = mot('main', 'يَدٌ', 'yadun', 'une main')
const JOUR = mot('jour', 'يَوْمٌ', 'yawmun', 'un jour')
const NUIT = mot('nuit', 'لَيْلٌ', 'laylun', 'la nuit')
const VOITURE = mot('voiture', 'سَيَّارَةٌ', 'sayyâratun', 'une voiture')
const TENTE = mot('tente', 'خَيْمَةٌ', 'khaymatun', 'une tente')
const IL_ECRIT = phrase('يَكْتُبُ', 'yaktubu', 'il écrit')
const ELLE_ECRIT = phrase('تَكْتُبُ', 'taktubu', 'elle écrit')
const LA_MAISON = phrase('الْبَيْتُ', 'al-baytu', 'la maison')

const LIVRE_NEUF = phrase('كِتَابُ بِلَالٍ جَدِيدٌ', 'kitâbu bilâlin jadîdun', 'Le livre de Bilâl est neuf.')
const MONTE = phrase('رَكِبَ كَرِيمٌ حِمَارًا', 'rakiba karîmun ḥimâran', 'Karîm est monté sur un âne.')
const EXCUSE = phrase('أَكَلَ حِمَارِي دَرْسِي', 'akala ḥimârî darsî', 'Mon âne a mangé ma leçon.')

const DESSINE = phrase('الْوَلَدُ يَرْسُمُ بَيْتًا', 'al-waladu yarsumu baytan', 'L’enfant dessine une maison.')
const ECRIT = phrase('أُمِّي تَكْتُبُ رِسَالَةً', 'ummî taktubu risâlatan', 'Ma mère écrit une lettre.')
const MANGE = phrase('أَبِي يَأْكُلُ تَمْرًا', 'abî yaʾkulu tamran', 'Mon père mange des dattes.')
const PORTE_EAU = phrase('أَخِي يَحْمِلُ مَاءً', 'akhî yaḥmilu mâʾan', 'Mon frère porte de l’eau.')
const POUR_MERE = phrase('وَرْدَةٌ لِأُمِّي', 'wardatun li-ummî', 'Une rose pour ma mère.')
const CROQUE = phrase('الْحِمَارُ يَأْكُلُ وَرْدَةً', 'al-ḥimâru yaʾkulu wardatan', 'L’âne mange une rose.')
const AHAD = phrase('أَحَدٌ', 'aḥadun', 'un, unique')

export default {
  cover: {
    image: 'maison',
    text: [
      'La bande de Karîm est accrochée au-dessus du lit de Yûsuf. Au dos du dernier dessin, il reste une phrase que personne n’a su finir.',
      'Ce matin, le facteur apporte un rouleau, plus long que le bras. Il vient de Médine. Cette fois, il est entier.',
      '— L’âne n’a pas pu l’attraper, dit Laylâ.',
    ],
    letter: { text: 'Karîm me devait toujours une leçon. J’en ai demandé une trop grande pour la bouche d’un âne : sa maison, avec tous ceux qui y vivent. J’ai découpé les phrases exprès. À vous de les remettre.', from: 'Bilâl' },
    after: [
      'Ils déroulent la feuille à deux. Une maison entière, comme si l’on avait enlevé le mur : un toit rouge, et six pièces, cour comprise. Dans chacune, quelqu’un est occupé.',
      '— Sa mère, son père, son frère… dit Yûsuf. Mais que font-ils ?',
      '— C’est écrit, dit Laylâ. Il nous manque trois lettres. Et deux d’entre elles, tu crois déjà les connaître.',
    ],
    people: [
      { who: 'karim', name: 'Karîm', text: 'a refait sa leçon. En très grand.' },
      { who: 'mere', name: 'Sa famille', text: 'vit dans les six pièces : sa mère, son père et son frère.' },
      { who: 'ane', name: 'L’âne', text: 'a promis de ne plus rien manger. Il n’a rien signé.' },
      { who: 'ensemble', name: 'Yûsuf et Laylâ', text: 'ont une phrase à finir depuis la porte 4.' },
    ],
    goals: ['lire la hamza, sur toutes ses chaises', 'lire و et ي quand ils se disent « w » et « y »', 'dire « le » et « la » en arabe', 'lire ce que quelqu’un est en train de faire', 'lire le dernier mot d’un verset que l’on récite partout'],
    path: [
      { kicker: 'une phrase', phrase: LIVRE_NEUF },
      { kicker: 'une histoire', phrase: MONTE },
      { kicker: 'une maison', phrase: DESSINE },
    ],
  },

  before: {
    title: 'Avant d’entrer',
    text: ['Laylâ pose un livre sur chaque coin de la feuille, pour qu’elle ne s’enroule plus. Puis elle ouvre son carnet. Yûsuf relit les mots des portes d’avant, sans regarder les images.'],
    words: [ANE, KARIM, COURRIER, GRAND_PERE, DATTES, LECON],
    fresh: { title: 'Trois mots que personne ne t’a montrés', text: 'Tu connais toutes leurs lettres. Lis-les jusqu’au bout, avant de toucher.', words: [DESSINER, POISSON, BALLON] },
    notes: [
      {
        title: 'La famille du dessin',
        points: ['رَسَمَ il a dessiné. Trois lettres : ر, س et م.', 'Tu connais déjà une autre famille : كَتَبَ il a écrit, كِتَابٌ un livre, مَكْتَبٌ un bureau.', 'Garde les trois lettres du dessin en tête. Dans une des six pièces, elles reviennent avec une lettre de plus devant.'],
      },
    ],
    pair: {
      title: '« Un » âne, ou « l’ » âne ?',
      phrase: L_ANE,
      text: 'حِمَارٌ, un âne : n’importe lequel. الْحِمَارُ, l’âne : celui que tu connais. On colle الْ devant le mot, *al*, et le *n* de la fin s’en va. C’est le « le » et le « la » de l’arabe, un seul pour les deux.',
    },
    practice: {
      kind: 'choix',
      title: 'Tu t’en souviens ?',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Qu’est-ce que c’est ?', say: COURRIER.say, choices: [LECON, COURRIER, LIVRE], answer: 1, explain: '*risâlatun*, une lettre qu’on envoie.' },
        { ask: '« Il a dessiné » : quelle case ?', choices: [son(DESSINER), son(LECON), son(MESSAGER)], answer: 0, hint: 'Trois « a » de suite, et rien d’autre : pas de *n* à la fin.', explain: '*rasama*, il a dessiné.' },
        { ask: 'Et ici ?', say: POISSON.say, choices: [DATTES, BALLON, POISSON], answer: 2, explain: '*samakatun*, un poisson. Un ة est attaché au bout.' },
        { ask: '« L’âne », celui que tu connais : quelle case ?', choices: [son(ANE), son(L_ANE)], answer: 1, hint: 'Cherche الْ, tout au début.', explain: '*al-ḥimâru*, l’âne. Le *n* de la fin est parti.' },
        { ask: 'Lis, puis touche l’image.', say: GRAND_PERE.say, choices: [GRAND_PERE, KARIM, ANE], answer: 0, explain: '*jaddî*, mon grand-père. Le *î* du bout dit « mon ».' },
      ],
    },
    start: 'Quatre mots sur dix-sept : tu en sais déjà un peu sur cette maison. Les autres attendent, à l’encre pâle.',
  },

  letters: [
    {
      letter: 'ء',
      title: 'L’oiseau qui cherche où se poser',
      text: [
        'Avant d’entrer dans la maison, Yûsuf décroche la bande. Il veut finir la phrase du dernier dessin.',
        '— Au début, il y a un alif. Mais regarde : quelque chose est posé dessus.',
        '— On dirait un oiseau, dit Laylâ.',
        'C’est la *hamza*. Elle est si petite qu’elle ne tient presque jamais seule : elle se perche. Et quand elle arrive, la voix s’arrête net, puis repart.',
      ],
      memo: { image: 'oiseau', text: 'Un petit oiseau perché sur un poteau : la *hamza* sur son alif.' },
      mouth: 'tu la fais déjà sans le savoir. Dis « oh ! oh ! » : entre les deux, la gorge se ferme un instant. Cette petite fermeture, c’est la *hamza*. Au milieu d’un mot, elle s’entend bien : *raʾ-sun*.',
      hands: 'Elle ne donne la main à personne : elle se pose. C’est la voyelle la plus forte autour d’elle qui choisit la chaise. Tu n’as rien à deviner : où qu’elle soit, elle se lit pareil.',
      seats: {
        title: 'Cinq places pour un oiseau',
        items: [
          { seat: 'أ', place: 'Sur un alif, pour « a » et « u ».', ...phrase(PERE.ar, PERE.tr, PERE.fr) },
          { seat: 'إ', place: 'Sous l’alif, pour « i ».', ...AIGUILLE },
          { seat: 'ؤ', place: 'Sur un wâw.', ...QUESTION },
          { seat: 'ئ', place: 'Sur un yâʾ, qui perd ses deux points.', ...PUITS },
          { seat: 'ء', place: 'Par terre, souvent après un « â ».', ...phrase(EAU.ar, EAU.tr, EAU.fr) },
        ],
      },
      words: [MANGER, MERE, PERE, TETE, LION, EAU],
      notes: [
        {
          title: 'La famille de Karîm',
          words: [
            { ...son(MON_PERE), fr: MON_PERE.fr },
            { ...son(MA_MERE), fr: MA_MERE.fr },
            { ...son(MON_FRERE), fr: MON_FRERE.fr },
          ],
          points: ['Le *î* du bout dit « mon » ou « ma », comme dans جَدِّي, mon grand-père.', 'Dans أُمِّي, la shadda double le *mîm* : *um-mî*.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Où est l’oiseau ?',
        intro: 'Cherche la *hamza*, puis sa voyelle.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: LION.say, choices: [OURS, CHIEN, LION], answer: 2, explain: '*asadun*, un lion.' },
          { ask: '« Une mère » : quelle case ?', choices: [son(MERE), son(PERE)], answer: 0, hint: 'Une petite boucle au-dessus : « u ». Et une shadda.', explain: '*ummun*, une mère.' },
          { ask: 'Et ici ?', say: EAU.say, choices: [LAIT, EAU, MER], answer: 1, explain: '*mâʾun*, de l’eau. L’oiseau est par terre, après le « â ».' },
          { ask: '« Mon frère » : quelle case ?', choices: [son(MON_PERE), son(MA_MERE), son(MON_FRERE)], answer: 2, hint: 'Cherche la jarre, avec son olive au-dessus.', explain: '*akhî*, mon frère.' },
          { ask: 'Lis, puis touche l’image.', say: TETE.say, choices: [TETE, LECON, LION], answer: 0, explain: '*raʾsun*, une tête. On s’arrête net au milieu : *raʾ-sun*.' },
        ],
      },
      reward: { text: 'La phrase de Karîm se lit enfin jusqu’au bout. Et dans la maison, une pièce s’éclaire.', word: EXCUSE, after: '— C’était donc vrai ! dit Yûsuf. Il l’avait même écrit.' },
    },

    {
      letter: 'و',
      title: 'La queue du ouistiti',
      text: [
        'Dans la première pièce, quelqu’un est assis à une table. Le mot commence par *al*, puis vient une lettre que Yûsuf connaît bien.',
        '— C’est le wâw. Il allonge le « ou », comme dans *rasûl*.',
        '— Il allonge quoi ? dit Laylâ. Il n’y a rien avant lui. Et il porte un petit trait.',
        'Yûsuf relit. Une lettre qui porte sa propre voyelle ne peut pas allonger celle d’une autre. Alors elle parle : *wa*.',
      ],
      memo: { image: 'ouistiti', text: 'La queue du ouistiti part en bas, puis s’enroule : le *wâw* fait « w », comme au début de « ouistiti ».' },
      mouth: 'arrondis les lèvres, comme pour « ou », et ouvre aussitôt sur la voyelle : *wa*. C’est le début de « oui » et de « ouate ». Jamais le « v » de « wagon ».',
      hands: 'Elle prend la main de la lettre d’avant, jamais celle d’après. Sa queue descend toujours sous la ligne.',
      words: [ENFANT, ROSE, TABLEAU, OREILLER, REMEDE, NOIR],
      notes: [
        {
          title: 'Une lettre, deux métiers',
          points: [
            'Rien sur elle, et un « ou » juste avant : elle allonge. رَسُولٌ, *rasûlun*.',
            'Une voyelle sur elle : elle dit « w ». وَلَدٌ, *waladun*.',
            'Un petit rond sur elle, après un « a » : elle glisse, comme à la fin de « miaou ». لَوْحَةٌ, *law-ḥa-tun*.',
          ],
        },
        {
          title: '« Le » qui se colle',
          words: [
            { ...son(ENFANT), fr: ENFANT.fr },
            { ...son(L_ENFANT), fr: L_ENFANT.fr },
          ],
          points: ['وَلَدٌ, un enfant. الْوَلَدُ, l’enfant : celui du dessin.', 'Jamais les deux à la fois : ou bien *al* au début, ou bien le *n* à la fin.', 'Quelques mots n’ont ni l’un ni l’autre : أَسْوَدُ, noir, ou le prénom أَحْمَدُ. Ils se passent du *n*, c’est tout.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Elle allonge, ou elle parle ?',
        intro: 'Regarde ce que porte le *wâw*.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: ROSE.say, choices: [ROSE, BALLON, VELO], answer: 0, explain: '*war-da-tun*, une rose.' },
          { ask: 'Dans quel mot le wâw allonge-t-il ?', choices: [son(ENFANT), son(MESSAGER), son(TABLEAU)], answer: 1, hint: 'Cherche celui qui ne porte aucun signe.', explain: '*rasûlun*, un messager.' },
          { ask: '« L’enfant », celui du dessin : quelle case ?', choices: [son(ENFANT), son(MERE), son(L_ENFANT)], answer: 2, hint: '*Al* au début, et pas de *n* à la fin.', explain: '*al-waladu*, l’enfant.' },
          { ask: 'Et ici ?', say: OREILLER.say, choices: [LIT, OREILLER, ECOLE], answer: 1, explain: '*wisâdatun*, un oreiller. Le trait est dessous : *wi*.' },
          { ask: 'Tu es malade. Que te donne-t-on ?', choices: [son(REMEDE), son(NOIR), son(TETE)], answer: 0, hint: 'Un « â » long, puis l’oiseau par terre.', explain: '*dawâʾun*, un médicament.' },
        ],
      },
      reward: { text: 'Une étiquette n’a que deux mots. Les voilà tous les deux.', word: POUR_MERE, after: '— Une rose pour sa mère ! dit Laylâ. Mais qui passe la tête par la porte ?' },
    },

    {
      letter: 'ي',
      title: 'Les deux yoyos',
      text: [
        'Il reste quatre phrases. Dans chacune, une même lettre se glisse au milieu, avec deux points dessous.',
        '— Le yâʾ, dit Yûsuf. Lui aussi, je le connais. Il allonge le « i », comme dans *Karîm*.',
        '— Et s’il porte une voyelle ?',
        '— Alors il parle, comme le wâw ! *Ya, yi, yu*.',
        'Laylâ sourit. Yûsuf vient de trouver la règle avant elle.',
      ],
      memo: { image: 'yoyos', text: 'Deux yoyos pendent sous la lettre : le *yâʾ* fait « y », comme « yoyo ».' },
      mouth: 'le « y » de « yoyo » et de « yaourt ». Après un « a », il glisse : *bayt*, c’est le mot « bail », avec un « t » au bout.',
      hands: 'Au début et au milieu, il ne reste qu’une petite dent, et ses deux points dessous. Un seul point dessous, ce serait un *bâʾ*. Au bout du mot, il s’étale.',
      words: [MAISON, MAIN, JOUR, NUIT, VOITURE, TENTE],
      notes: [
        {
          title: 'Il a écrit, il écrit',
          words: [
            { ...son(IL_ECRIT), fr: IL_ECRIT.fr },
            { ...son(ELLE_ECRIT), fr: ELLE_ECRIT.fr },
          ],
          points: [
            'كَتَبَ, il a écrit : c’est fini. يَكْتُبُ, il écrit : il est en train de le faire.',
            'Un *yâʾ* devant : c’est lui. Un *tâʾ* devant : c’est elle.',
            'رَسَمَ il a dessiné, يَرْسُمُ il dessine. أَكَلَ il a mangé, يَأْكُلُ il mange. حَمَلَ il a porté, يَحْمِلُ il porte.',
          ],
        },
        {
          title: 'Deux maisons, une nuit',
          points: ['Tu connais déjà دَارٌ, une maison. بَيْتٌ en est une autre : celle où l’on rentre le soir, chez soi.', 'لَيْلٌ, *laylun*, la nuit. Dis-le doucement : on entend presque *Laylâ*.', 'يَوْمٌ, *yawmun*, un jour : un *yâʾ* et un *wâw* côte à côte, et tous les deux parlent.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Un point, deux points',
        intro: 'Compte les points sous la lettre avant de lire.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: MAISON.say, choices: [PORTE, TENTE, MAISON], answer: 2, explain: '*baytun*, une maison. Un point pour le *bâʾ*, deux pour le *yâʾ*.' },
          { ask: '« Elle écrit » : quelle case ?', choices: [son(ELLE_ECRIT), son(IL_ECRIT)], answer: 0, hint: 'Pour elle, un *tâʾ* devant : ses points sont au-dessus.', explain: '*taktubu*, elle écrit.' },
          { ask: 'Et ici ?', say: VOITURE.say, choices: [VELO, VOITURE, ECOLE], answer: 1, explain: '*say-yâ-ra-tun*, une voiture. La shadda double le *yâʾ*.' },
          { ask: '« Un jour » : quelle case ?', choices: [son(NUIT), son(MAIN), son(JOUR)], answer: 2, hint: 'Un *yâʾ*, puis un *wâw* : aucun des deux n’allonge.', explain: '*yawmun*, un jour.' },
          { ask: 'Lis, puis touche l’image.', say: MAIN.say, choices: [MAIN, TETE, ROSE], answer: 0, explain: '*yadun*, une main.' },
        ],
      },
      reward: { text: 'Dix-sept mots sur dix-sept. Toutes les pièces sont éclairées.', word: DESSINE, after: '— L’enfant, c’est Karîm, dit Yûsuf. Il s’est dessiné en train de dessiner !' },
    },
  ],

  photos: {
    tab: 'Dessins',
    kicker: 'Dix-sept mots, six phrases',
    title: 'Les six pièces de la maison',
    text: ['La grande feuille couvre toute la table. Laylâ étale les phrases que Bilâl a découpées.', '— On commence par où ? demande Yûsuf.', '— Par la porte, dit Laylâ. On n’entre pas chez les gens par la fenêtre.'],
    items: [
      { ...DESSINE, image: 'dessine', gloss: ['l’enfant', 'dessine', 'une maison'], caption: 'Dans la maison, un enfant dessine une maison, où un enfant dessine…' },
      { ...ECRIT, image: 'ecritlettre', gloss: ['ma mère', 'écrit', 'une lettre'], caption: 'Elle écrit à l’école. Au sujet de l’âne, sans doute.' },
      { ...MANGE, image: 'mangedattes', gloss: ['mon père', 'mange', 'des dattes'], caption: 'Il dit toujours : une seule. Compte les noyaux.' },
      { ...PORTE_EAU, image: 'porteeau', gloss: ['mon frère', 'porte', 'de l’eau'], caption: 'Le puits est au fond de la cour. À l’arrivée, les seaux sont à moitié vides.' },
      { ...POUR_MERE, image: 'roseoffrir', gloss: ['une rose', 'pour ma mère'], caption: 'Karîm l’a cachée dans son dos. Sa mère ne la voit pas. Quelqu’un d’autre, si.' },
      { ...CROQUE, image: 'croquerose', gloss: ['l’âne', 'mange', 'une rose'], caption: 'C’était celle de sa mère. Il avait pourtant promis.' },
    ],
    order: [1, 3, 0, 4, 2, 5],
    band: { title: 'Les phrases découpées', open: 'elle est à toi. Sa pièce l’attend, page « Dessins ».' },
    note: {
      title: 'Qui passe en premier ?',
      points: [
        'À la porte 4, l’action ouvrait la phrase : رَكِبَ كَرِيمٌ حِمَارًا.',
        'Ici, on présente d’abord quelqu’un, puis on dit ce qu’il fait : الْوَلَدُ يَرْسُمُ بَيْتًا. C’est l’ordre du français, et l’arabe l’aime aussi.',
        'Ce que l’action touche finit encore en *-an* : بَيْتًا, تَمْرًا, رِسَالَةً. Dans مَاءً, les deux petits traits se posent sur la hamza, sans alif.',
        'لِ veut dire « pour ». لِأُمِّي, pour ma mère. C’est le petit mot de لَكَ, à toi, que Bilâl avait écrit dans son livre.',
      ],
    },
    tell: { title: 'Fais visiter la maison', text: 'Cache les phrases, et fais le tour des pièces à voix haute, comme si tu recevais quelqu’un. Puis touche-les une par une, pour vérifier.' },
    practice: {
      kind: 'choix',
      title: 'As-tu tout compris ?',
      intro: 'Relis la phrase, puis réponds.',
      rounds: [
        { ask: 'Que dessine l’enfant ?', say: DESSINE, choices: [VOITURE, MAISON, ROSE], answer: 1, explain: '*baytan*, une maison.' },
        { ask: 'Qui écrit une lettre ?', say: ECRIT, choices: [MERE, PERE, ENFANT], answer: 0, explain: '*ummî*, ma mère. Et *taktubu* commence par le *tâʾ* de « elle ».' },
        { ask: 'Que porte son frère ?', say: PORTE_EAU, choices: [LAIT, DATTES, EAU], answer: 2, explain: '*mâʾan*, de l’eau.' },
        { ask: 'Que mange le père ?', say: MANGE, choices: [DATTES, POISSON, ROSE], answer: 0, explain: '*tamran*, des dattes.' },
        { ask: 'La rose était pour la mère de Karîm. Qui l’a eue ?', choices: [MERE, ANE, PERE], answer: 1, hint: 'Relis la phrase de la dernière pièce.', explain: '*al-ḥimâru yaʾkulu wardatan* : l’âne mange une rose.' },
      ],
    },
  },

  writing: {
    title: 'Écrire « un enfant »',
    text: ['Laylâ veut répondre à Karîm. Yûsuf dessine déjà : une maison, une fenêtre, et deux enfants dedans.', '— Écris qui c’est, dit Laylâ. Sinon, il croira que ce sont des ânes.'],
    build: {
      word: ENFANT,
      steps: [
        { ink: 'وَ', letter: 'و', syllable: 'a', text: '*wa*. Une petite boucle, puis la queue qui descend sous la ligne. On lève le stylo.' },
        { ink: 'وَلَـ', letter: 'ل', syllable: 'a', text: '*la*. Le *wâw* ne tend pas la main : le *lâm* repart seul, tout en haut, et tend la sienne vers la gauche.' },
        { ink: 'وَلَدٌ', letter: 'د', syllable: 'un', text: '*dun*. Le *dâl* prend la main du *lâm*, et le mot s’arrête là.' },
      ],
    },
    tip: 'La hamza se pose en dernier, comme les points. Écris d’abord sa chaise, puis dépose-la, toute petite.',
    trace: [
      { ...ENFANT, bare: 'ولد' },
      { ...MAISON, bare: 'بيت' },
      { ...phrase(MA_MERE.ar, MA_MERE.tr, MA_MERE.fr), bare: 'أمي' },
      { ...ROSE, bare: 'وردة' },
    ],
    dictation: [PERE, JOUR, ROSE, DESSINE],
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'Le cadre au-dessus de la table',
    text: ['Dans la première pièce, au mur, Karîm a dessiné un cadre. Laylâ prend sa loupe. Il n’y a qu’un mot dedans, et pas une seule bavure : il s’est appliqué.'],
    word: AHAD,
    syllables: [
      { letter: 'ء', file: 'a' },
      { letter: 'ح', file: 'a' },
      { letter: 'د', file: 'un' },
    ],
    meaning: ['*Aḥad* : un, unique. Ici, le mot est dit de Dieu : Il est le seul.', 'Il ferme le premier verset de la sourate *al-Ikhlâṣ*. Elle n’a que quatre versets, et c’est souvent l’une des premières que l’on apprend.'],
    verse: { ar: 'قُلْ هُوَ اللَّهُ أَحَدٌ', tr: 'qul huwa llâhu aḥadun', fr: 'Dis : Il est Dieu, Unique.', source: 'Coran, sourate al-Ikhlâṣ (112), verset 1', recited: '112-001' },
    around: [
      'Quatre mots, et tu lis déjà le dernier en entier : *aḥadun*. Juste avant lui, اللَّهُ, le Nom de Dieu. Celui-là, on le reconnaît avant même de savoir l’épeler.',
      'Dans les deux premiers mots, il manque encore deux lettres, à l’encre pâle : ق et ه. Elles sont toutes les deux derrière la porte 6. Ce jour-là, tu liras le verset d’un bout à l’autre.',
      'À la fin du verset, on s’arrête, et la dernière voyelle se tait : *aḥad*. Tends l’oreille : le *d* rebondit un peu, comme une balle. C’est ainsi qu’on le récite.',
    ],
    othersText: 'Tu as toutes leurs lettres. Lis d’abord, touche ensuite.',
    others: [
      { ...phrase('يَوْمِ', 'yawmi', 'le jour de…'), source: 'sourate al-Fâtiḥa (1), verset 4' },
      { ...phrase('الْبَيْتِ', 'al-bayti', 'la Maison'), source: 'sourate Quraysh (106), verset 3' },
      { ...phrase('مَاءً', 'mâʾan', 'de l’eau'), source: 'sourate al-Baqara (2), verset 22' },
      { ...phrase('أَحْمَدُ', 'aḥmadu', 'Aḥmad ﷺ'), source: 'sourate aṣ-Ṣaff (61), verset 6' },
    ],
    note: 'Dans la sourate Quraysh, « la Maison », c’est la Kaaba, à La Mecque. Le même mot que pour la maison de Karîm : الْبَيْتُ.',
  },

  challenge: [
    { ask: 'Comment se lit cette syllabe ?', show: 'وِ', choices: [{ label: 'wa', say: { ar: 'وَ', tr: 'wa' } }, { label: 'wi', say: { ar: 'وِ', tr: 'wi' } }, { label: 'wu', say: { ar: 'وُ', tr: 'wu' } }], answer: 1, explain: 'وِ se lit « wi » : le trait est en dessous.' },
    { ask: 'Quel mot va avec l’image ?', image: 'maison', choices: [son(MAISON), son(MAIN), son(NUIT)], answer: 0, explain: 'بَيْتٌ : une maison.' },
    { ask: 'Que veut dire ce mot ?', show: MON_FRERE.ar, choices: [{ label: MA_MERE.fr, ...son(MA_MERE) }, { label: MON_PERE.fr, ...son(MON_PERE) }, { label: MON_FRERE.fr, ...son(MON_FRERE) }], answer: 2, explain: 'أَخِي : mon frère.' },
    { ask: '« La maison » : quelle case ?', choices: [son(MAISON), son(LA_MAISON), son(L_ENFANT)], answer: 1, explain: 'الْبَيْتُ : « al » au début, et plus de « n » à la fin.' },
    { ask: 'Quel mot va avec l’image ?', image: 'lion', choices: [son(NOIR), son(TETE), son(LION)], answer: 2, explain: 'أَسَدٌ : un lion.' },
    { ask: 'Karîm est en train d’écrire. Quelle case ?', choices: [son(IL_ECRIT), son(ELLE_ECRIT), son({ ar: 'كَتَبَ', tr: 'kataba' })], answer: 0, explain: 'يَكْتُبُ : il écrit, en ce moment.' },
    { ask: 'Dans quel mot le yâʾ se dit-il « y » ?', choices: [son(KARIM), son(NUIT), son(LIT)], answer: 1, explain: 'لَيْلٌ : la nuit. Dans les deux autres, il allonge le « i ».' },
    { ask: 'Que dit cette phrase ?', show: ECRIT.ar, choices: [{ label: MANGE.fr, ...son(MANGE) }, { label: PORTE_EAU.fr, ...son(PORTE_EAU) }, { label: ECRIT.fr, ...son(ECRIT) }], answer: 2, explain: 'أُمِّي : ma mère. رِسَالَةً : une lettre.' },
    { ask: 'Qui mange la rose ?', show: CROQUE.ar, choices: [{ label: 'l’âne', ...son(L_ANE) }, { label: 'l’enfant', ...son(L_ENFANT) }, { label: 'mon père', ...son(MON_PERE) }], answer: 0, explain: 'الْحِمَارُ : l’âne.' },
    { ask: 'Un mot du Coran. Que veut-il dire ?', show: AHAD.ar, choices: [{ label: RAHIM.fr, ...son(RAHIM) }, { label: AHAD.fr, ...son(AHAD) }, { label: MESSAGER.fr, ...son(MESSAGER) }], answer: 1, explain: 'أَحَدٌ : un, unique.' },
  ],

  end: {
    count: 'Au premier jour, quatre mots sur dix-sept. Aujourd’hui, les dix-sept, et une maison entière. Tu sais :',
    title: 'La fenêtre éclairée',
    text: ['Le soir tombe. Yûsuf enroule la feuille, et s’arrête. Au dos, Karîm a dessiné la même maison, mais la nuit. Tout le monde dort, même l’âne.', 'Une seule fenêtre est encore éclairée. Dessous, deux mots.'],
    image: 'fenetre',
    found: {
      phrase: phrase('بَيْتُ أَخِي', 'baytu akhî', 'la maison de mon frère'),
      after: ['— Son frère a une maison à lui ? dit Yûsuf.', '— Une cabane, dit Laylâ. Regarde : elle est dans l’arbre. Et il ne dort pas. Il tient quelque chose.', 'Sous l’arbre, une dernière phrase. Presque lisible.'],
    },
    phrase: 'قَرَأَ يُونُسُ كِتَابًا',
    after: ['Il ne manque que deux lettres. Elles t’attendent derrière la porte 6.'],
  },

  lesson: [
    { title: 'La hamza', level: 2, blocks: [{ type: 'p', text: 'La hamza est une vraie consonne : la gorge se ferme, puis s’ouvre sur la voyelle. رَأْسٌ se lit *raʾ-sun*, avec un arrêt net au milieu.' }, { type: 'ul', items: ['Au début d’un mot, elle est toujours avec un alif : dessus pour « a » et « u », أَبٌ, أُمٌّ ; dessous pour « i », إِبْرَةٌ.', 'Au milieu, sa chaise change : رَأْسٌ, سُؤَالٌ, بِئْرٌ. Sur un yâʾ, les deux points disparaissent.', 'Après un « â », à la fin, elle se pose par terre : مَاءٌ, دَوَاءٌ.'] }, { type: 'p', text: 'Pour écrire, choisir la bonne chaise demande de l’habitude. Pour lire, il n’y a rien à savoir : elle se dit toujours pareil.' }] },
    { title: 'Alif et hamza', level: 2, blocks: [{ type: 'p', text: 'L’alif seul allonge un « a » : دَارٌ. L’alif qui porte une hamza n’allonge rien, il sert de chaise : أَسَدٌ.' }, { type: 'p', text: 'Quand une hamza et un « a » long se rencontrent, on écrit un seul alif, avec une petite vague : آ, *â*.' }] },
    { title: 'Le wâw et le yâʾ', level: 2, blocks: [{ type: 'p', text: 'Sans signe, ils allongent la voyelle d’avant : رَسُولٌ, كَرِيمٌ. Avec une voyelle ou un petit rond, ce sont des consonnes, « w » et « y » : وَلَدٌ, يَدٌ, يَوْمٌ, بَيْتٌ.' }] },
    { title: 'Un, une, le, la', level: 2, blocks: [{ type: 'p', text: 'وَلَدٌ un enfant, الْوَلَدُ l’enfant. بَيْتٌ une maison, الْبَيْتُ la maison. On ajoute الْ au début, et le *n* de la fin disparaît.' }, { type: 'p', text: 'Devant certaines lettres, le *lâm* de الْ ne se prononce pas. Tu les verras à la porte 7. Dans cette porte, il s’entend toujours.' }] },
    { title: 'Il a écrit, il écrit', level: 2, blocks: [{ type: 'p', text: 'Pour ce qui est fini : كَتَبَ, il a écrit. Pour ce qui est en train de se faire : يَكْتُبُ, il écrit ; تَكْتُبُ, elle écrit. La lettre de devant dit qui, et la fin est en *-u*.' }, { type: 'p', text: 'تَكْتُبُ veut dire aussi « tu écris », à un garçon ou à un homme. C’est la phrase qui dit lequel des deux.' }, { type: 'p', text: 'La voyelle du milieu change d’un verbe à l’autre : يَرْسُمُ, يَأْكُلُ, mais يَحْمِلُ. Elle s’apprend avec le verbe.' }] },
    { title: 'Deux ordres pour une phrase', level: 2, blocks: [{ type: 'p', text: 'رَكِبَ كَرِيمٌ حِمَارًا commence par l’action. الْوَلَدُ يَرْسُمُ بَيْتًا commence par la personne. Les deux sont justes. La seconde présente d’abord celui dont on parle.' }] },
  ],
} satisfies DoorStory
