/** Chapitre 4, « La chambre en désordre » : les 22 exemples du cours, le temps d'une enquête. Les numéros sont ceux de `courses/…/04.json`. */
import type { Glyph } from '../../adventures'
import type { Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const MAISON = seul('بَيْتٌ', 'baytun')
const LA_MAISON = seul('الْبَيْتُ', 'al-baytu')
const LIVRE = seul('كِتَابٌ', 'kitâbun')
const LE_LIVRE = seul('الْكِتَابُ', 'al-kitâbu')

const CASSE = seul('مَكْسُور', 'maksûr')
const OUVERT = seul('مَفْتُوح', 'maftûḥ')
const NEUF = seul('جَدِيد', 'jadîd')
const VIEUX = seul('قَدِيم', 'qadîm')
const LOURD = seul('ثَقِيل', 'thaqîl')
const LEGER = seul('خَفِيف', 'khafîf')
const GRAND = seul('كَبِير', 'kabîr')
const PETIT = seul('صَغِيرٌ', 'ṣaghîrun')
const PROPRE = seul('نَظِيف', 'naẓîf')
const SALE = seul('وَسِخ', 'wasikh')
const CHAUD = seul('حَارّ', 'ḥârr')
const FROID = seul('بَارِد', 'bârid')
const ASSIS = seul('جَالِس', 'jâlis')
const DEBOUT = seul('وَاقِف', 'wâqif')
const BEAU = seul('جَمِيل', 'jamîl')

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })

const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const QAMIS = mot('qamis', 'قَمِيصٌ', 'qamîṣun', 'une longue chemise', [15])
const MOUCHOIR = mot('mouchoir', 'مِنْدِيلٌ', 'mindîlun', 'un mouchoir', [6])
const ROMAN = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const BUREAU = mot('bureau', 'مَكْتَبٌ', 'maktabun', 'un bureau')
const ANE = mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne')
const CHEVAL = mot('cheval', 'حِصَانٌ', 'ḥiṣânun', 'un cheval', [4])

