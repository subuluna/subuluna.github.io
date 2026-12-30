/** Porte 2, « La maison en carton » : ت د ر. La boîte trouvée au grenier est une maison miniature, et chaque lettre rend lisibles quelques étiquettes de plus. */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const glyphe = (ar: string, tr: string): Glyph => ({ ar, tr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })

// Porte 1
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const MA_PORTE = mot('maporte', 'بَابِي', 'bâbî', 'ma porte')
const PAPA = mot('papa', 'بَابَا', 'bâbâ', 'papa')
const BA_NOM = glyphe('ب', 'bâʾ')

// Tâʾ
const MURES = mot('mures', 'تُوتٌ', 'tûtun', 'des mûres')

// Dâl
const VERS = mot('vers', 'دُودٌ', 'dûdun', 'des vers')
const AVEC_VERS = mot('avecvers', 'بِدُودٍ', 'bidûdin', 'avec des vers')

// Râʾ
const MAISON = mot('maison', 'دَارٌ', 'dârun', 'une maison')
const MA_MAISON = mot('mamaison', 'دَارِي', 'dârî', 'ma maison')
const FROID = mot('froid', 'بَارِدٌ', 'bâridun', 'froid')
const REFROIDI = mot('refroidi', 'بَرَدَ', 'barada', 'il a refroidi')

const PORTE_DE_MA_MAISON = phrase('بَابُ دَارِي', 'bâbu dârî', 'la porte de ma maison')

