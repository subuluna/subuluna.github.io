/** Chapitre 12, « Un café chaud » : les 10 exemples du cours, une sortie avant l'aube. Les numéros sont ceux de `courses/…/12.json`. */
import type { Glyph } from '../../adventures'
import type { Extrait, Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const CECI = seul('هَذَا', 'hâdhâ')
const CELLE_CI = seul('هَذِهِ', 'hâdhihi')
const CELA = seul('ذَلِكَ', 'dhâlika')
const CHAUD = seul('حَارّ', 'ḥârr')
const FROID = seul('بَارِد', 'bârid')
const SALE = seul('وَسِخ', 'wasikh')
const PROPRE = seul('نَظِيف', 'naẓîf')
const AUSSI = seul('أَيْضًا', 'ayḍan')
const NOTRE_SOIF = seul('مَاءٌ', 'mâʾun')
/** Des questions prises aux chapitres 10, 11, 14 et 15. */
const QU_EST_CE: Extrait = { ...seul('مَا هَذَا ؟ هَذَا قَمِيصٌ', 'mâ hâdhâ ? hâdhâ qamîṣun'), from: 0 }
const QUI_EST_CE: Extrait = { ...seul('مَنْ هَذِهِ ؟ هَذِهِ أُخْتُ الْمُهَنْدِسِ', 'man hâdhihi ? hâdhihi ukhtu l-muhandisi'), from: 0 }
const CA_VA: Extrait = { ...seul('كَيْفَ حَالُكَ؟ كَيْفَ حَالُكِ؟', 'kayfa ḥâluka ? kayfa ḥâluki ?'), from: 0 }
const VOITURE_A_QUI = seul('لِمَنْ هَذِهِ السَّيَّارَةُ ؟', 'liman hâdhihi s-sayyâratu ?')
const A_QUI = seul('لِمَنْ', 'liman')

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })
const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const CAFE = mot('cafe', 'قَهْوَةٌ', 'qahwatun', 'un café')
const EAU = mot('eau', 'مَاءٌ', 'mâʾun', 'de l’eau')
const PAIN = mot('pain', 'خُبْزٌ', 'khubzun', 'du pain')
const SOLEIL = mot('soleil', 'شَمْسٌ', 'shamsun', 'un soleil')
const LUNE = mot('lune', 'قَمَرٌ', 'qamarun', 'une lune')
const MONTAGNE = mot('montagne', 'جَبَلٌ', 'jabalun', 'une montagne')
const MAIN = mot('main', 'يَدٌ', 'yadun', 'une main')
const VOITURE = mot('voiture', 'سَيَّارَةٌ', 'sayyâratun', 'une voiture')
const CLE = mot('cle', 'مِفْتَاحٌ', 'miftâḥun', 'une clé')
const SAC = mot('sac', 'حَقِيبَة', 'ḥaqîba', 'un sac')
const ETUDIANT = mot('etudiant', 'الطَّالِبُ', 'aṭ-ṭâlibu', 'l’étudiant, l’élève', [0])
const ETUDIANTE = mot('etudiante', 'طَالِبَة', 'ṭâliba', 'une étudiante')
const MEDECIN = mot('medecin', 'طَبِيب', 'ṭabîb', 'un médecin')

