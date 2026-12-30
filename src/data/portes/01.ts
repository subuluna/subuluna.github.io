/** Porte 1, « La petite porte » : ب, les trois voyelles, leurs longues et le tanwîn. Au grenier, une étiquette que personne ne sait lire ; chaque page en éclaire un morceau. */
import type { Glyph } from '../adventures'
import type { DoorPhrase, DoorStory, DoorWord } from '../portes'

const mot = (image: DoorWord['image'], ar: string, tr: string, fr: string): DoorWord => ({ image, ar, tr, fr, say: { ar, tr } })
const phrase = (ar: string, tr: string, fr: string): DoorPhrase => ({ ar, tr, fr })
const glyphe = (ar: string, tr: string): Glyph => ({ ar, tr })
const son = ({ ar, tr }: Glyph) => ({ say: { ar, tr } })

const PORTE = mot('porte', 'بَابٌ', 'bâbun', 'une porte')
const PAPA = mot('papa', 'بَابَا', 'bâbâ', 'papa')
const MA_PORTE = mot('maporte', 'بَابِي', 'bâbî', 'ma porte')

const BA_NOM = glyphe('ب', 'bâʾ')
const [A, I, U] = [glyphe('بَ', 'ba'), glyphe('بِ', 'bi'), glyphe('بُ', 'bu')]
const [AA, II, UU] = [glyphe('بَا', 'bâ'), glyphe('بِي', 'bî'), glyphe('بُو', 'bû')]
const [AN, IN, UN] = [glyphe('بً', 'ban'), glyphe('بٍ', 'bin'), glyphe('بٌ', 'bun')]
// D'autres lettres, à ne pas confondre : on les entend par leur nom.
const [TA, THA, NUN, JIM] = [glyphe('ت', 'tâʾ'), glyphe('ث', 'thâʾ'), glyphe('ن', 'nûn'), glyphe('ج', 'jîm')]

