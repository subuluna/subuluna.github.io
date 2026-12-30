/**
 * Porte 9, « La cachette de Ghâlib » : ذ ص ض ظ, les quatre dernières lettres. Au dos du jardin en papier, un chemin de pas mène à la cabane de Yûnus,
 * et six volets gardent la réponse : on lit la phrase, puis on ouvre. Sans lumière (ض), pas d'ombre (ظ) : c'est une ombre à grandes oreilles qui trahit Ghâlib.
 * La même mouche se pose sur le bras du dhâl et sur le tambour du ẓâʾ ; la bulle du ḍâd sort du savon du ṣâd.
 * L'alphabet est alors complet : une page de plus le range en entier et fait relire les portes d'avant.
 */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })

// Portes 1 à 8
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const GRAND = mot('grand', 'كَبِيرٌ', 'kabîrun', 'grand')
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const ECRIRE = mot('ecrire', 'كَتَبَ', 'kataba', 'il a écrit')
const MONTAGNE = mot('montagne', 'جَبَلٌ', 'jabalun', 'une montagne')
const DATTES = mot('dattes', 'تَمْرٌ', 'tamrun', 'des dattes')
const ANE = mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne')
const KARIM = mot('karim', 'كَرِيمٌ', 'karîmun', 'Karîm')
const CHAMEAU = mot('chameau', 'جَمَلٌ', 'jamalun', 'un chameau')
const OURS = mot('ours', 'دُبٌّ', 'dubbun', 'un ours')
const COURRIER = mot('courrier', 'رِسَالَةٌ', 'risâlatun', 'une lettre')
const CORDE = mot('corde', 'حَبْلٌ', 'ḥablun', 'une corde')
const SOURIRE = mot('sourire', 'تَبَسَّمَ', 'tabassama', 'il a souri')
const SUCRE = mot('sucre', 'سُكَّرٌ', 'sukkarun', 'du sucre')
const POULE = mot('poule', 'دَجَاجَةٌ', 'dajâjatun', 'une poule')
const PIGEON = mot('pigeon', 'حَمَامَةٌ', 'ḥamâmatun', 'un pigeon')
const LION = mot('lion', 'أَسَدٌ', 'asadun', 'un lion')
const POISSON = mot('poisson', 'سَمَكَةٌ', 'samakatun', 'un poisson')
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const MAIN = mot('main', 'يَدٌ', 'yadun', 'une main')
const NUIT = mot('nuit', 'لَيْلٌ', 'laylun', 'la nuit')
const ROSE = mot('rose', 'وَرْدَةٌ', 'wardatun', 'une rose')
const TENTE = mot('tente', 'خَيْمَةٌ', 'khaymatun', 'une tente')
const CHOUETTE = mot('chouette', 'بُومَةٌ', 'bûmatun', 'une chouette')
const ETOILE = mot('etoile', 'نَجْمٌ', 'najmun', 'une étoile')
const TUNIQUE = mot('tunique', 'ثَوْبٌ', 'thawbun', 'une tunique')
const LANGUE = mot('langue', 'لِسَانٌ', 'lisânun', 'une langue')
const LUNE = mot('lune', 'قَمَرٌ', 'qamarun', 'une lune')
const LANTERNE = mot('lanterne', 'قِنْدِيلٌ', 'qindîlun', 'une lanterne')
const LIRE = mot('lire', 'قَرَأَ', 'qaraʾa', 'il a lu')
const RIVIERE = mot('riviere', 'نَهْرٌ', 'nahrun', 'une rivière')
const CADEAU = mot('cadeau', 'هَدِيَّةٌ', 'hadiyyatun', 'un cadeau')
const PALMIER = mot('palmier', 'نَخْلَةٌ', 'nakhlatun', 'un palmier')
const ABEILLE = mot('abeille', 'نَحْلَةٌ', 'naḥlatun', 'une abeille')
const PLEURER = mot('pleurer', 'بَكَى', 'bakâ', 'il a pleuré')
const FROMAGE = mot('fromage', 'جُبْنٌ', 'jubnun', 'du fromage')
const ARBRE = mot('arbre', 'شَجَرَةٌ', 'shajaratun', 'un arbre')
const ELEPHANT = mot('elephant', 'فِيلٌ', 'fîlun', 'un éléphant')
const PAPILLON = mot('papillon', 'فَرَاشَةٌ', 'farâshatun', 'un papillon')
const NEZ = mot('nez', 'أَنْفٌ', 'anfun', 'un nez')
const BOUCHE = mot('bouche', 'فَمٌ', 'famun', 'une bouche')
const JARDIN = mot('jardin', 'حَدِيقَةٌ', 'ḥadîqatun', 'un jardin')
const CLE = mot('cle', 'مِفْتَاحٌ', 'miftâḥun', 'une clé')
const FLEUR = mot('fleur', 'زَهْرَةٌ', 'zahratun', 'une fleur')
const PAIN = mot('pain', 'خُبْزٌ', 'khubzun', 'du pain')
const AVION = mot('avion', 'طَائِرَةٌ', 'ṭâʾiratun', 'un avion')
const CANARD = mot('canard', 'بَطَّةٌ', 'baṭṭatun', 'un canard')
const PLUIE = mot('pluie', 'مَطَرٌ', 'maṭarun', 'de la pluie')
const OEIL = mot('oeil', 'عَيْنٌ', 'ʿaynun', 'un œil')
const CONTENT = mot('content', 'سَعِيدٌ', 'saʿîdun', 'content')
const GAZELLE = mot('gazelle', 'غَزَالٌ', 'ghazâlun', 'une gazelle')
const DISPARU = mot('disparu', 'غَابَ', 'ghâba', 'il a disparu')
const MON_FRERE = phrase('أَخِي', 'akhî', 'mon frère')
const YUNUS = phrase('يُونُسُ', 'yûnusu', 'Yûnus')
const YUSUF = phrase('يُوسُفُ', 'yûsufu', 'Yûsuf')
const DE = phrase('مِنْ', 'min', 'de')
const VERS = phrase('إِلَى', 'ilâ', 'à, jusqu’à')
const PUIS = phrase('ثُمَّ', 'thumma', 'puis')
const AVEC = phrase('مَعَ', 'maʿa', 'avec')
const LA_MAISON = phrase('الْبَيْتُ', 'al-baytu', 'la maison')
const LA_LUNE = phrase('الْقَمَرُ', 'al-qamaru', 'la lune')
const PORTE_DE_MA_MAISON = phrase('بَابُ دَارِي', 'bâbu dârî', 'la porte de ma maison')
const LIVRE_NEUF = phrase('كِتَابُ بِلَالٍ جَدِيدٌ', 'kitâbu bilâlin jadîdun', 'Le livre de Bilâl est neuf.')
const MONTE = phrase('رَكِبَ كَرِيمٌ حِمَارًا', 'rakiba karîmun ḥimâran', 'Karîm est monté sur un âne.')
const DESSINE = phrase('الْوَلَدُ يَرْسُمُ بَيْتًا', 'al-waladu yarsumu baytan', 'L’enfant dessine une maison.')
const LIT = phrase('قَرَأَ يُونُسُ كِتَابًا', 'qaraʾa yûnusu kitâban', 'Yûnus a lu un livre.')
const BOIT = phrase('شَرِبَ يُوسُفُ لَبَنًا', 'shariba yûsufu labanan', 'Yûsuf a bu du lait.')
const JOUENT = phrase('يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ', 'yalʿabu l-aṭfâlu fi l-ḥadîqati', 'Les enfants jouent dans le jardin.')

