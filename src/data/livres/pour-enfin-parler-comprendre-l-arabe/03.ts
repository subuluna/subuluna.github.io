/** Chapitre 3, « Sur la terrasse » : les 12 exemples du cours, le temps d'une soirée. Ce qui est loin s'approche, et le mot change. Les numéros sont ceux de `courses/…/03.json`. */
import type { Glyph } from '../../adventures'
import type { Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })

const OUI: Glyph = { ar: 'نَعَمْ', tr: 'naʿam' }
const NON: Glyph = { ar: 'لَا', tr: 'lâ' }
const PRES: Glyph = { ar: 'هَذَا', tr: 'hâdhâ' }
const LOIN: Glyph = { ar: 'ذَلِكَ', tr: 'dhâlika' }

const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })

export default {
  cover: {
    decor: 'terrasse',
    text: [
      'Hier soir, Yûsuf a voulu montrer une étoile par la fenêtre. Il a levé le doigt, et le mot n’est pas venu. *Hâdhâ* sert pour ce qui est tout près. Une étoile, c’est très loin.',
      '« C’est pour demain », avait dit Ibrâhîm. Demain, c’est ce soir. La maison du docteur Ḥâmid a un toit plat, où l’on monte prendre le frais quand la nuit tombe. De là-haut, tout est loin. C’est l’endroit parfait pour un nouveau mot.',
    ],
    people: [
      { who: 'yusuf', text: 'attend son étoile depuis hier.' },
      { who: 'layla', text: 'veut comprendre avant de répondre.' },
      { who: 'ibrahim', text: 'a pris une lanterne, un plateau et une poche pleine de dattes.' },
    ],
    goals: ['montrer ce qui est loin', 'demander « Qu’est-ce que c’est, là-bas ? » et « Qui est-ce, là-bas ? »', 'dire dans une seule phrase ce qui est près et ce qui est loin'],
  },

  scenes: [
    {
      title: 'L’étoile de Yûsuf',
      decor: 'plateau',
      text: [
        'Ibrâhîm monte le premier, sa lanterne à la main. En haut de l’escalier, il pousse une porte, et le ciel est là, tout entier. Par terre, un tapis et des coussins. Au-dessus des toits, un mince croissant de lune.',
        'Et l’étoile. Yûsuf la reconnaît tout de suite. Il lève le doigt :',
        '— *Hâdhâ…*',
        'Ibrâhîm secoue la tête. Il lui pose une datte dans la main et la touche du doigt : *hâdhâ*. Puis il tend le bras vers le ciel, aussi loin qu’il peut.',
        ibrahim(LOIN, 'Cela, là-bas.'),
        'Un seul mot, et tout le ciel devient facile.',
        ibrahim([0, 0], 'Qu’est-ce que c’est, là-bas ?'),
        yusuf([0, 1], 'C’est une étoile.'),
        'Yûsuf a attendu cette phrase toute une journée. Il mange la datte.',
        'Ibrâhîm s’assoit près du plateau. Le sucre est devant lui. La bouteille de *laban*, un lait fermenté qu’on boit bien frais, est restée à l’autre bout du tapis. Il montre l’un, puis l’autre.',
        ibrahim([7], 'Ceci est du sucre, et cela, du laban.'),
        'Laylâ note les deux mots côte à côte. L’autre bout d’un tapis, ce n’est pourtant pas si loin.',
        '— Loin de moi, précise Ibrâhîm. Tu me passes la bouteille ?',
      ],
      note: {
        title: 'Un mot pour le lointain',
        formulas: [
          {
            parts: [
              { ar: 'ذَلِكَ', tr: 'dhâlika', fr: 'cela, là-bas' },
              { ar: 'نَجْمٌ', tr: 'najmun', fr: 'une étoile' },
            ],
            result: { say: [0, 1], fr: 'C’est une étoile.' },
          },
        ],
        points: [
          'هَذَا pour ce qui est près de toi, ذَلِكَ pour ce qui est loin. Le reste de la phrase ne change pas.',
          'Le français dit souvent « c’est » dans les deux cas. L’arabe, lui, choisit.',
          'On dit *dhâ-li-ka*, avec un seul « a » long, le premier. Comme dans *hâdhâ*, il s’entend et ne s’écrit pas.',
        ],
        mouth: 'le *dh* se dit le bout de la langue entre les dents, comme le « th » de l’anglais « this ».',
        travel: 'le mot « sucre » vient de *sukkar*. Il est arrivé en français par l’Italie.',
      },
      practice: {
        kind: 'choix',
        title: 'Près ou loin ?',
        intro: 'Imagine que tu y es, et choisis le mot qui montre.',
        rounds: [
          { ask: 'L’étoile brille au-dessus des toits.', image: 'etoile', choices: [{ say: PRES }, { say: LOIN }], answer: 1, then: [0, 1], hint: 'Peux-tu la toucher ?', explain: 'Elle est très loin : ذَلِكَ نَجْمٌ' },
          { ask: 'Tu tiens une pierre dans ta main.', image: 'pierre', choices: [{ say: PRES }, { say: LOIN }], answer: 0, then: [10, 1], hint: 'Elle est dans ta main.', explain: 'Elle est tout près : هَذَا حَجَرٌ' },
          { ask: 'Il y a un lit sur le toit d’en face.', image: 'lit', choices: [{ say: PRES }, { say: LOIN }], answer: 1, then: [4, 1], hint: 'Une rue vous sépare.', explain: 'Il est de l’autre côté de la rue : ذَلِكَ سَرِيرٌ' },
          { ask: 'La même pierre, tout au bout de la rue.', image: 'pierre', choices: [{ say: PRES }, { say: LOIN }], answer: 1, then: [6, 1], hint: 'Cette fois, il faudrait marcher pour la prendre.', explain: 'Elle est loin : ذَلِكَ حَجَرٌ' },
          { ask: 'Tu poses la main sur le sucrier.', image: 'sucre', choices: [{ say: PRES }, { say: LOIN }], answer: 0, hint: 'Ta main le touche.', explain: 'Il est sous ta main : هَذَا سُكَّرٌ' },
        ],
      },
    },

    {
      title: 'La ville vue d’en haut',
      decor: 'toits',
      text: [
        'Laylâ s’accoude au muret. On voit tout, d’ici : les toits voisins, la rue d’hier, la place et sa mosquée allumée. Sur le toit d’en face, quelque chose l’intrigue.',
        layla([4, 0], 'Qu’est-ce que c’est, là-bas ?'),
        ibrahim([4, 1], 'C’est un lit.'),
        '— Un lit ? Sur un toit ?',
        '— L’été, il fait trop chaud dans les chambres, explique Ibrâhîm. Alors le voisin dort dehors.',
        'En bas, un homme en turban clair traverse la place à grands pas. Yûsuf ouvre la bouche pour dire *mâ*, et se reprend juste à temps.',
        yusuf([8, 0], 'Qui est-ce, là-bas ?'),
        ibrahim([8, 1], 'C’est un imam.'),
        'C’est lui qui se place devant les autres et dirige la prière. Il ne faut pas le mettre en retard.',
        'Au bout de la rue, un garçon court. Ibrâhîm met ses mains autour de sa bouche et l’appelle, une fois, deux fois. Le garçon ne se retourne pas.',
        ibrahim([11], 'Muḥammad est loin.'),
        '— C’est mon meilleur ami, ajoute-t-il. Vous le verrez bientôt, et de près.',
      ],
      note: {
        title: 'Les mêmes questions, de loin',
        formulas: [
          {
            parts: [
              { ar: 'مَا', tr: 'mâ', fr: 'une chose' },
              { ar: 'ذَلِكَ', tr: 'dhâlika', fr: 'cela, là-bas' },
            ],
            result: { say: [4, 0], fr: 'Qu’est-ce que c’est, là-bas ?' },
          },
          {
            parts: [
              { ar: 'مَنْ', tr: 'man', fr: 'une personne' },
              { ar: 'ذَلِكَ', tr: 'dhâlika', fr: 'celui-là' },
            ],
            result: { say: [8, 0], fr: 'Qui est-ce, là-bas ?' },
          },
        ],
        points: [
          'مَا et مَنْ n’ont pas bougé : une chose, une personne. Seul le mot qui montre a changé.',
          'On répond avec le mot de la question. À *man dhâlika*, on répond *dhâlika*.',
          'مُحَمَّدٌ بَعِيدٌ : un prénom, puis « loin ». Deux mots, et toujours pas de verbe « être ».',
        ],
        mouth: 'au milieu de *baʿîd*, le *ʿayn* serre la gorge un court instant, puis le « i » s’allonge.',
      },
      practice: {
        kind: 'choix',
        title: 'Que demandes-tu ?',
        intro: 'Tout est loin, ici. Une chose ou une personne ? Choisis ta question.',
        rounds: [
          { ask: 'Quelqu’un traverse la place.', image: 'imam', choices: [{ say: [4, 0] }, { say: [8, 0] }], answer: 1, then: [8, 1], hint: 'مَا est réservé aux choses et aux animaux.', explain: 'Un imam est une personne : مَنْ.' },
          { ask: 'Quelque chose est posé sur le toit d’en face.', image: 'lit', choices: [{ say: [4, 0] }, { say: [8, 0] }], answer: 0, then: [4, 1], hint: 'مَنْ est réservé aux personnes.', explain: 'Un lit est une chose : مَا.' },
          { ask: 'Quelque chose brille dans le ciel.', image: 'etoile', choices: [{ say: [8, 0] }, { say: [0, 0] }], answer: 1, then: [0, 1], hint: 'مَنْ est réservé aux personnes.', explain: 'Une étoile est une chose : مَا.' },
          { ask: 'Quelque chose est tombé au milieu de la rue.', image: 'pierre', choices: [{ say: [6, 0] }, { say: [8, 0] }], answer: 0, then: [6, 1], hint: 'مَنْ est réservé aux personnes.', explain: 'Une pierre est une chose : مَا.' },
          { ask: 'Attention : cette fois, la pierre est à tes pieds.', image: 'pierre', choices: [{ say: [6, 0] }, { say: [10, 0] }], answer: 1, then: [10, 1], hint: 'Est-elle encore loin ?', explain: 'Elle est tout près : مَا هَذَا' },
        ],
      },
    },

    {
      title: 'Trois ombres',
      decor: 'ombres',
      text: [
        'La nuit est tout à fait tombée. Dans la rue, on ne voit plus que des ombres.',
        '— Nouvelle règle, dit Ibrâhîm. Maintenant, on devine.',
        'La première ombre se tient en haut d’un mur. Elle a deux oreilles et une queue. Yûsuf répond trop vite, comme toujours.',
        yusuf([3, 0], 'Est-ce que c’est un chien, là-bas ?'),
        ibrahim([3, 1, 2], 'Non, c’est un chat.'),
        'L’ombre s’étire et miaule. Perdu.',
        'Une deuxième ombre est assise au pied du mur. Laylâ prend son temps : deux oreilles, une queue, comme l’autre. Elle ne se fera pas avoir.',
        layla([9, 0], 'Est-ce que c’est un chat, là-bas ?'),
        ibrahim([9, 1, 2], 'Non, c’est un chien.'),
        'L’ombre aboie. Perdu encore.',
        'La troisième est toute ronde, au milieu de la rue. Pas d’oreilles, pas de queue. Elle ne miaule pas, elle n’aboie pas, elle ne bouge pas. Yûsuf préfère demander.',
        yusuf([6, 0], 'Qu’est-ce que c’est, là-bas ?'),
        ibrahim([6, 1], 'C’est une pierre.'),
        '— On a eu peur d’une pierre ! dit Yûsuf.',
        'Ibrâhîm ne répond pas. Il a déjà filé dans l’escalier.',
      ],
      note: {
        title: 'Est-ce que c’est… là-bas ?',
        formulas: [
          {
            parts: [
              { ar: 'أَ', tr: 'a-', fr: 'est-ce que' },
              { ar: 'ذَلِكَ كَلْبٌ', tr: 'dhâlika kalbun', fr: 'c’est un chien, là-bas' },
            ],
            result: { say: [3, 0], fr: 'Est-ce que c’est un chien, là-bas ?' },
          },
        ],
        points: [
          'أَ se colle devant ذَلِكَ, comme il se collait devant هَذَا.',
          'Avant même de regarder, tu sais que le chien est loin : le mot l’a dit.',
          'Pour répondre, rien de neuf : نَعَمْ ou لَا, puis ذَلِكَ.',
        ],
        mouth: 'dans *ḥajar*, le *ḥ* est un souffle, et les deux « a » sont courts.',
      },
      practice: {
        kind: 'choix',
        title: 'Oui ou non ?',
        intro: 'La lanterne éclaire enfin la rue. Lis la question, puis réponds.',
        rounds: [
          { ask: 'Que réponds-tu ?', image: 'chat', say: [3, 0], choices: [{ say: OUI }, { say: NON }], answer: 1, then: [3, 2], hint: 'Relis le dernier mot : *kalbun*, un chien.', explain: 'Non, c’est un chat : ذَلِكَ قِطٌّ' },
          { ask: 'Que réponds-tu ?', image: 'chat', say: [9, 0], choices: [{ say: OUI }, { say: NON }], answer: 0, then: [3, 2], hint: 'Relis le dernier mot : *qiṭṭun*, un chat.', explain: 'Oui, c’est un chat : ذَلِكَ قِطٌّ' },
          { ask: 'Que réponds-tu ?', image: 'chien', say: [9, 0], choices: [{ say: OUI }, { say: NON }], answer: 1, then: [9, 2], hint: 'Relis le dernier mot : *qiṭṭun*, un chat.', explain: 'Non, c’est un chien : ذَلِكَ كَلْبٌ' },
          { ask: 'Que réponds-tu ?', image: 'chien', say: [3, 0], choices: [{ say: OUI }, { say: NON }], answer: 0, then: [9, 2], hint: 'Relis le dernier mot : *kalbun*, un chien.', explain: 'Oui, c’est un chien : ذَلِكَ كَلْبٌ' },
          { ask: 'Et ici, que réponds-tu ?', image: 'pierre', say: [6, 0], choices: [{ say: [4, 1] }, { say: [6, 1] }, { say: [0, 1] }], answer: 1, hint: 'Cherche *ḥajar*, la pierre.', explain: 'C’est une pierre : ذَلِكَ حَجَرٌ' },
        ],
      },
    },

    {
      title: 'La même pierre',
      decor: 'pierre',
      text: [
        'Des pas dans l’escalier. Ibrâhîm revient, tout essoufflé, les mains derrière le dos. Il s’accroupit et pose quelque chose sur le tapis, juste devant Yûsuf.',
        ibrahim([10, 0], 'Qu’est-ce que c’est ?'),
        yusuf([10, 1], 'C’est une pierre.'),
        '— C’est la même ! dit Laylâ.',
        'Elle relit son carnet. Dans la rue, on disait *dhâlika ḥajarun*. Sur le tapis, on dit *hâdhâ ḥajarun*. La pierre n’a pas changé. Elle s’est seulement rapprochée.',
        '— Donc le mot ne parle pas de la pierre. Il parle de moi, et de l’endroit où je suis.',
        'Ibrâhîm lui donne deux dattes. Ce n’était pas une réponse, c’était mieux : elle vient de trouver la règle.',
        'Pour la suite, il faut changer de côté. De l’autre bord de la terrasse, on domine la cour. Le cheval est là, juste en dessous, si près qu’on l’entend souffler. Et plus loin, chez le voisin, deux longues oreilles dépassent du mur.',
        layla([2], 'Ceci est un cheval, et cela, un âne.'),
        '— Deux animaux, une seule phrase, dit Ibrâhîm. Tu vas me ruiner.',
      ],
      note: {
        title: 'Ceci et cela, ensemble',
        formulas: [
          {
            parts: [
              { ar: 'هَذَا حِصَانٌ', tr: 'hâdhâ ḥiṣânun', fr: 'ceci est un cheval' },
              { ar: 'وَ', tr: 'wa-', fr: 'et' },
              { ar: 'ذَلِكَ حِمَارٌ', tr: 'dhâlika ḥimârun', fr: 'cela est un âne' },
            ],
            result: { say: [2], fr: 'Ceci est un cheval, et cela, un âne.' },
          },
        ],
        points: [
          'وَ s’accroche au mot suivant : وَذَلِكَ, *wa-dhâlika*.',
          'Quand une chose s’approche, elle passe de ذَلِكَ à هَذَا. C’est toi qui sers de repère.',
          'Dans une histoire, le mot suffit à te placer : si quelqu’un dit هَذَا حِصَانٌ, il est près du cheval.',
        ],
        mouth: '*ḥiṣân* et *ḥimâr* commencent par le même souffle. Écoute bien la suite : *-ṣân* pour le cheval, *-mâr* pour l’âne.',
      },
      practice: {
        kind: 'choix',
        title: 'Où es-tu ?',
        intro: 'Lis la situation, puis choisis la phrase que tu dirais.',
        rounds: [
          { ask: 'La pierre est au bout de la rue.', choices: [{ say: [10, 1] }, { say: [6, 1] }], answer: 1, hint: 'Elle est loin de toi.', explain: 'Loin : ذَلِكَ حَجَرٌ' },
          { ask: 'Tu ramasses la pierre.', choices: [{ say: [10, 1] }, { say: [6, 1] }], answer: 0, hint: 'Elle est maintenant dans ta main.', explain: 'Tout près : هَذَا حَجَرٌ' },
          { ask: 'Le sucre est devant toi, le laban au bout du tapis.', choices: [{ say: [2] }, { say: [7] }], answer: 1, hint: 'Cherche *sukkar*, le sucre.', explain: '*sukkarun*, du sucre, puis *labanun*, du laban.' },
          { ask: 'Tu caresses le cheval. L’âne est chez le voisin.', choices: [{ say: [2] }, { say: [1] }, { say: [7] }], answer: 0, hint: 'Cherche *ḥiṣân*, le cheval.', explain: '*ḥiṣânun*, un cheval, puis *ḥimârun*, un âne.' },
          { ask: 'Tu es devant la mosquée. La maison est loin derrière toi.', choices: [{ say: [7] }, { say: [2] }, { say: [1] }], answer: 2, hint: 'Cherche *masjid*, la mosquée.', explain: '*masjidun*, une mosquée, puis *baytun*, une maison.' },
        ],
      },
    },

    {
      title: 'Vu d’en bas',
      decor: 'parvis',
      text: [
        'L’appel à la prière monte de la mosquée. Le docteur Ḥâmid les attend déjà en bas de l’escalier. On suit la rue, on traverse la place, et voilà la grande porte.',
        'Sur le parvis, Yûsuf se retourne. Tout au fond, au-dessus d’un toit, une petite lumière brille encore. C’est leur lanterne. Tout à l’heure, la mosquée était loin et la maison sous leurs pieds. Maintenant, c’est l’inverse.',
        yusuf([1], 'Ceci est une mosquée, et cela, une maison.'),
        'Ibrâhîm fouille sa poche. Il ne lui reste qu’une datte. Il la garde pour une dernière question, la plus longue de la soirée.',
        'Tout près d’eux, un vieil homme à lunettes les salue d’un signe de tête. C’est le cheikh Bilâl. Et là-bas, devant la porte illuminée, un turban clair.',
        ibrahim([5, 0], 'Qui est celui-ci, et qui est celui-là ?'),
        layla([5, 1], 'Celui-ci est un professeur, et celui-là, un imam.'),
        'La dernière datte est pour elle.',
        'Avant d’entrer, Yûsuf lève les yeux une fois encore. L’étoile n’a pas bougé. Personne ne lui pose de question, mais il répond quand même, tout bas.',
        yusuf([0, 1], 'C’est une étoile.'),
      ],
      practice: {
        kind: 'oral',
        title: 'À toi de parler',
        intro: 'Écoute la question, réponds à voix haute, puis vérifie. Fais bien attention : près ou loin ?',
        cards: [
          { image: 'etoile', question: [0, 0], reply: [0, 1], fr: 'Qu’est-ce que c’est, là-bas ? C’est une étoile.' },
          { image: 'imam', question: [8, 0], reply: [8, 1], fr: 'Qui est-ce, là-bas ? C’est un imam.' },
          { image: 'chat', question: [3, 0], reply: [3, 1, 2], fr: 'Est-ce que c’est un chien, là-bas ? Non, c’est un chat.' },
          { image: 'pierre', question: [10, 0], reply: [10, 1], fr: 'Qu’est-ce que c’est ? C’est une pierre.' },
          { image: 'chien', question: [9, 0], reply: [9, 1, 2], fr: 'Est-ce que c’est un chat, là-bas ? Non, c’est un chien.' },
          { image: 'lit', question: [4, 0], reply: [4, 1], fr: 'Qu’est-ce que c’est, là-bas ? C’est un lit.' },
        ],
      },
    },
  ],

  words: [
    {
      place: 'Nouveaux ce soir',
      items: [mot('pierre', 'حَجَرٌ', 'ḥajarun', 'une pierre', [10, 1]), mot('sucre', 'سُكَّرٌ', 'sukkarun', 'du sucre'), mot('lait', 'لَبَنٌ', 'labanun', 'du laban, un lait fermenté'), mot('imam', 'إِمَامٌ', 'imâmun', 'un imam', [8, 1])],
    },
    {
      place: 'Revus depuis la terrasse',
      items: [
        mot('etoile', 'نَجْمٌ', 'najmun', 'une étoile'),
        mot('lit', 'سَرِيرٌ', 'sarîrun', 'un lit'),
        mot('chat', 'قِطٌّ', 'qiṭṭun', 'un chat'),
        mot('chien', 'كَلْبٌ', 'kalbun', 'un chien'),
        mot('cheval', 'حِصَانٌ', 'ḥiṣânun', 'un cheval', [2]),
        mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne'),
      ],
    },
    {
      place: 'Revus sur le parvis',
      items: [mot('mosquee', 'مَسْجِدٌ', 'masjidun', 'une mosquée'), mot('maison', 'بَيْتٌ', 'baytun', 'une maison'), mot('professeur', 'مُدَرِّسٌ', 'mudarrisun', 'un professeur')],
    },
  ],

  small: [
    { ...LOIN, fr: 'cela, celui-là', say: LOIN },
    { ...PRES, fr: 'ceci, celui-ci', say: PRES },
    { ar: 'بَعِيد', tr: 'baʿîd', fr: 'loin', say: { ar: 'بَعِيد', tr: 'baʿîd' } },
  ],

  keep: [
    'هَذَا pour ce qui est près, ذَلِكَ pour ce qui est loin.',
    'مَا ذَلِكَ pour une chose, مَنْ ذَلِكَ pour une personne, أَذَلِكَ pour une question à laquelle on répond oui ou non.',
    'On répond avec le mot de la question.',
    'La même chose change de mot quand elle s’approche ou s’éloigne de toi.',
  ],

  writing: {
    copy: [[0, 1], [8, 0], [11]],
    tip: 'Dans ذَلِكَ, le *dhâl* reste seul, puis le *lâm* et le *kâf* se donnent la main. Pas d’*alif* après le *dhâl* : il s’entend, c’est tout.',
    dictation: [
      { say: [6, 1], fr: 'C’est une pierre, là-bas.' },
      { say: [4, 0], fr: 'Qu’est-ce que c’est, là-bas ?' },
      { say: [8, 1], fr: 'C’est un imam, là-bas.' },
      { say: [9, 1, 2], fr: 'Non, c’est un chien, là-bas.' },
      { say: [1], fr: 'Ceci est une mosquée, et cela, une maison.' },
    ],
  },

  challenge: [
    { ask: 'Tu montres l’étoile du doigt. Que dis-tu ?', image: 'etoile', choices: [{ say: [6, 1] }, { say: [0, 1] }, { say: [4, 1] }], answer: 1, explain: 'C’est une étoile : ذَلِكَ نَجْمٌ' },
    { ask: 'La pierre est dans ta main. Que dis-tu ?', image: 'pierre', choices: [{ say: [10, 1] }, { say: [6, 1] }, { say: [0, 1] }], answer: 0, explain: 'Elle est tout près : هَذَا حَجَرٌ' },
    { ask: 'Un inconnu marche au bout de la place. Que demandes-tu ?', choices: [{ say: [4, 0] }, { say: [10, 0] }, { say: [8, 0] }], answer: 2, explain: 'Une personne, et elle est loin : مَنْ ذَلِكَ' },
    { ask: 'On te pose cette question. Que réponds-tu ?', image: 'chat', say: [3, 0], choices: [{ say: [3, 1, 2] }, { say: [9, 1, 2] }, { say: [6, 1] }], answer: 0, explain: 'Non, c’est un chat : لَا، ذَلِكَ قِطٌّ' },
    { ask: 'L’âne est loin et le cheval tout près. Que dis-tu ?', choices: [{ say: [7] }, { say: [2] }, { say: [1] }], answer: 1, explain: 'هَذَا pour le cheval, ذَلِكَ pour l’âne.' },
    { ask: 'Ibrâhîm appelle son ami, qui n’entend pas. Que dit-il ?', choices: [{ say: [8, 1] }, { say: [4, 1] }, { say: [11] }], answer: 2, explain: '*baʿîdun*, loin : مُحَمَّدٌ بَعِيدٌ' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Montrer ce qui est haut',
    before: 'Ouvre le Coran à la deuxième sourate, la plus longue. Trois lettres pour commencer : *alif, lâm, mîm*. Et juste après, le mot de ce soir.',
    ar: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ',
    tr: 'dhâlika l-kitâbu lâ rayba fîhi hudan li-l-muttaqîna',
    fr: 'C’est le Livre où il n’y a aucun doute, un guide pour ceux qui craignent Dieu.',
    source: 'Coran, sourate al-Baqara (2), verset 2',
    recited: '002-002',
    after: '*Dhâlika*, puis *kitâb*, le livre d’Ibrâhîm : tu comprends déjà le début. Et *lâ*, c’est ton « non », qui veut dire ici « il n’y a pas ». Mais pourquoi *dhâlika*, pour un livre qu’on tient dans ses mains ? Beaucoup de commentateurs l’expliquent par la grandeur : on montre ce Livre comme on montre ce qui est très haut. Un peu comme une étoile.',
  },

  next: 'De retour à la maison, une surprise les attend : la porte de leur chambre est grande ouverte. Pas une porte. La porte. Il va falloir un tout petit mot de plus.',

  grammar: [
    {
      title: 'Montrer de loin avec *dhâlika*',
      level: 2,
      blocks: [
        { type: 'p', text: 'ذَلِكَ montre ce qui est masculin, seul et éloigné : « cela », « celui-là ». C’est le compagnon de هَذَا, et la distance est la seule chose qui les sépare.' },
        {
          type: 'table',
          head: ['Le mot', 'Genre', 'Nombre', 'Distance'],
          rows: [
            ['هَذَا', 'masculin', 'singulier', 'قَرِيب (qarîb), proche'],
            ['ذَلِكَ', 'masculin', 'singulier', 'بَعِيد (baʿîd), éloigné'],
          ],
        },
        { type: 'p', text: 'Pour un stylo posé devant toi, tu dis هَذَا قَلَمٌ. Pour un stylo au fond de la pièce, ذَلِكَ قَلَمٌ.' },
        { type: 'p', text: 'À l’écrit, aucun *alif* ne suit le *dhâl*, et pourtant la voyelle est longue. Dans le Coran, un petit *alif* le rappelle : ذَٰلِكَ.' },
      ],
    },
    {
      title: 'Les trois questions',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: ['مَا ذَلِكَ ؟ « Qu’est-ce que c’est, là-bas ? », pour une chose ou un animal.', 'مَنْ ذَلِكَ ؟ « Qui est-ce, là-bas ? », pour une personne.', 'أَذَلِكَ كَلْبٌ ؟ « Est-ce que c’est un chien, là-bas ? », et l’on répond par نَعَمْ ou لَا.'],
        },
        { type: 'p', text: 'On répond avec le mot de la question : à مَا ذَلِكَ, on répond ذَلِكَ نَجْمٌ.' },
      ],
    },
    {
      title: 'Deux choses dans une phrase',
      level: 2,
      blocks: [{ type: 'p', text: 'Avec وَ, on relie ce qui est près et ce qui est loin : هَذَا مَسْجِدٌ وَذَلِكَ بَيْتٌ. Celui qui parle est donc à côté de la mosquée. S’il était à la maison, il dirait l’inverse : هَذَا بَيْتٌ وَذَلِكَ مَسْجِدٌ.' }],
    },
    {
      title: 'Près et loin, tout seuls',
      level: 2,
      blocks: [{ type: 'p', text: 'قَرِيبٌ (*qarîbun*) veut dire « proche », بَعِيدٌ (*baʿîdun*) « loin ». Placés après un nom, ils forment une phrase complète : مُحَمَّدٌ بَعِيدٌ, « Muḥammad est loin ».' }],
    },
    {
      title: 'Les chiffres de 1 à 20',
      level: 2,
      blocks: [
        { type: 'p', text: 'Voici les chiffres des livres arabes et des versets du Coran. Dans un nombre, ils se lisent comme les nôtres, de gauche à droite.' },
        {
          type: 'table',
          head: ['1 à 5', '6 à 10', '11 à 15', '16 à 20'],
          rows: [
            ['1 : ١', '6 : ٦', '11 : ١١', '16 : ١٦'],
            ['2 : ٢', '7 : ٧', '12 : ١٢', '17 : ١٧'],
            ['3 : ٣', '8 : ٨', '13 : ١٣', '18 : ١٨'],
            ['4 : ٤', '9 : ٩', '14 : ١٤', '19 : ١٩'],
            ['5 : ٥', '10 : ١٠', '15 : ١٥', '20 : ٢٠'],
          ],
        },
        { type: 'p', text: 'Le 5 est un petit rond, qu’on prend facilement pour un zéro. Le zéro arabe, lui, est un simple point. Dix s’écrit donc avec un trait et un point, et onze avec deux traits.' },
      ],
    },
    {
      title: 'Bien prononcer',
      level: 2,
      blocks: [{ type: 'p', text: 'Donne à chaque lettre sa vraie place, même dans les mots faciles : *sarîrun*, avec un « i » long et un « r » roulé d’un seul coup de langue. Entraîne-toi aussi sur les prénoms : le *ḥ* de Ḥamîd, le *r* de Karîm.' }],
    },
  ],

  terms: [
    { ar: 'اسْم إِشَارَة', tr: 'ism ishâra', fr: 'mot qui montre, comme *hâdhâ* et *dhâlika*' },
    { ar: 'اِسْمُ الْإِشَارَةِ لِلْبَعِيدِ', tr: 'ism al-ishâra li-l-baʿîd', fr: 'mot qui montre ce qui est loin' },
    { ar: 'لِلْقَرِيبِ', tr: 'li-l-qarîb', fr: 'pour ce qui est proche' },
    { ar: 'لِلْبَعِيدِ', tr: 'li-l-baʿîd', fr: 'pour ce qui est éloigné' },
    { ar: 'الْكَلِمَاتُ الْجَدِيدَةُ', tr: 'al-kalimât al-jadîda', fr: 'les nouveaux mots' },
    { ar: 'الدَّرْسُ الثَّانِي', tr: 'ad-darsu th-thânî', fr: 'la deuxième leçon' },
  ],
} satisfies Story
