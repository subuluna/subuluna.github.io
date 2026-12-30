/**
 * Porte 11, « Ma première page » : aucune lettre nouvelle, mais ce qui tient une phrase à la suivante. Un lien est un fil rouge, celui que le chat traîne à la patte :
 * وَ fait un nœud, le petit ـهُ remonte jusqu'à un nom déjà dit, ثُمَّ fait avancer. Un fil par page, et chaque page écrit deux lignes de plus sur la feuille blanche de la porte 10.
 * Yûsuf écrit ce qu'il voit de sa chaise : lui, Laylâ, le chat des voisins, le fil, le bureau, la feuille. Six phrases, une seule image, un début, un milieu et une fin.
 * Première porte qui n'existe que comme livre : son nom et son mot sont dans `index.json`, et « La leçon » se lit ici, tout en bas.
 */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })
const dit = (ar: string, tr: string): Glyph => ({ ar, tr })

// Portes 3 à 10
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const UN_LIT = mot('lit', 'سَرِيرٌ', 'sarîrun', 'un lit')
const CHIEN = mot('chien', 'كَلْبٌ', 'kalbun', 'un chien')
const CHAT = mot('chat', 'قِطٌّ', 'qiṭṭun', 'un chat')
const SOURIS = mot('souris', 'فَأْرٌ', 'faʾrun', 'une souris')
const ARBRE = mot('arbre', 'شَجَرَةٌ', 'shajaratun', 'un arbre')
const BUREAU = mot('bureau', 'مَكْتَبٌ', 'maktabun', 'un bureau')
const FENETRE = mot('fenetre', 'نَافِذَةٌ', 'nâfidhatun', 'une fenêtre')
const ECHELLE = mot('echelle', 'سُلَّمٌ', 'sullamun', 'une échelle')
const CORDE = mot('corde', 'حَبْلٌ', 'ḥablun', 'une corde')
const STYLO = mot('stylo', 'قَلَمٌ', 'qalamun', 'un stylo')
const ECRIRE = mot('ecrire', 'كَتَبَ', 'kataba', 'il a écrit')
const LIRE = mot('lire', 'قَرَأَ', 'qaraʾa', 'il a lu')
const ENTRER = mot('entrer', 'دَخَلَ', 'dakhala', 'il est entré')
const GRIMPER = mot('grimper', 'صَعِدَ', 'ṣaʿida', 'il a grimpé')
const DORMIR = mot('dormir', 'نَامَ', 'nâma', 'il s’est endormi')
const BOIRE = mot('boire', 'شَرِبَ', 'shariba', 'il a bu')
const MANGER = mot('amange', 'أَكَلَ', 'akala', 'il a mangé')
const ENFANT = phrase('وَلَدٌ', 'waladun', 'un enfant')
const ROSE = phrase('وَرْدَةٌ', 'wardatun', 'une rose')
const FEUILLE = phrase('وَرَقَةٌ', 'waraqatun', 'une feuille')
const SORTIR = phrase('خَرَجَ', 'kharaja', 'il est sorti')
const PARTIR = phrase('ذَهَبَ', 'dhahaba', 'il est parti')
const REVENIR = phrase('رَجَعَ', 'rajaʿa', 'il est rentré')
const MOI = phrase('أَنَا', 'anâ', 'moi, je')
const LAYLA = phrase('لَيْلَى', 'laylâ', 'Laylâ')
const YUNUS = phrase('يُونُسُ', 'yûnusu', 'Yûnus')
const MON_FRERE = phrase('أَخِي', 'akhî', 'mon frère')
const MA_MERE = phrase('أُمِّي', 'ummî', 'ma mère')
const ET = phrase('وَ', 'wa', 'et')
const PUIS = phrase('ثُمَّ', 'thumma', 'puis')
const DE = phrase('مِنْ', 'min', 'de')
const AVEC = phrase('مَعَ', 'maʿa', 'avec')
const SUR = phrase('عَلَى', 'ʿalâ', 'sur')
const SOUS = phrase('تَحْتَ', 'taḥta', 'sous')
const DEVANT = phrase('أَمَامَ', 'amâma', 'devant')
const DERRIERE = phrase('خَلْفَ', 'khalfa', 'derrière')
const LA_LUNE = phrase('الْقَمَرُ', 'al-qamaru', 'la lune')
const LE_SOLEIL = phrase('الشَّمْسُ', 'ash-shamsu', 'le soleil')
const L_ANE = phrase('الْحِمَارُ', 'al-ḥimâru', 'l’âne')
const ET_L_ANE = phrase('وَالْحِمَارُ', 'wa-l-ḥimâru', 'et l’âne')
const ET_LE_SOLEIL = phrase('وَالشَّمْسُ', 'wa-sh-shamsu', 'et le soleil')
const DANS_LE_CIEL = phrase('فِي السَّمَاءِ', 'fi s-samâʾi', 'dans le ciel')
const SOLEIL_DANS_LE_CIEL = phrase('الشَّمْسُ فِي السَّمَاءِ', 'ash-shamsu fi s-samâʾi', 'Le soleil est dans le ciel.')
const JOUENT = phrase('يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ', 'yalʿabu l-aṭfâlu fi l-ḥadîqati', 'Les enfants jouent dans le jardin.')
const L_ANE_DORT = phrase('نَامَ الْحِمَارُ فِي السَّرِيرِ', 'nâma l-ḥimâru fi s-sarîri', 'L’âne s’est endormi dans le lit.')
const PUIS_YUNUS = phrase('ثُمَّ نَامَ يُونُسُ', 'thumma nâma yûnusu', 'Puis Yûnus s’est endormi.')
const PARTI = phrase('ذَهَبَ صَدِيقِي مَعَ أَخِي', 'dhahaba ṣadîqî maʿa akhî', 'Mon ami est parti avec mon frère.')
const RETOUR = phrase('رَجَعَ الْأَطْفَالُ فِي ضَوْءِ الْقَمَرِ', 'rajaʿa l-aṭfâlu fî ḍawʾi l-qamari', 'Les enfants sont rentrés au clair de lune.')
/** Les deux mots de Bilâl : ils fermaient la porte 10, ils ouvrent la page. */
const TITRE = phrase('صَفْحَتِي الْأُولَى', 'ṣafḥati l-ûlâ', 'Ma première page')

// Jamais montrés, mais on en connaît toutes les lettres
const UNE_PAGE = mot('unepage', 'صَفْحَةٌ', 'ṣafḥatun', 'une page')
const UN_FIL = mot('fil', 'خَيْطٌ', 'khayṭun', 'un fil')
const UNE_HISTOIRE = mot('histoire', 'قِصَّةٌ', 'qiṣṣatun', 'une histoire')

// La page
const DEVANT_MA_PAGE = phrase('أَنَا أَمَامَ صَفْحَتِي', 'anâ amâma ṣafḥatî', 'Je suis devant ma page,')
const ET_LAYLA_LIT = phrase('وَلَيْلَى تَقْرَأُ خَلْفِي', 'wa-laylâ taqraʾu khalfî', 'et Laylâ lit derrière moi.')
const CHAT_ENTRE = phrase('دَخَلَ الْقِطُّ مِنَ النَّافِذَةِ', 'dakhala l-qiṭṭu mina n-nâfidhati', 'Le chat est entré par la fenêtre,')
const UN_FIL_COURT = phrase('وَخَيْطٌ يَجْرِي خَلْفَهُ', 'wa-khayṭun yajrî khalfahu', 'et un fil court derrière lui.')
const IL_GRIMPE = phrase('ثُمَّ صَعِدَ عَلَى الْمَكْتَبِ', 'thumma ṣaʿida ʿala l-maktabi', 'Puis il a grimpé sur le bureau.')
const IL_DORT = phrase('ثُمَّ نَامَ عَلَى صَفْحَتِي', 'thumma nâma ʿalâ ṣafḥatî', 'Puis il s’est endormi sur ma page.')
/** Avant le nœud : la phrase de Laylâ, toute seule. */
const LAYLA_LIT = phrase('لَيْلَى تَقْرَأُ خَلْفِي', 'laylâ taqraʾu khalfî', 'Laylâ lit derrière moi.')

