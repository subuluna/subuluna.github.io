/**
 * Porte 7, « La journée de Yûsuf » : ش ف, et le lâm de الْ qui se tait. Karîm a envoyé une nuit, Laylâ lui répond par une journée : six dessins de Yûsuf,
 * et des phrases qu'il colle lui-même, pour savoir ce qu'elle raconte. Depuis le deuxième dessin, il porte une moustache de lait, et il est le seul à ne pas le savoir.
 */
import { SILENT } from '../../lib/encre'
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })

// Portes 1 à 6
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')
const DATTES = mot('dattes', 'تَمْرٌ', 'tamrun', 'des dattes')
const ANE = mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne')
const KARIM = mot('karim', 'كَرِيمٌ', 'karîmun', 'Karîm')
const OURS = mot('ours', 'دُبٌّ', 'dubbun', 'un ours')
const LION = mot('lion', 'أَسَدٌ', 'asadun', 'un lion')
const LAIT = mot('lait', 'حَلِيبٌ', 'ḥalîbun', 'du lait')
const SEL = mot('sel', 'مِلْحٌ', 'milḥun', 'du sel')
const SUCRE = mot('sucre', 'سُكَّرٌ', 'sukkarun', 'du sucre')
const CHAMEAU = mot('chameau', 'جَمَلٌ', 'jamalun', 'un chameau')
const PIGEON = mot('pigeon', 'حَمَامَةٌ', 'ḥamâmatun', 'un pigeon')
const MONTER = mot('monter', 'رَكِبَ', 'rakiba', 'il est monté')
const MANGER = mot('amange', 'أَكَلَ', 'akala', 'il a mangé')
const TETE = mot('tete', 'رَأْسٌ', 'raʾsun', 'une tête')
const EAU = mot('eau', 'مَاءٌ', 'mâʾun', 'de l’eau')
const CIEL = mot('ciel', 'سَمَاءٌ', 'samâʾun', 'un ciel')
const ETOILE = mot('etoile', 'نَجْمٌ', 'najmun', 'une étoile')
const PALMIER = mot('palmier', 'نَخْلَةٌ', 'nakhlatun', 'un palmier')
const ABEILLE = mot('abeille', 'نَحْلَةٌ', 'naḥlatun', 'une abeille')
const LANGUE = mot('langue', 'لِسَانٌ', 'lisânun', 'une langue')
const NEIGE = mot('neige', 'ثَلْجٌ', 'thaljun', 'de la neige')
const FRUITS = mot('fruits', 'ثَمَرٌ', 'thamarun', 'des fruits')
const LUNE = mot('lune', 'قَمَرٌ', 'qamarun', 'une lune')
const LIRE = mot('lire', 'قَرَأَ', 'qaraʾa', 'il a lu')
const COEUR = mot('coeur', 'قَلْبٌ', 'qalbun', 'un cœur')
const STYLO = mot('stylo', 'قَلَمٌ', 'qalamun', 'un stylo')
const FEUILLE = mot('feuille', 'وَرَقَةٌ', 'waraqatun', 'une feuille')
const VOIR = mot('voir', 'رَأَى', 'raʾâ', 'il a vu')
const COURIR = mot('courir', 'جَرَى', 'jarâ', 'il a couru')
const LA_MAISON = phrase('الْبَيْتُ', 'al-baytu', 'la maison')
const YUNUS = phrase('يُونُسُ', 'yûnusu', 'Yûnus')
const LAYLA = phrase('لَيْلَى', 'laylâ', 'Laylâ')

// Jamais montrés, mais faits des mêmes lettres
const FROMAGE = mot('fromage', 'جُبْنٌ', 'jubnun', 'du fromage')
const VERRE = mot('verrevide', 'كُوبٌ', 'kûbun', 'un verre')
const LABAN = mot('laban', 'لَبَنٌ', 'labanun', 'du lait, souvent fermenté')
const MAISON_BELLE = phrase('بَيْتُ كَرِيمٍ جَمِيلٌ', 'baytu karîmin jamîlun', 'La maison de Karîm est belle.')

// Shîn
const SOLEIL = mot('soleil', 'شَمْسٌ', 'shamsun', 'un soleil')
const ARBRE = mot('arbre', 'شَجَرَةٌ', 'shajaratun', 'un arbre')
const THE = mot('the', 'شَايٌ', 'shâyun', 'du thé')
const ABRICOTS = mot('abricots', 'مِشْمِشٌ', 'mishmishun', 'des abricots')
const BOIRE = mot('boire', 'شَرِبَ', 'shariba', 'il a bu')
const MOUSTACHE = mot('moustache', 'شَارِبٌ', 'shâribun', 'une moustache')
const IL_BOIT = phrase('يَشْرَبُ', 'yashrabu', 'il boit')
const MERCI = phrase('شُكْرًا', 'shukran', 'merci')

// Fâʾ
const ELEPHANT = mot('elephant', 'فِيلٌ', 'fîlun', 'un éléphant')
const SOURIS = mot('souris', 'فَأْرٌ', 'faʾrun', 'une souris')
const PAPILLON = mot('papillon', 'فَرَاشَةٌ', 'farâshatun', 'un papillon')
const POMME = mot('pomme', 'تُفَّاحَةٌ', 'tuffâḥatun', 'une pomme')
const NEZ = mot('nez', 'أَنْفٌ', 'anfun', 'un nez')
const BOUCHE = mot('bouche', 'فَمٌ', 'famun', 'une bouche')
const DANS = phrase('فِي', 'fî', 'dans')
const DANS_LA_MAISON = phrase('فِي الْبَيْتِ', 'fi l-bayti', 'dans la maison')
const VERS_LA_MAISON = phrase('إِلَى الْبَيْتِ', 'ila l-bayti', 'vers la maison')
const STOP = phrase('قِفْ', 'qif', 'arrête-toi !')
const YUSUF = phrase('يُوسُفُ', 'yûsufu', 'Yûsuf')