export default {
  cover: {
    image: 'grenier',
    text: ['Dimanche, il pleut. Yûsuf et Laylâ montent au grenier, juste pour voir. Des valises, un vélo sans roues, une lampe sans ampoule. Et tout au fond, derrière les cartons, une petite porte bleue.', 'Même Yûsuf devrait se baisser pour y passer. Un panneau de bois y pend de travers :'],
    letter: { text: 'Défense d’entrer sans savoir lire.', from: 'Écrit à la peinture, par quelqu’un de pas très grand' },
    after: [
      '— Mais on sait lire ! dit Yûsuf. Je viens de lire le panneau.',
      '— Pas ça, dit Laylâ.',
      'Elle montre une étiquette jaunie, collée au milieu de la porte. Un seul mot, en arabe. Il y en a une autre sous un dessin d’enfant, punaisé juste à côté.',
      '— On apprend combien de lettres, pour lire un mot ? demande Yûsuf.',
      'Laylâ ouvre un carnet tout neuf, à la première page.',
      '— On va le savoir.',
    ],
    people: [
      { who: 'yusuf', name: 'Yûsuf', text: 'voit des formes partout, même dans les lettres.' },
      { who: 'layla', name: 'Laylâ', text: 'note tout dans son carnet.' },
    ],
    goals: ['reconnaître la lettre ب, à n’importe quelle place dans un mot', 'lire les trois voyelles, courtes et longues', 'lire tes trois premiers mots, et les comprendre', 'écrire « porte » en arabe, sans modèle'],
    ahead: true,
    path: [
      { kicker: 'un mot', phrase: PORTE, door: 1 },
      { kicker: 'une phrase', phrase: phrase('الْوَلَدُ يَرْسُمُ بَيْتًا', 'al-waladu yarsumu baytan', 'L’enfant dessine une maison.'), door: 5 },
      { kicker: 'sans t’arrêter', phrase: phrase('يَلْعَبُ الْأَطْفَالُ فِي الْحَدِيقَةِ', 'yalʿabu l-aṭfâlu fi l-ḥadîqati', 'Les enfants jouent dans le jardin.'), door: 8 },
    ],
  },

  letters: [
    {
      step: 'sens',
      tab: 'Sens',
      called: 'Par où commencer',
      kicker: 'Avant la première lettre',
      title: 'Par la droite',
      text: [
        'Yûsuf colle son nez sur l’étiquette de la porte. Il commence à gauche, comme toujours.',
        '— Ça ne ressemble à rien.',
        '— Normal, dit Laylâ. Tu es au bout du mot.',
        'L’arabe se lit de droite à gauche. Le mot commence là où, toi, tu finirais.',
      ],
      memo: { image: 'etiquette', text: 'Le doigt part de la droite. Écoute le mot : tu ne sais pas encore ce qu’il veut dire, et c’est très bien.' },
      model: PORTE.say,
      alphabet: { title: 'Vingt-huit lettres', text: 'Les voici toutes, de droite à gauche. Touche celles qui te plaisent : chacune dit son nom. Il n’y a rien à retenir. Aujourd’hui, tu n’en apprends qu’une, celle qui est en orange.' },
      words: [],
      notes: [
        {
          title: 'Trois choses à savoir',
          points: ['On lit et on écrit de droite à gauche.', 'Dans un mot, les lettres se donnent la main, comme dans notre écriture attachée. Il n’y a pas de majuscules.', 'Les petits signes, au-dessus et en dessous des lettres, sont les voyelles. Elles aident à lire. Tu vas les apprendre dans un instant.'],
        },
        {
          title: 'L’arabe avec nos lettres',
          points: ['Sous l’arabe, tu verras souvent des lettres françaises, comme *bâbun*. C’est une béquille : elle dit comment le mot se prononce.', 'Regarde toujours l’arabe d’abord. Plus tard, la béquille s’en ira toute seule.'],
        },
      ],
      reads: 0,
      reward: { text: 'Deux étiquettes, et pas un mot lisible. Mais tu sais déjà de quel côté les prendre.' },
    },

    {
      step: 'lettre',
      tab: 'ب',
      called: 'La lettre bâʾ',
      kicker: 'Ta première lettre',
      title: 'Un bateau et son ancre',
      text: ['Laylâ pose le doigt à droite de l’étiquette, sur la première lettre. Une coque un peu creuse, et un point juste en dessous.', '— Un bateau, dit Yûsuf. Et le point, c’est son ancre.', 'Laylâ le dessine dans son carnet. C’est le *bâʾ*.'],
      memo: { image: 'bateau', text: 'Le *bâʾ* commence comme « bateau », et il en a la forme.' },
      model: BA_NOM,
      mouth: 'le « b » de « bateau » : les lèvres fermées, puis ouvertes.',
      words: [],
      notes: [
        {
          title: 'Son nom et son son',
          points: ['Elle s’appelle *bâʾ*, mais dans un mot, elle fait seulement « b ». C’est pareil en français : la lettre s’appelle « bé », et dans « bateau », on n’entend que « b ».', 'La petite virgule, au bout de *bâʾ*, est un son que tu apprendras à la porte 5. Pour l’instant, dis « bâ ».'],
        },
        { title: 'Un point qui compte', points: ['D’autres lettres ont la même coque. Seuls leurs points les séparent.', 'Un seul point, et en dessous : c’est lui.'] },
      ],
      practice: {
        kind: 'choix',
        title: 'Retrouve le bateau',
        intro: 'Regarde la coque, puis le point. Tu entendras le nom de la lettre que tu touches.',
        rounds: [
          { ask: 'Où est le *bâʾ* ?', choices: [son(TA), son(BA_NOM)], answer: 1, hint: 'Son ancre est sous le bateau.', explain: 'un seul point, en dessous.' },
          { ask: 'Et ici ?', choices: [son(BA_NOM), son(THA), son(NUN)], answer: 0, hint: 'Les autres portent leurs points au-dessus.', explain: 'c’est le *bâʾ*.' },
          { ask: 'Attention, deux de ces lettres ont leur point en bas. Laquelle est le *bâʾ* ?', choices: [son(JIM), son(NUN), son(BA_NOM)], answer: 2, hint: 'Cherche une coque de bateau, large et plate.', explain: 'la coque, et son ancre.' },
        ],
      },
      reads: 0,
      reward: { text: 'Regarde l’étiquette de la porte : il y a deux bateaux. Celle du dessin aussi en a deux. Mais un bateau tout seul ne dit rien. Il lui faut du vent.' },
    },

    {
      step: 'courtes',
      tab: 'بَ',
      called: 'Les voyelles courtes',
      kicker: 'Trois voyelles',
      title: 'Du monde autour du bateau',
      text: ['Yûsuf essaie quand même. « *B*, *b*, *b*… » On dirait une bulle.', '— Il te manque les voyelles, dit Laylâ.', 'En arabe, elles sont toutes petites. Elles se posent autour de la lettre, et le bateau se met à parler.'],
      memo: { image: 'flotte', text: 'Une mouette au-dessus : *ba*. Un poisson en dessous : *bi*. Un rond de fumée : *bu*.' },
      model: A,
      mouth: '*u* se lit toujours « ou » : *bu*, comme au début de « bouton ».',
      tiles: { title: 'Ses trois sons', text: 'Le trait du dessus dit *a*. Le trait du dessous dit *i*. La petite boucle dit *ou*. Lis chaque case, puis touche-la.', rows: [{ label: 'courte', files: ['a', 'i', 'u'] }] },
      words: [],
      notes: [
        {
          title: 'D’abord la lettre, ensuite sa voyelle',
          points: ['On lit toujours la lettre, puis le signe : « b », puis « a », *ba*. Même quand le signe est en dessous.', 'Ces signes ont un nom : *fatḥa* pour le *a*, *kasra* pour le *i*, *ḍamma* pour le *u*. Tu peux aussi dire « la mouette », « le poisson » et « la fumée ».'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Qui est là ?',
        intro: 'Lis chaque case tout bas, puis touche la bonne.',
        rounds: [
          { ask: '« ba » : quelle case ?', choices: [son(I), son(A)], answer: 1, hint: 'Cherche la mouette, au-dessus.', explain: 'le trait est au-dessus : *ba*.' },
          { ask: '« bi » : quelle case ?', choices: [son(U), son(A), son(I)], answer: 2, hint: 'Le poisson nage sous le bateau.', explain: 'le trait est en dessous : *bi*.' },
          { ask: '« bou » : quelle case ?', choices: [son(U), son(I), son(A)], answer: 0, hint: 'Cherche la petite boucle.', explain: 'la boucle : *bu*, qui se lit « bou ».' },
          { ask: 'Laquelle commence comme « bijou » ?', choices: [son(A), son(I), son(U)], answer: 1, hint: 'Dis le mot tout haut : « bi »…', explain: '*bi*, comme « bijou ».' },
        ],
      },
      reads: 0,
      reward: { text: 'Au début des deux étiquettes, il y a une mouette : *ba*. Mais juste après, un grand trait droit se dresse. Laylâ n’a encore rien noté sur lui.' },
    },

    {
      step: 'longues',
      tab: 'بَا',
      called: 'Les voyelles longues',
      kicker: 'Les mêmes, en plus long',
      title: 'Le son qui s’étire',
      text: ['Yûsuf regarde le grand trait droit, planté derrière le bateau.', '— C’est un mât !', 'Laylâ hoche la tête. Ce trait est une lettre, l’alif. Ici, il ne dit rien à lui tout seul : il tient la note de la mouette. *Ba* devient *bâ*.', 'Yûsuf ouvre la bouche et étire le son tout le long du grenier.'],
      memo: { image: 'elastique', text: 'Le même son, tiré comme un élastique : *ba*, *bâ*.' },
      model: AA,
      mouth: 'tiens la voyelle deux fois plus longtemps, sans changer de son. Compte deux sur tes doigts.',
      tiles: {
        title: 'Court, puis long',
        text: 'Chaque voyelle a sa lettre pour s’allonger : ا pour le *a*, ي pour le *i*, و pour le *u*. Lis de haut en bas : le court, puis le long.',
        rows: [
          { label: 'courte', files: ['a', 'i', 'u'] },
          { label: 'longue', files: ['aa', 'ii', 'uu'] },
        ],
      },
      words: [PAPA],
      notes: [
        {
          title: 'Le petit chapeau',
          points: ['Avec nos lettres, on écrit *â*, *î*, *û*. Le chapeau veut dire : tiens la note.', 'Ce n’est pas un détail. En arabe, un son court et un son long peuvent faire deux mots différents.'],
        },
      ],
      practice: {
        kind: 'choix',
        title: 'Court ou long ?',
        intro: 'Cherche s’il y a une lettre derrière le bateau.',
        rounds: [
          { ask: '« bâ », bien long : quelle case ?', choices: [son(A), son(AA)], answer: 1, hint: 'Cherche le mât, juste derrière le bateau.', explain: 'l’alif allonge : *bâ*.' },
          { ask: '« bi », tout court : quelle case ?', choices: [son(I), son(II)], answer: 0, hint: 'Court : rien ne suit le bateau.', explain: 'aucune lettre derrière : *bi*.' },
          { ask: '« bû », bien long : quelle case ?', choices: [son(II), son(U), son(UU)], answer: 2, hint: 'C’est le و qui allonge le *u*.', explain: 'le و allonge : *bû*.' },
          { ask: 'Laquelle dit « bî » ?', choices: [son(II), son(AA), son(UU)], answer: 0, hint: 'C’est le ي qui allonge le *i*.', explain: 'le ي allonge : *bî*.' },
        ],
      },
      reads: 1,
      reward: { text: 'Deux fois *bâ*, l’un derrière l’autre. L’étiquette du dessin se lit en entier !', word: PAPA, after: 'Voilà donc qui est le grand bonhomme à moustache. Un enfant a dessiné son père, et il a écrit son nom.' },
    },

    {
      step: 'tanwin',
      tab: 'بٌ',
      called: 'Le petit n de la fin',
      kicker: 'Une dernière surprise',
      title: 'Quand ils viennent par deux',
      text: ['Il reste l’étiquette de la porte. *Bâ*, lit Yûsuf. Puis un deuxième bateau, tout seul, et au-dessus, une boucle bizarre.', '— On dirait la fumée, mais en double.', '— Alors on ajoute un « n », dit Laylâ. *Bu*, et *bun*.'],
      memo: { image: 'flottes', text: 'Deux mouettes : *ban*. Deux poissons : *bin*. Deux ronds de fumée : *bun*.' },
      model: UN,
      mouth: 'la voyelle reste courte, et le « n » s’entend bien : *bun* se lit « boun », pas « bon ».',
      tiles: {
        title: 'Seul, puis en double',
        text: 'Aucune lettre « n » n’est écrite. Le signe en double suffit, et on ne le trouve qu’au bout d’un mot. Il s’appelle le *tanwîn*.',
        rows: [
          { label: 'courte', files: ['a', 'i', 'u'] },
          { label: 'avec *n*', files: ['an', 'in', 'un'] },
        ],
      },
      words: [PORTE],
      notes: [{ title: 'Le bout du mot', points: ['Ce petit *-un* se traduit souvent par « un » ou « une ». Il est déjà dans le mot : l’arabe n’a rien d’autre à écrire.'] }],
      practice: {
        kind: 'choix',
        title: 'Avec ou sans « n » ?',
        intro: 'Regarde bien si le signe est seul ou en double.',
        rounds: [
          { ask: '« bun » : quelle case ?', choices: [son(U), son(UN)], answer: 1, hint: 'Cherche la fumée en double.', explain: 'en double : *bun*.' },
          { ask: '« bin » : quelle case ?', choices: [son(IN), son(AN), son(I)], answer: 0, hint: 'Deux poissons, sous le bateau.', explain: 'deux traits en dessous : *bin*.' },
          { ask: '« bâ » : quelle case ?', choices: [son(AN), son(A), son(AA)], answer: 2, hint: 'Long, et sans « n ». Cherche le mât.', explain: 'l’alif allonge. Rien n’est en double.' },
          { ask: 'Quel mot est écrit sur la porte ?', choices: [son(PAPA), son(PORTE)], answer: 1, hint: 'Celui de la porte finit par *-un*.', explain: '*bâbun*.' },
        ],
      },
      reads: 2,
      reward: { text: 'Et l’étiquette de la porte ? À toi. *Bâ*, puis *bun*.', word: PORTE, after: '— Une porte, dit Yûsuf. Il a écrit « porte » sur la porte.\n— Oui, dit Laylâ. Et nous, on sait le lire. Alors on a le droit d’entrer.' },
    },

    {
      step: 'visages',
      tab: 'ـبـ',
      called: 'Les visages du bâʾ',
      kicker: 'La même lettre, partout',
      title: 'De l’autre côté',
      text: [
        'La petite porte n’était même pas fermée à clé. Derrière, sous la pente du toit, il y a un tapis, une lampe et une pile de vieilles bandes dessinées. Une cabane.',
        'Laylâ se retourne. Sur l’envers de la porte, il y a une troisième étiquette.',
        '— C’est presque le même mot, dit-elle.',
        'Presque. Mais le deuxième bateau n’a plus la même forme.',
      ],
      memo: { image: 'remorque', text: 'Attaché à un autre, le bateau rentre sa coque. Son ancre, elle, reste dessous.' },
      model: BA_NOM,
      hands: 'Au début et au milieu d’un mot, le *bâʾ* rentre sa coque et tend la main à la lettre suivante. Au bout du mot, la coque revient. Son point ne bouge jamais : c’est à lui qu’on le reconnaît.',
      drill: { title: 'Pour s’entraîner', text: 'Ces trois-là ne veulent rien dire. Ce sont juste des sons, pour voir le *bâʾ* changer de place.', items: [glyphe('بِيبٌ', 'bîbun'), glyphe('بُوبٌ', 'bûbun'), glyphe('بُوبِي', 'bûbî')] },
      words: [MA_PORTE],
      notes: [
        { title: 'L’alif ne donne pas la main', points: ['L’alif se laisse attraper par la lettre d’avant, mais il ne tend jamais la main à celle d’après. Le و non plus.', 'Voilà pourquoi, dans بَابٌ, il y a un petit blanc au milieu du mot. Le dernier *bâʾ* est tout seul.'] },
      ],
      practice: {
        kind: 'choix',
        title: 'Lis jusqu’au bout',
        intro: 'Ces mots commencent tous pareil. C’est la fin qui compte.',
        rounds: [
          { ask: '« Ma porte » : quelle case ?', choices: [son(PORTE), son(MA_PORTE)], answer: 1, hint: 'Elle finit par un long *î*.', explain: '*bâbî*, ma porte.' },
          { ask: 'Lis, puis touche l’image.', say: PAPA.say, choices: [PORTE, MA_PORTE, PAPA], answer: 2, explain: '*bâbâ*, papa.' },
          { ask: 'Et ici ?', say: PORTE.say, choices: [PORTE, PAPA, MA_PORTE], answer: 0, explain: '*bâbun*, une porte.' },
          { ask: 'Où le *bâʾ* est-il au milieu, une main de chaque côté ?', choices: [{ show: 'ب', say: BA_NOM }, { show: 'ـبـ', say: BA_NOM }, { show: 'بـ', say: BA_NOM }], answer: 1, hint: 'Cherche un trait à droite, et un trait à gauche.', explain: 'il tient ses deux voisines.' },
        ],
      },
      reads: 3,
      reward: { text: 'La troisième étiquette se lit, elle aussi. Le long *î* du bout veut dire « mon » ou « ma ».', word: MA_PORTE, after: '« Ma porte » ? Mais la porte de qui ?' },
    },
  ],

  photos: {
    tab: 'Mots',
    kicker: 'Trois mots',
    title: 'Les trois étiquettes',
    text: ['Laylâ les recopie toutes les trois dans son carnet. Yûsuf pose sa main dessus : « On vérifie. Sans regarder les images. »'],
    turn: { face: 'Étiquette', text: 'Lis le mot à voix haute. Touche-le : tu l’entends, et l’étiquette se retourne.' },
    items: [
      { ...phrase(PAPA.ar, PAPA.tr, 'Papa.'), image: 'bonhomme', gloss: ['papa'], caption: 'La moustache prend la moitié de la feuille.' },
      { ...phrase(PORTE.ar, PORTE.tr, 'Une porte.'), image: 'petiteporte', gloss: ['une porte'], caption: 'Pour ne pas oublier ce que c’est.' },
      { ...phrase(MA_PORTE.ar, MA_PORTE.tr, 'Ma porte.'), image: 'envers', gloss: ['ma porte'], caption: 'Collée à l’envers de la première, à hauteur d’enfant.' },
    ],
    band: { title: 'Les étiquettes', open: 'tu l’as lu tout seul.' },
    note: {
      title: 'Trois mots, presque les mêmes',
      points: ['بَابٌ, *bâbun* : une porte.', 'بَابِي, *bâbî* : ma porte. Le *-un* est parti, un long *î* l’a remplacé.', 'بَابَا, *bâbâ* : papa. Rien à voir avec une porte. En arabe, il faut lire jusqu’à la dernière lettre.'],
    },
    end: {
      kicker: 'Sous le toit',
      title: 'Quelqu’un monte l’escalier',
      text: [
        'Une marche craque. Puis une autre. Une tête passe par la petite porte, et les épaules restent coincées.',
        '— Ah, dit Papa. Vous avez trouvé ma cabane.',
        '— Les étiquettes, c’était toi ? demande Laylâ.',
        '— J’avais votre âge. J’apprenais à lire l’arabe, alors je collais des mots partout. J’ai arrêté au bout de quelques jours. J’ai presque tout oublié.',
        'Yûsuf regarde le carnet de Laylâ, puis son père.',
        '— Nous, on continue.',
      ],
      phrases: [
        { ...phrase(PAPA.ar, PAPA.tr, 'Papa !'), who: 'layla' },
        { ...phrase(MA_PORTE.ar, MA_PORTE.tr, 'Ma porte !'), who: 'yusuf' },
      ],
    },
    practice: {
      kind: 'choix',
      title: 'As-tu tout lu ?',
      intro: 'Trois mots, trois images.',
      rounds: [
        { ask: 'Lis, puis touche l’image.', say: MA_PORTE.say, choices: [PAPA, MA_PORTE, PORTE], answer: 1, explain: '*bâbî*, ma porte.' },
        { ask: 'Que dit Laylâ quand la tête apparaît ?', image: 'layla', choices: [son(PORTE), son(PAPA)], answer: 1, hint: 'Dans ce mot, il y a deux fois *bâ*.', explain: '*bâbâ !*' },
        { ask: 'Lequel veut dire « une porte » ?', choices: [son(MA_PORTE), son(PAPA), son(PORTE)], answer: 2, hint: 'Cherche le *-un*, tout au bout.', explain: '*bâbun*.' },
      ],
    },
  },

  writing: {
    title: 'Ta première étiquette',
    text: ['Laylâ a trouvé des étiquettes neuves et un feutre. La première sera pour la porte de leur chambre.', '— Pars de la droite, dit-elle. Et garde les points pour la fin.'],
    build: {
      word: PORTE,
      steps: [
        { ink: 'بَـ', letter: 'ب', syllable: 'a', text: '*ba*. Le bateau rentre sa coque, et tend la main vers la gauche.' },
        { ink: 'بَا', letter: 'ب', syllable: 'aa', text: '*bâ*. L’alif prend cette main. On remonte tout droit, et on lève le stylo.' },
        { ink: 'بَابٌ', letter: 'ب', syllable: 'un', text: '*bun*. L’alif ne tend pas la main : le dernier *bâʾ* est seul, avec toute sa coque.' },
      ],
    },
    tip: 'Dans un livre pour apprendre, les voyelles sont écrites. Sur une étiquette ou dans une lettre, on les laisse souvent de côté. Sur l’ardoise, écris donc seulement les lettres et leurs points.',
    trace: [
      { ...BA_NOM, fr: 'la lettre bâʾ', bare: 'ب' },
      { ...phrase(PORTE.ar, PORTE.tr, PORTE.fr), bare: 'باب' },
      { ...phrase(MA_PORTE.ar, MA_PORTE.tr, MA_PORTE.fr), bare: 'بابي' },
      { ...phrase(PAPA.ar, PAPA.tr, PAPA.fr), bare: 'بابا' },
    ],
    dictationTitle: 'Ta première dictée',
    dictation: [PORTE, PAPA, MA_PORTE],
    alif: { ar: 'ا', tr: 'alif' },
  },

  quran: {
    title: 'La première lettre',
    text: ['Le soir, Laylâ cherche des *bâʾ* partout dans la maison. Elle en trouve un en ouvrant le Coran, à la toute première ligne. C’est lui qui commence.'],
    word: phrase('بِ', 'bi', 'avec, par'),
    meaning: ['Un bateau, un poisson : *bi*. Tu sais le lire. Et c’est déjà un mot, un tout petit : il s’attache au mot qui le suit, et il veut dire « avec » ou « par ».'],
    verse: { ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', tr: 'bismi llâhi r-raḥmâni r-raḥîmi', fr: 'Au nom de Dieu, le Tout Miséricordieux, le Très Miséricordieux.', source: 'Coran, sourate al-Fâtiḥa (1), verset 1', recited: '001-001' },
    around: [
      'Cherche-le tout à droite. Le reste de la ligne attend les lettres des prochaines portes.',
      'En encre foncée, ce que tu connais déjà : le *bâʾ*, l’alif et le ي qui allongent. Le Nom de Dieu, اللَّهِ, est toujours écrit en foncé, même quand tu ne connais pas encore ses lettres.',
      'Aujourd’hui, écoute, et suis la ligne du doigt, de droite à gauche. À la porte 15, tu liras cette page en entier.',
    ],
    othersText: 'Et ce mot-là, tu l’as lu sur une petite porte bleue. Il est aussi dans le Coran.',
    others: [{ ...phrase(PORTE.ar, PORTE.tr, PORTE.fr), source: 'sourate al-Ḥadîd (57), verset 13' }],
    note: 'Chaque porte de ce livre te donnera quelque chose à lire dans le Coran. À la première, une lettre. À la dernière, cinq sourates.',
  },

  challenge: [
    { ask: 'Où est le bâʾ ?', choices: [son(NUN), son(BA_NOM), son(TA)], answer: 1, explain: 'une coque, et un seul point en dessous.' },
    { ask: 'Comment se lit cette case ?', show: 'بِ', choices: [{ label: 'ba', say: A }, { label: 'bi', say: I }, { label: 'bou', say: U }], answer: 1, explain: 'le trait est en dessous : bi.' },
    { ask: 'Laquelle est longue ?', choices: [son(U), son(UN), son(UU)], answer: 2, explain: 'بُو : le و allonge.' },
    { ask: 'Laquelle finit par « n » ?', choices: [son(AN), son(A), son(AA)], answer: 0, explain: 'بً : le signe est en double.' },
    { ask: 'Quel mot va avec l’image ?', image: 'papa', choices: [son(PORTE), son(PAPA), son(MA_PORTE)], answer: 1, explain: 'بَابَا : papa.' },
    { ask: 'Que veut dire ce mot ?', show: PORTE.ar, choices: [{ label: 'ma porte', ...son(MA_PORTE) }, { label: 'papa', ...son(PAPA) }, { label: 'une porte', ...son(PORTE) }], answer: 2, explain: 'بَابٌ : une porte.' },
    { ask: 'Où est écrit « ma porte » ?', choices: [son(MA_PORTE), son(PAPA), son(PORTE)], answer: 0, explain: 'بَابِي : le long î du bout veut dire « ma ».' },
  ],

  end: {
    count: 'Ce matin, tu ne savais pas par quel côté commencer. Maintenant, tu sais :',
    title: 'Une maison en carton',
    image: 'carton',
    text: ['Avant de quitter le grenier, Yûsuf avait soulevé le vieux tapis de la cabane. Dans un creux du plancher, il y avait une boîte à chaussures. Papa y avait découpé deux fenêtres et une porte, et il avait peint le toit en rouge.', 'Dessus, il avait collé une dernière étiquette.'],
    phrase: 'دَارٌ',
    after: ['Le mât, au milieu, tu le connais. Il ne manque que deux lettres. Elles t’attendent derrière la porte 2.'],
  },

  review: [
    { ...A, fr: 'a court' },
    { ...I, fr: 'i court' },
    { ...U, fr: 'ou court' },
    { ...AA, fr: 'a long' },
    { ...II, fr: 'i long' },
    { ...UU, fr: 'ou long' },
    { ...AN, fr: 'a, avec un n' },
    { ...IN, fr: 'i, avec un n' },
    { ...UN, fr: 'ou, avec un n' },
  ],

  lesson: [
    { title: 'Le sens de lecture', level: 2, blocks: [{ type: 'p', text: 'L’arabe se lit et s’écrit de droite à gauche. Il a vingt-huit lettres. Elles s’attachent entre elles, et il n’y a pas de majuscules.' }] },
    { title: 'La lettre bâʾ', level: 2, blocks: [{ type: 'p', text: 'ب fait « b ». Elle a un seul point, toujours en dessous. Son nom est *bâʾ*, mais dans un mot, on n’entend que « b », puis sa voyelle.' }] },
    {
      title: 'Les voyelles courtes',
      level: 2,
      blocks: [
        { type: 'ul', items: ['La *fatḥa*, un petit trait au-dessus : بَ se lit *ba*.', 'La *kasra*, un petit trait en dessous : بِ se lit *bi*.', 'La *ḍamma*, une petite boucle au-dessus : بُ se lit *bu*, « bou ».'] },
        { type: 'p', text: 'Ces trois signes sont les mêmes pour toutes les lettres. On lit la lettre, puis sa voyelle.' },
      ],
    },
    {
      title: 'Les voyelles longues',
      level: 2,
      blocks: [
        { type: 'ul', items: ['Un alif après la *fatḥa* : بَا se lit *bâ*.', 'Un ي après la *kasra* : بِي se lit *bî*.', 'Un و après la *ḍamma* : بُو se lit *bû*, « boû ».'] },
        { type: 'p', text: 'Une voyelle longue dure à peu près deux fois plus longtemps qu’une courte. Avec les lettres françaises, un chapeau la signale : *â*, *î*, *û*.' },
      ],
    },
    { title: 'Le tanwîn', level: 2, blocks: [{ type: 'p', text: 'Au bout d’un mot, le signe de la voyelle peut être en double. On entend alors un « n » qui n’est pas écrit : بً se lit *ban*, بٍ se lit *bin*, بٌ se lit *bun*.' }] },
    { title: 'Les quatre visages', level: 2, blocks: [{ type: 'p', text: 'Une lettre change un peu de forme selon sa place : toute seule, au début, au milieu ou à la fin du mot. Le *bâʾ* rentre sa coque quand il tend la main à la lettre suivante. L’alif et le و ne tendent jamais la main : après eux, il y a un petit blanc.' }] },
    { title: 'Les trois mots', level: 2, blocks: [{ type: 'ul', items: ['بَابٌ, *bâbun* : une porte.', 'بَابَا, *bâbâ* : papa.', 'بَابِي, *bâbî* : ma porte.'] }] },
  ],
} satisfies DoorStory