export default {
  cover: {
    decor: 'couloir',
    text: [
      'Au retour de la mosquée, une porte est ouverte. Yûsuf l’avait pourtant fermée. Derrière, il fait noir, et des feuilles de papier traînent jusque dans le couloir.',
      'Quelqu’un est entré dans la chambre. Mais qui ? Pour mener l’enquête, il faut savoir dire ce qu’on voit : ce qui est cassé, ce qui est ouvert, ce qui est sale. En arabe, deux mots suffisent.',
    ],
    people: [
      { who: 'yusuf', text: 'a perdu un stylo, et presque une chemise.' },
      { who: 'layla', text: 'mène l’enquête, son carnet à la main.' },
      { who: 'ibrahim', text: 'aide de son mieux. Il cache pourtant quelque chose.' },
    ],
    goals: ['passer de « une porte » à « la porte »', 'dire comment est une chose, en deux mots', 'relier deux descriptions dans une seule phrase'],
  },

  scenes: [
    {
      title: 'Une porte, la porte',
      decor: 'retour',
      text: [
        'La prière est finie. Ils rentrent à pied par la rue endormie. Ibrâhîm marche devant et commente le chemin, comme un guide.',
        ibrahim([9], 'La maison est proche et la mosquée est loin.'),
        'Laylâ se retourne. Au bout de la rue, la grande porte est encore éclairée. Des gens entrent, d’autres sortent.',
        ibrahim([16], 'La mosquée est ouverte.'),
        'Quelque chose a changé. Laylâ connaît *baytun*, une maison, et *masjidun*, une mosquée. Ce soir, Ibrâhîm dit *al-baytu* et *al-masjidu*. Un petit morceau est arrivé devant, et la fin s’est raccourcie.',
        '— Quand tout le monde sait de laquelle on parle, dit Ibrâhîm, ce n’est plus une maison. C’est la maison.',
        'Les voilà rentrés. Au bout du couloir, Yûsuf s’arrête net. Avant de monter sur la terrasse, il avait fermé la chambre. Il en est sûr.',
        yusuf([1], 'La porte est ouverte.'),
        'Pas une porte. La porte, la leur. Et derrière, pas un bruit.',
      ],
      note: {
        title: 'Un petit mot devant',
        formulas: [
          {
            parts: [
              { ar: 'الْ', tr: 'al-', fr: 'le, la' },
              { ar: 'بَيْتٌ', tr: 'baytun', fr: 'une maison' },
            ],
            result: { say: LA_MAISON, fr: 'la maison' },
          },
        ],
        points: [
          '*Al-* se colle devant le nom. Il sert pour « le » comme pour « la ».',
          'Quand *al-* arrive devant, le « n » de la fin s’en va : *baytun* devient *al-baytu*. Un nom n’a jamais les deux à la fois.',
          'Sans *al-*, c’est une maison, n’importe laquelle. Avec *al-*, c’est celle que tu connais déjà.',
        ],
        mouth: 'le « l » de *al-* n’a pas de voyelle. On passe tout de suite à la suite : *al-baytu*, en trois temps, *al-bay-tu*.',
        travel: '« algèbre », « alcool » et « alcôve » sont arrivés en français avec leur *al-* encore collé devant.',
      },
      practice: {
        kind: 'choix',
        title: '« Un » ou « le » ?',
        intro: 'Imagine la situation, puis choisis le bon mot. Regarde le début, et la fin.',
        rounds: [
          { ask: 'Au loin, tu aperçois une maison. Tu ne sais pas à qui elle est.', image: 'maison', choices: [{ say: MAISON }, { say: LA_MAISON }], answer: 0, hint: 'Tu ne la connais pas : c’est une maison parmi d’autres.', explain: '*baytun*, une maison.' },
          { ask: 'Tu dis à ton frère que tu rentres à la maison, la vôtre.', image: 'maison', choices: [{ say: MAISON }, { say: LA_MAISON }], answer: 1, hint: 'Il sait très bien laquelle.', explain: '*al-baytu*, la maison.' },
          { ask: 'Tu cherches le livre que tu lisais hier.', image: 'livre', choices: [{ say: LE_LIVRE }, { say: LIVRE }], answer: 0, hint: 'Un autre livre ne ferait pas l’affaire.', explain: '*al-kitâbu*, le livre.' },
          { ask: 'Un garçon passe. Personne ne l’a jamais vu.', image: 'garcon', choices: [{ say: seul('الْوَلَدُ', 'al-waladu') }, { say: seul('وَلَدٌ', 'waladun') }], answer: 1, hint: 'Personne ne sait qui c’est.', explain: '*waladun*, un garçon.' },
          { ask: 'Tu montres la lune à quelqu’un. Il n’y en a qu’une.', image: 'lune', choices: [{ say: seul('الْقَمَرُ', 'al-qamaru') }, { say: seul('قَمَرٌ', 'qamarun') }], answer: 0, hint: 'Impossible de se tromper de lune.', explain: '*al-qamaru*, la lune.' },
        ],
      },
    },

    {
      title: 'Qui a fait ça ?',
      decor: 'desordre',
      text: [
        'Ibrâhîm allume la lumière. Pendant un long moment, personne ne parle.',
        '— Qui a fait ça ? murmure enfin Laylâ.',
        'Elle prend une page neuve de son carnet et écrit : « Enquête ». Un bon détective ne touche à rien. Trop tard : Yûsuf a déjà ramassé son stylo, en deux morceaux.',
        yusuf([0], 'Le stylo est cassé.'),
        ibrahim([5], 'La chaise est cassée.'),
        layla([13], 'Le bureau est cassé.'),
        'Trois fois le même mot, *maksûr*. Plus personne n’a besoin de demander ce qu’il veut dire.',
        'Un tiroir est par terre, vide. Les papiers de Laylâ ont volé partout, sauf une petite pile restée sur le bureau. En descendant de la terrasse, elle avait posé dessus la pierre de la rue.',
        ibrahim([10], 'La pierre est lourde et la feuille est légère.'),
        '— Donc il y a eu un courant d’air, dit Laylâ en écrivant. Mais le vent ne casse pas une chaise.',
        'Au pied du lit, Yûsuf retrouve son livre, sans une égratignure. Ibrâhîm montre le livre, puis le stylo, et cherche à le consoler.',
        ibrahim([3], 'Le livre est neuf et le stylo est vieux.'),
        '— Il était vieux, reconnaît Yûsuf. Mais il marchait.',
      ],
      note: {
        title: 'La chose, puis comment elle est',
        formulas: [
          {
            parts: [
              { ar: 'الْقَلَمُ', tr: 'al-qalamu', fr: 'le stylo' },
              { ar: 'مَكْسُورٌ', tr: 'maksûrun', fr: 'cassé' },
            ],
            result: { say: [0], fr: 'Le stylo est cassé.' },
          },
        ],
        words: [
          { say: CASSE, fr: 'cassé' },
          { say: OUVERT, fr: 'ouvert' },
          { say: NEUF, fr: 'neuf, nouveau' },
          { say: VIEUX, fr: 'vieux, ancien' },
          { say: LOURD, fr: 'lourd' },
          { say: LEGER, fr: 'léger' },
        ],
        points: [
          'D’abord ce dont tu parles : avec *al-*, et *-u* à la fin. Ensuite comment c’est : sans *al-*, et *-un* à la fin.',
          'Le verbe « être » ne se dit toujours pas. *Al-* devant le premier mot, rien devant le second : la phrase est là.',
          'Après وَ, « et », le « a » de *al-* disparaît : *wal-qalamu*, d’un seul souffle.',
        ],
        mouth: 'le *th* de *thaqîl* se dit le bout de la langue entre les dents, comme dans l’anglais « think ».',
        travel: '*waraq* veut dire « feuille » dans les deux sens, comme en français : celle du cahier et celle de l’arbre.',
      },
      practice: {
        kind: 'choix',
        title: 'Le carnet de l’enquête',
        intro: 'Regarde, puis choisis la phrase à écrire dans le carnet.',
        rounds: [
          { ask: 'Que notes-tu ?', image: 'styloCasse', choices: [{ say: [0] }, { say: [1] }, { say: [5] }], answer: 0, hint: 'Cherche *qalam*, le stylo.', explain: 'Le stylo est cassé : الْقَلَمُ مَكْسُورٌ' },
          { ask: 'Que notes-tu ?', image: 'porteOuverte', choices: [{ say: [13] }, { say: [16] }, { say: [1] }], answer: 2, hint: 'Cherche *bâb*, la porte.', explain: 'La porte est ouverte : الْبَابُ مَفْتُوحٌ' },
          { ask: 'Que notes-tu ?', image: 'chaiseCassee', choices: [{ say: [13] }, { say: [5] }, { say: [0] }], answer: 1, hint: 'Cherche *kursiyy*, la chaise.', explain: 'La chaise est cassée : الْكُرْسِيُّ مَكْسُورٌ' },
          { ask: 'Tu as une pierre dans une main, une feuille dans l’autre.', choices: [{ say: [3] }, { say: [10] }], answer: 1, hint: 'Cherche *ḥajar*, la pierre.', explain: '*thaqîlun*, lourd, puis *khafîfun*, léger.' },
          { ask: 'Ton livre sort du magasin. Ton stylo a dix ans.', choices: [{ say: [3] }, { say: [10] }], answer: 0, hint: 'Cherche *kitâb*, le livre.', explain: '*jadîdun*, neuf, puis *qadîmun*, vieux.' },
        ],
      },
    },

    {
      title: 'Les suspects',
      decor: 'suspects',
      text: [
        'Près de la porte, une boule de tissu blanc. Yûsuf la déplie, et son cœur se serre : c’est le cadeau de son premier matin.',
        yusuf([15], 'Le qamîṣ est sale.'),
        'Il est plein de terre, et quelqu’un l’a mâchonné. Un peu plus loin, dans le couloir, Laylâ ramasse le mouchoir d’Ibrâhîm, celui qui faisait de lui un prince.',
        layla([6], 'Le mouchoir est sale.'),
        'De la terre, des dents, et maintenant des traces rondes sur le carrelage. Des sabots ! Elles mènent tout droit à la cour.',
        'Le cheval est dans son écurie. Et à côté, tranquille comme chez lui, il y a l’âne du voisin. Tout à l’heure, il n’y avait que ses oreilles au-dessus du mur.',
        ibrahim([4], 'L’âne est petit et le cheval est grand.'),
        'Laylâ regarde le cheval, puis la porte du couloir. Il resterait coincé aux épaules. L’âne, lui…',
        'L’âne mâche encore. Un noyau de datte tombe à ses pieds.',
        '— Des dattes ? s’étonne Yûsuf. Mais où en a-t-il trouvé ?',
        'Ibrâhîm devient tout rouge. Le tiroir du bureau, c’était sa cachette.',
      ],
      note: {
        title: 'Deux par deux',
        formulas: [
          {
            parts: [
              { ar: 'الْحِمَارُ صَغِيرٌ', tr: 'al-ḥimâru ṣaghîrun', fr: 'l’âne est petit' },
              { ar: 'وَ', tr: 'wa-', fr: 'et' },
              { ar: 'الْحِصَانُ كَبِيرٌ', tr: 'al-ḥiṣânu kabîrun', fr: 'le cheval est grand' },
            ],
            result: { say: [4], fr: 'L’âne est petit et le cheval est grand.' },
          },
        ],
        words: [
          { say: PETIT, fr: 'petit' },
          { say: GRAND, fr: 'grand' },
          { say: SALE, fr: 'sale' },
          { say: PROPRE, fr: 'propre' },
        ],
        points: [
          'Retiens ces mots par paires, chacun avec son contraire.',
          '*Kabîr* et *ṣaghîr* parlent aussi de l’âge, comme dans « grand frère » et « petit frère ».',
          'Un jour, tes livres n’auront plus de voyelles. Dans ces phrases-là, tu devineras la fin : ال devant, on lit *-u* ; rien devant, on lit *-un*.',
        ],
        mouth: 'le *kh* de *wasikh* racle doucement au fond de la gorge, comme la « jota » espagnole.',
      },
      practice: {
        kind: 'choix',
        title: 'Le contraire',
        intro: 'Lis le mot, puis trouve son contraire. À la fin, deux phrases entières t’attendent.',
        rounds: [
          { ask: 'Quel est le contraire ?', say: SALE, choices: [{ say: PROPRE }, { say: VIEUX }, { say: GRAND }], answer: 0, hint: '*wasikh*, c’est « sale ».', explain: '*wasikh*, sale. *naẓîf*, propre.' },
          { ask: 'Quel est le contraire ?', say: LOURD, choices: [{ say: CASSE }, { say: LEGER }, { say: NEUF }], answer: 1, hint: '*thaqîl*, c’est « lourd », comme la pierre.', explain: '*thaqîl*, lourd. *khafîf*, léger.' },
          { ask: 'Quel est le contraire ?', say: NEUF, choices: [{ say: GRAND }, { say: SALE }, { say: VIEUX }], answer: 2, hint: '*jadîd*, c’est « neuf », comme le livre.', explain: '*jadîd*, neuf. *qadîm*, vieux.' },
          { ask: 'Lis la phrase. Lequel est petit ?', say: [4], choices: [CHEVAL, ANE, BUREAU], answer: 1, explain: '*al-ḥimâru ṣaghîrun*, l’âne est petit.' },
          { ask: 'Et ici, qu’est-ce qui est sale ?', say: [6], choices: [MOUCHOIR, QAMIS, ROMAN], answer: 0, explain: '*al-mindîlu*, le mouchoir.' },
        ],
      },
    },

    {
      title: 'La grande lessive',
      decor: 'lessive',
      text: [
        'Le docteur Ḥâmid a écouté toute l’histoire sans rire, ou presque. L’âne est rentré chez lui. Il reste une chemise et un mouchoir à sauver.',
        'Yûsuf plonge les deux mains dans la bassine, et les retire aussitôt.',
        yusuf([7], 'L’eau est froide.'),
        'Il frotte quand même. La tache ne bouge pas.',
        'Ibrâhîm, lui, a soif. Une bouteille de *laban* traîne près du four, oubliée depuis le dîner. Il en boit une gorgée, et fait une grimace terrible.',
        ibrahim([11], 'Le laban est chaud.'),
        '— Vous avez tout mis à l’envers, dit le docteur.',
        'Il fait chauffer une grande casserole et sort une autre bouteille du réfrigérateur. Laylâ vérifie du bout du doigt, puis du bout des lèvres.',
        layla([18], 'Le laban est froid et l’eau est chaude.'),
        'Voilà qui est mieux. On savonne, on frotte, on rince. Peu à peu, la terre s’en va.',
        yusuf([12], 'Le qamîṣ est propre.'),
        ibrahim([21], 'Le mouchoir est propre.'),
        '— Heureusement, ajoute Ibrâhîm. Un prince ne sort pas avec une cape sale.',
      ],
      note: {
        title: 'Chaud et froid',
        formulas: [
          {
            parts: [
              { ar: 'اللَّبَنُ بَارِدٌ', tr: 'al-labanu bâridun', fr: 'le laban est froid' },
              { ar: 'وَ', tr: 'wa-', fr: 'et' },
              { ar: 'الْمَاءُ حَارٌّ', tr: 'al-mâʾu ḥârrun', fr: 'l’eau est chaude' },
            ],
            result: { say: [18], fr: 'Le laban est froid et l’eau est chaude.' },
          },
        ],
        words: [
          { say: CHAUD, fr: 'chaud' },
          { say: FROID, fr: 'froid' },
        ],
        points: [
          '*Laban* commence déjà par un « l ». Avec *al-*, il y en a deux, dits d’un seul élan : اللَّبَنُ porte une *chedda*.',
          'En français, l’eau est chaude, avec un « e ». En arabe, *mâʾ* est masculin : on dit *ḥârr*, tout simplement.',
          'Change le second mot, et tu changes toute l’histoire : *al-qamîṣu wasikhun*, puis *al-qamîṣu naẓîfun*.',
        ],
        mouth: 'dans *bârid*, un seul petit « r ». Dans *ḥârr*, le « r » est doublé : la langue vibre plus longtemps.',
      },
      practice: {
        kind: 'choix',
        title: 'Avant ou après la lessive ?',
        intro: 'Choisis la phrase qui dit ce que tu vois, ou ce que tu sens.',
        rounds: [
          { ask: 'Que dis-tu ?', image: 'qamisSale', choices: [{ say: [12] }, { say: [15] }], answer: 1, hint: 'Regarde les taches.', explain: 'Il est sale : الْقَمِيصُ وَسِخٌ' },
          { ask: 'Et maintenant ?', image: 'qamis', choices: [{ say: [12] }, { say: [15] }], answer: 0, hint: 'Plus une seule tache.', explain: 'Il est propre : الْقَمِيصُ نَظِيفٌ' },
          { ask: 'Tu plonges la main dans la bassine, et tu frissonnes.', choices: [{ say: [11] }, { say: [18] }, { say: [7] }], answer: 2, hint: 'Cherche *mâʾ*, l’eau. Une seule phrase dit qu’elle est froide.', explain: 'L’eau est froide : الْمَاءُ بَارِدٌ' },
          { ask: 'La bouteille est restée près du four.', image: 'lait', choices: [{ say: [11] }, { say: [18] }], answer: 0, hint: 'Dans l’une des phrases, le laban est bien frais.', explain: 'Le laban est chaud : اللَّبَنُ حَارٌّ' },
          { ask: 'Le mouchoir sort de l’eau savonneuse.', image: 'mouchoir', choices: [{ say: [6] }, { say: [21] }], answer: 1, hint: '*wasikh*, c’est « sale ».', explain: 'Le mouchoir est propre : الْمِنْدِيلُ نَظِيفٌ' },
        ],
      },
    },

    {
      title: 'Les photos sous le lit',
      decor: 'photos',
      text: [
        'Le tiroir a retrouvé sa place, la chaise tient avec de la ficelle. En donnant un dernier coup de balai sous le lit, Laylâ trouve encore quelque chose : deux photos dans leur cadre.',
        'Ibrâhîm les essuie avec sa manche et les raccroche au mur. C’est son école.',
        ibrahim([2], 'Le garçon est assis et le professeur est debout.'),
        '— Le garçon, c’est moi, précise-t-il.',
        'Sur la seconde, l’imam est venu rendre visite à la classe.',
        ibrahim([19], 'L’imam est assis et le professeur est debout.'),
        '— Il ne s’assoit donc jamais, celui-là ? demande Yûsuf.',
        ibrahim([14], 'Le professeur est nouveau.'),
        '— Il n’ose pas encore, dit Ibrâhîm.',
        'On ferme la porte, à clé cette fois. On éteint la lumière. Par la fenêtre, le croissant de lune descend vers les toits.',
        layla([8], 'La lune est belle.'),
        yusuf([20], 'La lune est loin.'),
        '— Tant mieux, dit Ibrâhîm en bâillant. L’âne ne l’attrapera pas.',
      ],
      practice: {
        kind: 'oral',
        title: 'À toi de parler',
        intro: 'Cette fois, la question est un mot tout seul. Ajoute *al-*, regarde l’image, et fais-en une phrase entière à voix haute. La tienne peut être différente, si elle est juste.',
        cards: [
          { image: 'porteOuverte', question: seul('بَابٌ', 'bâbun'), reply: [1], fr: 'Une porte. La porte est ouverte.' },
          { image: 'styloCasse', question: seul('قَلَمٌ', 'qalamun'), reply: [0], fr: 'Un stylo. Le stylo est cassé.' },
          { image: 'eauFroide', question: seul('مَاءٌ', 'mâʾun'), reply: [7], fr: 'De l’eau. L’eau est froide.' },
          { image: 'bureauCasse', question: seul('مَكْتَبٌ', 'maktabun'), reply: [13], fr: 'Un bureau. Le bureau est cassé.' },
          { image: 'mosquee', question: seul('مَسْجِدٌ', 'masjidun'), reply: [16], fr: 'Une mosquée. La mosquée est ouverte.' },
          { image: 'lune', question: seul('قَمَرٌ', 'qamarun'), reply: [8], fr: 'Une lune. La lune est belle.' },
        ],
      },
    },
  ],

  words: [
    {
      place: 'Dans la chambre',
      items: [
        mot('porte', 'بَابٌ', 'bâbun', 'une porte'),
        mot('stylo', 'قَلَمٌ', 'qalamun', 'un stylo'),
        mot('chaise', 'كُرْسِيٌّ', 'kursiyyun', 'une chaise', [5]),
        BUREAU,
        ROMAN,
        mot('pierre', 'حَجَرٌ', 'ḥajarun', 'une pierre', [17]),
        mot('feuille', 'وَرَقٌ', 'waraqun', 'des feuilles, du papier', [10]),
      ],
    },
    { place: 'Dans la cour et à la lessive', items: [ANE, CHEVAL, QAMIS, MOUCHOIR, mot('eau', 'مَاءٌ', 'mâʾun', 'de l’eau'), mot('lait', 'لَبَنٌ', 'labanun', 'du laban, un lait fermenté')] },
    {
      place: 'Dans la rue, sur les photos et dans le ciel',
      items: [
        mot('maison', 'بَيْتٌ', 'baytun', 'une maison'),
        mot('mosquee', 'مَسْجِدٌ', 'masjidun', 'une mosquée'),
        mot('garcon', 'وَلَدٌ', 'waladun', 'un garçon'),
        mot('professeur', 'مُدَرِّسٌ', 'mudarrisun', 'un professeur'),
        mot('imam', 'إِمَامٌ', 'imâmun', 'un imam', [19]),
        mot('lune', 'قَمَرٌ', 'qamarun', 'une lune'),
      ],
    },
  ],

  small: [
    petit(OUVERT, 'ouvert'),
    petit(CASSE, 'cassé'),
    petit(NEUF, 'neuf, nouveau'),
    petit(VIEUX, 'vieux, ancien'),
    petit(LOURD, 'lourd'),
    petit(LEGER, 'léger'),
    petit(GRAND, 'grand'),
    petit(PETIT, 'petit'),
    petit(SALE, 'sale'),
    petit(PROPRE, 'propre'),
    petit(CHAUD, 'chaud'),
    petit(FROID, 'froid'),
    petit(ASSIS, 'assis'),
    petit(DEBOUT, 'debout'),
    petit(BEAU, 'beau'),
  ],

  keep: [
    '*Al-* devant un nom, c’est « le » ou « la ». Le « n » de la fin s’en va : *baytun*, *al-baytu*.',
    'Pour dire comment est une chose : le nom avec *al-* et *-u*, puis la description sans *al-*, avec *-un*.',
    'Pas de verbe « être » entre les deux.',
    'Après وَ, on enchaîne sans le « a » : *wal-qalamu*.',
  ],

  writing: {
    copy: [[1], [0], [7]],
    tip: 'Dans الْبَابُ, l’*alif* du début reste seul. Le *lâm* donne la main au *bâʾ*, qui la donne à l’*alif* suivant. Puis on lève le stylo, et le dernier *bâʾ* reste tout seul.',
    dictation: [
      { say: [1], fr: 'La porte est ouverte.' },
      { say: [8], fr: 'La lune est belle.' },
      { say: [12], fr: 'Le qamîṣ est propre.' },
      { say: [5], fr: 'La chaise est cassée.' },
      { say: [9], fr: 'La maison est proche et la mosquée est loin.' },
    ],
  },

  challenge: [
    { ask: 'Que montre ce premier indice ?', image: 'styloCasse', choices: [{ say: [5] }, { say: [0] }, { say: [13] }], answer: 1, explain: 'Le stylo est cassé : الْقَلَمُ مَكْسُورٌ' },
    { ask: 'Qu’a dit Yûsuf en rentrant ?', image: 'porteOuverte', choices: [{ say: [16] }, { say: [17] }, { say: [1] }], answer: 2, explain: 'La porte est ouverte : الْبَابُ مَفْتُوحٌ' },
    { ask: 'Tu cherches le livre de Yûsuf, pas un autre. Quel mot dis-tu ?', image: 'livre', choices: [{ say: LE_LIVRE }, { say: LIVRE }], answer: 0, explain: '*al-kitâbu*, le livre.' },
    { ask: 'Pourquoi le cheval est-il innocent ?', choices: [{ say: [10] }, { say: [9] }, { say: [4] }], answer: 2, explain: 'Il est trop grand : الْحِصَانُ كَبِيرٌ' },
    { ask: 'Le qamîṣ sort de la lessive. Que dis-tu ?', image: 'qamis', choices: [{ say: [15] }, { say: [12] }, { say: [6] }], answer: 1, explain: 'Il est propre : الْقَمِيصُ نَظِيفٌ' },
    { ask: 'Pourquoi Ibrâhîm fait-il la grimace ?', image: 'lait', choices: [{ say: [11] }, { say: [7] }, { say: [18] }], answer: 0, explain: 'Le laban est chaud : اللَّبَنُ حَارٌّ' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Ce qui dure',
    before: 'Un stylo se casse, un qamîṣ se salit, une chaise finit avec de la ficelle. Vers la fin du Coran, un court verset parle de ce qui ne s’use pas. Il est bâti comme tes phrases de ce soir.',
    ar: 'وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ',
    tr: 'wa-l-âkhiratu khayrun wa-abqâ',
    fr: 'Et l’au-delà est meilleur et plus durable.',
    source: 'Coran, sourate al-Aʿlâ (87), verset 17',
    recited: '087-017',
    after: 'Regarde les deux premiers mots. *Al-âkhiratu*, « l’au-delà » : *al-* devant, *-u* à la fin. *Khayrun*, « meilleur » : rien devant, *-un* à la fin. Et entre les deux, aucun verbe « être ». Même le وَ du début s’enchaîne comme dans *wal-qalamu*. Tu ne connaissais pas ces mots, et tu en vois déjà la construction.',
  },

  next: 'Plus de stylo, et plus une seule datte. Demain matin, il faudra passer à la boutique de ʿAbbâs. On y apprend une drôle de chose : devant certains mots, le « l » de *al-* s’écrit, mais ne s’entend plus.',

  grammar: [
    {
      title: 'L’article *al-*',
      level: 2,
      blocks: [
        { type: 'p', text: 'Un nom sans *al-* est indéfini : بَيْتٌ, « une maison », sans dire laquelle. Avec *al-*, il devient défini : الْبَيْتُ, « la maison », celle que l’on connaît. Le nom défini perd son *tanwîn* : *-un* devient *-u*.' },
        {
          type: 'table',
          head: ['Indéfini', 'Sens', 'Défini', 'Sens'],
          rows: [
            ['بَيْتٌ (baytun)', 'une maison', 'الْبَيْتُ (al-baytu)', 'la maison'],
            ['كِتَابٌ (kitâbun)', 'un livre', 'الْكِتَابُ (al-kitâbu)', 'le livre'],
            ['قَلَمٌ (qalamun)', 'un stylo', 'الْقَلَمُ (al-qalamu)', 'le stylo'],
            ['جَمَلٌ (jamalun)', 'un chameau', 'الْجَمَلُ (al-jamalu)', 'le chameau'],
          ],
        },
        { type: 'p', text: 'Un prénom est défini sans avoir besoin de *al-*, et beaucoup gardent leur *tanwîn* : مُحَمَّدٌ بَعِيدٌ, « Muḥammad est loin ».' },
      ],
    },
    {
      title: 'La phrase nominale',
      level: 2,
      blocks: [
        { type: 'p', text: 'الْقَلَمُ مَكْسُورٌ est une phrase nominale, *jumla ismiyya* : une phrase qui commence par un nom. Elle a deux parties.' },
        {
          type: 'ul',
          items: [
            'Le *mubtadaʾ* ouvre la phrase : c’est ce dont on parle. Dans ce chapitre, il est défini et finit par *-u*.',
            'Le *khabar* donne l’information. Ici, il est indéfini et finit par *-un*.',
          ],
        },
        { type: 'p', text: '« Le stylo » tout seul n’est pas une phrase : on attend la suite. Dès qu’on ajoute « cassé », elle est complète. Au présent, l’arabe ne dit pas le verbe « être ».' },
      ],
    },
    {
      title: 'Lire sans voyelles',
      level: 2,
      blocks: [
        { type: 'p', text: 'Imagine القلم مكسور dans un livre, sans aucune voyelle. Le premier mot a *al-* et ouvre la phrase : on lit *al-qalamu*. Le second n’a pas *al-* et donne l’information : on lit *maksûrun*. La construction te souffle la fin des mots.' },
      ],
    },
    {
      title: 'La liaison après *wa-*',
      level: 2,
      blocks: [
        { type: 'p', text: 'L’*alif* de *al-* porte une *hamza* de liaison, *hamzat al-waṣl*. Au début d’une phrase, on l’entend : *al-qalamu*. Après un autre mot, il s’écrit toujours, mais ne s’entend plus : وَالْقَلَمُ se lit *wal-qalamu*, jamais *wa al-qalamu*.' },
      ],
    },
    {
      title: 'Quinze mots pour décrire',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Un mot', 'Son contraire'],
          rows: [
            ['جَدِيدٌ (jadîdun), neuf', 'قَدِيمٌ (qadîmun), ancien'],
            ['كَبِيرٌ (kabîrun), grand', 'صَغِيرٌ (ṣaghîrun), petit'],
            ['نَظِيفٌ (naẓîfun), propre', 'وَسِخٌ (wasikhun), sale'],
            ['حَارٌّ (ḥârrun), chaud', 'بَارِدٌ (bâridun), froid'],
            ['ثَقِيلٌ (thaqîlun), lourd', 'خَفِيفٌ (khafîfun), léger'],
            ['جَالِسٌ (jâlisun), assis', 'وَاقِفٌ (wâqifun), debout'],
          ],
        },
        { type: 'p', text: 'Trois autres sont venus sans leur contraire : مَفْتُوحٌ, ouvert, مَكْسُورٌ, cassé, et جَمِيلٌ, beau.' },
      ],
    },
  ],

  terms: [
    { ar: 'حَرْفُ التَّعْرِيفِ', tr: 'ḥarf at-taʿrîf', fr: 'l’article, *al-*' },
    { ar: 'نَكِرَة', tr: 'nakira', fr: 'nom indéfini, sans *al-*' },
    { ar: 'مَعْرِفَة', tr: 'maʿrifa', fr: 'nom défini' },
    { ar: 'مُبْتَدَأ', tr: 'mubtadaʾ', fr: 'ce dont on parle, au début de la phrase nominale' },
    { ar: 'خَبَر', tr: 'khabar', fr: 'l’information qu’on en donne' },
    { ar: 'مَرْفُوع', tr: 'marfûʿ', fr: 'qui porte la *ḍamma*, « u » ou « un »' },
    { ar: 'هَمْزَةُ الْوَصْلِ', tr: 'hamzat al-waṣl', fr: 'la *hamza* de liaison' },
  ],
} satisfies Story
