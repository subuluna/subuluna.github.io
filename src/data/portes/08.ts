/**
 * Porte 8, « Le jardin en papier » : ز ط ع غ. La carte de Médine se dresse sur la table, et le jardin a l'air vide. Quatre amis de Karîm y jouent à cache-cache,
 * et chaque prénom commence par une lettre de la porte : apprendre la lettre, c'est trouver l'enfant. Le quatrième, personne ne le trouve.
 * L'âne joue aussi, dans les six dessins, et personne ne l'a invité.
 */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })

// Portes 1 à 7
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')
const DATTES = mot('dattes', 'تَمْرٌ', 'tamrun', 'des dattes')
const ANE = mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne')
const KARIM = mot('karim', 'كَرِيمٌ', 'karîmun', 'Karîm')
const CLOCHE = mot('cloche', 'جَرَسٌ', 'jarasun', 'une cloche')
const MONTAGNE = mot('montagne', 'جَبَلٌ', 'jabalun', 'une montagne')
const SUCRE = mot('sucre', 'سُكَّرٌ', 'sukkarun', 'du sucre')
const CHAMEAU = mot('chameau', 'جَمَلٌ', 'jamalun', 'un chameau')
const BAGUE = mot('bague', 'خَاتَمٌ', 'khâtamun', 'une bague')
const ECOLE = mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école')
const POULE = mot('poule', 'دَجَاجَةٌ', 'dajâjatun', 'une poule')
const PIGEON = mot('pigeon', 'حَمَامَةٌ', 'ḥamâmatun', 'un pigeon')
const MANGER = mot('amange', 'أَكَلَ', 'akala', 'il a mangé')
const ENFANT = mot('enfant', 'وَلَدٌ', 'waladun', 'un enfant')
const ROSE = mot('rose', 'وَرْدَةٌ', 'wardatun', 'une rose')
const NOIR = mot('noir', 'أَسْوَدُ', 'aswadu', 'noir')
const TENTE = mot('tente', 'خَيْمَةٌ', 'khaymatun', 'une tente')
const CHOUETTE = mot('chouette', 'بُومَةٌ', 'bûmatun', 'une chouette')
const PALMIER = mot('palmier', 'نَخْلَةٌ', 'nakhlatun', 'un palmier')
const ABEILLE = mot('abeille', 'نَحْلَةٌ', 'naḥlatun', 'une abeille')
const LANGUE = mot('langue', 'لِسَانٌ', 'lisânun', 'une langue')
const NEIGE = mot('neige', 'ثَلْجٌ', 'thaljun', 'de la neige')
const TAUREAU = mot('taureau', 'ثَوْرٌ', 'thawrun', 'un taureau')
const STYLO = mot('stylo', 'قَلَمٌ', 'qalamun', 'un stylo')
const FEUILLE = mot('feuille', 'وَرَقَةٌ', 'waraqatun', 'une feuille')
const RIVIERE = mot('riviere', 'نَهْرٌ', 'nahrun', 'une rivière')
const VOIR = mot('voir', 'رَأَى', 'raʾâ', 'il a vu')
const FROMAGE = mot('fromage', 'جُبْنٌ', 'jubnun', 'du fromage')
const ARBRE = mot('arbre', 'شَجَرَةٌ', 'shajaratun', 'un arbre')
const ABRICOTS = mot('abricots', 'مِشْمِشٌ', 'mishmishun', 'des abricots')
const BOIRE = mot('boire', 'شَرِبَ', 'shariba', 'il a bu')
const SOURIS = mot('souris', 'فَأْرٌ', 'faʾrun', 'une souris')
const PAPILLON = mot('papillon', 'فَرَاشَةٌ', 'farâshatun', 'un papillon')
const POMME = mot('pomme', 'تُفَّاحَةٌ', 'tuffâḥatun', 'une pomme')
const NEZ = mot('nez', 'أَنْفٌ', 'anfun', 'un nez')
const BOUCHE = mot('bouche', 'فَمٌ', 'famun', 'une bouche')
const DANS = phrase('فِي', 'fî', 'dans')
const LA_MAISON = phrase('الْبَيْتُ', 'al-baytu', 'la maison')
const LA_LUNE = phrase('الْقَمَرُ', 'al-qamaru', 'la lune')
const MERCI = phrase('شُكْرًا', 'shukran', 'merci')
const LIT = phrase('قَرَأَ يُونُسُ كِتَابًا', 'qaraʾa yûnusu kitâban', 'Yûnus a lu un livre.')
const BOIT = phrase('شَرِبَ يُوسُفُ لَبَنًا', 'shariba yûsufu labanan', 'Yûsuf a bu du lait.')

// Jamais montrés, mais faits des mêmes lettres
const JARDIN = mot('jardin', 'حَدِيقَةٌ', 'ḥadîqatun', 'un jardin')
const CLE = mot('cle', 'مِفْتَاحٌ', 'miftâḥun', 'une clé')
const FIGUES = mot('figues', 'تِينٌ', 'tînun', 'des figues')
const SOUS = phrase('تَحْتَ', 'taḥta', 'sous')
const DERRIERE = phrase('خَلْفَ', 'khalfa', 'derrière')
const OU = phrase('أَيْنَ', 'ayna', 'où ?')
const ANE_DERRIERE = phrase('الْحِمَارُ خَلْفَ الْبَيْتِ', 'al-ḥimâru khalfa l-bayti', 'L’âne est derrière la maison.')

// Zây
const FLEUR = mot('fleur', 'زَهْرَةٌ', 'zahratun', 'une fleur')
const BANANES = mot('bananes', 'مَوْزٌ', 'mawzun', 'des bananes')
const PAIN = mot('pain', 'خُبْزٌ', 'khubzun', 'du pain')
const OLIVES = mot('olives', 'زَيْتُونٌ', 'zaytûnun', 'des olives')
const CAROTTES = mot('carottes', 'جَزَرٌ', 'jazarun', 'des carottes')
const BLEU = mot('bleu', 'أَزْرَقُ', 'azraqu', 'bleu')
const HUILE = phrase('الزَّيْتُ', 'az-zaytu', 'l’huile')

// Ṭâʾ
const PETIT = mot('petit', 'طِفْلٌ', 'ṭiflun', 'un petit enfant')
const CHAT = mot('chat', 'قِطٌّ', 'qiṭṭun', 'un chat')
const CANARD = mot('canard', 'بَطَّةٌ', 'baṭṭatun', 'un canard')
const PASTEQUE = mot('pasteque', 'بِطِّيخٌ', 'biṭṭîkhun', 'de la pastèque')
const PLUIE = mot('pluie', 'مَطَرٌ', 'maṭarun', 'de la pluie')
const AVION = mot('avion', 'طَائِرَةٌ', 'ṭâʾiratun', 'un avion')
const PETITS = phrase('أَطْفَالٌ', 'aṭfâlun', 'des enfants')
const BOUE = phrase('طِينٌ', 'ṭînun', 'de la boue')