// Jamais montrés, mais faits des mêmes lettres
const CHEMIN = mot('chemin', 'طَرِيقٌ', 'ṭarîqun', 'un chemin')
const PLAN = mot('plan', 'خَرِيطَةٌ', 'kharîṭatun', 'un plan')
const PIED = mot('pied', 'قَدَمٌ', 'qadamun', 'un pied')
const TITRE = phrase('مِنَ الْحَدِيقَةِ إِلَى الْبَيْتِ', 'mina l-ḥadîqati ila l-bayti', 'Du jardin à la maison.')

// Dhâl
const BRAS = mot('bras', 'ذِرَاعٌ', 'dhirâʿun', 'un bras')
const MOUCHE = mot('mouche', 'ذُبَابَةٌ', 'dhubâbatun', 'une mouche')
const OREILLE = mot('oreille', 'أُذُنٌ', 'udhunun', 'une oreille')
const QUEUE = mot('queue', 'ذَيْلٌ', 'dhaylun', 'une queue')
const FENETRE = mot('fenetre', 'نَافِذَةٌ', 'nâfidhatun', 'une fenêtre')
const PARTIR = mot('partir', 'ذَهَبَ', 'dhahaba', 'il est parti')
const OR = phrase('ذَهَبٌ', 'dhahabun', 'de l’or')
const VOICI = phrase('هَذَا', 'hâdhâ', 'voici')
const VOICI_LA = phrase('هَذِهِ', 'hâdhihi', 'voici, devant un mot en ة')

// Ṣâd
const AMI = mot('ami', 'صَدِيقٌ', 'ṣadîqun', 'un ami')
const SAVON = mot('savon', 'صَابُونٌ', 'ṣâbûnun', 'du savon')
const GRIMPER = mot('grimper', 'صَعِدَ', 'ṣaʿida', 'il a grimpé')
const OISEAU = mot('moineau', 'عُصْفُورٌ', 'ʿuṣfûrun', 'un petit oiseau')
const PETIT = mot('minuscule', 'صَغِيرٌ', 'ṣaghîrun', 'petit')
const CAISSE = mot('caisse', 'صُنْدُوقٌ', 'ṣundûqun', 'une caisse')
const MON_AMI = phrase('صَدِيقِي', 'ṣadîqî', 'mon ami')
const ETE = phrase('الصَّيْفُ', 'aṣ-ṣayfu', 'l’été')
const EPEE = phrase('السَّيْفُ', 'as-sayfu', 'l’épée')

// Ḍâd
const LUMIERE = mot('lumiere', 'ضَوْءٌ', 'ḍawʾun', 'une lumière')
const INVITE = mot('invite', 'ضَيْفٌ', 'ḍayfun', 'un invité')
const RIRE = mot('rire', 'ضَحِكَ', 'ḍaḥika', 'il a ri')
const OEUF = mot('oeuf', 'بَيْضَةٌ', 'bayḍatun', 'un œuf')
const GRENOUILLE = mot('grenouille', 'ضِفْدَعٌ', 'ḍifdaʿun', 'une grenouille')
const TERRE = mot('terre', 'أَرْضٌ', 'arḍun', 'la terre')
const MONTRER = phrase('دَلَّ', 'dalla', 'il a montré le chemin')
const PERDRE = phrase('ضَلَّ', 'ḍalla', 'il s’est perdu')
const LANGUE_DU_DAD = phrase('لُغَةُ الضَّادِ', 'lughatu ḍ-ḍâdi', 'la langue du *ḍâd*')

// Ẓâʾ
const OMBRE = mot('ombre', 'ظِلٌّ', 'ẓillun', 'une ombre')
const APPARAITRE = mot('apparaitre', 'ظَهَرَ', 'ẓahara', 'il est apparu')
const LUNETTES = mot('lunettes', 'نَظَّارَةٌ', 'naẓẓâratun', 'des lunettes')
const PARAPLUIE = mot('parapluie', 'مِظَلَّةٌ', 'miẓallatun', 'un parapluie')
const ENVELOPPE = mot('enveloppe', 'ظَرْفٌ', 'ẓarfun', 'une enveloppe')
const PAR_COEUR = mot('parcoeur', 'حَفِظَ', 'ḥafiẓa', 'il a appris par cœur')
const DOS = phrase('ظَهْرٌ', 'ẓahrun', 'un dos')
const MIDI = phrase('صَلَاةُ الظُّهْرِ', 'ṣalâtu ẓ-ẓuhri', 'la prière de midi')

const PARTI = phrase('ذَهَبَ صَدِيقِي مَعَ أَخِي', 'dhahaba ṣadîqî maʿa akhî', 'Mon ami est parti avec mon frère.')
const CABANE = phrase('هَذَا بَيْتُ أَخِي', 'hâdhâ baytu akhî', 'Voici la maison de mon frère.')
const GRIMPE = phrase('صَعِدَ غَالِبٌ إِلَى الْبَيْتِ', 'ṣaʿida ghâlibun ila l-bayti', 'Ghâlib a grimpé jusqu’à la maison.')
const ECLAIREE = phrase('فِي الْبَيْتِ ضَوْءٌ', 'fi l-bayti ḍawʾun', 'Il y a une lumière dans la maison.')
const GRANDE_OMBRE = phrase('ظِلُّ الْحِمَارِ كَبِيرٌ', 'ẓillu l-ḥimâri kabîrun', 'L’ombre de l’âne est grande.')
const APPARU = phrase('ظَهَرَ غَالِبٌ', 'ẓahara ghâlibun', 'Ghâlib est apparu.')

const UNE_OMBRE = phrase('ظِلٍّ', 'ẓillin', 'une ombre')
/** Ouvert à la porte 7, avec deux lettres pâles. */
const ONZE_ETOILES = phrase(
  'إِذْ قَالَ يُوسُفُ لِأَبِيهِ يَا أَبَتِ إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَالشَّمْسَ وَالْقَمَرَ رَأَيْتُهُمْ لِي سَاجِدِينَ',
  'idh qâla yûsufu li-abîhi yâ abati innî raʾaytu aḥada ʿashara kawkaban wa-sh-shamsa wa-l-qamara raʾaytuhum lî sâjidîna',
  'Quand Yûsuf dit à son père : Ô mon père, j’ai vu onze étoiles, et le soleil, et la lune. Je les ai vus prosternés devant moi.',
)

