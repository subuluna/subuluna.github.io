/** Chapitre 34, « Elles sont sorties » : le pluriel des filles, douze femmes en baskets et une heure pour faire le tour du quartier. Les numéros sont ceux de `courses/…/34.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { DAME, L, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Laylâ',
  cover: {
    decor: 'baskets34',
    text: [
      'Jeudi, midi. Les portes de l’hôpital s’ouvrent, et les femmes médecins sortent d’un seul coup, en blouse et en baskets. Laylâ, assise sur le muret avec son sandwich, les compte : douze. Elles ne vont pas déjeuner. Elles se séparent au coin de la rue comme une volée d’oiseaux.',
      'Pour raconter ça, il faut un pluriel rien que pour elles. *Bint*, une fille ; *banât*, des filles. *Dhahabû*, ils sont partis ; *dhahabna*, elles sont parties. Un petit « na » qui court à la fin du verbe.',
    ],
    people: [
      { who: 'layla', text: 'a lâché son sandwich.' },
      { who: 'dame', text: 'a quatre filles et quatre gendres.' },
      { who: 'marwan', text: 'attend quelqu’un, au cinquième.' },
    ],
    goals: ['dire « elles sont parties » : *dhahabna*', 'dire « ce sont des filles » : *hâʾulâʾi banâtun*', 'parler de certaines d’entre elles : *baʿḍuhunna*'],
  },
  scenes: [
    scene(
      'Les baskets',
      'sortie34',
      [
        L([4], 'Les femmes médecins sont sorties de l’hôpital.'),
        '— Je sais, dit le docteur Saʿîd, qui tient la porte. Tous les jeudis. Ne reste pas au milieu.',
        '— Où vont-elles ?',
        '— Demande-leur. Si tu cours assez vite.',
        'Laylâ court. Elle rattrape la dernière, celle qui refait son lacet. C’est ʿÂʾisha, la voisine du deuxième étage. Elle lui met un sac dans les bras, sans rien expliquer, avec l’air de quelqu’un qui a enfin trouvé des mains.',
        'Le sac est plein de pansements, de clémentines et de piles électriques.',
      ],
      choix(
        'Qui sort ?',
        'Écoute la fin du verbe.',
        r('D’où sortent-elles ?', [W.hopital, W.ecole], 0, '*mina l-mustashfâ*, de l’hôpital.', { say: [4] }),
        r('Qui sort ?', [fr('des femmes médecins', { ar: 'ثَمَانِي طَبِيبَاتٍ', tr: 'thamânî ṭabîbâtin' }), fr('des étudiants', { ar: 'طَالِبٌ / طُلَّابٌ', tr: 'ṭâlibun / ṭullâbun', from: 1 })], 0, '*aṭ-ṭabîbâtu* : *ṭabîba*, avec le *-ât* des filles.', { say: [4] }),
        r('*Kharajna*. Le « na » de la fin, c’est…', [fr('elles', { ar: 'هُنَّ', tr: 'hunna' }), fr('nous', { ar: 'نَحْنُ', tr: 'naḥnu' })], 0, '*-na*, elles. Attention, « nous » sera *-nâ*, avec un long « â ».', { say: [4] }),
      ),
      note(
        'Elles sont sorties',
        [f([4], 'Les femmes médecins sont sorties de l’hôpital.', 'الطَّبِيبَاتُ | aṭ-ṭabîbâtu | les femmes médecins', 'خَرَجْنَ | kharajna | sont sorties', 'مِنَ الْمُسْتَشْفَى | mina l-mustashfâ | de l’hôpital')],
        ['*Kharaja*, il ; *kharajat*, elle ; *kharajû*, ils ; *kharajna*, elles. Tu as maintenant les quatre.', 'Devant *-na*, la dernière consonne perd sa voyelle : *kharaj-na*, *dhahab-na*, *jalas-na*.'],
      ),
    ),
    scene(
      'Une rue chacune',
      'rue34',
      [
        'Au coin, un groupe d’élèves les regarde passer. ʿÂʾisha lève un doigt : une rue par personne, une heure pour tout le monde.',
        L([0], 'Ce sont des filles.'),
        '— Des volontaires, corrige ʿÂʾisha. Les garçons, l’autre jour ?',
        DAME([1, 0], 'Ils sont partis.'),
        '— Et elles, quand je les ai appelées ?',
        DAME([1, 1], 'Elles sont parties.'),
        '— Dans le même sens que vous ?',
        '— Devant nous, dit ʿÂʾisha. En courant.',
        'Elle frappe à une première porte. Derrière, il y a quelqu’un qui n’a pas descendu l’escalier depuis l’hiver.',
      ],
      choix(
        'Ils ou elles ?',
        '-û, ou -na ?',
        r('Écoute. Qui est parti ?', [fr('elles', { ar: 'هُنَّ', tr: 'hunna' }), fr('eux', { ar: 'جَمْع', tr: 'jamʿ' })], 0, '*dhahabna*, elles sont parties.', { say: [1, 1] }),
        r('« Ils sont partis » ?', [c([1, 0]), c([1, 1])], 0, '*dhahabû*, avec un long « û ».', { image: 'ami' }),
        r('*Bint*, une fille. « Ce sont des filles » ?', [c([0]), c({ ar: 'وَلَدٌ وَبِنْتٌ', tr: 'waladun wa-bintun' })], 0, '*hâʾulâʾi banâtun*.', { image: 'fille' }),
      ),
      note(
        'Quatre fins',
        [f([1, 1], 'Elles sont parties.', 'ذَهَبْ | dhahab | partir', 'نَ | -na | elles')],
        ['*Hâʾulâʾi* sert aussi pour elles : *hâʾulâʾi banâtun*.', '*Bint* fait *banât*, *ukht* fait *akhawât* : ces deux-là s’arrangent un peu avec la règle du *-ât*.'],
        { words: [{ say: { ar: 'بِنْت، بَنَات', tr: 'bint, pl. banât' }, fr: 'une fille, des filles' }, { say: { ar: 'أُخْت، أَخَوَات', tr: 'ukht, pl. akhawât' }, fr: 'une sœur, des sœurs' }] },
      ),
    ),
    scene(
      'Le mari, la radio et le thé',
      'visite34',
      [
        'Dans chaque appartement, c’est la même chose. On prend la tension, on pose une clémentine, on écoute. Surtout, on écoute. Une vieille dame leur raconte ses quatre filles, avec les photos.',
        DAME([2], 'Leurs époux sont enseignants.'),
        '— Les quatre ?',
        '— Les quatre. Vous imaginez les repas de famille ? Personne ne finit une phrase sans être corrigé.',
        'Elle rit. Elle rit si bien que sa tension redescend toute seule. ʿÂʾisha note le chiffre, et dans la marge, là où l’on écrit les médicaments, elle met : *raconter ses filles, une fois par semaine*.',
      ],
      choix(
        'Les gendres',
        'Démonte la phrase.',
        r('Que font leurs époux ?', [W.professeur, W.infirmiere], 0, '*mudarrisûna*, enseignants.', { say: [2] }),
        r('*Azwâjuhunna*. À qui sont ces époux ?', [fr('à elles', { ar: 'هُنَّ', tr: 'hunna' }), fr('à eux', { ar: 'زَوْج، أَزْوَاج', tr: 'zawj, pl. azwâj' })], 0, '*-hunna*, leur, à elles.', { say: [2] }),
        r('« Un époux, des époux » ?', [c({ ar: 'زَوْج، أَزْوَاج', tr: 'zawj, pl. azwâj' }), c({ ar: 'زَوْجَة، زَوْجَات', tr: 'zawja, pl. zawjât' })], 0, '*zawj, azwâj*. *Zawja, zawjât*, ce sont les épouses.'),
      ),
      note(
        'Leurs époux',
        [f([2], 'Leurs époux sont enseignants.', 'أَزْوَاجُ | azwâju | les époux', 'هُنَّ | -hunna | d’elles', 'مُدَرِّسُونَ | mudarrisûna | (sont) enseignants')],
        ['Un pluriel cassé (*azwâj*), une étiquette (*-hunna*), un pluriel entier (*mudarrisûna*) : trois chapitres dans deux mots.'],
        { words: [{ say: { ar: 'زَوْج، أَزْوَاج', tr: 'zawj, pl. azwâj' }, fr: 'un époux, des époux' }, { say: { ar: 'زَوْجَة، زَوْجَات', tr: 'zawja, pl. zawjât' }, fr: 'une épouse, des épouses' }] },
      ),
    ),
    scene(
      'Celles qui grandissent',
      'filles34',
      [
        'Dans l’escalier, elles croisent les élèves volontaires, les joues rouges, les bras vides. L’une a porté de l’eau. L’autre a changé une ampoule. La troisième a lu une lettre à voix haute, trois fois, parce qu’elle était belle.',
        L([3], 'Certaines d’entre elles sont au collège.'),
        '— Et les autres ?',
        '— À l’école primaire. La plus petite a sept ans. Elle fait les sonnettes, personne n’appuie mieux qu’elle.',
        'La petite confirme, très sérieuse, l’index en l’air.',
      ],
      choix(
        'Certaines d’entre elles',
        'Une partie du groupe.',
        r('Où sont certaines d’entre elles ?', [fr('au collège', { ar: 'الْمَدْرَسَة الْمُتَوَسِّطَة', tr: 'al-madrasa al-mutawassiṭa' }), fr('au lycée', { ar: 'الْمَدْرَسَة الثَّانَوِيَّة', tr: 'al-madrasa ath-thânawiyya' })], 0, '*fî l-madrasati l-mutawassiṭati*, au collège.', { say: [3] }),
        r('*Baʿḍu*, c’est…', [fr('une partie, certains', { ar: 'بَعْضُهُمْ', tr: 'baʿḍuhum' }), fr('tous', { ar: 'جَمْع', tr: 'jamʿ' })], 0, '*baʿḍ*, une partie. *Baʿḍuhum*, certains d’entre eux ; *baʿḍuhunna*, certaines d’entre elles.'),
        r('L’école des plus petits ?', [c({ ar: 'الْمَدْرَسَة الِابْتِدَائِيَّة', tr: 'al-madrasa al-ibtidâʾiyya' }), c({ ar: 'الْمَدْرَسَة الثَّانَوِيَّة', tr: 'al-madrasa ath-thânawiyya' })], 0, '*al-madrasa al-ibtidâʾiyya*, l’école primaire.', { image: 'ecole' }),
      ),
      note(
        'Certaines',
        [f([3], 'Certaines d’entre elles sont au collège.', 'بَعْضُهُنَّ | baʿḍuhunna | certaines d’elles', 'فِي الْمَدْرَسَةِ الْمُتَوَسِّطَةِ | fî l-madrasati l-mutawassiṭati | (sont) à l’école moyenne')],
        ['Le collège, c’est « l’école du milieu » : *mutawassiṭa*, moyenne.'],
        { words: [{ say: { ar: 'الْمَدْرَسَة الِابْتِدَائِيَّة', tr: 'al-madrasa al-ibtidâʾiyya' }, fr: 'l’école primaire' }, { say: { ar: 'الْمَدْرَسَة الْمُتَوَسِّطَة', tr: 'al-madrasa al-mutawassiṭa' }, fr: 'le collège' }, { say: { ar: 'الْمَدْرَسَة الثَّانَوِيَّة', tr: 'al-madrasa ath-thânawiyya' }, fr: 'le lycée' }] },
      ),
    ),
    scene(
      'Le dernier nom de la liste',
      'toit34',
      [
        'Une heure moins cinq. Il reste un nom, et deux piles. ʿÂʾisha monte jusqu’au toit. Laylâ connaît le chemin : c’est chez elle.',
        'Marwân les entend venir de loin. Il a déjà sorti trois verres. Il prend les piles, les soupèse, les glisse dans un petit poste gris qu’il a réparé dans la semaine. La voix d’un récitant monte, claire, au-dessus des antennes.',
        'Il rend le poste à ʿÂʾisha.',
        '— Pour la dame du troisième, dit-il. Celle aux quatre gendres. Elle s’ennuie, le soir.',
        'Laylâ comprend alors que la liste n’a pas de dernier nom. Elle tourne.',
      ],
      oral(
        'Raconte le jeudi',
        dire('hopital', { ar: 'مَنْ خَرَجَ مِنَ الْفَصْلِ ؟', tr: 'man kharaja mina l-faṣli ?' }, [4], 'Qui est sorti ? Les femmes médecins sont sorties de l’hôpital.'),
        dire('fille', { ar: 'مَنْ أَنْتُنَّ يَا أَخَوَاتُ؟', tr: 'man antunna yâ akhawâtu' }, [0], 'Qui êtes-vous, les sœurs ? Ce sont des filles.'),
        dire('professeur', { ar: 'كَيْفَ حَالُكَ / حَالُكِ', tr: 'kayfa ḥâluka / ḥâluki', from: 1 }, [2], 'Comment vas-tu ? Leurs époux sont enseignants !'),
      ),
    ),
  ],
  words: [
    { place: 'À l’hôpital', items: [W.hopital, W.doctoresse, W.infirmiere] },
    { place: 'Dans le quartier', items: [W.fille, W.ami, W.soeur, W.ecole, W.professeur] },
    { place: 'En visite', items: [W.porte, W.cuisine, W.verre] },
  ],
  small: [petit({ ar: 'هُنَّ', tr: 'hunna' }, 'elles'), petit({ ar: 'مُسْتَشْفَى الْوِلَادَة', tr: 'mustashfâ l-wilâda' }, 'la maternité'), petit({ ar: 'هَؤُلَاءِ', tr: 'hâʾulâʾi' }, 'ceux-ci, celles-ci'), petit({ ar: 'عَمَّة', tr: 'ʿamma' }, 'tante paternelle'), petit({ ar: 'مُمَرِّضَة', tr: 'mumarriḍa' }, 'une infirmière'), petit({ ar: 'مَطْبَخ', tr: 'maṭbakh' }, 'une cuisine')],
  keep: [
    '*Kharajna*, elles sont sorties ; *kharajû*, ils sont sortis.',
    '*Hâʾulâʾi banâtun*, ce sont des filles.',
    '*Baʿḍuhunna*, certaines d’entre elles.',
    '*Zawj, azwâj*, époux ; *zawja, zawjât*, épouses.',
  ],
  writing: {
    copy: [[4], [0], [2]],
    tip: 'خَرَجْنَ finit par un ن avec une *fatha*, tout court. Ne l’allonge pas : avec un alif, خَرَجْنَا, ce serait « nous ».',
    dictation: [
      ecrit([0], 'Ce sont des filles.'),
      ecrit([1, 0], 'Ils sont partis.'),
      ecrit([1, 1], 'Elles sont parties.'),
      ecrit([2], 'Leurs époux sont enseignants.'),
      ecrit([4], 'Les femmes médecins sont sorties de l’hôpital.'),
    ],
  },
  challenge: [
    r('« Elles sont parties. »', [c([1, 1]), c([1, 0])], 0, '*dhahabna*.', { image: 'fille' }),
    r('Écoute. De qui parle-t-on ?', [W.doctoresse, W.professeur], 0, '*aṭ-ṭabîbâtu*, les femmes médecins.', { say: [4] }),
    r('« Des sœurs » ?', [c({ ar: 'أُخْت، أَخَوَات', tr: 'ukht, pl. akhawât', from: 1 }), c({ ar: 'بِنْت، بَنَات', tr: 'bint, pl. banât', from: 1 })], 0, '*akhawât*.', { image: 'soeur' }),
    r('Écoute. Que montre-t-on ?', [fr('des filles', { ar: 'بِنْت، بَنَات', tr: 'bint, pl. banât', from: 1 }), fr('des musulmans', { ar: 'هُمْ مُسْلِمُونَ، وَالْمُسْلِمُونَ إِخْوَةٌ', tr: 'hum muslimûna, wa l-muslimûna iḫwatun', from: 0, to: 1, read: 'hum muslimûna, wa l-muslimûna ikhwatun' })], 0, '*hâʾulâʾi banâtun*.', { say: [0] }),
    r('Écoute. Combien d’entre elles sont au collège ?', [fr('certaines', { ar: 'بَعْضُهُمْ', tr: 'baʿḍuhum' }), fr('aucune', { ar: 'لَا', tr: 'lâ' })], 0, '*baʿḍuhunna*, certaines.', { say: [3] }),
    r('Quelle est la fin de « elles » au passé ?', [fr('-na', { ar: 'ذَهَبُوا / ذَهَبْنَ', tr: 'dhahabû / dhahabna', from: 1 }), fr('-at', { ar: 'ذَهَبَ، ذَهَبَتْ', tr: 'ḏahaba, ḏahabat', from: 1, read: 'dhahabat' })], 0, '*-na* pour plusieurs, *-at* pour une seule.'),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Celles qui s’élancent',
    before: 'Le *-ât* du pluriel, le Coran l’emploie pour des êtres qui courent si fort qu’on les entend respirer. Une sourate s’ouvre sur leur galop.',
    ar: 'وَالْعَادِيَاتِ ضَبْحًا',
    tr: 'wa-l-ʿâdiyâti ḍabḥan',
    fr: 'Par les coursiers qui s’élancent, haletants !',
    source: 'Coran, sourate al-ʿÂdiyât (100), verset 1',
    recited: '100-001',
    after: '*Al-ʿâdiyât*, « celles qui courent » : ce sont des juments, dit-on souvent, d’où le *-ât*. Le *wa* du début ne veut pas dire « et » : c’est un serment. Le récitant s’arrête : *ḍabḥan* se termine par un long « â ».',
  },
  next: 'Le soir, sur le toit, Marwân demande : « Décris-moi la rue. Qui passe ? » Il y a ceux d’ici et ceux de là-bas, ceux-ci et ceux-là. Yûsuf se penche, et se rend compte qu’il ne sait dire que la moitié.',
  grammar: [
    {
      title: 'Partir, sortir, s’asseoir à quatre',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Il', 'Elle', 'Ils', 'Elles'],
          rows: [
            ['ذَهَبَ (dhahaba)', 'ذَهَبَتْ (dhahabat)', 'ذَهَبُوا (dhahabû)', 'ذَهَبْنَ (dhahabna)'],
            ['خَرَجَ (kharaja)', 'خَرَجَتْ (kharajat)', 'خَرَجُوا (kharajû)', 'خَرَجْنَ (kharajna)'],
            ['جَلَسَ (jalasa)', 'جَلَسَتْ (jalasat)', 'جَلَسُوا (jalasû)', 'جَلَسْنَ (jalasna)'],
          ],
        },
      ],
    },
  ],
  terms: [{ ar: 'عَلَامَةُ التَّأْنِيثِ', tr: 'ʿalâmat at-taʾnîth', fr: 'le signe du féminin' }],
} satisfies Story
