/** Chapitre 16, « À l'hôpital » : les 7 exemples du cours, une visite qui se complique. Les numéros sont ceux de `courses/…/16.json`. */
import type { Glyph } from '../../adventures'
import type { Extrait, Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const bout = (whole: Glyph, from: number, to?: number): Extrait => ({ ...whole, from, to })

/** Les phrases prises à d'autres chapitres. */
const A_QUI_EST = bout(seul('لِمَنْ هَذِهِ ؟ هَذِهِ لِخَالِدٍ', 'liman hâdhihi ? hâdhihi li-Khâlidin'), 0)
const UNE_POULE = bout(seul('أَتِلْكَ دَجَاجَةٌ ؟ لَا، تِلْكَ بَطَّةٌ', 'a-tilka dajâjatun ? lâ, tilka baṭṭatun'), 0)
const ELEVE_MALADE = seul('الطَّالِبُ مَرِيضٌ', 'aṭ-ṭâlibu marîḍun')
const CHAMBRE_QUI = seul('مَنْ فِي الْغُرْفَةِ ؟ مُحَمَّدٌ فِي الْغُرْفَةِ', 'man fi l-ghurfati ? muḥammadun fi l-ghurfati')
const OU = seul('أَيْنَ', 'ayna')

const EN = seul('إِلَى', 'ilâ')
const DE = seul('مِنْ', 'min')
const DANS = seul('فِي', 'fî')
const MAINTENANT = seul('الْآنَ', 'al-âna')
const PARTI = seul('ذَهَبَ', 'dhahaba')
const ASSIS = seul('جَلَسَ', 'jalasa')
const DEVANT = seul('أَمَامَ', 'amâma')
const MALADE = seul('مَرِيض', 'marîḍ')
const CECI = seul('هَذَا', 'hâdhâ')
const CELLE_CI = seul('هَذِهِ', 'hâdhihi')
const CELLE_LA = seul('تِلْكَ', 'tilka')
const ALIF = seul('الْأَلِفُ الْمَقْصُورَةُ', 'al-alif al-maqṣûra')

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })
const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const HOPITAL = mot('hopital', 'مُسْتَشْفَى', 'mustashfâ', 'un hôpital')
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const LIT = mot('lit', 'سَرِيرٌ', 'sarîrun', 'un lit')
const MONTRE = mot('montre', 'سَاعَةٌ', 'sâʿatun', 'une montre, une horloge')
const POULE = mot('poule', 'دَجَاجَةٌ', 'dajâjatun', 'une poule')
const PAYSAN = mot('paysan', 'فَلَّاح', 'fallâḥ', 'un paysan')
const INFIRMIERE = mot('infirmiere', 'مُمَرِّضَة', 'mumarriḍa', 'une infirmière')
const DOCTEURE = mot('doctoresse', 'طَبِيبَة', 'ṭabîba', 'une femme médecin')
const MEDECIN = mot('medecin', 'طَبِيب', 'ṭabîb', 'un médecin')
const MIHRAB = mot('mihrab', 'مِحْرَاب', 'miḥrâb', 'la niche de la mosquée')
const AVION = mot('avion', 'ذَهَبَ حَامِدٌ إِلَى فَرَنْسَا', 'dhahaba Ḥâmidun ilâ Faransâ', 'Ḥâmid est parti en France', [4])
const VOITURE = mot('voiture', 'سَيَّارَةٌ', 'sayyâratun', 'une voiture')

