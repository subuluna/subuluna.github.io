/** Chapitre 21, « Celui qui est à l'hôpital » : les 14 exemples du cours, un maître sans voix et un remplaçant introuvable. Les numéros sont ceux de `courses/…/21.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { FAYSAL, I, L, SAID, Y, c, choix, ecrit, f, fr, note, petit, r, scene } from './outils'

export default {
  spelled: {"0": ["aṭ-ṭabîbu l-jadîdu fî l-mustashfâ wa-ṭ-ṭabîbu l-qadîmu fî l-mustawṣafi"], "2": ["al-mirwaḥatu l-jadîdatu fî l-ghurfati l-kabîrati"], "3": ["al-lughatu l-ʿarabiyyatu sahlatun"], "4": ["anâ fî l-madrasati th-thânawiyyati"], "5": ["dhahaba r-rajulu l-faqîru ilâ l-wazîri"], "6": ["jalasa ṭ-ṭâlibu l-jadîdu khalfa Ḥâmidin"], "7": ["man hâdhâ l-waladu ṣ-ṣaghîru ?", "huwa bnu l-mudarrisi l-jadîdi"], "9": ["Fayṣalun ṭabîbun shahîrun"], "10": ["li-man hâdhihi s-sayyâratu l-jamîlatu ?"], "11": ["al-kitâbu lladhî ʿalâ l-maktabi li-l-mudarrisi"], "12": ["aṭ-ṭâlibu lladhî kharaja mina l-faṣli l-âna min Indûnîsiyâ"], "13": ["as-sarîru lladhî fî ghurfati Khâlidin maksûrun"]},
  host: 'Laylâ',
  cover: {
    decor: 'sansvoix21',
    text: [
      'Le maître a perdu sa voix. Il ouvre la bouche : rien. Il montre sa gorge, puis le tableau, puis la porte. Un remplaçant doit venir. Il est en retard. Très en retard. Il est même, tu vas le voir, dans une autre école.',
      'Il y a deux médecins à Médine qui soignent les gorges, un nouveau et un ancien. Lequel est où ? Ce chapitre est une chasse à l’homme, et à la chaise, et au livre. On dira chaque fois *celui qui…*, pour ne plus jamais se tromper de personne.',
    ],
    people: [
      { who: 'layla', text: 'parle à la place du maître.' },
      { who: 'yusuf', text: 'cherche le remplaçant au téléphone.' },
      { who: 'ibrahim', text: 'raconte des histoires aux canetons.' },
    ],
    goals: ['accorder partout : *fî l-ghurfati l-kabîrati*', 'désigner une chose : *al-kitâbu lladhî ʿalâ…*', 'comprendre une longue phrase en la coupant en deux'],
  },
  scenes: [
    scene(
      'Allô, monsieur ?',
      'telephone21',
      [
        'Huit heures vingt. Toujours personne. Le cheikh Bilâl décroche le gros téléphone de son bureau, et il met le haut-parleur.',
        Y([8], 'Où est le nouvel enseignant ?'),
        'Une petite voix essoufflée répond, loin, très loin :',
        SAID([4], 'Je suis au lycée.'),
        'Le directeur ferme les yeux. Le lycée est à l’autre bout de la ville. Ici, c’est l’école primaire.',
        '— Et… la classe se passe bien ? demande-t-il.',
        '— Très bien. Mais je les trouve grands. Il y en a un qui a une moustache.',
        'Le maître fait de grands gestes. Il montre son bureau, puis Laylâ, puis la porte, puis sa gorge. Laylâ fronce les sourcils. Elle a compris : c’est elle qui va parler, aujourd’hui.',
      ],
      choix(
        'Le haut-parleur',
        'La ligne est mauvaise, tends l’oreille.',
        r('Qui cherche-t-on ?', [W.professeur, W.medecin], 0, '*al-mudarrisu l-jadîdu*, le nouvel enseignant.', { say: [8] }),
        r('Où est-il ?', [fr('au lycée', { ar: 'مَدْرَسَة ثَانَوِيَّة', tr: 'madrasa ṯânawiyya', from: 0, read: 'madrasa thânawiyya' }), fr('à l’hôpital', { ar: 'مُسْتَشْفًى', tr: 'mustashfâ' })], 0, '*al-madrasati th-thânawiyyati*, le lycée.', { say: [4] }),
        r('Quel mot demande un lieu ?', [c({ ar: 'أَيْنَ', tr: 'ayna' }), c({ ar: 'لِمَاذَا', tr: 'li-mâdhâ' })], 0, '*ayna*, où.'),
      ),
      note(
        'Tout le monde change en même temps',
        [f([4], 'Je suis au lycée.', 'أَنَا | anâ | je (suis)', 'فِي | fî | dans', 'الْمَدْرَسَةِ | l-madrasati | l’école', 'الثَّانَوِيَّةِ | th-thânawiyyati | secondaire')],
        [
          'Après *fî*, le nom finit par *-i*. Celui qui le décrit le suit : *al-madrasat-i th-thânawiyyat-i*.',
          'L’école secondaire, c’est le lycée. Comparée à *al-mudarris-u l-jadîd-u*, la fin a changé, mais toujours par deux.',
        ],
      ),
    ),
    scene(
      'Le nouveau et l’ancien',
      'deux21',
      [
        'Il faut un médecin. Oui, mais lequel ? Dans la rue, tout le monde a un avis. L’épicier lève le doigt et parle très lentement, comme on explique une chose importante :',
        L([0], 'Le médecin nouveau est à l’hôpital, l’ancien est au dispensaire.'),
        '— Le nouveau a une machine qui clignote, dit-il. L’ancien a du miel.',
        'Le maître n’hésite pas une seconde. Il dessine un pot de miel dans la poussière.',
        'Au dispensaire, il y a une seule pièce, une odeur de menthe, et un vieux monsieur en blouse rapiécée. Il fait quarante degrés dehors. Dedans, on respire.',
        I([2], 'Le nouveau ventilateur est dans la grande chambre.'),
        'La grande chambre est aussi la petite. C’est la seule. Mais le ventilateur est vraiment nouveau, et le vieux docteur l’appelle « mon collègue ».',
      ],
      choix(
        'Chez qui ?',
        'Deux médecins, deux adresses.',
        r('Où est le nouveau médecin ?', [W.hopital, W.maison], 0, '*fî l-mustashfâ*, à l’hôpital.', { say: [0] }),
        r('Et l’ancien ?', [fr('au dispensaire', { ar: 'الطَّبِيبُ الْجَدِيدُ فِي الْمُسْتَشْفَى وَالطَّبِيبُ الْقَدِيمُ فِي الْمُسْتَوْصَفِ', tr: 'aṭ-ṭabîbu l-jadîdu fî l-mustašfâ wa-ṭ-ṭabîbu l-qadîmu fî l-mustawṣafi', from: 0, read: 'aṭ-ṭabîbu l-jadîdu fî l-mustashfâ wa-ṭ-ṭabîbu l-qadîmu fî l-mustawṣafi' }), fr('à l’école', { ar: 'مَدْرَسَةٌ', tr: 'madrasatun' })], 0, '*al-qadîmu fî l-mustawṣafi*.', { say: [0] }),
        r('Qu’est-ce qui est nouveau, dans la grande chambre ?', [W.lit, W.ventilateur], 1, '*al-mirwaḥatu l-jadîdatu*, le nouveau ventilateur.', { say: [2] }),
        r('Le ventilateur est un mot féminin. Quel mot pour « nouveau » ?', [c({ ar: 'جَدِيدٌ', tr: 'jadîd' }), c({ ar: 'هَذِهِ جَدِيدَةٌ وَدَرَّاجَةُ أَنَسٍ قَدِيمَةٌ', tr: 'hâdhihi jadîdatun wa darrâjatu Anasin qadîmatun' })], 1, '*jadîdatun*, avec ة.', { image: 'ventilateur' }),
      ),
      note(
        'Deux moitiés, un « et »',
        [
          f([0], 'Le médecin nouveau est à l’hôpital, l’ancien est au dispensaire.', 'الطَّبِيبُ الْجَدِيدُ | aṭ-ṭabîbu l-jadîdu | le nouveau médecin (est)', 'فِي الْمُسْتَشْفَى | fî l-mustashfâ | à l’hôpital', 'وَالطَّبِيبُ الْقَدِيمُ | wa-ṭ-ṭabîbu l-qadîmu | et l’ancien médecin', 'فِي الْمُسْتَوْصَفِ | fî l-mustawṣafi | au dispensaire'),
          f([2], 'Le nouveau ventilateur est dans la grande chambre.', 'الْمِرْوَحَةُ الْجَدِيدَةُ | al-mirwaḥatu l-jadîdatu | le nouveau ventilateur (est)', 'فِي الْغُرْفَةِ | fî l-ghurfati | dans la chambre', 'الْكَبِيرَةِ | l-kabîrati | grande'),
        ],
        ['Une phrase longue, c’est souvent deux petites. Cherche le « et », *wa*, et coupe.', '*Mustashfâ*, tu le sais, ne bouge jamais. *Mustawṣaf*, lui, prend son *-i*.'],
      ),
    ),
    scene(
      'Un grand spécialiste',
      'specialiste21',
      [
        'Le docteur n’est pas seul. Assis sur la table d’examen, le petit Fayṣal porte un stéthoscope qui lui descend jusqu’aux genoux.',
        L([7, 0], 'Qui est ce petit enfant ?'),
        '— Mon assistant, répond le vieux docteur. Il est venu pour un genou, il est resté pour la science.',
        FAYSAL([9], 'Fayṣal est un médecin célèbre.'),
        'Fayṣal écoute le cœur de son père. Il écoute aussi son oreille, son coude, et le ventilateur. Puis il rend son verdict : « Il faut dormir. Et un gâteau. »',
        '— Exact, dit le docteur. Du miel, du silence, et retour demain.',
        'Le maître voudrait répondre. Il ne peut pas. Pour la première fois de sa vie, il perd une discussion contre son fils.',
      ],
      choix(
        'En consultation',
        'Dis trente-trois. En arabe, si tu peux.',
        r('Qui est célèbre, ici ?', [fr('Fayṣal', { ar: 'مَا اسْمُكَ؟ اسْمِي فَيْصَلٌ', tr: 'mâ smuka ? ismî Fayṣalun', from: 1 }), fr('Ḥâmid', { ar: 'مَنْ هَذَا ؟ هَذَا حَامِدٌ. وَمَنْ ذَلِكَ ؟ ذَلِكَ عَلِيٌّ', tr: 'man hâdhâ ? hâdhâ Ḥâmidun. wa man dhâlika ? dhâlika ʿAliyyun', from: 1 })], 0, '*Fayṣalun ṭabîbun shahîrun*.', { say: [9] }),
        r('Quel mot veut dire « célèbre » ?', [c({ ar: 'شَهِيرٌ', tr: 'shahîr' }), c({ ar: 'شَهْرٌ', tr: 'shahrun' })], 0, '*shahîr*. *Shahr*, c’est « un mois ».'),
        r('« Qui est ce petit enfant ? » Quelle réponse va avec ?', [c([7, 1]), c([4])], 0, 'هُوَ ابْنُ الْمُدَرِّسِ الْجَدِيدِ', { say: [7, 0] }),
      ),
      note(
        'Question, réponse',
        [f([7, 1], 'C’est le fils du nouvel enseignant.', 'هُوَ | huwa | c’est', 'ابْنُ | bnu | le fils', 'الْمُدَرِّسِ | l-mudarrisi | de l’enseignant', 'الْجَدِيدِ | l-jadîdi | nouveau')],
        [
          'C’est la réponse que donnerait le livre. Regarde les deux *-i* de la fin : l’enseignant est nouveau, pas le fils.',
          '*Ibn*, après une voyelle, perd son « i » : *huwa bnu*. L’alif reste écrit, il se tait.',
        ],
      ),
    ),
    scene(
      'Le pauvre et le ministre',
      'conte21',
      [
        'Le miel doit infuser. Le docteur baisse la lumière et raconte.',
        SAID([5], 'L’homme pauvre est parti chez le ministre.'),
        '— Il avait marché trois jours. Le ministre lui dit : « Que veux-tu ? De l’or ? » L’homme répond : « Non. Une chaise. Je suis fatigué. » Le ministre n’avait pas de deuxième chaise. Alors il lui donna la sienne, et il resta debout. Et debout, il vit par la fenêtre ce qu’il n’avait jamais vu assis : tous ceux qui attendaient dehors.',
        '— Et après ? demande Ibrâhîm.',
        '— Après, il a fait construire ce dispensaire. Avec beaucoup de chaises.',
        'Yûsuf regarde la sienne. Elle est très vieille. Il y a une petite plaque dessous. Il se penche, mais le docteur sert le miel.',
      ],
      choix(
        'Dans le conte',
        'Écoute la fin des mots.',
        r('Qui est parti chez le ministre ?', [fr('l’homme pauvre', { ar: 'فَقِير', tr: 'faqîr' }), fr('l’homme riche', { ar: 'غَنِيٌّ', tr: 'ghanî' })], 0, '*ar-rajulu l-faqîru*, l’homme pauvre.', { say: [5] }),
        r('Quel mot veut dire « ministre » ?', [c({ ar: 'وَزِير', tr: 'wazîr' }), c({ ar: 'مُدِير', tr: 'mudîr' })], 0, '*wazîr*. Tu connais peut-être le mot français « vizir » : c’est lui.'),
        r('Quel petit mot dit vers qui il va ?', [c({ ar: 'إِلَى', tr: 'ilâ' }), c({ ar: 'مِنْ', tr: 'min' })], 0, '*ilâ l-wazîri*, chez le ministre.'),
      ),
      note(
        'L’action, puis celui qui agit',
        [f([5], 'L’homme pauvre est parti chez le ministre.', 'ذَهَبَ | dhahaba | est parti', 'الرَّجُلُ الْفَقِيرُ | r-rajulu l-faqîru | l’homme pauvre', 'إِلَى الْوَزِيرِ | ilâ l-wazîri | chez le ministre')],
        ['Le qualificatif reste collé à son nom, même au milieu d’une phrase : *ar-rajulu l-faqîru*, puis on continue.'],
        { travel: '*Wazîr* a donné « vizir » en français. Dans les contes, le grand vizir est souvent méchant. Celui-ci fait exception.' },
      ),
    ),
    scene(
      'Celui qui, celui que, celui dont',
      'retour21',
      [
        'Vendredi. La voix du maître est revenue, un peu rouillée, avec un goût de miel. Tout le monde attend ses premiers mots. Il boit une gorgée, et il dit :',
        SAID([3], 'La langue arabe est facile.'),
        'Ils applaudissent. Puis un jeune homme passe la tête par la porte. Il a une cravate de travers et des chaussures pleines de poussière. C’est le remplaçant. Il a trouvé.',
        Y([12], 'L’étudiant qui est sorti de la classe maintenant est d’Indonésie.'),
        '— Il n’est pas sorti, il arrive ! dit Laylâ.',
        '— Il est ressorti. Il s’est trompé, il est entré dans le placard.',
        'Sur le bureau, à côté du pot de miel vide, il a oublié quelque chose.',
        L([11], 'Le livre qui est sur le bureau est à l’enseignant.'),
        'C’est un guide des rues de Médine. Il est neuf. Il n’a jamais été ouvert.',
      ],
      choix(
        'Coupe à « alladhî »',
        'Avant : quoi ? Après : lequel ?',
        r('Quel livre est à l’enseignant ?', [fr('celui sur le bureau', { ar: 'مَكْتَبٌ', tr: 'maktabun' }), fr('celui dans le sac', { ar: 'حَقِيبَة', tr: 'ḥaqîba' })], 0, '*alladhî ʿalâ l-maktabi*, celui qui est sur le bureau.', { say: [11] }),
        r('Quel lit est cassé ?', [fr('celui de Khâlid', { ar: 'لِمَنْ هَذِهِ ؟ هَذِهِ لِخَالِدٍ', tr: 'liman hâdhihi ? hâdhihi li-Khâlidin', from: 1 }), fr('celui de Muḥammad', { ar: 'مُحَمَّدٌ', tr: 'muḥammadun' })], 0, '*alladhî fî ghurfati Khâlidin*, celui dans la chambre de Khâlid.', { say: [13] }),
        r('Le nouvel élève s’est assis derrière quelqu’un. Qui ?', [fr('Ḥâmid', { ar: 'مَنْ هَذَا ؟ هَذَا حَامِدٌ. وَمَنْ ذَلِكَ ؟ ذَلِكَ عَلِيٌّ', tr: 'man hâdhâ ? hâdhâ Ḥâmidun. wa man dhâlika ? dhâlika ʿAliyyun', from: 1 }), fr('ʿAbbâs', { ar: 'مَنْ أَنْتَ يَا وَلَدُ ؟ أَنَا ابْنُ عَبَّاسٍ', tr: 'man anta yâ waladu ? anâ bnu ʿabbâsin', from: 1 })], 0, '*khalfa Ḥâmidin*, derrière Ḥâmid.', { say: [6] }),
        r('Tu vois une belle voiture devant l’école.', [c([10]), c([1])], 0, 'لِمَنْ هَذِهِ السَّيَّارَةُ الْجَمِيلَةُ ؟', { image: 'voiture' }),
        r('Où est le stylo cassé ?', [W.bureau, W.lit], 0, '*ʿalâ l-maktabi*, sur le bureau.', { say: [1] }),
      ),
      note(
        'Le livre qui est sur le bureau',
        [
          f([11], 'Le livre qui est sur le bureau est à l’enseignant.', 'الْكِتَابُ | al-kitâbu | le livre', 'الَّذِي عَلَى الْمَكْتَبِ | lladhî ʿalâ l-maktabi | qui est sur le bureau', 'لِلْمُدَرِّسِ | li-l-mudarrisi | est à l’enseignant'),
          f([13], 'Le lit qui est dans la chambre de Khâlid est cassé.', 'السَّرِيرُ | as-sarîru | le lit', 'الَّذِي فِي غُرْفَةِ خَالِدٍ | lladhî fî ghurfati Khâlidin | qui est dans la chambre de Khâlid', 'مَكْسُورٌ | maksûrun | est cassé'),
        ],
        ['Entre *alladhî* et la nouvelle, tu peux mettre tout ce que tu veux. Cache ce morceau avec ton doigt : *al-kitâbu… li-l-mudarrisi*. La phrase tient debout toute seule.'],
      ),
    ),
  ],
  words: [
    { place: 'En classe', items: [W.professeur, W.livre, W.bureau, W.stylo] },
    { place: 'Au dispensaire', items: [W.medecin, W.hopital, W.ventilateur, W.lit, W.miel] },
    { place: 'Dehors', items: [W.voiture, W.maison, W.homme] },
  ],
  small: [petit({ ar: 'الْآنَ', tr: 'al-âna' }, 'maintenant'), petit({ ar: 'هُنَاكَ', tr: 'hunâka' }, 'là-bas'), petit({ ar: 'خَلْفَ', tr: 'khalfa' }, 'derrière'), petit({ ar: 'شَهِيرٌ', tr: 'shahîr' }, 'célèbre'), petit({ ar: 'وَزِير', tr: 'wazîr' }, 'un ministre'), petit({ ar: 'قَدِيم', tr: 'qadîm' }, 'ancien'), petit({ ar: 'جَدِيدٌ', tr: 'jadîd' }, 'nouveau'), petit({ ar: 'ذَهَبَ', tr: 'dhahaba' }, 'il est parti'), petit({ ar: 'جَلَسَ', tr: 'jalasa' }, 'il s’est assis')],
  keep: [
    'Le qualificatif suit son nom partout : *-u* avec *-u*, *-i* avec *-i*, *al-* avec *al-*, ة avec ة.',
    '*Al-kitâbu lladhî ʿalâ l-maktabi* : le livre qui est sur le bureau.',
    'Une phrase longue se coupe à *wa* ou à *alladhî*.',
    '*Mustashfâ*, l’hôpital ; *mustawṣaf*, le dispensaire.',
  ],
  writing: {
    copy: [[3], [9], [11]],
    tip: 'Dans لِلْمُدَرِّسِ, « à l’enseignant », l’alif de *al-* a disparu : *li-* et *al-* se collent en *lil-*. Deux ل de suite, donc, et pas un alif de plus.',
    dictation: [
      ecrit([4], 'Je suis au lycée.'),
      ecrit([3], 'La langue arabe est facile.'),
      ecrit([1], 'Le stylo cassé est sur le bureau.'),
      ecrit([9], 'Fayṣal est un médecin célèbre.'),
      ecrit([5], 'L’homme pauvre est parti chez le ministre.'),
    ],
  },
  challenge: [
    r('« Dans la grande chambre » : comment finit « grande » ?', [fr('comme « chambre »', { ar: 'غُرْفَة', tr: 'ghurfa' }), fr('toujours pareil', { ar: 'كَبِير', tr: 'kabîr' })], 0, '*fî l-ghurfati l-kabîrati* : *-ati* avec *-ati*.', { say: [2] }),
    r('Lis. D’où vient cet étudiant ?', [fr('d’Indonésie', { ar: 'الطَّالِبُ الَّذِي خَرَجَ مِنَ الْفَصْلِ الْآنَ مِنْ إِنْدُونِيسِيَا', tr: 'aṭ-ṭâlibu llaḏî ḫaraja mina l-faṣli l-âna min Indûnîsiyâ', from: 0, read: 'aṭ-ṭâlibu lladhî kharaja mina l-faṣli l-âna min Indûnîsiyâ' }), fr('du Japon', { ar: 'الْيَابَان', tr: 'al-yâbân' })], 0, '*min Indûnîsiyâ*.', { say: [12] }),
    r('Quel médecin est au dispensaire ?', [fr('l’ancien', { ar: 'قَدِيم', tr: 'qadîm' }), fr('le nouveau', { ar: 'جَدِيدٌ', tr: 'jadîd' })], 0, '*aṭ-ṭabîbu l-qadîmu*.', { say: [0] }),
    r('Une seule phrase parle d’un livre.', [c([13]), c([11]), c([9])], 1, 'الْكِتَابُ الَّذِي عَلَى الْمَكْتَبِ لِلْمُدَرِّسِ', { image: 'livre' }),
    r('Le professeur n’est pas là. Que demandes-tu ?', [c([8]), c([10])], 0, '*ayna l-mudarrisu l-jadîdu ?*', { image: 'professeur' }),
    r('Quel mot français vient de *wazîr* ?', [fr('vizir', { ar: 'وَزِير', tr: 'wazîr' }), fr('voisin', { ar: 'زَمِيل', tr: 'zamîl' })], 0, '*wazîr*, ministre, a donné « vizir ».'),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Ô âme apaisée',
    before: 'Un nom et son compagnon, tous les deux avec *al-*, tous les deux au féminin, tous les deux avec la même fin. Voici le verset qui les appelle.',
    ar: 'يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ',
    tr: 'yâ ayyatuhâ n-nafsu l-muṭmaʾinnatu',
    fr: 'Ô toi, âme apaisée !',
    source: 'Coran, sourate al-Fajr (89), verset 27',
    recited: '089-027',
    after: '*Yâ* sert à appeler. *An-nafsu*, l’âme : pas de ة visible, et pourtant le mot est féminin. La preuve est juste derrière, dans *al-muṭmaʾinnatu*. Le récitant s’arrête : on entend *al-muṭmaʾinnah*.',
  },
  next: 'Samedi, une enveloppe épaisse, avec trois timbres français. Papa a écrit une page. Maman a ajouté une ligne au bas : « Trouvez-nous une maison. Nous arrivons. »',
  grammar: [
    {
      title: 'Les quatre accords',
      level: 2,
      blocks: [
        { type: 'p', text: 'Le qualificatif copie le nom sur quatre points.' },
        {
          type: 'table',
          head: ['Il copie…', 'Exemple'],
          rows: [
            ['le genre', 'الْمِرْوَحَةُ الْجَدِيدَةُ (al-mirwaḥatu l-jadîdatu)'],
            ['al- ou pas al-', 'الْقَلَمُ الْمَكْسُورُ (al-qalamu l-maksûru)'],
            ['la voyelle de la fin', 'فِي الْغُرْفَةِ الْكَبِيرَةِ (fî l-ghurfati l-kabîrati)'],
            ['un seul ou plusieurs', 'à partir du chapitre 31'],
          ],
        },
      ],
    },
    {
      title: 'Alladhî, allatî',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Pour…', 'On dit', 'Exemple'],
          rows: [
            ['un homme, une chose masculine', 'الَّذِي (alladhî)', 'الْكِتَابُ الَّذِي عَلَى الْمَكْتَبِ (al-kitâbu lladhî ʿalâ l-maktabi)'],
            ['une femme, une chose féminine', 'الَّتِي (allatî)', 'السَّاعَةُ الَّتِي عَلَى الْمَكْتَبِ (as-sâʿatu llatî ʿalâ l-maktabi)'],
          ],
        },
      ],
    },
  ],
  terms: [
    { ar: 'الِاسْمُ الْمَوْصُولُ', tr: 'al-ism al-mawṣûl', fr: 'le mot qui relie : celui qui, celle qui' },
  ],
} satisfies Story
