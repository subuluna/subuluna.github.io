/** Chapitre 8, « Les objets trouvés » : les 9 exemples du cours, un après-midi à rendre chaque chose à qui elle est. Les numéros sont ceux de `courses/…/08.json`. */
import type { Glyph } from '../../adventures'
import type { Extrait, Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const ICI = seul('هُنَا', 'hunâ')
const LA_BAS = seul('هُنَاكَ', 'hunâka')
const SOUS = seul('تَحْتَ', 'taḥta')
const SUR = seul('عَلَى', 'ʿalâ')
const DANS = seul('فِي', 'fî')
const O = seul('يَا', 'yâ')
const A_QUI = seul('لِمَنْ', 'liman')
const UN_LIVRE = seul('كِتَابٌ', 'kitâbun')
const LE_LIVRE = seul('الْكِتَابُ', 'al-kitâbu')
const LIVRE_BILAL = seul('كِتَابُ بِلَالٍ', 'kitâbu bilâlin')
const LIVRE_BILAL_NEUF = seul('كِتَابُ بِلَالٍ جَدِيدٌ', 'kitâbu bilâlin jadîdun')
const VOICI_CLE = seul('هَذَا مِفْتَاحُ السَّيَّارَةِ', 'hâdhâ miftâḥu s-sayyârati')
const SOUS_BUREAU = seul('تَحْتَ الْمَكْتَبِ', 'taḥta l-maktabi')
const LE_STYLO_CASSE = seul('الْقَلَمُ مَكْسُورٌ', 'al-qalamu maksûrun')
/** Une question et sa réponse, prises au chapitre 20. */
const CHAISE = seul('أَيْنَ الْكُرْسِيُّ الْمَكْسُورُ ؟ هُوَ هُنَاكَ', 'ayna l-kursiyyu l-maksûru ? huwa hunâka')
const OU_CHAISE: Extrait = { ...CHAISE, from: 0 }
const LA_BAS_CHAISE: Extrait = { ...CHAISE, from: 1 }
/** Et deux autres, prises au chapitre 11. */
const VOITURE = seul('سَيَّارَةُ مَنْ هَذِهِ ؟ هَذِهِ سَيَّارَةُ الْمُدِيرِ', 'sayyâratu man hâdhihi ? hâdhihi sayyâratu l-mudîri')
const VOITURE_DE_QUI: Extrait = { ...VOITURE, from: 0 }
const VOITURE_DU_DIRECTEUR: Extrait = { ...VOITURE, from: 1 }

const QU_EST_CE: Extrait = { ...seul('مَا هَذَا ؟ هَذَا قَمِيصٌ', 'mâ hâdhâ ? hâdhâ qamîṣun'), from: 0 }

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })

const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const STYLO = mot('stylo', 'قَلَمٌ', 'qalamun', 'un stylo')
const CLE = mot('cle', 'مِفْتَاحٌ', 'miftâḥun', 'une clé')
const VOITURE_MOT = mot('voiture', 'سَيَّارَةٌ', 'sayyâratun', 'une voiture')
const SAC = mot('sac', 'حَقِيبَة', 'ḥaqîba', 'un sac, un cartable')
const FILLE = mot('fille', 'بِنْتٌ', 'bintun', 'une fille')
const GARCON = mot('garcon', 'وَلَدٌ', 'waladun', 'un garçon')
const MEDECIN = mot('medecin', 'طَبِيب', 'ṭabîb', 'un médecin')
const INGENIEUR = mot('ingenieur', 'مُهَنْدِس', 'muhandis', 'un ingénieur')
const DIRECTEUR = mot('directeur', 'مُدِير', 'mudîr', 'un directeur')
const PROFESSEUR = mot('maitre', 'مُدَرِّسٌ', 'mudarrisun', 'un professeur')
const BUREAU = mot('bureau', 'مَكْتَبٌ', 'maktabun', 'un bureau')
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const MARCHE = mot('marche', 'سُوق', 'sûq', 'un marché')
const ECOLE = mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école')
const CORAN = mot('coran', 'قُرْآنٌ', 'qurʾânun', 'un Coran, une récitation')

