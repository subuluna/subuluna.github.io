/** Chapitre 6, « Où est la montre ? » : les 18 exemples du cours, une matinée à chercher. Les numéros sont ceux de `courses/…/06.json`. */
import type { Glyph } from '../../adventures'
import type { Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })
const abbas = (say: Say, fr: string): Line => ({ who: 'abbas', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const OU = seul('أَيْنَ', 'ayna')
const QUOI = seul('مَاذَا', 'mâdhâ')
const IL = seul('هُوَ', 'huwa')
const ELLE = seul('هِيَ', 'hiya')
const DANS = seul('فِي', 'fî')
const SUR = seul('عَلَى', 'ʿalâ')
const DE = seul('مِنْ', 'min')
const VERS = seul('إِلَى', 'ilâ')
const LA_MAISON = seul('الْبَيْتُ', 'al-baytu')
const DANS_LA_MAISON = seul('فِي الْبَيْتِ', 'fi l-bayti')

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })

const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const CHAMBRE = mot('chambre', 'غُرْفَة', 'ghurfa', 'une chambre')
const BAIN = mot('salleDeBain', 'حَمَّام', 'ḥammâm', 'une salle de bain')
const CUISINE = mot('cuisine', 'مَطْبَخ', 'maṭbakh', 'une cuisine')
const LIT = mot('lit', 'سَرِيرٌ', 'sarîrun', 'un lit')
const BUREAU = mot('bureau', 'مَكْتَبٌ', 'maktabun', 'un bureau')
const MONTRE = mot('montre', 'سَاعَةٌ', 'sâʿatun', 'une montre')
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const STYLO = mot('stylo', 'قَلَمٌ', 'qalamun', 'un stylo')
const FEUILLE = mot('papier', 'الْوَرَقُ', 'al-waraqu', 'la feuille, le papier', [13, 0])
const UNIVERSITE = mot('universite', 'جَامِعَة', 'jâmiʿa', 'une université')
const CLASSE = mot('classe', 'فَصْلٌ', 'faṣlun', 'une classe')
const MOSQUEE = mot('mosquee', 'مَسْجِدٌ', 'masjidun', 'une mosquée')
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')
const BOUTIQUE = mot('boutique', 'الدُّكَّانُ', 'ad-dukkânu', 'la boutique', [10, 1])
const CIEL = mot('ciel', 'السَّمَاءُ', 'as-samâʾu', 'le ciel')
const MARCHAND = mot('commercant', 'تَاجِرٌ', 'tâjirun', 'un commerçant')
const HOMME = mot('homme', 'رَجُلٌ', 'rajulun', 'un homme')
const PROFESSEUR = mot('professeur', 'مُدَرِّسٌ', 'mudarrisun', 'un professeur')

