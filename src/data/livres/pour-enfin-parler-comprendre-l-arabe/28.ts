/** Chapitre 28, « Elle est partie » : le verbe au féminin, tout raconter à Papa et un petit t qui change les filles en héroïnes. Les numéros sont ceux de `courses/…/28.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { DAME, L, MAMAN, PAPA, Y, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  spelled: {"2": ["huwa lladhî faʿala hâdhâ"], "3": ["hiya llatî faʿalat kadhâ wa-kadhâ"], "4": ["dhahaba,", "dhahabat"]},
  host: 'Laylâ',
  cover: {
    decor: 'dejeuner28',
    text: [
      'Premier petit déjeuner tous ensemble. La théière passe de main en main, la poule de Jaddî se promène sous la table, et Papa a mis ses deux coudes de part et d’autre de sa tasse. « Racontez », dit-il.',
      'Raconter, c’est dire qui a fait quoi. Tu sais le dire d’un garçon : *dhahaba*, il est parti. Pour une fille, il suffit d’une lettre. Une toute petite, un ت, au bout du mot. Laylâ l’attend depuis vingt-sept chapitres.',
    ],
    people: [
      { who: 'layla', text: 'a beaucoup à dire, et dans l’ordre.' },
      { who: 'papa', text: 'écoute avec les sourcils.' },
      { who: 'maman', text: 'pose les questions qu’il ne fallait pas.' },
    ],
    goals: ['dire « elle est partie » : *dhahabat*', 'saluer un homme, une femme, plusieurs personnes', 'dire « c’est elle qui… » : *hiya llatî…*'],
  },
  scenes: [
    scene(
      'La paix sur toi, et sur toi',
      'salut28',
      [
        'Papa veut s’entraîner. Il a appris une phrase, il compte bien s’en servir. Il salue Yûsuf.',
        PAPA([0, 0], 'Que la paix soit sur toi (à un homme).'),
        'Il salue Maman, qui rit dans son café.',
        PAPA([0, 1], 'Que la paix soit sur toi (à une femme).'),
        'Il ouvre la fenêtre, et salue la rue entière. Trois passants, le marchand de journaux et un âne lèvent la tête.',
        PAPA([0, 2], 'Que la paix soit sur vous.'),
        '— Pourquoi tu changes la fin ? demande Yûsuf.',
        '— Parce que Jaddî m’a dit : on ne salue pas le vide. On salue quelqu’un.',
        'Jaddî hoche la tête, la bouche pleine. La poule aussi, mais c’est un hasard.',
      ],
      choix(
        'Qui salues-tu ?',
        'Une fin pour chacun.',
        r('Tu entres, il y a toute la famille.', [c([0, 2]), c([0, 0])], 0, '*ʿalaykum*, sur vous. C’est la forme qu’on emploie le plus, même pour une seule personne.', { image: 'famille' }),
        r('Écoute. À qui parle-t-on ?', [W.mere, W.pere], 0, '*ʿalayki*, avec « i » : à une femme.', { say: [0, 1] }),
        r('Et là ?', [W.homme, W.fille], 0, '*ʿalayka*, avec « a » : à un homme.', { say: [0, 0] }),
      ),
      note(
        'Sur toi',
        [f([0, 0], 'Que la paix soit sur toi (à un homme).', 'السَّلَامُ | as-salâmu | la paix (soit)', 'عَلَيْ | ʿalay | sur', 'كَ | -ka | toi')],
        ['*ʿAlâ*, « sur », devient *ʿalay-* devant une étiquette. Le reste, tu l’as appris au chapitre 23 : *-ka*, *-ki*, *-kum*.', 'On répond en retournant la phrase : *wa-ʿalaykumu s-salâm*, et sur vous la paix.'],
      ),
    ),
    scene(
      'Un petit t',
      'conte28',
      [
        '— Bon, dit Papa. Commencez. Qui est parti en premier, ce fameux jour de la montre ?',
        Y([4, 0], 'Il est parti.'),
        '— Qui, *il* ?',
        '— Ibrâhîm.',
        '— Et ta sœur ?',
        'Yûsuf ouvre la bouche. Rien. Il sait dire *il est parti* de quinze façons, mais sa sœur, en arabe, n’a encore jamais bougé d’une chaise. Jaddî pose sa tartine. Il prend un grain de sucre et le place tout au bout du mot, sur la nappe où Laylâ a écrit avec son doigt mouillé.',
        L([4, 1], 'Elle est partie.'),
        '— C’est tout ? dit-elle.',
        '— C’est tout, dit Jaddî. Un petit *t*. Et tu peux aller où tu veux.',
      ],
      choix(
        'Il ou elle ?',
        'Écoute le bout du mot.',
        r('Écoute. Qui est parti ?', [W.fille, W.garcon], 0, '*dhahabat* : le « t » de la fin, c’est elle.', { say: [4, 1] }),
        r('Et là ?', [W.fille, W.garcon], 1, '*dhahaba* : pas de « t », c’est lui.', { say: [4, 0] }),
        r('*Jalasa*, il s’est assis. Et elle ?', [fr('jalasat', { ar: 'جَلَسَتِ الطَّالِبَةُ فِي الْفَصْلِ', tr: 'jalasati ṭ-ṭâlibatu fî l-faṣli' }), fr('jalasa, pareil', { ar: 'جَلَسَ', tr: 'jalasa' })], 0, '*jalasat*. Tous les verbes que tu connais prennent ce « t ».', { say: { ar: 'جَلَسَتِ الطَّالِبَةُ فِي الْفَصْلِ', tr: 'jalasati ṭ-ṭâlibatu fî l-faṣli' } }),
      ),
      note(
        'Le t des filles',
        [f([4, 1], 'Elle est partie.', 'ذَهَبَ | dhahaba | il est parti', 'تْ | -t | elle')],
        ['*Dhahaba, dhahabat* ; *jalasa, jalasat* ; *kharaja, kharajat*. Une seule règle, pas d’exception parmi ceux que tu connais.', 'Pas de « elle » séparé : le ت suffit.'],
        { words: [{ say: { ar: 'ذَهَبَ', tr: 'dhahaba' }, fr: 'il est parti' }, { say: { ar: 'خَرَجَ', tr: 'kharaja' }, fr: 'il est sorti' }, { say: { ar: 'جَلَسَ', tr: 'jalasa' }, fr: 'il s’est assis' }] },
      ),
    ),
    scene(
      'Le vase',
      'vase28',
      [
        '— Et le vase bleu ? demande Maman. Celui de Dr Ḥâmid. Il est recollé.',
        'Un silence. On entend la poule réfléchir.',
        'Laylâ montre Yûsuf du doigt.',
        L([2], 'C’est lui qui a fait ceci.'),
        'Yûsuf montre Laylâ, avec toute la main.',
        Y([3], 'C’est elle qui a fait telle et telle chose.'),
        '— Quelle chose ? dit Maman.',
        '— Le ballon. Et la tache. Et le tiroir. Et… C’était quoi, la question ?',
        'Laylâ lui marche sur le pied. Trop tard. Maman a sorti un crayon. Elle fait deux colonnes, *il* et *elle*, et elle écrit très petit, pour qu’il y ait de la place.',
      ],
      choix(
        'Qui a fait ça ?',
        'Accuse la bonne personne.',
        r('Tu accuses Laylâ.', [c([3]), c([2])], 0, '*hiya llatî faʿalat*, c’est elle qui a fait.', { image: 'fille' }),
        r('Tu accuses Yûsuf.', [c([3]), c([2])], 1, '*huwa lladhî faʿala*, c’est lui qui a fait.', { image: 'garcon' }),
        r('« Qui », pour une femme :', [c({ ar: 'الَّذِي', tr: 'alladhî' }), c({ ar: 'الَّتِي', tr: 'allatî' })], 1, '*allatî*. *Alladhî*, c’est pour un homme.'),
      ),
      note(
        'C’est lui qui, c’est elle qui',
        [
          f([2], 'C’est lui qui a fait ceci.', 'هُوَ | huwa | lui', 'الَّذِي | lladhî | qui', 'فَعَلَ هَذَا | faʿala hâdhâ | a fait ceci'),
          f([3], 'C’est elle qui a fait telle et telle chose.', 'هِيَ | hiya | elle', 'الَّتِي | llatî | qui', 'فَعَلَتْ كَذَا وَكَذَا | faʿalat kadhâ wa-kadhâ | a fait ci et ça'),
        ],
        ['Avec elle, tout change ensemble : *hiya*, *allatî*, *faʿalat*. Avec lui : *huwa*, *alladhî*, *faʿala*.', '*Kadhâ wa-kadhâ*, « ci et ça » : très pratique quand on préfère ne pas donner de détails.'],
      ),
    ),
    scene(
      'Comment vas-tu ?',
      'dame28',
      [
        'On frappe. C’est Umm Karîm, avec un gâteau, et un grand sourire pour Maman. Elles ne se connaissent pas. Elles n’ont pas un mot en commun, à part ceux que Maman a révisés dans l’avion.',
        DAME([1, 1], 'Comment vas-tu (à une femme) ?'),
        MAMAN({ ar: 'بِخَيْر', tr: 'bi-khayr' }, 'Bien.'),
        'Puis Maman ne sait plus. Alors elle prend la main d’Umm Karîm et l’emmène à la cuisine. On entend des portes de placard, un éclat de rire, un silence, un autre éclat de rire.',
        'Papa essaie avec Karîm, resté sur le palier.',
        PAPA([1, 0], 'Comment vas-tu (à un homme) ?'),
        '— *Bi-khayr*, dit Karîm. Vous avez de la farine sur le nez.',
        'Une heure plus tard, les deux femmes reviennent. Elles savent tout l’une de l’autre. Personne n’a jamais su comment.',
      ],
      choix(
        'Demande des nouvelles',
        'Une question, deux fins.',
        r('À Maman :', [c([1, 1]), c([1, 0])], 0, '*kayfa ḥâluki ?*', { image: 'mere' }),
        r('À Karîm :', [c([1, 1]), c([1, 0])], 1, '*kayfa ḥâluka ?*', { image: 'garcon' }),
        r('Tout va bien. Tu réponds…', [c({ ar: 'بِخَيْر', tr: 'bi-khayr' }), c({ ar: 'لَا', tr: 'lâ' })], 0, '*bi-khayr*, bien. Mot à mot : « en bien ».'),
      ),
      note(
        'Ton état, quel est-il ?',
        [f([1, 1], 'Comment vas-tu (à une femme) ?', 'كَيْفَ | kayfa | comment', 'حَالُ | ḥâlu | l’état', 'كِ | -ki | de toi, femme')],
        ['*Ḥâl*, c’est l’état, la forme où l’on se trouve. *Kayfa* demande « comment ».', '*Bi-khayr* suffit comme réponse. On ajoute souvent *al-ḥamdu li-llâh*, louange à Allah.'],
        { words: [{ say: { ar: 'كَيْفَ', tr: 'kayfa' }, fr: 'comment' }, { say: { ar: 'بِخَيْر', tr: 'bi-khayr' }, fr: 'bien' }, { say: { ar: 'الْحَمْدُ لِلَّهِ', tr: 'al-ḥamdu li-llâhi' }, fr: 'louange à Allah' }] },
      ),
    ),
    scene(
      'La colonne « elle »',
      'liste28',
      [
        'Midi. La liste de Maman fait deux pages. Du côté *il* : un vase, une échelle, un œuf couvé, un canapé qui vole. Du côté *elle*, elle a écrit plus lentement.',
        'Elle est partie seule chercher la clé. Elle s’est assise à côté de Maḥmûd. Elle est sortie, la nuit, pour rapporter la montre. Elle a noté chaque mot, chaque soir, pour ceux qui n’étaient pas là.',
        'Maman ne dit rien. Elle plie la feuille en quatre et la range dans son sac, au même endroit que les passeports.',
        '— Et le vase ? demande Yûsuf, très bas.',
        '— Quel vase ? dit Maman.',
      ],
      oral(
        'Raconte à ton tour',
        dire('fille', [1, 1], { ar: 'بِخَيْر', tr: 'bi-khayr' }, 'Comment vas-tu ? Bien.'),
        dire('garcon', { ar: 'مَنْ هَذَا ؟ هَذَا وَلَدٌ', tr: 'man hâdhâ ? hâdhâ waladun', from: 0 }, [2], 'Qui est-ce ? C’est lui qui a fait ceci.'),
        dire('mere', { ar: 'مَنْ هَذِهِ ؟ هَذِهِ أُخْتُ الْمُهَنْدِسِ', tr: 'man hâdhihi ? hâdhihi ukhtu l-muhandisi', from: 0 }, [3], 'Qui est-ce ? C’est elle qui a fait telle et telle chose.'),
      ),
    ),
  ],
  words: [
    { place: 'À table', items: [W.famille, W.pere, W.mere, W.pain, W.the] },
    { place: 'Il et elle', items: [W.garcon, W.fille, W.homme] },
    { place: 'Autour', items: [W.porte, W.poule, W.fenetre] },
  ],
  small: [petit({ ar: 'كَيْفَ', tr: 'kayfa' }, 'comment'), petit({ ar: 'بِخَيْر', tr: 'bi-khayr' }, 'bien'), petit({ ar: 'الَّتِي', tr: 'allatî' }, 'qui, celle qui'), petit({ ar: 'هِيَ', tr: 'hiya' }, 'elle'), petit({ ar: 'هُوَ', tr: 'huwa' }, 'lui'), petit({ ar: 'مَرِيض', tr: 'marîḍ' }, 'malade'), petit({ ar: 'عَمَّة', tr: 'ʿamma' }, 'tante paternelle'), petit({ ar: 'خَالَة', tr: 'khâla' }, 'tante maternelle'), petit({ ar: 'أُسْتَاذَة', tr: 'ustâdha' }, 'une professeure')],
  keep: [
    '*Dhahaba*, il est parti ; *dhahabat*, elle est partie.',
    '*Hiya llatî…*, c’est elle qui… ; *huwa lladhî…*, c’est lui qui…',
    '*Kayfa ḥâluka ?* à un homme, *kayfa ḥâluki ?* à une femme.',
    '*As-salâmu ʿalaykum* convient à tout le monde.',
  ],
  writing: {
    copy: [[2], [4, 1], [1, 1]],
    tip: 'Le ت du féminin, dans ذَهَبَتْ, reste ouvert. Le ة rond est réservé aux noms : طَالِبَةٌ. Verbe, t ouvert ; nom, t rond.',
    dictation: [
      ecrit([4, 0], 'Il est parti.'),
      ecrit([4, 1], 'Elle est partie.'),
      ecrit([1, 0], 'Comment vas-tu (à un homme) ?'),
      ecrit([0, 2], 'Que la paix soit sur vous.'),
      ecrit([2], 'C’est lui qui a fait ceci.'),
    ],
  },
  challenge: [
    r('« Elle est partie. »', [c([4, 1]), c([4, 0])], 0, '*dhahabat*, avec le « t ».', { image: 'fille' }),
    r('Écoute. Qui est accusé ?', [W.garcon, W.fille], 1, '*hiya llatî faʿalat* : c’est elle.', { say: [3] }),
    r('Le « t » d’un verbe s’écrit…', [fr('ouvert : ت', { ar: 'ذَهَبَ، ذَهَبَتْ', tr: 'ḏahaba, ḏahabat', from: 1, read: 'dhahabat' }), fr('rond : ة', { ar: 'طَالِبَة', tr: 'ṭâliba' })], 0, 'ذَهَبَتْ, avec un ت ouvert.'),
    r('Tu réponds à *kayfa ḥâluki ?*', [c({ ar: 'بِخَيْر', tr: 'bi-khayr' }), c([0, 2])], 0, '*bi-khayr*, bien.', { image: 'mere' }),
    r('« Il est sorti », c’est *kharaja*. « Elle est sortie » ?', [fr('kharajat', { ar: 'خَرَجَتْ أُخْتِي مِنَ الْبَيْتِ', tr: 'ḫarajat uḫtî mina l-bayti', from: 0, read: 'kharajat ukhtî mina l-bayti' }), fr('kharaja', { ar: 'خَرَجَ', tr: 'kharaja' })], 0, '*kharajat*.', { say: { ar: 'خَرَجَتْ أُخْتِي مِنَ الْبَيْتِ', tr: 'ḫarajat uḫtî mina l-bayti', from: 0, read: 'kharajat ukhtî mina l-bayti' } }),
    r('*Al-bintu … dhahabat* : quel mot pour « qui » ?', [c({ ar: 'الَّتِي', tr: 'allatî' }), c({ ar: 'الَّذِي', tr: 'alladhî' })], 0, '*allatî*, pour une fille.', { image: 'fille' }),
  ],
  verse: {
    decor: 'lutrin',
    title: 'La terre a fait sortir',
    before: 'Le petit « t » que Laylâ vient de découvrir, le Coran s’en sert pour la terre. *Arḍ*, la terre, est un mot féminin. Écoute ce qu’elle fait, le dernier Jour.',
    ar: 'وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا',
    tr: 'wa-akhrajati l-arḍu athqâlahâ',
    fr: 'Et que la terre aura fait sortir ses fardeaux,',
    source: 'Coran, sourate az-Zalzala (99), verset 2',
    recited: '099-002',
    after: '*Akhrajat*, « elle a fait sortir » : tu y retrouves les lettres de *kharaja*, et le « t ». Il prend un petit « i » pour passer à *al-arḍ*. *Athqâlahâ* : ses fardeaux, avec *-hâ*, « à elle ».',
  },
  next: 'L’après-midi, Papa veut voir l’école. Dans la cour, tout le monde sort en même temps, dans tous les sens. « Qui est sorti ? D’où ? » demande-t-il, noyé. Il va falloir être précis.',
  grammar: [
    {
      title: 'Il, elle, au passé',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Il', 'Elle', 'Sens'],
          rows: [
            ['ذَهَبَ (dhahaba)', 'ذَهَبَتْ (dhahabat)', 'partir'],
            ['خَرَجَ (kharaja)', 'خَرَجَتْ (kharajat)', 'sortir'],
            ['جَلَسَ (jalasa)', 'جَلَسَتْ (jalasat)', 's’asseoir'],
            ['فَعَلَ (faʿala)', 'فَعَلَتْ (faʿalat)', 'faire'],
          ],
        },
      ],
    },
    {
      title: 'Oncles et tantes',
      level: 2,
      blocks: [
        { type: 'p', text: 'L’arabe distingue les deux côtés de la famille.' },
        {
          type: 'table',
          head: ['Côté du père', 'Côté de la mère'],
          rows: [
            ['عَمٌّ (ʿamm), oncle', 'خَالٌ (khâl), oncle'],
            ['عَمَّةٌ (ʿamma), tante', 'خَالَةٌ (khâla), tante'],
          ],
        },
      ],
    },
  ],
  terms: [{ ar: 'تَاءُ التَّأْنِيثِ', tr: 'tâʾ at-taʾnîth', fr: 'le t du féminin' }],
} satisfies Story