// ʿAyn
const OEIL = mot('oeil', 'عَيْنٌ', 'ʿaynun', 'un œil')
const NICHEE = mot('nichee', 'عُشٌّ', 'ʿushshun', 'un nid')
const RAISIN = mot('raisin', 'عِنَبٌ', 'ʿinabun', 'du raisin')
const MIEL = mot('miel', 'عَسَلٌ', 'ʿasalun', 'du miel')
const CONTENT = mot('content', 'سَعِيدٌ', 'saʿîdun', 'content')
const ENTENDRE = mot('entendre', 'سَمِعَ', 'samiʿa', 'il a entendu')
const SUR = phrase('عَلَى', 'ʿalâ', 'sur')
const AVEC = phrase('مَعَ', 'maʿa', 'avec')
const A_JOUE = phrase('لَعِبَ', 'laʿiba', 'il a joué')
const JOUE = phrase('يَلْعَبُ', 'yalʿabu', 'il joue')

// Ghayn
const CORBEAU = mot('corbeau', 'غُرَابٌ', 'ghurâbun', 'un corbeau')
const GAZELLE = mot('gazelle', 'غَزَالٌ', 'ghazâlun', 'une gazelle')
const NUAGE = mot('nuage', 'غَيْمَةٌ', 'ghaymatun', 'un nuage')
const FORET = mot('foret', 'غَابَةٌ', 'ghâbatun', 'une forêt')
const PARLER = mot('parler', 'لُغَةٌ', 'lughatun', 'une langue, que l’on parle')
const DISPARU = mot('disparu', 'غَابَ', 'ghâba', 'il a disparu')
const ARABE = phrase('اللُّغَةُ الْعَرَبِيَّةُ', 'al-lughatu l-ʿarabiyyatu', 'la langue arabe')

const JOUENT = phrase('يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ', 'yalʿabu l-aṭfâlu fi l-ḥadîqati', 'Les enfants jouent dans le jardin.')
const COMPTE = phrase('كَرِيمٌ يَعُدُّ', 'karîmun yaʿuddu', 'Karîm compte.')
const ZAYNAB = phrase('زَيْنَبُ خَلْفَ الزَّهْرَةِ', 'zaynabu khalfa z-zahrati', 'Zaynab est derrière la fleur.')
const TARIQ = phrase('طَارِقٌ يَأْكُلُ بِطِّيخًا', 'ṭâriqun yaʾkulu biṭṭîkhan', 'Ṭâriq mange de la pastèque.')
const AISHA = phrase('عَائِشَةُ عَلَى الشَّجَرَةِ', 'ʿâʾishatu ʿala sh-shajarati', 'ʿÂʾisha est dans l’arbre.')
const GHALIB = phrase('غَابَ غَالِبٌ', 'ghâba ghâlibun', 'Ghâlib a disparu.')

const JARDINS = phrase('حَدَائِقَ', 'ḥadâʾiqa', 'des jardins')

