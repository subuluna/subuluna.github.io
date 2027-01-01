/**
 * Chapitre 14, « La photo de famille » : le deuxième dialogue du cours. Il n'a pas d'exemple enregistré :
 * l'histoire se sert de phrases dites dans d'autres chapitres, et le dialogue se lit en entier dans les pages de grammaire.
 */
import type { Glyph } from '../../adventures'
import type { Extrait, Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })
const ali = (say: Say, fr: string): Line => ({ who: 'ali', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const bout = (whole: Glyph, from: number, to?: number): Extrait => ({ ...whole, from, to })

/** Les phrases prises à d'autres chapitres. */
const A_MOI = seul('بَيْتِي، أُمِّي، أَبِي، سَيَّارَتِي', 'baytî, ummî, abî, sayyâratî')
const [MA_MAISON, MA_MERE, MON_PERE, MA_VOITURE] = [bout(A_MOI, 0), bout(A_MOI, 1), bout(A_MOI, 2), bout(A_MOI, 3)]
const LES_MAINS = seul('هَذِهِ يَدِي، هَذِهِ يَدُكَ', 'hâdhihi yadî, hâdhihi yaduka')
const [MA_MAIN, TA_MAIN] = [bout(LES_MAINS, 0), bout(LES_MAINS, 1)]
const LES_MAISONS = seul('بَيْتُكَ، بَيْتُكِ، بَيْتُهُ، بَيْتُهَا', 'baytuka, baytuki, baytuhu, baytuhâ')
const [SA_MAISON_LUI, SA_MAISON_ELLE] = [bout(LES_MAISONS, 2), bout(LES_MAISONS, 3)]
const AICHA = seul('عَائِشَةُ طَبِيبَةٌ وَأُخْتُهَا مُمَرِّضَةٌ', 'ʿâʾishatu ṭabîbatun wa-ukhtuhâ mumarriḍatun')
const SON_PERE = seul('أَبُوهُ فِي الْجَزَائِرِ', 'abûhu fî l-jazâʾiri')
const ZAYNAB = seul('هَذِهِ بِنْتٌ طَالِبَةٌ، اسْمُهَا زَيْنَبُ', 'hâdhihi bintun ṭâlibatun, ismuhâ zaynabu')
const CHEZ_NOUS = seul('أَبِي وَأُمِّي فِي الْبَيْتِ', 'abî wa-ummî fî l-bayti')
const MA_SOEUR = seul('أُخْتِي لَهَا طِفْلٌ صَغِيرٌ', 'ukhtî lahâ ṭiflun ṣaghîrun')
const UNE_SOEUR = seul('أَلَكَ أُخْتٌ؟ نَعَمْ، لِي أُخْتٌ وَاحِدَةٌ', 'a-laka ukhtun ? naʿam, lî ukhtun wâḥidatun')
const SON_FILS = seul('هَذَا ابْنُهُ عَبْدُ اللَّهِ', 'hâdhâ bnuhu ʿAbdu Llâh')
const MESSAGER = seul('مُحَمَّدٌ ﷺ رَسُولُ اللَّهِ', 'muḥammadun ṣalla llâhu ʿalayhi wa-sallam rasûlu llâhi')
const SA_MOSQUEE = seul('أَيْنَ مَسْجِدُ رَسُولِ اللَّهِ ؟ هُوَ فِي الْمَدِينَةِ الْمُنَوَّرَةِ', 'ayna masjidu rasûli llâhi ? huwa fi l-madînati l-munawwarati')
const MERES = seul('أُمَّهَاتُ الْمُؤْمِنِينَ', 'ummahâtu l-muʾminîna')
const FILS_DE_QUI = seul('ابْنُ مَنْ أَنْتَ ؟ أَنَا ابْنُ الْمُدَرِّسِ', 'ibnu man anta ? anâ bnu l-mudarrisi')
const UNE_MAISON = seul('أَهَذَا بَيْتٌ ؟ نَعَمْ، هَذَا بَيْتٌ', 'a-hâdhâ baytun ? naʿam, hâdhâ baytun')
const QUI_EST_CE = seul('مَنْ هَذَا ؟ هَذَا وَلَدٌ', 'man hâdhâ ? hâdhâ waladun')

const OUI = seul('نَعَمْ', 'naʿam')
const ONCLE = seul('عَمّ', 'ʿamm')
const TANTE = seul('عَمَّة', 'ʿamma')
const ONCLE_MERE = seul('خَال', 'khâl')
const TANTE_MERE = seul('خَالَة', 'khâla')
const FILS = seul('ابْن', 'ibn')
const FILLE = seul('ابْنَة', 'ibna')
const PETIT = seul('طِفْل', 'ṭifl')

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })
const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const ALBUM = mot('album', 'صُورَة', 'ṣûra', 'une photo, une image')
const FAMILLE = mot('famille', 'أُسْرَة', 'usra', 'une famille')
const PERE = mot('pere', 'وَالِد', 'wâlid', 'un père')
const MERE = mot('mere', 'وَالِدَة', 'wâlida', 'une mère')
const FRERE = mot('frere', 'أَخ', 'akh', 'un frère')
const SOEUR = mot('soeur', 'أُخْت', 'ukht', 'une sœur')
const GRANDPERE = mot('grandpere', 'جَدّ', 'jadd', 'un grand-père')
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const VOITURE = mot('voiture', 'سَيَّارَةٌ', 'sayyâratun', 'une voiture')
const MAIN = mot('main', 'يَدٌ', 'yadun', 'une main')
const ARBRE = mot('arbre', 'شَجَرَةٌ', 'shajaratun', 'un arbre')

