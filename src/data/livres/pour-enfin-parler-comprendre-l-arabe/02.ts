/** Chapitre 2, « Le jeu d'Ibrâhîm » : les 21 exemples du cours, dans l'ordre d'une journée. Les numéros sont ceux de `courses/…/02.json`. */
import type { Glyph } from '../../adventures'
import type { Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })
const ensemble = (say: Say, fr: string): Line => ({ who: 'ensemble', say, fr })

const OUI: Glyph = { ar: 'نَعَمْ', tr: 'naʿam' }
const NON: Glyph = { ar: 'لَا', tr: 'lâ' }

const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say): Word => ({ image, ar, tr, fr, say })
const QAMIS = mot('qamis', 'قَمِيصٌ', 'qamîṣun', 'une longue chemise', [2, 1])
const CLE = mot('cle', 'مِفْتَاحٌ', 'miftâḥun', 'une clé', [6, 0])
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre', [6, 1])
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte', [6, 2])
const BUREAU = mot('bureau', 'مَكْتَبٌ', 'maktabun', 'un bureau', [8])

export default {
  spelled: { 6: ['hâdhâ miftâḥun', 'hâdhâ kitâbun', 'hâdhâ bâbun'] },

  cover: {
    decor: 'arrivee',
    text: [
      'Yûsuf et Laylâ sont frère et sœur. Ils arrivent de France avec deux valises et un an devant eux. Ils savent lire l’arabe, lentement, une lettre après l’autre. Le parler, c’est une autre histoire.',
      'À Médine, une famille leur ouvre sa porte : celle du docteur Ḥâmid, un vieil ami de leur père. On y parle un peu français. Mais Ibrâhîm, le plus jeune, a posé sa règle : avec les invités, on joue en arabe, et chaque bonne réponse vaut une datte.',
    ],
    people: [
      { who: 'yusuf', text: 'se lève tard et répond trop vite.' },
      { who: 'layla', text: 'note tout dans son carnet.' },
      { who: 'ibrahim', text: 'a sept ans, et c’est lui qui pose les questions.' },
    ],
    goals: ['montrer une chose et dire ce que c’est', 'demander « Qu’est-ce que c’est ? » et « Qui est-ce ? »', 'répondre oui ou non, et corriger'],
  },

  scenes: [
    {
      title: 'Un drôle de réveil',
      decor: 'reveil',
      text: [
        'Six heures du matin. Yûsuf dort encore quand la porte s’ouvre. Ibrâhîm entre sur la pointe des pieds, un vêtement blanc à bout de bras.',
        ibrahim([2, 0], 'Qu’est-ce que c’est ?'),
        'Yûsuf ouvre un œil. Lire ces mots, il saurait. Les comprendre, à six heures du matin, c’est autre chose. Alors Ibrâhîm répond à sa place.',
        ibrahim([2, 1], 'C’est un qamîṣ.'),
        'Un *qamîṣ*, c’est une longue chemise, qui descend jusqu’aux pieds. Celle-ci est un cadeau : elle est pour Yûsuf.',
        'Voilà Ibrâhîm lancé. Il fait le tour de la chambre et touche tout ce qu’il trouve.',
        ibrahim([6, 0], 'C’est une clé.'),
        ibrahim([6, 1], 'C’est un livre.'),
        ibrahim([6, 2], 'C’est une porte.'),
        ibrahim([8], 'C’est un bureau.'),
        'Yûsuf se redresse. Toutes ces phrases commencent pareil ! Et s’il suffisait d’apprendre la première moitié ?',
        '— Aucune datte pour toi, dit Ibrâhîm en français. Habille-toi, on recommence.',
      ],
      note: {
        title: 'Une phrase, deux mots',
        formulas: [
          {
            parts: [
              { ar: 'هَذَا', tr: 'hâdhâ', fr: 'ceci' },
              { ar: 'بَابٌ', tr: 'bâbun', fr: 'une porte' },
            ],
            result: { say: [6, 2], fr: 'C’est une porte.' },
          },
        ],
        points: [
          'Pas de verbe « être » : l’arabe s’en passe. Tu montres, tu nommes, et la phrase est finie.',
          '« Un » et « une » se cachent au bout du mot : c’est le son *-un* de *bâbun*.',
          'On dit *hâ-dhâ*, avec deux « a » longs. Le premier ne s’écrit pas : retiens-le à l’oreille.',
        ],
        mouth: 'le *ḥ* de *miftâḥun* est un souffle, comme pour faire de la buée sur une vitre.',
      },
      practice: {
        kind: 'choix',
        title: 'Lis, puis touche',
        intro: 'Lis la phrase sans l’écouter, puis touche la bonne image.',
        rounds: [
          { ask: 'De quoi parle Ibrâhîm ?', say: [6, 1], choices: [PORTE, LIVRE, CLE], answer: 1, explain: '*kitâbun*, un livre.' },
          { ask: 'Et maintenant ?', say: [6, 0], choices: [CLE, LIVRE, BUREAU], answer: 0, explain: '*miftâḥun*, une clé.' },
          { ask: 'Et ici ?', say: [8], choices: [QAMIS, PORTE, BUREAU], answer: 2, explain: '*maktabun*, un bureau.' },
          { ask: 'Encore une.', say: [2, 1], choices: [LIVRE, QAMIS, CLE], answer: 1, explain: '*qamîṣun*, une longue chemise.' },
          { ask: 'La dernière.', say: [6, 2], choices: [PORTE, BUREAU, LIVRE], answer: 0, explain: '*bâbun*, une porte.' },
        ],
      },
    },

    {
      title: 'Trois pièges',
      decor: 'pieges',
      text: [
        'On frappe. C’est Laylâ, son carnet à la main : pendant le voyage, elle a rempli une page entière de mots. Ibrâhîm la regarde en souriant. Cette fois, il va tricher un peu.',
        'Il s’étend sur la chaise, ferme les yeux et fait semblant de ronfler.',
        ibrahim([3, 0], 'Est-ce que c’est un lit ?'),
        layla([3, 1, 2], 'Non, c’est une chaise.'),
        'Il prend un stylo et le tourne dans une serrure imaginaire.',
        ibrahim([4, 0], 'Est-ce que c’est une clé ?'),
        layla([4, 1, 2], 'Non, c’est un stylo.'),
        'Il pose un mouchoir sur ses épaules et relève le menton, comme un prince.',
        ibrahim([18, 0], 'Est-ce que c’est un qamîṣ ?'),
        layla([18, 1, 2], 'Non, c’est un mouchoir.'),
        '— Trois réponses, trois dattes ! dit Laylâ en tendant la main.',
        '— Attends qu’on soit dehors, répond Ibrâhîm.',
      ],
      note: {
        title: 'Oui ou non ?',
        formulas: [
          {
            parts: [
              { ar: 'أَ', tr: 'a-', fr: 'est-ce que' },
              { ar: 'هَذَا سَرِيرٌ', tr: 'hâdhâ sarîrun', fr: 'c’est un lit' },
            ],
            result: { say: [3, 0], fr: 'Est-ce que c’est un lit ?' },
          },
        ],
        points: [
          'أَ se colle devant la phrase et la change en question. Rien d’autre ne bouge.',
          'On répond نَعَمْ (*naʿam*), oui, ou لَا (*lâ*), non.',
          'Le point d’interrogation est retourné : il regarde vers la droite, d’où vient la phrase.',
        ],
        mouth: 'le *q* de *qalamun* est un « k » dit plus en arrière, tout près de la luette. Et ses deux « a » sont courts : *qalamun*, jamais *qalâmun*.',
      },
      practice: {
        kind: 'choix',
        title: 'Oui ou non ?',
        intro: 'Regarde l’image, lis la question d’Ibrâhîm, puis réponds.',
        rounds: [
          { ask: 'Que réponds-tu ?', image: 'stylo', say: [4, 0], choices: [{ say: OUI }, { say: NON }], answer: 1, then: [4, 2], hint: 'Relis le dernier mot : *miftâḥun*, une clé.', explain: 'Non, c’est un stylo : هَذَا قَلَمٌ' },
          { ask: 'Que réponds-tu ?', image: 'cle', say: [4, 0], choices: [{ say: OUI }, { say: NON }], answer: 0, then: [6, 0], hint: 'Relis le dernier mot : *miftâḥun*, une clé.', explain: 'Oui, c’est une clé : هَذَا مِفْتَاحٌ' },
          { ask: 'Que réponds-tu ?', image: 'chaise', say: [3, 0], choices: [{ say: OUI }, { say: NON }], answer: 1, then: [3, 2], hint: 'Relis le dernier mot : *sarîrun*, un lit.', explain: 'Non, c’est une chaise : هَذَا كُرْسِيٌّ' },
          { ask: 'Que réponds-tu ?', image: 'qamis', say: [18, 0], choices: [{ say: OUI }, { say: NON }], answer: 0, then: [2, 1], hint: 'Relis le dernier mot : *qamîṣun*, une longue chemise.', explain: 'Oui, c’est un qamîṣ : هَذَا قَمِيصٌ' },
          { ask: 'Que réponds-tu ?', image: 'mouchoir', say: [18, 0], choices: [{ say: OUI }, { say: NON }], answer: 1, then: [18, 2], hint: 'Relis le dernier mot : *qamîṣun*, une longue chemise.', explain: 'Non, c’est un mouchoir : هَذَا مِنْدِيلٌ' },
        ],
      },
    },

    {
      title: 'Au coin de la rue',
      decor: 'rue',
      text: [
        'Dehors, la rue s’éveille. Laylâ veut vérifier qu’elle a bien compris. Elle montre la maison d’où ils viennent de sortir.',
        layla([1, 0], 'Est-ce que c’est une maison ?'),
        ibrahim([1, 1, 2], 'Oui, c’est une maison.'),
        'Yûsuf vise plus grand : une coupole verte, une haute tour.',
        yusuf([7, 0], 'Est-ce que c’est une maison ?'),
        ibrahim([7, 1, 2], 'Non, c’est une mosquée.'),
        'Puis des gens passent, et la question change. Ibrâhîm ne dit plus *mâ*. Il dit *man*.',
        ibrahim([9, 0], 'Qui est-ce ?'),
        'Un homme en blouse blanche leur fait signe : c’est le docteur Ḥâmid. Yûsuf connaît la réponse, mais pas le mot.',
        ibrahim([9, 1], 'C’est un médecin.'),
        'Devant sa boutique, ʿAbbâs range des rouleaux de tissu.',
        layla([13, 0], 'Qui est-ce ?'),
        ibrahim([13, 1], 'C’est un commerçant.'),
        'Un jeune homme passe en courant, ses livres sous le bras. C’est Aḥmad, le grand frère d’Ibrâhîm, en retard comme chaque matin.',
        yusuf([11, 0], 'Qui est-ce ?'),
        ibrahim([11, 1], 'C’est un étudiant.'),
        'Au bout de la rue, un vieil homme à lunettes attend, très droit, devant une porte turquoise.',
        layla([17, 0], 'Qui est-ce ?'),
        ibrahim([17, 1], 'C’est un professeur.'),
        '— Le cheikh Bilâl, ajoute Ibrâhîm tout bas. Bientôt, c’est vous qu’il attendra.',
      ],
      note: {
        title: 'Chose ou personne ?',
        formulas: [
          {
            parts: [
              { ar: 'مَا', tr: 'mâ', fr: 'une chose' },
              { ar: 'هَذَا', tr: 'hâdhâ', fr: 'ceci' },
            ],
            result: { say: [0, 0], fr: 'Qu’est-ce que c’est ?' },
          },
          {
            parts: [
              { ar: 'مَنْ', tr: 'man', fr: 'une personne' },
              { ar: 'هَذَا', tr: 'hâdhâ', fr: 'ceci' },
            ],
            result: { say: [9, 0], fr: 'Qui est-ce ?' },
          },
        ],
        points: [
          'مَا (*mâ*) demande « quoi ? », مَنْ (*man*) demande « qui ? ».',
          'Une maison, une porte, une chaise, une mosquée : ces mots sont féminins en français, mais masculins en arabe. On les montre donc avec *hâdhâ*. Le féminin arabe attend le chapitre 11.',
        ],
        mouth: 'le *ṭ* de *ṭabîb* est un « t » lourd : le dos de la langue se soulève, et le « a » s’assombrit.',
        travel: 'tu connaissais déjà *ṭabîb* : le français en a fait « toubib ». Et « mosquée » est une lointaine cousine de *masjid*.',
      },
      practice: {
        kind: 'choix',
        title: 'Quelle est la bonne question ?',
        intro: 'Regarde l’image et choisis ce que tu demandes.',
        rounds: [
          { ask: 'Que demandes-tu ?', image: 'maison', choices: [{ say: [0, 0] }, { say: [9, 0] }], answer: 0, then: [0, 1], hint: 'مَنْ est réservé aux personnes.', explain: 'Une maison est une chose : مَا.' },
          { ask: 'Que demandes-tu ?', image: 'medecin', choices: [{ say: [0, 0] }, { say: [9, 0] }], answer: 1, then: [9, 1], hint: 'مَا est réservé aux choses et aux animaux.', explain: 'Un médecin est une personne : مَنْ.' },
          { ask: 'Que demandes-tu ?', image: 'mosquee', choices: [{ say: [0, 0] }, { say: [9, 0] }], answer: 0, then: [7, 2], hint: 'مَنْ est réservé aux personnes.', explain: 'Une mosquée est une chose : مَا.' },
          { ask: 'Que demandes-tu ?', image: 'etudiant', choices: [{ say: [0, 0] }, { say: [9, 0] }], answer: 1, then: [11, 1], hint: 'مَا est réservé aux choses et aux animaux.', explain: 'Un étudiant est une personne : مَنْ.' },
          { ask: 'Attention : et pour un animal ?', image: 'chien', choices: [{ say: [0, 0] }, { say: [9, 0] }], answer: 0, then: [14, 0], hint: 'مَنْ est réservé aux personnes.', explain: 'Pour un animal, on demande مَا, comme pour une chose. Tu vas en croiser plusieurs, juste après.' },
        ],
      },
    },

    {
      title: 'La cour aux animaux',
      decor: 'cour',
      text: [
        'Derrière la maison, il y a une cour. Et dans la cour, du bruit. Un chien arrive le premier, en remuant la queue.',
        ibrahim([14, 0], 'C’est un chien.'),
        'Quelque chose a bougé derrière le panier.',
        layla([14, 1], 'Est-ce que c’est un chien ?'),
        ibrahim([14, 2, 3], 'Non, c’est un chat.'),
        'Dans l’ombre de l’écurie, deux oreilles se dressent.',
        yusuf([15, 0], 'Est-ce que c’est un âne ?'),
        ibrahim([15, 1, 2], 'Non, c’est un cheval.'),
        'Le cheval a l’air un peu vexé. Un cri éclate en haut du mur.',
        layla([16, 0], 'Et ça, qu’est-ce que c’est ?'),
        ibrahim([16, 1], 'C’est un coq.'),
        'Derrière le mur, une tête immense les observe en mâchant. Cette fois, personne ne pose la question. Yûsuf et Laylâ répondent ensemble.',
        ensemble([19], 'C’est un chameau !'),
        'Ibrâhîm applaudit : une datte chacun. Ce matin encore, Yûsuf ne savait pas dire « clé ».',
      ],
      note: {
        title: 'Et ça ?',
        formulas: [
          {
            parts: [
              { ar: 'وَ', tr: 'wa-', fr: 'et' },
              { ar: 'مَا هَذَا', tr: 'mâ hâdhâ', fr: 'qu’est-ce que c’est' },
            ],
            result: { say: [16, 0], fr: 'Et ça, qu’est-ce que c’est ?' },
          },
        ],
        points: ['وَ veut dire « et ». Il ne reste jamais seul : il s’accroche au mot suivant.', 'Pour un animal, la question commence par مَا, comme pour une chose.'],
        mouth: 'كَلْب, un chien, commence par un « k » léger. Avec le *q*, dit plus en arrière, قَلْب, c’est un cœur ! Soigne ton « k ».',
        travel: 'quand on appelle un chien un « clebs », on parle arabe sans le savoir : c’est *kalb*, passé par l’Algérie.',
      },
      practice: {
        kind: 'choix',
        title: 'Qui se cache là ?',
        intro: 'On ne voit qu’un petit bout. Choisis la phrase qui va avec.',
        rounds: [
          { ask: 'Qui est derrière cette queue ?', image: 'chat', detail: [58, 50, 40, 40], choices: [{ say: [14, 0] }, { say: [14, 3] }, { say: [16, 1] }], answer: 1, explain: 'C’est un chat : *qiṭṭun*.' },
          { ask: 'Et derrière ces plumes ?', image: 'coq', detail: [58, 8, 40, 40], choices: [{ say: [16, 1] }, { say: [19] }, { say: [14, 3] }], answer: 0, explain: 'C’est un coq : *dîkun*.' },
          { ask: 'Et sous ce tapis ?', image: 'chameau', detail: [42, 18, 40, 40], choices: [{ say: [15, 2] }, { say: [14, 0] }, { say: [19] }], answer: 2, explain: 'C’est un chameau : *jamalun*.' },
          { ask: 'Et cette longue queue ?', image: 'cheval', detail: [62, 46, 38, 38], choices: [{ say: [15, 2] }, { say: [16, 1] }, { say: [14, 0] }], answer: 0, explain: 'C’est un cheval : *ḥiṣânun*.' },
          { ask: 'Et cette oreille ?', image: 'chien', detail: [8, 16, 36, 36], choices: [{ say: [14, 3] }, { say: [15, 2] }, { say: [14, 0] }], answer: 2, explain: 'C’est un chien : *kalbun*.' },
        ],
      },
    },

    {
      title: 'La dernière page',
      decor: 'soir',
      text: [
        'Le soir, Ibrâhîm apporte un livre d’images et l’ouvre sur la couverture. Cette fois, c’est Yûsuf qu’il interroge. Lui seul.',
        ibrahim([10, 0], 'Qui est-ce ?'),
        yusuf([10, 1], 'C’est un garçon.'),
        'Il tourne la page.',
        ibrahim([12, 0], 'Est-ce que c’est un garçon ?'),
        yusuf([12, 1, 2], 'Non, c’est un homme.'),
        'Dernière page : du bleu nuit, et une seule image au milieu.',
        ibrahim([5, 0], 'Qu’est-ce que c’est ?'),
        yusuf([5, 1], 'C’est une étoile.'),
        '— Trois sur trois ! dit Ibrâhîm, et il lui pose trois dattes dans la main.',
        'À la fenêtre brille une autre étoile, une vraie. Yûsuf lève le doigt, ouvre la bouche… et s’arrête. *Hâdhâ*, c’est pour ce qu’on a tout près de soi. Et cette étoile est si loin.',
        '— Ça, dit Ibrâhîm en refermant le livre, c’est pour demain.',
      ],
      practice: {
        kind: 'oral',
        title: 'À toi de parler',
        intro: 'Écoute la question, réponds à voix haute, puis vérifie. Personne ne t’entend : trompe-toi autant que tu veux.',
        cards: [
          { image: 'garcon', question: [10, 0], reply: [10, 1], fr: 'Qui est-ce ? C’est un garçon.' },
          { image: 'qamis', question: [2, 0], reply: [2, 1], fr: 'Qu’est-ce que c’est ? C’est un qamîṣ.' },
          { image: 'mosquee', question: [7, 0], reply: [7, 1, 2], fr: 'Est-ce que c’est une maison ? Non, c’est une mosquée.' },
          { image: 'professeur', question: [17, 0], reply: [17, 1], fr: 'Qui est-ce ? C’est un professeur.' },
          { image: 'coq', question: [16, 0], reply: [16, 1], fr: 'Et ça, qu’est-ce que c’est ? C’est un coq.' },
          { image: 'chaise', question: [3, 0], reply: [3, 1, 2], fr: 'Est-ce que c’est un lit ? Non, c’est une chaise.' },
        ],
      },
    },
  ],

  words: [
    {
      place: 'Dans la chambre',
      items: [
        QAMIS,
        CLE,
        LIVRE,
        PORTE,
        BUREAU,
        mot('lit', 'سَرِيرٌ', 'sarîrun', 'un lit', { ar: 'سَرِيرٌ', tr: 'sarîr' }),
        mot('chaise', 'كُرْسِيٌّ', 'kursiyyun', 'une chaise', [3, 2]),
        mot('stylo', 'قَلَمٌ', 'qalamun', 'un stylo', [4, 2]),
        mot('mouchoir', 'مِنْدِيلٌ', 'mindîlun', 'un mouchoir', [18, 2]),
      ],
    },
    {
      place: 'Dans la rue',
      items: [
        mot('maison', 'بَيْتٌ', 'baytun', 'une maison', [0, 1]),
        mot('mosquee', 'مَسْجِدٌ', 'masjidun', 'une mosquée', [7, 2]),
        mot('medecin', 'طَبِيبٌ', 'ṭabîbun', 'un médecin', [9, 1]),
        mot('commercant', 'تَاجِرٌ', 'tâjirun', 'un commerçant', [13, 1]),
        mot('etudiant', 'طَالِبٌ', 'ṭâlibun', 'un étudiant', [11, 1]),
        mot('professeur', 'مُدَرِّسٌ', 'mudarrisun', 'un professeur', [17, 1]),
      ],
    },
    {
      place: 'Dans la cour',
      items: [
        mot('chien', 'كَلْبٌ', 'kalbun', 'un chien', [14, 0]),
        mot('chat', 'قِطٌّ', 'qiṭṭun', 'un chat', [14, 3]),
        mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne', [15, 0]),
        mot('cheval', 'حِصَانٌ', 'ḥiṣânun', 'un cheval', [15, 2]),
        mot('coq', 'دِيكٌ', 'dîkun', 'un coq', [16, 1]),
        mot('chameau', 'جَمَلٌ', 'jamalun', 'un chameau', [19]),
      ],
    },
    {
      place: 'Dans le livre d’images',
      items: [mot('garcon', 'وَلَدٌ', 'waladun', 'un garçon', [10, 1]), mot('homme', 'رَجُلٌ', 'rajulun', 'un homme', [20, 1]), mot('etoile', 'نَجْمٌ', 'najmun', 'une étoile', [5, 1])],
    },
  ],

  small: [
    { ar: 'هَذَا', tr: 'hâdhâ', fr: 'ceci, c’est' },
    { ar: 'مَا', tr: 'mâ', fr: 'quoi ?' },
    { ar: 'مَنْ', tr: 'man', fr: 'qui ?' },
    { ar: 'أَ', tr: 'a-', fr: 'est-ce que' },
    { ...OUI, fr: 'oui', say: OUI },
    { ...NON, fr: 'non', say: NON },
    { ar: 'وَ', tr: 'wa-', fr: 'et' },
  ],

  keep: [
    'هَذَا suivi d’un nom : la phrase est complète, sans verbe « être ».',
    'مَا pour une chose ou un animal, مَنْ pour une personne.',
    'أَ devant la phrase : c’est une question. On répond نَعَمْ ou لَا.',
    '*-un* au bout d’un nom veut dire « un » ou « une ».',
  ],

  writing: {
    copy: [[6, 2], [0, 1], [0, 0]],
    tip: 'Dans هَذَا, seule la première lettre s’attache à la suivante. Le *dhâl* et l’*alif* ne s’attachent jamais à la lettre qui vient après.',
    dictation: [
      { say: [6, 1], fr: 'C’est un livre.' },
      { say: [14, 0], fr: 'C’est un chien.' },
      { say: [9, 0], fr: 'Qui est-ce ?' },
      { say: [19], fr: 'C’est un chameau.' },
      { say: [4, 1, 2], fr: 'Non, c’est un stylo.' },
    ],
  },

  challenge: [
    { ask: 'Quelle phrase va avec l’image ?', image: 'coq', choices: [{ say: [14, 3] }, { say: [16, 1] }, { say: [19] }], answer: 1, explain: 'C’est un coq : هَذَا دِيكٌ' },
    { ask: 'Comment dis-tu « C’est une clé » ?', image: 'cle', choices: [{ say: [6, 0] }, { say: [4, 2] }, { say: [6, 2] }], answer: 0, explain: '*miftâḥun*, une clé : هَذَا مِفْتَاحٌ' },
    { ask: 'Tu ne connais pas cet homme. Que demandes-tu ?', image: 'commercant', choices: [{ say: [0, 0] }, { say: [7, 0] }, { say: [13, 0] }], answer: 2, explain: 'Pour une personne, on demande مَنْ.' },
    { ask: 'On te montre ce bâtiment. Que réponds-tu ?', image: 'mosquee', say: [7, 0], choices: [{ say: [7, 1, 2] }, { say: [1, 1, 2] }, { say: [3, 2] }], answer: 0, explain: 'Non, c’est une mosquée : لَا، هَذَا مَسْجِدٌ' },
    { ask: 'On te demande qui est le cheikh Bilâl. Que réponds-tu ?', image: 'professeur', say: [17, 0], choices: [{ say: [9, 1] }, { say: [17, 1] }, { say: [11, 1] }], answer: 1, explain: 'C’est un professeur : هَذَا مُدَرِّسٌ' },
    { ask: 'Comment dis-tu « Et ça, qu’est-ce que c’est ? »', choices: [{ say: [12, 0] }, { say: [9, 0] }, { say: [16, 0] }], answer: 2, explain: 'وَ, « et », s’accroche à مَا.' },
  ],

  verse: {
    decor: 'puits',
    before: 'Une caravane passe près d’un puits. Elle envoie un homme puiser de l’eau. Il fait descendre son seau…',
    ar: 'قَالَ يَا بُشْرَىٰ هَٰذَا غُلَامٌ',
    tr: 'qâla yâ bushrâ hâdhâ ghulâmun',
    fr: 'Il dit : “Bonne nouvelle ! C’est un jeune garçon !”',
    source: 'Coran, sourate Yûsuf (12), verset 19',
    recited: '012-019',
    after: 'Regarde la fin : *hâdhâ*, puis un nom. C’est la phrase d’Ibrâhîm, et tu la comprends déjà. Il te manquait seulement *ghulâm*, « un jeune garçon ». Ce garçon, c’est le prophète Yûsuf, paix sur lui. Le Yûsuf de ton histoire porte son prénom. Écoute encore la fin : on entend *ghulâm*, sans le *-un*. Quand le récitateur s’arrête, la dernière voyelle se tait.',
  },

  next: 'Yûsuf cherche encore comment montrer l’étoile, là-haut. Il lui faut un nouveau mot.',

  grammar: [
    {
      title: 'Montrer avec *hâdhâ*',
      level: 2,
      blocks: [
        { type: 'p', text: 'هَذَا montre un être ou une chose, sans encore le nommer : « ceci », « celui-ci ». On l’emploie quand trois conditions sont réunies.' },
        {
          type: 'table',
          head: ['Ce qu’on montre est…', 'En arabe', 'Translittération'],
          rows: [
            ['seul (singulier)', 'مُفْرَد', 'mufrad'],
            ['masculin', 'مُذَكَّر', 'mudhakkar'],
            ['proche', 'قَرِيب', 'qarîb'],
          ],
        },
        { type: 'p', text: 'Pour ce qui est loin, pour le féminin et pour le pluriel, il existe d’autres mots. Ils arrivent un par un, le premier dès le chapitre 3.' },
        { type: 'p', text: 'À l’écrit, aucun *alif* ne suit le *hâʾ*, et pourtant la voyelle est longue. Dans le Coran, un petit *alif* au-dessus de la lettre le rappelle : هَٰذَا.' },
      ],
    },
    {
      title: 'Une phrase sans verbe',
      level: 2,
      blocks: [{ type: 'p', text: 'هَذَا كِتَابٌ : deux mots suffisent. Le premier montre, le second dit ce que c’est. Au présent, l’arabe n’a pas besoin du verbe « être ».' }],
    },
    {
      title: 'Poser une question',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: ['مَا interroge sur une chose ou un animal : مَا هَذَا ؟ « Qu’est-ce que c’est ? »', 'مَنْ interroge sur une personne : مَنْ هَذَا ؟ « Qui est-ce ? »', 'أَ, placé devant une phrase, la change en question. On y répond par نَعَمْ, oui, ou لَا, non.'],
        },
        { type: 'p', text: 'La réponse aide à choisir : si l’on attend « c’est un homme », هَذَا رَجُلٌ, il fallait demander مَنْ. Et avec وَ devant, on enchaîne : وَمَا هَذَا ؟ « Et ça, qu’est-ce que c’est ? »' },
      ],
    },
    {
      title: '« Un, une » : la terminaison *-un*',
      level: 2,
      blocks: [{ type: 'p', text: 'بَيْتٌ, قَلَمٌ, كُرْسِيٌّ : ces noms finissent par *-un*. Le plus souvent, cette terminaison veut dire qu’on ne sait pas encore de quelle maison ou de quel stylo il s’agit : « une maison », « un stylo ». « La maison », « le stylo » se disent autrement : c’est le sujet du chapitre 4.' }],
    },
    {
      title: 'Masculin ici, féminin là',
      level: 2,
      blocks: [{ type: 'p', text: 'بَابٌ (une porte), بَيْتٌ (une maison), كُرْسِيٌّ (une chaise) et مَسْجِدٌ (une mosquée) sont masculins en arabe : on les montre avec *hâdhâ*. Inutile d’apprendre une liste. À force de dire *hâdhâ bâbun*, l’oreille s’habitue.' }],
    },
    {
      title: 'Bien prononcer',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: ['Une voyelle courte reste courte : *qalamun*, et non *qalâmun*. Une voyelle longue s’allonge vraiment : *bâbun*.', 'Certaines lettres se ressemblent à l’oreille et changent pourtant le sens du mot : le *sîn* et le *ṣâd*, le *dâl* et le *ḍâd*.', 'Dis les phrases à voix haute, même quand tu es seul : comprendre ne suffit pas pour parler.'],
        },
      ],
    },
    {
      title: 'Plusieurs mots pour une même chose',
      level: 2,
      blocks: [{ type: 'p', text: 'Une maison se dit بَيْتٌ (*baytun*), mais aussi مَنْزِلٌ (*manzilun*) ou دَارٌ (*dârun*). Un professeur se dit مُدَرِّسٌ (*mudarrisun*), مُعَلِّمٌ (*muʿallimun*) ou أُسْتَاذٌ (*ustâdhun*). Pour commencer, un seul mot suffit : celui de l’histoire.' }],
    },
  ],

  terms: [
    { ar: 'اسْم إِشَارَة', tr: 'ism ishâra', fr: 'mot qui montre, comme *hâdhâ*' },
    { ar: 'اسْم اسْتِفْهَام', tr: 'ism istifhâm', fr: 'mot qui interroge, comme *mâ* et *man*' },
    { ar: 'عَاقِل', tr: 'ʿâqil', fr: 'doué de raison : une personne' },
    { ar: 'غَيْر عَاقِل', tr: 'ghayr ʿâqil', fr: 'non doué de raison : une chose, un animal' },
    { ar: 'مُفْرَد', tr: 'mufrad', fr: 'singulier' },
    { ar: 'مُذَكَّر', tr: 'mudhakkar', fr: 'masculin' },
    { ar: 'جَوَاب', tr: 'jawâb', fr: 'réponse' },
    { ar: 'تَمْرِين', tr: 'tamrîn', fr: 'exercice' },
  ],
} satisfies Story