// Le lâm qui se tait
const LE_SOLEIL = mot('lesoleil', 'الشَّمْسُ', 'ash-shamsu', 'le soleil')
const LE_CIEL = mot('leciel', 'السَّمَاءُ', 'as-samâʾu', 'le ciel')
const L_ETOILE = mot('letoile', 'النَّجْمُ', 'an-najmu', 'l’étoile')
const LA_NEIGE = mot('laneige', 'الثَّلْجُ', 'ath-thalju', 'la neige')
const L_OURS = mot('lours', 'الدُّبُّ', 'ad-dubbu', 'l’ours')
const LA_POMME = mot('lapomme', 'التُّفَّاحَةُ', 'at-tuffâḥatu', 'la pomme')
const LA_LUNE = phrase('الْقَمَرُ', 'al-qamaru', 'la lune')
const PARASOL = phrase('شَمْسِيَّةٌ', 'shamsiyyatun', 'un parasol')

const DESSINE = phrase('الْوَلَدُ يَرْسُمُ بَيْتًا', 'al-waladu yarsumu baytan', 'L’enfant dessine une maison.')
const LIT = phrase('قَرَأَ يُونُسُ كِتَابًا', 'qaraʾa yûnusu kitâban', 'Yûnus a lu un livre.')

const HAUT = phrase('الشَّمْسُ فِي السَّمَاءِ', 'ash-shamsu fi s-samâʾi', 'Le soleil est dans le ciel.')
const BOIT = phrase('شَرِبَ يُوسُفُ لَبَنًا', 'shariba yûsufu labanan', 'Yûsuf a bu du lait.')
const MONTE = phrase('رَكِبَ يُوسُفُ فِيلًا', 'rakiba yûsufu fîlan', 'Yûsuf est monté sur un éléphant.')
const VOIT = phrase('رَأَى يُوسُفُ فَرَاشَةً', 'raʾâ yûsufu farâshatan', 'Yûsuf a vu un papillon.')
const BELLE = phrase('شَارِبُ يُوسُفَ جَمِيلٌ', 'shâribu yûsufa jamîlun', 'La moustache de Yûsuf est belle.')
const REMERCIE = phrase('شُكْرًا يَا كَرِيمُ', 'shukran yâ karîmu', 'Merci, Karîm !')

