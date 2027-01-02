/** Chapitre 15, « Cet homme » : les 8 exemples du cours, une filature de trois soirs. Les numéros sont ceux de `courses/…/15.json`. */
import type { Glyph } from '../../adventures'
import type { Extrait, Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const bout = (whole: Glyph, from: number, to?: number): Extrait => ({ ...whole, from, to })

/** Les phrases prises à d'autres chapitres. */
const ONCLE_PAUVRE = seul('عَمُّ حَامِدٍ فَقِيرٌ', 'ʿammu ḥâmidin faqîrun')
const QUI_EST_CE = bout(seul('مَنْ هَذَا ؟ هَذَا رَجُلٌ', 'man hâdhâ ? hâdhâ rajulun'), 0)
const VOITURE_DU_MEDECIN = seul('هَذِهِ سَيَّارَةُ الطَّبِيبِ', 'hâdhihi sayyâratu ṭ-ṭabîbi')
const BOUTIQUE_OU = seul('أَيْنَ التَّاجِرُ ؟ هُوَ فِي الدُّكَّانِ', 'ayna t-tâjiru ? huwa fi d-dukkâni')

const CECI = seul('هَذَا', 'hâdhâ')
const CELLE_CI = seul('هَذِهِ', 'hâdhihi')
const CELA = seul('ذَلِكَ', 'dhâlika')
const DEVANT = seul('أَمَامَ', 'amâma')
const DERRIERE = seul('خَلْفَ', 'khalfa')
const TRES = seul('جِدًّا', 'jiddan')
const ANCIEN = seul('قَدِيم', 'qadîm')
const NEUF = seul('جَدِيد', 'jadîd')
const OUVERT = seul('مَفْتُوح', 'maftûḥ')
const FERME = seul('مُغْلَق', 'mughlaq')
const PAUVRE = seul('فَقِير', 'faqîr')
const RICHE = seul('غَنِيّ', 'ghanî')
const NON = seul('لَا', 'lâ')

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })
const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const HOMME = mot('homme', 'رَجُلٌ', 'rajulun', 'un homme')
const COMMERCANT = mot('commercant', 'تَاجِرٌ', 'tâjirun', 'un commerçant')
const DOCTEUR = mot('docteur', 'طَبِيب', 'ṭabîb', 'un médecin')
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const OUVERTE = mot('porteOuverte', 'هَذَا الْبَابُ مَفْتُوحٌ', 'hâdhâ l-bâbu maftûḥun', 'cette porte est ouverte', [6])
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const MOSQUEE = mot('mosquee', 'مَسْجِد', 'masjid', 'une mosquée')
const ECOLE = mot('ecole', 'مَدْرَسَة', 'madrasa', 'une école')
const VOITURE = mot('voiture', 'سَيَّارَةٌ', 'sayyâratun', 'une voiture')
const PAIN = mot('pain', 'خُبْزٌ', 'khubzun', 'du pain')