export default {
  host: 'Laylâ',
  cover: {
    decor: 'chezali',
    text: [
      'ʿAlî habite la maison à la porte grenat. Il sert le thé, pousse les coussins, et pose sur la table un album rouge, gros comme un dictionnaire. « La fête, c’était pour vous présenter mes voisins, dit-il. Maintenant, je vous présente ma famille. »',
      'Dans un album, une question revient à chaque page : à qui est-ce ? À moi, à lui, à elle ? L’arabe répond avec une ou deux lettres, collées à la fin du mot. Yûsuf, lui, tourne les pages de plus en plus lentement.',
    ],
    people: [
      { who: 'ali', text: 'raconte sa vie en photos.' },
      { who: 'ibrahim', text: 'commente tout, même les nuages.' },
      { who: 'layla', text: 'cherche les lettres au bout des mots.' },
      { who: 'yusuf', text: 'pense à une autre maison.' },
    ],
    goals: ['dire « mon », « ma » avec *-î*', 'dire « son », « sa » : *-hu* pour lui, *-hâ* pour elle', 'nommer les gens d’une famille'],
  },

  scenes: [
    {
      title: 'La première page',
      decor: 'album14',
      text: [
        '— C’est toi, ce bébé ? crie Ibrâhîm.',
        'Sur la photo, un bébé très fier lève le bras. À son poignet pend une montre d’adulte, énorme. « La montre de mon père, dit ʿAlî. Je ne voulais pas la rendre. Il a fini par me la donner, vingt ans plus tard. » Il remonte sa manche. C’est la même.',
        'Puis il pose le doigt sur les autres photos, une par une.',
        ali(MA_MAISON, 'Ma maison.'),
        ali(MA_MERE, 'Ma mère.'),
        ali(MON_PERE, 'Mon père.'),
        ali(MA_VOITURE, 'Ma voiture !'),
        'Laylâ colle presque son nez sur la page. Les quatre mots finissent pareil. Un long « î », comme une petite corde qui relie chaque chose à ʿAlî.',
        'En bas, il y a une trace bleue : cinq doigts minuscules trempés dans la peinture. ʿAlî pose sa grande main à côté, puis attrape celle de Yûsuf et l’étale sur la page.',
        ali(MA_MAIN, 'Voici ma main…'),
        ali(TA_MAIN, '… et voici ta main.'),
      ],
      note: {
        title: 'Un *-î*, et c’est à moi',
        formulas: [
          {
            parts: [
              { ar: 'بَيْت', tr: 'bayt', fr: 'maison' },
              { ar: 'ـِي', tr: 'î', fr: 'à moi' },
            ],
            result: { say: MA_MAISON, fr: 'Ma maison.' },
          },
        ],
        points: [
          'Colle un ي au bout du nom, prononce un long « î », et la chose est à toi : *baytî*, *abî*, *ummî*.',
          'Si le mot finit par ة, la lettre ronde s’ouvre et devient ت : *sayyâra*, puis *sayyâratî*.',
          'Il n’y a plus ni *al-*, ni *tanwîn*. « Ma maison », on sait déjà laquelle c’est.',
          'Pour « ta main », c’est *-ka* quand on parle à un garçon : *yaduka*.',
        ],
        mouth: '*ummî* : le « m » est doublé, on le garde un instant bouche fermée, puis on tient le « î ».',
      },
      practice: {
        kind: 'choix',
        title: 'Les photos de ʿAlî',
        intro: 'Écoute-le, puis trouve la photo.',
        rounds: [
          { ask: 'Quelle photo montre-t-il ?', say: MA_MERE, choices: [PERE, MERE, MAISON], answer: 1, explain: '*ummî*, ma mère.' },
          { ask: 'Et maintenant ?', say: MA_VOITURE, choices: [VOITURE, MAIN, MAISON], answer: 0, explain: '*sayyâratî*, ma voiture.' },
          { ask: 'Tu montres ta propre maison. Que dis-tu ?', image: 'maison', choices: [{ say: MAISON.say }, { say: MA_MAISON }], answer: 1, hint: 'Il faut un long « î » au bout.', explain: '*baytî*, ma maison.' },
          { ask: 'Tu montres la main de Yûsuf, à Yûsuf.', image: 'main', choices: [{ say: MA_MAIN }, { say: TA_MAIN }], answer: 1, hint: '*-ka*, c’est « à toi ».', explain: '*hâdhihi yaduka*, voici ta main.' },
        ],
      },
    },

    {
      title: 'Les enfants d’à côté',
      decor: 'voisins14',
      text: [
        'ʿAlî tourne la page. Deux petites filles très sérieuses ont mis un pansement à un chat. Le chat n’a pas l’air malade. Il a l’air vexé.',
        '— Ce sont les sœurs de l’ingénieur, dit ʿAlî. Elles s’entraînaient déjà. Vous les avez vues hier, à la fête.',
        ibrahim(AICHA, 'ʿÂʾisha est médecin et sa sœur est infirmière.'),
        'La dame en blanc et la dame en rose ! Laylâ retourne la photo pour lire la date.',
        '— Et ce garçon, tout seul sur la marche ? demande Yûsuf.',
        ali(SON_PERE, 'Son père est en Algérie.'),
        '— Il était venu habiter ici un an, avec sa valise. Au début, il ne parlait à personne. Après, on ne pouvait plus l’arrêter.',
        'Yûsuf regarde longtemps la photo. Le garçon serre un livre contre lui. Sur la dernière image, une fille rit aux éclats.',
        ali(ZAYNAB, 'Voici une élève, son nom est Zaynab.'),
        '— ENCORE une Zaynab ! soupire Laylâ, et elle ajoute une étoile dans son cahier.',
      ],
      note: {
        title: 'À lui, à elle',
        formulas: [
          {
            parts: [
              { ar: 'بَيْتُ', tr: 'baytu', fr: 'maison' },
              { ar: 'ـهُ', tr: 'hu', fr: 'à lui' },
            ],
            result: { say: SA_MAISON_LUI, fr: 'Sa maison, à lui.' },
          },
          {
            parts: [
              { ar: 'بَيْتُ', tr: 'baytu', fr: 'maison' },
              { ar: 'ـهَا', tr: 'hâ', fr: 'à elle' },
            ],
            result: { say: SA_MAISON_ELLE, fr: 'Sa maison, à elle.' },
          },
        ],
        points: [
          'En français, « sa maison » ne dit pas si c’est à lui ou à elle. L’arabe le dit toujours.',
          '*Ukhtuhâ* : la sœur d’ʿÂʾisha. *Ismuhâ* : le nom de la fille. Dans les deux cas, *-hâ*, « à elle ».',
          '*Abûhu* : le père du garçon. Le mot *ab*, « père », s’allonge en *abû* devant *-hu*. C’est un petit mot à part.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'À lui ou à elle ?',
        intro: 'Regarde le bout du mot.',
        rounds: [
          { ask: 'À qui est cette maison ?', say: SA_MAISON_ELLE, choices: [{ label: 'à lui', say: SA_MAISON_LUI }, { label: 'à elle', say: SA_MAISON_ELLE }], answer: 1, hint: 'هَا finit par un long « â ».', explain: '*baytuhâ*, sa maison, à elle.' },
          { ask: 'Et celle-ci ?', say: SA_MAISON_LUI, choices: [{ label: 'à lui', say: SA_MAISON_LUI }, { label: 'à elle', say: SA_MAISON_ELLE }], answer: 0, explain: '*baytuhu*, sa maison, à lui.' },
          { ask: 'Lis. De qui parle-t-on, au début ?', say: AICHA, choices: [{ label: 'd’une médecin', say: seul('طَبِيبَة', 'ṭabîba') }, { label: 'd’une infirmière', say: seul('مُمَرِّضَة', 'mumarriḍa') }], answer: 0, explain: '*ʿâʾishatu ṭabîbatun* : ʿÂʾisha est médecin.' },
          { ask: 'Où est le père du garçon ?', say: SON_PERE, choices: [{ label: 'à la maison', say: seul('الْبَيْتُ', 'al-baytu') }, { label: 'en Algérie', say: SON_PERE }], answer: 1, explain: '*fi l-jazâʾiri*, en Algérie.' },
        ],
      },
    },

    {
      title: 'La dernière page',
      decor: 'derniere14',
      text: [
        'La dernière page est récente. Deux grandes photos seulement. ʿAlî tape dessus du bout du doigt, et sa voix devient plus douce.',
        ali(CHEZ_NOUS, 'Mon père et ma mère sont à la maison.'),
        ali(MA_SOEUR, 'Ma sœur a un petit enfant.'),
        '— Et là, c’est mon grand-père. Il a cent ans. Enfin, il dit cent ans depuis dix ans.',
        'Il se tourne vers Yûsuf.',
        ali(bout(UNE_SOEUR, 0), 'As-tu une sœur ?'),
        yusuf(bout(UNE_SOEUR, 1, 2), 'Oui, j’ai une seule sœur.'),
        '— Une seule, et c’est bien assez, ajoute-t-il. Mais Laylâ voit qu’il ne sourit qu’à moitié.',
        'Il a refermé l’album. Il lisse la couverture du plat de la main, comme on lisse un drap. « Mon père et ma mère sont à la maison, dit-il tout bas en français. Mais c’est loin, la maison. »',
        'Personne ne trouve quoi répondre. Alors Ibrâhîm se lève, prend Yûsuf par la manche, et dit : « Viens. Je connais une autre famille. »',
      ],
      note: {
        title: 'Côté père, côté mère',
        words: [
          { say: ONCLE, fr: 'l’oncle, frère du père' },
          { say: TANTE, fr: 'la tante, sœur du père' },
          { say: ONCLE_MERE, fr: 'l’oncle, frère de la mère' },
          { say: TANTE_MERE, fr: 'la tante, sœur de la mère' },
        ],
        points: [
          'Le français a un seul mot pour « oncle ». L’arabe en a deux : *ʿamm* du côté du père, *khâl* du côté de la mère.',
          'Beaucoup de noms de la famille passent au féminin avec un simple ة : *wâlid*, *wâlida* ; *jadd*, *jadda* ; *ʿamm*, *ʿamma*.',
          'Au Maghreb, on appelle souvent *ʿammî*, « mon oncle », un voisin plus âgé, par respect.',
        ],
        mouth: '*wâlid*, le père, a un long « â ». *walad*, l’enfant, n’en a pas. Un souffle de différence, et tu changes de génération.',
      },
      practice: {
        kind: 'choix',
        title: 'Autour de la table',
        intro: 'Place chacun sur la bonne chaise.',
        rounds: [
          { ask: 'Qui est-ce ?', say: GRANDPERE.say, choices: [PERE, GRANDPERE, FRERE], answer: 1, explain: '*jadd*, le grand-père.' },
          { ask: 'Le frère de ton père, comment l’appelles-tu ?', choices: [{ say: ONCLE_MERE }, { say: ONCLE }], answer: 1, hint: 'Du côté du père : la lettre ع.', explain: '*ʿamm*.' },
          { ask: 'On te pose cette question.', say: bout(UNE_SOEUR, 0), choices: [{ say: bout(UNE_SOEUR, 1, 2) }, { say: SON_PERE }], answer: 0, explain: 'نَعَمْ، لِي أُخْتٌ وَاحِدَةٌ : oui, j’ai une seule sœur.' },
          { ask: 'Où sont le père et la mère de ʿAlî ?', say: CHEZ_NOUS, choices: [VOITURE, MAISON], answer: 1, explain: '*fi l-bayti*, à la maison.' },
        ],
      },
    },

    {
      title: 'L’arbre aux noms',
      decor: 'arbre14',
      text: [
        'La bibliothèque est fraîche et presque vide. Au fond, un arbre couvre tout le mur. Il n’a ni oiseaux ni fruits. Il a des noms.',
        layla(ARBRE.say, 'Un arbre !'),
        'Il n’y a aucun visage. Juste des plaques de bois, et de belles lettres. Au milieu, une plaque verte, plus grande que les autres. Ibrâhîm la lit d’une voix qu’ils ne lui connaissaient pas.',
        ibrahim(MESSAGER, 'Muḥammad ﷺ est le Messager d’Allah.'),
        '— C’est sa famille, murmure Laylâ. Son père, ʿAbd Allâh. Sa mère, Âmina.',
        'Ibrâhîm suit une branche du doigt, vers le bas.',
        ibrahim(SON_FILS, 'Voici son fils ʿAbd Allâh.'),
        '— Son père est mort avant sa naissance, dit ʿAlî. Sa mère, quand il avait six ans. C’est son grand-père qui l’a pris chez lui, là, tout en haut. Puis son oncle.',
        'Yûsuf lit *ʿAbd al-Muṭṭalib*, lentement. Il n’avait jamais pensé au Prophète ﷺ comme à un petit garçon à qui son père manque.',
        yusuf(bout(SA_MOSQUEE, 0), 'Où est la mosquée du Messager d’Allah ?'),
        ibrahim(bout(SA_MOSQUEE, 1), 'Elle est à Médine, la ville illuminée.'),
        '— Ici ? — Ici. À vingt minutes, à pied.',
      ],
      note: {
        title: 'Un arbre de famille',
        points: [
          '*Ibnuhu*, son fils : *ibn* et *-hu*. Après un autre mot, le « i » du début disparaît : *hâdhâ bnuhu*.',
          '*Rasûlu llâhi*, le Messager d’Allah : deux noms collés, le second finit par *-i*.',
          'Quand on nomme le Prophète, on ajoute une prière : *ṣalla llâhu ʿalayhi wa-sallam*. À l’écrit, un seul signe la contient : ﷺ.',
          'Ses épouses portent un nom de famille particulier : *ummahâtu l-muʾminîna*, « les mères des croyants ».',
        ],
        words: [
          { say: FILS, fr: 'un fils' },
          { say: FILLE, fr: 'une fille, l’enfant de quelqu’un' },
          { say: MERES, fr: 'les mères des croyants' },
        ],
      },
      practice: {
        kind: 'choix',
        title: 'De branche en branche',
        intro: 'Lis les plaques.',
        rounds: [
          { ask: 'Que voit Laylâ sur le mur ?', say: ARBRE.say, choices: [MAISON, ARBRE], answer: 1, explain: '*shajaratun*, un arbre.' },
          { ask: 'Lis. De qui parle Ibrâhîm ?', say: SON_FILS, choices: [{ label: 'de son père', say: PERE.say }, { label: 'de son fils', say: FILS }], answer: 1, hint: 'Cherche ابْن.', explain: '*hâdhâ bnuhu*, voici son fils.' },
          { ask: 'Un voyageur te demande son chemin.', say: bout(SA_MOSQUEE, 0), choices: [{ say: bout(SA_MOSQUEE, 1) }, { say: SON_PERE }], answer: 0, explain: '*huwa fi l-madînati l-munawwarati*, elle est à Médine.' },
          { ask: 'Une famille, comment dit-on ?', image: 'famille', choices: [{ say: ALBUM.say }, { say: FAMILLE.say }], answer: 1, explain: '*usra*. *Ṣûra*, c’est une photo.' },
        ],
      },
    },

    {
      title: 'Personne ne bouge !',
      decor: 'groupe14',
      text: [
        'C’est Laylâ qui a l’idée. Une photo pour Papa. Elle voulait juste eux deux. Mais Ibrâhîm s’est mis devant, et son père derrière, et tante Âmina passait par là. Anas a apporté son vélo. La cane est arrivée la dernière, au bon endroit, au bon moment.',
        'Au dos, Laylâ écrit une seule phrase, avec une seule lettre à la fin pour dire tout le reste.',
        layla(MA_MAISON, 'Ma maison.'),
        '— Notre maison, ici, explique-t-elle. On en a deux, maintenant. Ce n’est pas deux fois moins. C’est deux fois plus.',
        'La réponse arrive avant le dîner. Dans la cuisine, là-bas, Papa et Jaddî sont debout derrière deux chaises vides. Sur chaque chaise, un petit carton avec un prénom, écrit en arabe. Jaddî a mis tous les points.',
        yusuf(CHEZ_NOUS, 'Mon père et ma mère sont à la maison.'),
        '— Où est Maman ? — Elle tient l’appareil, andouille.',
        'Cette fois, Yûsuf rit pour de bon.',
      ],
      practice: {
        kind: 'oral',
        title: 'Présente les tiens',
        intro: 'Écoute la question, réponds par une phrase entière, puis vérifie.',
        cards: [
          { image: 'soeur', question: bout(UNE_SOEUR, 0), reply: bout(UNE_SOEUR, 1, 2), fr: 'As-tu une sœur ? Oui, j’ai une seule sœur.' },
          { image: 'maison', question: bout(UNE_MAISON, 0), reply: bout(UNE_MAISON, 1, 2), fr: 'Est-ce une maison ? Oui, c’est une maison.' },
          { image: 'frere', question: bout(QUI_EST_CE, 0), reply: bout(QUI_EST_CE, 1), fr: 'Qui est-ce ? C’est un enfant.' },
          { image: 'professeur', question: bout(FILS_DE_QUI, 0), reply: bout(FILS_DE_QUI, 1), fr: 'De qui es-tu le fils ? Je suis le fils du professeur.' },
          { image: 'mosquee', question: bout(SA_MOSQUEE, 0), reply: bout(SA_MOSQUEE, 1), fr: 'Où est la mosquée du Messager d’Allah ? Elle est à Médine.' },
        ],
      },
    },
  ],

  words: [
    { place: 'La famille', items: [FAMILLE, PERE, MERE, FRERE, SOEUR, GRANDPERE] },
    { place: 'Dans l’album', items: [ALBUM, MAISON, VOITURE, MAIN] },
    { place: 'Sur le mur', items: [ARBRE] },
  ],

  small: [petit(ONCLE, 'oncle, côté père'), petit(TANTE, 'tante, côté père'), petit(ONCLE_MERE, 'oncle, côté mère'), petit(TANTE_MERE, 'tante, côté mère'), petit(seul('جَدَّة', 'jadda'), 'grand-mère'), petit(FILS, 'fils'), petit(FILLE, 'fille de quelqu’un'), petit(PETIT, 'petit enfant'), petit(OUI, 'oui')],

  keep: [
    '*-î* veut dire « mon, ma » : *baytî*, ma maison.',
    '*-hu*, à lui ; *-hâ*, à elle : *baytuhu*, *baytuhâ*.',
    'Devant ces petites fins, ة redevient ت : *sayyâra*, *sayyâratî*.',
    '*Wâlid*, le père ; *walad*, l’enfant. *Ṣûra*, une photo ; *sûra*, une sourate.',
  ],

  writing: {
    copy: [CHEZ_NOUS, SON_FILS, SON_PERE],
    tip: 'Le ي de « mon » s’écrit au bout du mot, avec ses deux points dessous. Dans سَيَّارَتِي, regarde bien : le ة a disparu, un ت l’a remplacé, les bras ouverts vers le ي.',
    dictation: [
      { say: CHEZ_NOUS, fr: 'Mon père et ma mère sont à la maison.' },
      { say: MA_MAIN, fr: 'Voici ma main.' },
      { say: SON_PERE, fr: 'Son père est en Algérie.' },
      { say: MA_SOEUR, fr: 'Ma sœur a un petit enfant.' },
      { say: AICHA, fr: 'ʿÂʾisha est médecin et sa sœur est infirmière.' },
    ],
  },

  challenge: [
    { ask: 'Tu montres ton père. Que dis-tu ?', image: 'pere', choices: [{ say: MON_PERE }, { say: MA_MERE }], answer: 0, explain: '*abî*, mon père.' },
    { ask: 'Lis. À qui est la maison ?', say: SA_MAISON_LUI, choices: [{ label: 'à moi', say: MA_MAISON }, { label: 'à lui', say: SA_MAISON_LUI }, { label: 'à elle', say: SA_MAISON_ELLE }], answer: 1, explain: '*-hu*, à lui.' },
    { ask: 'La sœur de ta mère, c’est…', choices: [{ say: TANTE }, { say: TANTE_MERE }], answer: 1, hint: 'Du côté de la mère : la lettre خ.', explain: '*khâla*.' },
    { ask: 'Lis. Quel est le métier de la sœur d’ʿÂʾisha ?', say: AICHA, choices: [{ label: 'médecin', say: seul('طَبِيبَة', 'ṭabîba') }, { label: 'infirmière', say: seul('مُمَرِّضَة', 'mumarriḍa') }], answer: 1, hint: 'Lis après أُخْتُهَا.', explain: '*wa-ukhtuhâ mumarriḍatun*, et sa sœur est infirmière.' },
    { ask: 'Lequel veut dire « un père » ?', image: 'pere', choices: [{ say: seul('وَلَد', 'walad') }, { say: PERE.say }], answer: 1, hint: 'Cherche le long « â ».', explain: '*wâlid*, le père ; *walad*, l’enfant.' },
    { ask: 'ʿAlî te montre sa main. Que dit-il ?', image: 'main', choices: [{ say: MA_MAIN }, { say: TA_MAIN }], answer: 0, explain: '*hâdhihi yadî*, voici ma main.' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Un père et son enfant',
    before: '*Wâlid*, le père. *Walad*, l’enfant. Les deux mots sont de la même famille, et ils se tiennent côte à côte dans un verset très court, où Allah jure par eux.',
    ar: 'وَوَالِدٍ وَمَا وَلَدَ',
    tr: 'wa-wâlidin wa-mâ walada',
    fr: 'Et par un père et ce qu’il a engendré.',
    source: 'Coran, sourate al-Balad (90), verset 3',
    recited: '090-003',
    after: 'La sourate s’ouvre sur un serment, et ce verset le continue : « et par… ». Voilà pourquoi *wâlid* prend un *-in*. *Walada*, « il a engendré », a les trois mêmes lettres que *walad* : و, ل, د. Le premier serment portait sur une ville, La Mecque, où est né le Prophète ﷺ. À la fin, le récitant s’arrête : on entend *walad*.',
  },

  next: 'Le soir, en rentrant de la bibliothèque, Yûsuf remarque un homme. Il pose un panier devant une vieille porte, frappe deux coups, et s’en va très vite. Le lendemain, à la même heure, il recommence. Qui est cet homme ? Et à qui est cette porte ?',

  grammar: [
    {
      title: 'Le dialogue de ʿAlî et de ʿAmmâr',
      level: 2,
      blocks: [
        { type: 'p', text: 'Voici un dialogue entier, à lire tout seul. ʿAlî montre une photo à ʿAmmâr. Cache la colonne de droite, puis vérifie.' },
        {
          type: 'table',
          head: ['Qui parle', 'En arabe', 'En français'],
          rows: [
            ['ʿAlî', 'هَذِهِ صُورَةُ أُسْرَتِي (hâdhihi ṣûratu usratî)', 'Voici la photo de ma famille.'],
            ['ʿAmmâr', 'مَا شَاءَ اللَّهُ، مَنْ هَذَا ؟ (mâ shâʾa llâhu, man hâdhâ ?)', 'Mâ shâʾa Llâh, qui est-ce ?'],
            ['ʿAlî', 'هَذَا وَالِدِي عَدْنَانُ، وَهُوَ مُهَنْدِسٌ (hâdhâ wâlidî ʿadnânu, wa-huwa muhandisun)', 'C’est mon père ʿAdnân, il est ingénieur.'],
            ['ʿAlî', 'هَذِهِ وَالِدَتِي سَعِيدَةُ، وَهِيَ طَبِيبَةٌ (hâdhihi wâlidatî saʿîdatu, wa-hiya ṭabîbatun)', 'C’est ma mère Saʿîda, elle est médecin.'],
            ['ʿAlî', 'هَذَا أَخِي عِيسَى، وَهُوَ طَالِبٌ (hâdhâ akhî ʿîsâ, wa-huwa ṭâlibun)', 'C’est mon frère ʿÎsâ, il est étudiant.'],
            ['ʿAlî', 'هَذِهِ أُخْتِي عَبْلَةُ، وَهِيَ مُعَلِّمَةٌ (hâdhihi ukhtî ʿablatu, wa-hiya muʿallimatun)', 'C’est ma sœur ʿAbla, elle est enseignante.'],
            ['ʿAlî', 'وَهَذَا جَدِّي، وَهَذِهِ جَدَّتِي (wa-hâdhâ jaddî, wa-hâdhihi jaddatî)', 'Et voici mon grand-père, et voici ma grand-mère.'],
          ],
        },
        { type: 'p', text: '*Mâ shâʾa llâhu* veut dire « ce qu’Allah a voulu ». On le dit devant une belle chose. Prononce bien la petite coupure de la *hamza* dans *shâʾa*.' },
      ],
    },
    {
      title: 'La famille du Prophète ﷺ',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['هَذِهِ أُسْرَةُ الرَّسُولِ ﷺ (hâdhihi usratu r-rasûli)', 'C’est la famille du Messager ﷺ.'],
            ['هَذَا وَالِدُهُ عَبْدُ اللَّهِ (hâdhâ wâliduhu ʿabdu llâhi)', 'Voici son père, ʿAbd Allâh.'],
            ['وَهَذِهِ وَالِدَتُهُ آمِنَةُ (wa-hâdhihi wâlidatuhu âminatu)', 'Et voici sa mère, Âmina.'],
            ['وَهَذَا جَدُّهُ عَبْدُ الْمُطَّلِبِ (wa-hâdhâ jadduhu ʿabdu l-muṭṭalibi)', 'Et voici son grand-père, ʿAbd al-Muṭṭalib.'],
            ['وَهَذَا عَمُّهُ حَمْزَةُ (wa-hâdhâ ʿammuhu ḥamzatu)', 'Et voici son oncle Ḥamza.'],
            ['وَهَذِهِ عَمَّتُهُ صَفِيَّةُ (wa-hâdhihi ʿammatuhu ṣafiyyatu)', 'Et voici sa tante Ṣafiyya.'],
            ['وَهَذَا ابْنُهُ الْقَاسِمُ (wa-hâdhâ bnuhu l-qâsimu)', 'Et voici son fils al-Qâsim.'],
            ['وَهَذِهِ ابْنَتُهُ فَاطِمَةُ (wa-hâdhihi bnatuhu fâṭimatu)', 'Et voici sa fille Fâṭima.'],
          ],
        },
        { type: 'p', text: 'L’arbre porte aussi ses oncles al-ʿAbbâs et Abû Ṭâlib, ses fils ʿAbd Allâh et Ibrâhîm, et ses filles Zaynab, Ruqayya et Umm Kulthûm.' },
      ],
    },
    {
      title: 'Les petites fins qui possèdent',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Fin', 'Sens', 'Maison', 'Mère'],
          rows: [
            ['ـِي (-î)', 'à moi', 'بَيْتِي (baytî)', 'وَالِدَتِي (wâlidatî)'],
            ['ـُكَ (-ka)', 'à toi, un homme', 'بَيْتُكَ (baytuka)', 'وَالِدَتُكَ (wâlidatuka)'],
            ['ـُكِ (-ki)', 'à toi, une femme', 'بَيْتُكِ (baytuki)', 'وَالِدَتُكِ (wâlidatuki)'],
            ['ـُهُ (-hu)', 'à lui', 'بَيْتُهُ (baytuhu)', 'وَالِدَتُهُ (wâlidatuhu)'],
            ['ـُهَا (-hâ)', 'à elle', 'بَيْتُهَا (baytuhâ)', 'وَالِدَتُهَا (wâlidatuhâ)'],
          ],
        },
        { type: 'p', text: 'Ces fins sont des pronoms attachés, *ḍamîr muttaṣil*. Le nom et sa petite fin forment un *muḍâf* et un *muḍâf ilayh*, comme *baytu ḥâmidin*.' },
      ],
    },
  ],

  terms: [
    { ar: 'ضَمِير مُتَّصِل', tr: 'ḍamîr muttaṣil', fr: 'un pronom attaché au bout d’un mot' },
    { ar: 'مُضَاف', tr: 'muḍâf', fr: 'le nom possédé' },
  ],
} satisfies Story