export default {
  host: 'Laylâ',
  cover: {
    decor: 'depart12',
    text: [
      'Il fait encore nuit. Le docteur Ḥâmid a réveillé tout le monde à voix basse. Il veut leur montrer quelque chose, là-haut, sur la colline, et ce quelque chose n’attend pas. « Vite, dit-il, il se lève dans une heure. »',
      'Dans la rue, on se cogne, on chuchote, on charge des sacs. Tout va par deux ce matin : deux voitures, deux sacs, deux étudiants. Et en arabe, quand le premier mot change, le deuxième change avec lui.',
    ],
    people: [
      { who: 'ibrahim', text: 'porte la clé, donc il se croit chef.' },
      { who: 'yusuf', text: 'dort debout.' },
      { who: 'layla', text: 'a entendu le mot « surprise ».' },
    ],
    goals: ['accorder ce qu’on dit au nom dont on parle', 'dire « chaud », « sale », « beau »', 'dire « ceci est à moi, cela est à toi »'],
  },

  scenes: [
    {
      title: 'Deux voitures, deux sacs',
      decor: 'voitures12',
      text: [
        'Dans le noir, toutes les voitures se ressemblent. Yûsuf a déjà posé les couvertures sur la première, et s’est à moitié endormi dessus.',
        ibrahim([5], 'Celle-ci est la voiture du médecin.'),
        '— Pas celle-là, Yûsuf ! Celle-là, c’est encore celle du directeur.',
        'On déménage les couvertures. Ibrâhîm sort de sa poche un objet qui brille, et le montre bien à tous.',
        ibrahim([6], 'Ceci est la clé de la voiture.'),
        'Laylâ tend l’oreille. Pour la voiture, il a dit *hâdhihi*. Pour la clé de la voiture, *hâdhâ*. C’est le premier nom qui décide.',
        'Le docteur apporte deux sacs jaunes, exactement pareils. L’un contient le petit déjeuner. L’autre appartient au cousin Muḥammad, qui ne voyage jamais sans ses affaires. Ibrâhîm les place dans le coffre, un à droite, un à gauche.',
        ibrahim([7], 'Ceci est à Muḥammad et cela est à Ḥâmid.'),
        'Retiens bien cette phrase. Quelqu’un va la regretter.',
      ],
      note: {
        title: 'Le premier nom décide',
        formulas: [
          {
            parts: [
              { ar: 'هَذَا', tr: 'hâdhâ', fr: 'ceci (est)' },
              { ar: 'مِفْتَاحُ', tr: 'miftâḥu', fr: 'la clé' },
              { ar: 'السَّيَّارَةِ', tr: 's-sayyârati', fr: 'de la voiture' },
            ],
            result: { say: [6], fr: 'Ceci est la clé de la voiture.' },
          },
        ],
        words: [
          { say: CECI, fr: 'ceci, tout près' },
          { say: CELA, fr: 'cela, plus loin' },
        ],
        points: [
          '*Miftâḥ*, la clé, est masculin en arabe. Le deuxième nom, *sayyâra*, n’y change rien.',
          'Demande-toi : qu’est-ce que je montre, la clé ou la voiture ? C’est lui qui choisit *hâdhâ* ou *hâdhihi*.',
          '*Li-muḥammadin*, « à Muḥammad » : tu retrouves *li-* et son *-i*.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Charge la voiture',
        intro: 'Dans le noir, il vaut mieux bien lire.',
        rounds: [
          { ask: 'Que montre Ibrâhîm ?', say: [6], choices: [VOITURE, SAC, CLE], answer: 2, explain: '*miftâḥu s-sayyârati*, la clé de la voiture.' },
          { ask: 'Et ici ?', say: [5], choices: [VOITURE, CLE, MEDECIN], answer: 0, hint: 'Le premier nom est celui qu’on montre.', explain: '*sayyâratu ṭ-ṭabîbi*, la voiture du médecin.' },
          { ask: 'Tu montres la clé de la maison. Par quel mot commences-tu ?', image: 'cle', choices: [{ say: CELLE_CI }, { say: CECI }], answer: 1, hint: 'Tu montres une clé.', explain: '*hâdhâ miftâḥu l-bayti*.' },
          { ask: 'À qui est le sac tout près ?', say: [7], choices: [{ label: 'à Muḥammad', say: CECI }, { label: 'à Ḥâmid', say: CELA }], answer: 0, hint: 'Lis le début.', explain: '*hâdhâ li-muḥammadin*, ceci est à Muḥammad.' },
          { ask: 'Un policier passe. Que lui réponds-tu ?', say: VOITURE_A_QUI, choices: [{ say: [6] }, { say: [5] }], answer: 1, explain: 'C’est la voiture du médecin : هَذِهِ سَيَّارَةُ الطَّبِيبِ' },
        ],
      },
    },

    {
      title: 'Le livre sur les genoux',
      decor: 'banquette',
      text: [
        'La voiture grimpe. À l’arrière, on est serrés. Le cousin Muḥammad, le nez contre la vitre, compte les étoiles qui restent. Ibrâhîm le présente à la nuit, comme un journaliste.',
        ibrahim([0], 'Muḥammad est étudiant.'),
        '— Pas encore, dit Muḥammad. Mais je veux bien.',
        'À côté de lui, tante Âmina a coincé une petite lampe entre son foulard et la portière. Elle lit un livre énorme, un crayon entre les dents. Laylâ penche la tête pour voir la couverture. Ce n’est pas un roman. C’est un cours de chimie.',
        '— Tante Âmina… vous révisez ?',
        'Tante Âmina referme le livre. Trop tard. Tout le monde la regarde. Elle soupire, puis elle sourit.',
        layla([1], 'Âmina est étudiante !'),
        '— À l’université. Le soir, quand les enfants dorment. Je n’ai rien dit parce que j’ai peur de rater l’examen.',
        'Yûsuf, tout à coup, ne dort plus du tout. Il cherche dans sa tête les deux phrases, l’une sous l’autre : *ṭâlibun*, *ṭâlibatun*. Le premier mot change, le deuxième suit.',
      ],
      note: {
        title: 'L’un change, l’autre suit',
        formulas: [
          {
            parts: [
              { ar: 'مُحَمَّدٌ', tr: 'muḥammadun', fr: 'Muḥammad (est)' },
              { ar: 'طَالِبٌ', tr: 'ṭâlibun', fr: 'étudiant' },
            ],
            result: { say: [0], fr: 'Muḥammad est étudiant.' },
          },
          {
            parts: [
              { ar: 'آمِنَةُ', tr: 'âminatu', fr: 'Âmina (est)' },
              { ar: 'طَالِبَةٌ', tr: 'ṭâlibatun', fr: 'étudiante' },
            ],
            result: { say: [1], fr: 'Âmina est étudiante.' },
          },
        ],
        points: [
          'De qui parle-t-on ? D’Âmina. Que dit-on d’elle ? Qu’elle est étudiante. La réponse s’accorde avec la personne.',
          'Il n’y a toujours pas de mot pour « est ». Les deux noms se suivent, et cela suffit.',
          '*Âminatu* ne prend pas de *tanwîn* : c’est un prénom de femme. *Ṭâlibatun*, lui, en prend un.',
        ],
        travel: '*ṭâlib* veut dire « celui qui cherche ». Un étudiant, c’est quelqu’un qui demande le savoir.',
      },
      practice: {
        kind: 'choix',
        title: 'Lui ou elle ?',
        intro: 'Regarde la fin des mots.',
        rounds: [
          { ask: 'De qui parle-t-on ?', say: [1], choices: [ETUDIANT, ETUDIANTE], answer: 1, hint: 'Cherche le ة.', explain: '*âminatu ṭâlibatun*.' },
          { ask: 'Et ici ?', say: [0], choices: [ETUDIANTE, ETUDIANT], answer: 1, explain: '*muḥammadun ṭâlibun*.' },
          { ask: 'On te montre tante Âmina. Que réponds-tu ?', say: QUI_EST_CE, choices: [{ say: [1] }, { say: [0] }], answer: 0, explain: 'آمِنَةُ طَالِبَةٌ : Âmina est étudiante.' },
          { ask: 'Le docteur Ḥâmid est au volant. Quel mot dit son métier ?', image: 'medecin', choices: [{ say: seul('طَبِيبَة', 'ṭabîba') }, { say: MEDECIN.say }], answer: 1, hint: 'C’est un homme : pas de ة.', explain: '*ṭabîb*, un médecin.' },
        ],
      },
    },

    {
      title: 'Pchhh',
      decor: 'panne',
      text: [
        'Au milieu de la montée, la voiture fait « pchhh » et se penche. Un pneu crevé. Le docteur regarde le ciel, où le noir devient violet. « Vingt minutes », murmure-t-il. Il retrousse ses manches.',
        'Yûsuf tient la lampe. Ibrâhîm tient les boulons. Muḥammad tient des propos sur les dinosaures. La roue de secours est couverte de graisse, et au bout de cinq minutes, le docteur aussi. Il veut serrer la main de Laylâ pour fêter la réparation, et s’arrête net.',
        layla([2], 'La main est sale.'),
        '— *Wasikhatun* ! dit Yûsuf. Avec un ة. Pourtant, *yad*, ça n’en a pas !',
        '— Une main, ça va par deux, répond Ibrâhîm en agitant les siennes. Donc c’est féminin. Donc c’est *wasikhatun*. Même si ça ne se voit pas.',
        'Laylâ verse un peu d’eau. Le docteur frotte, et la voiture repart. À l’est, une ligne rose vient d’apparaître au-dessus des collines.',
      ],
      note: {
        title: 'Un féminin caché reste un féminin',
        formulas: [
          {
            parts: [
              { ar: 'الْيَدُ', tr: 'al-yadu', fr: 'la main (est)' },
              { ar: 'وَسِخَةٌ', tr: 'wasikhatun', fr: 'sale' },
            ],
            result: { say: [2], fr: 'La main est sale.' },
          },
        ],
        words: [
          { say: SALE, fr: 'sale' },
          { say: PROPRE, fr: 'propre' },
        ],
        points: [
          '*Yad* est féminin sans le montrer. Le mot qui le décrit, lui, le montre : il prend son ة.',
          'C’est très pratique : quand tu lis *wasikhatun*, tu sais que le nom d’avant est féminin, même si tu l’ignorais.',
          'Un livre sale : *al-kitâbu wasikhun*. Une main sale : *al-yadu wasikhatun*.',
        ],
        mouth: '*wasikhatun* : un *kh* tout léger au milieu, comme si tu soufflais sur une vitre en grattant un peu.',
      },
      practice: {
        kind: 'choix',
        title: 'Accorde !',
        intro: 'Le premier mot commande.',
        rounds: [
          { ask: 'Qu’est-ce qui est sale ?', say: [2], choices: [VOITURE, MAIN, CLE], answer: 1, explain: '*al-yadu*, la main.' },
          { ask: 'Pourquoi dit-on *wasikhatun*, avec un ة ?', image: 'main', choices: [{ label: 'la main est féminine', say: MAIN.say }, { label: 'il y en a plusieurs', say: AUSSI }], answer: 0, explain: '*yad* va par deux dans le corps : c’est un féminin caché.' },
          { ask: 'Après l’eau et le savon, elle est…', image: 'main', choices: [{ say: PROPRE }, { say: SALE }], answer: 0, explain: '*naẓîf*, propre. Pour une main, on dira *naẓîfatun*.' },
          { ask: 'Que verse Laylâ ?', say: EAU.say, choices: [CAFE, EAU], answer: 1, explain: '*mâʾun*, de l’eau.' },
        ],
      },
    },

    {
      title: 'Le petit déjeuner de Muḥammad',
      decor: 'piquenique',
      text: [
        'Le sommet ! On étale la couverture. Il fait un froid de canard. Tout le monde n’a plus qu’une idée en tête, et le docteur la sort enfin du coffre, dans son sac jaune. Il ouvre. Il plonge la main.',
        'Il en retire un tyrannosaure.',
        'Puis un diplodocus. Puis onze autres.',
        yusuf([7], 'Ceci est à Muḥammad et cela est à Ḥâmid…'),
        '— Oh, dit Ibrâhîm tout bas. Ça dépend du côté où on se met.',
        'Un silence. Alors, lentement, tout le monde se tourne vers le cousin Muḥammad. Il est assis sur l’autre sac jaune. Il a de la confiture jusqu’aux oreilles. Il ne reste qu’un bout de pain. Mais il n’aime pas ce qu’il y a dans le thermos, alors il n’y a pas touché.',
        'Tante Âmina dévisse le bouchon. Une fumée monte, droite, dans l’air glacé.',
        ibrahim([3], 'Le café est chaud.'),
        'Le docteur ferme les yeux, le gobelet entre ses deux mains propres.',
        yusuf([8], 'Louange à Allah.'),
      ],
      note: {
        title: 'Chaud, froid',
        formulas: [
          {
            parts: [
              { ar: 'الْقَهْوَةُ', tr: 'al-qahwatu', fr: 'le café (est)' },
              { ar: 'حَارَّةٌ', tr: 'ḥârratun', fr: 'chaud' },
            ],
            result: { say: [3], fr: 'Le café est chaud.' },
          },
        ],
        words: [
          { say: CHAUD, fr: 'chaud' },
          { say: FROID, fr: 'froid' },
        ],
        points: [
          '*Qahwa* finit par ة : le café est féminin en arabe. Donc *ḥârratun*.',
          'L’eau, *mâʾ*, est masculine. Donc *al-mâʾu bâridun*, l’eau est froide. Tout à l’envers du français !',
          '*Al-ḥamdu li-llâhi* : c’est encore *li-*, « à ». La louange est à Allah.',
        ],
        travel: '*qahwa* est parti en bateau, est devenu *kahve* en turc, puis *caffè* en italien. Et chez nous, café.',
      },
      practice: {
        kind: 'choix',
        title: 'Sur la couverture',
        intro: 'Sers-toi.',
        rounds: [
          { ask: 'Qu’est-ce qui est chaud ?', say: [3], choices: [PAIN, EAU, CAFE], answer: 2, explain: '*al-qahwatu ḥârratun*, le café est chaud.' },
          { ask: 'On te demande comment tu vas.', say: CA_VA, choices: [{ say: [8] }, { say: [2] }], answer: 0, explain: '*al-ḥamdu li-llâhi*, louange à Allah.' },
          { ask: 'L’eau de la gourde a passé la nuit dehors. Elle est…', image: 'eau', choices: [{ say: CHAUD }, { say: FROID }], answer: 1, explain: '*bârid*, froid.' },
          { ask: 'Quel mot demande à qui est le sac ?', image: 'sac', choices: [{ say: A_QUI }, { say: NOTRE_SOIF }], answer: 0, explain: '*liman ?* À qui ?' },
        ],
      },
    },

    {
      title: 'Il se lève',
      decor: 'lever',
      text: [
        '« Chut, dit le docteur. Maintenant. »',
        'Au-dessus de la dernière colline, un point de feu. Puis un arc. Puis, d’un seul coup, la lumière court sur toute la ville, toit après toit, et vient leur réchauffer la figure.',
        layla([4], 'Le soleil est beau.'),
        '— *Jamîlatun*, dit Yûsuf. Le soleil est une dame. Et la lune, *qamar*, est un monsieur.',
        'Derrière eux, à l’ouest, la lune est encore là, toute pâle. D’un côté le jour, de l’autre la nuit. Laylâ tourne sur elle-même, les bras ouverts. Le docteur dit alors une phrase. Elle la reconnaît, l’écrit, et la relit tout haut.',
        layla([9], 'À Allah appartiennent le levant et le couchant.'),
        'Personne ne parle plus. Même Muḥammad a rangé ses dinosaures, pour qu’ils regardent aussi.',
      ],
      practice: {
        kind: 'oral',
        title: 'Au sommet',
        intro: 'Écoute la question, réponds par une phrase entière, puis vérifie.',
        cards: [
          { image: 'voiture', question: VOITURE_A_QUI, reply: [5], fr: 'À qui est cette voiture ? C’est la voiture du médecin.' },
          { image: 'cle', question: QU_EST_CE, reply: [6], fr: 'Qu’est-ce que c’est ? C’est la clé de la voiture.' },
          { image: 'etudiante', question: QUI_EST_CE, reply: [1], fr: 'Qui est-ce ? Âmina est étudiante.' },
          { image: 'sac', question: A_QUI, reply: [7], fr: 'À qui ? Ceci est à Muḥammad et cela est à Ḥâmid.' },
          { image: 'medecin', question: CA_VA, reply: [8], fr: 'Comment vas-tu ? Louange à Allah.' },
        ],
      },
    },
  ],

  words: [
    { place: 'Dans le coffre', items: [VOITURE, CLE, SAC] },
    { place: 'Sur la couverture', items: [CAFE, EAU, PAIN] },
    { place: 'Tout autour', items: [SOLEIL, LUNE, MONTAGNE] },
    { place: 'Les passagers', items: [ETUDIANT, ETUDIANTE, MEDECIN, MAIN] },
  ],

  small: [petit(CHAUD, 'chaud'), petit(FROID, 'froid'), petit(SALE, 'sale'), petit(PROPRE, 'propre'), petit(CECI, 'ceci'), petit(CELLE_CI, 'celle-ci'), petit(CELA, 'cela, là-bas'), petit(A_QUI, 'à qui'), petit(AUSSI, 'aussi')],

  keep: [
    'Ce qu’on dit d’un nom s’accorde avec lui : *al-qahwatu ḥârratun*, le café est chaud.',
    'Un féminin caché commande aussi : *al-yadu wasikhatun*, *ash-shamsu jamîlatun*.',
    'Devant deux noms collés, *hâdhâ* ou *hâdhihi* suit le premier : *hâdhâ miftâḥu s-sayyârati*.',
    'Pour « ceci est à… et cela est à… » : *hâdhâ li-…*, *wa-dhâlika li-…*',
  ],

  writing: {
    copy: [[3], [4], [1]],
    tip: 'Dans حَارَّةٌ, un petit w est posé sur le ر : c’est la *shadda*. Elle double la lettre. Écris d’abord toutes les lettres, puis les points, puis les petits signes.',
    dictation: [
      { say: [3], fr: 'Le café est chaud.' },
      { say: [2], fr: 'La main est sale.' },
      { say: [1], fr: 'Âmina est étudiante.' },
      { say: [5], fr: 'Celle-ci est la voiture du médecin.' },
      { say: [7], fr: 'Ceci est à Muḥammad et cela est à Ḥâmid.' },
    ],
  },

  challenge: [
    { ask: 'Tu goûtes le café et tu te brûles. Que dis-tu ?', image: 'cafe', choices: [{ say: [2] }, { say: [3] }], answer: 1, explain: 'الْقَهْوَةُ حَارَّةٌ : le café est chaud.' },
    { ask: 'Tu montres une clé.', image: 'cle', choices: [{ say: [6] }, { say: [5] }], answer: 0, hint: 'Cherche مِفْتَاح.', explain: 'هَذَا مِفْتَاحُ السَّيَّارَةِ' },
    { ask: 'Lis. Qu’est-ce qui est beau ?', say: [4], choices: [LUNE, SOLEIL, MONTAGNE], answer: 1, explain: '*ash-shamsu jamîlatun*, le soleil est beau.' },
    { ask: 'Pourquoi *jamîlatun*, avec un ة ?', image: 'soleil', choices: [{ label: 'shams est féminin', say: SOLEIL.say }, { label: 'qamar est féminin', say: LUNE.say }], answer: 0, explain: '*Shams* est un féminin caché.' },
    { ask: 'Le docteur a changé la roue. Que remarque Laylâ ?', image: 'main', choices: [{ say: [4] }, { say: [2] }, { say: [1] }], answer: 1, explain: 'الْيَدُ وَسِخَةٌ : la main est sale.' },
    { ask: 'Lis. Qui est étudiante ?', say: [1], choices: [ETUDIANTE, ETUDIANT], answer: 0, explain: '*âminatu ṭâlibatun*.' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Le levant et le couchant',
    before: 'La phrase que Laylâ a relue au sommet n’est pas du docteur Ḥâmid. Elle est dans le Coran, presque mot pour mot, au début d’un verset de la deuxième sourate.',
    ar: 'وَلِلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ',
    tr: 'wa-li-llâhi l-mashriqu wa-l-maghribu',
    fr: 'À Allah appartiennent le levant et le couchant.',
    source: 'Coran, sourate al-Baqara (2), début du verset 115',
    recited: '002-115',
    after: '*Li-llâhi* : *li-*, « à », puis le nom d’Allah, qui finit par *-i*. Tu le disais déjà dans *al-ḥamdu li-llâhi*. *Mashriq*, là où le soleil se lève ; *maghrib*, là où il se couche. Tu connais ce mot : c’est aussi le nom arabe du Maroc, et celui de la prière du soir. Le récitant s’arrête : on entend *al-maghrib*.',
  },

  next: 'De là-haut, on voit tout : les terrasses, les jardins, et des gens minuscules qui installent des tables sur la place. « Demain, c’est la fête des voisins », dit tante Âmina. Laylâ plisse les yeux. Qui est celle-ci ? Et celle-là, tout là-bas ?',

  grammar: [
    {
      title: 'La phrase nominale et son accord',
      level: 2,
      blocks: [
        { type: 'p', text: 'Une phrase qui commence par un nom s’appelle *al-jumla al-ismiyya*. Le nom dont on parle est le *mubtadaʾ*. Ce qu’on en dit est le *khabar*, « la nouvelle ». Le *khabar* s’accorde avec le *mubtadaʾ*.' },
        {
          type: 'table',
          head: ['Masculin', 'Féminin'],
          rows: [
            ['الْمَاءُ حَارٌّ (al-mâʾu ḥârrun)', 'الْقَهْوَةُ حَارَّةٌ (al-qahwatu ḥârratun)'],
            ['الْكِتَابُ وَسِخٌ (al-kitâbu wasikhun)', 'الْيَدُ وَسِخَةٌ (al-yadu wasikhatun)'],
            ['الْقَمَرُ جَمِيلٌ (al-qamaru jamîlun)', 'الشَّمْسُ جَمِيلَةٌ (ash-shamsu jamîlatun)'],
          ],
        },
      ],
    },
    {
      title: 'Corrige les phrases',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['À éviter', 'Juste', 'Pourquoi'],
          rows: [
            ['هَذِهِ مِفْتَاحُ السَّيَّارَةِ', 'هَذَا مِفْتَاحُ السَّيَّارَةِ', 'on montre la clé, masculine'],
            ['آمِنَةُ طَالِبٌ', 'آمِنَةُ طَالِبَةٌ', 'Âmina est une femme'],
            ['الشَّمْسُ جَمِيلٌ', 'الشَّمْسُ جَمِيلَةٌ', 'shams est féminin'],
          ],
        },
      ],
    },
  ],

  terms: [
    { ar: 'الْجُمْلَةُ الْاِسْمِيَّةُ', tr: 'al-jumla al-ismiyya', fr: 'la phrase qui commence par un nom' },
    { ar: 'مُبْتَدَأ', tr: 'mubtadaʾ', fr: 'le nom dont on parle' },
    { ar: 'خَبَر', tr: 'khabar', fr: 'ce qu’on en dit' },
  ],
} satisfies Story
