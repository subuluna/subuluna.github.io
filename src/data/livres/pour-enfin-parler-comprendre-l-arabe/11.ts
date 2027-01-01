/** Chapitre 11, « Le vélo d’Anas » : les 16 exemples du cours, un vélo perdu et un autre trouvé. Les numéros sont ceux de `courses/…/11.json`. */
import type { Glyph } from '../../adventures'
import type { Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const CECI = seul('هَذَا', 'hâdhâ')
const CELLE_CI = seul('هَذِهِ', 'hâdhihi')
const A_QUI = seul('لِمَنْ', 'liman')
const IL = seul('هُوَ', 'huwa')
const ELLE = seul('هِيَ', 'hiya')
const TRES = seul('جِدًّا', 'jiddan')
const AUSSI = seul('أَيْضًا', 'ayḍan')
const NON = seul('لَا', 'lâ')
const JADID = seul('جَدِيد', 'jadîd')
const QADIM = seul('قَدِيم', 'qadîm')
const ASSIS = seul('جَالِس', 'jâlis')
const DEBOUT = seul('وَاقِف', 'wâqif')
const TA = seul('تَاءٌ مَرْبُوطَةٌ', 'tâʾ marbûṭa')

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })
const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const VELO = mot('velo', 'دَرَّاجَةٌ', 'darrâjatun', 'un vélo')
const VOITURE = mot('voiture', 'سَيَّارَةٌ', 'sayyâratun', 'une voiture')
const MONTRE = mot('montre', 'سَاعَةٌ', 'sâʿatun', 'une montre')
const FER = mot('fer', 'مِكْوَاة', 'mikwâ', 'un fer à repasser')
const CUILLERE = mot('cuillere', 'مِلْعَقَة', 'milʿaqa', 'une cuillère')
const MARMITE = mot('marmite', 'الْقِدْرُ', 'al-qidru', 'la marmite', [11])
const VACHE = mot('vache', 'الْبَقَرَةُ', 'al-baqaratu', 'la vache', [12])
const PAYSAN = mot('paysan', 'فَلَّاح', 'fallâḥ', 'un paysan')
const NEZ = mot('nez', 'أَنْفٌ', 'anfun', 'un nez')
const BOUCHE = mot('bouche', 'فَمٌ', 'famun', 'une bouche')
const OEIL = mot('oeil', 'عَيْنٌ', 'ʿaynun', 'un œil')
const OREILLE = mot('oreille', 'أُذُنٌ', 'udhunun', 'une oreille')
const MAIN = mot('main', 'يَدٌ', 'yadun', 'une main')
const PIED = mot('pied', 'رِجْلٌ', 'rijlun', 'un pied, une jambe', [15])
const DOCTEURE = mot('doctoresse', 'طَبِيبَة', 'ṭabîba', 'une femme médecin')
const INGENIEUR = mot('ingenieur', 'مُهَنْدِس', 'muhandis', 'un ingénieur')

