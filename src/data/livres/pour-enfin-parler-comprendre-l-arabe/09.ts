/** Chapitre 9, « La ville, le soir » : les 18 exemples du cours, une adresse mal comprise. Les numéros sont ceux de `courses/…/09.json`. */
import type { Glyph } from '../../adventures'
import type { Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })
const abbas = (say: Say, fr: string): Line => ({ who: 'abbas', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const O = seul('يَا', 'yâ')
const NOM = seul('اسْم', 'ism')
const FILS = seul('ابْن', 'ibn')
const FILLE_DE = seul('بِنْت', 'bint')
const ONCLE = seul('عَمّ', 'ʿamm')
const ONCLE_MERE = seul('خَال', 'khâl')
const SOUS = seul('تَحْتَ', 'taḥta')
const OU = seul('أَيْنَ', 'ayna')
const QUI_A = seul('لِمَنْ', 'liman')
const ICI = seul('هُنَا', 'hunâ')
const OUVERT = seul('مَفْتُوح', 'maftûḥ')
const FERME = seul('مُغْلَق', 'mughlaq')
const MERCI_KARIM = seul('شُكْرًا يَا كَرِيمُ', 'shukran yâ karîmu')
const LA_LUMINEUSE = seul('الْمَدِينَةُ الْمُنَوَّرَةُ', 'al-madîna al-munawwara')

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })

const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const RUE = mot('ruelle', 'شَارِع', 'shâriʿ', 'une rue')
const MOSQUEE = mot('mosquee', 'مَسْجِدٌ', 'masjidun', 'une mosquée')
const ECOLE = mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école')
const UNIVERSITE = mot('universite', 'جَامِعَة', 'jâmiʿa', 'une université')
const VOITURE = mot('voiture', 'سَيَّارَةٌ', 'sayyâratun', 'une voiture')
const CLE = mot('cle', 'مِفْتَاحٌ', 'miftâḥun', 'une clé')
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')
const PROFESSEUR = mot('maitre', 'مُدَرِّسٌ', 'mudarrisun', 'un professeur')
const INGENIEUR = mot('ingenieur', 'مُهَنْدِس', 'muhandis', 'un ingénieur')
const MARCHAND = mot('commercant', 'تَاجِرٌ', 'tâjirun', 'un commerçant')
const DIRECTEUR = mot('directeur', 'مُدِير', 'mudîr', 'un directeur')
const GARCON = mot('garcon', 'وَلَدٌ', 'waladun', 'un garçon')
const PORTE = mot('porteOuverte', 'بَابٌ', 'bâbun', 'une porte')
const CORAN = mot('coran', 'قُرْآنٌ', 'qurʾânun', 'un Coran, une récitation')
const KAABA = mot('kaaba', 'الْكَعْبَةُ', 'al-kaʿbatu', 'la Kaʿba', [2])

