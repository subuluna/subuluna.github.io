/** Porte 3, « Le livre de Bilâl » : ك س ل ج. Un paquet arrive de Médine ; chaque lettre rend lisibles quelques mots de plus au dos des photos. */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })

// Portes 1 et 2
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const MA_PORTE = mot('porte', 'بَابِي', 'bâbî', 'ma porte')
const PAPA = mot('papa', 'بَابَا', 'bâbâ', 'papa')
const MAISON = mot('maison', 'دَارٌ', 'dârun', 'une maison')
const MA_MAISON = mot('maison', 'دَارِي', 'dârî', 'ma maison')
const MURES = mot('mures', 'تُوتٌ', 'tûtun', 'des mûres')

// Kâf
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const ECRIRE = mot('ecrire', 'كَتَبَ', 'kataba', 'il a écrit')
const ECRIVAIN = mot('ecrivain', 'كَاتِبٌ', 'kâtibun', 'un écrivain')
const COQ = mot('coq', 'دِيكٌ', 'dîkun', 'un coq')
const GRAND = mot('grand', 'كَبِيرٌ', 'kabîrun', 'grand')

// Sîn
const LIT = mot('lit', 'سَرِيرٌ', 'sarîrun', 'un lit')
const SE_TAIRE = mot('setaire', 'سَكَتَ', 'sakata', 'il s’est tu')
const GAGNER = mot('gagner', 'كَسَبَ', 'kasaba', 'il a gagné')
const LECON = mot('lecon', 'دَرْسٌ', 'darsun', 'une leçon')

// Lâm
const BILAL = mot('bilal', 'بِلَالٌ', 'bilâlun', 'Bilâl')
const VETEMENT = mot('vetement', 'لِبَاسٌ', 'libâsun', 'un vêtement')
const MANGE = mot('manger', 'كُلْ', 'kul', 'mange !')
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')

// Jîm
const MONTAGNE = mot('montagne', 'جَبَلٌ', 'jabalun', 'une montagne')
const NEUF = mot('neuf', 'جَدِيدٌ', 'jadîdun', 'neuf')
const CLOCHE = mot('cloche', 'جَرَسٌ', 'jarasun', 'une cloche')
const COMMERCANT = mot('commercant', 'تَاجِرٌ', 'tâjirun', 'un commerçant')
const HOMME = mot('homme', 'رَجُلٌ', 'rajulun', 'un homme')
const ASSIS = mot('assis', 'جَلَسَ', 'jalasa', 'il s’est assis')

const MON_LIVRE = phrase('كِتَابِي', 'kitâbî', 'mon livre')
const PORTE_DE_MA_MAISON = phrase('بَابُ دَارِي', 'bâbu dârî', 'la porte de ma maison')
const BILAL_ASSIS = phrase('جَلَسَ بِلَالٌ', 'jalasa bilâlun', 'Bilâl s’est assis.')
const UNE_LECON = phrase('كَتَبَ بِلَالٌ دَرْسًا', 'kataba bilâlun darsan', 'Bilâl a écrit une leçon.')
const LIVRE_NEUF = phrase('كِتَابُ بِلَالٍ جَدِيدٌ', 'kitâbu bilâlin jadîdun', 'Le livre de Bilâl est neuf.')
const POUR_LUI = phrase('كِتَابِي لَكَ', 'kitâbî laka', 'Mon livre est à toi.')
const POUR_ELLE = phrase('كِتَابِي لَكِ', 'kitâbî laki', 'Mon livre est à toi.')
const MESSAGER = phrase('رَسُولٌ', 'rasûlun', 'un messager')

