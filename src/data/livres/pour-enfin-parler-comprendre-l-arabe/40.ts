/** Chapitre 40, « Après le cours » : moi, toi, nous, vous, et la voix d'Ibrâhîm en haut du minaret. Les numéros sont ceux de `courses/…/40.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { DAME, L, Y, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Yûsuf',
  cover: {
    decor: 'sortie40',
    text: [
      'Il manque un petit frère. Ce n’est pas la première fois. D’habitude, on suit les miettes. Aujourd’hui, pas de miettes, pas de poule, pas de traces de colle. Rien qu’un cartable sur le trottoir, posé bien droit, avec un mot dessus : *je reviens*.',
      'Pour enquêter, il faut parler à tout le monde : à toi, à vous, à elles. C’est le jour de sortir toutes les étiquettes de la boîte et de vérifier qu’elles collent.',
    ],
    people: [
      { who: 'yusuf', text: 'mène l’enquête.' },
      { who: 'layla', text: 'regarde sa montre toutes les minutes.' },
      { who: 'ibrahim', text: 'est plus haut qu’on ne croit.' },
    ],
    goals: ['revoir « moi, toi, nous, vous »', 'dire « après le cours » : *baʿda d-darsi*', 'distinguer *adhân* et *âdhân*'],
  },
  scenes: [
    scene(
      'Le cartable',
      'cartable40',
      [
        'La directrice de l’école d’à côté passe avec sa liste. Elle voit Laylâ, Zaynab et Fâṭima, plantées devant le cartable.',
        DAME([0], 'Où est votre frère, ô sœurs ?'),
        '— C’est surtout le mien, dit Laylâ. Il est sorti il y a vingt-deux minutes.',
        DAME([1], 'Ta montre est belle, ô Leïla.'),
        'Laylâ regarde son poignet. C’est la montre de Maman, celle qu’on a cherchée sous tous les lits. Maman la lui a mise au bras ce matin, sans un mot, en faisant semblant de regarder ailleurs.',
        '— Oui, dit-elle. Vingt-trois minutes, maintenant.',
      ],
      choix(
        'Votre, ton',
        'Regarde qui l’on interroge.',
        r('*Akhûkunna*. Le frère de qui ?', [fr('de vous, les filles', { ar: 'أَنْتُنَّ', tr: 'antunna' }), fr('d’elles', { ar: 'هُنَّ', tr: 'hunna' })], 0, '*-kunna*, votre.', { say: [0] }),
        r('Comment est la montre ?', [fr('belle', { ar: 'الْعَرَبِيَّةُ لُغَةٌ جَمِيلَةٌ', tr: 'al-ʿarabiyyatu lughatun jamîlatun' }), fr('cassée', { ar: 'الْكُرْسِيُّ مَكْسُورٌ', tr: 'al-kursiyyu maksûrun' })], 0, '*jamîlatun*, belle : *sâʿa* est féminin.', { say: [1] }),
        r('« Ta montre », à une fille ?', [c([1]), c({ ar: 'تِلْكَ السَّاعَةُ مِنْ سُوِيسْرَا', tr: 'tilka s-sâʿatu min Suwisrâ' })], 0, '*sâʿatuki*, avec *-ki*.', { image: 'montre' }),
      ),
      note(
        'Akhû-',
        [f([0], 'Où est votre frère, ô sœurs ?', 'أَيْنَ | ayna | où (est)', 'أَخُوكُنَّ | akhûkunna | votre frère', 'يَا أَخَوَاتُ | yâ akhawâtu | ô sœurs')],
        ['*Akh*, un frère, s’allonge devant une étiquette : *akhû-ka*, *akhû-kunna*. *Ab*, le père, fait pareil : *abû-ka*. Seul « mon » n’y touche pas : *akhî*, *abî*.'],
      ),
    ),
    scene(
      'Les suspects',
      'enquete40',
      [
        'Yûsuf interroge le muret, puis Maḥmûd, assis dessus.',
        Y([4], 'Je suis sorti après le cours.'),
        '— Et lui ?',
        '— Avant, dit Maḥmûd. Il courait. Il se bouchait les oreilles.',
        'Au coin, un groupe de femmes sort d’une ruelle.',
        Y([2], 'Vous êtes parties à la mosquée ?'),
        DAME([3], 'Nous sommes musulmanes.'),
        '— Bien sûr que nous y sommes allées, mon garçon, il est l’heure ! Et ton petit frère aussi. Il est passé devant nous en criant : « Ha ! Ha ! »',
        '— Il riait ?',
        '— Non, dit la dame. Il s’entraînait.',
      ],
      choix(
        'Témoignages',
        'Qui dit quoi ?',
        r('Quand Yûsuf est-il sorti ?', [fr('après le cours', { ar: 'بَعْدَ', tr: 'baʿda' }), fr('avant le cours', { ar: 'قَبْلَ', tr: 'qabla' })], 0, '*baʿda d-darsi*, après le cours.', { say: [4] }),
        r('Où les femmes sont-elles allées ?', [W.mosquee, W.marche], 0, '*ilâ l-masjidi*, à la mosquée.', { say: [2] }),
        r('*Naḥnu muslimâtun*. Qui parle ?', [fr('des femmes', [3]), fr('des hommes', { ar: 'نَحْنُ مُسْلِمُونَ', tr: 'naḥnu muslimûna' })], 0, '*-âtun* : des femmes. Des hommes diraient *naḥnu muslimûna*.', { say: [3] }),
      ),
      note(
        'Après le cours',
        [f([4], 'Je suis sorti après le cours.', 'خَرَجْتُ | kharajtu | je suis sorti', 'بَعْدَ | baʿda | après', 'الدَّرْسِ | d-darsi | le cours')],
        ['*Qabla* et *baʿda* se collent au nom comme le premier mot d’un couple : *baʿda d-darsi*, *qabla ṣ-ṣalâti*.', 'Pour une question, il suffit de monter la voix, comme en français : *antunna dhahabtunna ilâ l-masjidi ?*'],
        { words: [{ say: { ar: 'دَرْس', tr: 'dars' }, fr: 'un cours, une leçon' }, { say: { ar: 'دُرُوس', tr: 'pl. durûs' }, fr: 'des cours' }] },
      ),
    ),
    scene(
      'Une seule voyelle',
      'oreilles40',
      [
        '— Les oreilles bouchées, réfléchit Laylâ. *Âdhân*, les oreilles. Pourquoi se boucher… Oh.',
        'Elle écrit deux mots sur le trottoir, à la craie. Ils se ressemblent comme deux gouttes d’eau.',
        L([5, 0], 'L’appel à la prière.'),
        L([5, 1], 'Des oreilles.'),
        '— Celui qui appelle met ses mains sur ses oreilles, dit-elle. Pour s’entendre lui-même.',
        'Ils lèvent la tête, tous en même temps. En haut du minaret, contre le ciel, il y a Ḥusayn. Et à côté de Ḥusayn, une petite tache orange.',
      ],
      choix(
        'Court ou long ?',
        'Tout est dans le premier son.',
        r('Écoute. Que montre-t-on ?', [W.oreille, W.mosquee], 0, '*âdhân*, avec un long « â » : des oreilles.', { say: [5, 1] }),
        r('« L’appel à la prière » ?', [c([5, 0]), c([5, 1])], 0, '*adhân*, tout court au début.', { image: 'appel' }),
        r('Pourquoi met-il ses mains là ?', [fr('pour les oreilles', [5, 1]), fr('pour le cours', { ar: 'دَرْس', tr: 'dars' })], 0, 'Les mains aux oreilles : *âdhân* pour l’*adhân*.'),
      ),
      note(
        'Adhân, âdhân',
        [f([5, 1], 'Des oreilles.', 'أَذَانٌ | adhân | l’appel', 'آذَانٌ | âdhân | des oreilles')],
        ['Le petit toit sur l’alif, آ, vaut une hamza et un long « â ». *Udhun*, une oreille ; *âdhân*, des oreilles.', 'Les deux mots sont cousins : l’appel, c’est ce qui entre par l’oreille.'],
        { mouth: 'Tiens le premier « â » de *âdhân* deux fois plus longtemps. Et sors un peu la langue pour *dh*.' },
      ),
    ),
    scene(
      'Le premier appel d’Ibrâhîm',
      'minaret40',
      [
        'La voix de Ḥusayn monte la première, ronde, sûre. Il ne laisse pas sa place : l’appel, c’est lui. Mais quand il a fini, il se penche, il dit quelque chose à l’oreille d’Ibrâhîm, et il éteint le micro.',
        'Alors, pour les pigeons, pour les antennes, pour trois passants et une sœur qui a cessé de regarder l’heure, une toute petite voix recommence depuis le début.',
        'Elle se trompe au milieu. Elle s’arrête. On n’entend plus rien. En bas, Laylâ porte ses mains à ses propres oreilles.',
        'La voix reprend, juste au bon endroit.',
      ],
      choix(
        'Là-haut',
        'Les mots de l’appel.',
        r('*Ḥayya ʿalâ ṣ-ṣalâh*, c’est…', [fr('venez à la prière', { ar: 'حَيَّ عَلَى الصَّلَاةِ', tr: 'ḥayya ʿalâ ṣ-ṣalâh' }), fr('sortez de la classe', { ar: 'خَرَجْتُ بَعْدَ الدَّرْسِ', tr: 'kharajtu baʿda d-darsi' })], 0, 'Une phrase de l’appel : « venez à la prière ».'),
        r('« Nous sommes musulmanes » ?', [c([3]), c([2])], 0, '*naḥnu muslimâtun*.', { image: 'fille' }),
        r('Où est Ibrâhîm ?', [W.mosquee, W.ecole], 0, '*masjidun*, la mosquée.', { say: W.mosquee.say }),
      ),
      note(
        'Moi, nous',
        [f([3], 'Nous sommes musulmanes.', 'نَحْنُ | naḥnu | nous', 'مُسْلِمَاتٌ | muslimâtun | (sommes) musulmanes')],
        ['Celui qui parle n’a que deux mots : *anâ*, moi, et *naḥnu*, nous. Homme ou femme, seul ou à cent. C’est le coin le plus reposant du tableau.'],
      ),
    ),
    scene(
      'Le mot sur le cartable',
      'nuit40',
      [
        'Il redescend, les genoux blancs de chaux. Il a l’air d’avoir vu quelque chose de très grand et de ne pas savoir où le ranger.',
        '— On t’a cherché partout, dit Yûsuf.',
        '— J’avais laissé un mot.',
        '— *Je reviens*. D’où ?',
        '— Je ne savais pas l’écrire, dit Ibrâhîm.',
        'Laylâ ramasse le cartable. Elle sort sa craie. Sur le trottoir, sous les deux mots jumeaux, elle en ajoute un troisième. *Al-miʾdhana*, le minaret. Il le recopie dans sa paume, pour la prochaine fois.',
      ],
      oral(
        'L’enquête',
        dire('frere', [0], { ar: 'هَيَّا بِنَا إِلَى الْمَسْجِدِ', tr: 'hayyâ binâ ilâ l-masjidi' }, 'Où est votre frère, ô sœurs ? Allons à la mosquée !'),
        dire('livre', { ar: 'مَتَى', tr: 'matâ' }, [4], 'Quand ? Je suis sorti après le cours.'),
        dire('fille', { ar: 'مَنْ أَنْتُنَّ يَا أَخَوَاتُ؟', tr: 'man antunna yâ akhawâtu' }, [3], 'Qui êtes-vous, ô sœurs ? Nous sommes musulmanes.'),
      ),
    ),
  ],
  words: [
    { place: 'À la sortie', items: [W.ecole, W.frere, W.fille, W.montre, W.livre] },
    { place: 'Là-haut', items: [W.mosquee, W.appel, W.oreille] },
    { place: 'Dans la rue', items: [W.marche, W.main, W.annee] },
  ],
  small: [petit({ ar: 'ضَمِير، ضَمَائِر', tr: 'ḍamîr, pl. ḍamâʾir' }, 'un pronom'), petit({ ar: 'نَحْنُ', tr: 'naḥnu' }, 'nous'), petit({ ar: 'دَرْس', tr: 'dars' }, 'un cours'), petit({ ar: 'أُسْبُوع، أَسَابِيع', tr: 'usbûʿ, pl. asâbîʿ' }, 'une semaine, des semaines'), petit({ ar: 'إِحْدَى', tr: 'iḥdâ' }, 'une'), petit({ ar: 'الْقَاهِرَة', tr: 'al-Qâhira' }, 'Le Caire')],
  keep: [
    '*Akhûka, akhûkunna* : « frère » s’allonge devant une étiquette.',
    '*Baʿda d-darsi*, après le cours.',
    '*Adhân*, l’appel ; *âdhân*, des oreilles.',
    '*Naḥnu* : le même « nous » pour tous.',
  ],
  writing: {
    copy: [[1], [4], [3]],
    tip: 'أَذَانٌ et آذَانٌ : le premier porte une hamza, le second un petit toit. Une vague au-dessus de l’alif, et l’appel devient une paire d’oreilles.',
    dictation: [
      ecrit([5, 0], 'L’appel à la prière.'),
      ecrit([4], 'Je suis sorti après le cours.'),
      ecrit([3], 'Nous sommes musulmanes.'),
      ecrit([1], 'Ta montre est belle, ô Leïla.'),
      ecrit([0], 'Où est votre frère, ô sœurs ?'),
    ],
  },
  challenge: [
    r('Écoute. Appel ou oreilles ?', [W.appel, W.oreille], 0, '*adhân*, court : l’appel.', { say: [5, 0] }),
    r('« Je suis sorti après le cours. »', [c([4]), c([2])], 0, '*kharajtu baʿda d-darsi*.', { image: 'ecole' }),
    r('Écoute. À qui parle-t-on ?', [fr('à des femmes', { ar: 'أَنْتُنَّ', tr: 'antunna' }), fr('à des hommes', { ar: 'أَنْتُمْ', tr: 'antum' })], 0, '*dhahabtunna*, vous êtes parties.', { say: [2] }),
    r('Écoute. De qui est la montre ?', [fr('de Laylâ', { ar: 'اسْمِي لَيْلَى', tr: 'ismî laylâ' }), fr('de Zaynab', { ar: 'هَذِهِ بِنْتٌ طَالِبَةٌ، اسْمُهَا زَيْنَبُ', tr: 'hâḏihi bintun ṭâlibatun, ismuhâ Zaynabu', from: 0, to: 1, read: 'hâdhihi bintun ṭâlibatun, ismuhâ Zaynabu' })], 0, '*sâʿatuki… yâ Laylâ*.', { say: [1] }),
    r('Des hommes disent « nous sommes musulmans » :', [c({ ar: 'نَحْنُ مُسْلِمُونَ', tr: 'naḥnu muslimûna' }), c([3])], 0, '*naḥnu muslimûna*.', { image: 'mosquee' }),
    r('« Des leçons » ?', [c({ ar: 'دُرُوس', tr: 'pl. durûs' }), c({ ar: 'دَرْس', tr: 'dars' })], 0, '*durûs*, le pluriel de *dars*.'),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Moi, vous',
    before: 'Dans la sourate dont tu connais déjà la fin, moi et vous se répondent. *Anâ*, et *-tum*.',
    ar: 'وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ',
    tr: 'wa-lâ anâ ʿâbidun mâ ʿabadtum',
    fr: 'Et je ne suis pas adorateur de ce que vous avez adoré.',
    source: 'Coran, sourate al-Kâfirûn (109), verset 4',
    recited: '109-004',
    after: '*Anâ*, moi. *ʿAbadtum*, « vous avez adoré » : la même fin que *dhahabtum*. *ʿÂbid*, celui qui adore, et *ʿabada*, adorer : trois lettres, ع ب د, que tu retrouves dans le prénom *ʿAbdu Llâh*.',
  },
  next: 'Et puis, un matin, il n’y a pas école. Les vacances. Yûsuf a tout prévu : dormir. Longtemps. Très longtemps. À six heures, quelqu’un soulève sa paupière avec le doigt.',
  grammar: [
    {
      title: 'Le grand tableau',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Seul', 'Attaché', 'Au passé (partir)'],
          rows: [
            ['أَنَا (anâ), moi', 'ـِي (-î)', 'ذَهَبْتُ (dhahabtu)'],
            ['نَحْنُ (naḥnu), nous', 'ـنَا (-nâ)', 'ذَهَبْنَا (dhahabnâ)'],
            ['أَنْتَ، أَنْتِ (anta, anti), toi', 'ـكَ، ـكِ (-ka, -ki)', 'ذَهَبْتَ، ذَهَبْتِ (dhahabta, dhahabti)'],
            ['أَنْتُمْ، أَنْتُنَّ (antum, antunna), vous', 'ـكُمْ، ـكُنَّ (-kum, -kunna)', 'ذَهَبْتُمْ، ذَهَبْتُنَّ (dhahabtum, dhahabtunna)'],
            ['هُوَ، هِيَ (huwa, hiya), lui, elle', 'ـهُ، ـهَا (-hu, -hâ)', 'ذَهَبَ، ذَهَبَتْ (dhahaba, dhahabat)'],
            ['هُمْ، هُنَّ (hum, hunna), eux, elles', 'ـهُمْ، ـهُنَّ (-hum, -hunna)', 'ذَهَبُوا، ذَهَبْنَ (dhahabû, dhahabna)'],
          ],
        },
        { type: 'p', text: 'Tu n’as pas appris ce tableau : tu l’as vécu, ligne après ligne. Reviens-y quand tu doutes.' },
      ],
    },
  ],
  terms: [
    { ar: 'ضَمِيرٌ مُنْفَصِلٌ', tr: 'ḍamîr munfaṣil', fr: 'le pronom seul' },
    { ar: 'ضَمِيرٌ مُتَّصِلٌ', tr: 'ḍamîr muttaṣil', fr: 'le pronom attaché' },
  ],
} satisfies Story
