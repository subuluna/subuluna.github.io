/**
 * Porte 12, « La dictée » : aucune lettre nouvelle, mais le chemin inverse. Jusqu'ici on lisait et on copiait ; ici, on entend et on écrit.
 * Presque tout s'écrit comme on l'entend, sauf en quatre endroits, un par page : ة ou ت, ى ou ي, la chaise de la hamza, le « n » du tanwîn.
 * Deux d'entre eux ont la même clé, celle d'Ibn al-Ḥâjib dans al-Shâfiya : un mot s'écrit comme si on s'arrêtait dessus.
 * Bilâl dicte au téléphone l'histoire de son carnet tombé dans un puits. Les cinq phrases ne se montrent qu'une fois écrites, avec le dessin de Laylâ.
 */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })
const dit = (ar: string, tr: string): Glyph => ({ ar, tr })
const texte = ({ ar, tr, fr }: DoorPhrase): DoorPhrase => ({ ar, tr, fr })

// Portes 3 à 11
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const LECON = mot('lecon', 'دَرْسٌ', 'darsun', 'une leçon')
const COURRIER = mot('courrier', 'رِسَالَةٌ', 'risâlatun', 'une lettre')
const VELO = mot('velo', 'دَرَّاجَةٌ', 'darrâjatun', 'un vélo')
const CHAT = mot('chat', 'قِطٌّ', 'qiṭṭun', 'un chat')
const STYLO = mot('stylo', 'قَلَمٌ', 'qalamun', 'un stylo')
const CLOCHE = mot('cloche', 'جَرَسٌ', 'jarasun', 'une cloche')
const ANE = mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne')
const ROSE = mot('rose', 'وَرْدَةٌ', 'wardatun', 'une rose')
const HISTOIRE = mot('histoire', 'قِصَّةٌ', 'qiṣṣatun', 'une histoire')
const ECRIRE = mot('ecrire', 'كَتَبَ', 'kataba', 'il a écrit')
const MONTER = mot('monter', 'رَكِبَ', 'rakiba', 'il est monté')
const ENTENDRE = mot('entendre', 'سَمِعَ', 'samiʿa', 'il a entendu')
const L_ANE = phrase('الْحِمَارُ', 'al-ḥimâru', 'l’âne')
const ET_L_ANE = phrase('وَالْحِمَارُ', 'wa-l-ḥimâru', 'et l’âne')
const UNE_LECON = phrase('كَتَبَ بِلَالٌ دَرْسًا', 'kataba bilâlun darsan', 'Bilâl a écrit une leçon.')
const RETOUR = phrase('رَجَعَ الْأَطْفَالُ فِي ضَوْءِ الْقَمَرِ', 'rajaʿa l-aṭfâlu fî ḍawʾi l-qamari', 'Les enfants sont rentrés au clair de lune.')
const TITRE = phrase('صَفْحَتِي الْأُولَى', 'ṣafḥati l-ûlâ', 'Ma première page')
/** Le mot de Bilâl : il fermait la porte 11, il ouvre celle-ci. */
const ECRIS = phrase('اكْتُبْ', 'uktub', 'Écris !')

// Lus en passant, ou jamais montrés : on en connaît toutes les lettres
const PUITS = mot('puits', 'بِئْرٌ', 'biʾrun', 'un puits')
const BRUIT = mot('bruit', 'صَوْتٌ', 'ṣawtun', 'un bruit')
const QUESTION = mot('question', 'سُؤَالٌ', 'suʾâlun', 'une question')

// Piège 1 : ة ou ت
const POISSON = mot('poisson', 'سَمَكَةٌ', 'samakatun', 'un poisson')
const BALEINE = mot('baleine', 'حُوتٌ', 'ḥûtun', 'une baleine')
const POMME = mot('pomme', 'تُفَّاحَةٌ', 'tuffâḥatun', 'une pomme')
const MURES = mot('mures', 'تُوتٌ', 'tûtun', 'des mûres')
const ECOLE = mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école')
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const SE_TAIRE = phrase('سَكَتَ', 'sakata', 'il s’est tu')
const FILLE = phrase('بِنْتٌ', 'bintun', 'une fille')
const UNE_PAGE = phrase('صَفْحَةٌ', 'ṣafḥatun', 'une page')
const MA_PAGE = phrase('صَفْحَتِي', 'ṣafḥatî', 'ma page')

// Les mêmes, quand la phrase s'arrête sur eux
const ECOLE_ARRET = dit('مَدْرَسَة', 'madrasah')
const MAISON_ARRET = dit('بَيْت', 'bayt')
const HISTOIRE_ARRET = dit('قِصَّة', 'qiṣṣah')
const BRUIT_ARRET = dit('صَوْت', 'ṣawt')
const LIVRE_ARRET = dit('كِتَاب', 'kitâb')
const LANGUE_ARRET = dit('لِسَان', 'lisân')
const UN_LIVRE_ARRET = dit('كِتَابًا', 'kitâbâ')
const UNE_ROSE_ARRET = dit('وَرْدَة', 'wardah')
const UN_BRUIT_ARRET = dit('صَوْتًا', 'ṣawtâ')

// Piège 2 : ى ou ي
const LAYLA = mot('layla', 'لَيْلَى', 'laylâ', 'Laylâ')
const GRAND_PERE = mot('grandpere', 'جَدِّي', 'jaddî', 'mon grand-père')
const SUCRERIE = mot('sucreries', 'حَلْوَى', 'ḥalwâ', 'une sucrerie')
const ONCLE = mot('oncle', 'خَالِي', 'khâlî', 'mon oncle')
const MON_PERE = phrase('أَبِي', 'abî', 'mon père')
const A_COURU = phrase('جَرَى', 'jarâ', 'il a couru')
const COURT = phrase('يَجْرِي', 'yajrî', 'il court')
const A_PLEURE = phrase('بَكَى', 'bakâ', 'il a pleuré')
const A_VU = phrase('رَأَى', 'raʾâ', 'il a vu')
const MOI = phrase('أَنَا', 'anâ', 'moi, je')
const DERRIERE_ELLE = phrase('خَلْفَهَا', 'khalfahâ', 'derrière elle')

// Piège 3 : la chaise de la hamza
const LION = mot('lion', 'أَسَدٌ', 'asadun', 'un lion')
const OREILLE = mot('oreille', 'أُذُنٌ', 'udhunun', 'une oreille')
const AIGUILLE = mot('aiguille', 'إِبْرَةٌ', 'ibratun', 'une aiguille')
const SOURIS = mot('souris', 'فَأْرٌ', 'faʾrun', 'une souris')
const AVION = mot('avion', 'طَائِرَةٌ', 'ṭâʾiratun', 'un avion')
const LUMIERE = mot('lumiere', 'ضَوْءٌ', 'ḍawʾun', 'une lumière')
const TETE = phrase('رَأْسٌ', 'raʾsun', 'une tête')
const CIEL = phrase('سَمَاءٌ', 'samâʾun', 'un ciel')
const A_LU = phrase('قَرَأَ', 'qaraʾa', 'il a lu')

// Piège 4 : le « n » du bout
const LANGUE = mot('langue', 'لِسَانٌ', 'lisânun', 'une langue')
const OEIL = mot('oeil', 'عَيْنٌ', 'ʿaynun', 'un œil')
const SAVON = mot('savon', 'صَابُونٌ', 'ṣâbûnun', 'du savon')
const UN_LIVRE = phrase('كِتَابًا', 'kitâban', 'un livre')
const UNE_ROSE = phrase('وَرْدَةً', 'wardatan', 'une rose')
const UN_BRUIT = phrase('صَوْتًا', 'ṣawtan', 'un bruit')
const DE_L_EAU = phrase('مَاءً', 'mâʾan', 'de l’eau')
const DU_LAIT = phrase('لَبَنًا', 'labanan', 'du lait')
const MERCI = phrase('شُكْرًا', 'shukran', 'merci')

// Ce que dit la case d'un exercice : le nom de la lettre, ou de la chaise
const TA_NOUE = dit('تَاء مَرْبُوطَة', 'tâʾ marbûṭa')
const TA = dit('ت', 'tâʾ')
const YA = dit('ي', 'yâʾ')
const YA_NU = dit('أَلِف مَقْصُورَة', 'alif maqṣûra')
const ALIF = dit('ا', 'alif')
const WAW = dit('و', 'wâw')
const HAMZA = dit('ء', 'hamza')
const HAMZA_A = dit('أَ', 'ʾa')
const HAMZA_I = dit('إِ', 'ʾi')
const NUN = dit('ن', 'nûn')
const TANWIN = dit('تَنْوِين', 'tanwîn')

// L'histoire de Bilâl
const IL_ECRIT = phrase('كَتَبَ بِلَالٌ قِصَّةً', 'kataba bilâlun qiṣṣatan', 'Bilâl a écrit une histoire.')
const IL_MONTE = phrase('ثُمَّ رَكِبَ حِمَارًا', 'thumma rakiba ḥimâran', 'Puis il est monté sur un âne.')
const L_ANE_COURT = phrase('رَأَى الْحِمَارُ وَرْدَةً وَجَرَى', 'raʾa l-ḥimâru wardatan wa-jarâ', 'L’âne a vu une rose, et il a couru.')
const IL_ENTEND = phrase('ثُمَّ سَمِعَ بِلَالٌ صَوْتًا', 'thumma samiʿa bilâlun ṣawtan', 'Puis Bilâl a entendu un bruit.')
const DANS_LE_PUITS = phrase('وَالْقِصَّةُ فِي الْبِئْرِ', 'wa-l-qiṣṣatu fi l-biʾri', 'Et l’histoire est dans le puits !')
const AU_SOLEIL = phrase('الْقِصَّةُ فِي الشَّمْسِ', 'al-qiṣṣatu fi sh-shamsi', 'L’histoire est au soleil.')

