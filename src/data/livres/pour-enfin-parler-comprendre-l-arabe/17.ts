/** Chapitre 17, « L'appel de l'aube » : le troisième dialogue du cours et ses 5 exemples, dans une maison qui se réveille. Les numéros sont ceux de `courses/…/17.json`. */
import type { Glyph } from '../../adventures'
import type { Extrait, Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const bout = (whole: Glyph, from: number, to?: number): Extrait => ({ ...whole, from, to })

/** Les phrases prises à d'autres chapitres. */
const VENEZ = seul('حَيَّ عَلَى الصَّلَاةِ', 'ḥayya ʿalâ ṣ-ṣalâh')
const ZAYNAB_OU = seul('أَيْنَ زَيْنَبُ ؟ هِيَ فِي الْغُرْفَةِ', 'ayna zaynabu ? hiya fi l-ghurfati')
const UNE_MOSQUEE = seul('أَهَذَا بَيْتٌ ؟ لَا، هَذَا مَسْجِدٌ', 'a-hâdhâ baytun ? lâ, hâdhâ masjidun')
const OUVERTE = seul('الْمَسْجِدُ مَفْتُوحٌ', 'al-masjidu maftûḥun')
const QUI_EST_CE = bout(seul('مَنْ هَذَا ؟ هَذَا وَلَدٌ', 'man hâdhâ ? hâdhâ waladun'), 0)

const OU = seul('أَيْنَ', 'ayna')
const LIT = seul('يَقْرَأُ', 'yaqraʾu')
const ABLUTIONS = seul('يَتَوَضَّأُ', 'yatawaḍḍaʾu')
const PRIE = seul('تُصَلِّي', 'tuṣallî')
const ALLONS = seul('هَيَّا بِنَا', 'hayyâ binâ')
const AUBE = seul('فَجْر', 'fajr')
const ENFANTS = seul('أَوْلَاد', 'awlâd')
const COIN = seul('مُصَلًّى', 'muṣallâ')
const IL_EST = seul('هُوَ', 'huwa')
const ELLE_EST = seul('هِيَ', 'hiya')
const EN = seul('إِلَى', 'ilâ')

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })
const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const APPEL = mot('appel', 'أَذَانٌ', 'adhânun', 'l’appel à la prière')
const BAIN = mot('salleDeBain', 'حَمَّام', 'ḥammâm', 'une salle de bain')
const CHAMBRE = mot('chambre', 'غُرْفَة', 'ghurfa', 'une chambre')
const SOMMEIL = mot('lit', 'سَرِيرٌ', 'sarîrun', 'un lit')
const PRIERE = mot('tapis', 'صَلَاةٌ', 'ṣalâtun', 'une prière')
const MANTEAU = mot('manteau', 'مِعْطَف', 'miʿṭaf', 'un manteau')
const LUNETTES = mot('lunettes', 'نَظَّارَةٌ', 'naẓẓâratun', 'des lunettes')
const MOSQUEE = mot('mosquee', 'مَسْجِد', 'masjid', 'une mosquée')
const EAU = mot('eau', 'مَاءٌ', 'mâʾun', 'de l’eau')
const GARCON = mot('frere', 'وَلَد', 'walad', 'un enfant, un garçon')