export default {
  host: 'Yûsuf',
  cover: {
    decor: 'filature',
    text: [
      'Deux soirs de suite, Yûsuf a vu la même scène. Un homme pose un panier devant une vieille porte. Il frappe deux coups et disparaît avant qu’on ouvre. Le troisième soir, ils sont trois derrière le mur, avec un cahier et une seule règle : pas un bruit.',
      'Pour mener l’enquête, il faut des phrases précises. Pas « un homme », mais « cet homme ». Pas « c’est une voiture », mais « cette voiture ». En arabe, la différence tient à deux lettres. Et elle change tout.',
    ],
    people: [
      { who: 'yusuf', text: 'dirige l’enquête et chuchote très fort.' },
      { who: 'layla', text: 'note les indices, et les accents.' },
      { who: 'ibrahim', text: 'reconnaît la porte, et ne dit rien.' },
    ],
    goals: ['dire « cet homme », « cette voiture »', 'placer une maison devant ou derrière', 'faire une phrase entière avec *hâdhâ*'],
  },

  scenes: [
    {
      title: 'La plus vieille porte de la rue',
      decor: 'vieilleporte',
      text: [
        'Toc, toc. Des pas s’éloignent. Quand ils osent enfin sortir la tête, il n’y a plus que le panier, et une odeur de pain chaud.',
        layla(QUI_EST_CE, 'Qui est-ce ?'),
        yusuf([0], 'C’est un homme.'),
        '— Bravo, dit Laylâ. L’enquête avance.',
        'Elle regarde la maison. Le crépi est tombé par endroits, la porte est toute grise. Elle n’arrive pas à deviner son âge.',
        layla([7, 0], 'Cette maison-là est-elle neuve ?'),
        ibrahim([7, 1, 2], 'Non, elle est très ancienne.'),
        'Il a répondu tout bas. Il connaît ce seuil. C’est là que le vieil homme aux sandales range sa lanterne, le soir.',
        ibrahim(ONCLE_PAUVRE, 'L’oncle de Ḥâmid est pauvre.'),
        '— Le frère de ton grand-père ! dit Laylâ. Celui qui ressemble à Jaddî. Alors quelqu’un lui apporte à manger…',
        '— … et ne veut pas qu’on le sache, termine Yûsuf. Dans son carnet d’enquêteur, il écrit : « Trouver cet homme. »',
      ],
      note: {
        title: 'Deux phrases qui se ressemblent',
        formulas: [
          {
            parts: [
              { ar: 'هَذَا', tr: 'hâdhâ', fr: 'c’est' },
              { ar: 'رَجُلٌ', tr: 'rajulun', fr: 'un homme' },
            ],
            result: { say: [0], fr: 'C’est un homme.' },
          },
          {
            parts: [
              { ar: 'هَذَا الرَّجُلُ', tr: 'hâdhâ r-rajulu', fr: 'cet homme (est)' },
              { ar: 'تَاجِرٌ', tr: 'tâjirun', fr: 'commerçant' },
            ],
            result: { say: [1], fr: 'Cet homme est commerçant.' },
          },
        ],
        points: [
          'Sans *al-*, la phrase est finie : *hâdhâ rajulun*, c’est un homme.',
          'Avec *al-*, elle ne fait que commencer : *hâdhâ r-rajulu…*, cet homme… On attend la suite !',
          'Au loin, c’est pareil : *dhâlika l-baytu*, cette maison-là.',
        ],
        mouth: '*hâdhâ r-rajulu* : le « l » de *al-* s’efface devant le « r », qui se double. On glisse d’un mot à l’autre sans s’arrêter.',
      },
      practice: {
        kind: 'choix',
        title: 'Finie ou pas finie ?',
        intro: 'Cherche le *al-*.',
        rounds: [
          { ask: 'Que veut dire cette phrase ?', say: [0], choices: [{ label: 'C’est un homme.', say: HOMME.say }, { label: 'Cet homme…', say: CECI }], answer: 0, hint: 'Pas de *al-* : la phrase est finie.', explain: '*hâdhâ rajulun*, c’est un homme.' },
          { ask: 'Et ici, que sait-on de cet homme ?', say: [1], choices: [DOCTEUR, COMMERCANT], answer: 1, explain: '*hâdhâ r-rajulu tâjirun*, cet homme est commerçant.' },
          { ask: 'Comment est la vieille maison ?', say: [7], choices: [{ label: 'neuve', say: NEUF }, { label: 'ancienne', say: ANCIEN }], answer: 1, hint: 'Lis après لَا.', explain: '*huwa qadîmun jiddan*, elle est très ancienne.' },
          { ask: 'Tu montres un livre et tu dis juste ce que c’est.', image: 'livre', choices: [{ say: [6] }, { say: seul('هَذَا كِتَابٌ', 'hâdhâ kitâbun') }], answer: 1, hint: 'Une phrase courte, sans *al-*.', explain: '*hâdhâ kitâbun*, c’est un livre.' },
        ],
      },
    },

    {
      title: 'Première piste : l’odeur du pain',
      decor: 'boutique15',
      text: [
        'Le panier sentait le pain et le cumin. Le lendemain, Yûsuf suit son nez jusqu’à la grande place. En face de la mosquée, un store rouge, des sacs d’épices, et une pile de paniers. Les mêmes.',
        'Derrière le comptoir, un monsieur pèse des dattes. Il en ajoute toujours une ou deux, après la pesée, quand le client ne regarde plus.',
        yusuf([1], 'Cet homme est commerçant.'),
        '— Ça, dit Laylâ, on le voit. Ce qu’il faut savoir, c’est où il habite.',
        ibrahim([3], 'La maison du commerçant est devant la mosquée.'),
        'Juste au-dessus de sa boutique. Donc de l’autre côté de la ville, par rapport à la vieille porte. Vingt minutes à pied, avec un panier plein. Tous les soirs.',
        '— Demande-lui, souffle Yûsuf.',
        '— Demande-lui, toi.',
        'Le monsieur lève les yeux. Ils achètent une datte. Une seule, très vite. Il leur en donne cinq.',
      ],
      note: {
        title: 'Devant quoi ?',
        formulas: [
          {
            parts: [
              { ar: 'بَيْتُ التَّاجِرِ', tr: 'baytu t-tâjiri', fr: 'la maison du commerçant (est)' },
              { ar: 'أَمَامَ', tr: 'amâma', fr: 'devant' },
              { ar: 'الْمَسْجِدِ', tr: 'l-masjidi', fr: 'la mosquée' },
            ],
            result: { say: [3], fr: 'La maison du commerçant est devant la mosquée.' },
          },
        ],
        words: [
          { say: DEVANT, fr: 'devant' },
          { say: DERRIERE, fr: 'derrière' },
        ],
        points: [
          '*Amâma* et *khalfa* disent où. Le nom qui vient après finit par *-i*, comme après *fî*.',
          '*Baytu t-tâjiri* : tu connais la recette. Le premier nom perd *al-*, le second prend *-i*.',
          'Cette phrase cache deux *-i* : celui du commerçant, celui de la mosquée. Chacun a sa raison.',
        ],
        travel: '*tâjir*, le marchand, ne finit pas dans la sauce. Le « tajine » vient de *ṭâjin*, avec un ط : un plat en terre.',
      },
      practice: {
        kind: 'choix',
        title: 'Le plan de la ville',
        intro: 'Où est quoi ?',
        rounds: [
          { ask: 'À qui est la maison ?', say: [3], choices: [DOCTEUR, COMMERCANT], answer: 1, explain: '*baytu t-tâjiri*, la maison du commerçant.' },
          { ask: 'Et devant quoi est-elle ?', say: [3], choices: [ECOLE, MOSQUEE, VOITURE], answer: 1, explain: '*amâma l-masjidi*, devant la mosquée.' },
          { ask: 'Quel mot veut dire « derrière » ?', choices: [{ say: DERRIERE }, { say: DEVANT }], answer: 0, explain: '*khalfa*.' },
          { ask: 'On cherche le commerçant.', say: bout(BOUTIQUE_OU, 0), choices: [{ say: bout(BOUTIQUE_OU, 1) }, { say: [2] }], answer: 0, explain: '*huwa fi d-dukkâni*, il est dans la boutique.' },
        ],
      },
    },

    {
      title: 'Deuxième piste : la voiture grise',
      decor: 'ecole15',
      text: [
        'Le soir, surprise. Une voiture grise est garée devant la vieille porte. Elle repart avant le coucher du soleil. Yûsuf court derrière, perd une sandale, et la retrouve garée près de l’école. La voiture, pas la sandale.',
        yusuf([5], 'À qui est cette voiture ?'),
        ibrahim(VOITURE_DU_MEDECIN, 'C’est la voiture du médecin.'),
        '— De ton père ?',
        '— Non, la sienne est verte ! D’un autre médecin.',
        ibrahim([4], 'La maison du médecin est derrière l’école.'),
        ibrahim([2], 'Le nom du médecin est Saʿîd.'),
        '— Saʿîd ? Comme notre professeur ? Laylâ tourne trois pages en arrière et dessine une accolade. Elle avait les Muḥammad. Elle avait les Zaynab. Voilà qu’elle a les Saʿîd.',
        'Le docteur Saʿîd sort de chez lui, voit trois enfants essoufflés dont un n’a qu’une sandale, et comprend tout de suite. « Je soigne son dos, dit-il. Il croit que je passe par hasard. Tous les mardis. »',
        'Il met un doigt sur ses lèvres. Et de deux.',
      ],
      note: {
        title: 'Ce que je montre, ce que j’en dis',
        formulas: [
          {
            parts: [
              { ar: 'اسْمُ', tr: 'ismu', fr: 'le nom' },
              { ar: 'الطَّبِيبِ', tr: 'ṭ-ṭabîbi', fr: 'du médecin (est)' },
              { ar: 'سَعِيدٌ', tr: 'saʿîdun', fr: 'Saʿîd' },
            ],
            result: { say: [2], fr: 'Le nom du médecin est Saʿîd.' },
          },
        ],
        points: [
          '*Liman hâdhihi ?*, à qui est-ce ? *Liman hâdhihi s-sayyâratu ?*, à qui est cette voiture ? Le nom avec *al-* rend la question plus précise.',
          'Au féminin, on garde *hâdhihi* : *hâdhihi s-sayyâratu*, cette voiture.',
          'Le mot collé après *hâdhâ* prend la même fin que lui. Ici, un simple *-u* : *ar-rajulu*, *as-sayyâratu*.',
        ],
        mouth: '*as-sayyâratu* : la langue passe sans pause de *hâdhihi* au « s » doublé. *Hâdhihi-s-sayyâra*, d’un seul souffle.',
      },
      practice: {
        kind: 'choix',
        title: 'Vérifie la piste',
        intro: 'Un enquêteur lit tout.',
        rounds: [
          { ask: 'La maison du médecin est derrière…', say: [4], choices: [MOSQUEE, ECOLE], answer: 1, explain: '*khalfa l-madrasati*, derrière l’école.' },
          { ask: 'Que demande Yûsuf ?', say: [5], choices: [{ label: 'À qui est cette voiture ?', say: VOITURE.say }, { label: 'Où est cette voiture ?', say: DEVANT }], answer: 0, hint: 'لِمَنْ, c’est « à qui ».', explain: '*liman hâdhihi s-sayyâratu ?*' },
          { ask: 'Que lui réponds-tu ?', say: [5], choices: [{ say: [4] }, { say: VOITURE_DU_MEDECIN }], answer: 1, explain: '*hâdhihi sayyâratu ṭ-ṭabîbi*, c’est la voiture du médecin.' },
          { ask: 'Pour dire « cette voiture », on commence par…', image: 'voiture', choices: [{ say: CECI }, { say: CELLE_CI }], answer: 1, explain: '*hâdhihi s-sayyâratu*.' },
        ],
      },
    },

    {
      title: 'La porte grise',
      decor: 'oncle15',
      text: [
        'Troisième soir. Le panier est là, mais la porte ne ressemble plus à celle d’hier. Il y a une lumière dessous. Laylâ la pousse du bout du doigt.',
        layla([6], 'Cette porte est ouverte.'),
        '— Entrez, dit une voix. Vous respirez si fort que je vous entends depuis mardi.',
        'Le vieil homme est assis au milieu de ses sandales, les yeux plissés de rire. Il coupe le pain du panier en cinq. Yûsuf n’y tient plus : il faut lui dire, il a le droit de savoir qui…',
        '— Je sais, coupe le vieil homme. C’est l’épicier d’en face de la mosquée. Il marche du talon gauche, ça s’entend. Mais il est si content de croire que je ne sais pas ! Alors je ne sais pas.',
        'Il prend une sandale sur l’étagère, toute neuve à force d’être réparée. La semelle gauche est plus épaisse que la droite.',
        '— Et lui, ajoute-t-il, il ignore toujours qui répare les siennes, la nuit.',
      ],
      note: {
        title: 'Des paires de contraires',
        words: [
          { say: OUVERT, fr: 'ouvert' },
          { say: FERME, fr: 'fermé' },
          { say: ANCIEN, fr: 'ancien' },
          { say: NEUF, fr: 'neuf' },
          { say: PAUVRE, fr: 'pauvre' },
          { say: RICHE, fr: 'riche' },
        ],
        points: [
          '*Bâb*, la porte, est masculin en arabe : *hâdhâ l-bâbu maftûḥun*.',
          '*Al-bâbu* a *al-*, *maftûḥun* n’en a pas. Le premier est la chose qu’on montre. Le second est la nouvelle qu’on apporte.',
          'Si les deux avaient *al-*, la phrase attendrait encore sa fin : « cette porte ouverte… »',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Pousse la porte',
        intro: 'Dis ce que tu vois.',
        rounds: [
          { ask: 'De quoi parle Laylâ ?', say: [6], choices: [PORTE, MAISON, VOITURE], answer: 0, explain: '*al-bâbu*, la porte.' },
          { ask: 'Le contraire de ce mot ?', say: OUVERT, choices: [{ say: ANCIEN }, { say: FERME }], answer: 1, explain: '*mughlaq*, fermé.' },
          { ask: 'Qu’y a-t-il dans le panier ?', say: PAIN.say, choices: [PAIN, PORTE], answer: 0, explain: '*khubzun*, du pain.' },
          { ask: 'La porte est ouverte. Quelle phrase ?', image: 'porteOuverte', choices: [{ say: [6] }, { say: [7, 1, 2] }], answer: 0, explain: 'هَذَا الْبَابُ مَفْتُوحٌ' },
        ],
      },
    },

    {
      title: 'Le secret de tout le monde',
      decor: 'echange',
      text: [
        'Cette nuit-là, ils ont porté les sandales réparées jusqu’à la maison de l’épicier. Ils les ont posées sur le seuil, un ruban autour. Toc, toc. Et ils ont couru.',
        'Cachés au coin de la place, ils ont vu la porte s’ouvrir, l’homme se pencher, et regarder à gauche, à droite, longtemps. Il a serré les sandales contre lui. Il souriait comme quelqu’un qui ne comprend pas, et qui ne tient pas à comprendre.',
        'Yûsuf ouvre son carnet d’enquêteur. Il relit sa première phrase, puis la dernière.',
        yusuf([0], 'C’est un homme.'),
        yusuf([1], 'Cet homme est commerçant.'),
        '— Et le reste de l’enquête ? demande Laylâ.',
        'Il réfléchit, arrache la page, et la mange. C’est du papier. Ce n’est pas bon du tout. Mais un secret, ça se garde.',
      ],
      practice: {
        kind: 'oral',
        title: 'Rapport d’enquête',
        intro: 'Écoute la question, réponds par une phrase entière, puis vérifie. Pas un mot sur le panier.',
        cards: [
          { image: 'homme', question: QUI_EST_CE, reply: [0], fr: 'Qui est-ce ? C’est un homme.' },
          { image: 'maison', question: [7, 0], reply: [7, 1, 2], fr: 'Cette maison-là est-elle neuve ? Non, elle est très ancienne.' },
          { image: 'voiture', question: [5], reply: VOITURE_DU_MEDECIN, fr: 'À qui est cette voiture ? C’est la voiture du médecin.' },
          { image: 'commercant', question: bout(BOUTIQUE_OU, 0), reply: bout(BOUTIQUE_OU, 1), fr: 'Où est le commerçant ? Il est dans la boutique.' },
        ],
      },
    },
  ],

  words: [
    { place: 'Les suspects', items: [HOMME, COMMERCANT, DOCTEUR] },
    { place: 'Sur le plan', items: [MAISON, MOSQUEE, ECOLE, VOITURE] },
    { place: 'Devant la vieille porte', items: [PORTE, OUVERTE, PAIN] },
  ],

  small: [petit(DEVANT, 'devant'), petit(DERRIERE, 'derrière'), petit(CELA, 'cela, là-bas'), petit(OUVERT, 'ouvert'), petit(FERME, 'fermé'), petit(NEUF, 'neuf'), petit(ANCIEN, 'ancien'), petit(PAUVRE, 'pauvre'), petit(RICHE, 'riche'), petit(TRES, 'très'), petit(NON, 'non')],

  keep: [
    '*Hâdhâ rajulun* : c’est un homme. La phrase est finie.',
    '*Hâdhâ r-rajulu…* : cet homme… La phrase attend sa suite.',
    '*Amâma*, devant ; *khalfa*, derrière. Le nom qui suit finit par *-i*.',
    'Ce qu’on montre a *al-*, ce qu’on en dit n’en a pas : *hâdhâ l-bâbu maftûḥun*.',
  ],

  writing: {
    copy: [[1], [6], [3]],
    tip: 'Dans هَذَا الرَّجُلُ, on écrit le ل de *al-* même si on ne l’entend pas. C’est la *shadda* sur le ر qui raconte ce qui se passe dans la bouche.',
    dictation: [
      { say: [0], fr: 'C’est un homme.' },
      { say: [1], fr: 'Cet homme est commerçant.' },
      { say: [6], fr: 'Cette porte est ouverte.' },
      { say: [4], fr: 'La maison du médecin est derrière l’école.' },
      { say: [5], fr: 'À qui est cette voiture ?' },
    ],
  },

  challenge: [
    { ask: 'Laquelle veut dire « Cet homme est commerçant » ?', image: 'commercant', choices: [{ say: [0] }, { say: [1] }], answer: 1, explain: 'هَذَا الرَّجُلُ تَاجِرٌ' },
    { ask: 'Lis. Où est la maison ?', say: [4], choices: [{ label: 'devant l’école', say: DEVANT }, { label: 'derrière l’école', say: DERRIERE }], answer: 1, explain: '*khalfa*, derrière.' },
    { ask: 'Une seule de ces deux phrases parle d’un nom. Laquelle ?', choices: [{ say: [2] }, { say: [3] }], answer: 0, hint: 'Cherche اسْم.', explain: '*ismu ṭ-ṭabîbi saʿîdun*, le nom du médecin est Saʿîd.' },
    { ask: 'La maison est neuve ?', image: 'maison', say: [7, 0], choices: [{ say: [7, 1, 2] }, { say: [6] }], answer: 0, explain: 'لَا، هُوَ قَدِيمٌ جِدًّا : non, elle est très ancienne.' },
    { ask: 'Lis. À qui est la maison devant la mosquée ?', say: [3], choices: [COMMERCANT, DOCTEUR], answer: 0, explain: '*baytu t-tâjiri*.' },
    { ask: 'Complète : « cet homme », au loin.', choices: [{ say: CELA }, { say: CELLE_CI }], answer: 0, explain: '*dhâlika r-rajulu*, cet homme-là.' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Cette Maison',
    before: '*Hâdhâ r-rajulu*, cet homme. *Dhâlika l-baytu*, cette maison-là. Dans une petite sourate du Coran, il est question d’une Maison que tous reconnaissent : la Kaʿba.',
    ar: 'فَلْيَعْبُدُوا رَبَّ هَذَا الْبَيْتِ',
    tr: 'fa-l-yaʿbudû rabba hâdhâ l-bayti',
    fr: 'Qu’ils adorent donc le Seigneur de cette Maison.',
    source: 'Coran, sourate Quraysh (106), verset 3',
    recited: '106-003',
    after: '*Hâdhâ l-bayti*, cette Maison : *hâdhâ*, puis un nom avec *al-*. Ici, le nom finit par *-i*, car on dit « le Seigneur de cette Maison ». Le verset suivant rappelle que ce Seigneur les a nourris contre la faim. Yûsuf l’a relu deux fois, en pensant au panier.',
  },

  next: 'Au petit déjeuner, le docteur Ḥâmid a posé une valise dans l’entrée. Il part quelques jours, pour son travail. En France. Et justement, là-bas, il connaît quelqu’un. « Qu’est-ce que je dis à votre Papa ? » En attendant, c’est Aḥmad qui garde la maison. Il est question d’une visite à l’hôpital, et d’une poule.',

  grammar: [
    {
      title: 'C’est un homme, cet homme',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['En arabe', 'En français', 'La phrase est…'],
          rows: [
            ['هَذَا رَجُلٌ (hâdhâ rajulun)', 'C’est un homme.', 'finie'],
            ['هَذَا الرَّجُلُ (hâdhâ r-rajulu)', 'cet homme…', 'à finir'],
            ['هَذَا الرَّجُلُ تَاجِرٌ (hâdhâ r-rajulu tâjirun)', 'Cet homme est commerçant.', 'finie'],
            ['هَذِهِ السَّيَّارَةُ جَمِيلَةٌ (hâdhihi s-sayyâratu jamîlatun)', 'Cette voiture est belle.', 'finie'],
          ],
        },
        { type: 'p', text: 'Le nom avec *al-* qui suit *hâdhâ* s’appelle *al-badal*, « le remplaçant » : il dit la même chose que *hâdhâ*, en plus clair, et il prend le même cas. Une phrase qui se suffit à elle-même est une *jumla mufîda*.' },
      ],
    },
    {
      title: 'Devant, derrière',
      level: 2,
      blocks: [
        { type: 'p', text: '*Amâma* et *khalfa* indiquent un lieu : ce sont des *ẓarf makân*. Ils finissent par *-a*, et le nom qui suit, leur *muḍâf ilayh*, finit par *-i*.' },
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['أَمَامَ الْمَسْجِدِ (amâma l-masjidi)', 'devant la mosquée'],
            ['خَلْفَ الْمَدْرَسَةِ (khalfa l-madrasati)', 'derrière l’école'],
          ],
        },
      ],
    },
  ],

  terms: [
    { ar: 'الْبَدَلُ', tr: 'al-badal', fr: 'le nom qui précise ce qu’on montre' },
    { ar: 'ظَرْفُ مَكَانٍ', tr: 'ẓarf makân', fr: 'un mot qui dit où' },
  ],
} satisfies Story
