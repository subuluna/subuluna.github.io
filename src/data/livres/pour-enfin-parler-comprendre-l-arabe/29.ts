/** Chapitre 29, « Qui est sorti ? » : la phrase qui commence par le verbe, une récréation vue par Papa et une ambulance grise. Les numéros sont ceux de `courses/…/29.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { I, PAPA, Y, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  spelled: {"0": ["kharaja Muḥammadun mina l-faṣli"], "1": ["kharajat Âminatu mina l-bayti"], "2": ["dhahabati l-mudarrisatu ilâ l-faṣli"], "3": ["dhahabat ummî ilâ l-mustashfâ"], "5": ["kharajat ukhtî mina l-bayti"], "6": ["as-sayyâratu llatî kharajat mina l-mustashfâ l-âna li-ṭ-ṭabîbi l-jadîdi"], "7": ["al-fatâ lladhî kharaja mina l-masjidi l-âna bnu l-muʾadhdhini"]},
  host: 'Ibrâhîm',
  cover: {
    decor: 'cloche29',
    text: [
      'Quand la cloche sonne, l’école se vide comme un sac de billes. Papa, debout au milieu de la cour, tourne sur lui-même. Il voit des enfants qui sortent, une dame qui entre, un ballon qui passe. Il demande : « C’est qui ? D’où vient-elle ? »',
      'L’arabe aime commencer par l’action. D’abord ce qui se passe, ensuite qui le fait : *kharaja Muḥammadun*, mot à mot « est sorti Muḥammad ». Comme quand on raconte une aventure : *Et soudain surgit…*',
    ],
    people: [
      { who: 'ibrahim', text: 'présente tout le monde, très officiel.' },
      { who: 'papa', text: 'n’a pas assez de deux yeux.' },
      { who: 'yusuf', text: 'cherche quelqu’un dans la foule.' },
    ],
    goals: ['commencer une phrase par le verbe', 'accorder : *kharaja* ou *kharajat*', 'poser la question « qui est la fille qui… ? »'],
  },
  scenes: [
    scene(
      'L’action d’abord',
      'sortie29',
      [
        'Ibrâhîm grimpe sur le banc et annonce, comme au stade :',
        I([0], 'Muḥammad est sorti de la classe.'),
        '— Je vois, dit Papa. Le petit avec un dinosaure.',
        I([2], 'L’enseignante est allée en classe.'),
        '— Elle est courageuse.',
        I([4], 'L’étudiante s’est assise dans la classe.'),
        '— Pourquoi ne sort-elle pas ?',
        'Par la fenêtre, on voit Khadîja, seule à son pupitre. Elle a sorti son ruban et sa colle. Il y a une file devant elle : un cartable sans anse, une sandale bâillante, un cerf-volant très malade. Khadîja soigne.',
      ],
      choix(
        'Dans la cour',
        'Trouve qui fait quoi.',
        r('Qui est sorti ?', [fr('Muḥammad', { ar: 'مُحَمَّدٌ', tr: 'muḥammadun' }), fr('l’enseignante', { ar: 'مُدَرِّسَةٌ', tr: 'mudarrisatun' })], 0, '*kharaja Muḥammadun*, Muḥammad est sorti.', { say: [0] }),
        r('Où l’étudiante s’est-elle assise ?', [W.classe, W.maison], 0, '*fî l-faṣli*, dans la classe.', { say: [4] }),
        r('Quel mot vient en premier ?', [fr('l’action', { ar: 'خَرَجَ', tr: 'kharaja' }), fr('la personne', { ar: 'مُحَمَّدٌ', tr: 'muḥammadun' })], 0, '*kharaja Muḥammadun* : l’action, puis celui qui la fait.', { say: [0] }),
      ),
      note(
        'L’action, celui qui agit, le reste',
        [f([0], 'Muḥammad est sorti de la classe.', 'خَرَجَ | kharaja | est sorti', 'مُحَمَّدٌ | Muḥammadun | Muḥammad', 'مِنَ الْفَصْلِ | mina l-faṣli | de la classe')],
        ['Tu connaissais les phrases qui commencent par un nom : *al-baytu kabîrun*. En voici une qui commence par un verbe.', 'Celui qui agit finit par « u » : *Muḥammadun*, *al-mudarrisatu*, *aṭ-ṭâlibatu*.'],
      ),
    ),
    scene(
      'Le t et son i',
      'femmes29',
      [
        'Papa sort un carnet. Il a compris le principe. Il écrit *kharaja* pour Muḥammad. Puis il hésite, le stylo en l’air.',
        I([1], 'Âmina est sortie de la maison.'),
        '— Avec un *t* ! dit Papa. Parce que c’est elle.',
        '— *Kharajat*, dit Ibrâhîm. Bravo.',
        '— Et là, tu avais dit *dhahabati*. Avec un *i*. J’ai entendu.',
        'Ibrâhîm réfléchit. Il l’a toujours dit comme ça, sans y penser. C’est Yûsuf, le nez en l’air, qui trouve :',
        '— Essaie de dire *dhahabat l-mudarrisa*. Tu vois ? Tu t’étouffes. Le *i*, c’est pour respirer.',
        Y([5], 'Ma sœur est sortie de la maison.'),
        '— Justement, ajoute-t-il, où est-elle passée ?',
      ],
      choix(
        'Avec ou sans « t » ?',
        'Regarde qui agit.',
        r('*… Âminatu mina l-bayti.* Quel début ?', [fr('kharajat', { ar: 'ذَهَبَ، ذَهَبَتْ', tr: 'ḏahaba, ḏahabat', from: 1, read: 'dhahabat' }), fr('kharaja', { ar: 'خَرَجَ', tr: 'kharaja' })], 0, '*kharajat Âminatu*, Âmina est sortie.', { say: [1] }),
        r('Écoute. Qui est sorti ?', [W.soeur, W.frere], 0, '*kharajat ukhtî*, ma sœur est sortie.', { say: [5] }),
        r('D’où sort-elle ?', [W.maison, W.mosquee], 0, '*mina l-bayti*, de la maison.', { say: [5] }),
      ),
      note(
        'Un « i » pour respirer',
        [f([2], 'L’enseignante est allée en classe.', 'ذَهَبَتِ | dhahabati | est allée', 'الْمُدَرِّسَةُ | l-mudarrisatu | l’enseignante', 'إِلَى الْفَصْلِ | ilâ l-faṣli | à la classe')],
        ['Le « t » du féminin n’a pas de voyelle. Devant *al-*, deux sons sans voyelle se cognent. L’arabe glisse un petit « i » : *dhahabati l-mudarrisatu*.', 'Devant un prénom, rien ne se cogne : *kharajat Âminatu*.'],
      ),
    ),
    scene(
      'La voiture qui roule trop vite',
      'ambulance29',
      [
        'Une voiture grise passe devant la grille. Elle ne ralentit pas. Dedans, il y a une tête blanche au volant, et une tresse sur le siège arrière.',
        I([6], 'La voiture qui vient de sortir de l’hôpital est au nouveau médecin.'),
        '— C’est le docteur Saʿîd, dit Yûsuf. Et la tresse… c’est Laylâ !',
        'Papa devient tout blanc. Il attrape le bras de Yûsuf.',
        '— Pourquoi votre sœur est-elle dans la voiture d’un médecin ?',
        'Personne ne sait. Ibrâhîm cherche une phrase qui rassure. Il n’en trouve qu’une, et ce n’est pas la bonne :',
        I([3], 'Ma mère est allée à l’hôpital.'),
        '— QUOI ? dit Papa.',
      ],
      choix(
        'Pas de panique',
        'Lis lentement, coupe la phrase.',
        r('D’où sort la voiture ?', [W.hopital, W.ecole], 0, '*mina l-mustashfâ*, de l’hôpital.', { say: [6] }),
        r('À qui est-elle ?', [fr('au nouveau médecin', { ar: 'طَبِيب', tr: 'ṭabîb' }), fr('au directeur', { ar: 'مُدِير', tr: 'mudîr' })], 0, '*li-ṭ-ṭabîbi l-jadîdi*, au nouveau médecin.', { say: [6] }),
        r('Qui est allé à l’hôpital ?', [W.mere, W.pere], 0, '*dhahabat ummî*, ma mère est allée.', { say: [3] }),
      ),
      note(
        'La voiture qui est sortie',
        [f([6], 'La voiture qui vient de sortir de l’hôpital est au nouveau médecin.', 'السَّيَّارَةُ | as-sayyâratu | la voiture', 'الَّتِي خَرَجَتْ مِنَ الْمُسْتَشْفَى الْآنَ | llatî kharajat mina l-mustashfâ l-âna | qui est sortie de l’hôpital maintenant', 'لِلطَّبِيبِ الْجَدِيدِ | li-ṭ-ṭabîbi l-jadîdi | est au nouveau médecin')],
        ['*Sayyâra* est féminin : on dit donc *allatî*, puis *kharajat*, avec son « t ». Une voiture, en arabe, sort comme une dame.'],
      ),
    ),
    scene(
      'Le fils du muezzin',
      'grille29',
      [
        'Papa court déjà. À la grille, un jeune homme lui barre le passage, les bras ouverts, essoufflé.',
        Y([7], 'Le jeune homme qui vient de sortir de la mosquée est le fils du muezzin.'),
        '— C’est Ṭalḥa, dit Yûsuf, il sait toujours tout.',
        'Ṭalḥa parle vite, avec les mains. Ibrâhîm traduit, un mot sur deux, le front plissé. Maman, le genou. Le docteur, une pommade. Laylâ, pour traduire. Tout va bien.',
        'Papa s’assoit sur le trottoir. Il s’assoit pour de bon, les jambes devant lui, comme un enfant. Le fils du muezzin s’assoit à côté. Ils ne se parlent pas. Au bout d’un moment, Ṭalḥa sort deux dattes de sa poche.',
        'Il en garde une.',
      ],
      choix(
        'Qui est-ce ?',
        'Relie la personne à ce qu’elle a fait.',
        r('D’où sort le jeune homme ?', [W.mosquee, W.marche], 0, '*mina l-masjidi*, de la mosquée.', { say: [7] }),
        r('De qui est-il le fils ?', [fr('du muezzin', { ar: 'مُؤَذِّنٌ', tr: 'muʾadhdhin' }), fr('du directeur', { ar: 'مُدِير', tr: 'mudîr' })], 0, '*ibnu l-muʾadhdhini*. Le muezzin est celui qui appelle à la prière.', { say: [7] }),
        r('Pour lui, on dit…', [c({ ar: 'الَّذِي', tr: 'alladhî' }), c({ ar: 'الَّتِي', tr: 'allatî' })], 0, '*al-fatâ lladhî kharaja*.', { image: 'garcon' }),
      ),
      note(
        'Fatâ, fatât',
        [f([7], 'Le jeune homme qui vient de sortir de la mosquée est le fils du muezzin.', 'الْفَتَى | al-fatâ | le jeune homme', 'الَّذِي خَرَجَ مِنَ الْمَسْجِدِ الْآنَ | lladhî kharaja mina l-masjidi l-âna | qui est sorti de la mosquée maintenant', 'ابْنُ الْمُؤَذِّنِ | bnu l-muʾadhdhini | est le fils du muezzin')],
        ['*Al-fatâ*, le jeune homme ; *al-fatât*, la jeune fille. *Fatâ* finit par un ى sans points, comme *mustashfâ* : il ne bouge jamais.'],
        { words: [{ say: { ar: 'فَتًى', tr: 'fatâ' }, fr: 'un jeune homme' }, { say: { ar: 'مُؤَذِّنٌ', tr: 'muʾadhdhin' }, fr: 'un muezzin' }, { say: { ar: 'الْآنَ', tr: 'al-âna' }, fr: 'maintenant' }] },
      ),
    ),
    scene(
      'La question du soir',
      'devant29',
      [
        'Quand ils reviennent en classe chercher les cartables, Khadîja est toujours là. Mais elle a changé de place. Elle est debout, et devant elle, sur la petite chaise, il y a Maman, une jambe allongée, un bandage au genou.',
        '— Le docteur a dit de ne pas monter d’escalier aujourd’hui, explique Laylâ. Alors on t’a attendu ici.',
        'Papa s’approche de Maman. Il voudrait la gronder, il l’embrasse sur le front. Puis il regarde la petite réparatrice, sa colle, son ruban, et la file vide.',
        PAPA([8], 'Qui est la jeune fille qui s’est assise devant l’enseignante ?'),
        'C’est une phrase entière. Longue. Avec *allatî*, et un « t », et tout. Il l’a dite sans carnet.',
        'Ibrâhîm applaudit si fort que la cloche se remet à sonner toute seule.',
      ],
      oral(
        'Le journal de la cour',
        dire('garcon', { ar: 'مَنْ خَرَجَ مِنَ الْفَصْلِ ؟', tr: 'man kharaja mina l-faṣli ?' }, [0], 'Qui est sorti de la classe ? Muḥammad est sorti de la classe.'),
        dire('soeur', { ar: 'مَنْ خَرَجَ مِنَ الْفَصْلِ ؟', tr: 'man kharaja mina l-faṣli ?' }, [5], 'Et de la maison ? Ma sœur est sortie de la maison.'),
        dire('hopital', { ar: 'أَيْنَ ذَهَبْتَ؟', tr: 'ayna dhahabta ?' }, [3], 'Et ta mère, où ? Ma mère est allée à l’hôpital.'),
      ),
    ),
  ],
  words: [
    { place: 'À l’école', items: [W.classe, W.ecole, W.garcon, W.professeur] },
    { place: 'La famille', items: [W.soeur, W.frere, W.mere, W.pere] },
    { place: 'En ville', items: [W.maison, W.mosquee, W.marche, W.hopital, W.voiture, W.arbre] },
  ],
  small: [petit({ ar: 'فَتًى', tr: 'fatâ' }, 'un jeune homme'), petit({ ar: 'مُؤَذِّنٌ', tr: 'muʾadhdhin' }, 'un muezzin'), petit({ ar: 'عَمَّة', tr: 'ʿamma' }, 'tante paternelle'), petit({ ar: 'خَالَة', tr: 'khâla' }, 'tante maternelle'), petit({ ar: 'بَعْدَ', tr: 'baʿda' }, 'après'), petit({ ar: 'صَدِيق', tr: 'ṣadîq' }, 'un ami'), petit({ ar: 'فَلَّاح', tr: 'fallâḥ' }, 'un paysan'), petit({ ar: 'شَارِع', tr: 'shâriʿ' }, 'une rue')],
  keep: [
    'L’action d’abord : *kharaja Muḥammadun*.',
    'Elle agit : le verbe prend « t », *kharajat Âminatu*.',
    'Devant *al-*, le « t » respire : *dhahabati l-mudarrisatu*.',
    '*Allatî* et *kharajat* vont ensemble, *alladhî* et *kharaja* aussi.',
  ],
  writing: {
    copy: [[0], [1], [3]],
    tip: 'الْفَتَى finit par ى, un « y » sans points qui se lit « â ». Au féminin, الْفَتَاة, l’alif revient et le ة se pose.',
    dictation: [
      ecrit([0], 'Muḥammad est sorti de la classe.'),
      ecrit([5], 'Ma sœur est sortie de la maison.'),
      ecrit([3], 'Ma mère est allée à l’hôpital.'),
      ecrit([4], 'L’étudiante s’est assise dans la classe.'),
      ecrit([2], 'L’enseignante est allée en classe.'),
    ],
  },
  challenge: [
    r('« Ma sœur est sortie de la maison. »', [c([5]), c([0])], 0, '*kharajat ukhtî mina l-bayti*.', { image: 'soeur' }),
    r('Écoute. Où est-elle allée ?', [W.hopital, W.classe], 1, '*ilâ l-faṣli*, en classe.', { say: [2] }),
    r('Écoute. Qui s’est assis ?', [fr('une étudiante', { ar: 'طَالِبَة', tr: 'ṭâliba' }), fr('un étudiant', { ar: 'مَنْ هَذَا ؟ هَذَا طَالِبٌ', tr: 'man hâdhâ ? hâdhâ ṭâlibun', from: 1 })], 0, '*jalasati ṭ-ṭâlibatu*.', { say: [4] }),
    r('Quelle phrase commence par un verbe ?', [c([1]), c({ ar: 'الْبَيْتُ كَبِيرٌ', tr: 'al-baytu kabîrun' })], 0, '*kharajat Âminatu…*'),
    r('*As-sayyâratu … kharajat* : quel « qui » ?', [c({ ar: 'الَّتِي', tr: 'allatî' }), c({ ar: 'الَّذِي', tr: 'alladhî' })], 0, '*as-sayyâratu llatî kharajat*.', { image: 'voiture' }),
    r('« Le jeune homme » :', [c({ ar: 'فَتًى', tr: 'fatâ' }), c({ ar: 'طِفْل', tr: 'ṭifl' })], 0, '*fatâ*. *Ṭifl* est un petit enfant.', { image: 'garcon' }),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Et l’homme dit',
    before: 'Une phrase qui commence par l’action, *qâla*, « il a dit », puis celui qui agit, et une question que tu connais presque : *mâ lahâ*, « qu’a-t-elle ? ». Elle, c’est la terre du chapitre 28.',
    ar: 'وَقَالَ الْإِنسَانُ مَا لَهَا',
    tr: 'wa-qâla l-insânu mâ lahâ',
    fr: 'et que l’homme dira : « Qu’a-t-elle ? »',
    source: 'Coran, sourate az-Zalzala (99), verset 3',
    recited: '099-003',
    after: '*Qâla*, l’action ; *al-insânu*, l’être humain, avec le « u » de celui qui agit. *Lahâ*, « à elle », comme dans *ukhtî lahâ ṭiflun*. Le verbe est au passé, mais il parle de ce Jour qui vient : c’est aussi certain que si c’était fait.',
  },
  next: 'Papa a trouvé un travail. Il commence demain. « À quelle heure tu pars ? » demande Ibrâhîm. Papa regarde sa montre, regarde Ibrâhîm, et avoue une chose terrible : il ne sait pas dire l’heure.',
  grammar: [
    {
      title: 'Deux sortes de phrases',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Elle commence par…', 'Exemple', 'En français'],
          rows: [
            ['un nom', 'الْبَيْتُ كَبِيرٌ (al-baytu kabîrun)', 'La maison est grande.'],
            ['un verbe', 'خَرَجَ مُحَمَّدٌ (kharaja Muḥammadun)', 'Muḥammad est sorti.'],
          ],
        },
        { type: 'p', text: 'Avec le verbe en tête, tu n’as que deux choix : *kharaja* s’il agit, *kharajat* si elle agit.' },
      ],
    },
    {
      title: 'La longue phrase, pas à pas',
      level: 2,
      blocks: [
        { type: 'p', text: 'مَنِ الْفَتَاةُ الَّتِي جَلَسَتْ أَمَامَ الْمُدَرِّسَةِ ؟ Commence par la question : *mani l-fatâtu ?*, qui est la jeune fille ? Puis ce qu’elle a fait : *allatî jalasat*, qui s’est assise. Puis où : *amâma l-mudarrisati*, devant l’enseignante.' },
      ],
    },
  ],
  terms: [
    { ar: 'الْفِعْلُ', tr: 'al-fiʿl', fr: 'le verbe, l’action' },
    { ar: 'الْفَاعِلُ', tr: 'al-fâʿil', fr: 'celui qui agit' },
  ],
} satisfies Story