export default {
  cover: {
    image: 'chemin',
    text: [
      'Retourner un jardin, ce n’est pas si simple. L’arbre se couche, la grosse fleur se plie en deux, le nuage se prend dans la grille. Laylâ aplatit tout du plat de la main. Voilà le dos de la carte.',
      'Un chemin au crayon part du bas, tourne, passe une rivière et grimpe jusqu’en haut. Des pas le suivent, des petits et des grands, toujours côte à côte. Au bord du chemin, Karîm a collé six volets en papier, avec une phrase sur chacun.',
      'Yûsuf glisse un ongle sous le premier. Laylâ pose la main dessus. « On lit. Après, on ouvre. » Dans un coin, elle a vu quelques lignes de Bilâl.',
    ],
    letter: { text: 'P.-S. Ça y est, je l’ai trouvé ! Il suffisait de retourner la carte. Karîm est formel : un volet ne s’ouvre que si l’on a lu sa phrase à voix haute. J’ai triché au cinquième. C’était le soir, j’étais tout seul, et j’ai eu très peur.', from: 'Bilâl' },
    after: ['« Quatre lettres pâles », compte Yûsuf. « Ce sont les dernières », dit Laylâ. « Les dernières de la carte ? » « Les dernières tout court. Après celles-là, il n’y en a plus. »', 'Yûsuf regarde les quatre lettres. Il n’avait pas pensé que ça finirait un jour.'],
    people: [
      { who: 'yusuf', name: 'Yûsuf', text: 'a déjà un ongle sous le premier volet.' },
      { who: 'layla', name: 'Laylâ', text: 'a déjà la main posée dessus.' },
      { who: 'yunus', name: 'Yûnus', text: 'a une cabane, une lanterne, et la réponse. Personne n’a pensé à la lui demander.' },
      { who: 'ghalib', name: 'Ghâlib', text: 'n’est toujours pas là. Voici sa casquette.' },
    ],
    goals: ['lire ذ, ص, ض et ظ, les quatre dernières lettres', 'distinguer ذ et ظ, د et ض, س et ص', 'dire « voici » et « il y a »', 'raconter qui est parti, avec qui, et jusqu’où', 'nommer les vingt-huit lettres, dans l’ordre'],
    path: [
      { kicker: 'une journée', phrase: BOIT },
      { kicker: 'un jardin', phrase: JOUENT },
      { kicker: 'un ami', phrase: PARTI },
    ],
  },

  before: {
    title: 'Avant d’ouvrir',
    text: ['En haut de la carte, Karîm a écrit un titre. Il l’a souligné deux fois, la seconde un peu de travers. On n’y voit pas une seule lettre pâle.', '« Échauffe-toi d’abord », dit Laylâ. Elle prend un mot à chaque porte, de la troisième à la huitième, et les aligne sur la table.'],
    words: [GRAND, ANE, MAISON, LANTERNE, ARBRE, JARDIN],
    fresh: { title: 'Trois mots au bord du chemin', text: 'Personne ne te les a montrés, mais tu connais toutes leurs lettres. Karîm les a écrits là où il restait de la place.', words: [CHEMIN, PLAN, PIED] },
    notes: [
      {
        title: 'Les petits mots du voyage',
        words: [
          { ...son(DE), fr: DE.fr },
          { ...son(VERS), fr: VERS.fr },
          { ...son(AVEC), fr: AVEC.fr },
          { ...son(PUIS), fr: PUIS.fr },
        ],
        points: [
          'مِنْ dit d’où l’on part. إِلَى dit où l’on va. مَعَ dit avec qui. Et ثُمَّ fait avancer l’histoire. Avec ces quatre mots, on raconte n’importe quel voyage.',
          'Devant الْ, مِنْ prend un petit « a », pour ne pas trébucher : مِنَ الْبَيْتِ, *mina l-bayti*, de la maison.',
          'Après مِنْ, إِلَى et مَعَ, le mot finit en « i », comme après فِي.',
        ],
      },
    ],
    pair: {
      title: 'D’où, et jusqu’où',
      phrase: TITRE,
      text: 'C’est le titre souligné deux fois. Un départ, une arrivée, et aucun verbe : un titre n’en a pas besoin. « Quelle maison ? » demande Yûsuf. Il suit le chemin du doigt. Au bout, il n’y a qu’un arbre.',
    },
    practice: {
      kind: 'choix',
      title: 'Tu t’en souviens ?',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Qu’est-ce que c’est ?', say: CHEMIN.say, choices: [RIVIERE, CHEMIN, JARDIN], answer: 1, explain: '*ṭarîqun*, un chemin. Le tambour au début, la grenouille au bout.' },
        { ask: '« Jusqu’à » : quelle case ?', choices: [son(VERS), son(DE), son(AVEC)], answer: 0, hint: 'Il commence par une *hamza*, assise sous son alif.', explain: '*ilâ*, jusqu’à. مِنْ, c’est le départ.' },
        { ask: 'Et ici ?', say: PIED.say, choices: [MAIN, NEZ, PIED], answer: 2, explain: '*qadamun*, un pied. Il y en a partout sur la carte, des petits et des grands.' },
        { ask: 'Tu racontes ton voyage. « Et après ? » Quel mot dis-tu ?', choices: [son(AVEC), son(PUIS)], answer: 1, hint: 'Cherche les trois points du *thâʾ*.', explain: '*thumma*, puis. Pour le dire, ta langue passe un peu entre les dents. Retiens ce geste : tu vas en avoir besoin.' },
        { ask: 'Lis, puis touche l’image.', say: PLAN.say, choices: [PLAN, LIVRE, COURRIER], answer: 0, explain: '*kharîṭatun*, un plan. C’est ce que Yûsuf a sous les yeux.' },
      ],
    },
    start: 'Douze mots sur dix-neuf. Jamais tu n’en avais lu autant avant de commencer. Pour les sept autres, il te manque quatre lettres, et ce sont les dernières.',
  },

  letters: [
    {
      letter: 'ذ',
      title: 'Une mouche sur le bras',
      text: [
        'Au premier tournant, Karîm a dessiné un poteau. Un bras en bois y montre la route, et quelqu’un s’est posé dessus.',
        '« Une mouche », dit Yûsuf. Puis il regarde le début du premier volet : un *dâl*, avec un point. « La même mouche ! »',
        '« Et elle fait *zzz* ? » « Non, ça, c’était l’abeille de la porte 8. » Laylâ sort un tout petit bout de langue entre ses dents. « La mouche, elle, chatouille : *dha.* »',
        'Yûsuf essaie. *Dha, dha, dha.* Dans la pièce d’à côté, quelqu’un cherche la tapette à mouches.',
      ],
      memo: { image: 'mouche', text: 'Un bras plié, une mouche dessus : le *dhâl* est un *dâl* qui chatouille le bout de la langue.' },
      mouth: 'c’est le « th » de l’anglais *this*. Le bout de la langue passe à peine entre les dents, comme pour le ث, mais cette fois la voix vibre. Si tu entends un « z », c’est que ta langue est rentrée.',
      hands: 'C’est un *dâl* avec un point, et elle se tient comme lui. Elle prend la main de la lettre d’avant, jamais celle de la lettre d’après. Il y en a deux dans لَذِيذٌ, « délicieux ».',
      words: [BRAS, MOUCHE, OREILLE, QUEUE, FENETRE, PARTIR],
      notes: [
        {
          title: 'Un départ, ou un trésor',
          words: [
            { ...son(PARTIR), fr: PARTIR.fr },
            { ...son(OR), fr: OR.fr },
          ],
          points: ['Les mêmes trois lettres, dans le même ordre. Seul le dernier signe change. Avec un « a » au bout, quelqu’un s’en va. Avec un tanwîn, voilà de l’or.', 'S’il part en ce moment, un *yâʾ* passe devant : يَذْهَبُ, *yadhhabu*, il part. C’est le chemin de لَعِبَ et يَلْعَبُ.'],
        },
        {
          title: 'Voici',
          words: [
            { ...son(VOICI), fr: VOICI.fr },
            { ...son(VOICI_LA), fr: VOICI_LA.fr },
          ],
          points: [
            'هَذَا montre quelque chose du doigt. هَذَا بَيْتٌ, voici une maison, ou bien « c’est une maison ». Comme toujours, « est » ne s’écrit pas.',
            'Son premier « â » est long, et pourtant aucun alif n’est écrit. C’est un alif fantôme : on l’entend, on ne le voit pas.',
            'Si le mot finit par un ة, on dit هَذِهِ : هَذِهِ نَافِذَةٌ, *hâdhihi nâfidhatun*, voici une fenêtre.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Avec ou sans mouche ?',
        intro: 'Un point au-dessus : *dha*. Rien du tout : *da*.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: MOUCHE.say, choices: [ABEILLE, PAPILLON, MOUCHE], answer: 2, explain: '*dhubâbatun*, une mouche. Elle s’est posée sur la première lettre de son nom.' },
          { ask: '« De l’or » : quelle case ?', choices: [son(OR), son(PARTIR)], answer: 0, hint: 'Regarde tout au bout : il te faut un tanwîn.', explain: '*dhahabun*, de l’or. ذَهَبَ, c’est « il est parti ».' },
          { ask: 'Et ici ?', say: OREILLE.say, choices: [OEIL, OREILLE, BOUCHE], answer: 1, explain: '*udhunun*, une oreille. Garde-la en tête : tu vas bientôt en revoir deux.' },
          { ask: 'Tu montres une fenêtre du doigt. Quel mot dis-tu ?', choices: [son(VOICI), son(VOICI_LA)], answer: 1, hint: 'En arabe, « fenêtre » finit par un ة.', explain: '*hâdhihi*, parce que نَافِذَةٌ finit par un ة. Devant بَيْتٌ, on dirait هَذَا.' },
          { ask: 'Lis, puis touche l’image.', say: QUEUE.say, choices: [QUEUE, NUIT, BRAS], answer: 0, explain: '*dhaylun*, une queue. لَيْلٌ, c’est la nuit : une seule lettre les sépare.' },
        ],
      },
      reward: { text: 'Deux mots de plus, et déjà un volet qu’on lit en entier. Il est au bout du chemin, au pied de l’arbre.', word: CABANE, after: '« La maison, c’est la cabane ! » dit Yûsuf. Elle était là depuis le début, cachée dans les feuilles. Voilà où mène le chemin. Reste à savoir qui l’a pris.' },
    },

    {
      letter: 'ص',
      title: 'Le savon de Yûnus',
      text: [
        'Sous l’échelle de la cabane, il y a une bassine, et un savon posé sur le bord. « On se lave avant de monter ? » dit Yûsuf. « Il y a toute une caisse de livres, là-haut, répond Laylâ. Moi, je comprends Yûnus. »',
        'La même lettre pâle commence deux mots, sur deux volets : une boucle couchée, toute lisse. « Le savon ! » Laylâ la dessine seule dans son carnet. Cette fois, il y a aussi la bassine, un grand creux sous la ligne.',
        '« Un savon, ça glisse, dit Yûsuf. *Sss.* » « Oui, mais plus grave. Creuse la langue, comme pour le tambour. » Il met ses mains en rond devant sa bouche : *ṣa.* On dirait un *s* au fond d’un puits.',
      ],
      memo: { image: 'savon', text: 'Un savon posé au bord d’une bassine : le *ṣâd* glisse comme un « s », mais un gros « s », bien grave.' },
      mouth: 'dis « sss », puis creuse la langue et recule-la, comme tu l’as fait pour le ط. Le sifflement s’assombrit, et la voyelle d’à côté aussi : c’est encore le « a » de « pâte ». Avec nos lettres, on met un point dessous : *ṣ*.',
      hands: 'Elle donne la main des deux côtés. Après la boucle, il y a toujours une petite dent : c’est elle qui la distingue du ط. Au bout du mot, la bassine s’ouvre sous la ligne, comme dans قَمِيصٌ, « un qamis ».',
      words: [AMI, SAVON, GRIMPER, OISEAU, PETIT, CAISSE],
      notes: [
        {
          title: 'Un ami, mon ami',
          words: [
            { ...son(AMI), fr: AMI.fr },
            { ...son(MON_AMI), fr: MON_AMI.fr },
          ],
          points: ['Le petit « î » de كِتَابِي et de أَخِي est revenu : صَدِيقِي, mon ami.', 'صَدِيقٌ sort d’un moule que tu connais bien : un « a », puis un long « î ». كَبِيرٌ, grand. جَدِيدٌ, neuf. سَعِيدٌ, content. Et maintenant صَغِيرٌ, petit.'],
          travel: 'dis *ṣâbûn*, puis « savon ». C’est le même vieux mot latin, *sapo*. Il est parti de Rome, et il a pris deux routes.',
        },
        {
          title: 'L’été, ou l’épée ?',
          words: [
            { ...son(ETE), fr: ETE.fr },
            { ...son(EPEE), fr: EPEE.fr },
          ],
          points: ['Une seule lettre change, et c’est ta langue qui décide : creusée pour l’été, à plat pour l’épée. Avant les vacances, articule.', 'Écoute surtout la voyelle. Après le *sîn*, le « a » est clair. Après le *ṣâd*, il s’assombrit.', 'Les deux lettres sont dans le camp du soleil. Devant elles, le *lâm* se tait.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Des dents, ou un savon ?',
        intro: 'Trois petites dents : un « s » clair. Un savon : un « s » grave.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: OISEAU.say, choices: [PIGEON, OISEAU, CHOUETTE], answer: 1, explain: '*ʿuṣfûrun*, un petit oiseau. Il commence par le bec ouvert du *ʿayn*.' },
          { ask: '« L’été » : quelle case ?', choices: [son(ETE), son(EPEE)], answer: 0, hint: 'Cherche le savon, pas les trois petites dents.', explain: '*aṣ-ṣayfu*, l’été. السَّيْفُ, c’est l’épée.' },
          { ask: 'Et ici ?', say: SAVON.say, choices: [FROMAGE, SUCRE, SAVON], answer: 2, explain: '*ṣâbûnun*, du savon. Si tu as faim, prends plutôt les deux autres.' },
          { ask: '« Mon ami » : quelle case ?', choices: [son(MON_FRERE), son(MON_AMI), son(AMI)], answer: 1, hint: 'Cherche le savon au début, et le « î » au bout.', explain: '*ṣadîqî*, mon ami. أَخِي, c’est mon frère.' },
          { ask: 'Lis, puis touche l’image.', say: PETIT.say, choices: [PETIT, GRAND, CONTENT], answer: 0, explain: '*ṣaghîrun*, petit. كَبِيرٌ, grand. Les deux mots sortent du même moule.' },
        ],
      },
      reward: { text: 'La réponse de Karîm est enfin entière. Et juste après, un autre volet s’éclaire : *ṣaʿida ghâlibun ila l-bayti.*', word: PARTI, after: '« Ghâlib est parti avec Yûnus ! dit Yûsuf. Il s’est lavé les mains, il a pris l’échelle, et personne n’a prévenu Karîm. »' },
    },

    {
      letter: 'ض',
      title: 'La bulle éclate',
      text: [
        'À partir du quatrième volet, il fait nuit. Karîm a tout colorié en bleu foncé, sauf la lune et un petit carré jaune, là-haut, dans les feuilles.',
        'Du savon, une bulle s’est envolée. Elle monte vers le carré jaune. « Le savon, avec une bulle au-dessus, dit Yûsuf. Ça fait encore *s* ? »',
        '« Suis-la jusqu’au bout », dit Laylâ. La bulle touche une branche. *Ḍa !*',
        '« Le savon glisse, la bulle éclate, dit Laylâ. C’est un *d*, mais un gros *d*, bien grave. » Yûsuf fait éclater toutes les autres avec sa langue, une par une. *Ḍa, ḍa, ḍa.*',
      ],
      memo: { image: 'bulle', text: 'Une bulle monte du savon, et éclate : le *ḍâd* est un « d », mais un gros « d », bien grave.' },
      mouth: 'c’est un « d » que l’on creuse. Pose la langue comme pour un « d », puis recule-la et laisse son bord s’appuyer contre les grosses dents du haut. La voyelle s’assombrit avec lui. Avec nos lettres, on met un point dessous : *ḍ*.',
      hands: 'Exactement celles du *ṣâd* : la boucle, la petite dent, et la bassine au bout du mot, comme dans عَضَّ, « il a mordu ». Seule la bulle les sépare.',
      words: [LUMIERE, INVITE, RIRE, OEUF, GRENOUILLE, TERRE],
      notes: [
        {
          title: 'Montrer le chemin, ou le perdre',
          words: [
            { ...son(MONTRER), fr: MONTRER.fr },
            { ...son(PERDRE), fr: PERDRE.fr },
          ],
          points: ['Avec un « d » clair, tu aides quelqu’un. Avec un « d » grave, c’est toi qu’il faut aider.', 'ضِفْدَعٌ a les deux dans le même mot : *ḍif*, puis *daʿ*. Dis-le lentement. Ta langue se creuse, puis elle s’aplatit.'],
        },
        {
          title: 'La langue du ḍâd',
          words: [{ ...son(LANGUE_DU_DAD), fr: LANGUE_DU_DAD.fr }],
          points: ['C’est l’autre nom de l’arabe. Les premiers grammairiens pensaient qu’aucune autre langue n’avait ce son.', 'Alors prends ton temps avec lui. Il demande de l’entraînement, même à ceux qui parlent arabe depuis toujours.'],
          travel: 'en français, « ramadan » se dit avec un « d » tout simple. En arabe, c’est un *ḍâd* : رَمَضَانُ. Tu peux maintenant le lui rendre.',
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Savon ou bulle ?',
        intro: 'Rien au-dessus : *ṣa*, ça glisse. Une bulle : *ḍa*, ça éclate.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: OEUF.say, choices: [POULE, OEUF, FROMAGE], answer: 1, explain: '*bayḍatun*, un œuf. La bulle est au milieu.' },
          { ask: 'Il t’a indiqué la route. Qu’a-t-il fait ?', choices: [son(PERDRE), son(MONTRER)], answer: 1, hint: 'Il te faut le « d » clair : ni savon, ni bulle.', explain: '*dalla*, il a montré le chemin. ضَلَّ, c’est « il s’est perdu ».' },
          { ask: 'Et ici ?', say: GRENOUILLE.say, choices: [GRENOUILLE, POISSON, CANARD], answer: 0, explain: '*ḍifdaʿun*, une grenouille. Un « d » grave pour sauter, un « d » clair pour retomber.' },
          { ask: '« Un invité » : quelle case ?', choices: [son(ETE), son(INVITE)], answer: 1, hint: 'Cherche la bulle, juste au-dessus du savon.', explain: '*ḍayfun*, un invité. الصَّيْفُ, c’est l’été. Une bulle de plus, et quelqu’un sonne à la porte.' },
          { ask: 'Lis, puis touche l’image.', say: RIRE.say, choices: [PLEURER, SOURIRE, RIRE], answer: 2, explain: '*ḍaḥika*, il a ri. تَبَسَّمَ, il a souri : c’est pareil, sans le bruit.' },
        ],
      },
      reward: { text: 'Un seul mot de plus, et un volet tout entier.', word: ECLAIREE, after: 'Karîm cherche depuis le goûter. Une lumière à la cabane, ce n’est pas rare : Yûnus y lit tous les soirs. Mais là-haut, quelqu’un vient de rire. Et Yûnus ne rit jamais tout seul.' },
    },

    {
      letter: 'ظ',
      title: 'La dernière case',
      text: [
        'Il reste deux volets, et une seule lettre. Yûsuf reconnaît la boucle et la baguette. « Le tambour ! Et regarde qui s’est posé dessus. » C’est la mouche du premier tournant.',
        '« Alors tu sais déjà la dire, répond Laylâ. La mouche met ta langue entre les dents. Le tambour rend le son grave. » Yûsuf fait les deux à la fois. *Ẓa.*',
        'Il attend. Pour une fois, Laylâ ne corrige rien. Elle ouvre son carnet à la dernière page, et pose le doigt sur la seule case encore vide.',
        '« Vas-y, dit-elle. Écris-la. »',
      ],
      memo: { image: 'tambourmouche', text: 'La mouche du *dhâl* sur le tambour du *ṭâʾ* : le *ẓâʾ* prend la langue de l’une et la voix grave de l’autre.' },
      mouth: 'fais un *dhâl*, le bout de la langue entre les dents. Sans la rentrer, creuse-la : *dha* devient *ẓa*. Avec nos lettres, on écrit *ẓ*, mais il n’y a aucun « z » dedans.',
      hands: 'Elle se tient comme le *ṭâʾ* : la boucle et la baguette ne bougent jamais, et elle donne la main des deux côtés. Seule la mouche les sépare.',
      words: [OMBRE, APPARAITRE, LUNETTES, PARAPLUIE, ENVELOPPE, PAR_COEUR],
      notes: [
        {
          title: 'Disparu, parti, apparu',
          words: [
            { ...son(DISPARU), fr: DISPARU.fr },
            { ...son(PARTIR), fr: PARTIR.fr },
            { ...son(APPARAITRE), fr: APPARAITRE.fr },
          ],
          points: ['Toute l’histoire de Ghâlib tient dans ces trois mots.', 'Compare ذَهَبَ et ظَهَرَ. Pour les deux, le bout de la langue passe entre les dents. Dans le premier, elle reste à plat. Dans le second, elle se creuse.'],
        },
        {
          title: 'Le dos, et midi',
          words: [
            { ...son(DOS), fr: DOS.fr },
            { ...son(MIDI), fr: MIDI.fr },
          ],
          points: ['Les trois lettres de ظَهَرَ servent encore. Change les voyelles : ظَهْرٌ, c’est un dos, comme celui de la carte. ظُهْرٌ, c’est midi.', 'À midi, ton ombre est toute petite. Le soir, elle est plus grande que toi. Garde ça pour le cinquième volet.'],
          travel: 'le « nadir », c’est le point du ciel juste sous tes pieds. Le mot vient de نَظِيرٌ, « en face » : en face du zénith.',
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Où est la mouche ?',
        intro: 'Sur le bras : *dha*, clair. Sur le tambour : *ẓa*, grave.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: LUNETTES.say, choices: [LUNETTES, OEIL, FENETRE], answer: 0, explain: '*naẓẓâratun*, des lunettes. La shadda fait durer le *ẓâʾ*.' },
          { ask: '« Il est apparu » : quelle case ?', choices: [son(PARTIR), son(DISPARU), son(APPARAITRE)], answer: 2, hint: 'Cherche la mouche sur le tambour.', explain: '*ẓahara*, il est apparu. ذَهَبَ, il est parti. غَابَ, il a disparu.' },
          { ask: 'Et ici ?', say: PARAPLUIE.say, choices: [PLUIE, PARAPLUIE, TENTE], answer: 1, explain: '*miẓallatun*, un parapluie. Il y a une ombre dedans, ظِلٌّ : quand il fait beau, c’est aussi un parasol.' },
          { ask: '« Un dos » : quelle case ?', choices: [son(RIVIERE), son(DOS)], answer: 1, hint: 'Le tambour est au début du mot.', explain: '*ẓahrun*, un dos. نَهْرٌ, c’est une rivière.' },
          { ask: 'Lis, puis touche l’image.', say: PAR_COEUR.say, choices: [PAR_COEUR, LIRE, ECRIRE], answer: 0, explain: '*ḥafiẓa*, il a appris par cœur. Celui qui garde tout le Coran dans sa mémoire est un حَافِظٌ, un *ḥâfiẓ*.' },
        ],
      },
      reward: { text: 'Dix-neuf mots sur dix-neuf. Il n’y a plus rien de pâle sur la carte. Yûsuf lit l’avant-dernier volet, et il baisse la voix.', word: GRANDE_OMBRE, after: 'L’âne ? Il est en bas, avec Karîm. Alors qui est là-haut, derrière le rideau, avec deux oreilles immenses ? Il reste un volet. *Ẓahara ghâlibun.* Tourne la page.' },
    },
  ],

  photos: {
    tab: 'Volets',
    kicker: 'Dix-neuf mots, six phrases',
    title: 'Les six volets',
    text: ['Laylâ retire sa main. « Tu as tout lu, dit-elle. Ouvre. »', 'Yûsuf commence par le bas, là où commencent les pas. Il ne va pas vite. Maintenant qu’il a le droit, il voudrait que ça dure.'],
    flaps: true,
    items: [
      { ...PARTI, image: 'coteacote', gloss: ['est parti', 'mon ami', 'avec', 'mon frère'], caption: 'Un grand dos, un petit dos, et leurs pas derrière eux.' },
      { ...CABANE, image: 'piedarbre', gloss: ['voici', 'la maison', 'de mon frère'], caption: 'Une échelle, une chouette, une lanterne. Tu la connais depuis la porte 6. Cette fois, il fait jour.' },
      { ...GRIMPE, image: 'mainspropres', gloss: ['a grimpé', 'Ghâlib', 'jusqu’à', 'la maison'], caption: 'Les mains propres, et sans sa casquette.' },
      { ...ECLAIREE, image: 'carrejaune', gloss: ['dans', 'la maison', 'une lumière'], caption: 'Karîm est en bas. Il cherche depuis le goûter.' },
      { ...GRANDE_OMBRE, image: 'grandeombre', gloss: ['l’ombre', 'de l’âne', 'grande'], caption: 'Le vrai âne la regarde d’en bas. Il n’est pas très rassuré.' },
      { ...APPARU, image: 'deuxmains', gloss: ['est apparu', 'Ghâlib'], caption: 'Une lanterne, deux mains, et voilà un âne.' },
    ],
    band: { title: 'Les six volets', open: 'le volet est à toi. Tu l’ouvriras page « Volets ».' },
    note: {
      title: 'Trois façons de commencer',
      points: [
        'Par ce qui est arrivé : ذَهَبَ صَدِيقِي, صَعِدَ غَالِبٌ, ظَهَرَ غَالِبٌ. Le verbe d’abord, la personne ensuite.',
        'Par ce que l’on montre : هَذَا بَيْتُ أَخِي. Ou par ce dont on parle : ظِلُّ الْحِمَارِ كَبِيرٌ.',
        'Par l’endroit : فِي الْبَيْتِ ضَوْءٌ. Mot à mot, « dans la maison, une lumière ». C’est ainsi que l’on dit « il y a ».',
      ],
      travel: 'صِفْرٌ veut dire « zéro ». Le français l’a pris deux fois : c’est « zéro », et c’est aussi « chiffre ».',
    },
    tell: { title: 'Raconte la partie', text: 'Referme les volets. Lis les six phrases à la suite, à voix haute. Puis raconte avec tes mots : qui est parti, avec qui, où, et comment on l’a retrouvé.' },
    practice: {
      kind: 'choix',
      title: 'As-tu tout compris ?',
      intro: 'Relis la phrase, puis réponds.',
      rounds: [
        { ask: 'Avec qui Ghâlib est-il parti ?', say: PARTI, choices: [son(YUSUF), son(YUNUS), son(KARIM)], answer: 1, hint: 'C’est Karîm qui écrit « mon frère ». Comment s’appelle son frère ?', explain: '*yûnusu*. Sous le crayon de Karîm, « mon frère », c’est Yûnus.' },
        { ask: 'Jusqu’où Ghâlib a-t-il grimpé ?', say: GRIMPE, choices: [MAISON, MONTAGNE, PALMIER], answer: 0, explain: '*ila l-bayti*, jusqu’à la maison. Celle où l’on entre par une échelle.' },
        { ask: 'Qu’y a-t-il dans la maison ?', say: ECLAIREE, choices: [OEUF, LUMIERE, SAVON], answer: 1, explain: '*ḍawʾun*, une lumière. Sans elle, il n’y aurait pas eu d’ombre.' },
        { ask: 'Comment est l’ombre de l’âne ?', say: GRANDE_OMBRE, choices: [son(PETIT), son(GRAND)], answer: 1, hint: 'C’est le dernier mot de la phrase.', explain: '*kabîrun*, grande. Plus on s’approche de la lanterne, plus l’ombre grandit.' },
        { ask: 'Avec quoi Ghâlib a-t-il fait cette ombre ?', choices: [MAIN, OREILLE, QUEUE], answer: 0, hint: 'Rouvre le dernier volet, et regarde devant la lanterne.', explain: '*yadun*, une main. Il en a pris deux. Essaie ce soir, avec une lampe et un mur.' },
      ],
    },
  },

  writing: {
    title: 'Écrire « ṣadîq »',
    text: ['Sous la réponse de Karîm, il reste un peu de place. Yûsuf y dessine deux bonshommes qui se tiennent par la main.', '« C’est qui ? » demande Laylâ. « Karîm et moi. » « Vous ne vous êtes jamais vus. » « Et alors ? »', 'Laylâ réfléchit. Puis elle lui tend le crayon. « Écris-le dessous. Il comprendra. »'],
    build: {
      word: AMI,
      steps: [
        { ink: 'صَـ', letter: 'ص', syllable: 'a', text: '*ṣa*. D’abord le savon : une boucle couchée, puis la petite dent. La main se tend.' },
        { ink: 'صَدِيـ', letter: 'د', syllable: 'ii', text: '*dî*. Le *dâl* prend cette main, et ne donne pas la sienne. On lève le crayon, et le *yâʾ* repart tout seul.' },
        { ink: 'صَدِيقٌ', letter: 'ق', syllable: 'un', text: '*qun*. Une tête ronde, et un grand creux sous la ligne.' },
      ],
    },
    tip: 'Les points viennent à la fin : deux sous le *yâʾ*, deux sur le *qâf*. Et aucun sur le savon. Avec une bulle, ce ne serait plus un *ṣâd*, mais un *ḍâd*.',
    trace: [
      { ...AMI, bare: 'صديق' },
      { ...QUEUE, bare: 'ذيل' },
      { ...LUMIERE, bare: 'ضوء' },
      { ...OMBRE, bare: 'ظل' },
    ],
    dictation: [PETIT, OREILLE, RIRE, APPARU],
    alif: { ar: 'ا', tr: 'alif' },
  },

  alphabet: {
    tab: 'Alphabet',
    title: 'Le carnet est plein',
    text: ['Laylâ pose son carnet au milieu de la table. Une lettre par case, un mot par lettre. Ce matin encore, il restait quatre cases vides.', 'Yûsuf compte avec le doigt. Vingt-huit. « C’est tout ? » « C’est tout, dit Laylâ. Avec ça, on a rempli des bibliothèques entières. »', '« Et la *hamza* ? » « Elle n’a jamais eu de case. Elle s’assoit chez les autres. »'],
    words: [LION, PORTE, DATTES, TUNIQUE, CHAMEAU, ANE, PAIN, OURS, MOUCHE, COURRIER, FLEUR, POISSON, ARBRE, AMI, GRENOUILLE, AVION, OMBRE, OEIL, GAZELLE, ELEPHANT, LUNE, CHIEN, LANGUE, CLE, ETOILE, CADEAU, ROSE, MAIN],
    groups: [
      { label: 'Les jumelles', letters: 'بتثجحخدذرزسشصضطظعغ', text: 'Dans cet ordre, les lettres qui ont le même corps se suivent : ب ت ث, puis ج ح خ, puis د ذ, et ainsi jusqu’à ع غ. Seuls les points changent.' },
      { label: 'Les sept graves', letters: 'خصضغطقظ', text: 'Pour ces sept-là, la langue recule et la voyelle s’assombrit, toujours. Il t’en manquait trois : ص, ض et ظ.' },
      { label: 'Les quatorze du soleil', letters: 'تثدذرزسشصضطظلن', text: 'Devant elles, le *lâm* de الْ se tait. Tes quatre dernières lettres sont toutes de ce côté : الذَّيْلُ, la queue, الصَّدِيقُ, l’ami, الضَّوْءُ, la lumière, الظِّلُّ, l’ombre.' },
    ],
    doors: {
      title: 'Neuf portes, neuf phrases',
      text: 'À la première, tu déchiffrais un mot. Relis-les toutes, de la première à la dernière. Si l’une te résiste, rouvre sa porte : maintenant, tu y connais toutes les lettres.',
      phrases: [PORTE, PORTE_DE_MA_MAISON, LIVRE_NEUF, MONTE, DESSINE, LIT, BOIT, JOUENT, PARTI].map(({ ar, tr, fr }) => ({ ar, tr, fr })),
    },
  },

  quran: {
    title: 'Une ombre étendue',
    text: [
      'Laylâ a remis la carte à l’endroit. Le soir, la lampe l’éclaire par-dessous, et l’ombre de l’arbre en papier s’allonge sur tout le mur.',
      '« Il y a des ombres, dans le Coran ? » demande Yûsuf. Laylâ prend le sien et l’ouvre à la sourate 56, الْوَاقِعَةُ, *al-Wâqiʿa*. Son doigt descend, puis s’arrête sous deux mots.',
    ],
    word: UNE_OMBRE,
    syllables: [
      { letter: 'ظ', file: 'i' },
      { letter: 'ل', file: 'in' },
    ],
    meaning: [
      '*Ẓillin*, une ombre. C’est ظِلٌّ, avec un « i » au bout. Sa shadda attache les deux syllabes : *ẓil-lin*.',
      'Dans ce passage, Dieu décrit un jardin du Paradis : des arbres sans épines, des fruits en rangs serrés, une ombre étendue, de l’eau qui coule.',
      'Un hadith parle de cette ombre. Au Paradis, un arbre est si grand qu’un cavalier peut avancer cent ans dans son ombre sans arriver au bout (al-Bukhârî, 4881).',
    ],
    verse: {
      ar: 'وَظِلٍّ مَمْدُودٍ',
      tr: 'wa-ẓillin mamdûdin',
      fr: 'et une ombre étendue',
      source: 'Coran, sourate al-Wâqiʿa (56), verset 30',
      recited: '056-030',
    },
    around: [
      'Un verset entier, en deux mots, et la toute dernière lettre que tu as apprise est dedans.',
      'مَمْدُودٍ, étendue. Quand une voyelle s’allonge, on appelle ça un *madd* : c’est la même famille. Ici, c’est l’ombre qui s’allonge, et le « û » s’allonge avec elle.',
      'Écoute ensuite le récitateur. Le *n* de *ẓillin* se fond dans le *mîm* qui le suit : *ẓillim-mamdûd*. À la fin, il s’arrête : la dernière voyelle s’en va, et le *d* rebondit un peu, comme à la porte 5.',
    ],
    othersText: 'Une lettre nouvelle, un verset : voici le *ṣâd*, le *ḍâd* et le *dhâl*. Au début de ces trois-là, وَ ne veut pas dire « et », mais « par » : c’est un serment. Le petit trait debout sur le ى, c’est l’alif fantôme de هَذَا : dans le Coran, on le voit. Le dernier verset, tu l’as ouvert à la porte 7. Deux lettres y étaient encore pâles, le *ʿayn* et le *dhâl*. Relis-le maintenant.',
    others: [
      { ...phrase('وَالْعَصْرِ', 'wa-l-ʿaṣri', 'Par le temps !'), source: 'Coran, sourate al-ʿAṣr (103), verset 1', recited: '103-001' },
      { ...phrase('وَالضُّحَىٰ', 'wa-ḍ-ḍuḥâ', 'Par la clarté du matin !'), source: 'Coran, sourate aḍ-Ḍuḥâ (93), verset 1', recited: '093-001' },
      { ...phrase('وَاللَّيْلِ إِذَا سَجَىٰ', 'wa-l-layli idhâ sajâ', 'Par la nuit, quand elle s’apaise !'), source: 'Coran, sourate aḍ-Ḍuḥâ (93), verset 2', recited: '093-002' },
      { ...ONZE_ETOILES, source: 'Coran, sourate Yûsuf (12), verset 4', recited: '012-004' },
    ],
    note: 'Il y a même un verset où l’on trouve les vingt-huit lettres : le dernier de la sourate al-Fatḥ (48). À la porte 4, tu en as déjà lu un mot, مُحَمَّدٌ. Le jour où tu l’ouvriras, aucune lettre ne te sera inconnue. Il restera seulement quelques petits signes, propres au Coran. Ils viendront à leur tour.',
  },

  challenge: [
    { ask: 'Comment se lit cette syllabe ?', show: 'ضِ', choices: [{ label: 'ḍu', say: { ar: 'ضُ', tr: 'ḍu' } }, { label: 'ḍi', say: { ar: 'ضِ', tr: 'ḍi' } }, { label: 'ḍa', say: { ar: 'ضَ', tr: 'ḍa' } }], answer: 1, explain: 'ضِ se lit « ḍi » : le petit trait est en dessous.' },
    { ask: 'Quel mot va avec l’image ?', image: 'oreille', choices: [son(OREILLE), son(OEIL), son(NEZ)], answer: 0, explain: 'أُذُنٌ : une oreille. La mouche est au milieu.' },
    { ask: 'Que veut dire ce mot ?', show: PERDRE.ar, choices: [{ label: MONTRER.fr, ...son(MONTRER) }, { label: RIRE.fr, ...son(RIRE) }, { label: PERDRE.fr, ...son(PERDRE) }], answer: 2, explain: 'ضَلَّ : il s’est perdu. دَلَّ, avec un « d » clair, il a montré le chemin.' },
    { ask: 'Quel mot va avec l’image ?', image: 'chameau', choices: [son(MONTAGNE), son(CHAMEAU), son(CORDE)], answer: 1, explain: 'جَمَلٌ : un chameau, depuis la porte 4. جَبَلٌ, une montagne. حَبْلٌ, une corde.' },
    { ask: '« L’épée » : quelle case ?', choices: [son(EPEE), son(ETE), son(INVITE)], answer: 0, explain: 'السَّيْفُ : l’épée. الصَّيْفُ, avec un savon, c’est l’été.' },
    { ask: 'Dans quel mot le lâm se tait-il ?', choices: [son(LA_MAISON), son(LA_LUNE), son(ETE)], answer: 2, explain: 'الصَّيْفُ : l’été. Tes quatre dernières lettres sont toutes dans le camp du soleil.' },
    { ask: 'Quel mot va avec l’image ?', image: 'ombre', choices: [son(NUIT), son(OMBRE), son(QUEUE)], answer: 1, explain: 'ظِلٌّ : une ombre. لَيْلٌ, la nuit. ذَيْلٌ, une queue.' },
    { ask: 'Que dit cette phrase ?', show: LIT.ar, choices: [{ label: LIT.fr, ...son(LIT) }, { label: BOIT.fr, ...son(BOIT) }, { label: MONTE.fr, ...son(MONTE) }], answer: 0, explain: 'قَرَأَ يُونُسُ كِتَابًا : c’est la phrase de la porte 6. Déjà, il lisait dans sa cabane.' },
    { ask: 'Et celle-ci ?', show: GRIMPE.ar, choices: [{ label: PARTI.fr, ...son(PARTI) }, { label: GRIMPE.fr, ...son(GRIMPE) }, { label: APPARU.fr, ...son(APPARU) }], answer: 1, explain: 'صَعِدَ : il a grimpé. إِلَى الْبَيْتِ : jusqu’à la maison.' },
    { ask: 'Un mot du Coran. Que veut-il dire ?', show: UNE_OMBRE.ar, choices: [{ label: DOS.fr, ...son(DOS) }, { label: JARDIN.fr, ...son(JARDIN) }, { label: UNE_OMBRE.fr, ...son(UNE_OMBRE) }], answer: 2, explain: 'ظِلٍّ : une ombre. ظَهْرٌ, c’est un dos.' },
  ],

  end: {
    count: 'Au premier jour, douze mots sur dix-neuf. Aujourd’hui, les dix-neuf, et l’alphabet tout entier. Tu sais :',
    title: 'Derrière la fenêtre',
    text: ['Yûsuf compte les volets, pour être sûr. Six. Puis il gratte le petit carré jaune, du bout de l’ongle, comme à la porte 6. Il s’ouvre. C’était un septième volet, pas plus grand qu’un timbre.', 'Derrière, il y a un dessin tout de travers, au crayon rouge, et deux mots. Ce n’est pas l’écriture de Karîm.'],
    image: 'signature',
    found: {
      phrase: phrase('أَنَا غَالِبٌ', 'anâ ghâlibun', 'Je suis Ghâlib.'),
      after: ['« Je suis Ghâlib », lit Yûsuf. « Ou bien : “Je suis vainqueur”, dit Laylâ. En arabe, ce sont les mêmes mots. » « Et lequel des deux a-t-il écrit ? » « Les deux, je crois. »', 'Sous la fenêtre, Karîm a eu le dernier mot. Il en a même eu cinq.'],
    },
    phrase: phrase('رَجَعَ الْأَطْفَالُ فِي ضَوْءِ الْقَمَرِ', 'rajaʿa l-aṭfâlu fî ḍawʾi l-qamari', 'Les enfants sont rentrés au clair de lune.'),
    after: ['Cherche une lettre pâle. Il n’y en a plus. Il n’y en aura plus jamais.', 'Et pourtant, Yûsuf lit cette phrase en cinq morceaux, comme on passe une rivière de pierre en pierre. Laylâ, elle, la dit d’un seul souffle. Comment fait-elle ? C’est ce qu’il y a derrière la porte 10.'],
  },

  lesson: [
    {
      title: 'Les quatre dernières',
      level: 2,
      blocks: [
        { type: 'p', text: 'Une seule a une forme nouvelle, le ص. Les trois autres sont des lettres que tu connais, avec un point de plus.' },
        { type: 'ul', items: ['ذ est un د avec un point. La langue passe entre les dents, et la voix vibre : ذِرَاعٌ, un bras.', 'ظ est un ط avec un point. La langue passe aussi entre les dents, mais elle se creuse : ظِلٌّ, une ombre.', 'ص a une boucle et une petite dent. C’est un « s » grave : صَدِيقٌ, un ami.', 'ض est un ص avec un point. C’est un « d » grave : ضَوْءٌ, une lumière.'] },
        { type: 'p', text: 'Pour le ذ et le ظ, le bout de la langue est au même endroit, mais le second est grave. Le ص et le ض ont la même forme, mais l’un glisse et l’autre éclate.' },
      ],
    },
    {
      title: 'Clair ou grave, côte à côte',
      level: 2,
      blocks: [
        { type: 'p', text: 'Pour une lettre claire, la langue est à plat. Pour une lettre grave, elle se creuse et recule. Souvent, c’est à la voyelle qu’on les distingue.' },
        { type: 'ul', items: ['س et ص : السَّيْفُ, l’épée, الصَّيْفُ, l’été.', 'د et ض : دَلَّ, il a montré le chemin, ضَلَّ, il s’est perdu.', 'ت et ط : تِينٌ, des figues, طِينٌ, de la boue.', 'ذ et ظ : ذَهَبَ, il est parti, ظَهَرَ, il est apparu.'] },
        { type: 'p', text: 'Les lettres toujours graves sont sept : خ, ص, ض, غ, ط, ق et ظ. Tu les as maintenant toutes.' },
      ],
    },
    {
      title: 'Voici',
      level: 2,
      blocks: [
        { type: 'ul', items: ['هَذَا بَيْتٌ : voici une maison, c’est une maison.', 'هَذِهِ نَافِذَةٌ : voici une fenêtre, c’est une fenêtre. Le mot finit par un ة.', 'هَذَا صَدِيقِي : voici mon ami.'] },
        { type: 'p', text: 'Dans هَذَا, le premier « â » s’entend, mais son alif ne s’écrit pas. Dans un livre du Coran, tu le verras, tout petit, au-dessus du *hâʾ*.' },
      ],
    },
    {
      title: 'Il y a',
      level: 2,
      blocks: [
        { type: 'p', text: 'Pour dire « il y a », on commence par l’endroit, et on finit par ce qui s’y trouve. Il n’y a pas de verbe.' },
        { type: 'ul', items: ['فِي الْبَيْتِ ضَوْءٌ : il y a une lumière dans la maison.', 'فِي الْحَدِيقَةِ شَجَرَةٌ : il y a un arbre dans le jardin.', 'عَلَى الشَّجَرَةِ عُصْفُورٌ : il y a un petit oiseau dans l’arbre.'] },
        { type: 'p', text: 'Ce que l’on trouve n’a pas الْ. Avec الْ, la phrase dit autre chose : الضَّوْءُ فِي الْبَيْتِ, la lumière est dans la maison.' },
      ],
    },
    {
      title: 'Le soleil et la lune, au complet',
      level: 2,
      blocks: [
        { type: 'p', text: 'Quatorze lettres sont du côté du soleil. Le *lâm* se tait devant elles : ت ث د ذ ر ز س ش ص ض ط ظ ل ن.' },
        { type: 'p', text: 'Quatorze sont du côté de la lune. Le *lâm* parle devant elles : ء ب ج ح خ ع غ ف ق ك م ه و ي.' },
        { type: 'p', text: 'Tu n’as pas à les réciter. Une shadda juste après le *lâm* te prévient : الصَّدِيقُ, l’ami. Un petit rond sur le *lâm*, et il parle : الْقَمِيصُ, le qamis.' },
      ],
    },
    {
      title: 'Deux couleurs de plus',
      level: 2,
      blocks: [
        { type: 'p', text: 'À la porte 8, tu as lu أَزْرَقُ, bleu, أَسْوَدُ, noir, et أَحْمَرُ, rouge. Avec le *ḍâd*, le même moule en donne deux de plus.' },
        { type: 'ul', items: ['أَخْضَرُ : vert, comme la grenouille.', 'أَبْيَضُ : blanc, comme l’œuf.'] },
      ],
    },
  ],
} satisfies DoorStory
