/** Chapitre 35, « Ceux-ci, ceux-là » : montrer de près et de loin, décrire la rue à quelqu'un qui ne la voit pas. Les numéros sont ceux de `courses/…/35.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { VOISIN, Y, c, choix, dire, ecrit, f, fr, mot, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Yûsuf',
  cover: {
    decor: 'toit35',
    text: [
      'Marwân connaît sa rue par les bruits. Il sait qui passe à la semelle, qui tousse, qui traîne. Mais ce soir, il veut les couleurs. « Prête-moi tes yeux, dit-il à Yûsuf. Raconte-moi. Et sois précis : ici, ou là-bas ? »',
      'Près de nous, *hâʾulâʾi*. Loin de nous, *ulâʾika*. Du haut d’un toit, presque tout le monde est loin. Yûsuf, accoudé au muret, prend une grande respiration.',
    ],
    people: [
      { who: 'marwan', text: 'écoute, la tête un peu penchée.' },
      { who: 'yusuf', text: 'prête ses yeux.' },
      { who: 'jaddi', text: 'corrige les détails.' },
    ],
    goals: ['montrer au loin : *ulâʾika*', 'dire une femme, des femmes : *imraʾa, nisâʾ*', 'reconnaître les pluriels en *-âʾ*'],
  },
  scenes: [
    scene(
      'De près, de loin',
      'bancs35',
      [
        'Sur le toit, il y a du monde : Ibrâhîm, Karîm, Maḥmûd, venu livrer du pain et resté pour la vue. En bas, contre le mur de la mosquée, une bande joue aux billes sous le réverbère.',
        Y([0], 'Ceux-ci sont mes frères et ceux-là mes camarades.'),
        '— Combien, en bas ? demande Marwân.',
        '— Sept. Non, huit. Il y en a un petit derrière un grand.',
        '— Et qui gagne ?',
        'Yûsuf plisse les yeux. D’ici, on ne peut pas savoir. Marwân tend l’oreille vers la rue. *Clic. Clic-clac.*',
        '— Le petit, dit-il.',
      ],
      choix(
        'Ici ou là-bas',
        'Le premier mot dit la distance.',
        r('Ils sont près de toi. Tu dis…', [c({ ar: 'هَؤُلَاءِ', tr: 'hâʾulâʾi' }), c({ ar: 'أُولَئِكَ', tr: 'ulâʾika' })], 0, '*hâʾulâʾi*, ceux-ci.', { image: 'frere' }),
        r('Écoute. Qui est loin ?', [fr('les camarades', { ar: 'صَدِيقٌ / أَصْدِقَاءُ', tr: 'ṣadîqun / aṣdiqâʾu', from: 1 }), fr('les frères', { ar: 'لِي إِخْوَةٌ كِبَارٌ', tr: 'lî ikhwatun kibârun' })], 0, '*ulâʾika aṣdiqâʾî*, ceux-là sont mes camarades.', { say: [0] }),
        r('*Ulâʾika* commence par ا, و, ل. Le و…', [fr('ne se prononce pas', { ar: 'أُولَئِكَ', tr: 'ulâʾika' }), fr('se dit « w »', { ar: 'وَلَدٌ وَبِنْتٌ', tr: 'waladun wa-bintun' })], 0, 'On l’écrit, on ne le dit pas : *u-lâ-ʾi-ka*.', { say: { ar: 'أُولَئِكَ', tr: 'ulâʾika' } }),
      ),
      note(
        'Ceux-là',
        [f([0], 'Ceux-ci sont mes frères et ceux-là mes camarades.', 'هَؤُلَاءِ إِخْوَتِي | hâʾulâʾi ikhwatî | ceux-ci (sont) mes frères', 'وَ | wa | et', 'أُولَئِكَ أَصْدِقَائِي | ulâʾika aṣdiqâʾî | ceux-là (sont) mes amis')],
        ['*Dhâlika*, celui-là ; *tilka*, celle-là ; *ulâʾika*, ceux-là ou celles-là.', 'Tous les mots du lointain finissent par *-ka*. Comme si l’on te tirait par la manche : « là-bas, *toi*, regarde ! »'],
      ),
    ),
    scene(
      'Les hommes au portail',
      'savants35',
      [
        'Quatre hommes descendent les marches. Ils marchent lentement. Ils portent des livres contre leur poitrine, comme on porte du pain chaud. Autour, les gens se taisent sans qu’on leur demande.',
        Y([2], 'Ces hommes-là sont de grands savants.'),
        '— Comment sont leurs habits ? demande Marwân.',
        '— Simples. Il y en a un qui a un trou à la manche.',
        '— C’est lui, dit Marwân, très bas. J’ai appris la moitié du Coran avec lui. L’autre moitié, avec sa mère.',
        'L’homme au trou s’arrête sous l’immeuble. Il lève la tête. Il ne peut pas les voir, il fait trop sombre. Il lève quand même la main.',
        '— Il te salue, dit Yûsuf.',
        '— Je sais, dit Marwân, qui a déjà levé la sienne.',
      ],
      choix(
        'Sous le réverbère',
        'Écoute la description.',
        r('Qui sont ces hommes ?', [fr('des savants', { ar: 'عَالِم، عُلَمَاء', tr: 'ʿâlim, pl. ʿulamâʾ', from: 1 }), fr('des riches', { ar: 'غَنِيٌّ / أَغْنِيَاءُ', tr: 'ghaniyyun / aghniyâʾu', from: 1 })], 0, '*ʿulamâʾu*, des savants.', { say: [2] }),
        r('Un seul savant, c’est…', [c({ ar: 'عَالِم، عُلَمَاء', tr: 'ʿâlim, pl. ʿulamâʾ', from: 0 }), c({ ar: 'وَزِير، وُزَرَاء', tr: 'wazîr, pl. wuzarâʾ', from: 0 })], 0, '*ʿâlim*. *Wazîr*, c’est un ministre.'),
        r('*Ulâʾika r-rijâlu*, c’est…', [fr('ces hommes-là', { ar: 'رَجُلٌ / رِجَالٌ', tr: 'rajulun / rijâlun', from: 1 }), fr('ces femmes-là', { ar: 'امْرَأَة، نِسَاء', tr: 'imraʾa, pl. nisâʾ', from: 1 })], 0, '*ar-rijâlu*, les hommes.', { say: [2] }),
      ),
      note(
        'Le moule ʿulamâʾ',
        [f([2], 'Ces hommes-là sont de grands savants.', 'أُولَئِكَ الرِّجَالُ | ulâʾika r-rijâlu | ces hommes-là', 'عُلَمَاءُ | ʿulamâʾu | (sont) des savants', 'كِبَارٌ | kibârun | grands')],
        ['*ʿÂlim, ʿulamâʾ* ; *wazîr, wuzarâʾ* ; *zamîl, zumalâʾ* : *u-a-âʾ*, le même air. Et pas de *tanwîn*.', 'Deuxième air : *ṣadîq, aṣdiqâʾ* ; *qawiyy, aqwiyâʾ* ; *ghanî, aghniyâʾ*.'],
        { words: [{ say: { ar: 'عَالِم، عُلَمَاء', tr: 'ʿâlim, pl. ʿulamâʾ' }, fr: 'un savant, des savants' }, { say: { ar: 'وَزِير، وُزَرَاء', tr: 'wazîr, pl. wuzarâʾ' }, fr: 'un ministre, des ministres' }, { say: { ar: 'قَوِيّ، أَقْوِيَاء', tr: 'qawiyy, pl. aqwiyâʾ' }, fr: 'fort, forts' }] },
      ),
    ),
    scene(
      'Une femme, des femmes',
      'femmes35',
      [
        'La rue change de voix. Des paniers, des poussettes, des rires.',
        Y([3, 0], 'Une femme.'),
        Y([3, 1], 'La femme.'),
        Y([3, 2], 'Des femmes.'),
        '— Trois mots qui ne se ressemblent pas du tout ! dit-il. *Imraʾa*, *marʾa*, *nisâʾ* ?',
        '— Chez nous aussi, dit Jaddî. Un œil, des yeux.',
        'Devant l’immeuble, Maman et Umm Karîm rentrent du marché. Elles se parlent. Vraiment. Avec des verbes. Yûsuf se tait pour écouter. Il en oublie de raconter, et personne ne le lui reproche : Marwân écoute la même chose.',
      ],
      choix(
        'Le mot qui change tout',
        'Un œil, des yeux.',
        r('« Des femmes » ?', [c([3, 2]), c([3, 0])], 0, '*nisâʾun*. Aucune lettre en commun avec *imraʾa* : c’est à retenir tel quel.', { image: 'mere' }),
        r('« La femme » ?', [c([3, 1]), c([3, 0])], 0, '*al-marʾatu* : avec *al-*, le début tombe.', { image: 'etudiante' }),
        r('Écoute. Combien ?', [fr('une', { ar: 'وَاحِد', tr: 'wâḥid' }), fr('plusieurs', { ar: 'جَمْع', tr: 'jamʿ' })], 0, '*imraʾatun*, une femme.', { say: [3, 0] }),
      ),
      note(
        'Imraʾa, nisâʾ',
        [f([3, 2], 'Des femmes.', 'امْرَأَةٌ | imraʾatun | une femme', 'نِسَاءٌ | nisâʾun | des femmes')],
        ['*Imraʾa* sans article, *al-marʾa* avec. *Nisâʾ* sert de pluriel aux deux.', 'La quatrième sourate du Coran s’appelle *an-Nisâʾ*, les femmes.'],
      ),
    ),
    scene(
      'Les mères des croyants',
      'recit35',
      [
        'Le ciel s’éteint, les fenêtres s’allument. Marwân raconte à son tour. Il parle des femmes qui ont vécu ici même, à quelques rues, dans des chambres si basses qu’on touchait le plafond avec la main. L’épouse à qui les compagnons venaient poser leurs questions. Celle qui donnait tout ce qu’elle recevait, le jour même.',
        '— On leur a donné un nom, dit-il.',
        VOISIN([1], 'Les mères des croyants.'),
        'Il ne les décrit pas. Il ne dit ni leur visage, ni leur voix. Il dit ce qu’elles ont fait. Ibrâhîm trouve qu’on les voit très bien quand même.',
      ],
      choix(
        'Un beau nom',
        'Deux noms collés.',
        r('*Ummahât*, c’est le pluriel de…', [W.mere, W.livre], 0, '*umm*, une mère ; *ummahât*, des mères.', { say: [1] }),
        r('De qui sont-elles les mères ?', [fr('des croyants', [1]), fr('des savants', { ar: 'عَالِم، عُلَمَاء', tr: 'ʿâlim, pl. ʿulamâʾ', from: 1 })], 0, '*al-muʾminîna*, les croyants.', { say: [1] }),
        r('*Al-muʾminûna*, ici, devient *al-muʾminîna*. Pourquoi ?', [fr('« des croyants » : il vient en second', { ar: 'الْمُضَاف إِلَيْه', tr: 'al-muḍâf ilayh' }), fr('ce sont des filles', { ar: 'تَاءُ التَّأْنِيث', tr: 'tâʾ at-taʾnîṯ', from: 0, read: 'tâʾ at-taʾnîth' })], 0, 'Le deuxième nom d’un couple passe au « i » : *-ûna* devient *-îna*.', { say: [1] }),
      ),
      note(
        '-ûna, -îna',
        [f([1], 'Les mères des croyants.', 'أُمَّهَاتُ | ummahâtu | les mères', 'الْمُؤْمِنِينَ | l-muʾminîna | des croyants')],
        ['Le « u » de celui qui agit devient « i » quand le nom est en second : *baytu l-imâmi*. Au pluriel, c’est pareil : *-ûna* devient *-îna*.', 'On appelle ainsi les épouses du Prophète ﷺ. C’est le Coran qui leur donne ce titre.'],
      ),
    ),
    scene(
      'Les yeux rendus',
      'nuit35',
      [
        'Il est tard. La rue est vide, à part un chat.',
        '— Un chat comment ? demande Marwân.',
        '— Roux. Avec une oreille cassée. Il marche sur le mur comme si le mur était à lui.',
        '— Merci, dit Marwân. Je le connaissais depuis trois ans. Je le croyais noir.',
        'Il se lève, plie sa couverture. À la porte de sa petite chambre, il se retourne.',
        '— Et toi, Yûsuf ? De quelle couleur es-tu ?',
        'Yûsuf cherche. Il pense à ses cheveux, à sa tunique. Ce n’est pas la question.',
        '— Demande demain, dit-il. Ça change.',
      ],
      oral(
        'Prête tes yeux',
        dire('frere', { ar: 'مَنْ هَذَا ؟ هَذَا وَلَدٌ', tr: 'man hâdhâ ? hâdhâ waladun', from: 0 }, [0], 'Qui est-ce ? Ceux-ci sont mes frères et ceux-là mes camarades.'),
        dire('homme', { ar: 'مَنْ هَذَا ؟ هَذَا رَجُلٌ', tr: 'man hâdhâ ? hâdhâ rajulun', from: 0 }, [2], 'Et là-bas ? Ces hommes-là sont de grands savants.'),
        dire('chat', { ar: 'أَذَلِكَ كَلْبٌ ؟ لَا، ذَلِكَ قِطٌّ', tr: 'a-dhâlika kalbun ? lâ, dhâlika qiṭṭun', from: 0 }, { ar: 'أَذَلِكَ كَلْبٌ ؟ لَا، ذَلِكَ قِطٌّ', tr: 'a-dhâlika kalbun ? lâ, dhâlika qiṭṭun', from: 1 }, 'Est-ce un chien, là-bas ? Non, c’est un chat.'),
      ),
    ),
  ],
  words: [
    { place: 'Sur le toit', items: [W.frere, W.ami, W.lune, W.grandpere, W.verre] },
    { place: 'Dans la rue', items: [W.homme, mot(W.homme, { image: 'etudiante', say: { ar: 'امْرَأَةٌ / الْمَرْأَةُ / نِسَاءٌ', tr: 'imraʾatun / al-marʾatu / nisâʾun', from: 0 }, fr: 'une femme' }), W.mosquee, W.chat] },
    { place: 'Contre leur cœur', items: [W.livre, W.pain, W.mere] },
  ],
  small: [petit({ ar: 'أُولَئِكَ', tr: 'ulâʾika' }, 'ceux-là, celles-là'), petit({ ar: 'تِلْكَ', tr: 'tilka' }, 'celle-là'), petit({ ar: 'ذَلِكَ', tr: 'dhâlika' }, 'celui-là'), petit({ ar: 'ضَعِيف، ضِعَاف، ضُعَفَاء', tr: 'ḍaʿîf, pl. ḍiʿâf, ḍuʿafâʾ' }, 'faible, faibles'), petit({ ar: 'ذَاكَ، ذَلِكَ', tr: 'ḏâka, ḏâlika', from: 0, to: 1, read: 'dhâka, dhâlika' }, 'celui-là (deux formes)'), petit({ ar: 'خَالٌ، خَالَةٌ', tr: 'khâl, khâla' }, 'oncle, tante maternels')],
  keep: [
    'De près *hâʾulâʾi*, de loin *ulâʾika*.',
    '*Imraʾa*, une femme ; *nisâʾ*, des femmes.',
    '*ʿUlamâʾ, wuzarâʾ, zumalâʾ* : le même air, sans *tanwîn*.',
    'En seconde place, *-ûna* devient *-îna*.',
  ],
  writing: {
    copy: [[0], [2], [1]],
    tip: 'أُولَئِكَ : le و s’écrit et ne se dit pas ; le long « â » après le ل se dit et ne s’écrit pas. Un partout.',
    dictation: [
      ecrit([3, 0], 'Une femme.'),
      ecrit([3, 2], 'Des femmes.'),
      ecrit([1], 'Les mères des croyants.'),
      ecrit([2], 'Ces hommes-là sont de grands savants.'),
      ecrit([0], 'Ceux-ci sont mes frères et ceux-là mes camarades.'),
    ],
  },
  challenge: [
    r('Au bout de la rue, des gens. Tu les montres.', [c({ ar: 'أُولَئِكَ', tr: 'ulâʾika' }), c({ ar: 'هَؤُلَاءِ', tr: 'hâʾulâʾi' })], 0, '*ulâʾika*, ceux-là.', { image: 'homme' }),
    r('Écoute. De qui parle-t-on ?', [fr('des mères', W.mere.say), fr('des hommes', { ar: 'رَجُلٌ / رِجَالٌ', tr: 'rajulun / rijâlun', from: 1 })], 0, '*ummahâtu l-muʾminîna*.', { say: [1] }),
    r('« Des ministres » ?', [c({ ar: 'وَزِير، وُزَرَاء', tr: 'wazîr, pl. wuzarâʾ', from: 1 }), c({ ar: 'عَالِم، عُلَمَاء', tr: 'ʿâlim, pl. ʿulamâʾ', from: 1 })], 0, '*wuzarâʾ*.'),
    r('Écoute. Un ou plusieurs ?', [fr('plusieurs', { ar: 'جَمْع', tr: 'jamʿ' }), fr('un', { ar: 'مُفْرَد', tr: 'mufrad' })], 0, '*nisâʾun*, des femmes.', { say: [3, 2] }),
    r('« Ces hommes-là sont de grands savants. »', [c([2]), c([0])], 0, '*ulâʾika r-rijâlu ʿulamâʾu kibârun*.', { image: 'homme' }),
    r('*Baytu l-…*, « la maison des enseignants » ?', [fr('mudarrisîna', { ar: 'أُمَّهَاتُ الْمُؤْمِنِينَ', tr: 'ummahâtu l-muʾminîna' }), fr('mudarrisûna', { ar: 'أَزْوَاجُهُنَّ مُدَرِّسُونَ', tr: 'azwâjuhunna mudarrisûna' })], 0, 'En second, c’est *-îna*, comme dans *ummahâtu l-muʾminîna*.', { say: { ar: 'أُمَّهَاتُ الْمُؤْمِنِينَ', tr: 'ummahâtu l-muʾminîna' } }),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Ceux-là, les plus proches',
    before: 'Le mot du lointain sert aussi à dire le respect : ceux-là, si haut. Voici *ulâʾika* dans un verset de trois mots.',
    ar: 'أُولَئِكَ الْمُقَرَّبُونَ',
    tr: 'ulâʾika l-muqarrabûna',
    fr: 'Ceux-là sont les rapprochés d’Allah,',
    source: 'Coran, sourate al-Wâqiʿa (56), verset 11',
    recited: '056-011',
    after: 'Tu reconnais *qarîb*, proche, dans *muqarrabûna* : « ceux qui ont été rapprochés ». Loin par le mot, proches par la place. Le récitant s’arrête : on entend *al-muqarrabûn*.',
  },
  next: 'Dimanche matin. Le panier à linge fait un bruit. On soulève un drap : la poule. « Demain, dit Maman, c’est lessive. Que ferez-vous ? » Chacun trouve soudain le plafond très intéressant.',
  grammar: [
    {
      title: 'Montrer, de près et de loin',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['', 'Lui', 'Elle', 'Eux, elles'],
          rows: [
            ['près', 'هَذَا (hâdhâ)', 'هَذِهِ (hâdhihi)', 'هَؤُلَاءِ (hâʾulâʾi)'],
            ['loin', 'ذَلِكَ (dhâlika)', 'تِلْكَ (tilka)', 'أُولَئِكَ (ulâʾika)'],
          ],
        },
      ],
    },
    {
      title: 'Deux airs pour les pluriels en -âʾ',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['u – a – âʾ', 'a – i – âʾ'],
          rows: [
            ['عُلَمَاءُ (ʿulamâʾ), savants', 'أَصْدِقَاءُ (aṣdiqâʾ), amis'],
            ['وُزَرَاءُ (wuzarâʾ), ministres', 'أَقْوِيَاءُ (aqwiyâʾ), forts'],
            ['زُمَلَاءُ (zumalâʾ), camarades', 'أَغْنِيَاءُ (aghniyâʾ), riches'],
          ],
        },
      ],
    },
  ],
  terms: [{ ar: 'اسْمُ الْإِشَارَةِ لِلْبَعِيدِ', tr: 'ism al-ishâra li-l-baʿîd', fr: 'le mot qui montre au loin' }],
} satisfies Story