// Ses mots, un par un, comme on les lit en les suivant du doigt
const MA_PAGE = phrase('صَفْحَتِي', 'ṣafḥatî', 'ma page')
const DERRIERE_MOI = phrase('خَلْفِي', 'khalfî', 'derrière moi')
const ET_LAYLA = dit('وَلَيْلَى', 'wa-laylâ')
const LE_CHAT = phrase('الْقِطُّ', 'al-qiṭṭu', 'le chat')

// Fil 1 : وَ
const PAIN_ET_MIEL = mot('painmiel', 'خُبْزٌ وَعَسَلٌ', 'khubzun wa-ʿasalun', 'du pain et du miel')
const GARCON_ET_FILLE = mot('garconfille', 'وَلَدٌ وَبِنْتٌ', 'waladun wa-bintun', 'un garçon et une fille')
const CHAT_ET_SOURIS = mot('chatsouris', 'قِطٌّ وَفَأْرٌ', 'qiṭṭun wa-faʾrun', 'un chat et une souris')
const STYLO_ET_FEUILLE = mot('stylofeuille', 'قَلَمٌ وَوَرَقَةٌ', 'qalamun wa-waraqatun', 'un stylo et une feuille')

// Fil 2 : ـهُ et ـهَا
const DU_CHAT = dit('الْقِطِّ', 'al-qiṭṭi')
const DERRIERE_LUI = mot('derrierelui', 'خَلْفَهُ', 'khalfahu', 'derrière lui')
const AVEC_LUI = mot('aveclui', 'مَعَهُ', 'maʿahu', 'avec lui')
const DEVANT_ELLE = mot('devantelle', 'أَمَامَهَا', 'amâmahâ', 'devant elle')
const DERRIERE_ELLE = mot('derriereelle', 'خَلْفَهَا', 'khalfahâ', 'derrière elle')
const SON_LIVRE_A_LUI = phrase('كِتَابُهُ', 'kitâbuhu', 'son livre à lui')
const SON_LIVRE_A_ELLE = phrase('كِتَابُهَا', 'kitâbuhâ', 'son livre à elle')

// Fil 3 : ثُمَّ
const BOIRE_PUIS_DORMIR = mot('boirepuisdormir', 'شَرِبَ ثُمَّ نَامَ', 'shariba thumma nâma', 'il a bu, puis il s’est endormi')
const RIRE_PUIS_PLEURER = mot('rirepuispleurer', 'ضَحِكَ ثُمَّ بَكَى', 'ḍaḥika thumma bakâ', 'il a ri, puis il a pleuré')
const ECRIRE_PUIS_LIRE = mot('ecrirepuislire', 'كَتَبَ ثُمَّ قَرَأَ', 'kataba thumma qaraʾa', 'il a écrit, puis il a lu')
const MANGER_PUIS_BOIRE = mot('mangerpuisboire', 'أَكَلَ ثُمَّ شَرِبَ', 'akala thumma shariba', 'il a mangé, puis il a bu')

const ELLE_LE_SUIT = phrase('تَلَاهَا', 'talâhâ', 'elle le suit')