export default {
  host: 'Laylâ',
  cover: {
    decor: 'trouvailles',
    text: [
      'À l’école, tout ce qui se perd finit au même endroit : sur le bureau du directeur. Un livre, une clé, un stylo, trois gants dont aucun ne va avec l’autre… Au bout d’une semaine, on ne voit plus le directeur.',
      'Le cheikh Bilâl a une idée. Yûsuf, Laylâ et Ibrâhîm vont tout rendre. Mais pour rendre une chose, il faut savoir dire à qui elle est. En arabe, il suffit de poser deux noms l’un à côté de l’autre.',
    ],
    people: [
      { who: 'ibrahim', text: 'propose un propriétaire pour chaque objet.' },
      { who: 'layla', text: 'écrit une étiquette par trouvaille.' },
      { who: 'yusuf', text: 'court dans les couloirs avec les paquets.' },
    ],
    goals: ['dire à qui est une chose', 'enchaîner deux noms : la clé de la voiture', 'montrer ici, là-bas, dessous'],
  },

  scenes: [
    {
      title: 'La montagne',
      decor: 'montagne',
      text: [
        'Le cheikh Bilâl est derrière son bureau. On le suppose, du moins : il n’en dépasse qu’une calotte blanche. Yûsuf demande où sont les objets trouvés. Une main sort de la montagne et montre… la montagne.',
        ibrahim([6], 'Sur le bureau du directeur.'),
        'Laylâ sort ses étiquettes. Yûsuf attrape ce qui dépasse, un livre à la couverture verte. Sur la première page, un nom est écrit au crayon.',
        yusuf([0], 'Le livre de Muḥammad.'),
        '— Notre Muḥammad ? Le cousin qui regarde sous les lits ? Il n’est même pas dans cette école !',
        '— Il a dû le poser pour chercher quelque chose, dit Ibrâhîm.',
        'Dessous, il y a un deuxième livre, le même, en tout propre. Le nom y est écrit à l’encre, d’une très belle écriture.',
        yusuf(LIVRE_BILAL_NEUF, 'Le livre de Bilâl est neuf.'),
        'La main sort de nouveau de la montagne, prend le livre, et disparaît. Le cheikh le cherchait depuis lundi.',
      ],
      note: {
        title: 'Deux noms, et c’est tout',
        formulas: [
          {
            parts: [
              { ar: 'كِتَابُ', tr: 'kitâbu', fr: 'le livre' },
              { ar: 'مُحَمَّدٍ', tr: 'muḥammadin', fr: 'de Muḥammad' },
            ],
            result: { say: [0], fr: 'Le livre de Muḥammad.' },
          },
        ],
        words: [
          { say: LE_LIVRE, fr: 'le livre' },
          { say: UN_LIVRE, fr: 'un livre' },
          { say: LIVRE_BILAL, fr: 'le livre de Bilâl' },
        ],
        points: [
          'Aucun mot pour « de ». On colle les deux noms : la chose d’abord, son propriétaire ensuite.',
          'La chose perd ses deux habits : ni *al-* devant, ni *-un* derrière. *Kitâbu*, tout simplement.',
          'Le propriétaire finit par *-i*, ou *-in* s’il n’a pas de *al-* : *muḥammadin*, *l-mudîri*.',
          'Pourtant on comprend « *le* livre » : puisqu’on dit à qui il est, on sait lequel c’est.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Colle les étiquettes',
        intro: 'Lis bien la fin des mots : c’est elle qui dit tout.',
        rounds: [
          { ask: 'Quelle chose est trouvée ?', say: [0], choices: [STYLO, LIVRE, CLE], answer: 1, explain: '*kitâbu*, le livre (de quelqu’un).' },
          { ask: 'À qui est-il ?', say: LIVRE_BILAL, choices: [{ label: 'à Muḥammad', say: seul('مُحَمَّدٌ', 'muḥammadun') }, { label: 'à Bilâl', say: seul('بِلَالٌ', 'bilâlun') }], answer: 1, hint: 'Le propriétaire est le deuxième nom.', explain: '*kitâbu bilâlin*, le livre de Bilâl.' },
          { ask: 'Quelle étiquette veut dire « le livre de Muḥammad » ?', image: 'livre', choices: [{ say: LE_LIVRE }, { say: [0] }, { say: UN_LIVRE }], answer: 1, hint: 'Il faut deux noms.', explain: 'كِتَابُ مُحَمَّدٍ, *kitâbu muḥammadin*.' },
          { ask: 'Chez qui est cette montagne d’objets ?', say: [6], choices: [DIRECTEUR, PROFESSEUR, MEDECIN], answer: 0, explain: '*ʿalâ maktabi l-mudîri*, sur le bureau du directeur.' },
          { ask: 'Tu veux savoir à qui est une chose. Quel mot ?', choices: [{ say: DANS }, { say: A_QUI }, { say: LA_BAS }], answer: 1, explain: '*liman*, à qui ?' },
        ],
      },
    },

    {
      title: 'La clé qui brille',
      decor: 'cle',
      text: [
        'Troisième trouvaille : une clé, grosse comme la main. Ibrâhîm plisse les yeux.',
        '— Un trésor. C’est la clé d’un coffre.',
        '— Un trésor qui a perdu sa roue, alors, dit Laylâ. Elle montre le porte-clés : une toute petite voiture.',
        layla([2], 'La clé de la voiture.'),
        'Reste à trouver laquelle. Dans la cour, il n’y en a qu’une, bleue, garée de travers sous l’arbre. Yûsuf interroge Fâṭima, qui saute à la corde juste à côté.',
        yusuf(VOITURE_DE_QUI, 'À qui est cette voiture ?'),
        'Fâṭima n’hésite pas une seconde. Le propriétaire part à pied tous les soirs depuis une semaine, et tous les soirs il soupire en passant.',
        ibrahim(VOITURE_DU_DIRECTEUR, 'C’est la voiture du directeur.'),
        '— Mais il avait la clé sous son nez ! dit Yûsuf.',
        '— Sous sa montagne, corrige Laylâ. Et elle court la lui porter.',
        yusuf(VOICI_CLE, 'C’est la clé de la voiture.'),
      ],
      note: {
        title: 'La clé de la voiture',
        formulas: [
          {
            parts: [
              { ar: 'مِفْتَاحُ', tr: 'miftâḥu', fr: 'la clé' },
              { ar: 'السَّيَّارَةِ', tr: 's-sayyârati', fr: 'de la voiture' },
            ],
            result: { say: [2], fr: 'La clé de la voiture.' },
          },
        ],
        points: [
          'Quand le deuxième nom est « la voiture », il garde son *al-*. Le premier, lui, n’en prend jamais.',
          'Ne dis donc pas *al-miftâḥu s-sayyârati*, même si le français met « la » deux fois.',
          'Pour demander « à qui ? », mets *man*, « qui », à la place du propriétaire : *sayyâratu man ?*',
          '*Hâdhihi* est le *hâdhâ* des mots féminins, comme *sayyâra*. Vous ferez vraiment connaissance bientôt.',
        ],
        mouth: '*sayyâra* : pose-toi sur le « y », comme si tu disais « saï-yâ-ra ». Le « r » ne roule qu’une fois.',
      },
      practice: {
        kind: 'choix',
        title: 'Quelle clé ?',
        intro: 'Lis la phrase, puis touche.',
        rounds: [
          { ask: 'Qu’a-t-on trouvé ?', say: [2], choices: [CLE, VOITURE_MOT, SAC], answer: 0, explain: 'Le premier nom dit la chose : *miftâḥu*, la clé.' },
          { ask: 'Qu’est-ce qu’elle ouvre ?', say: VOICI_CLE, choices: [MAISON, VOITURE_MOT, SAC], answer: 1, explain: 'Le deuxième nom dit de quoi : *as-sayyârati*, de la voiture.' },
          { ask: 'À qui est la voiture bleue ?', say: VOITURE_DU_DIRECTEUR, choices: [MEDECIN, PROFESSEUR, DIRECTEUR], answer: 2, explain: '*sayyâratu l-mudîri*, la voiture du directeur.' },
          { ask: 'Une voiture bloque la sortie. Que demandes-tu ?', image: 'voiture', choices: [{ say: VOITURE_DE_QUI }, { say: VOICI_CLE }], answer: 0, hint: 'Cherche مَنْ, « qui ».', explain: 'À qui est cette voiture ? سَيَّارَةُ مَنْ هَذِهِ ؟' },
          { ask: 'Dans « la clé de la voiture », quel mot garde son *al-* ?', say: [2], choices: [{ label: 'la clé', say: CLE.say }, { label: 'la voiture', say: VOITURE_MOT.say }], answer: 1, hint: 'Le premier nom n’en prend jamais.', explain: 'Le deuxième seulement : *miftâḥu s-sayyârati*.' },
        ],
      },
    },

    {
      title: 'Le stylo du professeur',
      decor: 'crac',
      text: [
        'Tout au fond de la montagne, Yûsuf sent quelque chose de collant. Il retire sa main. Elle est bleue.',
        '— Un stylo. En deux morceaux.',
        'Trois têtes se penchent. Un stylo cassé. Un grand cahier d’appel. Un « crac », le premier jour, à huit heures deux. Laylâ feuillette son journal à toute vitesse.',
        layla([7], 'Le stylo du professeur est cassé.'),
        '— Voilà pourquoi il est allé chez le directeur !',
        '— Et voilà pourquoi un grand est parti en courant, avec une pièce dans la main, dit Ibrâhîm. Laylâ retrouve la page. La phrase y est toujours.',
        layla([1], 'L’élève est sorti de l’école et il est allé au marché.'),
        '— Acheter un stylo, conclut Yûsuf. Affaire classée.',
        'Derrière la montagne, le cheikh tousse. L’élève est revenu avec des bananes. Au marché, il n’y avait plus un seul stylo.',
        'Yûsuf regarde ses doigts bleus et pense à celui de ʿAbbâs, rayé et solide, qui dort dans sa poche. Ce soir-là, un vieux stylo rayé change de poche. Personne n’a rien vu. Sauf Laylâ, qui n’écrit rien.',
      ],
      note: {
        title: 'Une chose, son maître, et la suite',
        formulas: [
          {
            parts: [
              { ar: 'قَلَمُ', tr: 'qalamu', fr: 'le stylo' },
              { ar: 'الْمُدَرِّسِ', tr: 'l-mudarrisi', fr: 'du professeur' },
              { ar: 'مَكْسُورٌ', tr: 'maksûrun', fr: 'est cassé' },
            ],
            result: { say: [7], fr: 'Le stylo du professeur est cassé.' },
          },
        ],
        points: [
          'Les deux noms collés se comportent comme un seul. On peut en faire toute une phrase : ajoute *maksûrun*, « cassé ».',
          'C’est bien le stylo qui est cassé, pas le professeur !',
          'Après *ʿalâ* ou *fî*, c’est le premier nom qui change : *maktabu* devient *ʿalâ maktabi l-mudîri*. Le deuxième finissait déjà par *-i*.',
        ],
        mouth: '*mudarrisi* : appuie un peu sur le « r » double, *mudar-risi*. C’est lui qui distingue le professeur.',
      },
      practice: {
        kind: 'choix',
        title: 'L’enquête',
        intro: 'Remets chaque indice à sa place.',
        rounds: [
          { ask: 'À qui est le stylo cassé ?', say: [7], choices: [PROFESSEUR, DIRECTEUR, GARCON], answer: 0, explain: '*qalamu l-mudarrisi*, le stylo du professeur.' },
          { ask: 'Où l’élève est-il allé acheter un stylo ?', say: [1], choices: [ECOLE, MARCHE, BUREAU], answer: 1, explain: '*ila s-sûqi*, au marché.' },
          { ask: 'Que vois-tu ici ?', image: 'styloCasse', choices: [{ say: [2] }, { say: [6] }, { say: [7] }], answer: 2, hint: 'Cherche مَكْسُورٌ, « cassé ».', explain: 'Le stylo du professeur est cassé : قَلَمُ الْمُدَرِّسِ مَكْسُورٌ' },
          { ask: 'Une phrase dit seulement « Le stylo est cassé. » Laquelle ?', image: 'styloCasse', choices: [{ say: LE_STYLO_CASSE }, { say: [7] }], answer: 0, hint: 'Sans propriétaire, le stylo remet son *al-*.', explain: 'الْقَلَمُ مَكْسُورٌ, *al-qalamu maksûrun*.' },
          { ask: 'Où est la montagne ?', say: [6], choices: [MAISON, MARCHE, BUREAU], answer: 2, explain: '*ʿalâ maktabi*, sur le bureau.' },
        ],
      },
    },

    {
      title: 'La chaise de là-bas',
      decor: 'labas',
      text: [
        'La montagne a fondu. Il reste un cartable jaune, sans nom. Dedans : une pomme, une règle, et une fleur séchée entre deux pages. Une petite voix monte derrière la porte. Elle demande si on n’aurait pas vu un cartable jaune.',
        'Laylâ a déjà vu ces yeux-là. Ce sont les mêmes que ceux du monsieur qui leur a regardé la gorge, hier, à la visite médicale.',
        layla([3], 'La fille du médecin.'),
        '— Le médecin de l’école, précise Ibrâhîm. Un collègue de Papa. Sa fille s’en va, le cartable sur le dos, avec un sourire jusqu’aux oreilles. Ibrâhîm regarde sous le bureau pour ne rien oublier.',
        ibrahim(SOUS_BUREAU, 'Sous le bureau.'),
        'Rien. Pas même une chaise. Tiens, d’ailleurs, où est-elle ?',
        yusuf(OU_CHAISE, 'Où est la chaise cassée ?'),
        'Le cheikh Bilâl, qu’on voit enfin tout entier, montre du doigt le fond du couloir. Contre le mur, une chaise à trois pieds fait semblant de tenir debout.',
        ibrahim(LA_BAS_CHAISE, 'Elle est là-bas.'),
        '— C’est celle du professeur, soupire le cheikh. Le jour où il est venu se présenter, il s’est assis dessus. Depuis, il préfère rester debout. Partout.',
        'Les trois enfants se regardent. Tout s’explique.',
      ],
      note: {
        title: 'Ici, là-bas, dessous',
        words: [
          { say: ICI, fr: 'ici' },
          { say: LA_BAS, fr: 'là-bas' },
          { say: SOUS, fr: 'sous' },
          { say: SUR, fr: 'sur' },
        ],
        points: [
          '*Hunâ*, tout près ; *hunâka*, plus loin. Ils ne changent jamais.',
          'Après *taḥta*, « sous », le nom finit par *-i*, comme après *fî* : *taḥta l-maktabi*.',
          'En arabe, la chaise est un garçon : *al-kursiyyu*, *huwa*.',
          '*Bintu ṭ-ṭabîbi* : *bint* veut dire « fille ». Avec un parent derrière, c’est « la fille de ».',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Rends à chacun',
        intro: 'Dernière tournée dans les couloirs.',
        rounds: [
          { ask: 'De qui est-elle la fille ?', say: [3], choices: [DIRECTEUR, MEDECIN, INGENIEUR], answer: 1, explain: '*bintu ṭ-ṭabîbi*, la fille du médecin.' },
          { ask: 'Et de qui parle-t-on ici ? D’un garçon ou d’une fille ?', say: [3], choices: [GARCON, FILLE], answer: 1, explain: '*bint*, une fille.' },
          { ask: 'Le chat est tout près de toi. Quel mot ?', image: 'chat', choices: [{ say: LA_BAS }, { say: ICI }], answer: 1, hint: 'Le plus court est le plus proche.', explain: '*hunâ*, ici.' },
          { ask: 'Où faut-il chercher ?', say: SOUS_BUREAU, choices: [{ label: 'sur le bureau', say: SUR }, { label: 'sous le bureau', say: SOUS }], answer: 1, hint: 'Cherche تَحْتَ.', explain: '*taḥta l-maktabi*, sous le bureau.' },
          { ask: 'On te demande où est la chaise cassée. Elle est au fond du couloir.', image: 'chaiseCassee', choices: [{ say: LA_BAS_CHAISE }, { say: OU_CHAISE }], answer: 0, explain: 'Elle est là-bas : هُوَ هُنَاكَ' },
        ],
      },
    },

    {
      title: 'Le livre d’en haut',
      decor: 'enhaut',
      text: [
        'Le bureau est vide. Le cheikh passe un chiffon, puis s’arrête devant l’étagère. Tout en haut, dans une housse brodée, il y a un livre que personne n’a jamais perdu.',
        '— Et celui-là, demande-t-il, à qui est-il ?',
        'Yûsuf cherche une étiquette, puis comprend que ce n’est pas ce genre de question. Ibrâhîm, lui, connaît la réponse par cœur.',
        ibrahim([8], 'Le Coran est le livre d’Allah.'),
        'Laylâ compte sur ses doigts. *Kitâbu muḥammadin*. *Kitâbu bilâlin*. *Kitâbu llâhi*. Deux noms, toujours deux noms.',
        layla([5], 'Dans le livre d’Allah.'),
        '— Tu vois, le premier nom a bougé, parce que tu as mis *fî* devant. Et tu connais un autre voisin de ce mot-là, reprend le cheikh. Par la fenêtre, il montre une direction, vers le sud, loin derrière les palmiers. Celle où toute l’école se tourne pour prier.',
        yusuf([4], 'La maison d’Allah.'),
        'C’est la Kaʿba, à La Mecque. Le Coran raconte que le prophète Ibrâhîm en a élevé les murs, avec son fils. Le petit Ibrâhîm, très fier de son prénom, se tient soudain très droit.',
      ],
      practice: {
        kind: 'oral',
        title: 'À qui est-ce ?',
        intro: 'Écoute la question, regarde l’objet, réponds à voix haute par les deux noms. Puis vérifie.',
        cards: [
          { image: 'livre', question: A_QUI, reply: [0], fr: 'À qui ? Le livre de Muḥammad.' },
          { image: 'voiture', question: VOITURE_DE_QUI, reply: VOITURE_DU_DIRECTEUR, fr: 'À qui est cette voiture ? C’est la voiture du directeur.' },
          { image: 'styloCasse', question: A_QUI, reply: [7], fr: 'À qui ? Le stylo du professeur est cassé.' },
          { image: 'chaiseCassee', question: OU_CHAISE, reply: LA_BAS_CHAISE, fr: 'Où est la chaise cassée ? Elle est là-bas.' },
          { image: 'cle', question: QU_EST_CE, reply: VOICI_CLE, fr: 'Qu’est-ce que c’est ? C’est la clé de la voiture.' },
        ],
      },
    },
  ],

  words: [
    { place: 'Sur la montagne', items: [LIVRE, STYLO, CLE, SAC] },
    { place: 'À qui est-ce ?', items: [DIRECTEUR, PROFESSEUR, MEDECIN, INGENIEUR, GARCON, FILLE] },
    { place: 'Autour du bureau', items: [BUREAU, CORAN, VOITURE_MOT, MAISON, MARCHE, ECOLE] },
  ],

  small: [petit(A_QUI, 'à qui'), petit(ICI, 'ici'), petit(LA_BAS, 'là-bas'), petit(SOUS, 'sous'), petit(SUR, 'sur'), petit(DANS, 'dans'), petit(O, 'ô, pour appeler quelqu’un')],

  keep: [
    'Pour dire « le livre de Muḥammad », on colle deux noms : *kitâbu muḥammadin*. Rien pour « de ».',
    'Le premier nom n’a ni *al-* ni *-un*. Le deuxième finit par *-i* ou *-in*.',
    'Après *fî*, *ʿalâ* ou *taḥta*, le premier nom aussi finit par *-i* : *ʿalâ maktabi l-mudîri*.',
    '*Hunâ*, ici ; *hunâka*, là-bas.',
  ],

  writing: {
    copy: [[0], [2], [7]],
    tip: 'Le premier nom ne prend jamais de *tanwîn* : une seule *ḍamma* au bout de كِتَابُ. Le deuxième, sans *al-*, en prend deux dessous : مُحَمَّدٍ.',
    dictation: [
      { say: [0], fr: 'Le livre de Muḥammad.' },
      { say: [2], fr: 'La clé de la voiture.' },
      { say: [3], fr: 'La fille du médecin.' },
      { say: [6], fr: 'Sur le bureau du directeur.' },
      { say: [7], fr: 'Le stylo du professeur est cassé.' },
    ],
  },

  challenge: [
    { ask: 'Tu as trouvé une clé avec une petite voiture au bout. Que dis-tu ?', image: 'cle', choices: [{ say: [0] }, { say: [3] }, { say: [2] }], answer: 2, explain: 'La clé de la voiture : مِفْتَاحُ السَّيَّارَةِ' },
    { ask: 'Quelle étiquette est bien écrite pour « le livre de Bilâl » ?', choices: [{ say: LIVRE_BILAL }, { say: UN_LIVRE }], answer: 0, hint: 'Il faut dire à qui il est.', explain: 'كِتَابُ بِلَالٍ : deux noms, et rien d’autre.' },
    { ask: 'Le directeur a disparu derrière ses objets. Où sont-ils ?', image: 'directeur', choices: [{ say: [5] }, { say: [6] }, { say: SOUS_BUREAU }], answer: 1, hint: 'Cherche عَلَى, « sur ».', explain: 'Sur le bureau du directeur : عَلَى مَكْتَبِ الْمُدِيرِ' },
    { ask: 'Lis. De qui parle-t-on ?', say: [3], choices: [MEDECIN, FILLE, GARCON], answer: 1, hint: 'Le premier nom dit de qui on parle.', explain: '*bintu ṭ-ṭabîbi* : d’une fille, celle du médecin.' },
    { ask: 'Pourquoi le professeur est-il sorti, le premier jour ?', image: 'maitre', choices: [{ say: [7] }, { say: [0] }, { say: [4] }], answer: 0, explain: 'Le stylo du professeur est cassé.' },
    { ask: 'Tu montres le bout du couloir. Quel mot ?', choices: [{ say: ICI }, { say: SOUS }, { say: LA_BAS }], answer: 2, explain: '*hunâka*, là-bas.' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Le secours d’Allah',
    before: 'Tout l’après-midi, tu as collé des noms deux par deux. Voici le début d’une des dernières sourates du Coran. Au milieu, deux noms se tiennent exactement comme *kitâbu llâhi*.',
    ar: 'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ',
    tr: 'idhâ jâʾa naṣru llâhi wa-l-fatḥu',
    fr: 'Quand viennent le secours d’Allah et la victoire…',
    source: 'Coran, sourate an-Naṣr (110), verset 1',
    recited: '110-001',
    after: '*Naṣru llâhi*, « le secours d’Allah » : le premier nom n’a ni *al-* ni *-un*, le deuxième finit par *-i*. *Jâʾa*, « est venu », est un verbe comme *kharaja* : il passe devant. À la fin, *al-fatḥu*, « la victoire », partage sa racine avec *miftâḥ*, la clé, et *maftûḥ*, « ouvert ». Le récitant s’arrête, et l’on entend *al-fatḥ*.',
  },

  next: 'Tout est rendu. En remerciement, le professeur invite les enfants à prendre le thé chez lui, le soir même. Il a dit où il habitait, très vite. Trop vite. Il va falloir demander son chemin.',

  grammar: [
    {
      title: 'L’annexion, al-iḍâfa',
      level: 2,
      blocks: [
        { type: 'p', text: 'Coller deux noms pour dire à qui, ou de quoi, est une chose, cela s’appelle *al-iḍâfa*. Le premier nom est *al-muḍâf*, le deuxième *al-muḍâf ilayh*.' },
        {
          type: 'table',
          head: ['Le premier nom', 'Le deuxième nom'],
          rows: [
            ['jamais de الْـ', 'avec ou sans الْـ'],
            ['jamais de tanwîn', 'tanwîn possible, s’il n’a pas de الْـ'],
            ['sa fin dépend de la phrase', 'sa fin est toujours -i ou -in (majrûr)'],
          ],
        },
        { type: 'ul', items: ['Faux : الْكِتَابُ مُحَمَّدٍ. Juste : كِتَابُ مُحَمَّدٍ.', 'Faux : كِتَابٌ مُحَمَّدٍ. Juste : كِتَابُ مُحَمَّدٍ.', 'Avec un prénom qui ne prend pas le *tanwîn*, comme *Zaynab*, la fin suit une autre règle. Tu la verras plus tard.'] },
      ],
    },
    {
      title: 'La fin du premier nom',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Dans la phrase', 'Exemple', 'Sens'],
          rows: [
            ['on en parle : -u', 'كِتَابُ اللَّهِ (kitâbu llâhi)', 'le livre d’Allah'],
            ['après fî : -i', 'فِي كِتَابِ اللَّهِ (fî kitâbi llâhi)', 'dans le livre d’Allah'],
            ['on en parle : -u', 'مَكْتَبُ الْمُدِيرِ (maktabu l-mudîri)', 'le bureau du directeur'],
            ['après ʿalâ : -i', 'عَلَى مَكْتَبِ الْمُدِيرِ (ʿalâ maktabi l-mudîri)', 'sur le bureau du directeur'],
          ],
        },
      ],
    },
    {
      title: 'Le Nom d’Allah, lourd ou léger',
      level: 2,
      blocks: [
        { type: 'p', text: 'Après un « u » ou un « a », le double *lâm* du Nom d’Allah se dit plein et grave : بَيْتُ اللَّهِ. Après un « i », il redevient léger : فِي كِتَابِ اللَّهِ. Réécoute les deux phrases à la suite : la différence s’entend bien.' },
      ],
    },
  ],

  terms: [
    { ar: 'الْإِضَافَة', tr: 'al-iḍâfa', fr: 'l’annexion : deux noms collés, « la clé de la voiture »' },
    { ar: 'الْمُضَاف', tr: 'al-muḍâf', fr: 'le premier nom, la chose' },
    { ar: 'الْمُضَاف إِلَيْه', tr: 'al-muḍâf ilayh', fr: 'le deuxième nom, à qui ou à quoi elle est' },
  ],
} satisfies Story