export default {
  host: 'Yûsuf',
  cover: {
    decor: 'contre',
    text: [
      'La soirée chez Saʿîd se termine sur un grand bruit. En sortant, Yûsuf a buté dans quelque chose. Contre le mur, il y a un vélo. Il n’y était pas en arrivant.',
      'Fayṣal, en pyjama sur le seuil, se met sur la pointe des pieds. Son voisin Anas a perdu le sien ce matin. Et si c’était lui ? Pour répondre, il va falloir une petite lettre ronde que Laylâ croise partout sans jamais l’avoir vraiment regardée : ة.',
    ],
    people: [
      { who: 'faysal', text: 'connaît tous les vélos de la rue.' },
      { who: 'yusuf', text: 'a mal au genou, mais il mène l’enquête.' },
      { who: 'layla', text: 'collectionne les ة.' },
      { who: 'ibrahim', text: 'ne marche jamais quand il peut rouler.' },
    ],
    goals: ['reconnaître un nom féminin', 'montrer avec *hâdhâ* ou *hâdhihi*', 'dire à qui est une chose'],
  },

  scenes: [
    {
      title: 'Contre le mur',
      decor: 'trottoir',
      text: [
        'Le lendemain, il n’y a pas d’école. À huit heures, ils sont de retour devant la maison. Le vélo n’a pas bougé. Un garçon en tunique verte est assis sur le trottoir, le menton dans les mains. C’est Anas.',
        yusuf([7, 0], 'Est-ce le vélo d’Anas ?'),
        'Ibrâhîm fait le tour du vélo, regarde sous la selle, compte les rayons. Anas secoue déjà la tête.',
        ibrahim([7, 1, 2], 'Non, c’est le vélo de ʿAmmâr.'),
        '— ʿAmmâr ?',
        '— Celui qui répare tout, dans la rue d’à côté. Et puis, ça se voit bien !',
        ibrahim([8], 'Celui-ci est neuf et le vélo d’Anas est vieux.'),
        'Laylâ note. Et là, elle s’arrête, le crayon en l’air. *Darrâja*, le vélo. *Jadîdatun*, neuf. *Qadîmatun*, vieux. Trois mots, trois fois la même petite lettre ronde. Elle regarde la voiture bleue garée devant eux et veut en avoir le cœur net.',
        layla([4, 0], 'À qui est cette voiture ?'),
        '— Facile, on l’a cherchée tout un après-midi, dit Yûsuf.',
        yusuf([4, 1], 'C’est la voiture du directeur.'),
        '— *Sayyâra*. Encore une ! dit Laylâ. Et vous avez dit *hâdhihi*, pas *hâdhâ*.',
      ],
      note: {
        title: 'La lettre des féminins',
        formulas: [
          {
            parts: [
              { ar: 'هَذِهِ', tr: 'hâdhihi', fr: 'ceci (est)' },
              { ar: 'سَيَّارَةُ', tr: 'sayyâratu', fr: 'la voiture' },
              { ar: 'الْمُدِيرِ', tr: 'l-mudîri', fr: 'du directeur' },
            ],
            result: { say: [4, 1], fr: 'C’est la voiture du directeur.' },
          },
        ],
        words: [
          { say: CECI, fr: 'devant un nom masculin' },
          { say: CELLE_CI, fr: 'devant un nom féminin' },
        ],
        points: [
          'La lettre ة s’appelle *tâʾ marbûṭa*, le « tâʾ attaché ». À la fin d’un nom, elle annonce presque toujours un féminin.',
          'Le français et l’arabe ne sont pas toujours d’accord : *darrâja*, le vélo, est féminin en arabe.',
          'Le mot qui décrit suit le mouvement : *jadîdun* pour un livre, *jadîdatun* pour un vélo.',
          'Une voyelle suit le ة ? On entend *-atu*, *-ati*. On s’arrête dessus ? On entend *-ah*.',
        ],
        mouth: 'dans *darrâja*, le « r » est double : la langue roule plus longtemps, puis le « â » s’étire.',
      },
      practice: {
        kind: 'choix',
        title: '*Hâdhâ* ou *hâdhihi* ?',
        intro: 'Cherche le ة.',
        rounds: [
          { ask: 'De quoi parle-t-on ?', say: [7], choices: [VOITURE, VELO, MONTRE], answer: 1, explain: '*darrâja*, le vélo.' },
          { ask: 'Tu montres une voiture. Par quel mot commences-tu ?', image: 'voiture', choices: [{ say: CECI }, { say: CELLE_CI }], answer: 1, hint: '*Sayyâratun* finit par ة.', explain: '*hâdhihi sayyâratun*.' },
          { ask: 'Et un livre, *kitâbun* ?', image: 'livre', choices: [{ say: CECI }, { say: CELLE_CI }], answer: 0, hint: 'Pas de ة au bout.', explain: '*hâdhâ kitâbun*.' },
          { ask: 'Quelle phrase dit que ce vélo est neuf ?', image: 'velo', choices: [{ say: [7, 0] }, { say: [8] }], answer: 1, hint: 'Cherche جَدِيدَة.', explain: '*hâdhihi jadîdatun*, celui-ci est neuf.' },
          { ask: 'À qui est la voiture bleue ?', image: 'voiture', choices: [{ say: [4, 1] }, { say: [7, 1, 2] }], answer: 0, explain: '*sayyâratu l-mudîri*, la voiture du directeur.' },
        ],
      },
    },

    {
      title: 'Chez celui qui répare tout',
      decor: 'atelier',
      text: [
        'L’atelier de ʿAmmâr est ouvert, comme toujours. Et ʿAmmâr n’est pas là, comme toujours. « Il vient de sortir », annonce une fille en robe violette, perchée au milieu des outils. Elle attend le grille-pain de sa mère.',
        'Sur l’établi, il y a une roue de vélo, une seule. Et des tas d’objets, chacun avec une étiquette. Yûsuf en soulève un, très lourd.',
        yusuf([5, 0], 'Qu’est-ce que c’est ?'),
        ibrahim([5, 1], 'C’est un fer à repasser.'),
        yusuf([6, 0], 'À qui est-il ?'),
        'Ibrâhîm n’a même pas besoin de se souvenir : c’est écrit dessus.',
        ibrahim([6, 1], 'Il est à Khâlid.'),
        'À côté, sur un petit mouchoir, une montre brille. Laylâ lit l’étiquette toute seule, et en oublie presque le vélo.',
        layla([9], 'C’est la montre de ʿAlî, elle est très belle.'),
        '— Et cette roue ? demande Anas d’une petite voix.',
        'Pas d’étiquette. Mais sur la jante, un reste d’autocollant : une moitié de dinosaure. Anas devient tout pâle. L’autre moitié, c’est lui qui l’a.',
      ],
      note: {
        title: 'À qui ? À lui !',
        formulas: [
          {
            parts: [
              { ar: 'لِـ', tr: 'li', fr: 'à' },
              { ar: 'مَنْ', tr: 'man', fr: 'qui' },
              { ar: 'هَذِهِ', tr: 'hâdhihi', fr: 'ceci (est)' },
            ],
            result: { say: [6, 0], fr: 'À qui est-ce ?' },
          },
        ],
        words: [
          { say: A_QUI, fr: 'à qui' },
          { say: TRES, fr: 'très' },
        ],
        points: [
          'Pour répondre, *li-* se colle devant le nom, qui finit alors par *-i* : *li-khâlidin*, à Khâlid.',
          '*Mikwâtun*, le fer : féminin lui aussi. Alors *mâ hâdhihi*, *liman hâdhihi*.',
          '*Hiya* veut dire « elle ». Il sert aussi pour les choses : *hiya jamîlatun*, elle est belle, dit-on de la montre.',
          '*Jiddan*, « très », se met après : *jamîlatun jiddan*.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Les étiquettes',
        intro: 'Rends chaque objet à son propriétaire.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: [5, 1], choices: [MARMITE, FER, CUILLERE], answer: 1, explain: '*mikwâtun*, un fer à repasser.' },
          { ask: 'Qu’est-ce qui est très beau ?', say: [9], choices: [MONTRE, FER, VELO], answer: 0, explain: '*sâʿatu ʿaliyyin*, la montre de ʿAlî.' },
          { ask: 'Tu trouves un vélo dans la rue. Que demandes-tu ?', image: 'velo', choices: [{ say: [5, 0] }, { say: [6, 0] }], answer: 1, hint: 'Tu sais déjà ce que c’est. Mais à qui ?', explain: '*liman hâdhihi ?* À qui est-ce ?' },
          { ask: 'C’est celui de Khâlid.', choices: [{ say: [6, 1] }, { say: [4, 1] }, { say: [5, 1] }], answer: 0, hint: 'Cherche خَالِد.', explain: '*hâdhihi li-khâlidin*, il est à Khâlid.' },
          { ask: 'Quel mot veut dire « très » ?', choices: [{ say: AUSSI }, { say: TRES }], answer: 1, explain: '*jiddan*, toujours après.' },
        ],
      },
    },

    {
      title: 'Une vache qui sonne',
      decor: 'pre',
      text: [
        'Des traces de pneu partent de l’atelier et filent jusqu’aux jardins, aux portes de la ville. Ils les suivent, le nez au sol. Soudain, derrière une barrière : dring !',
        'Ils lèvent la tête. Une vache les regarde. Elle mâche, elle bouge la tête, et cela recommence : dring !',
        ibrahim([12], 'C’est la vache du paysan.'),
        '— D’accord, dit Anas. Mais pourquoi a-t-elle MA sonnette ?',
        'Il n’y a pas de doute. C’est la sienne, avec la petite bosse. Le paysan, lui, touille son déjeuner au-dessus d’un feu de bois. Il fait signe d’approcher, il y en a pour tout le monde. Laylâ montre du doigt, pour être sûre de ses mots.',
        layla([10], 'Ceci est une cuillère et ceci est une marmite.'),
        'Le paysan cherche justement la cuillère. Il tapote ses poches, soulève son chapeau, regarde sous la vache. Ibrâhîm la trouve en premier.',
        ibrahim([11], 'La cuillère est dans la marmite.'),
        'La bouche pleine, le paysan raconte. Hier, ʿAmmâr est venu avec un vieux vélo en morceaux. Il jetait la sonnette, trop usée. « Pour ma vache, elle est parfaite. Je l’entends de loin, maintenant. »',
        '— En MORCEAUX ? répète Anas.',
      ],
      note: {
        title: 'Des féminins bien cachés',
        points: [
          '*Milʿaqa*, la cuillère, et *baqara*, la vache, portent leur ة. Avec eux, pas de piège.',
          '*Qidr*, la marmite, n’en a pas, et pourtant on dit *hâdhihi qidrun*. Quelques noms sont féminins sans le montrer. *Shams*, le soleil, aussi.',
          'On les apprend un par un, avec *hâdhihi* devant, et ils ne posent plus de question.',
          '*Fi l-qidri* : après *fî*, le nom finit par *-i*. Rien ne change au féminin.',
        ],
        travel: '*milʿaqa* vient de *laʿiqa*, « lécher ». La cuillère, en arabe, c’est l’outil de celui qui se lèche les doigts.',
      },
      practice: {
        kind: 'choix',
        title: 'Au bord du pré',
        intro: 'Regarde, lis, choisis.',
        rounds: [
          { ask: 'Qui a la sonnette ?', say: [12], choices: [PAYSAN, VACHE, VELO], answer: 1, explain: '*baqaratu l-fallâḥi*, la vache du paysan.' },
          { ask: 'Et à qui est-elle, cette vache ?', say: [12], choices: [PAYSAN, INGENIEUR, DOCTEURE], answer: 0, hint: 'Lis le deuxième nom.', explain: '*al-fallâḥi*, du paysan.' },
          { ask: 'Où est la cuillère ?', say: [11], choices: [MARMITE, VOITURE, VACHE], answer: 0, explain: '*fi l-qidri*, dans la marmite.' },
          { ask: 'Tu montres une vache à un petit. Par quel mot commences-tu ?', image: 'vache', choices: [{ say: CELLE_CI }, { say: CECI }], answer: 0, explain: '*hâdhihi baqaratun*, c’est une vache.' },
          { ask: 'Quelle phrase dit ce qu’il y a dans la cuisine du paysan ?', image: 'cuillere', choices: [{ say: [12] }, { say: [10] }], answer: 1, explain: 'Une cuillère et une marmite : هَذِهِ مِلْعَقَةٌ وَهَذِهِ قِدْرٌ' },
        ],
      },
    },

    {
      title: 'Aïe',
      decor: 'chute',
      text: [
        'De retour dans la rue, Anas ne tient plus. Puisque ʿAmmâr a démonté son vélo, il va lui rendre visite avec le sien ! Il saute sur la selle. Il est trop petit, ses pieds ne touchent pas les pédales. Dix mètres, un virage, et badaboum.',
        'Une dame en blouse blanche traverse la rue en courant. Yûsuf ne l’a jamais vue.',
        yusuf([2, 0], 'Qui est-ce ?'),
        ibrahim([2, 1], 'C’est la sœur de l’ingénieur.'),
        layla([3, 0], 'Est-elle aussi ingénieure ?'),
        ibrahim([3, 1, 2], 'Non, elle est médecin.'),
        'Elle s’accroupit devant Anas et, pour voir s’il a toute sa tête, lui fait montrer les choses une par une. Les trois autres répondent plus vite que lui.',
        layla([14], 'Voici une oreille et voici un œil.'),
        yusuf([13], 'Voici un nez et voici une bouche.'),
        ibrahim([15], 'Voici une main et voici un pied.'),
        'Tout est là, et rien n’est cassé. En ramassant le vélo, elle fait tomber un papier, coincé sous la selle. Il est là depuis hier soir. Personne n’avait pensé à regarder : c’est écrit en tout petit, pour Anas, de la main de ʿAmmâr.',
      ],
      note: {
        title: 'Lui et elle',
        formulas: [
          {
            parts: [
              { ar: 'هِيَ', tr: 'hiya', fr: 'elle (est)' },
              { ar: 'طَبِيب', tr: 'ṭabîb', fr: 'médecin' },
              { ar: 'ـَةٌ', tr: 'atun', fr: 'au féminin' },
            ],
            result: { say: [3, 2], fr: 'Elle est médecin.' },
          },
        ],
        words: [
          { say: IL, fr: 'il, lui' },
          { say: ELLE, fr: 'elle' },
          { say: AUSSI, fr: 'aussi' },
        ],
        points: [
          'Un petit *a-* collé devant pose une question : *a-hiya…?*, « est-elle… ? ».',
          'Ce qui va par deux dans le corps est féminin, même sans ة : l’œil, l’oreille, la main, le pied. On dit *hâdhihi*.',
          'Le nez et la bouche, eux, sont tout seuls : masculins, avec *hâdhâ*.',
        ],
        mouth: '*udhunun* : le *dh* se dit la langue entre les dents, comme dans l’anglais « this ».',
      },
      practice: {
        kind: 'choix',
        title: 'La consultation',
        intro: 'La docteure demande, tu montres.',
        rounds: [
          { ask: 'Montre-moi…', say: NEZ.say, choices: [BOUCHE, OREILLE, NEZ], answer: 2, explain: '*anfun*, un nez.' },
          { ask: 'Montre-moi…', say: OREILLE.say, choices: [OREILLE, OEIL, MAIN], answer: 0, explain: '*udhunun*, une oreille.' },
          { ask: 'Montre-moi…', say: MAIN.say, choices: [PIED, MAIN, BOUCHE], answer: 1, explain: '*yadun*, une main.' },
          { ask: 'Une oreille, un œil. *Hâdhâ* ou *hâdhihi* ?', image: 'oeil', choices: [{ say: CECI }, { say: CELLE_CI }], answer: 1, hint: 'Ils vont par deux.', explain: '*hâdhihi ʿaynun*.' },
          { ask: 'Quel est le métier de la sœur de l’ingénieur ?', say: [3, 1, 2], choices: [INGENIEUR, DOCTEURE, PAYSAN], answer: 1, explain: '*hiya ṭabîbatun*, elle est médecin.' },
        ],
      },
    },

    {
      title: 'Le nœud rouge',
      decor: 'neuf11',
      text: [
        'Le papier dit : « Prends mon vélo en attendant, le tien est à l’atelier. Surprise ! » Il était là, sous leur nez. Ils l’avaient regardé, compté, photographié. Ils ne l’avaient pas lu.',
        'Ils courent. ʿAmmâr vient de sortir, évidemment. Mais au milieu de l’atelier, un vélo bleu étincelle, avec un nœud rouge et un dinosaure tout neuf sur le cadre. Anas passe la main sur une vieille rayure, là, près du guidon. C’est bien le sien.',
        'Il est si solide qu’on peut y monter à deux. Laylâ sort son cahier pour dessiner la scène. À chacun sa légende.',
        layla([0], 'Voici le fils de Ḥâmid et voici la fille de Yâsir.'),
        '— Dis plutôt ce qu’on fait ! crie Ibrâhîm, bien installé sur le porte-bagages, pendant que la fille en violet appuie de toutes ses forces sur les pédales.',
        yusuf([1], 'Le fils de Ḥâmid est assis et la fille de Yâsir est debout.'),
        'Au bout de la rue, quelqu’un s’éloigne sur l’autre vélo. Il ne se retourne pas. Il lève juste la main, et l’on entend : dring !',
      ],
      practice: {
        kind: 'oral',
        title: 'L’enquête, à voix haute',
        intro: 'Écoute la question, réponds par une phrase entière, puis vérifie.',
        cards: [
          { image: 'velo', question: [7, 0], reply: [7, 1, 2], fr: 'Est-ce le vélo d’Anas ? Non, c’est le vélo de ʿAmmâr.' },
          { image: 'voiture', question: [4, 0], reply: [4, 1], fr: 'À qui est cette voiture ? C’est la voiture du directeur.' },
          { image: 'fer', question: [5, 0], reply: [5, 1], fr: 'Qu’est-ce que c’est ? C’est un fer à repasser.' },
          { image: 'fer', question: [6, 0], reply: [6, 1], fr: 'À qui est-il ? Il est à Khâlid.' },
          { image: 'doctoresse', question: [2, 0], reply: [2, 1], fr: 'Qui est-ce ? C’est la sœur de l’ingénieur.' },
          { image: 'doctoresse', question: [3, 0], reply: [3, 1, 2], fr: 'Est-elle aussi ingénieure ? Non, elle est médecin.' },
        ],
      },
    },
  ],

  words: [
    { place: 'À l’atelier', items: [VELO, FER, MONTRE, VOITURE] },
    { place: 'Au bord du pré', items: [VACHE, PAYSAN, CUILLERE, MARMITE] },
    { place: 'De la tête aux pieds', items: [NEZ, BOUCHE, OEIL, OREILLE, MAIN, PIED] },
    { place: 'Les métiers', items: [DOCTEURE, INGENIEUR] },
  ],

  small: [petit(CECI, 'ceci, au masculin'), petit(CELLE_CI, 'ceci, au féminin'), petit(IL, 'il'), petit(ELLE, 'elle'), petit(A_QUI, 'à qui'), petit(TRES, 'très'), petit(AUSSI, 'aussi'), petit(NON, 'non'), petit(JADID, 'neuf'), petit(QADIM, 'ancien'), petit(ASSIS, 'assis'), petit(DEBOUT, 'debout')],

  keep: [
    'Un nom qui finit par ة est presque toujours féminin : on le montre avec *hâdhihi*.',
    'Le mot qui décrit prend ة lui aussi : *jadîd*, *jadîda*.',
    'Ce qui va par deux dans le corps est féminin sans ة : *hâdhihi yadun*, une main.',
    '*Liman ?* À qui ? *Li-khâlidin*, à Khâlid.',
  ],

  writing: {
    copy: [[5, 1], [12], [11]],
    tip: 'Le ة n’existe qu’à la fin d’un mot. Trace un petit rond, comme un ه, puis pose deux points dessus. Oublie les points, et il devient « son, à lui ».',
    dictation: [
      { say: [5, 1], fr: 'C’est un fer à repasser.' },
      { say: [12], fr: 'C’est la vache du paysan.' },
      { say: [11], fr: 'La cuillère est dans la marmite.' },
      { say: [15], fr: 'Voici une main et voici un pied.' },
      { say: [8], fr: 'Celui-ci est neuf et le vélo d’Anas est vieux.' },
    ],
  },

  challenge: [
    { ask: 'Quelle lettre annonce un féminin ?', choices: [{ say: TA }, { label: 'le tanwîn', say: seul('تَنْوِين', 'tanwîn') }], answer: 0, explain: 'ة, la *tâʾ marbûṭa*.' },
    { ask: 'Tu montres une vache.', image: 'vache', choices: [{ say: CECI }, { say: CELLE_CI }], answer: 1, hint: '*Baqara* finit par ة.', explain: '*hâdhihi baqaratun*.' },
    { ask: 'Lis. Qui est debout ?', say: [1], choices: [{ label: 'le fils de Ḥâmid', say: ASSIS }, { label: 'la fille de Yâsir', say: DEBOUT }], answer: 1, hint: 'وَاقِفَةٌ porte un ة.', explain: '*bintu yâsirin wâqifatun*, la fille de Yâsir est debout.' },
    { ask: 'À qui est cette montre ?', image: 'montre', choices: [{ say: [6, 1] }, { say: [9] }, { say: [4, 1] }], answer: 1, hint: 'Cherche سَاعَة.', explain: '*sâʿatu ʿaliyyin*, la montre de ʿAlî.' },
    { ask: 'La docteure dit cette phrase. Que montre-t-elle ?', say: [13], choices: [{ label: 'le nez et la bouche', say: NEZ.say }, { label: 'l’oreille et l’œil', say: OREILLE.say }], answer: 0, explain: '*anfun*, un nez ; *famun*, une bouche.' },
    { ask: 'Est-ce le vélo d’Anas ? Non !', image: 'velo', choices: [{ say: [7, 1, 2] }, { say: [6, 1] }], answer: 0, hint: 'Cherche عَمَّار.', explain: 'Non, c’est le vélo de ʿAmmâr : لَا، هَذِهِ دَرَّاجَةُ عَمَّارٍ' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Un rappel',
    before: 'Tu as montré un vélo, une montre et une vache, toujours avec *hâdhihi*. Dans une sourate du Coran qui invite à se lever la nuit pour prier, le même mot montre… des paroles.',
    ar: 'إِنَّ هَذِهِ تَذْكِرَةٌ فَمَنْ شَاءَ اتَّخَذَ إِلَى رَبِّهِ سَبِيلًا',
    tr: 'inna hâdhihi tadhkiratun, fa-man shâʾa ttakhadha ilâ rabbihi sabîlan',
    fr: 'Ceci est un rappel. Que celui qui le veut prenne un chemin vers son Seigneur.',
    source: 'Coran, sourate al-Muzzammil (73), verset 19',
    recited: '073-019',
    after: '*Hâdhihi tadhkiratun* : *tadhkira*, le rappel, finit par ة, alors on le montre avec *hâdhihi*. C’est exactement *hâdhihi mikwâtun*. *Inna*, devant, donne de la force : « vraiment ». Et tu reconnais *man*, « qui », puis *ilâ*, « vers ».',
  },

  next: 'Anas propose un tour à tout le monde, mais Dr Ḥâmid a une autre idée. Demain, réveil avant l’aube, une surprise au sommet d’une colline. Il a tout prévu : la voiture, les couvertures, et un café bien chaud. Enfin, presque tout.',

  grammar: [
    {
      title: 'La marque du féminin',
      level: 2,
      blocks: [
        { type: 'p', text: 'La marque habituelle du féminin, *ʿalâmat at-taʾnîth*, est la *tâʾ marbûṭa*, ة. Un nom masculin est *mudhakkar*, un nom féminin est *muʾannath*.' },
        {
          type: 'table',
          head: ['Masculin', 'Féminin', 'Sens'],
          rows: [
            ['طَبِيبٌ (ṭabîbun)', 'طَبِيبَةٌ (ṭabîbatun)', 'médecin'],
            ['مُهَنْدِسٌ (muhandisun)', 'مُهَنْدِسَةٌ (muhandisatun)', 'ingénieur'],
            ['جَدِيدٌ (jadîdun)', 'جَدِيدَةٌ (jadîdatun)', 'neuf'],
            ['وَاقِفٌ (wâqifun)', 'وَاقِفَةٌ (wâqifatun)', 'debout'],
          ],
        },
      ],
    },
    {
      title: 'Les féminins sans ة',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Mot', 'Sens', 'Pourquoi'],
          rows: [
            ['يَدٌ (yadun)', 'main', 'le corps, par deux'],
            ['رِجْلٌ (rijlun)', 'pied, jambe', 'le corps, par deux'],
            ['عَيْنٌ (ʿaynun)', 'œil', 'le corps, par deux'],
            ['أُذُنٌ (udhunun)', 'oreille', 'le corps, par deux'],
            ['شَمْسٌ (shamsun)', 'soleil', 'à retenir'],
            ['قِدْرٌ (qidrun)', 'marmite', 'à retenir ; parfois masculin'],
          ],
        },
        { type: 'p', text: 'Cette règle du corps aide beaucoup, mais elle a quelques exceptions, que tu rencontreras plus tard.' },
      ],
    },
    {
      title: 'Li, à',
      level: 2,
      blocks: [
        { type: 'p', text: 'لِـ, *li-*, est une préposition, *ḥarf jarr*, comme *fî* et *min*. Le nom qui suit finit par *-i* : لِخَالِدٍ, *li-khâlidin*. Avec مَنْ, « qui », on obtient لِمَنْ, *liman*, « à qui ».' },
      ],
    },
  ],

  terms: [
    { ar: 'تَاءٌ مَرْبُوطَةٌ', tr: 'tâʾ marbûṭa', fr: 'la lettre ة, marque du féminin' },
    { ar: 'مُذَكَّر', tr: 'mudhakkar', fr: 'masculin' },
    { ar: 'مُؤَنَّث', tr: 'muʾannath', fr: 'féminin' },
    { ar: 'عَلَامَةُ التَّأْنِيثِ', tr: 'ʿalâmat at-taʾnîth', fr: 'la marque du féminin' },
  ],
} satisfies Story