export default {
  host: 'Laylâ',
  cover: {
    decor: 'crepuscule',
    text: [
      'Une invitation à prendre le thé, cela ne se refuse pas. Une adresse dite trop vite, cela ne se retient pas. Le soleil vient de se coucher, les rues s’allument une à une, et les trois enfants tournent en rond.',
      'Heureusement, à cette heure-là, toute la ville est dehors. Il suffit d’appeler quelqu’un. Encore faut-il savoir comment l’appeler, et comprendre de qui il parle : ici, on est toujours le fils, l’oncle ou le voisin de quelqu’un.',
    ],
    people: [
      { who: 'yusuf', text: 'appelle les passants, un peu trop fort.' },
      { who: 'layla', text: 'compte les Muḥammad.' },
      { who: 'ibrahim', text: 'assure qu’il connaît un raccourci.' },
      { who: 'abbas', text: 'cherche une clé, lui aussi.' },
    ],
    goals: ['appeler quelqu’un', 'dire de qui l’on est le fils ou la fille', 'demander son chemin'],
  },

  scenes: [
    {
      title: 'Une adresse trop rapide',
      decor: 'grilles',
      text: [
        'Tout s’est joué à cinq heures, dans le couloir. Ibrâhîm raconte la scène, au cas où un détail leur aurait échappé.',
        ibrahim([4], 'Le professeur est sorti du bureau du directeur.'),
        '— Il nous a remerciés, il a dit « ce soir, chez moi », il a dit l’adresse…',
        '— … et la cloche a sonné, termine Laylâ. J’ai écrit la moitié d’un mot.',
        'Le mieux serait de lui redemander. Ils retournent donc à l’école. En face, la mosquée est tout éclairée, et les gens entrent et sortent. Mais devant eux, une grosse chaîne pend à la grille.',
        layla([13], 'La porte de la mosquée est ouverte et la porte de l’école est fermée.'),
        'Yûsuf prend son courage à deux mains et appelle le premier passant. C’est Aḥmad, un pain sous le bras et le nez encore rouge.',
        yusuf([0, 0], 'Où est la maison du professeur ?'),
        'Aḥmad réfléchit, éternue, tend le pain vers la gauche, puis vers la droite. Ibrâhîm résume, un peu déçu.',
        ibrahim([0, 1], 'Elle est loin.'),
      ],
      note: {
        title: 'Deux phrases, deux maîtres',
        formulas: [
          {
            parts: [
              { ar: 'بَابُ', tr: 'bâbu', fr: 'la porte' },
              { ar: 'الْمَسْجِدِ', tr: 'l-masjidi', fr: 'de la mosquée' },
              { ar: 'مَفْتُوحٌ', tr: 'maftûḥun', fr: 'est ouverte' },
              { ar: 'وَبَابُ الْمَدْرَسَةِ مُغْلَقٌ', tr: 'wa-bâbu l-madrasati mughlaqun', fr: 'et la porte de l’école est fermée' },
            ],
            result: { say: [13], fr: 'La porte de la mosquée est ouverte et la porte de l’école est fermée.' },
          },
        ],
        words: [
          { say: OUVERT, fr: 'ouvert' },
          { say: FERME, fr: 'fermé' },
        ],
        points: [
          'Tu reconnais les deux noms collés : *bâbu l-masjidi*, la porte de la mosquée.',
          '*Bayt* est masculin, *bâb* aussi. Le français dit « elle est loin », l’arabe, *huwa baʿîdun*.',
          'Un bureau, une chambre, une pièce : *ghurfa* sert pour tout. *Ghurfatu l-mudîri*, le bureau du directeur.',
        ],
        mouth: '*mughlaq* : le *gh* ressemble au « r » de Paris, sans le rouler. Le *q* se dit avec l’arrière de la langue, tout près de la luette, d’un coup sec.',
      },
      practice: {
        kind: 'choix',
        title: 'Quelle porte ?',
        intro: 'Lis, puis touche.',
        rounds: [
          { ask: 'Quelle porte est ouverte ?', say: [13], choices: [ECOLE, MAISON, MOSQUEE], answer: 2, explain: '*bâbu l-masjidi maftûḥun*, la porte de la mosquée est ouverte.' },
          { ask: 'Et laquelle est fermée ?', say: [13], choices: [ECOLE, MOSQUEE, MAISON], answer: 0, explain: '*bâbu l-madrasati mughlaqun*, la porte de l’école est fermée.' },
          { ask: 'Qui est sorti ?', say: [4], choices: [DIRECTEUR, PROFESSEUR, MARCHAND], answer: 1, explain: '*kharaja l-mudarrisu*, le professeur est sorti.' },
          { ask: 'De chez qui ?', say: [4], choices: [PROFESSEUR, MARCHAND, DIRECTEUR], answer: 2, explain: '*min ghurfati l-mudîri*, du bureau du directeur.' },
          { ask: 'Tu cherches la maison du professeur. Que demandes-tu ?', image: 'maison', choices: [{ say: [0, 0] }, { say: [10, 0] }], answer: 0, hint: 'Cherche بَيْت, la maison.', explain: 'أَيْنَ بَيْتُ الْمُدَرِّسِ ؟' },
        ],
      },
    },

    {
      title: 'Le banc qui sait tout',
      decor: 'banc',
      text: [
        'Dans chaque quartier, il y a un banc. Et sur ce banc, quelqu’un qui sait tout. Ce soir, c’est l’imam au turban clair, qui prend le frais avant la prière. Il commence par l’autre bout de la rue. Ibrâhîm traduit au fur et à mesure.',
        ibrahim([5], 'Ceci est la maison de Ḥâmid et celle-là est la maison de Khâlid.'),
        '— La première, je la connais, dit Yûsuf. On y habite.',
        'L’imam continue. Il en est déjà aux enfants des voisins.',
        ibrahim([6], 'Le fils de ʿAmmâr est étudiant et le fils de Yâsir est commerçant.'),
        ibrahim([11], 'La fille de Ḥâmid est à l’école et la fille de Muḥammad est à l’université.'),
        '— Papa n’a pas de fille ! s’étonne Ibrâhîm.',
        '— Un autre Ḥâmid, dit Laylâ, qui tient ses comptes. Et c’est mon septième Muḥammad depuis lundi.',
        'Au bord du trottoir, un vieil homme répare des sandales à la lumière d’une lanterne. Il a la barbe de Jaddî, exactement. Ibrâhîm court l’embrasser.',
        ibrahim([14], 'L’oncle de Ḥâmid est pauvre.'),
        'Le vieil homme ouvre un mouchoir. Dedans, il y a quatre dattes, son dîner. Il en donne trois.',
      ],
      note: {
        title: 'La famille au bout des noms',
        words: [
          { say: FILS, fr: 'fils' },
          { say: FILLE_DE, fr: 'fille' },
          { say: ONCLE, fr: 'oncle, frère du père' },
          { say: ONCLE_MERE, fr: 'oncle, frère de la mère' },
        ],
        points: [
          '*Ibnu ʿammârin*, « le fils de ʿAmmâr ». Beaucoup de noms célèbres sont faits ainsi.',
          'Au milieu d’une phrase, le « i » de *ibn* disparaît. On écrit وَابْنُ, on dit *wabnu*.',
          'Le français dit « oncle » pour tout le monde. L’arabe précise : *ʿamm* du côté du père, *khâl* du côté de la mère.',
          'Les deux noms collés peuvent se suivre dans une même phrase : garde bien chaque chose avec son maître.',
        ],
        travel: '*ibn* a voyagé dans les livres d’histoire : Ibn Baṭṭûṭa, le grand voyageur, est « le fils de Baṭṭûṭa ».',
      },
      practice: {
        kind: 'choix',
        title: 'Qui est à qui ?',
        intro: 'Garde bien chaque chose avec son maître.',
        rounds: [
          { ask: 'Que fait le fils de Yâsir ?', say: [6], choices: [PROFESSEUR, MARCHAND, INGENIEUR], answer: 1, explain: '*wabnu yâsirin tâjirun*, le fils de Yâsir est commerçant.' },
          { ask: 'Où est la fille de Muḥammad ?', say: [11], choices: [ECOLE, MOSQUEE, UNIVERSITE], answer: 2, explain: '*fi l-jâmiʿati*, à l’université.' },
          { ask: 'Et la fille de Ḥâmid ?', say: [11], choices: [ECOLE, UNIVERSITE, MAISON], answer: 0, explain: '*fi l-madrasati*, à l’école.' },
          { ask: 'Le frère de ton père, c’est ton…', choices: [{ say: ONCLE_MERE }, { say: ONCLE }, { say: FILS }], answer: 1, hint: '*khâl*, c’est du côté de ta mère.', explain: '*ʿamm*, l’oncle paternel.' },
          { ask: 'On te montre deux maisons, l’une tout près, l’autre plus loin.', image: 'maison', choices: [{ say: [5] }, { say: [6] }], answer: 0, hint: 'Cherche هَذَا, tout près, et ذَلِكَ, plus loin.', explain: 'Ceci est la maison de Ḥâmid et celle-là est la maison de Khâlid.' },
        ],
      },
    },

    {
      title: 'Sous la voiture',
      decor: 'souslavoiture',
      text: [
        'Au coin suivant, deux jambes dépassent d’un coffre ouvert. Ibrâhîm les reconnaît aux sandales.',
        ibrahim([15], 'La voiture de ʿAbbâs est dans la rue.'),
        'Le reste de ʿAbbâs apparaît, tout décoiffé, un porte-clés à la main. Un seul problème : il n’y a plus qu’une clé dessus.',
        abbas([7, 0], 'Voici la clé de la voiture,'),
        abbas([7, 1], 'où est la clé de la maison ?'),
        'Au même moment, on aboie. Mais d’où ?',
        yusuf([17, 0], 'Où est le chien ?'),
        layla([17, 1], 'Il est sous la voiture.'),
        'Un petit garçon est couché à plat ventre sur le trottoir, une friandise au bout des doigts. ʿAbbâs, qui n’a pas ses lunettes, ne voit qu’un pantalon. Il prend sa grosse voix.',
        abbas([8, 0], 'Qui es-tu, mon garçon ?'),
        'Le pantalon se retourne. Ibrâhîm éclate de rire avant même la réponse.',
        ibrahim([8, 1], 'Je suis le fils de ʿAbbâs.'),
        'Un second pantalon dépasse, de l’autre côté.',
        abbas([9, 0], 'Et celui-là, c’est le fils de qui ?'),
        ibrahim([9, 1], 'C’est le fils de Khâlid.'),
        'Le chien sort enfin, la queue battante. Entre ses dents, il y a une clé.',
      ],
      note: {
        title: 'Ô toi, là-bas !',
        formulas: [
          {
            parts: [
              { ar: 'مَنْ أَنْتَ', tr: 'man anta', fr: 'qui es-tu' },
              { ar: 'يَا', tr: 'yâ', fr: 'ô' },
              { ar: 'وَلَدُ', tr: 'waladu', fr: 'garçon' },
            ],
            result: { say: [8, 0], fr: 'Qui es-tu, mon garçon ?' },
          },
        ],
        words: [
          { say: O, fr: 'ô, pour appeler' },
          { say: MERCI_KARIM, fr: 'merci, Karîm' },
        ],
        points: [
          'Pour appeler quelqu’un, mets *yâ* devant. En français, « ô » fait poème ; en arabe, on le dit toute la journée.',
          'Après *yâ*, le nom perd son « n » : *waladun* devient *yâ waladu*. Et pas de *al-* non plus.',
          '*Ibnu man ?*, « le fils de qui ? » : *man* prend la place du propriétaire, comme dans *sayyâratu man*.',
        ],
        mouth: '*yâ* se tient, un peu comme quand on hèle un ami de loin : *yââ*.',
      },
      practice: {
        kind: 'choix',
        title: 'Autour de la voiture',
        intro: 'Lis, puis réponds.',
        rounds: [
          { ask: 'Où est la voiture de ʿAbbâs ?', say: [15], choices: [ECOLE, RUE, MOSQUEE], answer: 1, explain: '*fi sh-shâriʿi*, dans la rue.' },
          { ask: 'Qui est sous la voiture ?', say: [17], choices: [CHIEN, GARCON, CLE], answer: 0, explain: '*al-kalbu*, le chien.' },
          { ask: 'Quelle clé ʿAbbâs a-t-il perdue ?', say: [7], choices: [VOITURE, ECOLE, MAISON], answer: 2, hint: 'Celle de la voiture, il l’a dans la main.', explain: '*ayna miftâḥu l-bayti ?* Où est la clé de la maison ?' },
          { ask: 'Tu appelles un garçon que tu ne connais pas. Que dis-tu ?', image: 'garcon', choices: [{ say: [8, 0] }, { say: [17, 0] }, { say: [7, 1] }], answer: 0, hint: 'Cherche يَا, « ô ».', explain: 'Qui es-tu, mon garçon ? مَنْ أَنْتَ يَا وَلَدُ ؟' },
          { ask: 'Karîm t’a rapporté ta clé.', image: 'cle', choices: [{ say: MERCI_KARIM }, { say: [9, 0] }], answer: 0, explain: '*shukran yâ karîmu*, merci, Karîm.' },
        ],
      },
    },

    {
      title: 'La ville illuminée',
      decor: 'illuminee',
      text: [
        'Le raccourci d’Ibrâhîm passe par un escalier, une cour, un autre escalier. En haut, plus un mur. Toute la ville est là, d’un seul coup, avec ses milliers de lumières. Et au milieu, un dôme vert.',
        'Une dame est arrêtée sur la dernière marche, une petite valise à la main. Elle vient de très loin. Elle pose sa question tout bas, comme si elle connaissait déjà la réponse. Laylâ la répète, aussi doucement.',
        layla([10, 0], 'Où est la mosquée du Messager d’Allah ?'),
        ibrahim([10, 1], 'Elle est à Médine, la ville illuminée.'),
        'Il n’ajoute rien. Il tend juste la main vers le dôme. La dame pose sa valise.',
        yusuf([3], 'Muḥammad ﷺ est le Messager d’Allah.'),
        'Ils restent un moment sans parler. Puis la dame explique qu’elle ira ensuite à La Mecque, voir ce qu’elle n’a encore vu que sur un tapis de prière.',
        layla([2], 'La Kaʿba est la maison d’Allah.'),
        'De son sac, elle tire un petit livre usé, plein de marque-pages. Pas besoin de le présenter.',
        ibrahim([1], 'Le Coran est le livre d’Allah.'),
        '— Trois fois deux noms, compte Laylâ dans son cahier. Je crois que ce sont les plus beaux.',
      ],
      note: {
        title: 'Trois noms à la suite',
        formulas: [
          {
            parts: [
              { ar: 'أَيْنَ', tr: 'ayna', fr: 'où (est)' },
              { ar: 'مَسْجِدُ', tr: 'masjidu', fr: 'la mosquée' },
              { ar: 'رَسُولِ', tr: 'rasûli', fr: 'du Messager' },
              { ar: 'اللَّهِ', tr: 'llâhi', fr: 'd’Allah' },
            ],
            result: { say: [10, 0], fr: 'Où est la mosquée du Messager d’Allah ?' },
          },
        ],
        words: [{ say: LA_LUMINEUSE, fr: 'Médine, « la ville illuminée »' }],
        points: [
          'On peut coller trois noms. Seul le premier est libre ; tous les autres finissent par *-i*.',
          'Le nom du milieu, *rasûli*, ne prend ni *al-* ni *tanwîn*, puisqu’un autre nom le suit.',
          '*Madîna* veut dire « ville ». Avec *al-*, c’est *la* ville : Médine. Tu habites dans un mot que tu sais lire.',
          'Le signe ﷺ se lit après le nom du Prophète : « qu’Allah prie sur lui et le salue ».',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Les plus beaux noms',
        intro: 'Associe chaque phrase à ce qu’elle dit.',
        rounds: [
          { ask: 'De quoi parle-t-on ?', say: [2], choices: [MOSQUEE, CORAN, KAABA], answer: 2, explain: '*al-kaʿbatu baytu llâhi*, la Kaʿba est la maison d’Allah.' },
          { ask: 'Et ici ?', say: [1], choices: [CORAN, KAABA, MOSQUEE], answer: 0, explain: '*al-qurʾânu kitâbu llâhi*, le Coran est le livre d’Allah.' },
          { ask: 'Que cherche la dame ?', say: [10, 0], choices: [ECOLE, MOSQUEE, MAISON], answer: 1, explain: '*masjidu rasûli llâhi*, la mosquée du Messager d’Allah.' },
          { ask: 'Comment lui réponds-tu ?', choices: [{ say: [0, 1] }, { say: [10, 1] }], answer: 1, hint: 'Cherche الْمَدِينَة, Médine.', explain: 'Elle est à Médine : هُوَ فِي الْمَدِينَةِ الْمُنَوَّرَةِ' },
          { ask: 'Quelle phrase parle du Prophète ﷺ ?', choices: [{ say: [3] }, { say: [2] }, { say: [1] }], answer: 0, hint: 'Cherche رَسُول, « messager ».', explain: 'مُحَمَّدٌ ﷺ رَسُولُ اللَّهِ' },
        ],
      },
    },

    {
      title: 'La bonne porte',
      decor: 'bonneporte',
      text: [
        'En bas de l’escalier, une petite maison à deux étages, deux sonnettes, deux étiquettes. Laylâ approche son nez de la première.',
        '— Au fait, il s’appelle comment, le professeur ?',
        'Silence. Depuis dix jours, ils disent « le professeur ». Personne n’a jamais demandé. Ibrâhîm déchiffre, relit pour être sûr, et relève la tête.',
        ibrahim([12], 'Le professeur s’appelle Saʿîd et l’ingénieur s’appelle Khâlid.'),
        '— Encore un Khâlid ! soupire Laylâ. Et est-ce le bon Saʿîd ? Dans cette ville, il faut se méfier. La porte s’entrouvre. Un tout petit garçon apparaît, une tartine à la main.',
        yusuf([16, 0], 'Tu es le fils de qui ?'),
        'Le petit avale sa bouchée, se redresse, et répond bien fort, comme à l’école.',
        ibrahim([16, 1], 'Je suis le fils du professeur.'),
        '— Trouvé ! crie Yûsuf.',
        'Derrière le petit garçon, on entend rire, et des verres qui tintent. Ça sent la menthe. Il ne reste plus qu’à entrer, et à dire bonjour comme il faut.',
      ],
      practice: {
        kind: 'oral',
        title: 'Demande ton chemin',
        intro: 'Écoute la question, réponds à voix haute par une phrase entière, puis vérifie.',
        cards: [
          { image: 'maison', question: [0, 0], reply: [0, 1], fr: 'Où est la maison du professeur ? Elle est loin.' },
          { image: 'chien', question: [17, 0], reply: [17, 1], fr: 'Où est le chien ? Il est sous la voiture.' },
          { image: 'garcon', question: [8, 0], reply: [8, 1], fr: 'Qui es-tu, mon garçon ? Je suis le fils de ʿAbbâs.' },
          { image: 'maitre', question: [16, 0], reply: [16, 1], fr: 'Tu es le fils de qui ? Je suis le fils du professeur.' },
          { image: 'mosquee', question: [10, 0], reply: [10, 1], fr: 'Où est la mosquée du Messager d’Allah ? Elle est à Médine, la ville illuminée.' },
        ],
      },
    },
  ],

  words: [
    { place: 'Dans la rue', items: [RUE, VOITURE, CHIEN, CLE, PORTE] },
    { place: 'Les bâtiments', items: [MAISON, MOSQUEE, ECOLE, UNIVERSITE] },
    { place: 'Les gens', items: [PROFESSEUR, INGENIEUR, MARCHAND, DIRECTEUR, GARCON] },
    { place: 'En haut de l’escalier', items: [CORAN, KAABA] },
  ],

  small: [petit(O, 'ô, pour appeler'), petit(NOM, 'nom'), petit(FILS, 'fils'), petit(FILLE_DE, 'fille'), petit(ONCLE, 'oncle, côté père'), petit(ONCLE_MERE, 'oncle, côté mère'), petit(OUVERT, 'ouvert'), petit(FERME, 'fermé'), petit(SOUS, 'sous'), petit(ICI, 'ici'), petit(QUI_A, 'à qui'), petit(OU, 'où')],

  keep: [
    '*Yâ* pour appeler. Le nom qui suit perd son « n » : *yâ waladu*.',
    '*Ibnu…*, « le fils de » ; *bintu…*, « la fille de ». Au milieu d’une phrase, le « i » de *ibn* ne se dit plus.',
    'On peut coller trois noms : *masjidu rasûli llâhi*. À partir du deuxième, tous finissent par *-i*.',
    'Pour demander « de qui ? », mets *man* à la fin : *ibnu man ?*',
  ],

  writing: {
    copy: [[1], [15], [13]],
    tip: 'Dans ابْن et اسْم, l’*alif* du début est un simple marchepied : il porte le « i » quand le mot commence la phrase, puis il se tait. On l’écrit quand même, sans *hamza*.',
    dictation: [
      { say: [2], fr: 'La Kaʿba est la maison d’Allah.' },
      { say: [15], fr: 'La voiture de ʿAbbâs est dans la rue.' },
      { say: [14], fr: 'L’oncle de Ḥâmid est pauvre.' },
      { say: [13], fr: 'La porte de la mosquée est ouverte et la porte de l’école est fermée.' },
      { say: [16], fr: 'Tu es le fils de qui ? Je suis le fils du professeur.' },
    ],
  },

  challenge: [
    { ask: 'Tu veux appeler un garçon dans la rue. Quel petit mot mets-tu devant ?', image: 'garcon', choices: [{ say: OU }, { say: O }, { say: QUI_A }], answer: 1, explain: '*yâ waladu !*' },
    { ask: 'Quelle phrase dit où est la voiture ?', image: 'voiture', choices: [{ say: [15] }, { say: [7, 0] }, { say: [14] }], answer: 0, hint: 'Cherche الشَّارِع, la rue.', explain: 'La voiture de ʿAbbâs est dans la rue : سَيَّارَةُ عَبَّاسٍ فِي الشَّارِعِ' },
    { ask: 'Lis. Comment s’appelle l’ingénieur ?', say: [12], choices: [{ label: 'le premier nom', say: PROFESSEUR.say }, { label: 'le deuxième nom', say: INGENIEUR.say }], answer: 1, hint: 'Cherche الْمُهَنْدِسِ, puis le mot juste après.', explain: '*wasmu l-muhandisi khâlidun* : il s’appelle Khâlid.' },
    { ask: 'On te demande : « Tu es le fils de qui ? » Tu habites chez le professeur.', image: 'maitre', choices: [{ say: [8, 1] }, { say: [9, 1] }, { say: [16, 1] }], answer: 2, explain: 'Je suis le fils du professeur : أَنَا ابْنُ الْمُدَرِّسِ' },
    { ask: 'Le chien aboie, mais on ne le voit pas. Que réponds-tu ?', image: 'chien', choices: [{ say: [0, 1] }, { say: [17, 1] }], answer: 1, hint: 'Cherche تَحْتَ, « sous ».', explain: 'Il est sous la voiture : هُوَ تَحْتَ السَّيَّارَةِ' },
    { ask: 'Quelle phrase colle trois noms ?', choices: [{ say: [10, 0] }, { say: [0, 0] }, { say: [2] }], answer: 0, hint: 'Compte les noms après *ayna*.', explain: '*masjidu rasûli llâhi* : la mosquée, du Messager, d’Allah.' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Appelé par son nom',
    before: 'Toute la soirée, on s’est appelés dans la rue. Dans le Coran aussi, on appelle, et ce petit mot revient très souvent. Ici, le prophète Ibrâhîm vient d’accepter la plus dure des épreuves. À cet instant, Allah l’appelle.',
    ar: 'وَنَادَيْنَاهُ أَنْ يَا إِبْرَاهِيمُ',
    tr: 'wa-nâdaynâhu an yâ ibrâhîmu',
    fr: 'Et Nous l’appelâmes : « Ô Ibrâhîm ! »',
    source: 'Coran, sourate aṣ-Ṣâffât (37), verset 104',
    recited: '037-104',
    after: '*Yâ ibrâhîmu* : *yâ*, puis le nom, qui finit par *-u*, exactement comme *yâ waladu*. Le premier mot, *nâdaynâhu*, « Nous l’appelâmes », vient de la même racine que *nidâʾ*, l’appel. Le récitant s’arrête sur le nom : on entend *ibrâhîm*.',
  },

  next: 'La porte est ouverte, le thé est servi. Maintenant, il faut entrer, saluer, demander des nouvelles, dire son nom. Une vraie conversation, du début à la fin. Et ce soir, quelqu’un va enfin s’asseoir.',

  grammar: [
    {
      title: 'L’appel, an-nidâʾ',
      level: 2,
      blocks: [
        { type: 'p', text: 'يَا, *yâ*, est un *ḥarf nidâʾ*, un mot d’appel. Le nom appelé, *al-munâdâ*, garde ici un *-u* fixe, sans *tanwîn* et sans *al-*.' },
        {
          type: 'table',
          head: ['Tout seul', 'Quand on appelle', 'Sens'],
          rows: [
            ['وَلَدٌ (waladun)', 'يَا وَلَدُ (yâ waladu)', 'ô garçon'],
            ['كَرِيمٌ (karîmun)', 'يَا كَرِيمُ (yâ karîmu)', 'ô Karîm'],
            ['أُسْتَاذٌ (ustâdhun)', 'يَا أُسْتَاذُ (yâ ustâdhu)', 'ô professeur'],
            ['شَيْخٌ (shaykhun)', 'يَا شَيْخُ (yâ shaykhu)', 'ô cheikh'],
          ],
        },
        { type: 'p', text: 'Quand le nom appelé est suivi d’un autre nom collé, la fin change : on dit يَا رَسُولَ اللَّهِ, *yâ rasûla llâhi*. Retiens la formule, la règle viendra plus tard.' },
      ],
    },
    {
      title: 'Ibn, ism : une hamza qui s’efface',
      level: 2,
      blocks: [
        { type: 'p', text: 'Dans ابْن (*ibn*) et اسْم (*ism*), le premier « i » ne sert qu’à démarrer. Dès qu’un mot précède, il disparaît, comme le « a » de *al-*.' },
        {
          type: 'table',
          head: ['Au début', 'Après un mot'],
          rows: [
            ['ابْنُ عَمَّارٍ (ibnu ʿammârin)', 'وَابْنُ يَاسِرٍ (wabnu yâsirin)'],
            ['اسْمُ الْمُدَرِّسِ (ismu l-mudarrisi)', 'وَاسْمُ الْمُهَنْدِسِ (wasmu l-muhandisi)'],
          ],
        },
      ],
    },
    {
      title: 'Les pièges de l’annexion',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['À éviter', 'Juste', 'Pourquoi'],
          rows: [
            ['الْبَيْتُ الْمُدَرِّسِ', 'بَيْتُ الْمُدَرِّسِ', 'le premier nom ne prend pas de الْـ'],
            ['بَيْتٌ الْمُدَرِّسِ', 'بَيْتُ الْمُدَرِّسِ', 'ni de tanwîn'],
            ['بَيْتُ الْمُدَرِّسُ', 'بَيْتُ الْمُدَرِّسِ', 'le deuxième finit par -i'],
          ],
        },
      ],
    },
  ],

  terms: [
    { ar: 'النِّدَاء', tr: 'an-nidâʾ', fr: 'l’appel' },
    { ar: 'الْمُنَادَى', tr: 'al-munâdâ', fr: 'celui qu’on appelle' },
    { ar: 'حَرْف نِدَاء', tr: 'ḥarf nidâʾ', fr: 'un mot pour appeler, comme *yâ*' },
  ],
} satisfies Story