export default {
  cover: {
    image: 'brouillon',
    text: [
      'Lundi, après l’école. La feuille est au milieu du bureau de Yûsuf, avec ses deux mots tout en haut : صَفْحَتِي الْأُولَى. En dessous, il y a de la place. Beaucoup de place.',
      'Yûsuf n’est pas inquiet. Des phrases, il en a plein la tête. Il prend un brouillon et il écrit ses trois plus belles : رَكِبَ يُوسُفُ فِيلًا. Et aussi : وَرْدَةٌ لِأُمِّي. Et encore : نَامَ حِمَارِي. Un éléphant, une rose, un âne endormi. Pas une faute.',
      'Laylâ lit le brouillon, puis le relit. « C’est très joli. Et qu’est-ce qu’ils font ensemble, l’éléphant et la rose ? » « Rien, dit Yûsuf. Ils ne se connaissent pas. » Elle lui tend un message arrivé ce matin de Médine.',
    ],
    letter: { text: 'Alors, cette page ? Un conseil d’écrivain : n’y mets pas tout ce que tu sais. Mets-y ce qui se passe. Assieds-toi, ouvre les yeux, et écris ce que tu vois de ta chaise. Commence par le début, arrête-toi à la fin. Et entre les deux, surtout, ne perds pas le fil.', from: 'Bilâl' },
    after: ['« Ce que je vois de ma chaise ? » Yûsuf regarde. Il voit une feuille blanche. « Mais il ne se passe rien ! »', '« Attends un peu », dit Laylâ. Elle s’installe derrière lui avec un livre. La fenêtre est ouverte. Dehors, quelque chose gratte.'],
    people: [
      { who: 'yusuf', name: 'Yûsuf', text: 'a trois belles phrases. Il n’a pas encore d’histoire.' },
      { who: 'layla', name: 'Laylâ', text: 'pose toujours la même question : « Et après ? »' },
      { who: 'bilal', name: 'Bilâl', text: 'écrit des livres entiers. Lui aussi, il a commencé par une page.' },
      { who: 'chat', name: 'Le chat des voisins', text: 'n’était pas prévu.' },
    ],
    goals: ['attacher deux phrases avec وَ', 'retrouver de qui parle un petit ـهُ', 'dire ce qui vient après, avec ثُمَّ', 'montrer, dans une phrase, qui fait quoi, et où', 'lire une page entière, du début à la fin'],
    path: [
      { kicker: 'un ami', phrase: PARTI },
      { kicker: 'un retour', phrase: RETOUR },
      { kicker: 'une page', phrase: TITRE },
    ],
  },

  before: {
    title: 'Avant la première ligne',
    text: [
      'Laylâ a sorti un crayon rouge. « Avant d’écrire une phrase, pose-lui trois questions. *Qui ? Fait quoi ? Où ?* Si elle répond, elle tient debout. »',
      'Yûsuf essaie avec son éléphant. Qui ? Lui. Fait quoi ? Il monte dessus. Où ? Il réfléchit un moment. « On ne sait pas. » « Voilà, dit Laylâ. Elle boite. »',
      'Voici six mots pour s’échauffer. Tu les connais déjà. Pour chacun, cherche à quelle question il pourrait répondre.',
    ],
    words: [CHAT, FENETRE, ENTRER, BUREAU, GRIMPER, DORMIR],
    fresh: { title: 'Trois mots pour la page', text: 'Tu connais toutes leurs lettres. Le deuxième n’a encore rien à faire ici. Il ne va pas tarder.', words: [UNE_PAGE, UN_FIL, UNE_HISTOIRE] },
    notes: [
      {
        title: 'Trois questions, une phrase',
        formulas: [
          {
            parts: [
              { ar: 'يَلْعَبُ', tr: 'yalʿabu', fr: 'fait quoi ?' },
              { ar: 'الْأَطْفَالُ', tr: 'al-aṭfâlu', fr: 'qui ?' },
              { ar: 'فِي الْحَدِيقَةِ', tr: 'fi l-ḥadîqati', fr: 'où ?' },
            ],
            result: { ...son(JOUENT), fr: JOUENT.fr },
          },
        ],
        points: [
          'En arabe, le verbe passe souvent devant : on dit ce qui arrive, puis à qui cela arrive.',
          'On peut aussi commencer par « qui », comme en français : يُونُسُ يَحْمِلُ الْقِنْدِيلَ, Yûnus porte la lanterne.',
          'Et parfois il n’y a pas de verbe du tout : الشَّمْسُ فِي السَّمَاءِ, le soleil est dans le ciel. « Est » ne s’écrit pas.',
        ],
      },
      {
        title: 'Une histoire, ça se suit',
        points: ['قِصَّةٌ, une histoire, vient de قَصَّ, raconter. Le même verbe veut dire suivre des traces, pas à pas.', 'Celui qui raconte marche devant. Celui qui écoute met les pieds dans ses traces.'],
      },
    ],
    pair: {
      title: 'La phrase qui cherche l’autre',
      phrase: PUIS_YUNUS,
      text: 'Tu l’as lue à la porte 6. Elle dit qui, elle dit ce qu’il fait, elle n’a pas une faute. Et pourtant, seule ici, elle a l’air perdue. « Puis » ? Puis après quoi ? Elle tend la main vers la phrase d’avant, et il n’y a personne.',
    },
    practice: {
      kind: 'choix',
      title: 'Qui, quoi, où ?',
      intro: 'Lis d’abord, touche ensuite.',
      rounds: [
        { ask: 'Qu’est-ce que c’est ?', say: UNE_PAGE.say, choices: [STYLO, UNE_PAGE, LIVRE], answer: 1, explain: '*ṣafḥatun*, une page. كِتَابٌ, c’est le livre entier.' },
        { ask: 'Et ici ?', say: UN_FIL.say, choices: [CORDE, ECHELLE, UN_FIL], answer: 2, explain: '*khayṭun*, un fil. حَبْلٌ, une corde, est bien plus gros.' },
        { ask: 'Lis la phrase. Quel mot répond à « qui ? »', say: L_ANE_DORT, choices: [son(DORMIR), son(L_ANE)], answer: 1, hint: 'نَامَ dit ce qui arrive. Cherche à qui cela arrive.', explain: '*al-ḥimâru*, l’âne. Le verbe est passé devant lui, comme souvent.' },
        { ask: 'Et ici, quel morceau répond à « où ? »', say: SOLEIL_DANS_LE_CIEL, choices: [son(DANS_LE_CIEL), son(LE_SOLEIL)], answer: 0, hint: 'La réponse commence par فِي.', explain: '*fi s-samâʾi*, dans le ciel. Il n’y a pas de verbe, et la phrase tient quand même debout.' },
        { ask: 'Et le dernier ?', say: UNE_HISTOIRE.say, choices: [UNE_HISTOIRE, UNE_PAGE, FENETRE], answer: 0, explain: '*qiṣṣatun*, une histoire. Il en manque une à Yûsuf. Plus pour longtemps.' },
      ],
    },
    start: 'La feuille est prête : deux mots tout en haut, et six lignes en dessous. Elles sont vides. Pour l’instant.',
  },

  letters: [
    {
      link: 'noeud',
      tab: 'وَ',
      called: 'Le nœud',
      kicker: 'Fil 1 sur 3',
      title: 'Un nœud entre deux phrases',
      text: [
        'Yûsuf écrit ce qu’il voit. *Anâ amâma ṣafḥatî.* Je suis devant ma page. C’est vrai, et c’est court. Il jette un œil par-dessus son épaule, et il ajoute : *laylâ taqraʾu khalfî.* Laylâ lit derrière moi.',
        '« Deux phrases ! » annonce-t-il. Laylâ se penche. « Deux phrases qui se tournent le dos. On dirait deux inconnus à un arrêt de bus. » Elle prend le crayon rouge, et elle n’ajoute qu’une lettre, au tout début de la seconde : وَ.',
        '« *Wa-laylâ.* Et Laylâ. Maintenant, elles sont ensemble. » « C’est tout ? » « C’est un nœud, dit-elle. Tire dessus, pour voir. »',
      ],
      memo: { image: 'noeudwaw', text: 'Une petite boucle, un bout qui pend : وَ ressemble à un nœud. Il attache ce qui arrive à ce qui est déjà là.' },
      mouth: 'un seul petit coup : *wa*. Tu peux respirer avant lui. Après lui, jamais : *wa-laylâ* se dit comme un seul mot.',
      model: ET_LAYLA,
      joints: {
        title: 'Fais le nœud',
        text: ['Touche chaque morceau : il est encore tout seul. Puis touche le bouton orange, et écoute le petit *wa* qui arrive au milieu.'],
        items: [
          { pieces: [LA_LUNE, LE_SOLEIL], results: [{ say: [LA_LUNE, ET_LE_SOLEIL], fr: 'la lune et le soleil' }] },
          { pieces: [YUNUS, L_ANE], results: [{ say: [YUNUS, ET_L_ANE], fr: 'Yûnus et l’âne', text: 'Devant الْ, le nœud est aussi un pont : l’alif se tait.' }] },
          { pieces: [DEVANT_MA_PAGE, LAYLA_LIT], results: [{ say: [DEVANT_MA_PAGE, ET_LAYLA_LIT], fr: 'Je suis devant ma page, et Laylâ lit derrière moi.', text: 'Deux mots ou deux phrases : c’est le même nœud.' }] },
        ],
      },
      pairs: { kicker: 'Avec un nœud au milieu', title: 'Qui va avec qui ?', text: 'Lis les deux mots d’un trait, puis touche. Certains s’entendent mieux que d’autres.' },
      words: [PAIN_ET_MIEL, CHAT_ET_SOURIS, GARCON_ET_FILLE, STYLO_ET_FEUILLE],
      notes: [
        {
          title: 'Jamais tout seul',
          points: [
            'وَ n’a qu’une lettre. Il se colle au mot d’après, sans laisser de blanc.',
            'En français, on garde « et » pour la fin : « du pain, du miel et du lait ». L’arabe le remet devant chacun : خُبْزٌ وَعَسَلٌ وَحَلِيبٌ.',
            'Une phrase peut très bien commencer par وَ. En arabe, ce n’est pas une faute. C’est un nœud.',
          ],
        },
        {
          title: 'Un nœud, ou une lettre du mot ?',
          words: [
            { ...son(ENFANT), fr: ENFANT.fr },
            { ...son(ROSE), fr: ROSE.fr },
            { ...son(FEUILLE), fr: FEUILLE.fr },
          ],
          points: ['Dans ces trois-là, le *wâw* du début fait partie du mot. Cache-le avec ton doigt : ce qui reste ne veut plus rien dire. Remets-le vite.', 'Dans وَالشَّمْسُ, cache-le aussi : il reste الشَّمْسُ, le soleil. Là, c’était un nœud.', 'Et dans وَوَرَقَةٌ, il y en a deux de suite : le nœud, puis la première lettre de la feuille.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Où est le nœud ?',
        intro: 'Cherche le *wâw*, et regarde ce qu’il attache.',
        rounds: [
          { ask: 'Lis, puis touche l’image.', say: PAIN_ET_MIEL.say, choices: [CHAT_ET_SOURIS, PAIN_ET_MIEL, GARCON_ET_FILLE], answer: 1, explain: '*khubzun wa-ʿasalun*, du pain et du miel. Ces deux-là s’entendent très bien.' },
          { ask: 'Dans quelle case le *wâw* veut-il dire « et » ?', choices: [son(ROSE), son(ENFANT), son(ET_L_ANE)], answer: 2, hint: 'Cache le *wâw* avec ton doigt. Reste-t-il un mot ?', explain: '*wa-l-ḥimâru*, et l’âne. Dans وَرْدَةٌ et وَلَدٌ, le *wâw* appartient au mot.' },
          { ask: 'Qui est devant la page ?', say: DEVANT_MA_PAGE, choices: [son(LAYLA), son(MOI)], answer: 1, hint: 'C’est le tout premier mot.', explain: '*anâ*, moi. Et celui qui écrit « moi », c’est Yûsuf.' },
          { ask: 'Que fait Laylâ ?', say: ET_LAYLA_LIT, choices: [DORMIR, ECRIRE, LIRE], answer: 2, explain: '*taqraʾu*, elle lit. قَرَأَ, il a lu : ce sont les mêmes trois lettres.' },
          { ask: 'Où est-elle ?', say: ET_LAYLA_LIT, choices: [son(DEVANT), son(DERRIERE), son(SOUS)], answer: 1, hint: 'Regarde le dernier mot de la phrase.', explain: '*khalfî*, derrière moi. C’est خَلْفَ, avec un « î » au bout pour dire « moi ».' },
        ],
      },
      reward: { text: 'Deux lignes, et un premier fil rouge. La page est commencée.', word: ET_LAYLA_LIT, after: 'Yûsuf relit les deux lignes d’un trait. « Bon. Et maintenant ? » Derrière le rideau, quelque chose éternue.' },
      lines: 2,
    },

    {
      link: 'retour',
      tab: 'ـهُ',
      called: 'Le petit mot qui remplace un nom',
      kicker: 'Fil 2 sur 3',
      title: 'Derrière qui ?',
      text: [
        'Le rideau bouge. Une moustache, une patte, puis un chat tout entier. *Dakhala l-qiṭṭu mina n-nâfidhati !* Cette fois, il se passe quelque chose, et Yûsuf écrit aussi vite qu’il peut.',
        'Le chat des voisins a un fil rouge accroché à la patte. Le fil le suit sur le tapis, et il n’en finit pas. « Et un fil court derrière le chat », écrit Yûsuf. Laylâ secoue la tête. « Le chat est entré, un fil court derrière le chat. Le chat, le chat. On a compris. »',
        'Elle barre الْقِطِّ, et elle accroche à خَلْفَ une seule petite lettre : خَلْفَهُ, derrière lui. « Et si quelqu’un demande : derrière qui ? » « Il n’a qu’à remonter le fil. »',
      ],
      memo: { image: 'retour', text: 'ـهُ ne dit pas de nom. Pour savoir qui c’est, remonte le fil : tu viens de le lire.' },
      mouth: 'trois petits pas : *khal-fa-hu*. Le *h* est celui de هُوَ, léger comme la buée qu’on souffle sur une vitre. Pour « elle », le « â » de la fin dure deux temps : *khal-fa-hâ*.',
      model: DERRIERE_LUI.say,
      joints: {
        title: 'Remplace le nom',
        text: ['À droite, un petit mot. À gauche, quelqu’un dont on vient de parler. Touche le bouton orange : le nom s’en va, et un tout petit bout prend sa place.'],
        items: [
          { pieces: [DERRIERE, DU_CHAT], results: [{ say: [DERRIERE_LUI.say], fr: 'derrière lui', text: 'Lui ? Le chat.' }] },
          { pieces: [AVEC, MON_FRERE], results: [{ say: [AVEC_LUI.say], fr: 'avec lui', text: 'Lui ? Mon frère.' }] },
          { pieces: [DEVANT, MA_MERE], results: [{ say: [DEVANT_ELLE.say], fr: 'devant elle', text: 'Elle ? Ma mère. Pour une femme ou une fille, le petit bout est ـهَا.' }] },
        ],
      },
      pairs: { kicker: 'Un seul mot, deux personnages', title: 'De qui parle-t-on ?', text: 'Lis, puis touche. Dans l’image, un fil rouge entoure celui que le petit bout remplace.' },
      words: [DERRIERE_LUI, AVEC_LUI, DEVANT_ELLE, DERRIERE_ELLE],
      notes: [
        {
          title: 'Moi, lui, elle',
          words: [
            { ...son(DERRIERE_MOI), fr: DERRIERE_MOI.fr },
            { ...son(DERRIERE_LUI), fr: DERRIERE_LUI.fr },
            { ...son(DERRIERE_ELLE), fr: DERRIERE_ELLE.fr },
          ],
          points: ['Le début ne change pas : c’est toujours « derrière ». Seul le bout change : *î* pour moi, *hu* pour lui, *hâ* pour elle.', 'Tu reconnais le *hâʾ* de هُوَ, lui, et celui de هِيَ, elle.'],
        },
        {
          title: 'Son livre à lui, son livre à elle',
          words: [
            { ...son(SON_LIVRE_A_LUI), fr: SON_LIVRE_A_LUI.fr },
            { ...son(SON_LIVRE_A_ELLE), fr: SON_LIVRE_A_ELLE.fr },
          ],
          points: ['Les mêmes petits bouts se collent aussi aux choses. Ils disent à qui elles sont.', 'Le français écrit « son livre » dans les deux cas, et il faut deviner. L’arabe te le dit tout de suite.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Remonte le fil',
        intro: 'Quand tu vois ـهُ ou ـهَا, reviens un peu en arrière : de qui vient-on de parler ?',
        rounds: [
          { ask: 'Par où le chat est-il entré ?', say: CHAT_ENTRE, choices: [PORTE, FENETRE, ECHELLE], answer: 1, explain: '*mina n-nâfidhati*, par la fenêtre. La porte était ouverte, mais ce n’est pas son genre.' },
          { ask: 'Qu’est-ce qui court derrière lui ?', say: UN_FIL_COURT, choices: [CHIEN, SOURIS, UN_FIL], answer: 2, explain: '*khayṭun*, un fil. Aucune souris n’oserait.' },
          { ask: 'Un fil court خَلْفَهُ, derrière lui. Qui est « lui » ?', choices: [son(LE_CHAT), son(LAYLA)], answer: 0, hint: 'Remonte à la phrase d’avant : qui vient d’entrer ?', explain: '*al-qiṭṭu*, le chat. Son nom est dans la phrase d’avant, et cela suffit.' },
          { ask: '« Derrière elle » : quelle case ?', choices: [son(DERRIERE_LUI), son(DERRIERE_ELLE), son(DERRIERE_MOI)], answer: 1, hint: 'Pour « elle », le bout est plus long : il finit par un alif.', explain: '*khalfahâ*, derrière elle. خَلْفَهُ, c’est derrière lui.' },
          { ask: 'Lis, puis touche l’image.', say: AVEC_LUI.say, choices: [AVEC_LUI, DEVANT_ELLE, DERRIERE_LUI], answer: 0, explain: '*maʿahu*, avec lui. Karîm ne va nulle part sans son âne.' },
        ],
      },
      reward: { text: 'Quatre lignes. Un nœud de plus, et un premier fil qui remonte.', word: UN_FIL_COURT, after: 'Yûsuf pose son crayon. « Voilà, c’est fini. » « Et après ? » demande Laylâ. Le chat regarde le bureau.' },
      lines: 4,
    },

    {
      link: 'suite',
      tab: 'ثُمَّ',
      called: 'La suite',
      kicker: 'Fil 3 sur 3',
      title: 'Et après ?',
      text: [
        'Après, tout va très vite. Le chat prend son élan. *Hop !* Le voilà sur le bureau. Le pot à crayons s’envole, et Yûsuf manque de tomber de sa chaise. Puis plus un bruit. Le chat tourne deux fois sur lui-même, se couche au milieu de la feuille, et ferme les yeux.',
        '« Ma page ! » « Ne crie pas, dit Laylâ. Écris. » Yûsuf soulève une patte et cherche la ligne suivante. « Il a grimpé, et il s’est endormi. Il s’est endormi, et il a grimpé. Avec وَ, je peux tout mettre à l’envers, et personne ne le saura ! »',
        '« Alors change de fil, dit Laylâ. وَ attache. ثُمَّ fait avancer. » *Thumma ṣaʿida.* Puis il a grimpé. *Thumma nâma.* Puis il s’est endormi. Yûsuf glisse la dernière phrase juste sous la moustache.',
      ],
      memo: { image: 'suite', text: 'وَ met deux choses côte à côte. ثُمَّ les met l’une après l’autre : d’abord ceci, puis cela.' },
      mouth: 'glisse un peu la langue entre les dents, comme pour ثَلَاثَةٌ, trois. Puis appuie sur le *m* : *thum-ma*. Il en vaut deux.',
      model: PUIS,
      joints: {
        title: 'Échange-les',
        text: ['Deux verbes, et ثُمَّ au milieu. Touche le bouton orange : ils échangent leurs places. Les mots sont les mêmes. L’histoire, non.'],
        items: [
          {
            pieces: [ENTRER.say, SORTIR],
            results: [
              { say: [ENTRER.say, PUIS, SORTIR], fr: 'Il est entré, puis il est sorti.', text: 'Une petite visite.' },
              { say: [SORTIR, PUIS, ENTRER.say], fr: 'Il est sorti, puis il est entré.', text: 'Il avait oublié ses clés.' },
            ],
          },
          {
            pieces: [MANGER.say, DORMIR.say],
            results: [
              { say: [MANGER.say, PUIS, DORMIR.say], fr: 'Il a mangé, puis il s’est endormi.', text: 'Une journée de chat.' },
              { say: [DORMIR.say, PUIS, MANGER.say], fr: 'Il s’est endormi, puis il a mangé.', text: 'Une journée de chat, aussi.' },
            ],
          },
          {
            pieces: [PARTIR, REVENIR],
            results: [
              { say: [PARTIR, PUIS, REVENIR], fr: 'Il est parti, puis il est rentré.', text: 'Tout va bien.' },
              { say: [REVENIR, PUIS, PARTIR], fr: 'Il est rentré, puis il est parti.', text: 'Il ne faisait que passer.' },
            ],
          },
        ],
      },
      pairs: { kicker: 'Deux images, dans l’ordre', title: 'D’abord, puis', text: 'Lis jusqu’au bout avant de toucher. Dans l’image, tout commence en haut, à droite.' },
      words: [BOIRE_PUIS_DORMIR, RIRE_PUIS_PLEURER, ECRIRE_PUIS_LIRE, MANGER_PUIS_BOIRE],
      notes: [
        {
          title: 'وَ ou ثُمَّ ?',
          points: [
            'Avec وَ, on ne dit pas ce qui vient d’abord. « Il a mangé et il a bu » : peut-être en même temps.',
            'Avec ثُمَّ, l’ordre est sûr. Et entre les deux, il s’est passé un petit moment.',
            'Sur la ligne aussi, ils sont différents. وَ se colle au mot d’après. ثُمَّ a deux lettres et une shadda, et il garde un blanc de chaque côté.',
          ],
        },
        {
          title: 'Qui a grimpé ?',
          points: ['Dans ثُمَّ صَعِدَ, personne n’a écrit « il ». Le verbe le dit déjà : صَعِدَ, il a grimpé.', 'Mais qui, « il » ? La phrase d’avant parle d’un chat et d’un fil. Un fil ne grimpe pas tout seul sur un bureau. Quand tu hésites, demande-toi qui peut faire ça.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Dans quel ordre ?',
        intro: 'Avant ثُمَّ, ce qui arrive d’abord. Après ثُمَّ, la suite.',
        rounds: [
          { ask: 'Lis, puis touche l’image.', say: BOIRE_PUIS_DORMIR.say, choices: [MANGER_PUIS_BOIRE, BOIRE_PUIS_DORMIR, RIRE_PUIS_PLEURER], answer: 1, explain: '*shariba thumma nâma*, il a bu, puis il s’est endormi. Un verre de lait, et au lit.' },
          { ask: 'Qu’a-t-il fait d’abord ?', say: ECRIRE_PUIS_LIRE.say, choices: [LIRE, DORMIR, ECRIRE], answer: 2, explain: '*kataba*, il a écrit. Ce qui vient d’abord est avant ثُمَّ, donc à sa droite.' },
          { ask: '« Puis » : quelle case ?', choices: [son(DE), son(PUIS), son(ET)], answer: 1, hint: 'Cherche trois points, et une shadda.', explain: '*thumma*, puis. وَ, c’est « et ».' },
          { ask: 'Sur quoi le chat a-t-il grimpé ?', say: IL_GRIMPE, choices: [ARBRE, UN_LIT, BUREAU], answer: 2, explain: '*ʿala l-maktabi*, sur le bureau. Il y a un pont au milieu. Tu l’as passé sans y penser ?' },
          { ask: 'Et après, qu’a-t-il fait ?', say: IL_DORT, choices: [MANGER, DORMIR, LIRE], answer: 1, explain: '*nâma*, il s’est endormi. Sur la seule feuille de toute la chambre, bien sûr.' },
        ],
      },
      reward: { text: 'Six lignes, cinq fils rouges, et plus un seul blanc.', word: IL_DORT, after: '« Elle est écrite », murmure Yûsuf, pour ne réveiller personne. « Écrite, oui, dit Laylâ. Maintenant, il faut la lire. »' },
      lines: 6,
    },
  ],

  photos: {
    tab: 'La page',
    kicker: 'Six phrases, une seule image',
    title: 'Toute la scène',
    text: [
      'Voilà ce que Yûsuf a vu de sa chaise, ce lundi, entre cinq heures et cinq heures et quart. Tout tient dans la même image.',
      'Le chat y est quatre fois. Il n’y a pourtant qu’un chat. Suis le fil : tu verras par où il est passé.',
    ],
    items: [
      { ...DEVANT_MA_PAGE, image: 'scene1', gloss: ['moi', 'devant', 'ma page'], caption: 'Depuis un bon moment, d’ailleurs.' },
      { ...ET_LAYLA_LIT, image: 'scene2', gloss: ['et Laylâ', 'lit', 'derrière moi'], caption: 'Elle en est à la page 40. Lui, à la première.' },
      { ...CHAT_ENTRE, image: 'scene3', gloss: ['est entré', 'le chat', 'par', 'la fenêtre'], caption: 'Personne ne l’avait invité.' },
      { ...UN_FIL_COURT, image: 'scene4', gloss: ['et un fil', 'court', 'derrière lui'], caption: 'On ne sait pas encore où il commence.' },
      { ...IL_GRIMPE, image: 'scene5', gloss: ['puis', 'il a grimpé', 'sur', 'le bureau'], caption: 'Le pot à crayons n’a rien vu venir.' },
      { ...IL_DORT, image: 'scene6', gloss: ['puis', 'il s’est endormi', 'sur', 'ma page'], caption: 'Juste sur la dernière ligne.' },
    ],
    band: { title: 'La page de Yûsuf', open: 'd’un trait, sans perdre le fil.' },
    note: {
      title: 'Un début, un milieu, une fin',
      points: [
        'Au début, on installe : qui est là, et où. Personne ne bouge encore.',
        'Au milieu, quelque chose arrive. Ici, par la fenêtre.',
        'À la fin, tout s’arrête. Et le dernier mot de la page est aussi celui de la première phrase : صَفْحَتِي. La boucle est fermée.',
      ],
      travel: 'en latin, un « texte », c’était un tissu : des fils qui se croisent, et qui se tiennent. Et « coton » nous vient de l’arabe قُطْنٌ, *quṭnun*, en passant par l’Italie.',
    },
    practice: {
      kind: 'choix',
      title: 'As-tu tout suivi ?',
      intro: 'Remonte à la page chaque fois que tu en as besoin. Elle est là pour ça.',
      rounds: [
        { ask: 'Qui lit ?', say: ET_LAYLA_LIT, choices: [son(LAYLA), son(LE_CHAT), son(MOI)], answer: 0, hint: 'Son nom est collé au *wâw*.', explain: '*laylâ*. Elle n’a pas levé les yeux une seule fois.' },
        { ask: 'Le chat est entré par la fenêtre. Quelle phrase vient juste après ?', choices: [son(IL_GRIMPE), son(UN_FIL_COURT), son(IL_DORT)], answer: 1, hint: 'Il entre, et quelque chose le suit.', explain: 'وَ attache cette phrase à l’entrée du chat, et ـهُ remonte jusqu’à lui.' },
        { ask: 'Sur quoi le chat s’est-il endormi ?', say: IL_DORT, choices: [UN_LIT, UNE_PAGE, ARBRE], answer: 1, explain: '*ʿalâ ṣafḥatî*, sur ma page. Le lit était juste à côté, tout chaud.' },
        { ask: 'Laquelle peut ouvrir la page ?', choices: [son(IL_DORT), son(DEVANT_MA_PAGE)], answer: 1, hint: 'Méfie-toi de celle qui commence par un fil.', explain: '*anâ amâma ṣafḥatî* n’a besoin de personne. ثُمَّ, lui, réclame une phrase avant.' },
        { ask: 'صَعِدَ, il a grimpé. Qui ça, « il » ?', choices: [UN_FIL, SOURIS, CHAT], answer: 2, hint: 'Remonte la page : qui est entré ?', explain: '*qiṭṭun*, un chat. Le fil est monté aussi, mais il n’a pas eu le choix.' },
      ],
    },
  },

  page: {
    title: TITRE,
    lines: [
      {
        words: [MOI, DEVANT, MA_PAGE],
        roles: [
          ['qui', 'أَنَا'],
          ['ou', 'أَمَامَ صَفْحَتِي'],
        ],
        tells: { qui: 'Moi, Yûsuf.', quoi: 'Je suis là. « Je suis » ne s’écrit pas.', ou: 'Devant ma page.' },
      },
      {
        words: [ET_LAYLA, dit('تَقْرَأُ', 'taqraʾu'), DERRIERE_MOI],
        roles: [
          ['fil', 'وَ'],
          ['qui', 'لَيْلَى'],
          ['quoi', 'تَقْرَأُ'],
          ['ou', 'خَلْفِي'],
        ],
        tells: { qui: 'Laylâ.', quoi: 'Elle lit.', ou: 'Derrière moi.' },
      },
      {
        words: [ENTRER.say, LE_CHAT, dit('مِنَ', 'mina'), dit('النَّافِذَةِ', 'an-nâfidhati')],
        roles: [
          ['quoi', 'دَخَلَ'],
          ['qui', 'الْقِطُّ'],
          ['ou', 'مِنَ النَّافِذَةِ'],
        ],
        tells: { qui: 'Le chat.', quoi: 'Il est entré.', ou: 'Par la fenêtre.' },
      },
      {
        words: [dit('وَخَيْطٌ', 'wa-khayṭun'), dit('يَجْرِي', 'yajrî'), DERRIERE_LUI.say],
        roles: [
          ['fil', 'وَ'],
          ['qui', 'خَيْطٌ'],
          ['quoi', 'يَجْرِي'],
          ['ou', 'خَلْفَ'],
          ['fil', 'هُ'],
        ],
        tells: { qui: 'Un fil.', quoi: 'Il court.', ou: 'Derrière lui, le chat.' },
      },
      {
        words: [PUIS, GRIMPER.say, SUR, dit('الْمَكْتَبِ', 'al-maktabi')],
        roles: [
          ['fil', 'ثُمَّ'],
          ['quoi', 'صَعِدَ'],
          ['ou', 'عَلَى الْمَكْتَبِ'],
        ],
        tells: { qui: 'Le chat. Le verbe dit déjà « il ».', quoi: 'Il a grimpé.', ou: 'Sur le bureau.' },
      },
      {
        words: [PUIS, DORMIR.say, SUR, MA_PAGE],
        roles: [
          ['fil', 'ثُمَّ'],
          ['quoi', 'نَامَ'],
          ['ou', 'عَلَى صَفْحَتِي'],
        ],
        tells: { qui: 'Encore le chat.', quoi: 'Il s’est endormi.', ou: 'Sur ma page.' },
      },
    ],
    parts: [
      { title: 'Le début', text: 'Personne ne bouge.', lines: 2 },
      { title: 'Le milieu', text: 'Quelque chose arrive.', lines: 3 },
      { title: 'La fin', text: 'Tout s’arrête.', lines: 1 },
    ],
    reread: {
      tab: 'Relire',
      title: 'Relire, trois fois',
      text: [
        'Yûsuf relève la tête. « Je l’ai lue. C’est fait. » « Tu l’as lue une fois, répond Laylâ. La première fois, on déchiffre. La deuxième, on respire. La troisième, on voit le chat. »',
        'Personne ne compte les minutes. Arrête-toi où tu veux, reviens en arrière autant que tu veux.',
      ],
      steps: [
        { title: 'Avec le doigt', text: 'Pose ton doigt sur le premier mot, à droite. Lis-le, puis passe au suivant, lentement, sans en sauter un seul. Si un mot t’arrête, touche-le : il se dit tout seul, et tu vois ce qu’il veut dire.', done: 'C’est lu, mot par mot' },
        { title: 'Avec le souffle', text: 'Maintenant, une phrase, un souffle. Respire au bout de la ligne, pas avant. Les ponts de la porte 10 se posent tout seuls entre les mots. Lis, puis touche la phrase pour comparer.', done: 'C’est lu, phrase par phrase' },
        { title: 'Pour l’histoire', text: 'Et maintenant, toute la page. Ne pense plus aux lettres. Regarde la fenêtre, le chat, le bureau. Quand tu as fini, écoute-la d’un bout à l’autre.', done: 'C’est lu, du début à la fin' },
      ],
      after: 'Relis-la demain. Elle te paraîtra plus courte. Elle n’aura pourtant pas perdu un mot.',
    },
  },

  writing: {
    title: 'Une copie pour Médine',
    text: [
      'Bilâl attend sa page, et elle est sous le chat. Yûsuf prend une feuille neuve, et il recopie. Il commence par la ligne que la queue cache encore : *thumma nâma ʿalâ ṣafḥatî*.',
      '« Un mot à la fois, dit Laylâ. Tu regardes, tu caches, tu écris. Et quand la phrase est finie, tu la relis comme si elle était de quelqu’un d’autre. »',
    ],
    build: {
      word: MA_PAGE,
      steps: [
        { ink: 'صَـ', letter: 'ص', syllable: 'a', text: '*ṣa*. Le *ṣâd* : une boucle couchée, puis sa petite dent. La main se tend.' },
        { ink: 'صَفْحَـ', letter: 'ح', syllable: 'a', text: '*ḥa*. Deux lettres d’un coup : le *fâʾ*, qui n’a pas de voyelle et ferme *ṣaf*, puis la vague du *ḥâʾ*.' },
        { ink: 'صَفْحَتِي', letter: 'ت', syllable: 'ii', text: '*tî*. Au bout de صَفْحَةٌ, le ة était fermé. Quelque chose le suit, alors il s’ouvre : ت. Et le *yâʾ* dit que cette page est à moi.' },
      ],
    },
    tip: 'Entre deux mots, laisse un blanc. ثُمَّ en a un de chaque côté. وَ n’en a qu’un, devant lui : derrière, il est déjà collé au mot suivant.',
    trace: [
      { ...PUIS, bare: 'ثم' },
      { ar: DORMIR.ar, tr: DORMIR.tr, fr: DORMIR.fr, bare: 'نام' },
      { ...SUR, bare: 'على' },
      { ...MA_PAGE, bare: 'صفحتي' },
    ],
    copy: IL_DORT,
    dictation: [{ ...CHAT_ENTRE, fr: 'Le chat est entré par la fenêtre.' }],
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'Le soleil et la lune',
    text: [
      'Le soir tombe. Le chat dort toujours. Par la fenêtre, Yûsuf regarde le soleil passer derrière les toits. Un peu plus tard, la lune arrive à son tour. « On dirait qu’elle le suit », dit-il.',
      'Laylâ ouvre son Coran à la sourate 91, الشَّمْسُ, *ash-Shams*, le Soleil. « C’est écrit ici, en deux versets. Et le second tient au premier par un petit bout que tu connais. »',
    ],
    word: ELLE_LE_SUIT,
    syllables: [
      { letter: 'ت', file: 'a' },
      { letter: 'ل', file: 'aa' },
      { letter: 'ه', file: 'aa' },
    ],
    meaning: [
      '*Talâhâ*. D’abord تَلَا, suivre. Puis, tout au bout, ـهَا. Il te renvoie en arrière : suivre qui ?',
      'Remonte le fil jusqu’au verset d’avant. C’est le soleil. En arabe, « soleil » est un mot féminin, et « lune » un mot masculin. Voilà pourquoi tu lis ـهَا, et pas ـهُ.',
    ],
    previous: {
      ar: 'وَالشَّمْسِ وَضُحَاهَا',
      tr: 'wa-sh-shamsi wa-ḍuḥâhâ',
      fr: 'Par le soleil et sa clarté du matin,',
      source: 'Coran, sourate ash-Shams (91), verset 1',
      recited: '091-001',
    },
    verse: {
      ar: 'وَالْقَمَرِ إِذَا تَلَاهَا',
      tr: 'wa-l-qamari idhâ talâhâ',
      fr: 'et par la lune quand elle le suit,',
      source: 'Coran, sourate ash-Shams (91), verset 2',
      recited: '091-002',
    },
    around: [
      'Le tout premier وَ est un serment, comme à la porte 9 : « Par le soleil ». Les suivants attachent à ce serment la clarté du matin, puis la lune.',
      'ضُحَاهَا, sa clarté du matin. Encore ـهَا, et c’est encore le soleil. إِذَا veut dire « quand ».',
      'Au début des deux versets, un pont se cache dans le mot : *wa-sh-shamsi*, *wa-l-qamari*. Dans le premier, le *lâm* se tait. Dans le second, il parle.',
      'Écoute enfin comment ils finissent : *ḍuḥâhâ*, *talâhâ*. La sourate a quinze versets, et tous finissent par ce son. Ils se tiennent aussi par l’oreille.',
    ],
    othersText: 'Deux fois deux versets, qui se suivent dans le Coran. Le premier va avec le deuxième, le troisième avec le quatrième. Chaque fois, le second commence par un fil que tu connais : وَ, puis ثُمَّ.',
    others: [
      { ...phrase('أَلَمْ نَجْعَلْ لَهُ عَيْنَيْنِ', 'a-lam najʿal lahu ʿaynayni', 'Ne lui avons-Nous pas donné deux yeux,'), source: 'Coran, sourate al-Balad (90), verset 8', recited: '090-008' },
      { ...phrase('وَلِسَانًا وَشَفَتَيْنِ', 'wa-lisânan wa-shafatayni', 'et une langue, et deux lèvres ?'), source: 'Coran, sourate al-Balad (90), verset 9', recited: '090-009' },
      { ...phrase('فَإِذَا قَرَأْنَاهُ فَاتَّبِعْ قُرْآنَهُ', 'fa-idhâ qaraʾnâhu fa-ttabiʿ qurʾânahu', 'Quand Nous le récitons, suis sa récitation.'), source: 'Coran, sourate al-Qiyâma (75), verset 18', recited: '075-018' },
      { ...phrase('ثُمَّ إِنَّ عَلَيْنَا بَيَانَهُ', 'thumma inna ʿalaynâ bayânahu', 'Puis c’est à Nous de l’expliquer.'), source: 'Coran, sourate al-Qiyâma (75), verset 19', recited: '075-019' },
    ],
    note: 'Dans les deux derniers, trois mots finissent par ـهُ. Il s’agit chaque fois du Coran. Le petit فَ, « alors », se colle au mot d’après, comme وَ : dans فَاتَّبِعْ, suis, il passe devant l’alif, et l’alif se tait. Quant à تَلَا, il veut dire suivre, et aussi réciter le Coran. De là vient تِلَاوَةٌ, *tilâwatun*, la récitation.',
  },

  challenge: [
    { ask: 'Que veut dire ce mot ?', show: PUIS.ar, choices: [{ label: 'et', ...son(ET) }, { label: 'puis', ...son(PUIS) }, { label: 'derrière', ...son(DERRIERE) }], answer: 1, explain: 'ثُمَّ : puis. Il dit ce qui vient après. وَ, c’est « et ».' },
    { ask: 'Quel mot va avec l’image ?', image: 'fil', choices: [son(CORDE), son(UN_FIL), son(UNE_PAGE)], answer: 1, explain: 'خَيْطٌ : un fil. حَبْلٌ, c’est une corde.' },
    { ask: 'Dans quelle case le wâw veut-il dire « et » ?', choices: [son(ROSE), son(FEUILLE), son(ET_LE_SOLEIL)], answer: 2, explain: 'وَالشَّمْسُ : et le soleil. Dans les deux autres, le wâw appartient au mot.' },
    { ask: 'Que vois-tu sur l’image ?', image: 'painmiel', choices: [son(PAIN_ET_MIEL), son(CHAT_ET_SOURIS), son(STYLO_ET_FEUILLE)], answer: 0, explain: 'خُبْزٌ وَعَسَلٌ : du pain et du miel.' },
    { ask: '« Derrière elle » : quelle case ?', choices: [son(DEVANT_ELLE), son(DERRIERE_LUI), son(DERRIERE_ELLE)], answer: 2, explain: 'خَلْفَهَا : derrière elle. خَلْفَهُ, c’est derrière lui, et أَمَامَهَا, devant elle.' },
    { ask: 'Qu’a-t-il fait d’abord ?', show: BOIRE_PUIS_DORMIR.ar, choices: [{ label: DORMIR.fr, ...son(DORMIR) }, { label: BOIRE.fr, ...son(BOIRE) }, { label: MANGER.fr, ...son(MANGER) }], answer: 1, explain: 'شَرِبَ : il a bu. Ce qui arrive d’abord est avant ثُمَّ.' },
    { ask: 'Que dit cette phrase ?', show: CHAT_ENTRE.ar, choices: [{ label: 'Le chat est entré par la fenêtre.', ...son(CHAT_ENTRE) }, { label: IL_GRIMPE.fr, ...son(IL_GRIMPE) }, { label: IL_DORT.fr, ...son(IL_DORT) }], answer: 0, explain: 'دَخَلَ : il est entré. مِنَ النَّافِذَةِ : par la fenêtre.' },
    { ask: 'Et celle-ci ?', show: UN_FIL_COURT.ar, choices: [{ label: 'Et Laylâ lit derrière moi.', ...son(ET_LAYLA_LIT) }, { label: 'Le chat est entré par la fenêtre.', ...son(CHAT_ENTRE) }, { label: 'Et un fil court derrière lui.', ...son(UN_FIL_COURT) }], answer: 2, explain: 'خَيْطٌ يَجْرِي : un fil court. خَلْفَهُ : derrière lui, le chat.' },
    { ask: 'Qui s’est endormi ?', show: IL_DORT.ar, choices: [{ label: 'Laylâ', ...son(LAYLA) }, { label: 'le chat', ...son(LE_CHAT) }, { label: 'moi', ...son(MOI) }], answer: 1, explain: 'نَامَ dit déjà « il ». Et « il », c’est celui qui vient de grimper : le chat.' },
    { ask: 'Un mot du Coran. Que veut-il dire ?', show: ELLE_LE_SUIT.ar, choices: [{ label: ELLE_LE_SUIT.fr, ...son(ELLE_LE_SUIT) }, { label: DERRIERE_ELLE.fr, ...son(DERRIERE_ELLE) }, { label: SON_LIVRE_A_ELLE.fr, ...son(SON_LIVRE_A_ELLE) }], answer: 0, explain: 'تَلَا : suivre. Le petit ـهَا remonte jusqu’au soleil, dans le verset d’avant.' },
  ],

  end: {
    count: 'Lundi, une feuille blanche. Aujourd’hui, six phrases qui se tiennent, et une page lue du début à la fin. Tu sais :',
    title: 'Au bout du fil',
    text: [
      'Le lendemain, le chat est parti, mais le fil est resté. Il descend du bureau, il traverse la chambre, il sort par la fenêtre. « On le suit ? » demande Laylâ.',
      'Il fait le tour de la cour, puis deux fois le tour de la poubelle, et il monte chez les voisins. Là, sur une chaise, il y a un pull rouge. Enfin, ce qu’il en reste : une manche et demie.',
      '« Le chat a défait un pull, dit Laylâ. Toi, tu as fait une page. Avec le même fil. » Le soir, Bilâl répond. Il a tout lu, jusqu’au bout. Il n’envoie qu’un mot.',
    ],
    image: 'pull',
    phrase: phrase('اكْتُبْ', 'uktub', 'Écris !'),
    after: [
      'C’est le frère jumeau de اقْرَأْ, lis. « J’ai écrit ce que je voyais, dit Yûsuf. Et maintenant ? » « Maintenant, dit Laylâ, tu vas écrire ce que tu entends. »',
      'C’est ce qui t’attend derrière la porte 12, la dictée. Et relis ta page demain, puis dans une semaine. Elle n’aura pas changé. Toi, si.',
    ],
  },

  lesson: [
    {
      title: 'وَ attache',
      level: 2,
      blocks: [
        { type: 'p', text: 'وَ, *wa*, veut dire « et ». Il se colle au mot d’après, sans blanc.' },
        { type: 'ul', items: ['Entre deux mots : خُبْزٌ وَعَسَلٌ, du pain et du miel.', 'Entre deux phrases : دَخَلَ الْقِطُّ وَخَيْطٌ يَجْرِي خَلْفَهُ, le chat est entré, et un fil court derrière lui.', 'Devant الْ, il fait un pont : وَالْحِمَارُ, *wa-l-ḥimâru*, et l’âne.'] },
        { type: 'p', text: 'Quelques mots commencent par un *wâw* à eux : وَلَدٌ, un enfant, وَرْدَةٌ, une rose, وَرَقَةٌ, une feuille. Cache-le. S’il ne reste pas de mot, ce n’était pas « et ».' },
      ],
    },
    {
      title: 'Le petit bout qui remplace un nom',
      level: 2,
      blocks: [
        { type: 'p', text: 'Pour ne pas répéter un nom, on accroche un petit bout à la fin du mot.' },
        { type: 'ul', items: ['Moi : خَلْفِي, *khalfî*, derrière moi.', 'Lui : خَلْفَهُ, *khalfahu*, derrière lui.', 'Elle : خَلْفَهَا, *khalfahâ*, derrière elle.'] },
        { type: 'p', text: 'Au bout d’une chose, il dit à qui elle est : كِتَابُهُ, son livre à lui, كِتَابُهَا, son livre à elle, صَفْحَتِي, ma page.' },
        { type: 'p', text: 'Après un « i », ـهُ devient ـهِ, parce que c’est plus facile à dire : فِي بَيْتِهِ, *fî baytihi*, dans sa maison.' },
      ],
    },
    {
      title: 'ثُمَّ fait avancer',
      level: 2,
      blocks: [
        { type: 'p', text: 'ثُمَّ, *thumma*, veut dire « puis ». Ce qui est avant lui arrive d’abord. Ce qui est après lui arrive ensuite, au bout d’un petit moment.' },
        { type: 'ul', items: ['أَكَلَ وَشَرِبَ, il a mangé et il a bu : on ne sait pas dans quel ordre.', 'أَكَلَ ثُمَّ شَرِبَ, il a mangé, puis il a bu.'] },
        { type: 'p', text: 'Il existe un troisième fil, فَ, *fa* : « et aussitôt ». Il se colle au mot d’après, comme وَ : دَخَلَ فَنَامَ, *dakhala fa-nâma*, il est entré et s’est endormi aussitôt.' },
      ],
    },
    {
      title: 'Le verbe dit déjà « il »',
      level: 2,
      blocks: [
        { type: 'p', text: 'صَعِدَ, il a grimpé. نَامَ, il s’est endormi. « Il » ne s’écrit pas à part : il est dans le verbe. Pour savoir qui c’est, on remonte à la phrase d’avant.' },
        { type: 'ul', items: ['Pour « elle », au passé, un *tâʾ* s’ajoute à la fin : صَعِدَتْ, *ṣaʿidat*, elle a grimpé.', 'Au présent, c’est le début qui change : يَقْرَأُ, *yaqraʾu*, il lit, تَقْرَأُ, *taqraʾu*, elle lit.'] },
      ],
    },
    {
      title: 'Lire et relire une page',
      level: 2,
      blocks: [
        { type: 'p', text: 'Le début dit qui est là, et où. Au milieu, quelque chose arrive. À la fin, tout s’arrête.' },
        { type: 'ul', items: ['D’abord avec le doigt, un mot après l’autre.', 'Puis avec le souffle, une phrase à la fois.', 'Puis toute la page, pour l’histoire.'] },
        { type: 'p', text: 'Si une phrase te résiste, reviens à son premier mot et pose-lui les trois questions : qui, fait quoi, où ?' },
      ],
    },
  ],
} satisfies DoorStory