export default {
  host: 'Laylâ',
  cover: {
    decor: 'hopital16',
    text: [
      'Le docteur Ḥâmid s’envole pour la France. Aḥmad, le grand frère, a maintenant la clé de la maison, une liste de consignes et trois enfants. Première consigne : rendre visite à ʿÎsâ, le frère de ʿAlî, qui s’est cassé la jambe.',
      'L’hôpital est grand, blanc et silencieux. Enfin, il l’était. En arabe, son nom finit par une drôle de lettre : un ي qui a perdu ses points et qui se prononce « â ». Ce jour-là, elle n’est pas la seule à s’être échappée de sa place.',
    ],
    people: [
      { who: 'layla', text: 'porte les livres, avec soin.' },
      { who: 'yusuf', text: 'a mélangé les livres, sans le dire.' },
      { who: 'ibrahim', text: 'a vu passer quelque chose à plumes.' },
    ],
    goals: ['dire à qui est un livre : *hâdhâ l-kitâbu li-…*', 'lire la fin en ى', 'dire où l’on est, où l’on va'],
  },

  scenes: [
    {
      title: 'Une valise dans l’entrée',
      decor: 'valise16',
      text: [
        'Tout est allé très vite. La valise, les clés, un baiser sur chaque front. Laylâ a glissé une lettre pour Papa dans la poche du docteur. Yûsuf a ajouté trois dattes, et Ibrâhîm un caillou « très rare ».',
        'À midi, un avion passe au-dessus des toits. Est-ce le bon ? Ils décident que oui, et ils agitent les bras jusqu’à ce qu’il ne soit plus qu’un point.',
        ibrahim([4], 'Ḥâmid est parti en France.'),
        '— Il va voir Papa avant nous, dit Yûsuf.',
        '— Il va manger des croissants avant nous, dit Ibrâhîm, qui en rêve depuis longtemps.',
        'Laylâ, elle, regarde la fin du mot dans son cahier. *Faransâ* : elle entend un long « â », et elle l’a écrit avec un alif. Normal. C’est plus loin que les choses vont se compliquer.',
      ],
      note: {
        title: 'Partir quelque part',
        formulas: [
          {
            parts: [
              { ar: 'ذَهَبَ', tr: 'dhahaba', fr: 'il est parti' },
              { ar: 'حَامِدٌ', tr: 'Ḥâmidun', fr: 'Ḥâmid' },
              { ar: 'إِلَى فَرَنْسَا', tr: 'ilâ Faransâ', fr: 'en France' },
            ],
            result: { say: [4], fr: 'Ḥâmid est parti en France.' },
          },
        ],
        words: [
          { say: PARTI, fr: 'il est parti, il est allé' },
          { say: EN, fr: 'vers, à, en' },
        ],
        points: [
          'L’action vient d’abord, puis celui qui la fait : « est parti Ḥâmid ».',
          'Après *ilâ*, un nom finit d’habitude par *-i*. Mais *Faransâ* finit par un long « â », et rien ne se colle à un long « â ». Il reste tel quel.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Dans le ciel',
        intro: 'Qui va où ?',
        rounds: [
          { ask: 'Qui est parti ?', say: [4], choices: [PAYSAN, MEDECIN], answer: 1, explain: '*dhahaba Ḥâmidun*, Ḥâmid, le médecin, est parti.' },
          { ask: 'Quel petit mot veut dire « vers » ?', choices: [{ say: DE }, { say: EN }], answer: 1, explain: '*ilâ*. *Min*, c’est « de ».' },
          { ask: 'Un voisin te demande où est le docteur.', say: OU, choices: [{ say: [4] }, { say: [6] }], answer: 0, explain: 'ذَهَبَ حَامِدٌ إِلَى فَرَنْسَا' },
        ],
      },
    },

    {
      title: 'La jambe de ʿÎsâ',
      decor: 'chambre16',
      text: [
        'À l’accueil, une dame cherche ʿÎsâ sur une très longue liste. Yûsuf s’impatiente et regarde sous le comptoir, au cas où.',
        ibrahim([3], 'Il est maintenant à l’hôpital.'),
        '— Oui, mais DANS QUEL LIT ? dit Yûsuf.',
        'Chambre sept. ʿÎsâ a la jambe en l’air, toute blanche, et un air très digne. Il est tombé d’une échelle en voulant dépasser un chat. Laylâ lui tend un paquet.',
        layla([5], 'Ce livre est à ʿÎsâ.'),
        'Il l’ouvre. C’est « Mon premier livre de dinosaures ». ʿÎsâ est à l’université. Il tourne poliment la première page.',
        yusuf([0], 'Euh… Ce livre est à Muḥammad.'),
        'Au même moment, à l’autre bout de la ville, le cousin Muḥammad ouvre un traité de géométrie. Il le trouve très bien. Il y a des triangles, et les triangles ont des dents.',
      ],
      note: {
        title: 'Un ي sans points',
        formulas: [
          {
            parts: [
              { ar: 'هَذَا الْكِتَابُ', tr: 'hâdhâ l-kitâbu', fr: 'ce livre (est)' },
              { ar: 'لِـ', tr: 'li', fr: 'à' },
              { ar: 'عِيسَى', tr: 'ʿÎsâ', fr: 'ʿÎsâ' },
            ],
            result: { say: [5], fr: 'Ce livre est à ʿÎsâ.' },
          },
        ],
        points: [
          'À la fin de *ʿÎsâ* et de *mustashfâ*, tu vois un ى, sans aucun point. On le lit « â », comme un alif. C’est *al-alif al-maqṣûra*.',
          'Avec deux points dessous, ي, on lit « î » : *baytî*. Sans point, ى, on lit « â » : *ʿÎsâ*. Compte les points !',
          'La voyelle de la fin ne s’entend jamais sur ce « â ». *Li-Muḥammadin* prend son *-in*, *li-ʿÎsâ* ne bouge pas.',
        ],
        mouth: '*mustashfâ* : *mus-tash-fâ*. Ouvre bien le dernier « â », et ne referme pas la bouche dessus.',
      },
      practice: {
        kind: 'choix',
        title: 'À chacun son livre',
        intro: 'Cette fois, sans se tromper.',
        rounds: [
          { ask: 'Où est ʿÎsâ en ce moment ?', say: [3], choices: [VOITURE, HOPITAL], answer: 1, explain: '*fî l-mustashfâ*, à l’hôpital.' },
          { ask: 'Rends le bon livre à ʿÎsâ.', image: 'livre', choices: [{ say: [0] }, { say: [5] }], answer: 1, hint: 'Cherche le ى, sans points.', explain: '*li-ʿÎsâ*, à ʿÎsâ.' },
          { ask: 'Quand est-il à l’hôpital ?', say: [3], choices: [{ label: 'maintenant', say: MAINTENANT }, { label: 'il en est parti', say: PARTI }], answer: 0, explain: '*al-âna*, maintenant.' },
          { ask: 'L’élève est malade. Quelle phrase ?', image: 'lit', choices: [{ say: [1] }, { say: ELEVE_MALADE }], answer: 1, explain: '*aṭ-ṭâlibu marîḍun*, l’élève est malade.' },
        ],
      },
    },

    {
      title: 'L’horloge qui n’a jamais tort',
      decor: 'couloir16',
      text: [
        'Dans le couloir, une grande horloge rouge fait tic, tac, tic. Une infirmière en rose vérifie sa montre dessus. Une dame de ménage aussi. Même le chirurgien, en courant.',
        ibrahim([1], 'Cette horloge-là vient de Suisse.'),
        '— Elle n’a pas eu une seconde de retard en trente ans, dit l’infirmière avec fierté. C’est la seule ici qui ne tombe jamais malade.',
        'Tic. Tac. Cot.',
        'Tout le monde se tait.',
        'Tic. Tac. Cot cot.',
        yusuf(UNE_POULE, 'Est-ce une poule, là-bas ?'),
        'Quelque chose de roux a tourné au coin du couloir. L’infirmière ferme les yeux, compte jusqu’à trois, et retire ses chaussures pour courir plus vite.',
      ],
      note: {
        title: 'Cette chose-là, au loin',
        formulas: [
          {
            parts: [
              { ar: 'تِلْكَ السَّاعَةُ', tr: 'tilka s-sâʿatu', fr: 'cette horloge-là (est)' },
              { ar: 'مِنْ', tr: 'min', fr: 'de' },
              { ar: 'سُوِيسْرَا', tr: 'Suwisrâ', fr: 'Suisse' },
            ],
            result: { say: [1], fr: 'Cette horloge-là vient de Suisse.' },
          },
        ],
        points: [
          '*Tilka* et un nom avec *al-* : « cette… là-bas ». C’est la leçon de l’épicier, mais au féminin et au loin.',
          '*Suwisrâ*, *Faransâ* : beaucoup de noms de pays venus d’ailleurs finissent par « â », avec un vrai alif. Eux non plus ne changent jamais.',
          '*Sâʿa* veut dire « montre », « horloge », et aussi « heure ». Le même mot pour l’objet et pour ce qu’il compte.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Dans le couloir',
        intro: 'Marche, ne cours pas.',
        rounds: [
          { ask: 'Qu’est-ce qui vient de Suisse ?', say: [1], choices: [POULE, MONTRE, LIVRE], answer: 1, explain: '*tilka s-sâʿatu*, cette horloge-là.' },
          { ask: 'Elle est au bout du couloir. Quel mot la montre ?', image: 'montre', choices: [{ say: CELLE_LA }, { say: CECI }], answer: 0, explain: '*tilka*, au loin et au féminin.' },
          { ask: 'Qui court après la poule ?', say: INFIRMIERE.say, choices: [INFIRMIERE, DOCTEURE], answer: 0, explain: '*mumarriḍa*, une infirmière.' },
          { ask: 'Quel petit mot dit d’où elle vient ?', choices: [{ say: DE }, { say: DANS }], answer: 0, explain: '*min Suwisrâ*, de Suisse.' },
        ],
      },
    },

    {
      title: 'Chambre douze',
      decor: 'fermiere16',
      text: [
        'La poule traverse la cuisine. La poule traverse la salle d’attente, où un monsieur qui boitait se met à courir. Puis elle s’arrête devant la porte douze, donne trois coups de bec, et entre.',
        'Dans le lit, une petite fille ouvre les bras. La poule saute sur la couverture, tourne deux fois sur elle-même, et s’installe.',
        layla(A_QUI_EST, 'À qui est-elle ?'),
        'Ibrâhîm a reconnu la petite. C’est chez elle qu’il y a une vache qui sonne.',
        ibrahim([2], 'Cette poule est à la fille du paysan.'),
        '— On m’a opérée du ventre hier, explique-t-elle. Papa a dit qu’elle s’ennuyait de moi. Il l’a fait entrer sous son chapeau.',
        'La docteure arrive, celle à la blouse blanche. Elle regarde la poule. Elle regarde la petite, qui rit pour la première fois depuis deux jours. Elle prend son stylo, et note sur la fiche : « Va beaucoup mieux. »',
      ],
      note: {
        title: 'Trois noms à la file',
        formulas: [
          {
            parts: [
              { ar: 'هَذِهِ الدَّجَاجَةُ', tr: 'hâdhihi d-dajâjatu', fr: 'cette poule (est)' },
              { ar: 'لِبِنْتِ', tr: 'li-binti', fr: 'à la fille' },
              { ar: 'الْفَلَّاحِ', tr: 'l-fallâḥi', fr: 'du paysan' },
            ],
            result: { say: [2], fr: 'Cette poule est à la fille du paysan.' },
          },
        ],
        points: [
          '*Bint* prend *-i* à cause de *li-*. *Al-fallâḥ* prend *-i* parce qu’il est le deuxième nom. Deux *-i*, deux raisons.',
          '*Al-dajâja* se dit *ad-dajâja* : le « l » s’efface devant le « d ».',
          'La phrase a l’air longue. Coupe-la en deux : cette poule… est à la fille du paysan.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Au pied du lit',
        intro: 'Qui est à qui ?',
        rounds: [
          { ask: 'Qu’est-ce qui est à la petite fille ?', say: [2], choices: [LIVRE, POULE, MONTRE], answer: 1, explain: '*hâdhihi d-dajâjatu*, cette poule.' },
          { ask: 'De qui est-elle la fille ?', say: [2], choices: [MEDECIN, PAYSAN], answer: 1, explain: '*binti l-fallâḥi*, la fille du paysan.' },
          { ask: 'La docteure demande à qui est la poule.', say: A_QUI_EST, choices: [{ say: [2] }, { say: [0] }], answer: 0, explain: 'هَذِهِ الدَّجَاجَةُ لِبِنْتِ الْفَلَّاحِ' },
          { ask: 'Tu montres cette poule, sur le lit. Quel mot ?', image: 'poule', choices: [{ say: CECI }, { say: CELLE_CI }], answer: 1, explain: '*hâdhihi d-dajâjatu*.' },
        ],
      },
    },

    {
      title: 'Devant la niche',
      decor: 'priere16',
      text: [
        '— Et ton papa, où est-il ? demande Laylâ.',
        'La petite montre la porte au fond du couloir. C’est la salle de prière de l’hôpital, une pièce minuscule, avec un tapis et une niche dans le mur, tournée vers La Mecque. Le paysan est là. Il a gardé son chapeau, et une petite plume rousse dépasse sur le bord.',
        layla([6], 'Il s’est assis devant le miḥrâb.'),
        'Depuis hier matin, il n’a presque pas quitté cette place. Yûsuf lui touche l’épaule, tout doucement. Il ne connaît pas encore les mots arabes pour ça. Alors il lève le pouce, et il imite la poule.',
        'Le paysan le regarde. Puis il se met à rire, et à pleurer, les deux ensemble, et il ne sait plus dans quel ordre.',
        'Le soir, Laylâ écrit à Papa. Elle raconte la jambe, l’horloge, la poule. En relisant, elle a oublié les points d’un ي. Elle sourit, et elle ne les ajoute pas : c’est celui de *mustashfâ*.',
      ],
      practice: {
        kind: 'oral',
        title: 'La lettre à Papa',
        intro: 'Écoute la question, réponds par une phrase entière, puis vérifie.',
        cards: [
          { image: 'poule', question: A_QUI_EST, reply: [2], fr: 'À qui est-elle ? Cette poule est à la fille du paysan.' },
          { image: 'hopital', question: OU, reply: [3], fr: 'Où est-il ? Il est maintenant à l’hôpital.' },
          { image: 'avion', question: OU, reply: [4], fr: 'Où ? Ḥâmid est parti en France.' },
          { image: 'lit', question: bout(CHAMBRE_QUI, 0), reply: bout(CHAMBRE_QUI, 1), fr: 'Qui est dans la chambre ? Muḥammad est dans la chambre.' },
        ],
      },
    },
  ],

  words: [
    { place: 'À l’hôpital', items: [HOPITAL, LIT, INFIRMIERE, DOCTEURE, MEDECIN] },
    { place: 'Ce qu’on y trouve', items: [LIVRE, MONTRE, POULE, PAYSAN] },
    { place: 'Partir et prier', items: [AVION, VOITURE, MIHRAB] },
  ],

  small: [petit(PARTI, 'il est parti'), petit(ASSIS, 'il s’est assis'), petit(MAINTENANT, 'maintenant'), petit(MALADE, 'malade'), petit(OU, 'où'), petit(EN, 'vers, à'), petit(DE, 'de'), petit(DANS, 'dans'), petit(DEVANT, 'devant')],

  keep: [
    'ى, sans points, à la fin d’un mot : on lit un long « â ».',
    'Un nom qui finit par ce « â » ne change jamais : *fî l-mustashfâ*, *li-ʿÎsâ*.',
    '*Hâdhâ l-kitâbu li-…* : ce livre est à…',
    'L’action d’abord : *dhahaba Ḥâmidun*, Ḥâmid est parti.',
  ],

  writing: {
    copy: [[3], [5], [2]],
    tip: 'Dans عِيسَى, il y a deux dents presque pareilles. Celle du milieu garde ses deux points dessous. Celle de la fin descend sous la ligne, sans point du tout.',
    dictation: [
      { say: [3], fr: 'Il est maintenant à l’hôpital.' },
      { say: [5], fr: 'Ce livre est à ʿÎsâ.' },
      { say: [6], fr: 'Il s’est assis devant le miḥrâb.' },
      { say: [4], fr: 'Ḥâmid est parti en France.' },
      { say: [2], fr: 'Cette poule est à la fille du paysan.' },
    ],
  },

  challenge: [
    { ask: 'Comment s’appelle le ى sans points ?', choices: [{ say: ALIF }, { label: 'la tâʾ marbûṭa', say: seul('تَاءٌ مَرْبُوطَةٌ', 'tâʾ marbûṭa') }], answer: 0, explain: '*al-alif al-maqṣûra*.' },
    { ask: 'Lis. À qui est ce livre ?', say: [0], choices: [{ label: 'à Muḥammad', say: LIVRE.say }, { label: 'à ʿÎsâ', say: ALIF }], answer: 0, explain: '*li-Muḥammadin*, à Muḥammad.' },
    { ask: 'Lis. Où s’est-il assis ?', say: [6], choices: [HOPITAL, MIHRAB, VOITURE], answer: 1, explain: '*amâma l-miḥrâbi*, devant le miḥrâb.' },
    { ask: 'ʿÎsâ n’est pas chez lui. Que dis-tu à son ami ?', image: 'hopital', choices: [{ say: [3] }, { say: [4] }], answer: 0, explain: 'هُوَ الْآنَ فِي الْمُسْتَشْفَى' },
    { ask: 'Quel mot veut dire « il s’est assis » ?', choices: [{ say: PARTI }, { say: ASSIS }], answer: 1, explain: '*jalasa*.' },
    { ask: 'Une seule phrase parle de la Suisse.', image: 'montre', choices: [{ say: [1] }, { say: [2] }, { say: [4] }], answer: 0, explain: '*min Suwisrâ*, de Suisse.' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Celui qui guérit',
    before: '*Mustashfâ*, l’hôpital, c’est « le lieu où l’on cherche la guérison ». Au cœur du mot, trois lettres : ش, ف, ي. Dans le Coran, le prophète Ibrâhîm parle de son Seigneur avec ces trois lettres-là.',
    ar: 'وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ',
    tr: 'wa-idhâ mariḍtu fa-huwa yashfîni',
    fr: 'Et quand je suis malade, c’est Lui qui me guérit.',
    source: 'Coran, sourate ash-Shuʿarâʾ (26), verset 80',
    recited: '026-080',
    after: '*Mariḍtu*, « je suis tombé malade » : tu y reconnais *marîḍ*. *Huwa*, « Lui ». *Yashfîni*, « Il me guérit », de la même famille que *mustashfâ*. Le récitant s’arrête : on entend *yashfîn*.',
  },

  next: 'Aḥmad doit travailler toute la nuit. Le docteur Saʿîd, celui de la voiture grise, propose d’accueillir les trois enfants chez lui. « Il y a de la place, dit-il. Mais je vous préviens : chez nous, on se réveille avant les oiseaux. »',

  grammar: [
    {
      title: 'Les noms qui ne changent pas',
      level: 2,
      blocks: [
        { type: 'p', text: 'Un nom qui finit par ى est un *ism maqṣûr*. Sa fin reste la même dans toutes les phrases.' },
        {
          type: 'table',
          head: ['Après…', 'Un nom ordinaire', 'Un nom en ى'],
          rows: [
            ['فِي (fî)', 'فِي الْبَيْتِ (fî l-bayti)', 'فِي الْمُسْتَشْفَى (fî l-mustashfâ)'],
            ['لِـ (li-)', 'لِمُحَمَّدٍ (li-muḥammadin)', 'لِعِيسَى (li-ʿîsâ)'],
            ['مِنْ (min)', 'مِنَ الْهِنْدِ (mina l-hindi)', 'مِنْ عِيسَى (min ʿîsâ)'],
          ],
        },
        { type: 'p', text: 'Sans *al-*, on écrit parfois un *tanwîn* juste avant : مُسْتَشْفًى, *mustashfan*, « un hôpital ». Quand on s’arrête, on dit *mustashfâ*.' },
      ],
    },
    {
      title: 'Ce livre est à…',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['هَذَا الْكِتَابُ لِمُحَمَّدٍ (hâdhâ l-kitâbu li-muḥammadin)', 'Ce livre est à Muḥammad.'],
            ['هَذِهِ الدَّجَاجَةُ لِبِنْتِ الْفَلَّاحِ (hâdhihi d-dajâjatu li-binti l-fallâḥi)', 'Cette poule est à la fille du paysan.'],
          ],
        },
      ],
    },
  ],

  terms: [
    { ar: 'الْأَلِفُ الْمَقْصُورَةُ', tr: 'al-alif al-maqṣûra', fr: 'le « â » final écrit ى' },
  ],
} satisfies Story