export default {
  cover: {
    image: 'cuisine',
    text: [
      'La boîte à chaussures est sur la table de la cuisine. Un toit rouge, deux fenêtres, une petite porte. Et l’étiquette que Yûsuf et Laylâ n’ont pas su lire au grenier.',
      '— Il doit y avoir des choses dedans, dit Papa. Je ne sais plus lesquelles.',
    ],
    letter: { text: 'Fragile. Ne pas secouer. Surtout toi.', from: 'Écrit sous la boîte, avec les mêmes lettres que le panneau' },
    after: [
      'Laylâ soulève le toit. À l’intérieur, il y a des meubles minuscules, faits avec des bouchons, des allumettes et de la pâte à modeler toute sèche. Et sur chacun, une étiquette.',
      'Yûsuf les compte : six. Il n’en reconnaît que des morceaux.',
      '— Ce sont les mêmes lettres partout, dit Laylâ. Il nous en manque trois.',
    ],
    people: [
      { who: 'yusuf', name: 'Yûsuf', text: 'a déjà un œil collé à la fenêtre.' },
      { who: 'layla', name: 'Laylâ', text: 'tourne la page de son carnet.' },
      { who: 'papa', name: 'Papa', text: 'a tout fabriqué, et presque tout oublié.' },
    ],
    goals: ['lire ت, د et ر, à n’importe quelle place dans un mot', 'reconnaître les lettres qui ne donnent pas la main', 'lire deux mots à la suite', 'écrire « maison » en arabe, sans modèle'],
    path: [
      { kicker: 'un mot', phrase: PORTE },
      { kicker: 'deux mots', phrase: PORTE_DE_MA_MAISON },
    ],
  },

  before: {
    title: 'Ce que tu sais déjà',
    text: ['Laylâ relit la première page de son carnet, pour être sûre. Une seule lettre, trois voyelles, et déjà trois mots.'],
    words: [PORTE, MA_PORTE, PAPA],
    notes: [
      {
        title: 'Les trois voyelles',
        points: ['La mouette dit *a*, le poisson dit *i*, la fumée dit *ou*.', 'Une lettre derrière, et le son s’allonge : *â*, *î*, *û*. Le signe en double, et on entend un « n ».', 'Tout cela marche avec chaque lettre. Il ne te reste donc que les lettres à apprendre.'],
      },
    ],
    practice: {
      kind: 'choix',
      title: 'Tu te souviens ?',
      intro: 'Lis chaque case, puis touche la bonne.',
      rounds: [
        { ask: '« Une porte » : quelle case ?', choices: [son(MA_PORTE), son(PORTE)], answer: 1, hint: 'Cherche le *-un*, tout au bout du mot.', explain: '*bâbun*, une porte.' },
        { ask: 'Lis, puis touche l’image.', say: PAPA.say, choices: [PAPA, MA_PORTE], answer: 0, explain: '*bâbâ*, papa.' },
        { ask: '« bî », bien long : quelle case ?', choices: [son(glyphe('بِ', 'bi')), son(glyphe('بُو', 'bû')), son(glyphe('بِي', 'bî'))], answer: 2, hint: 'Cherche le ي, juste derrière le bateau.', explain: 'le ي allonge : *bî*.' },
      ],
    },
    start: 'Six étiquettes, sept mots. Yûsuf en lit un seul, au début de la plus longue : *bâbu*, une porte.',
  },

  letters: [
    {
      letter: 'ت',
      title: 'Une tasse et deux sucres',
      text: [
        'Dans la cuisine de carton, il y a un bouchon rempli de boules violettes. Sur l’étiquette, la même lettre revient deux fois.',
        '— C’est encore un bateau, dit Yûsuf. Non, attends. Il a deux points, et ils sont au-dessus.',
        '— Alors c’est une tasse, dit Laylâ. Avec deux sucres.',
        'C’est le *tâʾ*.',
      ],
      memo: { image: 'tasse', text: 'Le *tâʾ* commence comme « tasse », et il attend ses deux sucres.' },
      mouth: 'le « t » de « tasse », léger. Plus tard, tu croiseras un « t » bien plus lourd : ce sera une autre lettre.',
      hands: 'Il fait tout comme le *bâʾ* : au début et au milieu, il rentre sa coque et donne la main. Seuls ses deux points le distinguent.',
      drill: { title: 'Pour s’entraîner', text: 'Encore des sons qui ne veulent rien dire. Compte bien les points.', items: [glyphe('تِيبٌ', 'tîbun'), glyphe('تُوبٌ', 'tûbun')] },
      words: [MURES],
      notes: [
        {
          title: 'Trois lettres, trois façons de poser les points',
          points: ['ب : un point, en dessous.', 'ت : deux points, au-dessus.', 'ي : deux points, en dessous. Tu la connais déjà, c’est elle qui allonge le *i*.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Compte les points',
        intro: 'Lis chaque case, puis touche la bonne.',
        rounds: [
          { ask: 'Où est le *tâʾ* ?', choices: [son(BA_NOM), son(glyphe('ت', 'tâʾ'))], answer: 1, hint: 'Les sucres tombent d’en haut, dans la tasse.', explain: 'deux points, au-dessus.' },
          { ask: '« tû » : quelle case ?', choices: [son(glyphe('تُو', 'tû')), son(glyphe('بُو', 'bû')), son(glyphe('تِي', 'tî'))], answer: 0, hint: 'Deux points au-dessus, puis le و qui allonge.', explain: '*tû*.' },
          { ask: 'Lis, puis touche l’image.', say: MURES.say, choices: [PORTE, MURES, PAPA], answer: 1, explain: '*tûtun*, des mûres.' },
          { ask: '« tîbun » : quelle case ?', choices: [son(glyphe('تُوبٌ', 'tûbun')), son(glyphe('بِيبٌ', 'bîbun')), son(glyphe('تِيبٌ', 'tîbun'))], answer: 2, hint: 'Regarde d’abord les points de la première lettre.', explain: '*tî*, puis *bun*.' },
        ],
      },
      reward: { text: 'Les boules violettes, dans le bouchon ?', word: MURES, after: '— Des mûres en pâte à modeler, dit Papa. Je m’en souviens. Votre tante en a mangé une.' },
    },

    {
      letter: 'د',
      title: 'Quelqu’un qui fait le dos rond',
      text: [
        'Derrière le bouchon, Yûsuf trouve trois petits boudins roses. L’étiquette ne montre que deux fois le même crochet, avec un و au milieu.',
        '— On dirait quelqu’un assis par terre, le dos rond.',
        '— *Dos*… C’est le *dâl* ! dit Laylâ.',
      ],
      memo: { image: 'dosrond', text: 'Le *dâl* commence comme « dos ». Il est assis sur la ligne, et il se tient courbé.' },
      mouth: 'le « d » de « dos », le bout de la langue juste derrière les dents du haut.',
      hands: 'Le *dâl* boude. Il se laisse attraper par la lettre d’avant, mais il ne tend jamais la main à la suivante. Du coup, sa forme ne change presque pas.',
      drill: { title: 'Pour s’entraîner', text: 'Ici non plus, il n’y a rien à comprendre. Remarque les petits blancs après chaque *dâl*.', items: [glyphe('دَادَا', 'dâdâ'), glyphe('دَادِي', 'dâdî')] },
      words: [VERS, AVEC_VERS],
      notes: [
        {
          title: 'Un mot collé devant',
          points: ['Regarde بِدُودٍ. Le petit بِ du début, c’est « avec ». Il s’attache au mot, et on lit tout d’un coup : *bidûdin*, avec des vers.', 'La fin du mot a changé : *dûdun*, mais *bidûdin*. La fin d’un mot arabe bouge selon ce qui l’entoure. Pour l’instant, lis simplement ce que tu vois.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Avec ou sans ?',
        intro: 'Lis bien jusqu’au bout, puis touche.',
        rounds: [
          { ask: '« dâ », bien long : quelle case ?', choices: [son(glyphe('دَ', 'da')), son(glyphe('دَا', 'dâ'))], answer: 1, hint: 'Cherche le mât, derrière le dos rond.', explain: 'l’alif allonge : *dâ*.' },
          { ask: 'Lis, puis touche l’image.', say: VERS.say, choices: [MURES, VERS, PORTE], answer: 1, explain: '*dûdun*, des vers.' },
          { ask: '« Avec des vers » : quelle case ?', choices: [son(AVEC_VERS), son(VERS), son(MURES)], answer: 0, hint: 'Il y a un petit *bi* collé devant.', explain: '*bidûdin*.' },
          { ask: '« dun » : quelle case ?', choices: [son(glyphe('دُ', 'du')), son(glyphe('دِ', 'di')), son(glyphe('دٌ', 'dun'))], answer: 2, hint: 'Cherche la fumée en double, au-dessus.', explain: 'le signe est en double : *dun*.' },
        ],
      },
      reward: { text: 'Et les trois petits boudins roses ?', word: VERS, after: '— Des vers ! crie Yûsuf. Dans la cuisine !\n— Il y en avait dans les mûres, dit Papa. J’ai voulu être précis.' },
    },

    {
      letter: 'ر',
      title: 'La rampe de l’escalier',
      text: [
        'Il reste quatre étiquettes, et une seule lettre inconnue. Elle ressemble au *dâl*, en plus mince. Mais elle ne reste pas assise.',
        '— Elle glisse, dit Laylâ. Elle passe sous la ligne.',
        '— Comme moi sur la rampe ! dit Yûsuf.',
        'C’est le *râʾ*, et il est partout dans cette maison.',
      ],
      memo: { image: 'rampe', text: 'Le *râʾ* commence comme « rampe » : il glisse et finit sous la ligne.' },
      mouth: 'pas le « r » du fond de la gorge. Le bout de la langue tape une seule fois, juste derrière les dents, comme le « r » de *pero* en espagnol.',
      hands: 'Lui non plus ne tend jamais la main à la lettre suivante. Attrapé ou non par celle d’avant, il glisse toujours sous la ligne.',
      words: [MAISON, MA_MAISON, FROID, REFROIDI],
      notes: [
        {
          title: 'Dâl ou râʾ ?',
          points: ['د est assis sur la ligne, et il fait un angle.', 'ر est plus fin, sans angle, et il descend sous la ligne.', 'Dans دَارٌ, tu as les deux. Regarde-les bien : l’un reste, l’autre glisse.'],
        },
        {
          title: 'Quatre lettres qui gardent leurs mains dans leurs poches',
          points: ['ا, د, ر et و ne s’attachent jamais à la lettre qui suit. Tu en rencontreras deux autres plus tard.', 'Voilà pourquoi, dans دَارٌ, chaque lettre est toute seule. C’est quand même un seul mot.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Froid ou refroidi ?',
        intro: 'Lis le mot sans l’écouter, puis touche la bonne case.',
        rounds: [
          { ask: 'Où est le *râʾ* ?', choices: [son(glyphe('د', 'dâl')), son(glyphe('ر', 'râʾ'))], answer: 1, hint: 'Cherche celle qui glisse sous la ligne.', explain: 'le *râʾ* descend, le *dâl* reste assis.' },
          { ask: 'Lis, puis touche l’image.', say: MAISON.say, choices: [PORTE, MURES, MAISON], answer: 2, explain: '*dârun*, une maison.' },
          { ask: '« Ma maison » : quelle case ?', choices: [son(MA_MAISON), son(MAISON), son(MA_PORTE)], answer: 0, hint: 'Rappelle-toi *bâbî*, ma porte : le long *î* du bout.', explain: '*dârî*, ma maison.' },
          { ask: '« Froid » : quelle case ?', choices: [son(REFROIDI), son(PORTE), son(FROID)], answer: 2, hint: 'Son premier son est long : *bâ*.', explain: '*bâridun*, froid.' },
          { ask: 'La soupe a attendu trop longtemps. Que dit-on ?', choices: [son(REFROIDI), son(FROID)], answer: 0, hint: 'Trois petits traits au-dessus : *ba-ra-da*.', explain: '*barada*, il a refroidi. « Il » est déjà dans le mot.' },
        ],
      },
      reward: { text: 'Sept mots sur sept. Et la plus longue étiquette, celle de l’entrée ?', word: PORTE_DE_MA_MAISON, after: 'Tourne la page : la maison est à toi.' },
    },
  ],

  photos: {
    tab: 'Maison',
    kicker: 'Sept mots, six étiquettes',
    title: 'La visite',
    text: ['Laylâ remet chaque chose à sa place, et Yûsuf fait le guide. « Par ici, mesdames et messieurs. Merci de ne pas marcher sur les vers. »'],
    turn: { face: 'Étiquette', text: 'Lis l’étiquette à voix haute. Touche-la : tu l’entends, et tu vois où elle était collée.' },
    items: [
      { ...phrase(MURES.ar, MURES.tr, 'Des mûres.'), image: 'bouchon', gloss: ['des mûres'], caption: 'Il en manque une. C’est leur tante.' },
      { ...phrase(VERS.ar, VERS.tr, 'Des vers.'), image: 'troisvers', gloss: ['des vers'], caption: 'Juste derrière les mûres. Ils ont l’air contents.' },
      { ...phrase(FROID.ar, FROID.tr, 'Froid.'), image: 'frigo', gloss: ['froid'], caption: 'Une boîte d’allumettes, peinte en blanc : c’est le frigo.' },
      { ...phrase(MAISON.ar, MAISON.tr, 'Une maison.'), image: 'toit', gloss: ['une maison'], caption: 'Sur le toit, pour qu’on la lise de loin.' },
      { ...phrase(PORTE_DE_MA_MAISON.ar, PORTE_DE_MA_MAISON.tr, 'La porte de ma maison.'), image: 'entree', gloss: ['la porte', 'de ma maison'], caption: 'La petite porte s’ouvre pour de vrai.' },
      { ...phrase(MA_MAISON.ar, MA_MAISON.tr, 'Ma maison.'), image: 'plancher', gloss: ['ma maison'], caption: 'Sous le tapis du salon. Celle-là était cachée.' },
    ],
    band: { title: 'Les étiquettes', open: 'elle est à toi. Tu verras où elle était collée page « Maison ».' },
    note: {
      title: 'Deux mots côte à côte',
      points: ['بَابُ دَارِي : une porte, ma maison. L’arabe pose les deux noms l’un contre l’autre, et le « de » se comprend tout seul.', 'Tout seul, on dit *bâbun*. Devant un autre nom, le « n » s’en va : *bâbu*.'],
    },
    end: {
      kicker: 'À la table de la cuisine',
      title: 'Ce qui manquait',
      text: [
        'Papa regarde longtemps l’étiquette du plancher. *Dârî*. Il la relit tout haut, lentement, sans l’aide de personne.',
        '— J’avais mis des mûres, un frigo, et même des vers, dit-il. Mais personne dedans. Je ne savais pas qui y mettre.',
        'Yûsuf file chercher la pâte à modeler. Dix minutes plus tard, deux petits bonshommes sont assis dans le salon de carton. L’un d’eux a les cheveux en pétard.',
        'Papa ne dit rien. Il pousse un peu les deux bonshommes, et il fait une place pour un troisième.',
      ],
      phrases: [
        { ...phrase(MA_MAISON.ar, MA_MAISON.tr, 'Ma maison !'), who: 'layla' },
        { ...phrase(VERS.ar, VERS.tr, 'Des vers !'), who: 'yusuf' },
      ],
    },
    practice: {
      kind: 'choix',
      title: 'As-tu tout visité ?',
      intro: 'Relis l’étiquette, puis réponds.',
      rounds: [
        { ask: 'Où colles-tu cette étiquette ?', say: PORTE_DE_MA_MAISON, choices: [MURES, PORTE, FROID], answer: 1, explain: '*bâbu dârî*, la porte de ma maison.' },
        { ask: 'Que lit-on sur le petit frigo ?', choices: [son(FROID), son(MAISON), son(VERS)], answer: 0, hint: 'Il commence comme « une porte », mais il finit autrement.', explain: '*bâridun*, froid.' },
        { ask: 'Qu’est-ce qui se cache derrière les mûres ?', choices: [son(MURES), son(MA_PORTE), son(VERS)], answer: 2, hint: 'Deux dos ronds, avec un و entre les deux.', explain: '*dûdun*, des vers.' },
        { ask: 'Papa montre sa maison. Que dit-il ?', image: 'papa', choices: [son(MAISON), son(MA_MAISON)], answer: 1, hint: 'Elle est à lui : cherche le long *î*.', explain: '*dârî*, ma maison.' },
      ],
    },
  },

  writing: {
    title: 'Une nouvelle étiquette',
    text: ['Celle du toit est toute déchirée. Yûsuf veut la refaire.', '— Pars de la droite, dit Laylâ. Et lève le stylo après chaque lettre : ici, personne ne se donne la main.'],
    build: {
      word: MAISON,
      steps: [
        { ink: 'دَ', letter: 'د', syllable: 'a', text: '*da*. Le dos rond, assis sur la ligne.' },
        { ink: 'دَا', letter: 'د', syllable: 'aa', text: '*dâ*. L’alif se tient droit, à côté, sans toucher le *dâl*.' },
        { ink: 'دَارٌ', letter: 'ر', syllable: 'un', text: '*run*. Le *râʾ* glisse sous la ligne, et le mot est fini.' },
      ],
    },
    tip: 'Dans توت, c’est différent : le ت donne la main au و, puis on lève le stylo. Les points se posent toujours à la fin.',
    trace: [
      { ...MAISON, bare: 'دار' },
      { ...MURES, bare: 'توت' },
      { ...FROID, bare: 'بارد' },
      { ...MA_MAISON, bare: 'داري' },
    ],
    dictation: [MURES, MAISON, FROID],
    dictationTitle: 'La petite dictée',
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'Le mot du petit frigo',
    text: ['Papa montre l’étiquette du frigo. « Ce mot-là, je l’ai déjà lu ailleurs. »', 'Il va chercher le Coran sur l’étagère, et il tourne les pages jusqu’à la sourate *Ṣâd*.'],
    word: phrase('بَارِدٌ', 'bâridun', 'frais, froid'),
    syllables: [
      { letter: 'ب', file: 'aa' },
      { letter: 'ر', file: 'i' },
      { letter: 'د', file: 'un' },
    ],
    meaning: ['Pour un frigo, on dit « froid ». Pour une eau qui soulage, on dit plutôt « fraîche ». En arabe, c’est le même mot.'],
    verse: { ar: 'ارْكُضْ بِرِجْلِكَ ۖ هَٰذَا مُغْتَسَلٌ بَارِدٌ وَشَرَابٌ', tr: 'urkuḍ bi-rijlika hâdhâ mughtasalun bâridun wa-sharâbun', fr: 'Frappe le sol de ton pied : voici une eau fraîche, pour te laver et pour boire.', source: 'Coran, sourate Ṣâd (38), verset 42', recited: '038-042' },
    around: [
      'Ces mots sont adressés à Ayyûb, un prophète éprouvé par la maladie. Le Coran dit de lui qu’il était patient.',
      'Cherche *bâridun* vers la gauche, juste avant le dernier mot. Tu connais toutes ses lettres.',
      'Au milieu, il y a un tout petit signe au-dessus de la ligne. La porte 15 te dira à quoi il sert.',
      'À la fin, le récitateur s’arrête, et on entend *sharâb*, sans le *-un*. On en reparle à la porte 3.',
    ],
    othersText: '',
    others: [],
    note: 'Il y a un autre mot que tu sais lire, au début du verset : بِ, « avec ». *Bi-rijlika*, avec ton pied. Il est collé à son mot, comme dans بِدُودٍ.',
  },

  challenge: [
    { ask: 'Où est le tâʾ ?', choices: [son(BA_NOM), son(glyphe('ت', 'tâʾ')), son(glyphe('د', 'dâl'))], answer: 1, explain: 'deux points, au-dessus.' },
    { ask: 'Laquelle glisse sous la ligne ?', choices: [son(glyphe('د', 'dâl')), son(glyphe('ت', 'tâʾ')), son(glyphe('ر', 'râʾ'))], answer: 2, explain: 'le râʾ descend, le dâl reste assis.' },
    { ask: 'Comment se lit cette case ?', show: 'رُو', choices: [{ label: 'ru', say: glyphe('رُ', 'ru') }, { label: 'rû', say: glyphe('رُو', 'rû') }, { label: 'run', say: glyphe('رٌ', 'run') }], answer: 1, explain: 'le و allonge : rû.' },
    { ask: 'Quel mot va avec l’image ?', image: 'mures', choices: [son(VERS), son(MAISON), son(MURES)], answer: 2, explain: 'تُوتٌ : des mûres.' },
    { ask: 'Que veut dire ce mot ?', show: MAISON.ar, choices: [{ label: 'une maison', ...son(MAISON) }, { label: 'une porte', ...son(PORTE) }, { label: 'froid', ...son(FROID) }], answer: 0, explain: 'دَارٌ : une maison.' },
    { ask: 'Où est écrit « il a refroidi » ?', choices: [son(FROID), son(REFROIDI), son(PORTE)], answer: 1, explain: 'بَرَدَ : trois petits traits, au-dessus.' },
    { ask: 'Que dit cette étiquette ?', show: PORTE_DE_MA_MAISON.ar, choices: [{ label: 'ma maison', ...son(MA_MAISON) }, { label: 'ma porte', ...son(MA_PORTE) }, { label: 'la porte de ma maison', ...son(PORTE_DE_MA_MAISON) }], answer: 2, explain: 'بَابُ دَارِي : deux noms côte à côte.' },
    { ask: 'Un mot du Coran, pour une eau qui soulage. Lequel ?', choices: [son(FROID), son(VERS), son(PAPA)], answer: 0, explain: 'بَارِدٌ : fraîche, ou froid.' },
  ],

  end: {
    count: 'Au début, tu lisais un mot sur sept. Maintenant, tu les lis tous. Tu sais :',
    title: 'Un bouton sans bruit',
    image: 'sonnette',
    text: ['En refermant le toit, Laylâ remarque un bouton de chemise, collé à côté de la porte. Elle appuie. Rien.', '— Dring, fait Yûsuf, pour rendre service.', 'Sous le bouton, il y a une étiquette grande comme un ongle. Personne ne l’avait vue.'],
    phrase: 'جَرَسٌ',
    after: ['Celle du milieu, tu la connais : elle glisse sous la ligne. Il manque les deux autres. Elles t’attendent derrière la porte 3.'],
  },

  lesson: [
    {
      title: 'La lettre tâʾ',
      level: 2,
      blocks: [
        { type: 'p', text: 'ت fait « t ». Elle a la même coque que ب, mais deux points au-dessus. Il faut toujours regarder les points :' },
        { type: 'ul', items: ['ب : un point en dessous.', 'ت : deux points au-dessus.', 'ي : deux points en dessous.'] },
      ],
    },
    { title: 'La lettre dâl', level: 2, blocks: [{ type: 'p', text: 'د fait « d ». Elle est posée sur la ligne et forme un angle. Elle n’a pas de point.' }] },
    { title: 'La lettre râʾ', level: 2, blocks: [{ type: 'p', text: 'ر fait un « r » roulé, d’un seul petit coup de langue. Elle est plus fine que د, elle n’a pas d’angle, et elle descend sous la ligne.' }] },
    {
      title: 'Les lettres qui ne s’attachent pas',
      level: 2,
      blocks: [{ type: 'p', text: 'ا, د, ر et و se laissent attacher à la lettre d’avant, jamais à celle d’après. Il y a donc un petit blanc derrière elles, à l’intérieur du mot. Dans دَارٌ, les trois lettres sont séparées, et c’est un seul mot.' }],
    },
    {
      title: 'Lire un mot, pas à pas',
      level: 2,
      blocks: [
        { type: 'p', text: 'On prend une lettre avec sa voyelle, et on regarde si une lettre derrière l’allonge. Puis on passe à la suivante :' },
        { type: 'ul', items: ['تُوتٌ : *tû*, puis *tun*.', 'بَارِدٌ : *bâ*, puis *ri*, puis *dun*.', 'بَرَدَ : *ba*, *ra*, *da*. Rien n’est long.'] },
      ],
    },
    { title: 'Deux noms côte à côte', level: 2, blocks: [{ type: 'p', text: 'Pour dire « la porte de ma maison », l’arabe pose un nom après l’autre : بَابُ دَارِي. Le premier perd le « n » de la fin : *bâbun* devient *bâbu*.' }] },
  ],
} satisfies DoorStory