export default {
  cover: {
    image: 'journee',
    text: [
      'Ce matin, Yûsuf a mis le nez dans un verre plus grand que lui. Laylâ l’a dessiné au dos de l’enveloppe. Puis elle l’a refait en grand, sur une vraie feuille. Puis elle a pris une autre feuille, et encore une autre.',
      'Jusqu’au soir, elle l’a suivi partout, son carnet sous le bras. Karîm a envoyé une nuit. Elle lui répond par une journée : celle de Yûsuf.',
      'Maintenant, six dessins pendent à une ficelle, au-dessus de la table. Laylâ glisse d’abord un mot dans l’enveloppe, sans le montrer à Yûsuf. Toi, tu as le droit de le lire.',
    ],
    letter: { text: 'Karîm, voici une journée de Yûsuf, du matin au soir. Il y a une chose qu’il n’a pas remarquée. Tout le monde l’a vue, sauf lui. Cherche-la dans mes dessins. Et surtout, ne lui dis rien.', from: 'Laylâ' },
    after: [
      '— Tu m’as dessiné toute la journée sans me demander, dit Yûsuf.',
      '— Alors c’est toi qui colles les phrases, dit Laylâ. Comme ça, tu sauras ce que je raconte.',
      'Il se penche sur les six bandes de papier. Un mot revient presque partout. Il sait en lire le début, pas la fin.',
    ],
    people: [
      { who: 'yusuf', name: 'Yûsuf', text: 'a passé une excellente journée. En tout cas, c’est ce qu’il croit.' },
      { who: 'layla', name: 'Laylâ', text: 'dessine tout, écrit tout, et ne dit pas tout.' },
      { who: 'karim', name: 'Karîm', text: 'attend sa réponse, à Médine.' },
      { who: 'ane', name: 'L’âne', text: 'l’attend aussi. Il aime beaucoup le papier.' },
    ],
    goals: ['lire ش et ف, partout dans un mot', 'savoir quand le *lâm* de الْ se tait', 'choisir entre حَلِيبٌ et لَبَنٌ', 'dire « merci », et dire « dans »', 'raconter une journée, du matin au soir'],
    path: [
      { kicker: 'une maison', phrase: DESSINE },
      { kicker: 'une nuit', phrase: LIT },
      { kicker: 'une journée', phrase: BOIT },
    ],
  },

  before: {
    title: 'Avant d’entrer',
    text: ['Le grand verre de ce matin sert maintenant de pot à crayons. Yûsuf le pousse dans un coin. Avant de coller la première phrase, il relit les mots qu’il connaît.'],
    words: [LAIT, MONTER, VOIR, CIEL, LUNE, KARIM],
    fresh: { title: 'Trois mots sur la table', text: 'Personne ne te les a montrés, mais tu connais toutes leurs lettres. Ce matin, ils étaient sous le nez de Yûsuf.', words: [FROMAGE, VERRE, LABAN] },
    notes: [
      {
        title: 'Deux mots pour le lait',
        words: [
          { ...son(LAIT), fr: 'du lait' },
          { ...son(LABAN), fr: LABAN.fr },
        ],
        points: [
          'لَبَنٌ est l’ancien mot du lait. C’est celui du Coran. حَلِيبٌ voulait dire « tout juste trait » : on disait لَبَنٌ حَلِيبٌ, du lait tout juste trait.',
          'Puis chacun est parti de son côté. Aujourd’hui, presque partout, حَلِيبٌ est le lait tout simple. لَبَنٌ, lui, change avec le pays : du lait en Égypte, un yaourt au Liban, un lait fermenté qui se boit bien frais en Arabie et au Maroc.',
          'Dans le verre de Yûsuf, c’était comme chez Karîm, à Médine : un lait fermenté, épais, un peu acide, très blanc. Il laisse des traces.',
        ],
        travel: 'il est arrivé jusqu’en français, où le « leben » est un lait fermenté.',
      },
    ],
    pair: {
      title: 'Sans « de », et sans « est »',
      phrase: MAISON_BELLE,
      text: 'بَيْتُ كَرِيمٍ, la maison de Karîm : deux noms côte à côte, et « de » ne s’écrit pas. Puis ce qu’on en dit : جَمِيلٌ, belle. Et « est » ne s’écrit pas non plus. Garde cette phrase en tête : Laylâ en a fait une pareille, avec quelque chose qui est à Yûsuf.',
    },
    practice: {
      kind: 'choix',
      title: 'Tu t’en souviens ?',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Qu’est-ce que c’est ?', say: FROMAGE.say, choices: [SEL, FROMAGE, NEIGE], answer: 1, explain: '*jubnun*, du fromage. Une jarre avec son olive, un point dessous, un point dessus.' },
        { ask: '« Un verre » : quelle case ?', choices: [son(LIVRE), son(CHIEN), son(VERRE)], answer: 2, hint: 'Les trois commencent et finissent pareil. Regarde au milieu : il te faut un « ou » qui dure.', explain: '*kûbun*, un verre. Le *wâw* allonge le « ou ».' },
        { ask: 'L’ancien mot du lait, celui du Coran : quelle case ?', choices: [son(LABAN), son(LAIT)], answer: 0, hint: 'C’est le plus court des deux.', explain: '*labanun*. حَلِيبٌ, à l’origine, c’est celui qu’on vient de traire.' },
        { ask: 'Qu’a-t-il fait ?', say: VOIR.say, choices: [LIRE, COURIR, VOIR], answer: 2, explain: '*raʾâ*, il a vu. Pas de points au bout : « â ».' },
        { ask: 'Lis, puis touche l’image.', say: MONTER.say, choices: [MONTER, MANGER, LIRE], answer: 0, explain: '*rakiba*, il est monté. À la porte 4, c’était sur un âne.' },
      ],
    },
    start: 'Six mots sur dix-huit. Pour les douze autres, il te faut deux lettres, et un petit secret.',
  },

  letters: [
    {
      letter: 'ش',
      title: 'Trois chapeaux',
      text: [
        'Yûsuf commence par la bande la plus courte. Il en lit la fin tout de suite : يَا كَرِيمُ. Mais devant, il y a un mot qu’il ne connaît pas.',
        '— C’est le serpent de la porte 3, dit-il. Celui qui fait « sss ». Sauf qu’il a trois points sur le dos.',
        '— Trois chapeaux, dit Laylâ. Et avec ses chapeaux, il ne fait plus « sss ». Il fait « ch ».',
        '— *Chhh*, essaie Yûsuf. Dans la pièce d’à côté, quelqu’un répond : « Mais je n’ai rien dit ! »',
      ],
      memo: { image: 'chapeaux', text: 'Le serpent du *sîn* porte trois chapeaux : le *shîn* fait « ch », comme « chapeau ».' },
      mouth: 'c’est le « ch » de « chapeau », tout simplement. Quand on l’écrit avec nos lettres, on met *sh*, comme en anglais. Mais tu dis bien « ch ».',
      hands: 'Elle se tient comme le *sîn* : trois petites dents au début et au milieu, et une longue queue au bout du mot. Seuls ses trois points la trahissent. Elle donne la main des deux côtés.',
      words: [SOLEIL, ARBRE, THE, ABRICOTS, BOIRE, MOUSTACHE],
      notes: [
        {
          title: 'Du sucre, ou merci ?',
          words: [
            { ...son(SUCRE), fr: SUCRE.fr },
            { ...son(MERCI), fr: MERCI.fr },
          ],
          points: ['سُكَّرٌ, du sucre. شُكْرًا, merci. Trois points sur le serpent, et c’est tout de suite plus poli.', 'يَا sert à appeler quelqu’un : يَا كَرِيمُ, « Karîm ! ». Derrière lui, le prénom perd son *n*.'],
        },
        {
          title: 'La famille de la soif',
          words: [
            { ...son(BOIRE), fr: BOIRE.fr },
            { ...son(IL_BOIT), fr: IL_BOIT.fr },
          ],
          points: ['شَرِبَ, il a bu. يَشْرَبُ, il boit. Partout, les mêmes trois lettres : ش, ر et ب.', 'شَارِبٌ veut dire deux choses : « celui qui boit », et « une moustache ». Des deux, c’est elle qui boit la première.'],
          travel: 'شَرَابٌ, une boisson, est devenu « sirop ». Et « sorbet » sort de la même famille, après un détour par le turc et l’italien.',
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Avec ou sans chapeaux ?',
        intro: 'Regarde au-dessus des trois petites dents.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: SOLEIL.say, choices: [LUNE, SOLEIL, ETOILE], answer: 1, explain: '*shamsun*, un soleil. Deux serpents dans le même mot : le premier a ses chapeaux, le second les a perdus.' },
          { ask: '« Merci » : quelle case ?', choices: [son(SUCRE), son(MERCI)], answer: 1, hint: 'Cherche les trois points.', explain: '*shukran*, merci. L’autre, c’est du sucre.' },
          { ask: 'Et ici ?', say: ABRICOTS.say, choices: [DATTES, FRUITS, ABRICOTS], answer: 2, explain: '*mishmishun*, des abricots. *Mish*, et encore *mish*.' },
          { ask: '« Il boit », en ce moment : quelle case ?', choices: [son(IL_BOIT), son(BOIRE), son(MOUSTACHE)], answer: 0, hint: 'Pour lui, un *yâʾ* devant.', explain: '*yashrabu*, il boit. شَرِبَ, c’est déjà fini.' },
          { ask: 'Lis, puis touche l’image.', say: ARBRE.say, choices: [PALMIER, ARBRE, FEUILLE], answer: 1, explain: '*shajaratun*, un arbre. Après le *shîn*, une jarre avec son olive dedans : *j*.' },
        ],
      },
      reward: { text: 'Trois mots de plus, et une phrase entière : celle qui remercie Karîm pour sa nuit.', word: REMERCIE, after: 'Yûsuf cherche son nom dans les autres. « Tu y es presque partout, dit Laylâ. Il te manque juste une lettre. »' },
    },

    {
      letter: 'ف',
      title: 'La dernière lettre de mon nom',
      text: [
        'Quatre bandes ont le même mot au milieu. Un *yâʾ*, un *wâw*, un *sîn*, puis une lettre pâle.',
        '— *Yû… su…* C’est moi ! dit Yûsuf. Depuis la porte 5, je sais lire mon nom, sauf la fin.',
        'Laylâ pose le doigt sur la dernière lettre : une petite tête ronde, un point au-dessus, et un long corps couché.',
        '— On dirait un phoque qui joue au ballon.',
        'Yûsuf souffle entre ses dents : *fff*. Et il lit son nom, en entier, pour la première fois. Il le relit, pour être sûr.',
      ],
      memo: { image: 'phoque', text: 'Un phoque couché, un ballon au-dessus du nez : le *fâʾ* fait « f », comme « phoque ». Fie-toi à ton oreille, pas à l’orthographe.' },
      mouth: 'les dents du haut se posent sur la lèvre du bas, et tu souffles. C’est exactement le « f » du français. Pour une fois, rien de nouveau.',
      hands: 'C’est la cousine du *qâf* : la même petite tête ronde, mais un seul point. Au bout du mot, elle ne plonge pas sous la ligne : elle s’allonge dessus, comme un *bâʾ*. Elle donne la main des deux côtés.',
      words: [ELEPHANT, SOURIS, PAPILLON, POMME, NEZ, BOUCHE],
      notes: [
        {
          title: 'Dans',
          words: [
            { ...son(DANS), fr: DANS.fr },
            { ...son(DANS_LA_MAISON), fr: DANS_LA_MAISON.fr },
          ],
          points: ['فِي, *fî*, veut dire « dans ». Le mot qui le suit finit en « i », comme après مِنْ et إِلَى.', 'Devant الْ, son « î » se raccourcit. فِي الْبَيْتِ se dit d’un seul souffle : *fi l-bayti*.'],
        },
        {
          title: 'Les deux cousines',
          words: [{ ...son(STOP), fr: STOP.fr }],
          points: ['قِفْ, *qif*, « arrête-toi ! ». Deux points, puis un seul : les deux cousines sont côte à côte.', 'C’est le mot des panneaux « stop », dans plusieurs pays arabes.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Un point, ou deux ?',
        intro: 'Un point : *f*. Deux points : *q*.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: ELEPHANT.say, choices: [OURS, LION, ELEPHANT], answer: 2, explain: '*fîlun*, un éléphant. Le *yâʾ* allonge le « i ».' },
          { ask: '« Une bouche » : quelle case ?', choices: [son(STYLO), son(BOUCHE), son(COEUR)], answer: 1, hint: 'Un seul point au-dessus de la petite tête ronde.', explain: '*famun*, une bouche. قَلَمٌ, avec ses deux points, c’est un stylo.' },
          { ask: 'Et ici ?', say: PAPILLON.say, choices: [PAPILLON, ABEILLE, PIGEON], answer: 0, explain: '*farâshatun*, un papillon. Tes deux nouvelles lettres sont dedans.' },
          { ask: '« Dans la maison » : quelle case ?', choices: [son(LA_MAISON), son(VERS_LA_MAISON), son(DANS_LA_MAISON)], answer: 2, hint: 'Cherche فِي, tout au début.', explain: '*fi l-bayti*, dans la maison. Avec إِلَى, on n’y est pas encore.' },
          { ask: 'Lis, puis touche l’image.', say: NEZ.say, choices: [LANGUE, NEZ, TETE], answer: 1, explain: '*anfun*, un nez. Juste en dessous, il y a parfois un شَارِبٌ.' },
        ],
      },
      reward: { text: 'Sept mots d’un coup. Quatre phrases s’ouvrent ensemble, et Yûsuf est dans les quatre.', word: BOIT, after: 'Il les lit toutes, très fier. À la quatrième, il s’arrête net et regarde Laylâ. Elle taille un crayon qui n’en a pas besoin.' },
    },

    {
      sign: SILENT,
      kicker: 'Une lettre qui se tait',
      title: 'Le parasol du *lâm*',
      text: [
        'Dehors, le soleil descend. Sur les six bandes, il ne reste que deux lettres pâles : deux *lâm*, dans la même phrase.',
        '— Un *lâm*, je sais ce que c’est, dit Yûsuf. *Al-sham…* Sa langue s’emmêle. Il recommence, et elle s’emmêle encore.',
        '— Ne le dis pas, dit Laylâ. Il est écrit, mais ici, il se tait.',
        '— *Ash-shamsu*, lit Yûsuf. Le soleil ! La lettre d’après a pris toute la place. Elle se dit deux fois.',
      ],
      memo: { image: 'parasol', text: 'En plein soleil, le *lâm* se cache sous son parasol et se tait : *ash-shams*. Quand vient la lune, il sort, et on l’entend : *al-qamar*.' },
      mouth: 'dis *al-sham*, de plus en plus vite : *alsham, asham, ash-sham*. Le *lâm* se dit avec le bout de la langue, et le *shîn* juste à côté. Quand deux lettres sont si proches, la seconde avale la première.',
      change: {
        title: 'Un soleil, le soleil',
        text: ['Regarde ce que devient le mot quand الْ arrive. Dans « le soleil », le *lâm* ne porte rien, et la lettre qui le suit porte une shadda. C’est elle qui te prévient.', 'Dans « la lune », c’est l’inverse : le *lâm* porte un petit rond, et il parle.'],
        pairs: [
          [phrase(SOLEIL.ar, SOLEIL.tr, SOLEIL.fr), phrase(LE_SOLEIL.ar, LE_SOLEIL.tr, LE_SOLEIL.fr)],
          [phrase(ETOILE.ar, ETOILE.tr, ETOILE.fr), phrase(L_ETOILE.ar, L_ETOILE.tr, L_ETOILE.fr)],
          [phrase(LUNE.ar, LUNE.tr, LUNE.fr), LA_LUNE],
        ],
      },
      words: [LE_SOLEIL, LE_CIEL, L_ETOILE, LA_NEIGE, L_OURS, LA_POMME],
      notes: [
        {
          title: 'Le camp du soleil, le camp de la lune',
          words: [
            { ...son(LE_SOLEIL), fr: LE_SOLEIL.fr },
            { ...son(LA_LUNE), fr: LA_LUNE.fr },
          ],
          points: ['Les lettres qui font taire le *lâm* s’appellent « solaires », à cause de الشَّمْسُ. Les autres sont « lunaires », à cause de الْقَمَرُ. Il y en a quatorze de chaque côté.', 'Tu n’as pas de liste à apprendre. Une shadda juste après le *lâm* : il se tait. Un petit rond sur le *lâm* : il parle.'],
        },
        {
          title: 'Un parasol',
          words: [{ ...son(PARASOL), fr: PARASOL.fr }],
          points: ['شَمْسِيَّةٌ vient de شَمْسٌ. C’est un parasol. Et quand il pleut, le même mot veut dire « un parapluie ».', 'Le *lâm* qui se tait s’appelle لَام شَمْسِيَّة, un « *lâm* solaire ». C’est le même mot, une fois de plus.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'L’entends-tu ?',
        intro: 'Regarde le *lâm*, puis la lettre qui le suit.',
        rounds: [
          { ask: 'Dans quel mot entends-tu le *lâm* ?', choices: [son(LE_SOLEIL), son(LA_LUNE)], answer: 1, hint: 'Cherche le petit rond, au-dessus du *lâm*.', explain: '*al-qamaru*, la lune. Dans الشَّمْسُ, il se tait.' },
          { ask: 'Qu’est-ce que c’est ?', say: L_ETOILE.say, choices: [L_OURS, LE_CIEL, L_ETOILE], answer: 2, explain: '*an-najmu*, l’étoile. Le *nûn* a pris la place du *lâm*.' },
          { ask: '« L’ours » : quelle case ?', choices: [son(OURS), son(L_OURS)], answer: 1, hint: 'Cherche الْ, même si tu n’entends pas son *lâm*.', explain: '*ad-dubbu*, l’ours. دُبٌّ, c’est un ours, n’importe lequel.' },
          { ask: 'Dans quel mot le *lâm* se tait-il ?', choices: [son(LA_MAISON), son(LA_NEIGE), son(LA_LUNE)], answer: 1, hint: 'Cherche une shadda juste après lui.', explain: '*ath-thalju*, la neige. Le *thâʾ* est dans le camp du soleil.' },
          { ask: 'Lis, puis touche l’image.', say: LA_POMME.say, choices: [LA_POMME, LE_SOLEIL, LA_NEIGE], answer: 0, explain: '*at-tuffâḥatu*, la pomme. Deux shaddas : l’une fait taire le *lâm*, l’autre double le *fâʾ*.' },
        ],
      },
      reward: { text: 'Dix-huit mots sur dix-huit. La première phrase de la journée est la dernière que tu lis.', word: HAUT, after: 'Yûsuf regarde le dessin qui va avec. « Tu me dessines aussi quand je dors ? »' },
    },
  ],

  photos: {
    tab: 'Dessins',
    kicker: 'Dix-huit mots, six phrases',
    title: 'Les six dessins de la journée',
    text: ['Laylâ décroche les dessins et les aligne, du matin au soir. Yûsuf ouvre le pot de colle et prend une première bande.', '— Quand tu auras fini, dit-elle, regarde-toi bien.', '— Dans le miroir ?', '— Dans les dessins, d’abord.'],
    items: [
      { ...HAUT, image: 'soleilhaut', gloss: ['le soleil', 'dans', 'le ciel'], caption: 'Très haut, même. Et Yûsuf est encore sous la couette.' },
      { ...BOIT, image: 'grandverre', gloss: ['a bu', 'Yûsuf', 'du lait'], caption: 'Jusqu’à la dernière goutte. Enfin, presque.' },
      { ...MONTE, image: 'manege', gloss: ['est monté sur', 'Yûsuf', 'un éléphant'], caption: 'Karîm a son âne. Au manège, Yûsuf a choisi plus grand.' },
      { ...VOIT, image: 'papillonnez', gloss: ['a vu', 'Yûsuf', 'un papillon'], caption: 'Le papillon, lui, avait vu autre chose.' },
      { ...BELLE, image: 'portrait', gloss: ['la moustache', 'de Yûsuf', 'est belle'], caption: 'Celui-là, Laylâ l’a dessiné avec beaucoup de soin.' },
      { ...REMERCIE, image: 'boiteauxlettres', gloss: ['merci', 'ô', 'Karîm'], caption: 'Dessiné d’avance : l’enveloppe part demain matin.' },
    ],
    order: [3, 1, 5, 0, 2, 4],
    band: { title: 'Les phrases de Laylâ', open: 'elle est à toi. Son dessin l’attend, page « Dessins ».' },
    note: {
      title: 'Raconter une journée',
      points: [
        'D’abord ce qui s’est passé, puis celui qui l’a fait, puis le reste : شَرِبَ يُوسُفُ لَبَنًا. Même chose avec رَكِبَ et رَأَى.',
        'Ce qu’il a bu, vu, ou ce sur quoi il est monté finit en *-an* : لَبَنًا, فَرَاشَةً, فِيلًا. Après un ة, on n’ajoute pas d’alif.',
        'شَارِبُ يُوسُفَ, la moustache de Yûsuf. Tu attendais peut-être un *-in*, comme dans بَيْتُ كَرِيمٍ. Mais يُوسُفُ, comme يُونُسُ, n’a jamais de *n*. À cette place, il finit en « a ».',
        'الشَّمْسُ فِي السَّمَاءِ : les deux *lâm* se taisent, et le « î » de فِي se raccourcit. *Ash-shamsu fi s-samâʾi*.',
      ],
    },
    tell: { title: 'Raconte la journée', text: 'Cache les phrases. Raconte la journée de Yûsuf à voix haute, du matin au soir, et dis *thumma* chaque fois que tu passes au dessin suivant. Puis touche les dessins, pour vérifier.' },
    practice: {
      kind: 'choix',
      title: 'As-tu tout compris ?',
      intro: 'Relis la phrase, puis réponds.',
      rounds: [
        { ask: 'Qu’est-ce qui est dans le ciel ?', say: HAUT, choices: [LUNE, L_ETOILE, LE_SOLEIL], answer: 2, explain: '*ash-shamsu*, le soleil. Il s’est levé bien avant Yûsuf.' },
        { ask: 'Qu’a bu Yûsuf ?', say: BOIT, choices: [THE, LABAN, EAU], answer: 1, explain: '*labanan*, du lait. Épais, et très blanc.' },
        { ask: 'Sur quoi est-il monté ?', say: MONTE, choices: [ELEPHANT, ANE, CHAMEAU], answer: 0, explain: '*fîlan*, un éléphant. En bois, mais un éléphant quand même.' },
        { ask: 'Qu’a-t-il vu ?', say: VOIT, choices: [ABEILLE, PAPILLON, PIGEON], answer: 1, explain: '*farâshatan*, un papillon. Il ne l’a pas vu longtemps : il l’avait sur le nez.' },
        { ask: 'Qu’a-t-il gardé toute la journée, sans le savoir ?', choices: [VERRE, POMME, MOUSTACHE], answer: 2, hint: 'Regarde son visage, du deuxième dessin au dernier.', explain: '*shâribun*, une moustache. Toute blanche, depuis le petit déjeuner. Yûsuf court au miroir.' },
      ],
    },
  },

  writing: {
    title: 'Écrire « Yûsuf »',
    text: [
      'Yûsuf revient de la salle de bains, le visage propre et les oreilles rouges.',
      '— Toute la journée ! Et personne ne m’a rien dit !',
      '— C’était écrit, répond Laylâ. Il suffisait de savoir lire.',
      'Il regarde les dessins, l’un après l’autre. Puis il prend un crayon. « C’est ma journée. C’est moi qui signe. »',
    ],
    build: {
      word: YUSUF,
      steps: [
        { ink: 'يُو', letter: 'ي', syllable: 'uu', text: '*yû*. Une petite dent, qui prend la main du *wâw*. Lui ne la tend à personne : lève le crayon.' },
        { ink: 'يُوسُـ', letter: 'س', syllable: 'u', text: '*su*. On repart à côté : les trois petites vagues du *sîn*, et la main se tend.' },
        { ink: 'يُوسُفُ', letter: 'ف', syllable: 'u', text: '*fu*. Une petite tête ronde, et un long corps couché sur la ligne. Son nom est fini.' },
      ],
    },
    tip: 'Les points se posent à la fin, de droite à gauche. Dans يُوسُفُ, il y en a trois : deux sous la première dent, un au-dessus de la dernière lettre.',
    trace: [
      { ...YUSUF, bare: 'يوسف' },
      { ...SOLEIL, bare: 'شمس' },
      { ...ELEPHANT, bare: 'فيل' },
      { ...MERCI, bare: 'شكرا' },
    ],
    dictation: [SOLEIL, ELEPHANT, MOUSTACHE, BOIT],
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'Onze étoiles, le soleil et la lune',
    text: [
      'La nuit est tombée. Les six dessins sont dans l’enveloppe, et Yûsuf est dans son lit. Il réfléchit.',
      '— Le frère de Karîm a une sourate à son nom. Et moi ?',
      'Laylâ prend son Coran et l’ouvre à la douzième sourate. En haut de la page, il y a le nom qu’il vient d’écrire.',
    ],
    word: YUSUF,
    syllables: [
      { letter: 'ي', file: 'uu' },
      { letter: 'س', file: 'u' },
      { letter: 'ف', file: 'u' },
    ],
    meaning: ['*Yûsuf*, Joseph en français : un prophète, et le fils d’un prophète, Yaʿqûb, Jacob.', 'La sourate 12 porte son nom. Elle raconte son histoire d’un bout à l’autre, et tout commence par un rêve.'],
    verse: {
      ar: 'إِذْ قَالَ يُوسُفُ لِأَبِيهِ يَا أَبَتِ إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ رَأَيْتُهُمْ لِي سَاجِدِينَ',
      tr: 'idh qâla yûsufu li-abîhi yâ abati innî raʾaytu aḥada ʿashara kawkaban wa-sh-shamsa wa-l-qamara raʾaytuhum lî sâjidîna',
      fr: 'Quand Yûsuf dit à son père : Ô mon père, j’ai vu onze étoiles, et le soleil, et la lune. Je les ai vus prosternés devant moi.',
      source: 'Coran, sourate Yûsuf (12), verset 4',
      recited: '012-004',
    },
    around: [
      'C’est un long verset : seize mots. Deux lettres seulement sont encore pâles. Prends ton temps, un mot après l’autre.',
      'Cherche وَالشَّمْسَ وَالْقَمَرَ, « et le soleil, et la lune ». Ils sont côte à côte. Dans le premier, le *lâm* se tait ; dans le second, il parle : *wa-sh-shamsa wa-l-qamara*.',
      'رَأَيْتُ, « j’ai vu » : c’est رَأَى, avec un ت au bout pour dire « je ». Et كَوْكَبًا, « une étoile », est un autre mot que نَجْمٌ.',
      'Son père lui demande de ne pas raconter ce rêve à ses frères. À la fin de la sourate, le rêve se réalise. Entre les deux, il y a un puits, un long voyage et un roi. Tu liras tout cela un jour.',
      'Écoute ensuite le récitateur, le doigt sur la ligne. Après *wa-l-qamar*, « et la lune », il s’arrête. Puis il revient à *innî*, relit ce morceau, et va cette fois jusqu’au bout. Ce n’est pas une erreur : quand on s’arrête au milieu d’une phrase pour respirer, on reprend un peu plus haut, pour que le sens reste entier.',
      'À chaque arrêt, la dernière voyelle se tait : *wa-l-qamar*, puis *sâjidîn*, avec un « î » qui s’étire. Et le *n* de *kawkaban* se fond dans le *w* qui suit : on entend *kawkabaw-wa*.',
    ],
    othersText: 'Un verset entier, sans une seule lettre pâle. Le récitateur le finit sur *bi-ḥusbân*, avec un très long « â ». Puis trois morceaux que tu sais déjà lire. Lis d’abord, touche ensuite.',
    others: [
      { ...phrase('الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ', 'ash-shamsu wa-l-qamaru bi-ḥusbânin', 'Le soleil et la lune suivent un calcul précis.'), source: 'Coran, sourate ar-Raḥmân (55), verset 5', recited: '055-005' },
      { ...phrase('إِنْ شَاءَ اللَّهُ', 'in shâʾa llâhu', 'si Dieu le veut'), source: 'sourate Yûsuf (12), verset 99' },
      { ...phrase('لَبَنًا', 'labanan', 'du lait'), source: 'sourate an-Naḥl (16), verset 66' },
      { ...phrase('لِلشَّارِبِينَ', 'li-sh-shâribîna', 'pour ceux qui boivent'), source: 'sourate an-Naḥl (16), verset 66' },
    ],
    note: 'Les deux derniers mots sont dans le même verset, qui parle d’« un lait pur, agréable à ceux qui boivent ». Pour le lait, le Coran dit toujours لَبَن, jamais حَلِيب. Et إِنْ شَاءَ اللَّهُ, tu l’as sans doute déjà entendu : le français l’écrit « inch’Allah ».',
  },

  challenge: [
    { ask: 'Comment se lit cette syllabe ?', show: 'شُ', choices: [{ label: 'sha', say: { ar: 'شَ', tr: 'sha' } }, { label: 'shi', say: { ar: 'شِ', tr: 'shi' } }, { label: 'shu', say: { ar: 'شُ', tr: 'shu' } }], answer: 2, explain: 'شُ se lit « shu » : la petite boucle est au-dessus.' },
    { ask: 'Quel mot va avec l’image ?', image: 'papillon', choices: [son(ELEPHANT), son(PAPILLON), son(SOURIS)], answer: 1, explain: 'فَرَاشَةٌ : un papillon.' },
    { ask: 'Que veut dire ce mot ?', show: MERCI.ar, choices: [{ label: MERCI.fr, ...son(MERCI) }, { label: SUCRE.fr, ...son(SUCRE) }, { label: SOLEIL.fr, ...son(SOLEIL) }], answer: 0, explain: 'شُكْرًا : merci. Sans les trois points, سُكَّرٌ, c’est du sucre.' },
    { ask: 'Dans quel mot le lâm se tait-il ?', choices: [son(LA_LUNE), son(LA_MAISON), son(LE_SOLEIL)], answer: 2, explain: 'الشَّمْسُ : une shadda juste après le *lâm*, et il se tait.' },
    { ask: 'Quel mot va avec l’image ?', image: 'moustache', choices: [son(BOIRE), son(MOUSTACHE), son(NEZ)], answer: 1, explain: 'شَارِبٌ : une moustache. شَرِبَ, c’est « il a bu ».' },
    { ask: '« Dans la maison » : quelle case ?', choices: [son(DANS_LA_MAISON), son(VERS_LA_MAISON), son(LA_MAISON)], answer: 0, explain: 'فِي : dans. إِلَى, c’est « vers ».' },
    { ask: 'Au Caire, on t’apporte du lait. À Beyrouth, un yaourt. Quel mot as-tu dit ?', choices: [son(LAIT), son(THE), son(LABAN)], answer: 2, explain: 'لَبَنٌ change avec le pays. حَلِيبٌ, c’est toujours du lait.' },
    { ask: 'Que dit cette phrase ?', show: BELLE.ar, choices: [{ label: BOIT.fr, ...son(BOIT) }, { label: BELLE.fr, ...son(BELLE) }, { label: HAUT.fr, ...son(HAUT) }], answer: 1, explain: 'شَارِبُ يُوسُفَ : la moustache de Yûsuf. جَمِيلٌ : belle.' },
    { ask: 'Où est le soleil ?', show: HAUT.ar, choices: [{ label: LE_CIEL.fr, ...son(LE_CIEL) }, { label: LA_MAISON.fr, ...son(LA_MAISON) }, { label: ARBRE.fr, ...son(ARBRE) }], answer: 0, explain: 'فِي السَّمَاءِ : dans le ciel.' },
    { ask: 'Une sourate porte ce nom. De qui parle-t-elle ?', show: YUSUF.ar, choices: [{ label: YUNUS.fr, ...son(YUNUS) }, { label: LAYLA.fr, ...son(LAYLA) }, { label: YUSUF.fr, ...son(YUSUF) }], answer: 2, explain: 'يُوسُفُ : le prophète Yûsuf, Joseph en français.' },
  ],

  end: {
    count: 'Au premier jour, six mots sur dix-huit. Aujourd’hui, les dix-huit, et toute une journée à raconter. Tu sais :',
    title: 'Le septième dessin',
    text: ['Le lendemain matin, Yûsuf tient absolument à fermer l’enveloppe lui-même. Laylâ trouve ça louche. Elle la rouvre et compte les dessins. Il y en a sept.'],
    image: 'septieme',
    found: {
      phrase: phrase('شَرِبَتْ لَيْلَى لَبَنًا', 'sharibat laylâ labanan', 'Laylâ a bu du lait.'),
      after: [
        'Avec un petit ت au bout, c’est *elle* qui a bu. Yûsuf n’a rien oublié, ni la lettre, ni la moustache.',
        'Laylâ pourrait enlever la feuille. Elle la remet dans l’enveloppe, et va chercher un timbre.',
        'Dix jours plus tard, la réponse arrive de Médine : une carte pliée en quatre. On l’ouvre, et un jardin en papier se dresse d’un coup. Sur la grille, il y a une phrase.',
      ],
    },
    phrase: 'يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ',
    after: ['Tu en lis déjà la moitié. Il te manque deux lettres pour pousser la grille. Elles t’attendent derrière la porte 8.'],
  },

  lesson: [
    {
      title: 'Le lâm qui se tait',
      level: 2,
      blocks: [
        { type: 'p', text: 'الْ, c’est « le », « la » ou « l’ ». Devant la moitié des lettres, son *lâm* s’entend : الْقَمَرُ, *al-qamaru*. Devant l’autre moitié, il s’écrit mais ne se dit pas, et la lettre qui le suit se dit deux fois : الشَّمْسُ, *ash-shamsu*.' },
        { type: 'p', text: 'Voici celles que tu connais déjà.' },
        { type: 'ul', items: ['Le *lâm* se tait dans التَّمْرُ, الثَّلْجُ, الدُّبُّ, الرَّأْسُ, السَّمَاءُ, الشَّمْسُ, اللَّيْلُ et النَّجْمُ.', 'Le *lâm* parle dans الْأَسَدُ, الْبَيْتُ, الْجَمَلُ, الْحِمَارُ, الْخَيْمَةُ, الْفِيلُ, الْقَلَمُ, الْكِتَابُ, الْمَاءُ, الْهَوَاءُ, الْوَرْدَةُ et الْيَدُ.'] },
        { type: 'p', text: 'Six autres lettres font taire le *lâm*. Tu les rencontreras bientôt, et tu les reconnaîtras tout de suite à leur shadda.' },
      ],
    },
    {
      title: 'Deux mots pour le lait',
      level: 2,
      blocks: [
        { type: 'p', text: 'لَبَنٌ est le mot ancien : du lait, tout simplement. C’est le seul que le Coran emploie. حَلِيبٌ vient du verbe « traire » : c’est le lait que l’on vient de tirer. Les vieux dictionnaires arabes disent encore لَبَنٌ حَلِيبٌ, du lait tout juste trait.' },
        { type: 'p', text: 'Aujourd’hui, le sens dépend du pays.' },
        { type: 'ul', items: ['حَلِيبٌ : du lait, presque partout.', 'لَبَنٌ : du lait en Égypte, un yaourt au Liban et en Syrie, une boisson de lait fermenté en Arabie et au Maroc.'] },
        { type: 'p', text: 'Pour شَرِبَ يُوسُفُ لَبَنًا, ce livre écrit « Yûsuf a bu du lait » : c’est le premier sens du mot. À Médine, Karîm imaginera un grand verre de lait fermenté. Il aura raison aussi.' },
      ],
    },
    { title: 'Le shîn et le sîn', level: 2, blocks: [{ type: 'p', text: 'Les mêmes trois petites dents, la même longue queue. Le *sîn* n’a rien au-dessus : سُكَّرٌ, du sucre. Le *shîn* a trois points : شُكْرًا, merci. Dans شَمْسٌ, il y a les deux.' }] },
    {
      title: 'Le fâʾ et le qâf',
      level: 2,
      blocks: [
        { type: 'p', text: 'Au début et au milieu d’un mot, seuls les points les séparent.' },
        { type: 'ul', items: ['Un point : *fâʾ*, فَمٌ, une bouche.', 'Deux points : *qâf*, قَمَرٌ, une lune.'] },
        { type: 'p', text: 'Au bout du mot, le corps change aussi. Le *fâʾ* s’allonge sur la ligne, comme dans أَنْفٌ. Le *qâf* plonge en dessous.' },
        { type: 'p', text: 'Dans l’écriture traditionnelle du Maghreb, les points sont placés autrement : le *fâʾ* a le sien dessous, et le *qâf* n’en a qu’un, dessus. Si ton Coran vient de là-bas, regarde bien.' },
      ],
    },
    { title: 'Dans', level: 2, blocks: [{ type: 'p', text: 'فِي, dans. Le mot qui suit finit en « i », comme après مِنْ et إِلَى : الْبَيْتُ, la maison ; فِي الْبَيْتِ, dans la maison. Devant الْ, on ne tient pas le « î » : on glisse directement sur la lettre suivante.' }] },
    {
      title: 'La moustache de Yûsuf',
      level: 2,
      blocks: [
        { type: 'p', text: 'شَارِبُ يُوسُفَ : deux noms côte à côte, comme كِتَابُ بِلَالٍ, à la porte 3. Le premier perd son *n*. Le second finit d’habitude en *-in*. Mais يُوسُفُ, يُونُسُ et أَحْمَدُ n’ont jamais de *n* : à cette place, ils finissent en « a ».' },
        { type: 'p', text: 'Ensuite vient ce qu’on en dit : جَمِيلٌ. Et « est » ne s’écrit pas.' },
      ],
    },
    { title: 'Il a bu, elle a bu', level: 2, blocks: [{ type: 'p', text: 'شَرِبَ, il a bu. شَرِبَتْ, elle a bu. Il suffit d’un ت avec un petit rond, au bout du mot. Pareil pour رَكِبَتْ, elle est montée, et قَرَأَتْ, elle a lu.' }] },
    { title: 'Appeler quelqu’un', level: 2, blocks: [{ type: 'p', text: 'يَا, puis le prénom : يَا كَرِيمُ, يَا يُوسُفُ, يَا لَيْلَى. S’il avait un *n* à la fin, il le perd.' }] },
    { title: 'Une lettre, ou une lettre ?', level: 2, blocks: [{ type: 'p', text: 'En français, on écrit une lettre avec des lettres. L’arabe a deux mots : رِسَالَةٌ, celle que l’on poste, et حَرْفٌ, celle de l’alphabet. Tu viens d’apprendre le dernier حَرْف de يُوسُفُ.' }] },
  ],
} satisfies DoorStory
