/** Chapitre 32, « Ce sont mes amis » : montrer plusieurs personnes, présenter une classe et découvrir l'élève du fond. Les numéros sont ceux de `courses/…/32.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { PAPA, Y, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Yûsuf',
  cover: {
    decor: 'classe32',
    text: [
      'Yûsuf a peigné ses cheveux. C’est un événement. Il entre dans la classe avec Papa, comme on entre au musée, une main en avant. « Voici… » commence-t-il. Et il s’arrête. Il sait dire *voici un garçon*. Mais vingt-neuf ?',
      'Pour en montrer plusieurs, un seul mot suffit : *hâʾulâʾi*. Ceux-ci. Il est un peu long, il a une bosse au milieu, et une fois qu’on l’a dit, on ne peut plus s’en passer.',
    ],
    people: [
      { who: 'yusuf', text: 'présente. Il adore présenter.' },
      { who: 'papa', text: 'serre vingt-neuf mains.' },
      { who: 'jaddi', text: 'est introuvable depuis ce matin.' },
    ],
    goals: ['dire « ce sont mes amis » : *hâʾulâʾi…*', 'former un pluriel en *-ûna*', 'dire « ils sont partis » : *dhahabû*'],
  },
  scenes: [
    scene(
      'Vingt-neuf mains',
      'mains32',
      [
        Y([0], 'Ce sont des camarades.'),
        '— Tous ? dit Papa.',
        '— Tous. Lui, c’est Maḥmûd, il fait le meilleur pain de la ville. Elle, c’est Khadîja, elle a sauvé un stylo. Lui, c’est Ṭâriq, il sort par les fenêtres. Et là…',
        'Yûsuf cherche. Il est arrivé il y a huit mois, il ne connaissait personne. Il avait compté les tables. Aujourd’hui il connaît le goûter préféré de chacun.',
        Y([6], 'Tes camarades.'),
        '— *Mes* camarades, corrige-t-il. *Zumalâʾî*. Je me suis trompé d’étiquette.',
        '— Non, dit Papa. Je les prends aussi.',
      ],
      choix(
        'Ceux-ci',
        'Un mot pour en montrer beaucoup.',
        r('Tu montres un garçon : *hâdhâ*. Et plusieurs ?', [c({ ar: 'هَؤُلَاءِ', tr: 'hâʾulâʾi' }), c({ ar: 'هَذِهِ', tr: 'hâdhihi' })], 0, '*hâʾulâʾi*, ceux-ci, celles-ci.', { image: 'ami' }),
        r('Écoute. Qui sont-ils ?', [fr('des camarades', { ar: 'زَمِيلٌ / زُمَلَاءُ', tr: 'zamîlun / zumalâʾu', from: 1 }), fr('des riches', { ar: 'غَنِيٌّ / أَغْنِيَاءُ', tr: 'ghaniyyun / aghniyâʾu', from: 1 })], 0, '*zumalâʾu*, des camarades.', { say: [0] }),
        r('« Tes camarades » ?', [c([6]), c({ ar: 'زَمِيل', tr: 'zamîl' })], 0, '*zumalâʾuka*, avec *-ka*.'),
      ),
      note(
        'Ce sont…',
        [f([0], 'Ce sont des camarades.', 'هَؤُلَاءِ | hâʾulâʾi | ceux-ci (sont)', 'زُمَلَاءُ | zumalâʾu | des camarades')],
        ['*Hâʾulâʾi* sert pour les hommes et pour les femmes. Il ne change jamais de fin.', '*Hâdhâ*, un ; *hâʾulâʾi*, plusieurs. Les deux commencent par le même *hâ*, comme pour dire « regarde ! ».'],
        { mouth: 'Trois temps : *hâ – ʾu – lâ – ʾi*. Les deux petites coupures sont des hamzas. Dis-le lentement, puis d’un seul souffle.' },
      ),
    ),
    scene(
      'Les trois pièces de ʿAbbâs',
      'riches32',
      [
        'Au fond, un groupe joue avec des pièces en chocolat. Ils en ont une montagne.',
        Y([1], 'Ceux-là sont riches.'),
        '— En chocolat, précise Fâṭima, la bouche brune.',
        'Papa tend la main. On lui en donne une, puis deux, puis dix. En trente secondes, il est le plus riche de la pièce, et tout le monde a encore des joues rondes.',
        '— Comment vous faites pour ne jamais en manquer ? demande-t-il.',
        '— Facile, dit Maḥmûd. Celui qui en a le plus doit distribuer.',
        'Papa regarde sa montagne. Il soupire, il se lève, il fait le tour des tables. C’est un jeu dont personne ne sort gagnant, et dont personne ne veut sortir.',
      ],
      choix(
        'La banque de chocolat',
        'Qui sont-ils ?',
        r('« Ceux-là sont riches. »', [c([1]), c([0])], 0, '*hâʾulâʾi aghniyâʾu*.', { image: 'commercant' }),
        r('Pourquoi *aghniyâʾu* et pas *aghniyâʾun* ?', [fr('il refuse le tanwîn', { ar: 'مَمْنُوع مِنَ الصَّرْف', tr: 'mamnûʿ min aṣ-ṣarf' }), fr('c’est une fille', { ar: 'بِنْتٌ', tr: 'bintun' })], 0, 'Comme *zumalâʾu* et *aṣdiqâʾu*, il se termine par *-âʾ* et refuse le *tanwîn*.', { say: [1] }),
        r('Un seul riche, c’est…', [c({ ar: 'غَنِيٌّ / أَغْنِيَاءُ', tr: 'ghaniyyun / aghniyâʾu', from: 0 }), c({ ar: 'غَنِيٌّ / أَغْنِيَاءُ', tr: 'ghaniyyun / aghniyâʾu', from: 1 })], 0, '*ghaniyyun*.'),
      ),
      note(
        'Riches, amis, camarades',
        [f([1], 'Ceux-là sont riches.', 'هَؤُلَاءِ | hâʾulâʾi | ceux-ci (sont)', 'أَغْنِيَاءُ | aghniyâʾu | riches')],
        ['Quand on montre plusieurs personnes, tout se met au pluriel. En français aussi : *ils sont riches*.', '*Ghanî, aghniyâʾ* ; *ṣadîq, aṣdiqâʾ* ; *ṭabîb, aṭibbâʾ*, des médecins. Un moule de plus.'],
      ),
    ),
    scene(
      'Le pluriel qui ne casse rien',
      'cour32',
      [
        'À l’heure de la prière, la cour se range toute seule. Des grands, des petits, des tuniques, des baskets. Le fils du menuisier est à côté du fils du ministre. Leurs épaules se touchent.',
        Y([2], 'Ce sont des musulmans.'),
        '— D’où viennent-ils ? demande Papa tout bas.',
        'Yûsuf compte sur ses doigts. L’Inde, la Chine, le Japon, le Mali, l’Indonésie, l’Algérie, la France. Il manque de doigts.',
        '— Et ils comprennent tous l’arabe ?',
        '— Ici, oui, dit Yûsuf en montrant l’endroit où l’on se tient. Dans les phrases qu’on dit là, oui. Même toi.',
        'Papa fait un pas, et prend la dernière place au bout du rang.',
      ],
      choix(
        '-ûna, tout simplement',
        'Le mot reste entier.',
        r('« Un musulman » fait *muslim*. « Des musulmans » ?', [c({ ar: 'هَؤُلَاءِ مُسْلِمُونَ', tr: 'hâʾulâʾi muslimûna' }), c({ ar: 'أَنَا مُسْلِمٌ', tr: 'anâ muslimun' })], 0, '*muslimûna* : le mot est entier, on ajoute *-ûna*.', { say: [2] }),
        r('« Des ingénieurs » ?', [c({ ar: 'مُهَنْدِس، مُهَنْدِسُونَ', tr: 'muhandis, pl. muhandisûn' }), c({ ar: 'مُهَنْدِس', tr: 'muhandis' })], 0, '*muhandisûna*. À l’arrêt : *muhandisûn*.', { image: 'ingenieur' }),
        r('*Tâjir* fait *tujjâr*. C’est un pluriel…', [fr('cassé', { ar: 'جَمْع التَّكْسِير', tr: 'jamʿ at-taksîr' }), fr('en -ûna', { ar: 'مُهَنْدِس، مُهَنْدِسُونَ', tr: 'muhandis, pl. muhandisûn' })], 0, 'Le mot a changé à l’intérieur : pluriel cassé.', { say: { ar: 'تَاجِرٌ / تُجَّارٌ', tr: 'tâjirun / tujjârun' } }),
      ),
      note(
        'Un mot entier, une queue',
        [f([2], 'Ce sont des musulmans.', 'هَؤُلَاءِ | hâʾulâʾi | ceux-ci (sont)', 'مُسْلِمُ | muslim | musulman', 'ونَ | -ûna | plusieurs')],
        ['Beaucoup de métiers et de qualités font leur pluriel ainsi : *muhandisûna*, *mudarrisûna*, *fallâḥûna*, *mujtahidûna*.', 'Ce pluriel est réservé aux hommes, ou à un groupe où il y a au moins un homme.'],
      ),
    ),
    scene(
      'Où sont-ils passés ?',
      'bibli32',
      [
        'Après la prière, la classe est vide. Papa se retrouve seul avec le moineau.',
        PAPA([5, 0], 'Où sont tes camarades ?'),
        Y([5, 1], 'Ils sont partis à la bibliothèque.'),
        'Sur le chemin, il lui pose encore mille questions. Yûsuf répond à toutes.',
        Y([3], 'J’ai de grands frères.'),
        '— Ah bon ? dit Papa. Tu m’avais caché ça.',
        '— Aḥmad. ʿAlî. Le grand Ḥasan. C’est pas des frères de la même mère. C’est des frères quand même.',
        'Il réfléchit, et il ajoute, parce qu’il y tient :',
        Y([4], 'J’habite dans la ville de Paris.'),
        '— Enfin, avant. Il va falloir que je l’apprenne autrement, celle-là.',
      ],
      choix(
        'Ils sont partis',
        'Où, et combien ?',
        r('Où sont-ils partis ?', [W.bibliotheque, W.marche], 0, '*ilâ l-maktabati*, à la bibliothèque.', { say: [5, 1] }),
        r('« Ils sont partis » ?', [c([5, 1]), c({ ar: 'ذَهَبَ، ذَهَبَتْ', tr: 'ḏahaba, ḏahabat', from: 1, read: 'dhahabat' })], 0, '*dhahabû* : la fin *-û*, c’est « ils ».', { image: 'ami' }),
        r('Comment sont ses frères ?', [fr('grands', { ar: 'كَبِير', tr: 'kabîr' }), fr('petits', { ar: 'صَغِيرٌ', tr: 'ṣaghîrun' })], 0, '*ikhwatun kibârun*, de grands frères. *Kibâr*, même moule que *ṭiwâl*.', { say: [3] }),
      ),
      note(
        'Ils sont partis',
        [f([5, 1], 'Ils sont partis à la bibliothèque.', 'ذَهَبَ | dhahab | partir', 'وا | -û | ils', 'إِلَى الْمَكْتَبَةِ | ilâ l-maktabati | à la bibliothèque')],
        ['*Dhahaba*, il ; *dhahabat*, elle ; *dhahabû*, ils. On écrit un alif muet après le و : ذَهَبُوا. Il ne se dit pas, il ferme la porte.', '*Maktab*, un bureau ; *maktaba*, une bibliothèque ; *kitâb*, un livre. Même famille : k, t, b.'],
      ),
    ),
    scene(
      'L’élève du fond',
      'fond32',
      [
        'De retour en classe, Papa compte. Vingt-neuf tables. Trente têtes.',
        'Au dernier rang, près du mur, quelqu’un écrit, le nez sur le cahier. Il écrit gros. Il tire la langue. De temps en temps, il gomme très fort et souffle sur la page.',
        'C’est Jaddî.',
        'Il lève les yeux, il rougit jusqu’aux oreilles, il essaie de cacher son cahier sous son chapeau.',
        '— Chez nous, dit-il, il fallait garder les chèvres. Je parle. Je n’ai jamais bien su écrire. Je me suis dit, à mon âge, on ne va pas me mettre au coin.',
        'Personne ne rit. Maḥmûd pousse sa chaise pour lui faire de la place près de la fenêtre. Le maître ouvre le registre. Sous la trentième ligne, il écrit un nom, et à côté, sans hésiter : *ṭâlibun jadîdun*.',
      ],
      oral(
        'Présente ta classe',
        dire('ami', { ar: 'مَنْ هَذَا ؟ هَذَا طَالِبٌ', tr: 'man hâdhâ ? hâdhâ ṭâlibun', from: 0 }, [0], 'Qui est-ce ? Ce sont des camarades.'),
        dire('bibliotheque', [5, 0], [5, 1], 'Où sont tes camarades ? Ils sont partis à la bibliothèque.'),
        dire('frere', { ar: 'أَلَكَ أُخْتٌ؟ نَعَمْ، لِي أُخْتٌ وَاحِدَةٌ', tr: 'a-laka uḫtun ? naʿam, lî uḫtun wâḥidatun', from: 0, read: 'a-laka ukhtun ?' }, [3], 'As-tu une sœur ? J’ai de grands frères.'),
      ),
    ),
  ],
  words: [
    { place: 'La classe', items: [W.ami, W.classe, W.cahier, W.stylo, W.oiseau] },
    { place: 'Les gens', items: [W.frere, W.grandpere, W.ingenieur, W.paysan, W.commercant] },
    { place: 'En ville', items: [W.bibliotheque, W.marche, W.ville] },
  ],
  small: [petit({ ar: 'هَؤُلَاءِ', tr: 'hâʾulâʾi' }, 'ceux-ci, celles-ci'), petit({ ar: 'زَمِيل', tr: 'zamîl' }, 'un camarade'), petit({ ar: 'شَيْخٌ', tr: 'shaykhun' }, 'une personne âgée, un maître'), petit({ ar: 'ضَيْفٌ', tr: 'ḍayfun' }, 'un invité'), petit({ ar: 'مَكْتَبَة', tr: 'maktaba' }, 'une bibliothèque'), petit({ ar: 'فَلَّاح', tr: 'fallâḥ' }, 'un paysan'), petit({ ar: 'أَصْدِقَاء', tr: 'aṣdiqâʾ' }, 'des amis')],
  keep: [
    '*Hâʾulâʾi*, ceux-ci, celles-ci : il ne change jamais.',
    '*Muslim, muslimûna* : le pluriel entier ajoute *-ûna*.',
    '*Dhahabû*, ils sont partis.',
    '*Zumalâʾu*, *aṣdiqâʾu*, *aghniyâʾu* : sans *tanwîn*.',
  ],
  writing: {
    copy: [[0], [2], [5, 1]],
    tip: 'La hamza change de siège selon sa voisine. زُمَلَاءُ : toute seule. زُمَلَاؤُكَ : sur un و, à cause du « u » qui la suit.',
    dictation: [
      ecrit([0], 'Ce sont des camarades.'),
      ecrit([2], 'Ce sont des musulmans.'),
      ecrit([1], 'Ceux-là sont riches.'),
      ecrit([3], 'J’ai de grands frères.'),
      ecrit([5, 1], 'Ils sont partis à la bibliothèque.'),
    ],
  },
  challenge: [
    r('Tu montres tes amis.', [c({ ar: 'هَؤُلَاءِ', tr: 'hâʾulâʾi' }), c({ ar: 'ذَلِكَ', tr: 'dhâlika' })], 0, '*hâʾulâʾi*, ceux-ci.', { image: 'ami' }),
    r('Écoute. Combien sont partis ?', [fr('plusieurs', { ar: 'جَمْع', tr: 'jamʿ' }), fr('un seul', { ar: 'مُفْرَد', tr: 'mufrad' })], 0, '*dhahabû*, ils sont partis.', { say: [5, 1] }),
    r('Le pluriel de *mudarris* ?', [c({ ar: 'أَزْوَاجُهُنَّ مُدَرِّسُونَ', tr: 'azwâjuhunna mudarrisûna' }), c({ ar: 'مُدَرِّس', tr: 'mudarris' })], 0, '*mudarrisûna*, des enseignants. (La phrase entière parle de leurs maris.)'),
    r('« Ce sont des camarades. »', [c([0]), c([2])], 0, '*hâʾulâʾi zumalâʾu*.'),
    r('*Maktaba*, c’est…', [W.bibliotheque, W.classe], 0, 'Une bibliothèque : l’endroit des livres.', { say: { ar: 'مَكْتَبَة', tr: 'maktaba' } }),
    r('« J’ai de grands frères. »', [c([3]), c({ ar: 'لِي أَخٌ وَاحِدٌ / عِنْدِي قَلَمٌ', tr: 'lî aḫun wâḥidun / ʿindî qalamun', from: 0, read: 'lî akhun wâḥidun' })], 0, '*lî ikhwatun kibârun*.', { image: 'frere' }),
  ],
  verse: {
    decor: 'lutrin',
    title: 'En foule',
    before: 'Des gens venus de partout, dans un même rang. Une courte sourate en parle, la dernière dont chaque mot tient en trois versets. En voici le deuxième.',
    ar: 'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا',
    tr: 'wa-raʾayta n-nâsa yadkhulûna fî dîni Llâhi afwâjan',
    fr: 'et que tu vois les gens entrer en foule dans la religion d’Allah,',
    source: 'Coran, sourate an-Naṣr (110), verset 2',
    recited: '110-002',
    after: '*An-nâs*, les gens. *Yadkhulûna*, « ils entrent » : *ya-* pour « il », *-ûna* pour « plusieurs ». Le même *-ûna* que dans *muslimûna*. Le récitant s’arrête : *afwâjan* se termine par un long « â ».',
  },
  next: 'Mercredi, au marché, un haut-parleur grésille : « Les enfants de Muḥammad attendent leur père à la fontaine ! » Quatorze hommes se lèvent en même temps.',
  grammar: [
    {
      title: 'Deux façons de faire un pluriel',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Entier : on ajoute -ûna', 'Cassé : on change la musique'],
          rows: [
            ['مُسْلِمٌ ← مُسْلِمُونَ (muslim, muslimûna)', 'زَمِيلٌ ← زُمَلَاءُ (zamîl, zumalâʾ)'],
            ['مُهَنْدِسٌ ← مُهَنْدِسُونَ (muhandis, muhandisûna)', 'شَيْخٌ ← شُيُوخٌ (shaykh, shuyûkh)'],
            ['فَلَّاحٌ ← فَلَّاحُونَ (fallâḥ, fallâḥûna)', 'ضَيْفٌ ← ضُيُوفٌ (ḍayf, ḍuyûf)'],
          ],
        },
      ],
    },
    {
      title: 'La hamza et son siège',
      level: 2,
      blocks: [
        { type: 'p', text: 'La hamza est une petite coupure de la gorge. Elle s’écrit seule (ء), sur un alif (أ), sur un و (ؤ) ou sur un ي sans points (ئ). La voyelle d’à côté décide. Pour lire, c’est facile : c’est toujours le même son.' },
      ],
    },
  ],
  terms: [
    { ar: 'جَمْعُ التَّكْسِيرِ', tr: 'jamʿ at-taksîr', fr: 'pluriel cassé' },
    { ar: 'اسْمُ الْإِشَارَةِ', tr: 'ism al-ishâra', fr: 'le mot qui montre' },
  ],
} satisfies Story