export default {
  cover: {
    image: 'papier',
    text: [
      'La carte est ouverte sur la table. Un jardin en papier s’y tient debout, avec un arbre, une grosse fleur, un petit mur et un nuage au bout d’un fil. Devant, il y a une grille verte, et une phrase écrite dessus. Il manque un coin à la grille. Quelqu’un l’a mangé.',
      'Yûsuf en fait le tour, le menton au ras de la table. « C’est très joli, dit-il. Mais c’est vide. »',
      'Laylâ passe la main sous la carte. Elle en sort une lettre pliée et cinq bandes de papier. Avec la phrase de la grille, cela fait six phrases.',
    ],
    letter: { text: 'Ce jardin n’est pas vide. Quatre amis de Karîm y jouent à cache-cache, et ses phrases disent où chercher. Je ne les ai pas collées à leur place, ce serait trop facile. J’ai trouvé trois enfants. Le quatrième, je le cherche encore.', from: 'Bilâl' },
    after: ['Yûsuf étale les bandes devant la grille. Il en lit des morceaux. Partout, les mêmes lettres pâles l’arrêtent, et il les compte sur ses doigts : quatre.', '« Quatre lettres, dit Laylâ. Et quatre enfants. À mon avis, ce n’est pas un hasard. »'],
    people: [
      { who: 'yusuf', name: 'Yûsuf', text: 'cherche vite, et partout à la fois.' },
      { who: 'layla', name: 'Laylâ', text: 'lit d’abord, et cherche ensuite.' },
      { who: 'karim', name: 'Karîm', text: 'compte, les yeux fermés. Il ne triche presque pas.' },
      { who: 'ane', name: 'L’âne', text: 'n’a pas été invité à jouer. Il aime beaucoup les jardins, surtout en papier.' },
    ],
    goals: ['lire ز, ط, ع et غ, partout dans un mot', 'dire où quelqu’un se cache : dans, sous, sur, derrière', 'demander « où ? »', 'parler d’un enfant, puis de plusieurs', 'lire le nom de la langue que tu apprends'],
    path: [
      { kicker: 'une nuit', phrase: LIT },
      { kicker: 'une journée', phrase: BOIT },
      { kicker: 'un jardin', phrase: JOUENT },
    ],
  },

  before: {
    title: 'Avant d’entrer',
    text: ['La grille est fermée. À côté, une petite clé en papier pend au bout d’un fil. Yûsuf tire dessus, mais elle est collée. « Elle est là pour faire joli, dit Laylâ. La vraie clé, c’est ce que tu sais déjà lire. »'],
    words: [ARBRE, ROSE, PAPILLON, ENFANT, MANGER, KARIM],
    fresh: { title: 'Trois mots en papier', text: 'Personne ne te les a montrés, mais tu connais toutes leurs lettres. Karîm les a découpés tous les trois.', words: [JARDIN, CLE, FIGUES] },
    notes: [
      {
        title: 'Les mots des cachettes',
        words: [
          { ...son(DANS), fr: DANS.fr },
          { ...son(SOUS), fr: SOUS.fr },
          { ...son(DERRIERE), fr: DERRIERE.fr },
          { ...son(OU), fr: OU.fr },
        ],
        points: [
          'فِي, dans. تَحْتَ, sous. خَلْفَ, derrière. Avec ces trois mots, on peut se cacher presque partout.',
          'Tu te souviens de فِي الْبَيْتِ, à la porte 7 ? Après « dans », la maison finissait en « i ». C’est pareil après les deux autres : خَلْفَ الْبَيْتِ, *khalfa l-bayti*, derrière la maison.',
          'Et pour demander « où ? », il y a أَيْنَ, *ayna*. أَيْنَ الْحِمَارُ, où est l’âne ?',
        ],
      },
    ],
    pair: {
      title: 'Où est l’âne ?',
      phrase: ANE_DERRIERE,
      text: 'D’abord celui que l’on cherche : الْحِمَارُ. Ensuite sa cachette : خَلْفَ الْبَيْتِ. Et comme toujours, « est » ne s’écrit pas. Deux phrases de Karîm sont faites comme celle-là. L’âne, lui, n’est dans aucune des six.',
    },
    practice: {
      kind: 'choix',
      title: 'Tu t’en souviens ?',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Qu’est-ce que c’est ?', say: CLE.say, choices: [STYLO, BAGUE, CLE], answer: 2, explain: '*miftâḥun*, une clé. Le phoque et son ballon au milieu, une jarre vide au bout.' },
        { ask: '« Sous » : quelle case ?', choices: [son(SOUS), son(DERRIERE)], answer: 0, hint: 'Le mot commence et finit par la même lettre.', explain: '*taḥta*, sous. خَلْفَ, c’est « derrière ».' },
        { ask: 'Et ici ?', say: FIGUES.say, choices: [DATTES, FIGUES, ABRICOTS], answer: 1, explain: '*tînun*, des figues. Le *yâʾ* allonge le « i ».' },
        { ask: 'Tu cherches quelqu’un. Quel mot dis-tu ?', choices: [son(DANS), son(MERCI), son(OU)], answer: 2, hint: 'Il commence par une *hamza*, sur son alif.', explain: '*ayna*, où ? Mets un prénom derrière, et ta question est prête.' },
        { ask: 'Lis, puis touche l’image.', say: JARDIN.say, choices: [JARDIN, FEUILLE, MONTAGNE], answer: 0, explain: '*ḥadîqatun*, un jardin. C’est le dernier mot de la grille.' },
      ],
    },
    start: 'Six mots sur dix-sept. Pour les onze autres, il te faut quatre lettres. Et derrière chacune, il y a quelqu’un.',
  },

  letters: [
    {
      letter: 'ز',
      title: 'Une abeille sur l’herbe',
      text: [
        'Yûsuf prend la première bande. Au milieu, il lit خَلْفَ. « Derrière ! Quelqu’un est derrière quelque chose. » Il ne sait ni qui, ni derrière quoi.',
        'Avant et après, c’est la même lettre pâle qui l’arrête. « On dirait un *râʾ*, dit-il. Avec une miette dessus. »',
        '« Ce n’est pas une miette, dit Laylâ. C’est une abeille. Quand elle se pose sur le *râʾ*, il ne roule plus : il fait *zzz*. »',
        'Yûsuf suit l’abeille du doigt. *Zzz.* Elle va tout droit vers la grosse fleur.',
      ],
      memo: { image: 'zigzag', text: 'Un brin d’herbe penché, une abeille au-dessus : le *zây* fait « z », comme « zigzag ».' },
      mouth: 'c’est le « z » de « zigzag ». Pose un doigt sur ton cou et dis *sss*, puis *zzz*. La bouche ne bouge pas, mais au second, ça vibre. Le *zây* est un *sîn* avec la voix.',
      hands: 'C’est un *râʾ* avec un point, et elle se tient comme lui. Elle prend la main de la lettre d’avant, jamais celle de la lettre d’après.',
      words: [FLEUR, BANANES, PAIN, OLIVES, CAROTTES, BLEU],
      notes: [
        {
          title: 'Trois couleurs, un seul moule',
          words: [
            { ...son(BLEU), fr: BLEU.fr },
            { ...son(NOIR), fr: NOIR.fr },
          ],
          points: ['أَزْرَقُ, bleu. أَسْوَدُ, noir. Et أَحْمَرُ, rouge. Un « a », deux lettres qui se suivent, un « a » encore : beaucoup de couleurs sortent de ce moule.', 'Aucune des trois ne prend de *n* au bout. Elles finissent comme يُوسُفُ.'],
        },
        {
          title: 'L’olive et l’huile',
          words: [
            { ...son(OLIVES), fr: OLIVES.fr },
            { ...son(HUILE), fr: HUILE.fr },
          ],
          points: ['Le *zây* est dans le camp du soleil. Devant lui, le *lâm* se tait : الزَّيْتُ, *az-zaytu*, l’huile.'],
          travel: 'l’espagnol a gardé الزَّيْتُ tout entier. L’huile s’y dit *aceite*, et comme en arabe, on n’y entend pas de *l*.',
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Avec ou sans abeille ?',
        intro: 'Un point au-dessus : *z*. Rien du tout : *r*.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: PAIN.say, choices: [FROMAGE, PAIN, SUCRE], answer: 1, explain: '*khubzun*, du pain. Il finit sur une abeille.' },
          { ask: '« Des carottes » : quelle case ?', choices: [son(CLOCHE), son(MONTAGNE), son(CAROTTES)], answer: 2, hint: 'Les trois commencent pareil. Cherche l’abeille au milieu.', explain: '*jazarun*, des carottes. جَرَسٌ, c’est une cloche, et جَبَلٌ, une montagne.' },
          { ask: 'Et ici ?', say: BANANES.say, choices: [BANANES, DATTES, POMME], answer: 0, explain: '*mawzun*, des bananes. Le *wâw* porte un petit rond, alors il se dit « w ».' },
          { ask: 'La mer, par beau temps : quelle couleur ?', choices: [son(NOIR), son(BLEU)], answer: 1, hint: 'Cherche l’abeille, juste après la première lettre.', explain: '*azraqu*, bleu. أَسْوَدُ, c’est noir.' },
          { ask: 'Lis, puis touche l’image.', say: FLEUR.say, choices: [PAPILLON, ABEILLE, FLEUR], answer: 2, explain: '*zahratun*, une fleur. C’est là que l’abeille s’est posée.' },
        ],
      },
      reward: { text: 'Deux mots de plus, et une première phrase entière. Derrière la fleur, quelqu’un pouffe.', word: ZAYNAB, after: 'Deux nattes dépassent, une de chaque côté. « Trouvée ! » dit Yûsuf. « Elle ne se cachait pas beaucoup », répond Laylâ.' },
    },

    {
      letter: 'ط',
      title: 'Un coup de tambour',
      text: [
        'Deuxième bande. Le mot du milieu est facile : يَأْكُلُ, il mange. « Il mange en pleine partie de cache-cache, dit Laylâ. Celui-là, on va l’entendre. »',
        'La lettre pâle est une boucle couchée, avec un bâton planté dessus. « Un tambour et sa baguette », dit Yûsuf. Il tape sur la table avec son crayon : *ta, ta, ta.*',
        '« Plus grave, dit Laylâ. C’est un gros tambour. » Elle creuse la langue et tape du plat de la main : *ṭa.*',
        'Ils se taisent pour écouter. Quelque part dans le jardin, ça croque.',
      ],
      memo: { image: 'tambour', text: 'Une boucle couchée, une baguette debout : le *ṭâʾ* est un tambour. Il fait « t », mais un gros « t », bien grave.' },
      mouth: 'pose le bout de la langue comme pour un « t », puis creuse-la et recule-la. Le son devient grave, et la voyelle aussi : c’est le « a » de « pâte », pas celui de « patte ». Avec nos lettres, on met un point dessous : *ṭ*.',
      hands: 'Elle donne la main des deux côtés, et elle garde toujours le même visage : la boucle et la baguette ne bougent pas. C’est l’une des plus faciles à reconnaître.',
      words: [PETIT, CHAT, CANARD, PASTEQUE, PLUIE, AVION],
      notes: [
        {
          title: 'Un enfant, des enfants',
          words: [
            { ...son(PETIT), fr: PETIT.fr },
            { ...son(PETITS), fr: PETITS.fr },
          ],
          points: [
            'En français, on ajoute un « s ». En arabe, le mot change souvent de l’intérieur : un أَ devant, un « â » avant la dernière lettre, et طِفْلٌ devient أَطْفَالٌ.',
            'Le même moule sert pour des mots que tu connais : قَلَمٌ, un stylo, أَقْلَامٌ, des stylos.',
            'Avec الْ, voilà الْأَطْفَالُ, *al-aṭfâlu*. C’est le deuxième mot de la grille.',
          ],
        },
        {
          title: 'Des figues, ou de la boue ?',
          words: [
            { ...son(FIGUES), fr: FIGUES.fr },
            { ...son(BOUE), fr: BOUE.fr },
          ],
          points: ['تِينٌ, des figues. طِينٌ, de la boue. Entre les deux, il n’y a que ta langue : à plat pour les figues, creusée pour la boue. Au dessert, articule.'],
          travel: 'dis *biṭṭîkh*, puis « pastèque ». C’est le même mot, après un long voyage.',
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Deux points, ou une baguette ?',
        intro: 'Deux points : un « t » clair. Une baguette : un « t » grave.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: CANARD.say, choices: [CANARD, POULE, PIGEON], answer: 0, explain: '*baṭṭatun*, un canard. La shadda fait durer le coup de tambour.' },
          { ask: '« Des figues » : quelle case ?', choices: [son(BOUE), son(FIGUES)], answer: 1, hint: 'Pas de baguette. Cherche deux points.', explain: '*tînun*, des figues. طِينٌ, c’est de la boue.' },
          { ask: 'Et ici ?', say: PLUIE.say, choices: [NEIGE, RIVIERE, PLUIE], answer: 2, explain: '*maṭarun*, de la pluie. Au milieu, elle tambourine.' },
          { ask: '« Des enfants », plusieurs : quelle case ?', choices: [son(PETITS), son(PETIT), son(ENFANT)], answer: 0, hint: 'Cherche le أَ devant, et le « â » qui dure.', explain: '*aṭfâlun*, des enfants. طِفْلٌ, il n’y en a qu’un.' },
          { ask: 'Lis, puis touche l’image.', say: CHAT.say, choices: [CHIEN, CHAT, SOURIS], answer: 1, explain: '*qiṭṭun*, un chat. Deux points au début, une baguette au bout.' },
        ],
      },
      reward: { text: 'Trois mots de plus, et un deuxième enfant. On le cherchait avec les yeux. Il fallait chercher avec les oreilles.', word: TARIQ, after: 'Yûsuf relit la grille. *… al-aṭfâlu fi l-ḥadîqati.* « Les enfants… dans le jardin. » Il ne manque plus que le premier mot.' },
    },

    {
      letter: 'ع',
      title: 'L’œuf a éclos',
      text: [
        'Pour pousser la grille, il ne manque plus qu’une lettre. Yûsuf la retrouve au début de deux mots, sur la bande où il lit الشَّجَرَةِ, « l’arbre ». Là, on la voit bien : elle a le bec grand ouvert.',
        '« Tu te souviens du nid de la porte 6, avec son œuf ? dit Laylâ. Il a éclos. »',
        '« Et qu’est-ce qu’il dit, l’oisillon ? » « Rien que tu saches déjà dire. Il a faim, et ça vient du milieu de la gorge : *ʿa !* »',
        'Yûsuf essaie. *A.* Non. *Ha.* Non plus. Il pose la main sur son cou et recommence, jusqu’à ce que quelque chose se serre. Dans la pièce d’à côté, quelqu’un demande : « Tu as mal quelque part ? »',
        'Sur la grille, la lettre est au milieu du mot. Ses deux voisines lui tiennent la main, et le bec s’est refermé.',
      ],
      memo: { image: 'oisillon', text: 'L’œuf du *nûn* a éclos. L’oisillon ouvre grand le bec et réclame, du milieu de la gorge : *ʿa !*' },
      mouth: 'le français n’a rien de pareil. Ouvre la bouche comme chez le médecin, dis « aaa », et serre un peu le milieu de la gorge, sans couper la voix. C’est l’endroit d’où souffle le *ḥâʾ*. Vas-y doucement : ça ne doit jamais faire mal. Avec nos lettres, on met un tout petit croissant en l’air : *ʿa*, *ʿi*, *ʿu*.',
      hands: 'Elle donne la main des deux côtés, et elle change de visage. Au début, le bec est grand ouvert. Au milieu, il se ferme, et il ne reste qu’une petite tête plate. Au bout du mot, une longue queue descend sous la ligne.',
      words: [OEIL, NICHEE, RAISIN, MIEL, CONTENT, ENTENDRE],
      notes: [
        {
          title: 'Sur, et avec',
          words: [
            { ...son(SUR), fr: SUR.fr },
            { ...son(AVEC), fr: AVEC.fr },
          ],
          points: [
            'عَلَى, sur. Devant الْ, son « â » se raccourcit, comme le « î » de فِي : *ʿala sh-shajarati*, d’un seul souffle.',
            'En français, on est *dans* l’arbre. En arabe, on est *sur* l’arbre : عَلَى الشَّجَرَةِ.',
            'مَعَ, avec. كَرِيمٌ مَعَ بِلَالٍ, Karîm est avec Bilâl. Garde ce petit mot pour la dernière page.',
          ],
        },
        {
          title: 'Il a joué, il joue',
          words: [
            { ...son(A_JOUE), fr: A_JOUE.fr },
            { ...son(JOUE), fr: JOUE.fr },
          ],
          points: ['لَعِبَ, il a joué. يَلْعَبُ, il joue. Tu connais ce chemin : c’est celui de شَرِبَ et يَشْرَبُ.', 'Sur la grille, ils sont toute une bande, et le verbe fait comme s’il n’y en avait qu’un : يَلْعَبُ الْأَطْفَالُ. Quand il passe devant, il ne les compte pas.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Bec ouvert, bec fermé',
        intro: 'Au début du mot, il crie. Au milieu, il se tasse entre ses deux voisines.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: RAISIN.say, choices: [FIGUES, RAISIN, OLIVES], answer: 1, explain: '*ʿinabun*, du raisin. Le bec, puis une petite dent, puis un *bâʾ* couché.' },
          { ask: '« Il joue », en ce moment : quelle case ?', choices: [son(JOUE), son(A_JOUE)], answer: 0, hint: 'Pour « il », en ce moment, un *yâʾ* devant.', explain: '*yalʿabu*, il joue. لَعِبَ, la partie est finie.' },
          { ask: 'Et ici ?', say: OEIL.say, choices: [NEZ, BOUCHE, OEIL], answer: 2, explain: '*ʿaynun*, un œil. C’est aussi le nom de la lettre.' },
          { ask: '« Avec » : quelle case ?', choices: [son(SUR), son(AVEC), son(DERRIERE)], answer: 1, hint: 'C’est le plus court des trois.', explain: '*maʿa*, avec. عَلَى, c’est « sur ».' },
          { ask: 'Lis, puis touche l’image.', say: ENTENDRE.say, choices: [ENTENDRE, VOIR, BOIRE], answer: 0, explain: '*samiʿa*, il a entendu. Le *ʿayn* est au bout, avec sa longue queue.' },
        ],
      },
      reward: { text: 'Quatre mots d’un coup, et trois phrases entières. La première est celle de la grille. Yûsuf la lit tout haut, et il pousse.', word: JOUENT, after: 'Derrière, Karîm compte, le nez contre le mur. Juste au-dessus de lui, une branche essaie de ne pas rire.' },
    },

    {
      letter: 'غ',
      title: 'Une goutte dans le bec',
      text: [
        'Il ne reste qu’une bande, et deux mots dessus. Les deux commencent par la même lettre pâle : l’oisillon, avec un point au-dessus du bec.',
        '« Il pleut, dit Laylâ. Une goutte lui est tombée dans la gorge. » « Et ça fait quel bruit ? » « Celui que tu fais en te rinçant la bouche. »',
        'Yûsuf renverse la tête et se gargarise, sans eau. *Ghhh.* Il s’arrête net. « Mais c’est notre *r* ! »',
        '« Presque, dit Laylâ. Tu le disais depuis toujours, et tu ne le savais pas. » Dans la pièce d’à côté, plus personne ne demande rien.',
      ],
      memo: { image: 'goutte', text: 'Une goutte tombe dans le bec ouvert, et l’oisillon se gargarise : le *ghayn* est presque le « r » de « rue ».' },
      mouth: 'c’est presque le « r » du français, celui de « rue », un peu plus frotté. Avec nos lettres, on écrit *gh*, mais il n’y a aucun « g » dedans. Ne le confonds pas avec le *râʾ*, qui roule sur le bout de la langue.',
      hands: 'Elle se tient exactement comme le *ʿayn* : le bec ouvert au début, la petite tête plate au milieu, la longue queue au bout. Seul le point les sépare.',
      words: [CORBEAU, GAZELLE, NUAGE, FORET, PARLER, DISPARU],
      notes: [
        {
          title: 'Ne plus être là',
          words: [
            { ...son(DISPARU), fr: DISPARU.fr },
            { ...son(FORET), fr: FORET.fr },
          ],
          points: [
            'غَابَ, il a disparu, il n’est plus là. On le dit d’un ami, d’un élève absent, et même du soleil, le soir.',
            'Une forêt cache tous ceux qui y entrent. De vieux dictionnaires arabes expliquent ainsi le mot غَابَةٌ.',
            'Et غَالِبٌ, c’est « celui qui gagne ». À cache-cache, c’est un prénom qui promet.',
          ],
          travel: 'غَزَالٌ est devenu « gazelle ». Il a à peine changé en route.',
        },
        {
          title: 'Le nom de ce que tu lis',
          words: [
            { ...son(PARLER), fr: PARLER.fr },
            { ...son(ARABE), fr: ARABE.fr },
          ],
          points: ['لِسَانٌ, c’est la langue que tu as dans la bouche. لُغَةٌ, c’est celle que tu parles.', 'اللُّغَةُ الْعَرَبِيَّةُ, la langue arabe. Depuis la porte 1, tu apprends à la lire sans pouvoir lire son nom. Il fallait un *ghayn* et un *ʿayn*. Les voilà.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Avec ou sans goutte ?',
        intro: 'Un point au-dessus du bec : *gha*. Aucun point : *ʿa*.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: GAZELLE.say, choices: [GAZELLE, CHAMEAU, TAUREAU], answer: 0, explain: '*ghazâlun*, une gazelle. Une goutte sur le bec, puis une abeille sur l’herbe.' },
          { ask: '« Un nuage » : quelle case ?', choices: [son(TENTE), son(NUAGE)], answer: 1, hint: 'L’un commence par une jarre, l’autre par un bec. Il te faut le bec.', explain: '*ghaymatun*, un nuage. خَيْمَةٌ, c’est une tente. Quand il pleut, mieux vaut choisir la seconde.' },
          { ask: 'Et ici ?', say: CORBEAU.say, choices: [CHOUETTE, PIGEON, CORBEAU], answer: 2, explain: '*ghurâbun*, un corbeau. Dis-le lentement, on croirait l’entendre.' },
          { ask: 'La langue que l’on parle : quelle case ?', choices: [son(LANGUE), son(PARLER)], answer: 1, hint: 'Cherche le *ghayn*, au milieu.', explain: '*lughatun*. لِسَانٌ, c’est celle que tu peux tirer.' },
          { ask: 'Lis, puis touche l’image.', say: FORET.say, choices: [FORET, PALMIER, TENTE], answer: 0, explain: '*ghâbatun*, une forêt. Sans le ة, غَابَ, c’est « il a disparu ».' },
        ],
      },
      reward: { text: 'Dix-sept mots sur dix-sept. Yûsuf regarde derrière le petit mur. Il n’y a personne, juste une casquette.', word: GHALIB, after: '« Il a gagné, alors ? » demande Yûsuf. « Je ne sais pas, dit Laylâ. C’est écrit qu’il n’est plus là. Pas qu’il est bien caché. »' },
    },
  ],

  photos: {
    tab: 'Dessins',
    kicker: 'Dix-sept mots, six phrases',
    title: 'Cache-cache',
    text: [
      'Laylâ compte sur ses doigts. « Zaynab, Ṭâriq, ʿÂʾisha, Ghâlib. Une lettre nouvelle, un prénom. Je savais bien que ce n’était pas un hasard. »',
      'Elle déplie la carte jusqu’au bout. Au fond des plis, Karîm a fait six petits dessins. « Colle chaque phrase sous le sien, dit-elle à Yûsuf. Et ouvre l’œil. »',
      '« Lequel ? » « Les deux. J’ai l’impression que quelqu’un nous regarde. »',
    ],
    items: [
      { ...JOUENT, image: 'tousdehors', gloss: ['jouent', 'les enfants', 'dans', 'le jardin'], caption: 'Tout le monde est là. Ça ne va pas durer.' },
      { ...COMPTE, image: 'karimcompte', gloss: ['Karîm', 'compte'], caption: 'Un, deux, trois, dix, vingt. Karîm est pressé.' },
      { ...ZAYNAB, image: 'deuxnattes', gloss: ['Zaynab', 'derrière', 'la fleur'], caption: 'Elle a pris la plus grosse fleur du jardin. Ce n’est pas assez.' },
      { ...TARIQ, image: 'pepins', gloss: ['Ṭâriq', 'mange', 'de la pastèque'], caption: 'On l’a retrouvé en suivant les pépins.' },
      { ...AISHA, image: 'branche', gloss: ['ʿÂʾisha', 'sur', 'l’arbre'], caption: 'Personne ne pense jamais à lever la tête.' },
      { ...GHALIB, image: 'casquette', gloss: ['a disparu', 'Ghâlib'], caption: 'Sa casquette est là. Lui, non.' },
    ],
    order: [2, 0, 4, 1, 5, 3],
    band: { title: 'Les phrases de Karîm', open: 'elle est à toi. Son dessin l’attend, page « Dessins ».' },
    note: {
      title: 'Qui, où, et quoi',
      points: [
        'Tu peux commencer par celui dont tu parles : كَرِيمٌ يَعُدُّ, Karîm compte. Ou par ce qui se passe : يَلْعَبُ الْأَطْفَالُ, غَابَ غَالِبٌ. Les deux se disent.',
        'يَلْعَبُ, يَأْكُلُ, يَعُدُّ : avec يَـ devant, c’est « il », et c’est maintenant. غَابَ n’en a pas : c’est déjà arrivé.',
        'زَيْنَبُ et عَائِشَةُ n’ont pas de *n* au bout. طَارِقٌ et غَالِبٌ en ont un. Un prénom de fille n’en prend presque jamais.',
      ],
      travel: 'il y a un طَارِقٌ caché dans « Gibraltar ». Ce gros rocher, à la pointe de l’Espagne, s’appelle جَبَلُ طَارِقٍ, la montagne de Ṭâriq.',
    },
    tell: { title: 'Raconte la partie', text: 'Cache les phrases. Raconte la partie à voix haute : qui joue, qui compte, qui se cache, et où. Puis touche les dessins, pour vérifier.' },
    practice: {
      kind: 'choix',
      title: 'As-tu tout compris ?',
      intro: 'Relis la phrase, puis réponds.',
      rounds: [
        { ask: 'Où jouent les enfants ?', say: JOUENT, choices: [JARDIN, FORET, ECOLE], answer: 0, explain: '*fi l-ḥadîqati*, dans le jardin. C’était écrit sur la grille.' },
        { ask: 'Derrière quoi est Zaynab ?', say: ZAYNAB, choices: [ARBRE, FLEUR, NUAGE], answer: 1, explain: '*khalfa z-zahrati*, derrière la fleur. Le *lâm* se tait devant le *zây*.' },
        { ask: 'Que mange Ṭâriq ?', say: TARIQ, choices: [RAISIN, PAIN, PASTEQUE], answer: 2, explain: '*biṭṭîkhan*, de la pastèque. Il en a mis partout.' },
        { ask: 'Où est ʿÂʾisha ?', say: AISHA, choices: [ARBRE, FLEUR, TENTE], answer: 0, explain: '*ʿala sh-shajarati*, dans l’arbre. Mot à mot : sur l’arbre.' },
        { ask: 'Quelqu’un d’autre se cache dans les six dessins. Qui ?', choices: [CHAT, CORBEAU, ANE], answer: 2, hint: 'Cherche deux oreilles qui dépassent.', explain: '*ḥimârun*, l’âne ! Personne ne l’avait invité, et personne ne l’a trouvé.' },
      ],
    },
  },

  writing: {
    title: 'Écrire « ʿinab »',
    text: [
      'Au pied de la grille, Karîm a collé une grosse chose violette et ronde, avec une queue.',
      '« Un nuage », dit Yûsuf. « Du raisin, dit Laylâ. Les nuages n’ont pas de queue. »',
      'Elle découpe une étiquette et lui tend le crayon. « Écris-le dessus. Sinon, quelqu’un va attendre la pluie. »',
    ],
    build: {
      word: RAISIN,
      steps: [
        { ink: 'عِـ', letter: 'ع', syllable: 'i', text: '*ʿi*. D’abord le bec, grand ouvert. Puis un trait court, et la main se tend.' },
        { ink: 'عِنَـ', letter: 'ن', syllable: 'a', text: '*na*. Une petite dent, rien de plus. Son point attendra.' },
        { ink: 'عِنَبٌ', letter: 'ب', syllable: 'un', text: '*bun*. Un long corps couché sur la ligne. C’est la dernière lettre, elle peut s’étaler.' },
      ],
    },
    tip: 'Les points se posent à la fin : un au-dessus de la petite dent, un sous le long corps. Et surtout aucun sur le bec. Avec un point, ce ne serait plus un *ʿayn*, mais un *ghayn*.',
    trace: [
      { ...RAISIN, bare: 'عنب' },
      { ...FLEUR, bare: 'زهرة' },
      { ...PETIT, bare: 'طفل' },
      { ...GAZELLE, bare: 'غزال' },
    ],
    dictation: [PLUIE, PAIN, MIEL, GHALIB],
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'Des jardins touffus',
    text: [
      'Le soir, Yûsuf pose le jardin en papier au bord de l’étagère. La lampe l’éclaire par-dessous, et son ombre monte jusqu’au plafond.',
      '« Il y a des jardins, dans le Coran ? » demande-t-il. « Beaucoup », dit Laylâ.',
      'Elle prend le sien et l’ouvre à la sourate 80, عَبَسَ, *ʿAbasa*. Son doigt descend, puis s’arrête sous un mot. Yûsuf reconnaît celui de la grille.',
    ],
    word: JARDINS,
    syllables: [
      { letter: 'ح', file: 'a' },
      { letter: 'د', file: 'aa' },
      { letter: 'ء', file: 'i' },
      { letter: 'ق', file: 'a' },
    ],
    meaning: [
      '*Ḥadâʾiqa*, des jardins. C’est حَدِيقَةٌ, quand il y en a plusieurs. Le mot a changé de l’intérieur, comme طِفْلٌ et أَطْفَالٌ.',
      'Dans ce passage, Dieu invite l’homme à regarder ce qu’il mange. L’eau est tombée, la terre s’est ouverte, et tout a poussé : le grain, la vigne, l’olivier, le palmier.',
    ],
    verse: {
      ar: 'وَحَدَائِقَ غُلْبًا',
      tr: 'wa-ḥadâʾiqa ghulban',
      fr: 'et des jardins touffus',
      source: 'Coran, sourate ʿAbasa (80), verset 30',
      recited: '080-030',
    },
    around: [
      'Un verset entier, en deux mots, et pas une seule lettre pâle.',
      'غُلْبًا se dit de jardins aux arbres épais, si serrés que leurs branches se mêlent. Regarde bien ses lettres : غ, ل, ب. Ce sont aussi celles de غَالِبٌ, dans le même ordre.',
      'Écoute ensuite le récitateur. Le « â » de حَدَائِقَ s’étire longtemps, parce qu’une *hamza* le suit. À la fin, il s’arrête, et le *n* de غُلْبًا s’en va : on entend *ghulbâ*.',
    ],
    othersText: 'Voici le verset d’avant, puis les deux d’après. Avec celui de la page, cela fait quatre versets d’affilée que tu lis sans aide. Le dernier vient d’une autre sourate, et il parle de la langue que tu apprends. Lis d’abord, touche ensuite. Tu entendras le *n* se fondre dans la lettre qui suit : *zaytûnaw-wa*, *matâʿal-lakum*, *ʿarabiyyim-mubîn*.',
    others: [
      { ...phrase('وَزَيْتُونًا وَنَخْلًا', 'wa-zaytûnan wa-nakhlan', 'et des oliviers, et des palmiers'), source: 'Coran, sourate ʿAbasa (80), verset 29', recited: '080-029' },
      { ...phrase('وَفَاكِهَةً وَأَبًّا', 'wa-fâkihatan wa-abban', 'et des fruits, et de l’herbage'), source: 'Coran, sourate ʿAbasa (80), verset 31', recited: '080-031' },
      { ...phrase('مَتَاعًا لَكُمْ وَلِأَنْعَامِكُمْ', 'matâʿan lakum wa-li-anʿâmikum', 'pour votre usage, et celui de vos troupeaux'), source: 'Coran, sourate ʿAbasa (80), verset 32', recited: '080-032' },
      { ...phrase('بِلِسَانٍ عَرَبِيٍّ مُبِينٍ', 'bi-lisânin ʿarabiyyin mubînin', 'en une langue arabe claire'), source: 'Coran, sourate ash-Shuʿarâʾ (26), verset 195', recited: '026-195' },
    ],
    note: 'أَبًّا, avec sa shadda, n’est pas أَبٌ, un père : c’est l’herbe que broutent les bêtes. Les أَنْعَامٌ, ce sont les chameaux, les vaches, les moutons et les chèvres. Et pour dire « langue », le Coran emploie toujours لِسَانٌ, jamais لُغَةٌ.',
  },

  challenge: [
    { ask: 'Comment se lit cette syllabe ?', show: 'طُ', choices: [{ label: 'ṭu', say: { ar: 'طُ', tr: 'ṭu' } }, { label: 'ṭi', say: { ar: 'طِ', tr: 'ṭi' } }, { label: 'ṭa', say: { ar: 'طَ', tr: 'ṭa' } }], answer: 0, explain: 'طُ se lit « ṭu » : la petite boucle est au-dessus.' },
    { ask: 'Quel mot va avec l’image ?', image: 'oeil', choices: [son(NEZ), son(OEIL), son(LANGUE)], answer: 1, explain: 'عَيْنٌ : un œil. C’est aussi le nom de la lettre ع.' },
    { ask: 'Que veut dire ce mot ?', show: BOUE.ar, choices: [{ label: FIGUES.fr, ...son(FIGUES) }, { label: RAISIN.fr, ...son(RAISIN) }, { label: BOUE.fr, ...son(BOUE) }], answer: 2, explain: 'طِينٌ : de la boue. Avec deux points, تِينٌ, ce sont des figues.' },
    { ask: 'Dans quel mot le lâm se tait-il ?', choices: [son(HUILE), son(LA_LUNE), son(LA_MAISON)], answer: 0, explain: 'الزَّيْتُ : l’huile. Le *zây* est dans le camp du soleil.' },
    { ask: 'Quel mot va avec l’image ?', image: 'nuage', choices: [son(TENTE), son(FORET), son(NUAGE)], answer: 2, explain: 'غَيْمَةٌ : un nuage. خَيْمَةٌ, c’est une tente.' },
    { ask: '« Sur » : quelle case ?', choices: [son(SOUS), son(SUR), son(DANS)], answer: 1, explain: 'عَلَى : sur. تَحْتَ, c’est « sous ».' },
    { ask: '« Des enfants », plusieurs : quelle case ?', choices: [son(PETITS), son(ENFANT), son(PETIT)], answer: 0, explain: 'أَطْفَالٌ : des enfants. Un أَ devant, et un « â » qui dure.' },
    { ask: 'Que dit cette phrase ?', show: ZAYNAB.ar, choices: [{ label: GHALIB.fr, ...son(GHALIB) }, { label: AISHA.fr, ...son(AISHA) }, { label: ZAYNAB.fr, ...son(ZAYNAB) }], answer: 2, explain: 'خَلْفَ الزَّهْرَةِ : derrière la fleur.' },
    { ask: 'Que mange Ṭâriq ?', show: TARIQ.ar, choices: [{ label: PAIN.fr, ...son(PAIN) }, { label: PASTEQUE.fr, ...son(PASTEQUE) }, { label: BANANES.fr, ...son(BANANES) }], answer: 1, explain: 'بِطِّيخًا : de la pastèque.' },
    { ask: 'Un mot du Coran. Que veut-il dire ?', show: JARDINS.ar, choices: [{ label: JARDINS.fr, ...son(JARDINS) }, { label: JARDIN.fr, ...son(JARDIN) }, { label: OLIVES.fr, ...son(OLIVES) }], answer: 0, explain: 'حَدَائِقَ : des jardins. حَدِيقَةٌ, il n’y en a qu’un.' },
  ],

  end: {
    count: 'Au premier jour, six mots sur dix-sept. Aujourd’hui, les dix-sept, une grille ouverte, et trois enfants retrouvés. Tu sais :',
    title: 'Des pas dans l’herbe',
    text: ['Le lendemain, Yûsuf cherche encore. Il passe le doigt derrière le petit mur, là où il y a la casquette. Dans l’herbe en papier, il sent de petits creux. Ce sont des pas. Des petits, et juste à côté, des grands.'],
    image: 'pas',
    found: {
      phrase: phrase('أَيْنَ غَالِبٌ', 'ayna ghâlibun', 'Où est Ghâlib ?'),
      after: [
        'Karîm l’a écrit tout au bord, au crayon. Lui aussi, il l’a cherché partout.',
        'Les pas passent sous la grille, là où il manque un coin, et font le tour de la carte. Yûsuf la retourne. Derrière, tout en bas, Karîm a écrit la réponse.',
      ],
    },
    phrase: 'ذَهَبَ صَدِيقِي مَعَ أَخِي',
    after: ['Tu en lis déjà la fin : « avec mon frère ». Le frère de Karîm, c’est Yûnus, et tu connais même sa cabane. Mais le début cache encore deux lettres. Elles t’attendent derrière la porte 9.'],
  },

  lesson: [
    {
      title: 'Le ʿayn et le ghayn',
      level: 2,
      blocks: [
        { type: 'p', text: 'Ce sont deux jumeaux. Un point les sépare : ع n’en a pas, غ en a un.' },
        { type: 'ul', items: ['Au début du mot, le bec est ouvert : عَيْنٌ, un œil, غَابَةٌ, une forêt.', 'Au milieu, il ne reste qu’une petite tête plate : سَعِيدٌ, content, لُغَةٌ, une langue.', 'Au bout, une longue queue descend : سَمِعَ, il a entendu.'] },
        { type: 'p', text: 'Le *ʿayn* se serre au milieu de la gorge, là où souffle le *ḥâʾ*. Le *ghayn* frotte plus haut, là où gratte le *khâʾ*. Pour les deux, la voix ne s’arrête pas.' },
        { type: 'p', text: 'Avec nos lettres, le *ʿayn* est un petit croissant ouvert vers la droite, *ʿa*. La *hamza* a le même, ouvert vers la gauche, *ʾa*. Dans *ʿÂʾisha*, il y a les deux.' },
        { type: 'p', text: 'عَيْنٌ est aussi un mot. C’est un œil, et c’est une source, là où l’eau sort de la terre.' },
      ],
    },
    {
      title: 'Un « t » clair, un « t » grave',
      level: 2,
      blocks: [
        { type: 'p', text: 'Pour le ت, la langue est à plat. Pour le ط, elle se creuse, et la voyelle d’à côté devient grave elle aussi. C’est souvent à la voyelle qu’on les distingue : تِينٌ, des figues, طِينٌ, de la boue.' },
        { type: 'p', text: 'Sept lettres sont graves ainsi, toujours. Tu en connais déjà quatre : خ, ق, ط et غ. Les trois autres sont derrière la porte 9.' },
      ],
    },
    {
      title: 'Le soleil et la lune, presque au complet',
      level: 2,
      blocks: [
        { type: 'p', text: 'Tu connais maintenant les quatorze lettres de la lune, celles devant qui le *lâm* parle. Les deux dernières sont là : الْعَيْنُ, l’œil, et الْغَابَةُ, la forêt.' },
        { type: 'p', text: 'Du côté du soleil, deux de plus : الزَّهْرَةُ, la fleur, et الطِّفْلُ, le petit enfant. Tu en as dix sur quatorze. Il ne te reste que quatre lettres à apprendre, et toutes les quatre sont de ce côté-là.' },
      ],
    },
    {
      title: 'Un enfant, des enfants',
      level: 2,
      blocks: [
        { type: 'p', text: 'Beaucoup de mots arabes n’ajoutent rien au bout quand il y en a plusieurs : c’est l’intérieur qui change. Voici un moule qui revient souvent.' },
        { type: 'ul', items: ['طِفْلٌ, أَطْفَالٌ : un petit enfant, des enfants.', 'وَلَدٌ, أَوْلَادٌ : un enfant, des enfants.', 'قَلَمٌ, أَقْلَامٌ : un stylo, des stylos.'] },
        { type: 'p', text: 'Il y a d’autres moules, comme حَدِيقَةٌ, حَدَائِقُ. On ne les devine pas toujours. Le plus simple est d’apprendre les deux mots ensemble.' },
      ],
    },
    {
      title: 'Quand le verbe passe devant',
      level: 2,
      blocks: [
        { type: 'p', text: 'يَلْعَبُ, il joue. يَلْعَبُ الْأَطْفَالُ, les enfants jouent. Placé devant, le verbe reste comme pour une seule personne, même s’ils sont dix.' },
        { type: 'p', text: 'Si l’on commence par les enfants, il s’accorde : الْأَطْفَالُ يَلْعَبُونَ. Tu le retrouveras plus tard.' },
      ],
    },
    {
      title: 'Les mots des cachettes',
      level: 2,
      blocks: [
        { type: 'ul', items: ['فِي, dans : فِي الْحَدِيقَةِ, dans le jardin.', 'تَحْتَ, sous : تَحْتَ الشَّجَرَةِ, sous l’arbre.', 'خَلْفَ, derrière : خَلْفَ الزَّهْرَةِ, derrière la fleur.', 'أَمَامَ, devant : أَمَامَ الْبَيْتِ, devant la maison.', 'عَلَى, sur : عَلَى الشَّجَرَةِ, dans l’arbre.', 'مَعَ, avec : مَعَ الْأَطْفَالِ, avec les enfants.'] },
        { type: 'p', text: 'Après eux, le mot finit en « i », ou en *-in* s’il n’a pas الْ : مَعَ طِفْلٍ, avec un petit enfant.' },
        { type: 'p', text: 'Et pour demander où : أَيْنَ, puis celui que l’on cherche. أَيْنَ كَرِيمٌ, où est Karîm ?' },
      ],
    },
    {
      title: 'Les prénoms et leur n',
      level: 2,
      blocks: [
        { type: 'p', text: 'كَرِيمٌ, طَارِقٌ et غَالِبٌ ont un *n* au bout. زَيْنَبُ et عَائِشَةُ n’en ont pas, comme يُوسُفُ, يُونُسُ et أَحْمَدُ. C’est le cas de presque tous les prénoms de filles, et de quelques prénoms d’hommes.' },
        { type: 'p', text: 'عَائِشَةُ, *ʿâʾishatu* : en français, on écrit souvent « Aïcha ».' },
      ],
    },
    {
      title: 'Ṭâriq, celui qui frappe',
      level: 2,
      blocks: [
        { type: 'p', text: 'طَارِقٌ, c’est « celui qui frappe » à la porte, et surtout celui qui arrive la nuit. Une sourate s’appelle ainsi, la 86. Là, c’est une étoile. En voici le premier verset, sans une seule lettre pâle : وَالسَّمَاءِ وَالطَّارِقِ, « Par le ciel, et par celui qui vient la nuit ».' },
        { type: 'p', text: 'C’est aussi le prénom de Ṭâriq ibn Ziyâd, qui passa la mer vers l’Espagne en 711. La montagne où l’on raconte qu’il aborda porte son nom : جَبَلُ طَارِقٍ, Gibraltar.' },
      ],
    },
    { title: 'Deux langues', level: 2, blocks: [{ type: 'p', text: 'لِسَانٌ est la langue que l’on a dans la bouche. Dans le Coran, c’est aussi celle que l’on parle : بِلِسَانٍ عَرَبِيٍّ مُبِينٍ, en une langue arabe claire. Aujourd’hui, pour celle que l’on parle, on dit surtout لُغَةٌ : اللُّغَةُ الْعَرَبِيَّةُ, la langue arabe.' }] },
  ],
} satisfies DoorStory
