/** Chapitre 33, « Les enfants de Muḥammad » : ses enfants, mes oncles, leur maison, et trois petits perdus près d'une fontaine. Les numéros sont ceux de `courses/…/33.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { I, L, VOISIN, Y, ZAYNAB, c, choix, dire, ecrit, f, fr, mot, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Ibrâhîm',
  cover: {
    decor: 'fontaine33',
    text: [
      'Trois petits sont assis sur le bord de la fontaine, du plus grand au plus petit, comme des tuyaux d’orgue. Ils ont la même tunique et le même air de ne pas s’inquiéter du tout. Autour d’eux, tout le monde s’inquiète.',
      '« À qui sont ces enfants ? » Pour répondre, il faut savoir coller les étiquettes sur les pluriels : ses enfants, mes oncles, leur maison. Et pour un groupe de filles, l’arabe garde une étiquette rien que pour elles.',
    ],
    people: [
      { who: 'ibrahim', text: 'a déjà été perdu. Il connaît la procédure.' },
      { who: 'layla', text: 'interroge les suspects.' },
      { who: 'yusuf', text: 'trie les Muḥammad.' },
    ],
    goals: ['dire « ses enfants » : *abnâʾuhu*', 'dire « elles » : *hunna*, et « leur » : *-hunna*', 'former un pluriel en *-ât*'],
  },
  scenes: [
    scene(
      'Quatorze Muḥammad',
      'peres33',
      [
        'Le haut-parleur a parlé. Quatorze hommes accourent, essoufflés, une main sur le cœur.',
        I([0, 0], 'Les enfants de Muḥammad ?'),
        '— Moi ! — Moi ! — C’est moi ! — Moi aussi !',
        'Yûsuf monte sur une caisse.',
        '— Messieurs. Qui a perdu des enfants *aujourd’hui* ?',
        'Silence. Trois mains se baissent. Puis quatre. Un monsieur avoue qu’il n’a pas d’enfant, mais qu’on ne sait jamais. À la fin, il n’en reste aucun.',
        Y([0, 1], 'Ses enfants.'),
        '— Oui, mais *ses*, dit Laylâ. À qui ?',
      ],
      choix(
        'À qui sont-ils ?',
        'Une étiquette au bout du pluriel.',
        r('« Les enfants de Muḥammad » ?', [c([0, 0]), c([0, 1])], 0, '*abnâʾu Muḥammadin*.', { image: 'enfants' }),
        r('Et pour ne pas répéter son nom ?', [c([0, 1]), c([0, 0])], 0, '*abnâʾuhu*, ses enfants.', { image: 'enfants' }),
        r('*Ibn*, un fils. *Abnâʾ*, c’est…', [fr('des fils, des enfants', { ar: 'جَمْع', tr: 'jamʿ' }), fr('deux fils', { ar: 'مُثَنًّى', tr: 'muthannâ' })], 0, '*abnâʾ*, le pluriel de *ibn*.'),
      ),
      note(
        'Ses enfants',
        [f([0, 1], 'Ses enfants.', 'أَبْنَاءُ | abnâʾu | les enfants', 'هُ | -hu | de lui')],
        ['Un pluriel cassé prend les étiquettes comme n’importe quel nom.', 'Dans *abnâʾu Muḥammadin*, le premier mot perd son *tanwîn* et le deuxième finit par *-in* : tu connais cette construction depuis *baytu l-imâmi*.'],
      ),
    ),
    scene(
      'Les indices',
      'indices33',
      [
        'Laylâ s’accroupit devant les trois petits. L’aîné la regarde avec pitié.',
        '— Où est votre papa ?',
        '— Au travail.',
        '— Et votre maman ?',
        '— À l’école.',
        '— Elle est élève ?',
        '— Elle est directrice, dit l’aîné. Et nos oncles sont au bout du marché.',
        VOISIN([2], 'Mes oncles sont de grands commerçants.'),
        'Voilà un indice. De grands commerçants, avec une boutique énorme, sûrement. Ils longent les plus belles vitrines : personne ne reconnaît les petits. L’aîné soupire, prend Ibrâhîm par la main, et tourne dans la ruelle la plus étroite.',
      ],
      choix(
        'Sur la piste',
        'Écoute l’aîné.',
        r('Que font ses oncles ?', [W.commercant, W.paysan], 0, '*tujjârun*, des commerçants.', { say: [2] }),
        r('*Aʿmâmî*, c’est…', [fr('mes oncles', { ar: 'عَمّ، أَعْمَام', tr: 'ʿamm, pl. aʿmâm' }), fr('mon oncle', { ar: 'عَمّ', tr: 'ʿamm' })], 0, '*ʿamm*, un oncle ; *aʿmâm*, des oncles ; *aʿmâmî*, mes oncles.', { say: [2] }),
        r('Où cherchent-ils ?', [W.marche, W.ecole], 0, '*sûq*, le marché.', { say: W.marche.say }),
      ),
      note(
        'Mes oncles',
        [f([2], 'Mes oncles sont de grands commerçants.', 'أَعْمَامِي | aʿmâmî | mes oncles (sont)', 'تُجَّارٌ | tujjârun | des commerçants', 'كِبَارٌ | kibârun | grands')],
        ['Quand le nom est au pluriel, celui qui le décrit aussi : *tujjârun kibârun*. Avec un seul : *tâjirun kabîrun*.'],
        { words: [{ say: { ar: 'عَمّ، أَعْمَام', tr: 'ʿamm, pl. aʿmâm' }, fr: 'un oncle, des oncles' }, { say: { ar: 'دُكَّان', tr: 'dukkân' }, fr: 'une boutique' }] },
      ),
    ),
    scene(
      'La plus petite boutique du monde',
      'boutique33',
      [
        'La boutique mesure un mètre sur deux. Dedans, il y a deux hommes. Ils sont grands, ça oui : l’un doit s’asseoir pour que l’autre se lève. Ils vendent des boutons.',
        '— Des enfants ? dit le premier oncle. Ah, oui. Ce sont ceux de Muḥammad.',
        '— Lequel ?!',
        '— Le gardien de l’école primaire. Il doit les croire à la garderie.',
        '— Et la garderie les croit…',
        '— … avec nous, dit le deuxième oncle en se levant, ce qui fait asseoir le premier.',
        'Dans l’école, à cette heure-là, tout est calme.',
        L([1], 'Les étudiants se sont assis dans la classe.'),
        'Et le gardien Muḥammad, assis sur sa chaise, la casquette de travers, compte fièrement ses trois enfants sur ses doigts, sans savoir.',
      ],
      choix(
        'Tout est calme',
        'Où est chacun ?',
        r('« Ils se sont assis » ?', [c([1]), c({ ar: 'جَلَسَتِ الطَّالِبَةُ فِي الْفَصْلِ', tr: 'jalasati ṭ-ṭâlibatu fî l-faṣli' })], 0, '*jalasû*, avec *-û* : ils.', { image: 'classe' }),
        r('*Aṭ-ṭullâbu jalasû* : le nom d’abord. Le verbe…', [fr('dit « ils »', { ar: 'ذَهَبُوا / ذَهَبْنَ', tr: 'dhahabû / dhahabna', from: 0 }), fr('reste à « il »', { ar: 'جَلَسَ', tr: 'jalasa' })], 0, 'Si le nom est devant, le verbe s’accorde : *jalasû*.', { say: [1] }),
        r('Une boutique, c’est…', [c({ ar: 'دُكَّان', tr: 'dukkân' }), c({ ar: 'مَلْعَب', tr: 'malʿab' })], 0, '*dukkân*. *Malʿab*, c’est un terrain de jeu.', { image: 'boutique' }),
      ),
      note(
        'Les étudiants, ils…',
        [f([1], 'Les étudiants se sont assis dans la classe.', 'الطُّلَّابُ | aṭ-ṭullâbu | les étudiants', 'جَلَسُوا | jalasû | se sont assis', 'فِي الْفَصْلِ | fî l-faṣli | dans la classe')],
        ['Le nom devant : *aṭ-ṭullâbu jalasû*. Le verbe devant : *jalasa ṭ-ṭullâbu*, au singulier. Le verbe pressé n’attend pas de savoir combien ils sont.'],
      ),
    ),
    scene(
      'Rien que des filles',
      'filles33',
      [
        'On ramène les petits à l’école. Dans la cour, six filles sautent à la corde. L’une d’elles les voit, pousse un cri, et court. C’est leur grande sœur. Elle les avait confiés à la garderie, pas à une fontaine !',
        L([3], 'Elles sont mes camarades.'),
        '— Où habitez-vous ? demande Laylâ.',
        ZAYNAB([4], 'Leur maison est proche de l’école.'),
        'C’est Zaynab qui répond. Elle connaît tout le monde. Elle montre, juste derrière le mur, une petite porte verte. Vingt pas.',
        '— Vous étiez à vingt pas de chez vous, dit Ibrâhîm à l’aîné.',
        '— On savait, dit l’aîné. C’est vous qui n’étiez pas près.',
      ],
      choix(
        'Eux, elles',
        'Un groupe de filles a ses propres mots.',
        r('« Elles » ?', [c({ ar: 'هُنَّ', tr: 'hunna' }), c({ ar: 'هُوَ', tr: 'huwa' })], 0, '*hunna*, elles, toutes ensemble.', { image: 'fille' }),
        r('Écoute. À qui est la maison ?', [fr('à elles', { ar: 'هُنَّ', tr: 'hunna' }), fr('à lui', { ar: 'هُوَ', tr: 'huwa' })], 0, '*baytuhunna*, leur maison à elles.', { say: [4] }),
        r('Où est cette maison ?', [fr('près de l’école', { ar: 'مَدْرَسَة', tr: 'madrasa' }), fr('près du marché', { ar: 'سُوق', tr: 'sûq' })], 0, '*qarîbun mina l-madrasati*, proche de l’école.', { say: [4] }),
      ),
      note(
        'Hunna',
        [f([4], 'Leur maison est proche de l’école.', 'بَيْتُهُنَّ | baytuhunna | leur maison (à elles, est)', 'قَرِيبٌ | qarîbun | proche', 'مِنَ الْمَدْرَسَةِ | mina l-madrasati | de l’école')],
        ['*Hum*, eux ; *hunna*, elles. *-Hum*, leur ; *-hunna*, leur à elles.', '« Proche de » se dit *qarîb min* : l’arabe est d’accord avec le français.'],
      ),
    ),
    scene(
      'Le compte y est',
      'gardien33',
      [
        'Le gardien Muḥammad voit entrer dans sa cour ses trois enfants, sa fille, Laylâ, Yûsuf, Ibrâhîm, deux oncles à boutons et sept autres Muḥammad qui voulaient connaître la fin.',
        'Il compte. Un, deux, trois. Il recompte. Il devient vert, puis blanc, puis il les serre tous les trois d’un coup, si fort que le petit fait *couic*.',
        'Plus tard, il accroche au mur un tableau avec trois clous et trois petites étiquettes. *Garderie. Oncles. Moi.* Le matin, chaque enfant déplacera la sienne.',
        L([5], 'Une musulmane, des musulmanes.'),
        'Laylâ, elle, révise dans un coin. Depuis tout à l’heure, elle ajoute *-ât* à tout ce qui passe. *Ṭâlibât. Zamîlât.* Ça marche presque à chaque fois.',
      ],
      oral(
        'Rends chacun à sa famille',
        dire('enfants', [0, 0], [0, 1], 'Les enfants de Muḥammad ? Ses enfants.'),
        dire('commercant', { ar: 'مَنْ هَذَا ؟ هَذَا تَاجِرٌ', tr: 'man hâdhâ ? hâdhâ tâjirun', from: 0 }, [2], 'Qui est-ce ? Mes oncles sont de grands commerçants.'),
        dire('fille', { ar: 'مَنْ أَنْتُنَّ يَا أَخَوَاتُ؟', tr: 'man antunna yâ akhawâtu' }, [3], 'Qui êtes-vous, les sœurs ? Elles sont mes camarades.'),
      ),
      note(
        'Le pluriel des filles',
        [f([5, 1], 'Des musulmanes.', 'مُسْلِمَةٌ | muslimatun | une musulmane', 'مُسْلِمَاتٌ | muslimâtun | des musulmanes')],
        ['Le ة tombe, *-ât* arrive. *Muslima, muslimât* ; *ṭâliba, ṭâlibât* ; *zamîla, zamîlât*.', 'C’est le pluriel le plus gentil de tout l’arabe : presque pas de surprises.'],
      ),
    ),
  ],
  words: [
    { place: 'Au marché', items: [W.marche, W.boutique, W.commercant, W.village] },
    { place: 'À l’école', items: [W.ecole, W.classe, W.fille, W.professeur] },
    { place: 'La famille', items: [mot(W.bebe, { say: { ar: 'أَطْفَالٌ', tr: 'aṭfâlun' }, fr: 'des enfants', image: 'enfants' }), W.pere, W.soeur, W.maison, W.paysan] },
  ],
  small: [petit({ ar: 'هُنَّ', tr: 'hunna' }, 'elles'), petit({ ar: 'النَّاس', tr: 'an-nâs' }, 'les gens'), petit({ ar: 'مَلْعَب', tr: 'malʿab' }, 'un terrain de jeu'), petit({ ar: 'دُكَّان', tr: 'dukkân' }, 'une boutique'), petit({ ar: 'عَمّ', tr: 'ʿamm' }, 'un oncle paternel'), petit({ ar: 'أُسْتَاذَة', tr: 'ustâdha' }, 'une enseignante'), petit({ ar: 'قَرْيَة', tr: 'qarya' }, 'un village')],
  keep: [
    '*Abnâʾuhu*, ses enfants ; *aʿmâmî*, mes oncles.',
    '*Hunna*, elles ; *baytuhunna*, leur maison à elles.',
    '*Muslima, muslimât* : ة devient *-ât*.',
    '*Aṭ-ṭullâbu jalasû*, mais *jalasa ṭ-ṭullâbu*.',
  ],
  writing: {
    copy: [[1], [3], [4]],
    tip: 'هُنَّ porte une *chadda* : on appuie sur le « n », *hun-na*. Sans elle, la boîte serait vide.',
    dictation: [
      ecrit([0, 1], 'Ses enfants.'),
      ecrit([3], 'Elles sont mes camarades.'),
      ecrit([2], 'Mes oncles sont de grands commerçants.'),
      ecrit([1], 'Les étudiants se sont assis dans la classe.'),
      ecrit([5, 1], 'Des musulmanes.'),
    ],
  },
  challenge: [
    r('« Des musulmanes » ?', [c([5, 1]), c([5, 0])], 0, '*muslimâtun*, avec *-ât*.', { image: 'fille' }),
    r('Écoute. Qui sont-elles ?', [fr('mes camarades', { ar: 'زَمِيلٌ / زُمَلَاءُ', tr: 'zamîlun / zumalâʾu', from: 0 }), fr('mes sœurs', { ar: 'أُخْتٌ', tr: 'ukhtun' })], 0, '*zamîlâtî*, mes camarades (filles).', { say: [3] }),
    r('« Ses enfants » ?', [c([0, 1]), c([3])], 0, '*abnâʾuhu*.', { image: 'enfants' }),
    r('Un groupe de filles : « leur maison » ?', [c([4]), c({ ar: 'بَيْتُكَ، بَيْتُكِ، بَيْتُهُ، بَيْتُهَا', tr: 'baytuka, baytuki, baytuhu, baytuhâ', from: 3 })], 0, '*baytuhunna*. *Baytuhâ*, c’est pour une seule.', { image: 'maison' }),
    r('Écoute. Où se sont-ils assis ?', [W.classe, W.marche], 0, '*fî l-faṣli*, dans la classe.', { say: [1] }),
    r('*Ṭâliba*, une étudiante. Plusieurs ?', [c({ ar: 'ثَلَاثُ طَالِبَاتٍ', tr: 'thalâthu ṭâlibâtin' }), c({ ar: 'ثَلَاثَةُ طُلَّابٍ', tr: 'thalâthatu ṭullâbin' })], 0, '*ṭâlibât*. (La phrase dit « trois étudiantes ».)', { image: 'fille' }),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Leur voyage',
    before: 'L’étiquette *-him* est la sœur de *-hum*, « leur ». Elle change de voyelle après un *-i*. Une sourate entière, très courte, parle des Quraysh, les gens de La Mecque, et de leurs voyages.',
    ar: 'إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ',
    tr: 'îlâfihim riḥlata sh-shitâʾi wa-ṣ-ṣayfi',
    fr: 'leur pacte lors du voyage d’hiver et d’été,',
    source: 'Coran, sourate Quraysh (106), verset 2',
    recited: '106-002',
    after: '*Îlâfi-him*, « leur pacte ». *Ash-shitâʾ*, l’hiver ; *aṣ-ṣayf*, l’été : deux mots que tu retrouveras dans tous les calendriers. Le récitant s’arrête : on entend *aṣ-ṣayf*.',
  },
  next: 'Jeudi, midi pile. Les portes de l’hôpital s’ouvrent, et toutes les femmes médecins sortent d’un coup, en baskets. Elles rient. Elles ne vont pas déjeuner. Où vont-elles ?',
  grammar: [
    {
      title: 'Eux, elles, leur',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['', 'Eux', 'Elles'],
          rows: [
            ['séparé', 'هُمْ (hum)', 'هُنَّ (hunna)'],
            ['attaché', 'بَيْتُهُمْ (baytuhum)', 'بَيْتُهُنَّ (baytuhunna)'],
          ],
        },
        { type: 'p', text: 'S’il y a un seul garçon au milieu de cent filles, l’arabe dit *hum*. Il s’est toujours excusé de cette règle auprès de personne.' },
      ],
    },
    {
      title: 'De l’école primaire au lycée',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['الْمَدْرَسَةُ الِابْتِدَائِيَّةُ (al-madrasatu l-ibtidâʾiyyatu)', 'l’école primaire'],
            ['الْمَدْرَسَةُ الْمُتَوَسِّطَةُ (al-madrasatu l-mutawassiṭatu)', 'le collège'],
            ['الْمَدْرَسَةُ الثَّانَوِيَّةُ (al-madrasatu th-thânawiyyatu)', 'le lycée'],
          ],
        },
      ],
    },
  ],
  terms: [{ ar: 'جَمْع', tr: 'jamʿ', fr: 'le pluriel, à partir de trois' }],
} satisfies Story