export default {
  cover: {
    image: 'paquet',
    text: ['Ce matin, le facteur a laissé un paquet. Sur le timbre, une coupole verte : il vient de Médine.', 'Dedans, deux livres neufs, six photos, et une carte écrite en français.'],
    letter: { text: 'Yûsuf, Laylâ, je vous attends à la rentrée. D’ici là, je ne traduirai rien : tout est écrit au dos des photos.', from: 'Bilâl, votre professeur' },
    after: [
      'Laylâ retourne les photos, une à une. Au dos de chacune, une phrase en arabe, et rien d’autre. Yûsuf compte : seize mots. À eux deux, ils savent en lire deux.',
      '— Ce sont toujours les mêmes lettres qui nous manquent, dit Laylâ. Il n’y en a que quatre.',
      '— Quatre ? dit Yûsuf. Alors on les apprend.',
    ],
    people: [
      { who: 'yusuf', name: 'Yûsuf', text: 'voit des formes partout, même dans les lettres.' },
      { who: 'layla', name: 'Laylâ', text: 'note tout dans son carnet.' },
      { who: 'bilal', name: 'Bilâl', text: 'refuse de traduire. On ne voit jamais son visage.' },
    ],
    goals: ['lire ك, س, ل et ج, à n’importe quelle place dans un mot', 'lire six phrases entières, et les comprendre', 'écrire « livre » en arabe, sans modèle', 'reconnaître un mot du Coran'],
    path: [
      { kicker: 'un mot', phrase: PORTE },
      { kicker: 'deux mots', phrase: PORTE_DE_MA_MAISON },
      { kicker: 'une phrase', phrase: LIVRE_NEUF },
    ],
  },

  before: {
    title: 'Ce que tu sais déjà',
    text: ['Laylâ ouvre son carnet à la première page. *Bâʾ*, *tâʾ*, *dâl*, *râʾ*, et l’alif qui allonge : avec si peu de lettres, on lit déjà tout cela.'],
    words: [PORTE, MA_PORTE, PAPA, MAISON, MA_MAISON, MURES],
    notes: [
      {
        title: 'Le petit *î* qui veut dire « mon »',
        formulas: [
          {
            parts: [
              { ar: 'بَابٌ', tr: 'bâbun', fr: 'une porte' },
              { ar: 'ـِي', tr: '-î', fr: 'à moi' },
            ],
            result: { say: MA_PORTE.say, fr: 'ma porte' },
          },
        ],
        points: ['Un *î* au bout du mot, et la chose est à toi : دَارٌ une maison, دَارِي ma maison.', 'Le *-un* s’en va : « ma porte » n’est plus « une porte ».'],
      },
    ],
    pair: {
      title: 'Deux mots côte à côte',
      phrase: PORTE_DE_MA_MAISON,
      text: 'Aucun mot pour « de » : l’arabe pose les deux noms l’un contre l’autre, et tout le monde a compris. Garde cette idée, Bilâl s’en est servi au dos d’une photo.',
    },
    practice: {
      kind: 'choix',
      title: 'À qui est-ce ?',
      intro: 'Lis chaque case, puis touche la bonne.',
      rounds: [
        { ask: '« Ma maison » : quelle case ?', choices: [son(MAISON), son(MA_MAISON)], answer: 1, hint: 'Cherche le *î* au bout du mot.', explain: '*dârî* : le *î* dit « à moi ».' },
        { ask: '« Une porte » : quelle case ?', choices: [son(PORTE), son(MA_PORTE)], answer: 0, hint: '« Une » se cache au bout du mot : *-un*.', explain: '*bâbun*, avec son *-un*.' },
        { ask: 'Lis, puis touche l’image.', say: MURES.say, choices: [PORTE, MURES, PAPA], answer: 1, explain: '*tûtun*, des mûres.' },
        { ask: 'Et ici ?', say: PAPA.say, choices: [MAISON, PORTE, PAPA], answer: 2, explain: '*bâbâ*, papa. Tu le disais avant même de savoir lire.' },
      ],
    },
    start: 'Deux mots sur seize : c’est là que Yûsuf et Laylâ en sont. Les autres sont presque effacés, comme écrits à l’encre invisible.',
  },

  letters: [
    {
      letter: 'ك',
      title: 'Un canapé et son coussin',
      text: [
        'Laylâ prend le premier livre. Sur la couverture, un seul mot, en lettres dorées. Elle reconnaît le *tâʾ*, l’alif, le *bâʾ*. Mais la première lettre, tout à droite, elle ne l’a jamais lue.',
        '— On dirait un canapé, dit Yûsuf. Un dossier très haut, une assise, et un petit coussin.',
        'Laylâ cherche dans son carnet.',
        '— C’est le *kâf*. Il se dit comme le « c » de « canapé ».',
      ],
      memo: { image: 'canape', text: 'Le *kâf* commence comme « canapé », et il en a la forme.' },
      mouth: 'le « k » que tu connais, ni plus ni moins. Plus tard, tu croiseras un « k » bien plus profond, le *qâf* : ce n’est pas la même lettre.',
      hands: 'Au début et au milieu d’un mot, le canapé se déplie : un bras se lève, le coussin disparaît. Au bout du mot, il retrouve son coussin.',
      words: [LIVRE, ECRIRE, ECRIVAIN, COQ, GRAND],
      notes: [
        {
          title: 'Trois lettres, une famille',
          points: [
            'كَتَبَ il a écrit, كِتَابٌ un livre, كَاتِبٌ un écrivain. Regarde bien : ce sont toujours les trois mêmes lettres, ك puis ت puis ب.',
            'Les voyelles changent, l’idée reste : « écrire ». La plupart des mots arabes ont une famille comme celle-là. Quand tu en connais un, tu reconnais ses cousins.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Lis, puis touche',
        intro: 'Lis le mot sans l’écouter, puis touche la bonne case.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: COQ.say, choices: [LIVRE, COQ, PORTE], answer: 1, explain: '*dîkun*, un coq.' },
          { ask: 'Et ici ?', say: LIVRE.say, choices: [MAISON, COQ, LIVRE], answer: 2, explain: '*kitâbun*, un livre.' },
          { ask: '« Il a écrit » : quelle case ?', choices: [son(LIVRE), son(ECRIRE), son(ECRIVAIN)], answer: 1, hint: 'Trois lettres, trois petits traits au-dessus : *ka-ta-ba*.', explain: '*kataba*, il a écrit.' },
          { ask: '« Celui qui écrit » : quelle case ?', choices: [son(ECRIVAIN), son(LIVRE), son(COQ)], answer: 0, hint: 'Son premier « a » est long : *kâ*.', explain: '*kâtibun*, un écrivain.' },
        ],
      },
      reward: { text: 'Et le mot en lettres dorées ? Tu peux le lire.', word: MON_LIVRE, after: 'C’est le titre : *kitâbî*, mon livre. Avec le petit *î* que tu connais. Il y en a un pour chacun.' },
    },

    {
      letter: 'س',
      title: 'Le serpent qui siffle',
      text: [
        'Yûsuf pose le doigt au dos d’une photo : trois petites dents, et rien d’autre.',
        '— Un peigne ?',
        '— Un serpent, répond Laylâ. Au bout d’un mot, il a même une queue. Et il siffle : *sss*.',
        'C’est le *sîn*.',
      ],
      memo: { image: 'serpent', text: 'Trois petites vagues, une longue queue : le *sîn* siffle comme un serpent.' },
      mouth: 'le « s » de « serpent ». Il siffle toujours : même entre deux voyelles, il ne devient jamais un « z ».',
      hands: 'Au début et au milieu, il ne reste que les trois dents. La queue attend le bout du mot.',
      words: [LIT, SE_TAIRE, GAGNER, LECON],
      notes: [
        {
          title: 'Le petit rond',
          points: [
            'Dans دَرْسٌ, le *râʾ* porte un petit rond : c’est le *sukûn*. Il dit : ici, pas de voyelle.',
            'On ferme la première syllabe, on ouvre la seconde : *dar-sun*, une leçon.',
          ],
        },
        {
          title: 'Trois « a » de suite',
          points: [
            '*kataba*, il a écrit. *sakata*, il s’est tu. *kasaba*, il a gagné. Trois lettres, trois petits traits au-dessus : le plus souvent, quelqu’un a fait quelque chose, et c’est fini.',
            'Un seul mot suffit : « il » est déjà dedans.',
          ],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Qui a fait quoi ?',
        intro: 'Les trois « a » se ressemblent : regarde bien les lettres.',
        rounds: [
          { ask: 'Lis, puis touche l’image.', say: LIT.say, choices: [LIT, COQ, LIVRE], answer: 0, explain: '*sarîrun*, un lit.' },
          { ask: '« Il s’est tu » : quelle case ?', choices: [son(GAGNER), son(ECRIRE), son(SE_TAIRE)], answer: 2, hint: 'Il commence par les trois dents.', explain: '*sakata*, il s’est tu.' },
          { ask: '« Il a gagné » : quelle case ?', choices: [son(ECRIRE), son(GAGNER)], answer: 1, hint: 'Regarde la lettre du milieu : des dents, ou deux points ?', explain: '*kasaba*, avec le *sîn* au milieu.' },
          { ask: 'Quel mot porte un petit rond ?', choices: [son(LIT), son(GRAND), son(LECON)], answer: 2, hint: 'Il est posé au-dessus d’une lettre, là où il n’y a pas de voyelle.', explain: '*dar-sun*, une leçon.' },
        ],
      },
      reward: { text: 'Un seul mot de plus, mais quel mot : une leçon. Quelqu’un a écrit une leçon… Qui ? Son nom manque encore.' },
    },

    {
      letter: 'ل',
      title: 'Un L dans le miroir',
      text: [
        'Un mot revient sur quatre photos, toujours le même. Laylâ le montre du doigt.',
        '— Quatre fois ! C’est un nom.',
        '— Le nom de celui qui écrit, dit Yûsuf. Il nous manque juste cette lettre-là. On dirait un grand L, mais à l’envers.',
        'Il a raison deux fois : c’est bien un « l », et il est retourné, comme dans un miroir. C’est le *lâm*.',
      ],
      memo: { image: 'miroir', text: 'Notre L regarde à droite, le *lâm* regarde à gauche. Le son est le même.' },
      mouth: 'le « l » de « livre », clair et léger, le bout de la langue juste derrière les dents du haut.',
      hands: 'Au début et au milieu, il perd son pied : il ne reste qu’un grand trait. Ne le prends pas pour un alif : l’alif, lui, ne donne jamais la main à la lettre suivante.',
      knot: { ar: 'لَا', tr: 'lâ', fr: 'lâm + alif', text: 'Quand le *lâm* rencontre l’alif, on ne les écrit pas côte à côte : on les croise. Cela se lit *lâ*, et c’est au milieu du nom que tu cherches.' },
      words: [BILAL, VETEMENT, MANGE, CHIEN],
      notes: [
        {
          title: 'Le nom sur les photos',
          points: ['*Bi*, puis les deux lettres croisées, *lâ*, puis *lun* : بِلَالٌ. C’est Bilâl, le professeur !', 'L’arabe n’a pas de majuscule. Rien ne prévient qu’un mot est un prénom : c’est la phrase qui le dit.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Qui est là ?',
        intro: 'Lis d’abord, touche ensuite.',
        rounds: [
          { ask: 'Lis, puis touche l’image.', say: CHIEN.say, choices: [COQ, CHIEN, LIT], answer: 1, explain: '*kalbun*, un chien. Le *lâm* porte un petit rond : *kal-bun*.' },
          { ask: 'Et ici ?', say: VETEMENT.say, choices: [VETEMENT, LIVRE, MAISON], answer: 0, explain: '*libâsun*, un vêtement.' },
          { ask: 'On te tend un plat de dattes. Que te dit-on ?', choices: [son(CHIEN), son(ECRIRE), son(MANGE)], answer: 2, hint: 'Une seule syllabe, et un petit rond au bout.', explain: '*kul !* Mange !' },
          { ask: 'Laquelle de ces cases est un prénom ?', choices: [son(VETEMENT), son(BILAL), son(PORTE)], answer: 1, hint: 'Cherche les deux lettres croisées.', explain: '*bilâlun* : c’est lui qui a envoyé le paquet.' },
        ],
      },
      reward: { text: 'D’un coup, trois photos se lisent en entier. Essaie, à voix haute.' },
    },

    {
      letter: 'ج',
      title: 'L’olive au fond de la jarre',
      text: [
        'Il reste trois mots. Yûsuf remarque qu’ils commencent tous pareil : une petite vague, et un point dessous.',
        '— Attends de la voir en entier, dit Laylâ en tournant son carnet. Un gros ventre, et le point au milieu.',
        '— Une jarre ! dit Yûsuf. Avec une olive au fond.',
        'C’est le *jîm*, la dernière lettre du paquet.',
      ],
      memo: { image: 'jarre', text: 'Un ventre rond, une olive dedans : le *jîm* a la forme d’une jarre.' },
      mouth: '« dj », comme au début de « jean ». Dans une conversation, un « j » tout simple passe très bien ; pour lire le Coran, garde le « d ».',
      hands: 'Au début et au milieu, le ventre disparaît : il reste la vague et son point. Au bout du mot, le ventre revient.',
      words: [MONTAGNE, NEUF, CLOCHE, COMMERCANT, HOMME, ASSIS],
      notes: [
        {
          title: 'Un point qui compte',
          points: ['Le point du *jîm* est toujours en dessous. Sans lui, ou posé au-dessus, ce serait une autre lettre : tu les rencontreras à la porte 4.', 'Relis *kabîrun*, grand, puis *jadîdun*, neuf : la même musique, *a-î-un*. Beaucoup de mots qui décrivent chantent ainsi.'],
          travel: 'notre « jarre » vient de l’arabe *jarra*. Le mot commence, lui aussi, par un *jîm*.',
        },
      ],
      practice: {
        kind: 'choix',
        title: 'La dernière lettre',
        intro: 'Lis le mot, puis touche la bonne case.',
        rounds: [
          { ask: 'Qu’est-ce que c’est ?', say: MONTAGNE.say, choices: [CLOCHE, MONTAGNE, LIT], answer: 1, explain: '*jabalun*, une montagne.' },
          { ask: 'Et ici ?', say: CLOCHE.say, choices: [CLOCHE, COMMERCANT, MONTAGNE], answer: 0, explain: '*jarasun*, une cloche.' },
          { ask: '« Il s’est assis » : quelle case ?', choices: [son(SE_TAIRE), son(ASSIS), son(GAGNER)], answer: 1, hint: 'Il commence par la petite vague et son point.', explain: '*jalasa*, il s’est assis.' },
          { ask: '« Neuf » : quelle case ?', choices: [son(GRAND), son(MONTAGNE), son(NEUF)], answer: 2, hint: 'Écoute sa musique : *a-î-un*.', explain: '*jadîdun*, neuf.' },
          { ask: 'Lis, puis touche l’image.', say: COMMERCANT.say, choices: [COQ, COMMERCANT, CHIEN], answer: 1, explain: '*tâjirun*, un commerçant.' },
        ],
      },
      reward: { text: 'Plus rien n’est caché. Tourne la page : les photos t’attendent.' },
    },
  ],

  photos: {
    tab: 'Photos',
    kicker: 'Seize mots, six phrases',
    title: 'Au dos des photos',
    text: ['Laylâ étale les six photos sur la table, face cachée. De la plus lointaine à la plus proche, elles racontent comment un livre est né.'],
    items: [
      { ...phrase('جَبَلٌ كَبِيرٌ', 'jabalun kabîrun', 'Une grande montagne.'), image: 'montagne', gloss: ['une montagne', 'grande'], caption: 'C’est Uḥud, la montagne de Médine.' },
      { ...phrase('بَابُ دَارِ بِلَالٍ كَبِيرٌ', 'bâbu dâri bilâlin kabîrun', 'La porte de la maison de Bilâl est grande.'), image: 'porte', gloss: ['la porte', 'de la maison', 'de Bilâl', 'grande'], caption: 'Une porte turquoise, assez haute pour un chameau.' },
      { ...BILAL_ASSIS, image: 'assis', gloss: ['s’est assis', 'Bilâl'], caption: 'De dos, bien sûr. Devant lui, une feuille blanche.' },
      { ...UNE_LECON, image: 'ecrit', gloss: ['a écrit', 'Bilâl', 'une leçon'], caption: 'La feuille n’est plus blanche.' },
      { ...LIVRE_NEUF, image: 'livre', gloss: ['le livre', 'de Bilâl', 'neuf'], caption: 'Une leçon, puis une autre : cela a fait un livre.' },
      { ...POUR_LUI, image: 'tienne', gloss: ['mon livre', 'à toi'], caption: 'Deux mains tendues, vers celui qui regarde.' },
    ],
    band: { title: 'Au dos des photos', open: 'elle est à toi. L’image t’attend, page « Photos ».' },
    note: {
      title: 'Des phrases sans « est »',
      points: [
        'كِتَابُ بِلَالٍ جَدِيدٌ : mot à mot, « le livre de Bilâl, neuf ». L’arabe n’a pas besoin de « est » pour faire une phrase.',
        'بَابُ دَارِ بِلَالٍ : la porte, la maison, Bilâl. Trois noms à la file, et deux « de » que personne n’écrit.',
        'Le mot qui décrit vient après : une montagne grande.',
        '*Bilâlun*, *Bilâlin* : c’est le même Bilâl. La fin d’un mot change avec son rôle dans la phrase. Pour l’instant, lis ce que tu vois ; Médine t’expliquera le reste.',
      ],
    },
    end: {
      kicker: 'Dans le paquet',
      title: 'Deux livres, deux noms',
      text: [
        'Les deux livres sont pareils, jusqu’à la dernière page. Là, Bilâl a écrit une ligne à la main. Laylâ les ouvre côte à côte.',
        '— C’est la même phrase, dit Yûsuf.',
        '— Non. Regarde le tout dernier trait. Au-dessus, *laka* : à toi, un garçon. En dessous, *laki* : à toi, une fille.',
        'Un trait minuscule, et chacun sait quel livre est le sien.',
      ],
      phrases: [
        { ...POUR_LUI, who: 'yusuf' },
        { ...POUR_ELLE, who: 'layla' },
      ],
    },
    practice: {
      kind: 'choix',
      title: 'As-tu tout compris ?',
      intro: 'Relis la phrase, puis réponds.',
      rounds: [
        { ask: 'Qu’est-ce qui est neuf ?', say: LIVRE_NEUF, choices: [PORTE, LIVRE, MONTAGNE], answer: 1, explain: '*kitâbu bilâlin*, le livre de Bilâl.' },
        { ask: 'Qu’a écrit Bilâl ?', say: UNE_LECON, choices: [LECON, PORTE, CHIEN], answer: 0, explain: '*darsan*, une leçon. L’alif du bout porte les deux petits traits : on ne l’allonge pas.' },
        { ask: 'Bilâl tend un livre à Laylâ. Que lui dit-il ?', image: 'layla', choices: [son(POUR_LUI), son(POUR_ELLE)], answer: 1, hint: 'Pour une fille, le trait passe en dessous.', explain: '*kitâbî laki*.' },
        { ask: 'Et à Yûsuf ?', image: 'yusuf', choices: [son(POUR_LUI), son(POUR_ELLE)], answer: 0, hint: 'Pour un garçon, le trait reste au-dessus.', explain: '*kitâbî laka*.' },
      ],
    },
  },

  writing: {
    title: 'Écrire un premier mot',
    text: ['Laylâ veut répondre à Bilâl. Elle prend une feuille blanche. Un seul mot suffira, celui de la couverture : « livre ».', '— Il faut attacher les lettres, dit Yûsuf. Et partir de la droite.'],
    build: {
      word: LIVRE,
      steps: [
        { ink: 'كِـ', letter: 'ك', syllable: 'i', text: '*ki*. Le *kâf* s’ouvre et tend la main vers la gauche.' },
        { ink: 'كِتَا', letter: 'ت', syllable: 'aa', text: '*tâ*. Le *tâʾ* prend cette main, et donne la sienne à l’alif.' },
        { ink: 'كِتَابٌ', letter: 'ب', syllable: 'un', text: '*bun*. L’alif ne tend jamais la main : le *bâʾ* reste seul, et le mot est fini.' },
      ],
    },
    tip: 'Tu connais quatre lettres qui ne donnent jamais la main à la suivante : ا, د, ر et و. Après elles, on lève le stylo.',
    trace: [
      { ...LIVRE, bare: 'كتاب' },
      { ...LIT, bare: 'سرير' },
      { ...BILAL, bare: 'بلال' },
      { ...MONTAGNE, bare: 'جبل' },
    ],
    dictation: [LIVRE, LIT, MONTAGNE, LIVRE_NEUF],
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'Le mot sur le marque-page',
    text: ['Entre deux pages du livre, Laylâ trouve un marque-page. Dessus, un seul mot, écrit avec plus de soin que tous les autres.'],
    word: MESSAGER,
    syllables: [
      { letter: 'ر', file: 'a' },
      { letter: 'س', file: 'uu' },
      { letter: 'ل', file: 'un' },
    ],
    meaning: ['Tu connais ses trois lettres, et le *wâw* qui allonge. Un *rasûl*, c’est un messager : quelqu’un qu’on envoie porter un message. Le Coran nomme ainsi ceux qu’Allah a envoyés aux hommes.'],
    verse: { ar: 'إِنِّي لَكُمْ رَسُولٌ أَمِينٌ', tr: 'innî lakum rasûlun amînun', fr: 'Je suis pour vous un messager digne de confiance.', source: 'Coran, sourate ash-Shuʿarâʾ (26), verset 107', recited: '026-107' },
    around: [
      'Dans cette sourate, cinq messagers disent tour à tour cette phrase à leur peuple : Nûḥ, Hûd, Ṣâliḥ, Lûṭ et Shuʿayb. Toujours les mêmes mots.',
      'Écoute la fin : on entend *amîn*, sans le *-un*. Quand le récitateur s’arrête, la dernière voyelle se tait.',
      'En encre foncée, ce que tu lis déjà. Le *mîm* arrive à la porte 4, la hamza à la porte 5, le *nûn* à la porte 6 : ce jour-là, tu liras la ligne entière.',
      'Et regarde لَكُمْ : tu connais *laka*, à toi. *Lakum*, c’est « à vous », « pour vous ».',
    ],
    othersText: 'Ces mots-là, tu les as appris ici. Ils sont aussi dans le Coran.',
    others: [
      { ...LIVRE, source: 'sourate Ṣâd (38), verset 29' },
      { ...ECRIRE, source: 'sourate al-Anʿâm (6), verset 54' },
      { ...HOMME, source: 'sourate Yâ-Sîn (36), verset 20' },
      { ...PORTE, source: 'sourate al-Ḥadîd (57), verset 13' },
    ],
    note: 'Dans le Coran, quelques alifs s’écrivent tout petits, au-dessus de la ligne. La porte 15 te montrera ces signes-là.',
  },

  challenge: [
    { ask: 'Comment se lit cette syllabe ?', show: 'كُو', choices: [{ label: 'ku', say: { ar: 'كُ', tr: 'ku' } }, { label: 'kû', say: { ar: 'كُو', tr: 'kû' } }, { label: 'kun', say: { ar: 'كٌ', tr: 'kun' } }], answer: 1, explain: 'كُو se lit « kû » : le wâw allonge.' },
    { ask: 'Quel mot va avec l’image ?', image: 'coq', choices: [son(LIVRE), son(COQ), son(LIT)], answer: 1, explain: 'دِيكٌ : un coq.' },
    { ask: 'Que veut dire ce mot ?', show: 'سَكَتَ', choices: [{ label: 'il a écrit', ...son(ECRIRE) }, { label: 'il s’est tu', ...son(SE_TAIRE) }, { label: 'il a gagné', ...son(GAGNER) }], answer: 1, explain: 'سَكَتَ : il s’est tu.' },
    { ask: 'Où est le nom de Bilâl ?', choices: [son(VETEMENT), son(PORTE), son(BILAL)], answer: 2, explain: 'بِلَالٌ : le lâm et l’alif se croisent.' },
    { ask: 'Quel mot finit sans voyelle ?', choices: [son(ECRIRE), son(MANGE), son(MONTAGNE)], answer: 1, explain: 'كُلْ : le petit rond, c’est le sukûn.' },
    { ask: 'Que dit cette phrase ?', show: LIVRE_NEUF.ar, choices: [{ label: UNE_LECON.fr, ...son(UNE_LECON) }, { label: LIVRE_NEUF.fr, ...son(LIVRE_NEUF) }, { label: BILAL_ASSIS.fr, ...son(BILAL_ASSIS) }], answer: 1, explain: 'كِتَابُ بِلَالٍ : le livre de Bilâl.' },
    { ask: 'Bilâl tend le livre à Laylâ. Que lui dit-il ?', image: 'layla', choices: [son(POUR_LUI), son(POUR_ELLE)], answer: 1, explain: 'لَكِ : le trait est en dessous, on parle à une fille.' },
    { ask: 'Un mot du Coran. Que veut-il dire ?', show: MESSAGER.ar, choices: [{ label: 'une leçon', ...son(LECON) }, { label: 'un vêtement', ...son(VETEMENT) }, { label: 'un messager', ...son(MESSAGER) }], answer: 2, explain: 'رَسُولٌ : un messager.' },
  ],

  end: {
    count: 'Au premier jour, deux mots sur seize. Aujourd’hui, les seize, et six phrases entières. Tu sais :',
    title: 'La septième photo',
    image: 'oreilles',
    text: ['Yûsuf secoue le paquet, pour être sûr. Une septième photo, restée collée au fond, tombe sur la table. Au recto, on ne voit que deux longues oreilles.', 'Au dos, une phrase. Presque lisible.'],
    phrase: 'رَكِبَ كَرِيمٌ حِمَارًا',
    after: ['Il ne manque que deux lettres. Elles t’attendent derrière la porte 4.'],
  },

  lesson: [
    {
      title: 'Les quatre lettres',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: [
            '*Kâf* : le « k » de « kilo ». Ne le confonds pas avec le *qâf*, dit bien plus au fond, que tu verras à la porte 6.',
            '*Sîn* : le « s » de « serpent », jamais un « z ». Sa longue queue ne s’écrit qu’au bout du mot.',
            '*Lâm* : le « l » de « livre ».',
            '*Jîm* : « dj ». Son point est toujours en dessous. Deux lettres de la porte 4 lui ressemblent : l’une n’a pas de point, l’autre le porte au-dessus.',
          ],
        },
      ],
    },
    { title: 'Le sukûn', level: 2, blocks: [{ type: 'p', text: 'Un petit rond au-dessus d’une lettre : elle se lit sans voyelle. كُلْ se lit *kul*, mange. دَرْسٌ se lit *dar-sun*, une leçon.' }] },
    { title: 'Deux petits traits et un alif', level: 2, blocks: [{ type: 'p', text: 'Quand un mot finit en *-an*, on pose deux petits traits au-dessus de sa dernière lettre, et on ajoute un alif pour les porter : دَرْسًا se lit *darsan*. Cet alif ne s’allonge pas : jamais *darsân*. Il manque dans deux cas, que tu verras plus tard.' }] },
    { title: 'Le lâm et l’alif', level: 2, blocks: [{ type: 'p', text: 'Un *lâm* suivi d’un alif s’écrit toujours en croisant les deux lettres : لَا. On le trouve au milieu de بِلَالٌ.' }] },
    { title: 'Celles qui ne donnent pas la main', level: 2, blocks: [{ type: 'p', text: 'ا, د, ر et و s’attachent à la lettre d’avant, jamais à celle d’après. Voilà pourquoi il y a des blancs au milieu d’un mot : دَارٌ, une maison.' }] },
    { title: 'Le livre de Bilâl', level: 2, blocks: [{ type: 'p', text: 'كِتَابُ بِلَالٍ : deux noms côte à côte, et l’ordre suffit à dire « de ». Le premier perd son *n* final, *kitâbun* devient *kitâbu* ; le second finit en *-in*.' }] },
    { title: 'À toi', level: 2, blocks: [{ type: 'p', text: 'لَكَ, *laka*, quand on parle à un garçon ou à un homme. لَكِ, *laki*, quand on parle à une fille ou à une femme.' }] },
  ],
} satisfies DoorStory