export default {
  host: 'Laylâ',
  cover: {
    decor: 'disparue',
    text: [
      'ʿAbbâs voulait seulement connaître l’heure. Yûsuf a remonté sa manche, puis l’autre. Rien. Sa montre a disparu.',
      'Hier soir, il l’avait encore. Ce matin, il ne sait plus. Commence alors une fouille complète : la rue, la ville, la maison, pièce par pièce. Il ne manque qu’une chose pour bien chercher : savoir demander « où ? ».',
    ],
    people: [
      { who: 'yusuf', text: 'jure qu’il a déjà regardé partout.' },
      { who: 'layla', text: 'dessine un plan pour ne rien oublier.' },
      { who: 'ibrahim', text: 'pose des questions à toute la maison.' },
    ],
    goals: ['demander où est quelqu’un ou quelque chose', 'répondre : dans la chambre, sur le bureau', 'choisir entre « il » et « elle »'],
  },

  scenes: [
    {
      title: 'L’heure de ʿAbbâs',
      decor: 'seuil',
      text: [
        '— Alors, quelle heure est-il ? répète ʿAbbâs, qui s’est penché pour remettre un rouleau de tissu à sa place.',
        'Un livreur passe la tête par la porte. Il voit le comptoir, la balance, le coq. Personne d’autre. Il se tourne vers Ibrâhîm.',
        ibrahim([10, 0], 'Où est le commerçant ?'),
        'Ibrâhîm n’a fait que répéter la question du livreur, un peu plus fort. Une voix sort de sous le comptoir.',
        abbas([10, 1], 'Il est dans le magasin.'),
        '— Il parle de lui comme d’un autre ! rit Laylâ.',
        'Le livreur parti, ʿAbbâs revient à son idée. Pas de montre ? Tant pis. Il sort sur le trottoir et lève un doigt. Le soleil est déjà haut. En face, toute pâle, une moitié de lune ne s’est pas encore couchée.',
        abbas([16], 'Le soleil et la lune sont dans le ciel.'),
        '— Donc il est à peu près dix heures. Mon grand-père n’a jamais eu besoin d’autre chose.',
        'Yûsuf, lui, a besoin de sa montre. C’est Jaddî qui la lui a offerte avant le départ.',
      ],
      note: {
        title: 'Demander « où ? »',
        formulas: [
          {
            parts: [
              { ar: 'أَيْنَ', tr: 'ayna', fr: 'où (est)' },
              { ar: 'التَّاجِرُ', tr: 't-tâjiru', fr: 'le commerçant' },
            ],
            result: { say: [10, 0], fr: 'Où est le commerçant ?' },
          },
        ],
        words: [
          { say: OU, fr: 'où' },
          { say: IL, fr: 'il, lui' },
          { say: DANS, fr: 'dans' },
        ],
        points: [
          'Un seul mot, *ayna*, puis ce que tu cherches. Pas de verbe « être », comme d’habitude.',
          'Pour répondre, inutile de répéter le nom : *huwa*, « il », suffit.',
          'Après *ayna*, le « a » de *al-* disparaît. Et devant une lettre solaire, le « l » se tait aussi : *ayna t-tâjiru*.',
        ],
        mouth: '*ayna* commence comme « aïe ». Dis « aï », puis *na*, sans t’arrêter entre les deux.',
      },
      practice: {
        kind: 'choix',
        title: 'Qui, et où ?',
        intro: 'Lis la phrase à voix haute, puis touche la bonne image.',
        rounds: [
          { ask: 'Qui cherche-t-on ?', say: [10, 0], choices: [HOMME, MARCHAND, PROFESSEUR], answer: 1, explain: '*at-tâjiru*, le commerçant.' },
          { ask: 'Où est-il ?', say: [10, 1], choices: [MOSQUEE, MAISON, BOUTIQUE], answer: 2, explain: '*fi d-dukkâni*, dans le magasin.' },
          { ask: 'Et ces deux-là, où sont-ils ?', say: [16], choices: [CIEL, BOUTIQUE, MAISON], answer: 0, explain: '*fi s-samâʾi*, dans le ciel.' },
          { ask: 'Une autre question. Qui cherche-t-on ?', say: [14, 0], choices: [MARCHAND, HOMME, PROFESSEUR], answer: 2, explain: '*al-mudarrisu*, le professeur.' },
          { ask: 'Tu as perdu quelque chose. Par quel mot commence ta question ?', choices: [{ say: IL }, { say: OU }, { say: DANS }], answer: 1, hint: '*huwa*, c’est « il ». *fî*, c’est « dans ».', explain: '*ayna*, où.' },
        ],
      },
    },

    {
      title: 'Le plan de Laylâ',
      decor: 'plan',
      text: [
        'Laylâ s’assoit sur une marche, prend une feuille et dessine la ville. « Méthode », dit-elle. Une montre ne marche pas toute seule. Quelqu’un l’a peut-être ramassée. Où est tout le monde, ce matin ?',
        'Aḥmad, d’abord. Il est reparti avec son pot de miel.',
        ibrahim([8], 'L’étudiant est à l’université.'),
        '— Avec son rhume ?',
        '— Il a un examen. Le miel aussi, du coup.',
        'Laylâ dessine un petit Aḥmad qui éternue. Et l’homme à la livraison ? Yûsuf l’a vu laisser son carton au pied du minaret et entrer.',
        yusuf([9], 'L’homme est dans la mosquée.'),
        'Reste l’école. L’année commence demain, mais une fenêtre est déjà ouverte.',
        layla([17], 'Qui est dans la classe ?'),
        'Elle ne voit qu’une ombre, debout, qui aligne des chaises sans jamais s’asseoir. Ibrâhîm l’a reconnue tout de suite.',
        ibrahim([14], 'Où est le professeur ? Il est dans la classe.'),
        '— Personne n’est passé chez nous, conclut Laylâ. Donc la montre n’a pas quitté la maison.',
      ],
      note: {
        title: 'Dans : la fin change',
        formulas: [
          {
            parts: [
              { ar: 'فِي', tr: 'fî', fr: 'dans' },
              { ar: 'الْبَيْتُ', tr: 'al-baytu', fr: 'la maison' },
            ],
            result: { say: DANS_LA_MAISON, fr: 'dans la maison' },
          },
        ],
        points: [
          'Seul, le mot finit par *-u* : *al-baytu*. Après *fî*, il finit par *-i* : *fi l-bayti*.',
          'C’est vrai pour tous les mots de ce chapitre. Même si la voyelle n’est pas écrite, tu peux la deviner.',
          'Devant *al-*, le « i » long de *fî* devient court, et les deux mots se collent : *fi l-bayti*.',
          '*Man*, « qui ? », tu le connais déjà : *man fi l-faṣli ?*',
        ],
        travel: '*Madrasa*, l’école, a voyagé jusqu’en français : une médersa.',
      },
      practice: {
        kind: 'choix',
        title: 'Place-les sur le plan',
        intro: 'Regarde le lieu ou lis la question, puis choisis.',
        rounds: [
          { ask: 'Qui est ici ?', image: 'universite', choices: [{ say: [9] }, { say: [8] }], answer: 1, hint: 'Cherche *jâmiʿa*, l’université.', explain: 'L’étudiant est à l’université : الطَّالِبُ فِي الْجَامِعَةِ' },
          { ask: 'Et ici ?', image: 'mosquee', choices: [{ say: [9] }, { say: [10, 1] }], answer: 0, hint: 'Cherche *masjid*, la mosquée.', explain: 'L’homme est dans la mosquée : الرَّجُلُ فِي الْمَسْجِدِ' },
          { ask: 'De quel endroit parle-t-on ?', say: [17], choices: [UNIVERSITE, MOSQUEE, CLASSE], answer: 2, explain: '*man fi l-faṣli ?* Qui est dans la classe ?' },
          { ask: 'Il pleut. Tu dis au chat où aller : « dans la maison ».', choices: [{ say: LA_MAISON }, { say: DANS_LA_MAISON }], answer: 1, hint: 'Cherche فِي, « dans ».', explain: '*fi l-bayti* : après *fî*, la fin devient *-i*.' },
          { ask: 'Tu montres la maison du doigt. Aucun petit mot devant.', choices: [{ say: LA_MAISON }, { say: DANS_LA_MAISON }], answer: 0, hint: 'Sans « dans », la fin reste *-u*.', explain: '*al-baytu*, la maison.' },
        ],
      },
    },

    {
      title: 'De pièce en pièce',
      decor: 'pieces',
      text: [
        'À la maison, il y a des chaussures plein l’entrée. Pendant les courses, tante Âmina est arrivée avec ses trois enfants : Muḥammad, Yâsir, et Zaynab, quatre ans. Trois paires d’yeux de plus. Laylâ sort son plan.',
        layla([0, 0], 'Où est Muḥammad ?'),
        ibrahim([0, 1], 'Il est dans la chambre.'),
        'Il se relève, les genoux pleins de poussière. Il a regardé sous le lit, derrière le rideau et dans les chaussures. Pas de montre.',
        layla([1, 0], 'Et où est Yâsir ?'),
        ibrahim([1, 1], 'Il est dans la salle de bain.'),
        'Yâsir ouvre la porte avec du dentifrice jusqu’aux oreilles. Il secoue la tête. Pas de montre.',
        layla([2, 0], 'Et où est Âmina ?'),
        ibrahim([2, 1], 'Elle est dans la cuisine.'),
        '*Hiya*, note Laylâ. Pour une femme, *huwa* devient *hiya*. Yûsuf, qui n’écoutait pas, ouvre déjà la mauvaise porte.',
        yusuf([5, 0], 'Âmina est-elle dans la chambre ?'),
        layla([5, 1, 2], 'Non, elle est dans la cuisine.'),
        yusuf([6, 0], 'Qui est dans la chambre ?'),
        layla([6, 1], 'Muḥammad est dans la chambre.'),
        'Dans la cuisine, tante Âmina soulève un couvercle, puis un autre. Ça sent très bon. Mais aucune montre ne cuit avec le riz.',
      ],
      note: {
        title: 'Il ou elle',
        words: [
          { say: IL, fr: 'il, lui' },
          { say: ELLE, fr: 'elle' },
        ],
        points: [
          '*Huwa* pour Muḥammad et Yâsir, *hiya* pour Âmina.',
          'Le prénom aussi a sa petite fin. Beaucoup de prénoms d’hommes finissent par *-un* : *Muḥammadun*, *Yâsirun*. Ceux des femmes, par *-u* : *Âminatu*, *Zaynabu*.',
          'Quand on appelle quelqu’un, cette fin tombe : on crie « Muḥammad ! », pas « Muḥammadun ! ».',
        ],
        mouth: 'dans *ḥammâm*, le *ḥ* est un souffle, comme sur une vitre qu’on veut embuer. Puis reste un instant sur le double « m ».',
        travel: '*ḥammâm* se dit pareil en français : le hammam.',
      },
      practice: {
        kind: 'choix',
        title: 'Ouvre la bonne porte',
        intro: 'Lis la réponse et touche la pièce.',
        rounds: [
          { ask: 'Où est Muḥammad ?', say: [0, 1], choices: [CUISINE, CHAMBRE, BAIN], answer: 1, explain: '*fi l-ghurfati*, dans la chambre.' },
          { ask: 'Où est Âmina ?', say: [2, 1], choices: [CUISINE, BAIN, CHAMBRE], answer: 0, explain: '*fi l-maṭbakhi*, dans la cuisine.' },
          { ask: 'Où est Yâsir ?', say: [1, 1], choices: [CHAMBRE, CUISINE, BAIN], answer: 2, explain: '*fi l-ḥammâmi*, dans la salle de bain.' },
          { ask: 'Tu parles de Zaynab. « Il » ou « elle » ?', choices: [{ say: IL }, { say: ELLE }], answer: 1, explain: '*hiya*, elle.' },
          { ask: 'Réponds à Yûsuf.', say: [5, 0], choices: [{ say: [5, 1, 2] }, { say: [0, 1] }], answer: 0, hint: 'On te parle d’une femme : cherche هِيَ.', explain: 'Non, elle est dans la cuisine : لَا، هِيَ فِي الْمَطْبَخِ' },
        ],
      },
    },

    {
      title: 'Sur le bureau',
      decor: 'cabinet',
      text: [
        'Reste le bureau du docteur Ḥâmid. Hier soir, Yûsuf y a posé ses affaires. Il commence par son livre.',
        yusuf([3], 'Où est le livre ? Il est sur le bureau.'),
        'Un bon début. Il soulève le livre : rien dessous. À côté, il reconnaît le vieux stylo rayé de ʿAbbâs, qu’il a posé là en rentrant.',
        yusuf([11], 'Le stylo est sur le bureau.'),
        'Et la montre ? Ni devant, ni derrière. Laylâ veut rayer la pièce sur son plan. Elle fouille sa poche, puis l’autre.',
        layla([13, 0], 'Où est la feuille ?'),
        'Ibrâhîm soupire. À force de chercher, ils vont perdre toute la maison.',
        ibrahim([13, 1], 'Elle est sur le bureau.'),
        'Elle est sous le nez de Laylâ. Il ne manque plus que Yâsir, qui devait tenir la lampe. Lui aussi a disparu.',
        layla([15, 0], 'Où est Yâsir ?'),
        ibrahim([15, 1], 'Il est aux toilettes.'),
        '— Celui-là, au moins, on sait où le trouver.',
      ],
      note: {
        title: 'Sur, et quelques autres',
        words: [
          { say: SUR, fr: 'sur' },
          { say: DANS, fr: 'dans' },
          { say: DE, fr: 'de, depuis' },
          { say: VERS, fr: 'vers, à' },
        ],
        points: [
          '*ʿAlâ* fait comme *fî* : le mot qui suit finit par *-i*. *Al-maktabu*, mais *ʿala l-maktabi*.',
          '*Min* et *ilâ* suivent la même règle. Ils te serviront au prochain chapitre.',
          'En français, on dit « la feuille ». En arabe, *al-waraq* est masculin : on répond *huwa*. Ne traduis pas « elle » trop vite.',
        ],
        mouth: '*ʿalâ* commence par le *ʿayn*. Serre doucement le milieu de la gorge, puis laisse partir le « a ».',
      },
      practice: {
        kind: 'choix',
        title: 'Qu’y a-t-il sur le bureau ?',
        intro: 'Lis, puis touche. Attention : on ne demande pas toujours la même chose.',
        rounds: [
          { ask: 'Que trouve-t-on sur le bureau ?', say: [11], choices: [LIVRE, STYLO, MONTRE], answer: 1, explain: '*al-qalamu*, le stylo.' },
          { ask: 'Que cherche-t-on ?', say: [3, 0], choices: [LIVRE, LIT, STYLO], answer: 0, explain: '*ayna l-kitâbu ?* Où est le livre ?' },
          { ask: 'Et cette fois ?', say: [13, 0], choices: [MONTRE, STYLO, FEUILLE], answer: 2, explain: '*ayna l-waraqu ?* Où est la feuille ?' },
          { ask: 'Où est-elle ?', say: [13, 1], choices: [LIT, BUREAU, CUISINE], answer: 1, explain: '*ʿala l-maktabi*, sur le bureau.' },
          { ask: 'Le chat dort au-dessus de l’armoire. Quel petit mot te faut-il ?', image: 'chat', choices: [{ say: DANS }, { say: SUR }, { say: DE }], answer: 1, hint: '*fî*, c’est « dans ». *min*, c’est « de ».', explain: '*ʿalâ*, sur.' },
        ],
      },
    },

    {
      title: 'Chut !',
      decor: 'dodo',
      text: [
        'Toutes les pièces sont rayées. Il est midi passé, sans doute. Laylâ relit ses notes et compte sur ses doigts : Muḥammad, Yâsir, tante Âmina… Il manque quelqu’un.',
        layla([12, 0], 'Où est Zaynab ?'),
        ibrahim([12, 1], 'Elle est dans la chambre.'),
        'Zaynab monte la garde, bien droite, devant le lit de Yûsuf. Elle pose un doigt sur sa bouche. Chut !',
        '— On a déjà cherché ici, murmure Yûsuf. Muḥammad a regardé *sous* le lit.',
        'Laylâ s’arrête net. Sous le lit. Pas *sur* le lit.',
        layla([7, 0], 'Qu’est-ce qui est sur le lit ?'),
        'Au milieu de l’oreiller, un mouchoir plié fait une toute petite couverture. Ibrâhîm en soulève un coin. Tic, tac, tic, tac.',
        ibrahim([7, 1], 'La montre est sur le lit.'),
        'Zaynab l’a trouvée ce matin au bord du lavabo. Elle courait sans s’arrêter, la pauvre. Alors elle l’a couchée.',
        'Du fond de la cuisine, tante Âmina demande si on a retrouvé la montre. Yûsuf l’attache à son poignet, et répond le plus doucement possible, par égard pour Zaynab.',
        yusuf([4, 1], 'Elle est sur le lit.'),
      ],
      practice: {
        kind: 'oral',
        title: 'À toi de répondre',
        intro: 'On te pose une question. Réponds à voix haute par une phrase entière, puis écoute la réponse de l’histoire.',
        cards: [
          { image: 'montre', question: [4, 0], reply: [4, 1], fr: 'Et où est la montre ? Elle est sur le lit.' },
          { image: 'livre', question: [3, 0], reply: [3, 1], fr: 'Où est le livre ? Il est sur le bureau.' },
          { image: 'cuisine', question: [2, 0], reply: [2, 1], fr: 'Et où est Âmina ? Elle est dans la cuisine.' },
          { image: 'commercant', question: [10, 0], reply: [10, 1], fr: 'Où est le commerçant ? Il est dans le magasin.' },
          { image: 'chambre', question: [6, 0], reply: [6, 1], fr: 'Qui est dans la chambre ? Muḥammad est dans la chambre.' },
          { image: 'lit', question: [7, 0], reply: [7, 1], fr: 'Qu’est-ce qui est sur le lit ? La montre est sur le lit.' },
        ],
      },
    },
  ],

  words: [
    { place: 'Dans la maison', items: [MAISON, CHAMBRE, BAIN, CUISINE, LIT, BUREAU] },
    { place: 'Ce qu’on cherche', items: [MONTRE, LIVRE, STYLO, FEUILLE] },
    { place: 'Sur le plan de Laylâ', items: [UNIVERSITE, mot('ecole', 'مَدْرَسَةٌ', 'madrasatun', 'une école'), CLASSE, MOSQUEE, BOUTIQUE, CIEL] },
    { place: 'Les gens', items: [MARCHAND, HOMME, PROFESSEUR] },
  ],

  small: [
    petit(OU, 'où'),
    petit(QUOI, 'qu’est-ce que, quoi'),
    petit(IL, 'il, lui'),
    petit(ELLE, 'elle'),
    petit(DANS, 'dans'),
    petit(SUR, 'sur'),
    petit(DE, 'de, depuis'),
    petit(VERS, 'vers, à'),
  ],

  keep: [
    '*Ayna* demande « où ? ». On répond par *huwa*, « il », ou *hiya*, « elle ».',
    'Après *fî* et *ʿalâ*, le nom finit par *-i* : *fi l-bayti*, *ʿala l-maktabi*.',
    'Une montre est féminine, comme en français. Une feuille est masculine : *huwa*.',
    'Trois questions pour chercher : *ayna*, où ; *man*, qui ; *mâdhâ*, quoi.',
  ],

  writing: {
    copy: [[11], [9], [16]],
    tip: 'Dans عَلَى, la dernière lettre ressemble à un *yâʾ* sans points. C’est un *alif* déguisé : il se lit « â ». Dans فِي, le *yâʾ* se lit bien « î ».',
    dictation: [
      { say: [11], fr: 'Le stylo est sur le bureau.' },
      { say: [9], fr: 'L’homme est dans la mosquée.' },
      { say: [8], fr: 'L’étudiant est à l’université.' },
      { say: [16], fr: 'Le soleil et la lune sont dans le ciel.' },
      { say: [17], fr: 'Qui est dans la classe ?' },
    ],
  },

  challenge: [
    { ask: 'Tante Âmina demande où est la montre. Que réponds-tu ?', image: 'montre', choices: [{ say: [3, 1] }, { say: [4, 1] }, { say: [2, 1] }], answer: 1, hint: 'La montre est féminine, et elle est sur le lit.', explain: 'Elle est sur le lit : هِيَ عَلَى السَّرِيرِ' },
    { ask: 'Quelle phrase veut dire « dans la maison » ?', choices: [{ say: LA_MAISON }, { say: DANS_LA_MAISON }], answer: 1, explain: '*fi l-bayti* : après *fî*, la fin devient *-i*.' },
    { ask: 'Tu entends du bruit dans la chambre. Que demandes-tu ?', image: 'chambre', choices: [{ say: [6, 0] }, { say: [13, 0] }, { say: [10, 0] }], answer: 0, hint: 'Cherche مَنْ, « qui ».', explain: 'Qui est dans la chambre ? مَنْ فِي الْغُرْفَةِ ؟' },
    { ask: 'Il y a quelque chose sous le mouchoir. Que demandes-tu ?', choices: [{ say: OU }, { say: ELLE }, { say: QUOI }], answer: 2, explain: '*mâdhâ*, qu’est-ce que ?' },
    { ask: 'ʿAbbâs lève un doigt. Que dit-il ?', image: 'ciel', choices: [{ say: [16] }, { say: [9] }, { say: [11] }], answer: 0, explain: 'Le soleil et la lune sont dans le ciel : الشَّمْسُ وَالْقَمَرُ فِي السَّمَاءِ' },
    { ask: 'Lis la réponse. De qui peut-on parler ?', say: [12, 1], choices: [{ label: 'de Muḥammad', say: seul('مُحَمَّدٌ', 'muḥammadun') }, { label: 'de Laylâ', say: seul('لَيْلَى', 'laylâ') }], answer: 1, hint: 'La phrase commence par هِيَ.', explain: '*hiya*, c’est « elle ».' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Dans un jardin',
    before: 'Toute la journée, il a fallu dire où sont les gens. Voici trois mots du Coran qui commencent comme les réponses d’Ibrâhîm. Ils parlent des bienheureux, au Paradis.',
    ar: 'فِي جَنَّةٍ عَالِيَةٍ',
    tr: 'fî jannatin ʿâliyatin',
    fr: 'Dans un jardin élevé.',
    source: 'Coran, sourate al-Ghâshiya (88), verset 10',
    recited: '088-010',
    after: '*Fî*, puis la fin en *-i*, comme dans *fi l-bayti*. Ici, le jardin n’a pas de *al-* : *jannatun*, « un jardin », devient *jannatin*. L’adjectif qui le suit prend la même fin. Écoute bien le dernier mot : le récitant s’arrête, et *ʿâliyatin* devient *ʿâliyah*.',
  },

  next: 'La montre est retrouvée, et elle est à l’heure. Tant mieux : demain matin, à huit heures, c’est le premier jour d’école. À peine la porte de la classe fermée, quelqu’un en sort. Qui ? Et pour aller où ?',

  grammar: [
    {
      title: 'Les petits mots qui changent la fin',
      level: 2,
      blocks: [
        { type: 'p', text: '*Fî*, *ʿalâ*, *min* et *ilâ* sont des prépositions, *ḥurûf al-jarr*. Le nom qui les suit prend une *kasra*. Quelques mots font exception, tu les rencontreras plus tard. Ces fins de mots ne sont pas une décoration : elles disent le rôle du mot dans la phrase.' },
        {
          type: 'table',
          head: ['Préposition', 'Sens', 'Exemple'],
          rows: [
            ['فِي (fî)', 'dans', 'فِي الْبَيْتِ (fi l-bayti), dans la maison'],
            ['عَلَى (ʿalâ)', 'sur', 'عَلَى السَّرِيرِ (ʿala s-sarîri), sur le lit'],
            ['مِنْ (min)', 'de', 'مِنَ الْبَيْتِ (mina l-bayti), de la maison'],
            ['إِلَى (ilâ)', 'vers', 'إِلَى الْمَسْجِدِ (ila l-masjidi), vers la mosquée'],
          ],
        },
        {
          type: 'ul',
          items: [
            'Devant *al-*, *min* devient *mina*, pour que les deux mots se lient facilement.',
            'Ne confonds pas إِلَى, *ilâ*, « vers », avec إِلَّا, *illâ*, « sauf ».',
          ],
        },
      ],
    },
    {
      title: 'Avec et sans préposition',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Tout seul', 'Après fî ou ʿalâ', 'Sens'],
          rows: [
            ['الْغُرْفَةُ (al-ghurfatu)', 'فِي الْغُرْفَةِ (fi l-ghurfati)', 'chambre'],
            ['الْمَطْبَخُ (al-maṭbakhu)', 'فِي الْمَطْبَخِ (fi l-maṭbakhi)', 'cuisine'],
            ['الْمَدْرَسَةُ (al-madrasatu)', 'فِي الْمَدْرَسَةِ (fi l-madrasati)', 'école'],
            ['الْمَكْتَبُ (al-maktabu)', 'عَلَى الْمَكْتَبِ (ʿala l-maktabi)', 'bureau'],
            ['السَّرِيرُ (as-sarîru)', 'عَلَى السَّرِيرِ (ʿala s-sarîri)', 'lit'],
          ],
        },
      ],
    },
    {
      title: 'La fin des prénoms',
      level: 2,
      blocks: [
        { type: 'p', text: 'Dans la phrase, la plupart des prénoms d’hommes prennent le *tanwîn*, *-un*. Les prénoms de femmes de cette liste ne le prennent pas : ils finissent par *-u*. On dit qu’un tel nom est *mamnûʿ min aṣ-ṣarf*.' },
        {
          type: 'table',
          head: ['Prénoms d’hommes, -un', 'Prénoms de femmes, -u'],
          rows: [
            ['مُحَمَّدٌ (Muḥammadun)', 'آمِنَةُ (Âminatu)'],
            ['يَاسِرٌ (Yâsirun)', 'زَيْنَبُ (Zaynabu)'],
            ['حَامِدٌ (Ḥâmidun)', 'فَاطِمَةُ (Fâṭimatu)'],
            ['عَبَّاسٌ (ʿAbbâsun)', 'مَرْيَمُ (Maryamu)'],
            ['خَالِدٌ (Khâlidun)', 'عَائِشَةُ (ʿÂʾishatu)'],
          ],
        },
        { type: 'p', text: 'Quelques prénoms d’hommes font exception : on dit يُوسُفُ, *Yûsufu*, إِبْرَاهِيمُ, *Ibrâhîmu*, et أَحْمَدُ, *Aḥmadu*. Tu apprendras plus tard à les reconnaître. لَيْلَى, *Laylâ*, elle, ne change jamais.' },
      ],
    },
  ],

  terms: [
    { ar: 'حُرُوفُ الْجَرِّ', tr: 'ḥurûf al-jarr', fr: 'les prépositions, qui donnent au nom la fin *-i*' },
    { ar: 'إِعْرَاب', tr: 'iʿrâb', fr: 'le changement de la fin des mots selon leur rôle' },
    { ar: 'مَمْنُوعٌ مِنَ الصَّرْفِ', tr: 'mamnûʿ min aṣ-ṣarf', fr: 'un nom qui ne prend pas le *tanwîn*' },
  ],
} satisfies Story