// Ses mots, un par un, comme on les redit à celui qui écrit
const PUIS = dit('ثُمَّ', 'thumma')
const BILAL = dit('بِلَالٌ', 'bilâlun')

const CELUI_QUI = phrase('الَّذِي', 'alladhî', 'celui qui')

export default {
  cover: {
    image: 'appel',
    text: [
      'Mardi soir. *Uktub*, « écris ». Yûsuf a recopié le mot de Bilâl sur un bout de papier, et il cherche où l’accrocher. C’est court, c’est sérieux, et cela vient d’un vrai écrivain. On ne fait pas mieux, comme devise.',
      'Le téléphone vibre. C’est encore Bilâl. Cette fois, il n’a rien écrit du tout : il a envoyé sa voix. Laylâ pose le téléphone entre eux, au milieu du bureau.',
    ],
    letter: { text: 'Yûsuf, si tu es en train d’accrocher mon mot au mur, arrête. Ce n’était pas un conseil, c’était un appel au secours. Il m’est arrivé une histoire. Elle tient en cinq phrases, et je ne peux pas l’écrire : je n’ai plus de carnet, plus de stylo, plus de lunettes. Karîm veut bien m’aider, mais son âne mange tout ce qu’il écrit. Vendredi, à six heures, j’appelle. Je dicte, vous écrivez. Mot pour mot, s’il vous plaît. Je la raconte tous les soirs, et chaque soir, la rose grandit un peu.', from: 'Bilâl, message vocal' },
    after: [
      '« Quelle rose ? » Le message est fini. Yûsuf l’écoute une deuxième fois, au cas où. « Il ne dit même pas ce qui s’est passé ! » « Il le dira vendredi, répond Laylâ. Et c’est toi qui vas l’écrire. »',
      'Yûsuf regarde son papier. « Jusqu’ici, j’avais toujours le mot sous les yeux. Et si j’entends mal ? » « Tu entendras très bien. C’est justement ça, le problème. En arabe, presque tout s’écrit comme on l’entend. Presque. » Elle lève quatre doigts. « Il y a quatre endroits où l’oreille se trompe. Et on a trois jours. »',
    ],
    people: [
      { who: 'yusuf', name: 'Yûsuf', text: 'sait lire, et il sait copier. Pour le reste, on verra vendredi.' },
      { who: 'layla', name: 'Laylâ', text: 'est déjà tombée dans les quatre pièges. C’est pour cela qu’elle les connaît.' },
      { who: 'bilal', name: 'Bilâl', text: 'a une histoire. Il ne lui manque que de quoi l’écrire.' },
      { who: 'karim', name: 'Karîm', text: 'prête son téléphone, et le tient très haut.' },
      { who: 'ane', name: 'L’âne', text: 'n’a mangé ni le carnet, ni les lunettes. Il y tient beaucoup.' },
    ],
    goals: ['choisir entre ة et ت, et entre ى et ي', 'donner sa chaise à une hamza', 'entendre un « n » et ne pas l’écrire', 'taper un mot arabe sur un téléphone', 'écrire cinq phrases sous la dictée'],
    path: [
      { kicker: 'un retour', phrase: RETOUR },
      { kicker: 'une page', phrase: TITRE },
      { kicker: 'un mot', phrase: ECRIS },
    ],
  },

  before: {
    title: 'Ce qui s’entend s’écrit',
    text: [
      'Avant les pièges, une bonne nouvelle. Laylâ dit *kataba*, et Yûsuf l’écrit du premier coup : *kâf*, *tâʾ*, *bâʾ*. Trois sons, trois lettres. « C’est tout ? » « C’est tout. En français, *eau*, *haut* et *oh* font le même bruit. En arabe, chaque son a sa lettre. »',
      '« Il y a bien quelques mots têtus, dit-elle encore, mais on les apprend en les croisant. Les quatre pièges, eux, sont partout. »',
      'Voici six mots. Vendredi, Bilâl en aura besoin, et toi aussi. Lis-les à voix haute, puis ferme les yeux et cherche quelles lettres tu écrirais.',
    ],
    words: [ECRIRE, HISTOIRE, MONTER, ANE, ROSE, ENTENDRE],
    fresh: { title: 'Trois mots, et leur image', text: 'Tu connais toutes leurs lettres. Le puits et la question étaient déjà à la porte 5, pour montrer où se perche la hamza. Regarde-les bien, cette fois.', words: [PUITS, BRUIT, QUESTION] },
    notes: [
      {
        title: 'Un son, une lettre',
        formulas: [
          {
            parts: [
              { ar: 'كَـ', tr: 'ka', fr: 'une lettre' },
              { ar: 'ـتَـ', tr: 'ta', fr: 'une lettre' },
              { ar: 'ـبَ', tr: 'ba', fr: 'une lettre' },
            ],
            result: { ...son(ECRIRE), fr: ECRIRE.fr },
          },
        ],
        points: [
          'Dis le mot lentement. À chaque consonne, ta main pose une lettre.',
          'Un « a », un « i » ou un « u » court ne prend pas de place sur la ligne. On le pose au-dessus ou au-dessous, ou on le laisse.',
          'Une voyelle longue a sa lettre à elle. Dans حِمَارٌ, le « â » est un alif.',
          'Une shadda double le son, jamais la lettre : dans ثُمَّ, tu n’écris qu’un *mîm*.',
        ],
      },
      {
        title: 'Quatre endroits à surveiller',
        points: [
          'Le « t » de la fin. Il y en a deux : ة et ت.',
          'Le « â » de la fin. Souvent, il ressemble à un *yâʾ* qui aurait perdu ses points : ى.',
          'La hamza. Elle change de chaise : أ, إ, ؤ, ئ, ou pas de chaise du tout.',
          'Le « n » de la fin. Parfois c’est une lettre, et parfois il n’y a rien à écrire.',
          'Tu les as tous lus sans y penser. Pour écrire, il suffit d’y penser une fois.',
        ],
      },
    ],
    pair: {
      title: 'Ce qui se tait s’écrit quand même',
      phrase: ET_L_ANE,
      text: 'Ici, à la porte 10, il y avait un pont. *Wa-l-ḥimâru* : l’alif se tait, et la voix file tout droit. La main, elle, s’arrête et l’écrit. Quand tu entends *wa-l* ou *fi l*, pose toujours les deux lettres du petit *al*, l’alif et le *lâm*, même quand l’une des deux ne dit rien.',
    },
    practice: {
      kind: 'choix',
      title: 'Avant vendredi',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Qu’est-ce que c’est ?', say: PUITS.say, choices: [PORTE, PUITS, MAISON], answer: 1, explain: '*biʾrun*, un puits. La hamza est perchée sur un *yâʾ* sans points. Tu sauras bientôt pourquoi.' },
        { ask: 'Et ici ?', say: BRUIT.say, choices: [QUESTION, ROSE, BRUIT], answer: 2, explain: '*ṣawtun*, un bruit ou un son. C’est aussi le mot pour « voix ».' },
        { ask: '« Et l’âne » : quelle case ?', choices: [son(ANE), son(L_ANE), son(ET_L_ANE)], answer: 2, hint: 'Cherche un *wâw* collé au petit *al*.', explain: '*wa-l-ḥimâru*. L’alif est bien là, et personne ne le dit.' },
        { ask: 'À la porte 3, Bilâl avait déjà écrit quelque chose. Quoi ?', say: UNE_LECON, choices: [HISTOIRE, LECON, COURRIER], answer: 1, explain: '*darsan*, une leçon. Vendredi, sa première phrase commencera pareil. La fin, non.' },
        { ask: 'Et le dernier ?', say: QUESTION.say, choices: [QUESTION, STYLO, PUITS], answer: 0, explain: '*suʾâlun*, une question. Yûsuf en a plein la tête : quelle rose ?' },
      ],
    },
    start: 'Voici la feuille de vendredi : cinq phrases, et quinze endroits où l’oreille peut se tromper. Les mots, tu ne les vois pas encore. Les pièges, si.',
  },

  letters: [
    {
      trap: 'ta',
      tab: 'ة ت',
      called: 'Le « t » du bout',
      kicker: 'Piège 1 sur 4',
      title: 'Le « t » qui rentre chez lui',
      text: [
        'Mercredi, après l’école. Laylâ s’assoit sur le lit, ferme le livre et dicte : « *Madrasatun*. » Yûsuf écrit très vite, jusqu’à la dernière lettre. Là, son crayon reste en l’air. « J’entends un *t*. Mais lequel ? J’en connais deux. »',
        '« Ne tends pas l’oreille, elle ne t’aidera pas. Dans *madrasatun* et dans *baytun*, c’est le même. Arrête-toi sur le mot, comme si la phrase finissait là. » « *Madrasah*. » « Et le *t* ? » Yûsuf ouvre la bouche, puis la referme. « Il est rentré. »',
        '« S’il rentre, c’est un ة. Et *baytun* ? » « *Bayt*. Il est resté dehors. » « Alors c’est un ت. » Yûsuf fait le tour de la chambre et s’arrête sur tout ce qu’il voit. À *nâfidhah*, la fenêtre, le *t* rentre si bien qu’il va le chercher derrière le rideau.',
      ],
      memo: { image: 'escargot', text: 'ة est un escargot : en route, il sort la tête, et à l’arrêt, il rentre. ت est une barque : ses deux passagers ne descendent jamais.' },
      mouth: 'pour t’arrêter, laisse tomber la fin : *baytun*, *bayt*. Avec un ة, le « t » part aussi, et il ne reste qu’un petit souffle : *madrasatun*, *madrasah*.',
      model: ECOLE_ARRET,
      test: {
        title: 'Arrête-toi sur le mot',
        text: ['Chaque mot se dit deux fois : en route, puis à l’arrêt. Touche les deux, et cherche ce qu’est devenu le « t ».'],
        rows: [
          { hear: [{ ...son(ECOLE), where: 'en route' }, { say: ECOLE_ARRET, where: 'à l’arrêt' }], word: texte(ECOLE), sign: 'ة', ink: 'ة', text: 'Le « t » est rentré.' },
          { hear: [{ ...son(MAISON), where: 'en route' }, { say: MAISON_ARRET, where: 'à l’arrêt' }], word: texte(MAISON), sign: 'ت', ink: 'ت', text: 'Le « t » est resté.' },
          { hear: [{ ...son(HISTOIRE), where: 'en route' }, { say: HISTOIRE_ARRET, where: 'à l’arrêt' }], word: texte(HISTOIRE), sign: 'ة', ink: 'ة', text: 'Il rentre aussi.' },
          { hear: [{ ...son(BRUIT), where: 'en route' }, { say: BRUIT_ARRET, where: 'à l’arrêt' }], word: texte(BRUIT), sign: 'ت', ink: 'ت', text: 'Celui-là reste.' },
        ],
        note: {
          title: 'Au bout d’un nom, au bout d’un verbe',
          words: [
            { ...son(SE_TAIRE), fr: SE_TAIRE.fr },
            { ...son(FILLE), fr: FILLE.fr },
          ],
          points: [
            'ة ne vit qu’au bout d’un nom : une école, une histoire, une rose. Jamais au bout d’un verbe.',
            'Un verbe qui finit par un « t » finit donc par ت : سَكَتَ, il s’est tu.',
            'Juste avant un ة, on entend toujours un « a ». Dans بِنْتٌ, il n’y en a pas : c’est un ت. Eh oui, même pour une fille.',
          ],
        },
      },
      pairs: { kicker: 'Deux par deux', title: 'Un escargot, une barque', text: 'Lis le mot, arrête-toi dessus, puis touche. Sur chaque ligne, un « t » rentre et l’autre reste.' },
      words: [POISSON, BALEINE, POMME, MURES, ECOLE, MAISON],
      notes: [
        {
          title: 'Quand il n’est plus au bout',
          words: [
            { ...son(UNE_PAGE), fr: UNE_PAGE.fr },
            { ...son(MA_PAGE), fr: MA_PAGE.fr },
          ],
          points: ['Un ة ne tient qu’à la fin. Accroche quelque chose derrière lui, et il s’ouvre : صَفْحَةٌ, une page, صَفْحَتِي, ma page.', 'À la porte 11, ta main l’a déjà fait sur l’ardoise.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Rentré, ou resté ?',
        intro: 'L’image dit le mot en route. Le panneau le dit à l’arrêt. Touche-les autant que tu veux, puis choisis la fin.',
        rounds: [
          { ask: 'Une école : quelle fin ?', image: 'ecole', heard: [ECOLE.say, ECOLE_ARRET], gap: ['مدرسـ', ''], choices: [{ show: 'ـة', say: TA_NOUE }, { show: 'ـت', say: TA }], answer: 0, then: ECOLE.say, hint: 'Touche le panneau. À l’arrêt, le « t » est-il encore là ?', explain: '*madrasah* : il est rentré. C’est un ة.' },
          { ask: 'Une maison : quelle fin ?', image: 'maison', heard: [MAISON.say, MAISON_ARRET], gap: ['بيـ', ''], choices: [{ show: 'ـة', say: TA_NOUE }, { show: 'ـت', say: TA }], answer: 1, then: MAISON.say, hint: 'Touche le panneau. À l’arrêt, le « t » est-il encore là ?', explain: '*bayt* : il est resté. C’est un ت.' },
          { ask: 'Une histoire : quelle fin ?', image: 'histoire', heard: [HISTOIRE.say, HISTOIRE_ARRET], gap: ['قصـ', ''], choices: [{ show: 'ـت', say: TA }, { show: 'ـة', say: TA_NOUE }], answer: 1, then: HISTOIRE.say, hint: 'Touche le panneau. À l’arrêt, le « t » est-il encore là ?', explain: '*qiṣṣah* : plus de « t », seulement un souffle. C’est un ة.' },
          { ask: 'Un bruit : quelle fin ?', image: 'bruit', heard: [BRUIT.say, BRUIT_ARRET], gap: ['صو', ''], choices: [{ show: 'ت', say: TA }, { show: 'ة', say: TA_NOUE }], answer: 0, then: BRUIT.say, hint: 'Touche le panneau. À l’arrêt, le « t » est-il encore là ?', explain: '*ṣawt* : il est resté. C’est un ت.' },
          { ask: 'Il s’est tu : quelle fin ?', image: 'setaire', heard: [SE_TAIRE], gap: ['سكـ', ''], choices: [{ show: 'ـة', say: TA_NOUE }, { show: 'ـت', say: TA }], answer: 1, then: SE_TAIRE, hint: 'Pas de panneau, cette fois : c’est un verbe. Où vit le ة ?', explain: '*sakata*. Un verbe ne finit jamais par un ة.' },
        ],
      },
      reward: { text: 'Un piège de moins. Vendredi, un « t » essaiera quatre fois de te tromper. Tu sais quoi faire : t’arrêter.', after: 'Laylâ rouvre le livre. « La suite, c’est demain ? » « C’est tout de suite, dit-elle. Le prochain piège, c’est moi. »' },
    },

    {
      trap: 'ya',
      tab: 'ى ي',
      called: 'Le « â » du bout',
      kicker: 'Piège 2 sur 4',
      title: 'Les points qui tombent',
      text: [
        'Laylâ dicte son propre nom : « *Laylâ*. » Facile. Yûsuf l’entend vingt fois par jour, surtout quand il a pris ses crayons. Il écrit *lâm*, *yâʾ*, *lâm*, puis un beau *yâʾ* pour finir, avec ses deux points. Elle se penche sur la feuille. « Qui c’est, *Laylî* ? »',
        '« C’est toi ! » « Moi, je finis par *â*. Va te regarder. » Devant le miroir du couloir, Yûsuf dit *abî*, mon père. Ses lèvres s’étirent, on dirait qu’il sourit. Puis il dit *Laylâ*, et sa bouche s’ouvre toute grande. « On dirait que je vais chez le dentiste. »',
        '« Quand tu souris, tu mets les points. Quand tu ouvres la bouche, ils tombent. » Yûsuf gomme les deux points. Il reste ى, tout nu au bout du mot, et cette fois, c’est bien sa sœur.',
      ],
      memo: { image: 'bouches', text: '« î » : on sourit, et les deux points tiennent. « â » : la bouche s’ouvre, et ils tombent.' },
      mouth: 'pour « î », les lèvres s’étirent, comme sur une photo. Pour « â », la mâchoire descend. Dans les deux cas, tiens la voyelle deux temps : *abî*, *jarâ*.',
      model: LAYLA.say,
      test: {
        title: 'Devant le miroir',
        text: ['Dis chaque mot en regardant ta bouche. Puis touche-le, et compare.'],
        rows: [
          { hear: [{ ...son(LAYLA), where: 'la bouche s’ouvre' }], word: texte(LAYLA), sign: 'ى', ink: 'ى', text: 'Pas de points.' },
          { hear: [{ ...son(MON_PERE), where: 'on sourit' }], word: MON_PERE, sign: 'ي', ink: 'ي', text: 'Deux points.' },
          { hear: [{ ...son(A_COURU), where: 'la bouche s’ouvre' }], word: A_COURU, sign: 'ى', ink: 'ى', text: 'Pas de points.' },
          { hear: [{ ...son(COURT), where: 'on sourit' }], word: COURT, sign: 'ي', ink: 'ي', text: 'Deux points.' },
        ],
        note: {
          title: 'Le « â » qui finit par un alif',
          words: [
            { ...son(MOI), fr: MOI.fr },
            { ...son(DERRIERE_ELLE), fr: DERRIERE_ELLE.fr },
          ],
          points: [
            'Au bout d’un mot, un « â » peut aussi être un alif, tout simplement : أَنَا, خَلْفَهَا.',
            'Entre ى et ا, l’oreille ne peut pas choisir : c’est le même son. Ces mots-là se retiennent, comme *eau* et *haut* en français.',
            'Pour vendredi, retiens-en deux : رَأَى, il a vu, et جَرَى, il a couru. Ils finissent par ى.',
          ],
        },
      },
      pairs: { kicker: 'Quatre mots, deux bouches', title: 'Avec ou sans points ?', text: 'Lis, puis touche. Si tu hésites, regarde-toi dans une vitre.' },
      words: [LAYLA, GRAND_PERE, SUCRERIE, ONCLE],
      notes: [
        {
          title: 'Un indice pour les verbes',
          words: [
            { ...son(COURT), fr: COURT.fr },
            { ...son(A_COURU), fr: A_COURU.fr },
          ],
          points: ['Dis le verbe au présent. يَجْرِي, il court : il finit par « î », et il a ses deux points.', 'Au passé, la lettre reste et les points tombent : جَرَى. Même chose pour يَبْكِي, il pleure, et بَكَى, il a pleuré.', 'L’indice marche presque toujours.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Sourire, ou dentiste ?',
        intro: 'Touche l’image : elle dit son mot. Redis-le, regarde ta bouche, puis choisis la fin.',
        rounds: [
          { ask: 'Laylâ : quelle fin ?', image: 'layla', heard: [LAYLA.say], gap: ['ليلـ', ''], choices: [{ show: 'ـي', say: YA }, { show: 'ـى', say: YA_NU }], answer: 1, then: LAYLA.say, hint: 'À la fin du mot, souris-tu, ou ouvres-tu la bouche ?', explain: '*laylâ* : la bouche s’ouvre, les points tombent.' },
          { ask: 'Mon grand-père : quelle fin ?', image: 'grandpere', heard: [GRAND_PERE.say], gap: ['جد', ''], choices: [{ show: 'ى', say: YA_NU }, { show: 'ي', say: YA }], answer: 1, then: GRAND_PERE.say, hint: 'À la fin du mot, souris-tu, ou ouvres-tu la bouche ?', explain: '*jaddî* : on sourit, et les deux points tiennent.' },
          { ask: 'Il a pleuré : quelle fin ?', image: 'pleurer', heard: [A_PLEURE], gap: ['بكـ', ''], choices: [{ show: 'ـى', say: YA_NU }, { show: 'ـي', say: YA }], answer: 0, then: A_PLEURE, hint: 'À la fin du mot, souris-tu, ou ouvres-tu la bouche ?', explain: '*bakâ* : la bouche s’ouvre. Au présent, يَبْكِي, les points reviennent.' },
          { ask: 'Mon oncle : quelle fin ?', image: 'oncle', heard: [ONCLE.say], gap: ['خالـ', ''], choices: [{ show: 'ـي', say: YA }, { show: 'ـى', say: YA_NU }], answer: 0, then: ONCLE.say, hint: 'À la fin du mot, souris-tu, ou ouvres-tu la bouche ?', explain: '*khâlî* : on sourit. Le « î » du bout veut dire « mon », et il a ses points.' },
          { ask: 'Il a vu : quelle fin ?', image: 'voir', heard: [A_VU], gap: ['رأ', ''], choices: [{ show: 'ي', say: YA }, { show: 'ى', say: YA_NU }], answer: 1, then: A_VU, hint: 'À la fin du mot, souris-tu, ou ouvres-tu la bouche ?', explain: '*raʾâ* : la bouche s’ouvre. C’est l’un des deux mots à retenir, car un alif ferait le même bruit.' },
        ],
      },
      reward: { text: 'Sept endroits sur quinze. Les deux bouts de mots les plus fourbes ne te feront plus rien.', after: 'Yûsuf retourne devant le miroir. « *Î*. *Â*. *Î*. *Â*. » « Va te coucher, *Yûsufî* », dit Laylâ. Avec les points.' },
    },

    {
      trap: 'hamza',
      tab: 'ء',
      called: 'La chaise de la hamza',
      kicker: 'Piège 3 sur 4',
      title: 'Trois tabourets pour un oiseau',
      text: [
        'Jeudi. Yûsuf a écrit « un puits » de trois façons : une hamza sur un alif, une sur un *wâw*, une sur un *yâʾ* sans points. Il lit les trois à voix haute. *Biʾrun*, *biʾrun*, *biʾrun*. « Elles sont toutes justes ! » « Pour l’oreille, oui, dit Laylâ. Pour la main, une seule. »',
        'Elle pousse trois tabourets au milieu de la chambre : un grand, un moyen, un petit. « Devant la hamza, il y a une voyelle. Derrière elle, il y en a parfois une autre. Toutes les deux veulent choisir la chaise, et c’est la plus forte qui gagne. »',
        '« Et c’est qui, la plus forte ? » « *I*. Personne ne bat *i*. Ensuite, c’est *u*. Et *a* se contente du reste. » Yûsuf redit le mot tout doucement : *bi*, et sa gorge se ferme. « Un *i* devant, rien derrière. C’est le grand ! » Il grimpe sur le tabouret, replie les bras, et ne bouge plus. Il fait la hamza.',
      ],
      memo: { image: 'podium', text: 'Tout en haut, « i » : ئ. Au milieu, « u » : ؤ. En bas, « a » : أ. Et parfois, personne ne porte l’oiseau : ء.' },
      mouth: 'dis le mot au ralenti, et arrête-toi sur la hamza : *biʾ*, puis *run*. La voyelle que tu viens de dire est encore dans ta bouche. C’est la première des deux.',
      model: PUITS.say,
      test: {
        title: 'Au début, au milieu, à la fin',
        text: ['La règle change un peu avec la place. Touche chaque mot, et cherche les voyelles autour de la hamza.'],
        rows: [
          { hear: [{ ...son(LION), where: 'au début' }], word: texte(LION), sign: 'أ', ink: 'أ', text: 'Au début, c’est toujours un alif. Pour « a » et « u », l’oiseau est dessus.' },
          { hear: [{ ...son(AIGUILLE), where: 'au début' }], word: texte(AIGUILLE), sign: 'إ', ink: 'إ', text: 'Pour « i », il passe dessous.' },
          { hear: [{ ...son(PUITS), where: 'au milieu' }], word: texte(PUITS), sign: 'ئ', ink: 'ئ', text: '« i » devant, rien derrière. « i » gagne.' },
          { hear: [{ ...son(QUESTION), where: 'au milieu' }], word: texte(QUESTION), sign: 'ؤ', ink: 'ؤ', text: '« u » devant, « â » derrière. « u » est plus fort.' },
          { hear: [{ ...son(TETE), where: 'au milieu' }], word: TETE, sign: 'أ', ink: 'أ', text: '« a » devant, rien derrière. « a » gagne tout seul.' },
          { hear: [{ ...son(A_LU), where: 'à la fin' }], word: A_LU, sign: 'أ', ink: 'أ', text: 'À la fin, seule compte la voyelle d’avant. Ici, « a ».' },
          { hear: [{ ...son(CIEL), where: 'à la fin' }], word: CIEL, sign: 'ء', ink: 'ء', text: 'Après une voyelle longue, personne ne la porte.' },
        ],
      },
      pairs: { kicker: 'Six oiseaux', title: 'Qui a choisi la chaise ?', text: 'Lis le mot, trouve la hamza, puis cherche la voyelle qui a gagné.' },
      words: [LION, OREILLE, AIGUILLE, SOURIS, AVION, LUMIERE],
      notes: [
        {
          title: 'La règle, en trois lignes',
          points: [
            'Au début, toujours un alif : dessus pour « a » et « u », dessous pour « i ». Un petit mot collé devant n’y change rien : لِأُمِّي, pour ma mère.',
            'Au milieu, compare la voyelle d’avant et celle de la hamza. « i » bat « u », et « u » bat « a ». La gagnante donne sa chaise : ئ, ؤ, أ.',
            'À la fin, n’écoute que la voyelle d’avant. Si c’est une voyelle longue, ou s’il n’y en a pas, la hamza reste par terre : سَمَاءٌ, ضَوْءٌ.',
          ],
        },
        {
          title: 'Et quand cela ne marche pas ?',
          points: [
            'Cette règle suffit pour tous les mots que tu as lus jusqu’ici, à un détail près. Dans قُرْآنٌ, la hamza sur son alif et le « â » long tiennent en une seule lettre, avec une petite vague : آ.',
            'Il existe d’autres cas. Dans قِرَاءَةٌ, une lecture, « a » voudrait un alif. Mais il y en a déjà un juste avant, et l’arabe évite d’en écrire deux de suite. La hamza se pose par terre.',
            'Et pour quelques mots, même les livres ne sont pas tous d’accord. Un grand savant, Ibn al-Ḥâjib, le disait déjà il y a plus de sept cents ans. Dans le doute, on ouvre un dictionnaire.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Fais asseoir la hamza',
        intro: 'Touche l’image, écoute les voyelles autour de la hamza, puis donne-lui sa chaise.',
        rounds: [
          { ask: 'Une souris : quelle chaise ?', image: 'souris', heard: [SOURIS.say], gap: ['فـ', 'ر'], choices: [{ show: 'ـأ', say: ALIF }, { show: 'ـؤ', say: WAW }, { show: 'ـئـ', say: YA }], answer: 0, then: SOURIS.say, hint: 'Juste avant la hamza, quelle voyelle entends-tu ?', explain: '*faʾrun* : « a » devant, rien derrière. C’est un alif.' },
          { ask: 'Un puits : quelle chaise ?', image: 'puits', heard: [PUITS.say], gap: ['بـ', 'ر'], choices: [{ show: 'ـأ', say: ALIF }, { show: 'ـؤ', say: WAW }, { show: 'ـئـ', say: YA }], answer: 2, then: PUITS.say, hint: 'Juste avant la hamza, quelle voyelle entends-tu ?', explain: '*biʾrun* : « i » devant. Personne ne bat « i ».' },
          { ask: 'Une question : quelle chaise ?', image: 'question', heard: [QUESTION.say], gap: ['سـ', 'ال'], choices: [{ show: 'ـئـ', say: YA }, { show: 'ـؤ', say: WAW }, { show: 'ـأ', say: ALIF }], answer: 1, then: QUESTION.say, hint: 'Il y a une voyelle devant et une derrière. Laquelle est la plus forte ?', explain: '*suʾâlun* : « u » devant, « â » derrière. « u » gagne.' },
          { ask: 'Une aiguille : par où commence-t-elle ?', image: 'aiguille', heard: [AIGUILLE.say], gap: ['', 'برة'], choices: [{ show: 'أ', say: HAMZA_A }, { show: 'إ', say: HAMZA_I }], answer: 1, then: AIGUILLE.say, hint: 'Au début, c’est un alif. La hamza est-elle dessus, ou dessous ?', explain: '*ibratun* : pour « i », la hamza passe sous l’alif.' },
          { ask: 'Un ciel : quelle chaise ?', image: 'ciel', heard: [CIEL], gap: ['سما', ''], choices: [{ show: 'أ', say: ALIF }, { show: 'ئ', say: YA }, { show: 'ء', say: HAMZA }], answer: 2, then: CIEL, hint: 'C’est la fin du mot. Qu’entends-tu juste avant la hamza ?', explain: '*samâʾun* : juste avant, un « â » long. Personne ne la porte, elle reste par terre.' },
        ],
      },
      reward: { text: 'Neuf endroits sur quinze. Les deux hamzas de vendredi ont trouvé leur chaise.', after: 'Yûsuf est toujours debout sur le grand tabouret. « Et le dernier piège ? » « Le dernier, on l’entend très bien, dit Laylâ. C’est pour cela que tout le monde l’écrit. Il ne faut pas. »' },
    },

    {
      trap: 'tanwin',
      tab: 'ـٌ ن',
      called: 'Le « n » du bout',
      kicker: 'Piège 4 sur 4',
      title: 'Un « n » qui ne s’écrit pas',
      text: [
        'Dernier piège. « *Kitâbun* », dicte Laylâ. Yûsuf écrit *kâf*, *tâʾ*, alif, *bâʾ*, et il ajoute un *nûn* bien rond, avec son point au milieu. Il est assez fier de ce *nûn*. Laylâ le gomme.',
        '« Mais je l’ai entendu ! » « Je sais. » Elle prend une clochette, la fait tinter une seule fois, et la repose. *Nnn.* Le son reste un moment dans l’air. « Attrape-le », dit-elle. Yûsuf referme la main sur rien du tout. « Et maintenant, arrête-toi sur le mot. » « *Kitâb*. » Il rouvre la main. « Envolé. »',
        '« C’est le tanwîn. Il sonne tant que la phrase avance, et il se tait quand elle s’arrête. Une vraie lettre, elle, ne s’en va pas : *lisânun*, *lisân*. » *Lisân*, c’est la langue. Yûsuf tire la sienne devant le miroir, pour vérifier. Elle est toujours là.',
      ],
      memo: { image: 'clochette', text: 'La clochette ne bouge plus, et on l’entend encore. Le tanwîn, c’est pareil : deux petits signes, et rien sur la ligne.' },
      mouth: 'laisse le « n » vibrer dans ton nez : *jarasunnn*. Puis coupe net : *jaras*. S’il s’envole, n’écris rien. S’il reste, comme dans *lisân*, c’est un *nûn*.',
      model: CLOCHE.say,
      test: {
        title: 'En route, à l’arrêt',
        text: ['C’est la même clé que pour le « t ». Cette fois, surveille le « n ».'],
        rows: [
          { hear: [{ ...son(LIVRE), where: 'en route' }, { say: LIVRE_ARRET, where: 'à l’arrêt' }], word: texte(LIVRE), sign: 'ـٌ', text: 'Le « n » s’envole. Deux petits signes, et pas de lettre.' },
          { hear: [{ ...son(LANGUE), where: 'en route' }, { say: LANGUE_ARRET, where: 'à l’arrêt' }], word: texte(LANGUE), sign: 'ن', ink: 'ن', text: 'Un « n » reste : c’est un *nûn*. L’autre s’envole.' },
          { hear: [{ ...son(UN_LIVRE), where: 'en route' }, { say: UN_LIVRE_ARRET, where: 'à l’arrêt' }], word: UN_LIVRE, sign: 'ـًا', ink: 'ا', text: 'Le « n » s’envole, et on entend « â ». C’est lui qu’on écrit : un alif.' },
          { hear: [{ ...son(UNE_ROSE), where: 'en route' }, { say: UNE_ROSE_ARRET, where: 'à l’arrêt' }], word: UNE_ROSE, sign: 'ةً', ink: 'ة', text: 'À l’arrêt, pas de « â ». Donc pas d’alif.' },
        ],
        note: {
          title: 'Pourquoi كِتَابًا prend un alif',
          words: [
            { ...son(UN_LIVRE), fr: UN_LIVRE.fr },
            { ...son(DE_L_EAU), fr: DE_L_EAU.fr },
          ],
          points: [
            'Voici une très vieille règle, et elle explique deux pièges à la fois : un mot s’écrit comme si on s’arrêtait dessus.',
            'À l’arrêt, كِتَابًا se dit *kitâbâ*. On entend un « â », on écrit un alif.',
            'À l’arrêt, وَرْدَةً se dit *wardah*. Pas de « â », pas d’alif. Voilà pourquoi un ة n’en prend jamais.',
            'مَاءً n’en prend pas non plus : il y en a déjà un juste avant la hamza.',
          ],
        },
      },
      pairs: { kicker: 'Six mots, trois *nûn*', title: 'Quel « n » s’envole ?', text: 'À l’oreille, ils finissent tous par un « n ». Arrête-toi dessus : trois d’entre eux en gardent un.' },
      words: [LIVRE, LANGUE, STYLO, OEIL, CLOCHE, SAVON],
      notes: [
        {
          title: 'Les deux petits signes',
          points: [
            'بٌ pour *-un*, بً pour *-an*, بٍ pour *-in*. C’est la voyelle, écrite deux fois : la seconde fait sonner le « n ».',
            'Dans un message, on les laisse souvent de côté, comme les autres voyelles.',
            'L’alif de كِتَابًا, lui, s’écrit toujours. C’est une lettre de la ligne.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Lettre, ou clochette ?',
        intro: 'L’image dit le mot en route, le panneau le dit à l’arrêt. Puis choisis ce que tu écris.',
        rounds: [
          { ask: 'Un livre : quelle fin ?', image: 'livre', heard: [LIVRE.say, LIVRE_ARRET], gap: ['كتا', ''], choices: [{ show: 'بن', say: NUN }, { show: 'بٌ', say: TANWIN }], answer: 1, then: LIVRE.say, hint: 'Touche le panneau. À l’arrêt, le « n » est-il encore là ?', explain: '*kitâb* : il s’est envolé. Rien à écrire sur la ligne.' },
          { ask: 'Une langue : un *nûn*, ou deux ?', image: 'langue', heard: [LANGUE.say, LANGUE_ARRET], gap: ['لسا', ''], choices: [{ show: 'نٌ', say: TANWIN }, { show: 'نن', say: NUN }], answer: 0, then: LANGUE.say, hint: 'Touche le panneau, et compte les « n » qui restent.', explain: '*lisân* : il en reste un, c’est le *nûn*. L’autre était un tanwîn.' },
          { ask: 'Cette fois, « livre » finit par *-an*. Quelle fin ?', image: 'livre', heard: [UN_LIVRE, UN_LIVRE_ARRET], gap: ['كتا', ''], choices: [{ show: 'بًا', say: ALIF }, { show: 'بن', say: NUN }], answer: 0, then: UN_LIVRE, hint: 'Touche le panneau. Qu’entends-tu à la place du « n » ?', explain: '*kitâbâ* : un « â » long, donc un alif.' },
          { ask: 'Et « rose », avec *-an* ?', image: 'rose', heard: [UNE_ROSE, UNE_ROSE_ARRET], gap: ['ورد', ''], choices: [{ show: 'تًا', say: ALIF }, { show: 'ةً', say: TA_NOUE }], answer: 1, then: UNE_ROSE, hint: 'Touche le panneau. Entends-tu un « â » long à la fin ?', explain: '*wardah* : le « t » est rentré, et pas de « â » long. Un ة, et rien derrière.' },
          { ask: 'Et « bruit », avec *-an* ?', image: 'bruit', heard: [UN_BRUIT, UN_BRUIT_ARRET], gap: ['صو', ''], choices: [{ show: 'تًا', say: ALIF }, { show: 'ةً', say: TA_NOUE }], answer: 0, then: UN_BRUIT, hint: 'Touche le panneau. Entends-tu un « â » long à la fin ?', explain: '*ṣawtâ* : le « t » est resté, et le « â » s’entend. Un ت, puis un alif.' },
        ],
      },
      reward: { text: 'Quinze endroits sur quinze. La feuille est toujours blanche, et elle ne cache plus rien.', after: '« Je suis prêt », dit Yûsuf. « Ton oreille est prête, répond Laylâ. Ta main, on va voir. »' },
    },
  ],

  photos: {
    tab: 'La dictée',
    kicker: 'Cinq phrases, une seule histoire',
    title: 'Vendredi, six heures',
    text: [
      'Six heures pile, ça sonne. « Vous êtes là ? » C’est Bilâl. « Karîm me tient le téléphone. L’âne est attaché. Enfin, il l’était. » La feuille est prête, le crayon est taillé. De l’autre côté du bureau, Laylâ a sorti ses crayons de couleur, et elle ne dit pas pourquoi.',
      '« Et si vous allez trop vite ? » demande Yûsuf. « Je recommence, dit Bilâl. Dix fois, vingt fois, un mot à la fois si tu préfères. Je n’ai rien à lire, je n’y vois rien, et j’ai toute la soirée. »',
    ],
    items: [
      { ...IL_ECRIT, image: 'dictee1', gloss: ['a écrit', 'Bilâl', 'une histoire'], caption: 'À l’ombre d’un palmier, avec son carnet, son stylo et ses lunettes. Jusque-là, tout va bien.' },
      { ...IL_MONTE, image: 'dictee2', gloss: ['puis', 'il est monté', 'sur un âne'], caption: 'Pour rentrer plus vite. C’était l’idée.' },
      { ...L_ANE_COURT, image: 'dictee3', gloss: ['a vu', 'l’âne', 'une rose', 'et il a couru'], caption: 'Une seule rose, et de taille normale. L’âne dit le contraire.' },
      { ...IL_ENTEND, image: 'dictee4', gloss: ['puis', 'a entendu', 'Bilâl', 'un bruit'], caption: '*Plouf.* Un tout petit *plouf*.' },
      { ...DANS_LE_PUITS, image: 'dictee5', gloss: ['et l’histoire', 'dans', 'le puits'], caption: 'Avec le stylo. Et les lunettes.' },
    ],
    band: { title: 'La feuille de vendredi', open: 'Chaque trait est un mot, chaque rond un piège. Un rond s’allume quand tu sais quoi faire.' },
    note: {
      title: 'Avant de comparer, relis-toi',
      points: ['Compte les mots. En manque-t-il un ?', 'Regarde les fins, une par une : ة ou ت, ى ou ي, et le « n » qui s’envole.', 'Cherche les hamzas, et regarde qui est assis à côté.'],
    },
    practice: {
      kind: 'choix',
      title: 'Tu as tout suivi ?',
      intro: 'Relis la phrase, puis touche.',
      rounds: [
        { ask: 'Qu’a écrit Bilâl ?', say: IL_ECRIT, choices: [LECON, HISTOIRE, COURRIER], answer: 1, explain: '*qiṣṣatan*, une histoire. À la porte 3, c’était une leçon.' },
        { ask: 'Sur quoi est-il monté ?', say: IL_MONTE, choices: [VELO, BALEINE, ANE], answer: 2, explain: '*ḥimâran*, un âne. Un vélo n’aurait rien vu.' },
        { ask: 'Qu’est-ce que l’âne a vu ?', say: L_ANE_COURT, choices: [ROSE, CHAT, POMME], answer: 0, explain: '*wardatan*, une rose. Pour un âne, c’est une excellente raison.' },
        { ask: 'Qu’est-ce que Bilâl a entendu ?', say: IL_ENTEND, choices: [QUESTION, BRUIT, CLOCHE], answer: 1, explain: '*ṣawtan*, un bruit. Il a mis un moment à comprendre lequel.' },
        { ask: 'Où est l’histoire, maintenant ?', say: DANS_LE_PUITS, choices: [PUITS, MAISON, LIVRE], answer: 0, explain: '*fi l-biʾri*, dans le puits. Voilà pourquoi il fallait l’écrire une deuxième fois.' },
      ],
    },
  },

  dictation: {
    title: 'On écrit',
    steps: [
      { title: 'Écoute', text: 'La phrase entière, les mains dans les poches. Cherche seulement combien il y a de mots.' },
      { title: 'Écris', text: 'Un mot à la fois, sur ta feuille ou au clavier. Au bout de chaque mot, arrête-toi, comme à l’exercice.' },
      { title: 'Compare', text: 'Quand ta phrase est finie, demande à voir. Le bon texte arrive, avec ce que Laylâ dessinait.' },
    ],
    lines: [
      [
        { ...ECRIRE.say },
        { ...BILAL, traps: [{ trap: 'tanwin', text: 'Tu entends un « n » au bout. Arrête-toi : *bilâl*. Il s’envole, donc il ne s’écrit pas.' }] },
        {
          ar: 'قِصَّةً',
          tr: 'qiṣṣatan',
          traps: [
            { trap: 'ta', text: 'Arrête-toi : *qiṣṣah*. Le « t » est rentré, c’est un ة, avec ses deux points.' },
            { trap: 'tanwin', text: 'À l’arrêt, on n’entend ni « n » ni « â ». Après le ة, il n’y a donc rien à écrire.' },
          ],
        },
      ],
      [{ ...PUIS }, { ...MONTER.say }, { ar: 'حِمَارًا', tr: 'ḥimâran', traps: [{ trap: 'tanwin', text: 'Arrête-toi : *ḥimârâ*. Le « n » s’envole, et un « â » prend sa place. C’est lui qu’on écrit : un alif.' }] }],
      [
        {
          ar: A_VU.ar,
          tr: A_VU.tr,
          traps: [
            { trap: 'hamza', text: '« a » devant la hamza, « a » derrière. « a » donne sa chaise : un alif.' },
            { trap: 'ya', text: 'La bouche s’ouvre, donc pas de points. Et celui-là se retient, car un alif ferait le même bruit.' },
          ],
        },
        { ar: L_ANE.ar, tr: L_ANE.tr },
        {
          ar: UNE_ROSE.ar,
          tr: UNE_ROSE.tr,
          traps: [
            { trap: 'ta', text: 'Arrête-toi : *wardah*. Le « t » est rentré, c’est un ة, avec ses deux points.' },
            { trap: 'tanwin', text: 'À l’arrêt, on n’entend ni « n » ni « â ». Un ة ne prend jamais d’alif.' },
          ],
        },
        { ar: 'وَجَرَى', tr: 'wa-jarâ', traps: [{ trap: 'ya', text: 'La bouche s’ouvre : les points tombent. Pense à يَجْرِي, il court. Et un alif ferait le même bruit, alors on le retient.' }] },
      ],
      [
        { ...PUIS },
        { ...ENTENDRE.say },
        { ...BILAL, traps: [{ trap: 'tanwin', text: 'Encore lui. À l’arrêt, *bilâl* : le « n » s’envole.' }] },
        {
          ar: UN_BRUIT.ar,
          tr: UN_BRUIT.tr,
          traps: [
            { trap: 'ta', text: 'Arrête-toi : le « t » est toujours là. C’est un ت, bien ouvert.' },
            { trap: 'tanwin', text: 'À l’arrêt, *ṣawtâ* : le « n » s’envole, et on entend « â ». On écrit un alif.' },
          ],
        },
      ],
      [
        { ar: 'وَالْقِصَّةُ', tr: 'wa-l-qiṣṣatu', traps: [{ trap: 'ta', text: 'Arrête-toi : *al-qiṣṣah*. Le « t » est rentré, c’est un ة, avec ses deux points.' }] },
        { ar: 'فِي', tr: 'fî', traps: [{ trap: 'ya', text: 'Tout seul, il se dit *fî* : on sourit, et les deux points tiennent.' }] },
        { ar: 'الْبِئْرِ', tr: 'al-biʾri', traps: [{ trap: 'hamza', text: '« i » devant la hamza, rien derrière. Personne ne bat « i » : ئ.' }] },
      ],
    ],
    traps: {
      ta: { name: 'Le « t » du bout', tab: 'ة ت' },
      ya: { name: 'Le « â » du bout', tab: 'ى ي' },
      hamza: { name: 'La chaise de la hamza', tab: 'ء' },
      tanwin: { name: 'Le « n » du bout', tab: 'ـٌ ن' },
    },
    done: {
      title: 'Mot pour mot',
      text: [
        'Yûsuf relit les cinq lignes à voix haute. À l’autre bout, personne ne parle. Puis on entend Bilâl : « C’est exactement ça. Et la rose a la bonne taille. »',
        'Laylâ aligne ses cinq dessins sur le bureau. Une phrase sous chacun, et l’histoire est entière. Celle-là, aucun puits ne l’aura.',
      ],
      whole: 'Écouter toute l’histoire',
      caught: 'Ce qui a essayé de te tromper',
      clear: 'Aucun piège n’a marché avec toi, cette fois. Recommence dans une semaine, pour voir.',
    },
  },

  keyboard: {
    tab: 'Le clavier',
    kicker: 'Vendredi, après l’école',
    title: 'Un clavier dans la poche',
    text: [
      'Yûsuf a un doute. « Écrire l’histoire sur une feuille, d’accord. Mais comment elle retourne à Médine ? » « Par le téléphone de Karîm, dit Laylâ. C’est la seule chose que son âne n’a jamais essayé de manger. » Il faudra donc la taper.',
      'Yûsuf ouvre le clavier arabe et cherche le ة. Il regarde sous le ت. Rien. Il appuie plus fort. Rien non plus. « Les touches ne sont pas rangées comme l’alphabet, dit Laylâ. Mais beaucoup de sœurs sont voisines. Regarde en haut, à droite : خ, ح, ج. »',
      '« Et celles que je ne vois pas ? » « Elles sont timides. Elles se cachent sous une autre. »',
    ],
    received: { from: 'Bilâl', phrase: ECRIS },
    missions: [
      { ask: 'Trouve le ة de مَدْرَسَة.', type: 'ة', hint: 'Il est au milieu de la troisième rangée.', done: 'Il a sa touche à lui. Ici, inutile de le chercher sous le ت.' },
      { ask: 'Trouve le ى de لَيْلَى.', type: 'ى', hint: 'Il est juste à gauche du ة.', done: 'Les deux premiers pièges sont voisins. C’est pratique.' },
      { ask: 'Écris أ, celle de أَسَدٌ.', type: 'أ', hint: 'Touche l’alif. Une bande s’ouvre au-dessus du clavier, avec tout ce qu’il cache.', done: 'Sur un vrai téléphone, garde le doigt sur l’alif, puis glisse jusqu’à elle. Le إ est au même endroit.' },
      { ask: 'Écris ئ, celle de بِئْرٌ.', type: 'ئ', hint: 'Elle a la forme d’un *yâʾ*. Elle se cache donc sous ي, et aussi sous ى.', done: 'ؤ et ء, elles, ont chacune leur touche, sur la troisième rangée.' },
      { ask: 'Pose les deux petits traits de *-an*, ceux de كِتَابًا.', type: '\u064B', hint: 'Tous les signes sont cachés sous le point, à droite de la barre d’espace.', done: 'Ils se tapent après leur lettre. On te lira très bien sans eux, mais tant que tu apprends, ils t’aident.' },
      { ask: 'Et maintenant, écris « merci » à Bilâl : *shukran*.', type: 'شكرا', say: MERCI, hint: 'Trois lettres, puis la fin. À l’arrêt, on entend « â » : tu sais quoi écrire.', done: 'Envoyé. Trois petits points se mettent à danser sur l’écran : Bilâl répond. Il répond longtemps, sans lunettes. Puis les points s’arrêtent, et le téléphone sonne.' },
    ],
    after: 'Il est six heures. Tourne la page : Bilâl t’attend.',
    signs: [
      { sign: '\u064E', say: dit('فَتْحَة', 'fatḥa') },
      { sign: '\u064F', say: dit('ضَمَّة', 'ḍamma') },
      { sign: '\u0650', say: dit('كَسْرَة', 'kasra') },
      { sign: '\u0651', say: dit('شَدَّة', 'shadda') },
      { sign: '\u0652', say: dit('سُكُون', 'sukûn') },
      { sign: '\u064B', say: TANWIN },
      { sign: '\u064C', say: TANWIN },
      { sign: '\u064D', say: TANWIN },
    ],
    notes: [
      {
        title: 'Ce que le téléphone fait tout seul',
        points: [
          'Tu tapes les lettres l’une après l’autre, et il les attache. Une seule touche suffit pour les quatre visages d’une lettre.',
          'La phrase part de la droite sans que tu aies rien à faire.',
          'Entre deux mots, touche la barre d’espace. Après وَ, jamais : il est collé au mot suivant.',
        ],
      },
      {
        title: 'Et sur ton téléphone ?',
        points: [
          'Ce clavier est dessiné d’après celui d’Android, dans sa version libre. Sur un autre téléphone, quelques touches auront changé de place.',
          'Il te manque une lettre ? Garde le doigt sur celle qui lui ressemble. Souvent, ses sœurs apparaissent au-dessus.',
        ],
      },
    ],
    phones: {
      title: 'Ajouter l’arabe à ton téléphone',
      text: ['Le clavier français ne s’en va pas : les deux restent là, et on passe de l’un à l’autre.'],
      items: [
        { name: 'Sur un iPhone', steps: ['Ouvre Réglages, puis Général, puis Clavier, puis Claviers.', 'Touche « Ajouter un clavier », et choisis l’arabe.', 'Pour passer d’un clavier à l’autre, garde le doigt sur le globe, ou sur le visage qui sourit.'] },
        { name: 'Sur Android, avec le clavier de Google', steps: ['Ouvre le clavier, puis sa roue dentée.', 'Touche « Langues », puis « Ajouter un clavier », et choisis l’arabe.', 'Pour passer d’un clavier à l’autre, garde le doigt sur la barre d’espace.'] },
      ],
    },
  },

  writing: {
    title: 'La main, maintenant',
    text: [
      'Jeudi soir. Laylâ montre un mot, compte jusqu’à trois, et le cache sous sa main. « Écris-le. » « Mais je ne le vois plus ! » « Demain non plus, tu ne le verras pas. »',
      'Yûsuf ferme les yeux. Le mot est encore là, un peu flou, avec sa hamza par terre. Il l’écrit vite, avant qu’il s’en aille.',
    ],
    build: {
      word: CIEL,
      steps: [
        { ink: 'سَـ', letter: 'س', syllable: 'a', text: '*sa*. Les trois dents du *sîn*, puis la main se tend.' },
        { ink: 'سَمَا', letter: 'م', syllable: 'aa', text: '*mâ*. Le *mîm*, tout rond, puis l’alif. Lui ne donne la main à personne.' },
        { ink: 'سَمَاءٌ', letter: 'ء', syllable: 'un', text: '*ʾun*. Un « â » long juste avant : la hamza reste par terre. Au-dessus, deux petits signes. Et surtout, pas de *nûn*.' },
      ],
    },
    tip: 'Dans رَأَى, il y a deux pièges en trois lettres : une hamza sur son alif, puis un *yâʾ* sans points. Commence par lui, et reviens-y demain.',
    trace: [
      { ...A_VU, bare: 'رأى' },
      { ...texte(HISTOIRE), bare: 'قصة' },
      { ...texte(PUITS), bare: 'بئر' },
      { ...texte(BRUIT), bare: 'صوت' },
    ],
    dictation: [texte(ECOLE), TETE, DU_LAIT],
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'Par la plume',
    text: [
      'Le téléphone est raccroché. Yûsuf regarde sa feuille. Ce matin, cette histoire n’existait que dans la voix de Bilâl. Maintenant, elle est écrite, et quelqu’un d’autre pourra la lire.',
      'Laylâ ouvre son Coran à la sourate 96, الْعَلَقُ, *al-ʿAlaq*. Elle commence par اقْرَأْ, « lis ». Trois versets plus loin, il est question d’écrire.',
    ],
    word: CELUI_QUI,
    spellings: [
      { where: 'Dans tes livres', ar: 'الَّذِي', text: 'avec ses deux points' },
      { where: 'Dans le Coran', ar: 'ٱلَّذِى', text: 'sans les points' },
    ],
    meaning: [
      '*Alladhî* veut dire « celui qui », ou « qui ». À la fin, on sourit : « î ». Dans l’écriture de tous les jours, on met donc les deux points.',
      'Dans beaucoup de Corans imprimés, tu verras ٱلَّذِى, sans ces points. Le mot est le même, et il se lit pareil. Le Coran a gardé sa propre écriture, voilà tout. Le « i » posé sous la lettre d’avant te dit comment lire.',
      'Et le petit signe sur l’alif, ٱ, tu le connais depuis la porte 10.',
    ],
    verse: { ar: 'الَّذِي عَلَّمَ بِالْقَلَمِ', tr: 'alladhî ʿallama bi-l-qalami', fr: 'qui a enseigné par la plume', source: 'Coran, sourate al-ʿAlaq (96), verset 4', recited: '096-004' },
    around: [
      'Le verset d’avant dit : « Lis ! Ton Seigneur est le Très Noble. » Celui-ci continue : c’est Lui qui a enseigné par la plume.',
      'عَلَّمَ, il a enseigné. بِ, « par », se colle au mot d’après, comme وَ. Et الْقَلَمُ vient de قَلَمٌ, que tu connais depuis la porte 6. Un stylo aujourd’hui, un roseau taillé autrefois.',
      'Dans بِالْقَلَمِ, l’alif est écrit, et personne ne le dit : *bi-l-qalami*. Le verset finit là. On s’arrête donc, et la dernière voyelle se tait : *bi-l-qalam*.',
    ],
    othersText: 'Trois versets que tu as déjà écoutés aux portes 8, 9 et 10. Relis-les : tu y verras maintenant autre chose.',
    others: [
      { ...phrase('وَفَاكِهَةً وَأَبًّا', 'wa-fâkihatan wa-abban', 'et des fruits, et de l’herbage'), source: 'Coran, sourate ʿAbasa (80), verset 31', recited: '080-031' },
      { ...phrase('وَالضُّحَىٰ', 'wa-ḍ-ḍuḥâ', 'Par la clarté du matin !'), source: 'Coran, sourate aḍ-Ḍuḥâ (93), verset 1', recited: '093-001' },
      { ...phrase('وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ', 'wa-ila s-samâʾi kayfa rufiʿat', 'et le ciel, comment il a été élevé'), source: 'Coran, sourate al-Ghâshiya (88), verset 18', recited: '088-018' },
    ],
    note: 'Dans le premier, deux mots finissent par *-an* : فَاكِهَةً, sans alif après son ة, et أَبًّا, avec le sien. Dans le deuxième, un « â » écrit sans points. Dans le troisième, une hamza par terre après un « â » long, السَّمَاءِ, et un verbe qui finit par ت : رُفِعَتْ.',
  },

  challenge: [
    { ask: 'Quel mot va avec l’image ?', image: 'puits', choices: [son(PORTE), son(PUITS), son(BRUIT)], answer: 1, explain: 'بِئْرٌ : un puits. صَوْتٌ, c’est un bruit.' },
    { ask: 'Dans quelle case le « t » disparaît-il à l’arrêt ?', choices: [son(BALEINE), son(MURES), son(POMME)], answer: 2, explain: 'تُفَّاحَةٌ : à l’arrêt, le ة se tait. Le ت de حُوتٌ et de تُوتٌ reste.' },
    { ask: 'Dans quelle case entend-on « î » à la fin ?', choices: [son(LAYLA), son(COURT), son(A_COURU)], answer: 1, explain: 'يَجْرِي : il court. Il a ses deux points, on sourit.' },
    { ask: '« Il a vu » : quelle case ?', choices: [son(A_VU), son(A_LU), son(A_COURU)], answer: 0, explain: 'رَأَى : il a vu. قَرَأَ, c’est « il a lu », et جَرَى, « il a couru ».' },
    { ask: 'Où la hamza est-elle par terre ?', choices: [son(SOURIS), son(AVION), son(LUMIERE)], answer: 2, explain: 'ضَوْءٌ : une lumière. Avant la hamza, il n’y a pas de voyelle pour la porter.' },
    { ask: 'Dans quelle case « i » a-t-il choisi la chaise ?', choices: [son(PUITS), son(QUESTION), son(TETE)], answer: 0, explain: 'بِئْرٌ : « i » devant la hamza, donc ئ. Dans سُؤَالٌ, c’est « u » qui gagne.' },
    { ask: 'Dans lequel écrit-on un vrai nûn ?', choices: [son(STYLO), son(CLOCHE), son(OEIL)], answer: 2, explain: 'عَيْنٌ : à l’arrêt, le « n » reste. Dans قَلَمٌ et جَرَسٌ, il s’envole.' },
    { ask: 'Lequel prend un alif au bout ?', choices: [son(UN_LIVRE), son(UNE_ROSE), son(DE_L_EAU)], answer: 0, explain: 'كِتَابًا : à l’arrêt, on entend « â ». Un ة ne prend pas d’alif, et مَاءً en a déjà un.' },
    { ask: 'Où est l’histoire ?', show: DANS_LE_PUITS.ar, choices: [{ label: 'dans un livre', ...son(LIVRE) }, { label: 'dans le puits', ...son(PUITS) }, { label: 'à la maison', ...son(MAISON) }], answer: 1, explain: 'فِي الْبِئْرِ : dans le puits.' },
    { ask: 'Un mot du Coran. Que veut-il dire ?', show: CELUI_QUI.ar, choices: [{ label: DERRIERE_ELLE.fr, ...son(DERRIERE_ELLE) }, { label: MOI.fr, ...son(MOI) }, { label: CELUI_QUI.fr, ...son(CELUI_QUI) }], answer: 2, explain: 'الَّذِي : celui qui, ou qui. On sourit à la fin, donc deux points.' },
  ],

  end: {
    count: 'Mardi, tu recopiais des mots. Aujourd’hui, tu as écrit cinq phrases que tu n’avais jamais vues. Tu sais :',
    title: 'Un seau, une grenouille',
    text: [
      'Samedi matin, Karîm est retourné au puits avec un seau et une corde. Il l’a remonté trois fois. La première fois, de l’eau. La deuxième, une grenouille. La troisième, la même grenouille, assise sur les lunettes de Bilâl. Et dessous, le carnet. Laylâ ressort son cinquième dessin. Elle y avait mis deux yeux, dans l’eau. « C’était pour remplir », dit-elle.',
      'Karîm a détaché les pages une par une, et il les a pendues au soleil, entre deux palmiers. Il envoie une photo. L’âne est juste à côté, et il regarde les pages de très près. « Il ne lit pas, écrit Karîm. Je le connais. Il attend qu’elles soient sèches. »',
      'Sous la photo, il a tapé une phrase. Celle-là, personne ne te la dicte.',
    ],
    image: 'sechoir',
    phrase: AU_SOLEIL,
    after: [
      'Yûsuf la lit d’un trait, puis il cherche les pièges, par habitude. Il en trouve deux, ة et ي. Pour le deuxième, il sourit exprès. « Et l’histoire du carnet, demande-t-il, celle qui sèche, elle raconte quoi ? » « Attends qu’elle soit sèche », dit Laylâ.',
      'Elle t’attend, bien sèche, derrière la porte 13, « Lire une histoire ». Et garde ta dictée. Dans une semaine, prends une feuille neuve, et laisse Bilâl recommencer.',
    ],
  },

  lesson: [
    {
      title: 'Écrire ce qu’on entend',
      level: 2,
      blocks: [
        { type: 'p', text: 'En arabe, chaque consonne a sa lettre, et une voyelle longue a la sienne. Les voyelles courtes se posent au-dessus ou au-dessous des lettres, et on peut s’en passer. Presque tout s’écrit donc comme on l’entend.' },
        { type: 'p', text: 'Une vieille règle aide pour le reste : on écrit un mot comme si on s’arrêtait dessus.' },
        { type: 'ul', items: ['Ce qui se tait dans un pont s’écrit quand même : وَالْحِمَارُ, *wa-l-ḥimâru*.', 'Une shadda ne double pas la lettre : ثُمَّ n’a qu’un *mîm*.', 'Quelques mots ont leurs habitudes. On les apprend un par un, en les lisant.'] },
      ],
    },
    {
      title: 'ة ou ت',
      level: 2,
      blocks: [
        { type: 'p', text: 'En route, les deux se disent « t ». À l’arrêt, le ة ne laisse qu’un souffle, et le ت reste.' },
        { type: 'ul', items: ['مَدْرَسَةٌ : *madrasatun*, puis *madrasah*.', 'بَيْتٌ : *baytun*, puis *bayt*.', 'ة ne se trouve qu’au bout d’un nom, après un « a ». Un verbe qui finit par « t » s’écrit toujours avec un ت : سَكَتَ.', 'Si quelque chose le suit, il s’ouvre : صَفْحَةٌ, صَفْحَتِي.'] },
      ],
    },
    {
      title: 'ى ou ي',
      level: 2,
      blocks: [
        { type: 'p', text: '« î » s’écrit avec deux points, « â » sans points.' },
        { type: 'ul', items: ['On entend « î » : أَبِي, يَجْرِي, فِي.', 'On entend « â » : لَيْلَى, جَرَى, رَأَى.', '« â » peut aussi être un alif : أَنَا, خَلْفَهَا. Le son est le même, ces mots se retiennent.', 'Un verbe qui finit par « î » au présent finit presque toujours par ى au passé : يَجْرِي, جَرَى.'] },
      ],
    },
    {
      title: 'La chaise de la hamza',
      level: 2,
      blocks: [
        { type: 'ul', items: ['Au début : un alif, avec la hamza dessus pour « a » et « u », dessous pour « i ». أَسَدٌ, أُذُنٌ, إِبْرَةٌ.', 'Au milieu : la voyelle la plus forte, celle d’avant ou la sienne. « i » donne ئ, « u » donne ؤ, « a » donne أ. بِئْرٌ, سُؤَالٌ, رَأْسٌ.', 'À la fin : la voyelle d’avant décide. قَرَأَ. Après une voyelle longue ou une lettre sans voyelle, la hamza reste par terre : سَمَاءٌ, ضَوْءٌ.'] },
        { type: 'p', text: 'Il existe d’autres cas, comme قِرَاءَةٌ, et quelques mots que les livres n’écrivent pas tous de la même façon. Un dictionnaire tranche.' },
      ],
    },
    {
      title: 'Le tanwîn et son alif',
      level: 2,
      blocks: [
        { type: 'p', text: 'Le « n » de *-un*, *-an* et *-in* s’entend, et ne s’écrit pas. À l’arrêt, il disparaît : كِتَابٌ, *kitâbun*, *kitâb*. Un vrai *nûn* reste : لِسَانٌ, *lisânun*, *lisân*.' },
        { type: 'ul', items: ['Avec *-an*, on ajoute un alif, parce qu’à l’arrêt on entend « â » : كِتَابًا, *kitâbâ*.', 'Pas après un ة : وَرْدَةً se dit *wardah* à l’arrêt.', 'Pas non plus après un alif et une hamza : مَاءً.'] },
      ],
    },
    {
      title: 'Au clavier',
      level: 2,
      blocks: [
        { type: 'p', text: 'On tape les lettres une par une, et le téléphone les attache. Sur le clavier de cette porte, dessiné d’après celui d’Android dans sa version libre :' },
        { type: 'ul', items: ['ة, ى, ء et ؤ ont leur touche, sur la troisième rangée.', 'أ, إ et آ sont cachées sous l’alif, et ئ sous ي ou ى : on garde le doigt sur la touche.', 'Les voyelles, la shadda et le tanwîn sont cachés sous le point.'] },
        { type: 'p', text: 'D’un téléphone à l’autre, quelques touches changent de place.' },
      ],
    },
  ],
} satisfies DoorStory