export default {
  host: 'Ibrâhîm',
  cover: {
    decor: 'arrivee17',
    text: [
      'Une seule nuit chez le docteur Saʿîd. La porte bleue s’ouvre, et il en sort de la lumière, une odeur de soupe et trois enfants. Sa fille s’appelle Saʿîda. Son grand garçon s’appelle Saʿd. « Dans cette famille, on n’aime pas gaspiller les lettres », dit leur mère.',
      'Chacun aura un matelas, une couverture et une couleur. Ils n’en profiteront pas longtemps. Quand la nuit est encore bleue, une voix monte au-dessus des toits, et toute la maison se met à bouger.',
    ],
    people: [
      { who: 'ibrahim', text: 'a promis de se réveiller tout seul.' },
      { who: 'yusuf', text: 'a pris le matelas près de la fenêtre.' },
      { who: 'layla', text: 'veut savoir ce que fait chacun, en arabe.' },
    ],
    goals: ['dire ce que quelqu’un est en train de faire', 'distinguer *ya-* et *ta-* au début d’un verbe', 'comprendre un matin en famille'],
  },

  scenes: [
    {
      title: 'Une famille et trois lettres',
      decor: 'entree17',
      text: [
        'Laylâ sort son cahier avant même d’enlever son manteau. Saʿîd, Saʿîda, Saʿd. Trois lettres reviennent partout : س, ع, د. Leur mère explique qu’elles parlent de bonheur. *Saʿîd*, c’est « heureux ».',
        'Derrière la jambe du docteur, il y a un quatrième visage. On voit un œil, puis plus d’œil, puis un œil.',
        yusuf(QUI_EST_CE, 'Qui est-ce ?'),
        ibrahim([0], 'C’est son fils ʿAbd Allâh.'),
        '— *ʿAbdu llâh*, répète Laylâ. Comme sur l’arbre de la bibliothèque. Lui, au moins, il a ses lettres à lui.',
        'ʿAbd Allâh a quatre ans. Il a décidé que Yûsuf serait son cheval. Yûsuf le reste jusqu’à la soupe.',
        '— Demain, dit le docteur en éteignant, ne vous étonnez pas si ça bouge. Vous pouvez dormir, vous êtes nos invités.',
        '— Moi, je me réveille tout seul, annonce Ibrâhîm. Toujours. Même sans oiseaux.',
      ],
      note: {
        title: 'Son fils',
        formulas: [
          {
            parts: [
              { ar: 'هَذَا', tr: 'hâdhâ', fr: 'c’est' },
              { ar: 'ابْنُهُ', tr: 'bnuhu', fr: 'son fils' },
              { ar: 'عَبْدُ اللَّهِ', tr: 'ʿAbdu Llâh', fr: 'ʿAbd Allâh' },
            ],
            result: { say: [0], fr: 'C’est son fils ʿAbd Allâh.' },
          },
        ],
        points: [
          'Tu retrouves *-hu*, « à lui ». On parle du fils du docteur.',
          'Beaucoup de mots arabes poussent sur trois lettres. *Saʿîd*, *Saʿîda* et *Saʿd* sont trois branches du même arbre.',
          '*ʿAbdu llâh* veut dire « serviteur d’Allah ». C’est un prénom fait de deux noms collés.',
        ],
        mouth: 'le ع de *Saʿîd* se serre au fond de la gorge, puis s’ouvre sur le long « î ».',
      },
      practice: {
        kind: 'choix',
        title: 'Qui est qui ?',
        intro: 'Dans cette maison, il vaut mieux bien lire.',
        rounds: [
          { ask: 'Qui se cache derrière le docteur ?', say: [0], choices: [{ label: 'sa fille', say: seul('ابْنَة', 'ibna') }, { label: 'son fils', say: seul('ابْن', 'ibn') }], answer: 1, explain: '*hâdhâ bnuhu*, c’est son fils.' },
          { ask: 'Le petit apparaît. On te demande qui c’est.', image: 'frere', say: QUI_EST_CE, choices: [{ say: [2] }, { say: [0] }], answer: 1, explain: 'هَذَا ابْنُهُ عَبْدُ اللَّهِ' },
          { ask: '« Les enfants », au pluriel, c’est…', choices: [{ say: ENFANTS }, { say: GARCON.say }], answer: 0, explain: '*awlâd*, des enfants ; *walad*, un seul.' },
        ],
      },
    },

    {
      title: 'La nuit bleue',
      decor: 'dortoir',
      text: [
        'Yûsuf ouvre les yeux. Il fait noir. Non, il fait bleu. Quelque chose l’a réveillé, et cela recommence, loin et tout près à la fois. Une voix, seule au-dessus de la ville.',
        yusuf(VENEZ, 'Venez à la prière.'),
        'Il se redresse. Laylâ est déjà assise, les genoux sous le menton.',
        layla([1], 'C’est l’appel de l’aube.'),
        'Ils ont déjà entendu l’appel, à midi, au milieu des klaxons. Mais jamais comme cela, dans le silence. Une autre mosquée répond, puis une autre, comme des lampes qui s’allument de rue en rue.',
        '— À l’aube, chuchote Saʿd depuis la porte, il y a une phrase de plus. Il dit que la prière vaut mieux que le sommeil.',
        'Du troisième matelas monte un long ronflement. C’est Ibrâhîm, celui qui se réveille toujours tout seul.',
      ],
      note: {
        title: 'L’appel de quoi ?',
        formulas: [
          {
            parts: [
              { ar: 'هَذَا', tr: 'hâdhâ', fr: 'c’est' },
              { ar: 'أَذَانُ', tr: 'adhânu', fr: 'l’appel' },
              { ar: 'الْفَجْرِ', tr: 'l-fajri', fr: 'de l’aube' },
            ],
            result: { say: [1], fr: 'C’est l’appel de l’aube.' },
          },
        ],
        words: [
          { say: AUBE, fr: 'l’aube' },
          { say: VENEZ, fr: 'venez à la prière' },
        ],
        points: [
          'Deux noms collés, encore : *adhân*, puis *al-fajr* avec son *-i*.',
          'L’aube, *fajr*, commence quand une première lumière s’étire à l’horizon. Le soleil, lui, n’est pas encore levé.',
          'Dans l’appel, on s’arrête sur *aṣ-ṣalâh* : le ة se tait et laisse un souffle.',
        ],
        travel: 'celui qui lance l’appel est le *muʾadhdhin*. Le français en a fait « muezzin », en passant par le turc.',
      },
      practice: {
        kind: 'choix',
        title: 'À tâtons',
        intro: 'Ne réveille pas Ibrâhîm.',
        rounds: [
          { ask: 'Qu’entend Yûsuf ?', say: [1], choices: [EAU, APPEL], answer: 1, explain: '*adhânu l-fajri*, l’appel de l’aube.' },
          { ask: 'Dans quoi dort Ibrâhîm ?', say: SOMMEIL.say, choices: [SOMMEIL, BAIN], answer: 0, explain: '*sarîrun*, un lit. Bon, aujourd’hui, un matelas.' },
          { ask: 'Quel mot veut dire « l’aube » ?', choices: [{ say: AUBE }, { say: COIN }], answer: 0, explain: '*fajr*.' },
        ],
      },
    },

    {
      title: 'La file d’attente',
      decor: 'lavabo',
      text: [
        'Une porte, une seule salle de bain, et du monde devant. On entend l’eau couler.',
        yusuf(OU, 'Où ?'),
        '— Où est Saʿd ? traduit Laylâ. Finis tes phrases.',
        ibrahim([2], 'Saʿd est dans la salle de bain, il fait ses ablutions.'),
        'C’est la voix d’Ibrâhîm. Il est debout, coiffé d’un oreiller, et il soutient qu’il ne dormait pas.',
        'Saʿd a remonté ses manches. Les mains, la bouche, le nez, le visage, les bras jusqu’aux coudes. Il passe ses doigts mouillés sur ses cheveux, puis il se lave les pieds. Il ferme le robinet entre chaque geste : on ne gaspille pas l’eau, même dans une rivière.',
        '— *Yatawaḍḍaʾu*, essaie Yûsuf. *Yatawa… yatawaḍ…*',
        'Il réussit au quatrième essai. L’eau est glacée. Plus personne ne dort.',
      ],
      note: {
        title: 'Un *ya-* pour lui',
        formulas: [
          {
            parts: [
              { ar: 'سَعْدٌ', tr: 'Saʿdun', fr: 'Saʿd (est)' },
              { ar: 'فِي الْحَمَّامِ', tr: 'fî l-ḥammâmi', fr: 'dans la salle de bain' },
              { ar: 'يَتَوَضَّأُ', tr: 'yatawaḍḍaʾu', fr: 'il fait ses ablutions' },
            ],
            result: { say: [2], fr: 'Saʿd est dans la salle de bain, il fait ses ablutions.' },
          },
        ],
        words: [
          { say: ABLUTIONS, fr: 'il fait ses ablutions' },
          { say: LIT, fr: 'il lit' },
        ],
        points: [
          'Un verbe qui commence par ي, *ya-*, raconte ce qu’un homme est en train de faire.',
          '« Il », c’est ce *ya-*. Pas besoin d’ajouter *huwa*.',
          'Avec *dhahaba*, c’était fini : il est parti. Avec *yaqraʾu*, c’est maintenant : il lit.',
        ],
        mouth: '*yatawaḍḍaʾu* : découpe-le. *Ya-ta-waḍ-ḍa-ʾu*. Le ض est lourd et doublé, et la *hamza* coupe le son juste avant le « u ».',
      },
      practice: {
        kind: 'choix',
        title: 'Derrière la porte',
        intro: 'Que se passe-t-il là-dedans ?',
        rounds: [
          { ask: 'Où est Saʿd ?', say: [2], choices: [CHAMBRE, BAIN, MOSQUEE], answer: 1, explain: '*fî l-ḥammâmi*, dans la salle de bain.' },
          { ask: 'Que fait-il ?', say: ABLUTIONS, choices: [{ label: 'Il lit.', say: LIT }, { label: 'Il fait ses ablutions.', say: ABLUTIONS }], answer: 1, explain: '*yatawaḍḍaʾu*.' },
          { ask: 'Un garçon a un livre ouvert devant lui. Quel verbe ?', choices: [{ say: LIT }, { say: PRIE }], answer: 0, hint: 'Un *ya-* pour lui.', explain: '*yaqraʾu*, il lit.' },
          { ask: 'De quoi a-t-il besoin ?', say: EAU.say, choices: [EAU, MANTEAU], answer: 0, explain: '*mâʾun*, de l’eau.' },
        ],
      },
    },

    {
      title: 'Le coin de Saʿîda',
      decor: 'coin17',
      text: [
        '— Et Saʿîda ? demande Laylâ. Elle dort encore ?',
        'Leur mère sourit et montre le bout du couloir. Une petite pièce, un tapis, une lampe. Il n’y a presque rien dedans, et c’est exprès.',
        ibrahim([3], 'Saʿîda est dans le coin de prière, elle prie.'),
        'Laylâ attend sur le seuil, sans un bruit. Elle regarde Saʿîda se pencher, se redresser, poser le front. La lampe ne tremble pas.',
        'Quand c’est fini, Saʿîda se retourne et tapote le tapis à côté d’elle. Il y a de la place pour deux.',
        'Dans l’entrée, en revanche, c’est la panique. Le docteur tourne sur lui-même. Il a retrouvé son manteau. Mais ses lunettes ? Sur la table ? Sous le coussin ? Dans le frigo, une fois, c’est arrivé.',
        'ʿAbd Allâh tire sur sa manche, et lève le doigt. Elles sont sur son front.',
      ],
      note: {
        title: 'Un *ta-* pour elle',
        formulas: [
          {
            parts: [
              { ar: 'سَعِيدَةُ', tr: 'Saʿîdatu', fr: 'Saʿîda (est)' },
              { ar: 'فِي الْمُصَلَّى', tr: 'fî l-muṣallâ', fr: 'dans le coin de prière' },
              { ar: 'تُصَلِّي', tr: 'tuṣallî', fr: 'elle prie' },
            ],
            result: { say: [3], fr: 'Saʿîda est dans le coin de prière, elle prie.' },
          },
        ],
        words: [
          { say: PRIE, fr: 'elle prie' },
          { say: COIN, fr: 'l’endroit où l’on prie' },
        ],
        points: [
          'Pour elle, le verbe commence par ت : *taqraʾu*, elle lit ; *tuṣallî*, elle prie.',
          'La première voyelle peut être « a » ou « u », selon le verbe. C’est la lettre, ت ou ي, qu’il faut guetter.',
          '*Al-muṣallâ* finit par ى sans points. Comme *mustashfâ*, il ne change pas après *fî*.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Lui ou elle ?',
        intro: 'Regarde la première lettre du verbe.',
        rounds: [
          { ask: 'Qui prie ?', say: PRIE, choices: [{ label: 'elle', say: ELLE_EST }, { label: 'lui', say: IL_EST }], answer: 0, hint: 'Le verbe commence par ت.', explain: '*tuṣallî*, elle prie.' },
          { ask: 'Et ici, qui lit ?', say: LIT, choices: [{ label: 'elle', say: ELLE_EST }, { label: 'lui', say: IL_EST }], answer: 1, hint: 'Le verbe commence par ي.', explain: '*yaqraʾu*, il lit.' },
          { ask: 'Où est Saʿîda ?', say: [3], choices: [BAIN, { say: COIN }], answer: 1, explain: '*fî l-muṣallâ*, dans le coin de prière.' },
          { ask: 'Que cherche le docteur ?', say: LUNETTES.say, choices: [MANTEAU, LUNETTES], answer: 1, explain: '*naẓẓâratun*, des lunettes. Un mot au singulier en arabe.' },
        ],
      },
    },

    {
      title: 'Allons-y',
      decor: 'chemin17',
      text: [
        'La porte s’ouvre sur l’air froid. Le docteur, lunettes sur le nez, regarde sa troupe.',
        ibrahim([4], 'Allons à la mosquée !'),
        'Dans la rue, d’autres portes s’ouvrent. Voici l’épicier d’en face. Voici le vieil homme aux sandales : ils marchent côte à côte, et l’on dirait deux personnes qui ont chacune un secret. Voici le professeur Saʿîd.',
        '— Bonjour, Saʿîd, dit le docteur Saʿîd. — Bonjour, Saʿîd, dit le professeur Saʿîd. Laylâ serre les lèvres très fort pour ne pas rire.',
        'Au bout de la rue, le ciel devient rose. Yûsuf connaît chaque visage. Il y a quelques semaines, il ne savait pas dire « maison ».',
        yusuf(OUVERTE, 'La mosquée est ouverte.'),
        'Dans la poche de Laylâ, le téléphone vibre. Une photo, prise hier soir à Lyon. Devant une gare, deux hommes se serrent dans les bras. On ne voit pas leurs visages. Mais Papa a gardé la main d’Ḥâmid dans la sienne, exactement comme il fait toujours.',
      ],
      practice: {
        kind: 'oral',
        title: 'Raconte le matin',
        intro: 'Écoute la question, réponds par une phrase entière, puis vérifie.',
        cards: [
          { image: 'frere', question: QUI_EST_CE, reply: [0], fr: 'Qui est-ce ? C’est son fils ʿAbd Allâh.' },
          { image: 'salleDeBain', question: OU, reply: [2], fr: 'Où ? Saʿd est dans la salle de bain, il fait ses ablutions.' },
          { image: 'tapis', question: OU, reply: [3], fr: 'Où ? Saʿîda est dans le coin de prière, elle prie.' },
          { image: 'chambre', question: bout(ZAYNAB_OU, 0), reply: bout(ZAYNAB_OU, 1), fr: 'Où est Zaynab ? Elle est dans la chambre.' },
          { image: 'mosquee', question: bout(UNE_MOSQUEE, 0), reply: bout(UNE_MOSQUEE, 1, 2), fr: 'Est-ce une maison ? Non, c’est une mosquée.' },
        ],
      },
    },
  ],

  words: [
    { place: 'Dans la maison', items: [CHAMBRE, SOMMEIL, BAIN, EAU] },
    { place: 'Dans l’entrée', items: [MANTEAU, LUNETTES, GARCON] },
    { place: 'À l’aube', items: [APPEL, PRIERE, MOSQUEE] },
  ],

  small: [petit(LIT, 'il lit'), petit(ABLUTIONS, 'il fait ses ablutions'), petit(PRIE, 'elle prie'), petit(ALLONS, 'allons-y'), petit(AUBE, 'l’aube'), petit(ENFANTS, 'des enfants'), petit(COIN, 'le lieu de prière'), petit(OU, 'où'), petit(EN, 'vers, à')],

  keep: [
    'Un verbe en ي au début : lui. *Yaqraʾu*, il lit.',
    'Un verbe en ت au début : elle. *Tuṣallî*, elle prie.',
    '*Adhânu l-fajri* : l’appel de l’aube, deux noms collés.',
    '*Hayyâ binâ !* Allons-y ! Avec *ilâ*, on dit où.',
  ],

  writing: {
    copy: [[1], [2], [4]],
    tip: 'Dans يَتَوَضَّأُ, la *hamza* est assise sur un alif, tout au bout : أ. Écris d’abord ce qui se tient, ـتو, puis lève le stylo : le و ne s’attache jamais à la lettre suivante.',
    dictation: [
      { say: [1], fr: 'C’est l’appel de l’aube.' },
      { say: [0], fr: 'C’est son fils ʿAbd Allâh.' },
      { say: [2], fr: 'Saʿd est dans la salle de bain, il fait ses ablutions.' },
      { say: [3], fr: 'Saʿîda est dans le coin de prière, elle prie.' },
      { say: [4], fr: 'Allons à la mosquée !' },
    ],
  },

  challenge: [
    { ask: 'La voix monte au-dessus des toits. Qu’est-ce que c’est ?', image: 'appel', choices: [{ say: [1] }, { say: [0] }], answer: 0, explain: 'هَذَا أَذَانُ الْفَجْرِ' },
    { ask: 'Lis. Qui fait ses ablutions ?', say: [2], choices: [{ label: 'Saʿd', say: IL_EST }, { label: 'Saʿîda', say: ELLE_EST }], answer: 0, explain: '*Saʿdun… yatawaḍḍaʾu*, avec un *ya-*.' },
    { ask: 'Quel verbe parle d’une femme ?', choices: [{ say: LIT }, { say: PRIE }, { say: ABLUTIONS }], answer: 1, hint: 'Cherche le ت du début.', explain: '*tuṣallî*, elle prie.' },
    { ask: 'Tout le monde est prêt. Que dis-tu ?', image: 'mosquee', choices: [{ say: [4] }, { say: [3] }], answer: 0, explain: 'هَيَّا بِنَا إِلَى الْمَسْجِدِ' },
    { ask: 'Il fait froid dehors. Que prends-tu ?', say: MANTEAU.say, choices: [LUNETTES, MANTEAU, SOMMEIL], answer: 1, explain: '*miʿṭaf*, un manteau.' },
    { ask: 'Un visiteur se trompe : il croit entrer dans une maison.', image: 'mosquee', say: bout(UNE_MOSQUEE, 0), choices: [{ say: bout(UNE_MOSQUEE, 1, 2) }, { say: [0] }], answer: 0, explain: 'لَا، هَذَا مَسْجِدٌ : non, c’est une mosquée.' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Le Coran de l’aube',
    before: '*Al-fajr*, l’aube. *Aṣ-ṣalâh*, la prière. Un verset du Coran les réunit, et il dit deux fois un mot que tu connais depuis longtemps : *Qurʾân*.',
    ar: 'أَقِمِ الصَّلَاةَ لِدُلُوكِ الشَّمْسِ إِلَى غَسَقِ اللَّيْلِ وَقُرْآنَ الْفَجْرِ إِنَّ قُرْآنَ الْفَجْرِ كَانَ مَشْهُودًا',
    tr: 'aqimi ṣ-ṣalâta li-dulûki sh-shamsi ilâ ghasaqi l-layli wa-qurʾâna l-fajri, inna qurʾâna l-fajri kâna mashhûdan',
    fr: 'Accomplis la prière du déclin du soleil jusqu’à l’obscurité de la nuit, et la récitation de l’aube : la récitation de l’aube a des témoins.',
    source: 'Coran, sourate al-Isrâʾ (17), verset 78',
    recited: '017-078',
    after: '*Qurʾâna l-fajri*, la récitation de l’aube : deux noms collés, comme *adhânu l-fajri*. Le second finit par *-i* dans les deux cas. Tu reconnais aussi *ash-shams*, le soleil, *al-layl*, la nuit, et *ilâ*, « jusqu’à ».',
  },

  next: 'Tu as fini « Le quartier ». Tu sais montrer, dire à qui sont les choses, nommer une famille et raconter ce que chacun fait. À l’école, une nouvelle place vient d’être ajoutée au premier rang. Le maître a écrit un mot au tableau : *mujtahid*, studieux. Tout le monde regarde Yûsuf. Yûsuf regarde derrière lui.',

  grammar: [
    {
      title: 'Le dialogue entier',
      level: 2,
      blocks: [
        { type: 'p', text: 'Voici le matin d’une autre famille, à lire tout seul. Le père et la mère cherchent les enfants. Cache la colonne de droite, puis vérifie.' },
        {
          type: 'table',
          head: ['Qui parle', 'En arabe', 'En français'],
          rows: [
            ['La mère', 'هَذَا أَذَانُ الْفَجْرِ (hâdhâ adhânu l-fajri)', 'C’est l’appel de l’aube.'],
            ['Le père', 'أَيْنَ الْأَوْلَادُ ؟ (ayna l-awlâdu ?)', 'Où sont les enfants ?'],
            ['La mère', 'سَعْدٌ فِي الْحَمَّامِ يَتَوَضَّأُ (saʿdun fî l-ḥammâmi yatawaḍḍaʾu)', 'Saʿd est dans la salle de bain, il fait ses ablutions.'],
            ['La mère', 'سَعِيدٌ فِي الْغُرْفَةِ يَقْرَأُ الْقُرْآنَ (saʿîdun fî l-ghurfati yaqraʾu l-qurʾâna)', 'Saʿîd est dans la chambre, il lit le Coran.'],
            ['La mère', 'سَعِيدَةُ فِي الْمُصَلَّى تُصَلِّي (saʿîdatu fî l-muṣallâ tuṣallî)', 'Saʿîda est dans le coin de prière, elle prie.'],
            ['Le père', 'أَيْنَ الْمِعْطَفُ ؟ (ayna l-miʿṭafu ?)', 'Où est le manteau ?'],
            ['Saʿd', 'هَذَا هُوَ الْمِعْطَفُ يَا وَالِدِي (hâdhâ huwa l-miʿṭafu yâ wâlidî)', 'Le voici, le manteau, ô mon père.'],
            ['Le père', 'وَأَيْنَ النَّظَّارَةُ ؟ (wa-ayna n-naẓẓâratu ?)', 'Et où sont les lunettes ?'],
            ['Saʿîd', 'هَذِهِ هِيَ النَّظَّارَةُ يَا وَالِدِي (hâdhihi hiya n-naẓẓâratu yâ wâlidî)', 'Les voici, les lunettes, ô mon père.'],
            ['Le père', 'هَيَّا بِنَا إِلَى الْمَسْجِدِ (hayyâ binâ ilâ l-masjidi)', 'Allons à la mosquée !'],
          ],
        },
      ],
    },
    {
      title: 'Il fait, elle fait',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Lui', 'Elle', 'Sens'],
          rows: [
            ['يَقْرَأُ (yaqraʾu)', 'تَقْرَأُ (taqraʾu)', 'il lit, elle lit'],
            ['يُصَلِّي (yuṣallî)', 'تُصَلِّي (tuṣallî)', 'il prie, elle prie'],
            ['يَتَوَضَّأُ (yatawaḍḍaʾu)', 'تَتَوَضَّأُ (tatawaḍḍaʾu)', 'il fait, elle fait ses ablutions'],
            ['يَأْكُلُ (yaʾkulu)', 'تَأْكُلُ (taʾkulu)', 'il mange, elle mange'],
          ],
        },
        { type: 'p', text: 'Apprends chaque verbe avec son *ya-*. C’est cette forme-là qui te servira le plus.' },
      ],
    },
  ],

  terms: [
    { ar: 'أَذَان', tr: 'adhân', fr: 'l’appel à la prière' },
    { ar: 'مُصَلًّى', tr: 'muṣallâ', fr: 'un lieu où l’on prie' },
  ],
} satisfies Story
