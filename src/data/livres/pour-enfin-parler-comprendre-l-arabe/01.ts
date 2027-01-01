/**
 * Chapitre 1, « Le départ » : la fin d'un mot dit ce qu'il fait dans la phrase. Deux heures d'attente à l'aéroport, avec Jaddî.
 * Presque toutes les phrases viennent du premier cours, dans la même voix : on les relit pour voir comment elles marchent.
 */
import type { Heard } from '../../audioManifest'
import type { Line, Story, Word } from '../../livres'

type Dite = Heard & { fr: string }
const phrase = (ar: string, tr: string, fr: string): Dite => ({ ar, tr, fr })
const son = ({ ar, tr }: Dite): Heard => ({ ar, tr })
const dit = (who: Line['who']) => (item: Dite): Line => ({ who, say: son(item), fr: item.fr })
const jaddi = dit('jaddi')
const yusuf = dit('yusuf')
const layla = dit('layla')
const mot = (image: Word['image'], ar: string, tr: string, fr: string): Word => ({ image, ar, tr, fr, say: { ar, tr } })

const OUVERTE = phrase('الْبَابُ مَفْتُوحٌ', 'al-bâbu maftûḥun', 'La porte est ouverte.')
const OUVRE = phrase('اِفْتَحِ الْبَابَ', 'iftaḥi l-bâba', 'Ouvre la porte.')
const DERRIERE = phrase('خَلْفَ الْبَابِ', 'khalfa l-bâbi', 'Derrière la porte.')

const ANE_MONTE = phrase('رَكِبَ كَرِيمٌ حِمَارًا', 'rakiba karîmun ḥimâran', 'Karîm est monté sur un âne.')
const ELEPHANT_MONTE = phrase('رَكِبَ يُوسُفُ فِيلًا', 'rakiba yûsufu fîlan', 'Yûsuf est monté sur un éléphant.')
const BU = phrase('شَرِبَ يُوسُفُ لَبَنًا', 'shariba yûsufu labanan', 'Yûsuf a bu du lait.')
const LU = phrase('قَرَأَ يُونُسُ كِتَابًا', 'qaraʾa yûnusu kitâban', 'Yûnus a lu un livre.')
const FLEUR = phrase('رَأَى الْحِمَارُ وَرْدَةً وَجَرَى', 'raʾa l-ḥimâru wardatan wa-jarâ', 'L’âne a vu une fleur, et il a couru.')
const HISTOIRE = phrase('كَتَبَ بِلَالٌ قِصَّةً', 'kataba bilâlun qiṣṣatan', 'Bilâl a écrit une histoire.')
const DESSINE = phrase('الْوَلَدُ يَرْسُمُ بَيْتًا', 'al-waladu yarsumu baytan', 'L’enfant dessine une maison.')

const BELLE = phrase('بَيْتُ كَرِيمٍ جَمِيلٌ', 'baytu karîmin jamîlun', 'La maison de Karîm est belle.')
const MERE = phrase('أُمُّ كَرِيمٍ أَمَامَ الْبَابِ', 'ummu karîmin amâma l-bâbi', 'La mère de Karîm est devant la porte.')
const LIVRE_BILAL = phrase('كِتَابُ بِلَالٍ', 'kitâbu bilâlin', 'Le livre de Bilâl.')
const LIVRE_MUHAMMAD = phrase('كِتَابُ مُحَمَّدٍ', 'kitâbu muḥammadin', 'Le livre de Muḥammad.')
const SUR_LE_LIVRE = phrase('عَلَى الْكِتَابِ', 'ʿala l-kitâbi', 'Sur le livre.')
const SORTI = phrase('خَرَجَ حِمَارُ كَرِيمٍ', 'kharaja ḥimâru karîmin', 'L’âne de Karîm est sorti.')

const ALLONS = phrase('هَيَّا بِنَا', 'hayyâ binâ', 'Allons-y !')
const MERCI = phrase('شُكْرًا', 'shukran', 'Merci.')
const AU_REVOIR = phrase('مَعَ السَّلَامَةِ', 'maʿa s-salâmati', 'Au revoir, et bon voyage.')
const DATTES = phrase('حَمَلَ حِمَارُ كَرِيمٍ تَمْرًا', 'ḥamala ḥimâru karîmin tamran', 'L’âne de Karîm a porté des dattes.')

/** Un mot seul, pour les cases en français : on l'entend comme il est dans la phrase. */
const seul = (ar: string, tr: string): Heard => ({ ar, tr })
const KARIM = seul('كَرِيمٌ', 'karîmun')
const YUSUF = seul('يُوسُفُ', 'yûsufu')
const BILAL = seul('بِلَالٌ', 'bilâlun')

export default {
  host: 'Jaddî',

  cover: {
    decor: 'depart',
    text: [
      'C’est le grand jour. Yûsuf et Laylâ partent vivre un an à Médine, chez un ami de Papa. Les deux valises sont déjà sur le tapis, et l’avion décolle dans deux heures.',
      'Jaddî, leur grand-père, est venu leur dire au revoir. Il a pris son thermos, et Laylâ a pris son cahier, celui du premier cours. Toutes leurs phrases sont dedans.',
      '« Vous savez les lire, dit Jaddî. Aujourd’hui, on va regarder comment elles marchent. »',
    ],
    people: [
      { who: 'yusuf', text: 'regarde l’heure toutes les deux minutes.' },
      { who: 'layla', text: 'a emporté le cahier, et trois stylos.' },
      { who: 'jaddi', text: 'garde toujours une énigme pour les longues attentes.' },
    ],
    goals: ['voir qu’un même mot arabe peut finir de trois façons', 'trouver qui fait l’action, et sur quoi elle tombe', 'dire à qui est une chose'],
  },

  scenes: [
    {
      title: 'Porte 17',
      decor: 'hall',
      text: [
        'Sur le grand tableau, une ligne s’allume : Médine, porte 17. Yûsuf éclate de rire. « Il y avait seize portes dans notre livre. La dix-septième était ici ! »',
        'Jaddî sort un stylo et déplie une serviette en papier. Il y écrit trois petites phrases. « Puisqu’on parle de portes, lisez-moi ça. »',
        yusuf(OUVERTE),
        layla(OUVRE),
        yusuf(DERRIERE),
        'Trois phrases, trois fois la même porte. Yûsuf est content de lui. Il a tout lu sans s’arrêter.',
        'Laylâ, elle, recopie les trois portes l’une sous l’autre. *Al-bâbu*. *Al-bâba*. *Al-bâbi*. Elle fronce les sourcils.',
        '« Jaddî, tu t’es trompé. Ça ne finit jamais pareil. »',
        'Jaddî rebouche son stylo. « Je ne me suis pas trompé. Et vous avez deux heures pour me dire pourquoi. »',
      ],
      note: {
        title: 'Un mot, trois fins',
        words: [
          { say: son(OUVERTE), fr: 'fin en *-u*' },
          { say: son(OUVRE), fr: 'fin en *-a*' },
          { say: son(DERRIERE), fr: 'fin en *-i*' },
        ],
        points: [
          'Le mot reste le même : *al-bâb*, la porte. Seule sa dernière voyelle change.',
          'Sans الْـ, on entend un « n » en plus : *-un*, *-an*, *-in*. Ce sont les mêmes trois fins.',
          'Cette voyelle n’est pas là pour faire joli : elle dit quel rôle joue le mot dans la phrase.',
        ],
        mouth: 'dans ce chapitre, dis toujours la dernière voyelle, même quand tu t’arrêtes. C’est elle qu’on cherche.',
      },
      practice: {
        kind: 'choix',
        title: 'Regarde la fin',
        intro: 'Lis les phrases jusqu’au bout, puis touche la bonne.',
        rounds: [
          { ask: 'Où la porte finit-elle par *-a* ?', image: 'porte', choices: [{ say: son(OUVERTE) }, { say: son(OUVRE) }, { say: son(DERRIERE) }], answer: 1, hint: 'Le *-a* est un petit trait au-dessus de la dernière lettre.', explain: '*al-bâba* : ouvre la porte.' },
          { ask: 'Quel livre finit par *-an* ?', image: 'livre', choices: [{ say: son(SUR_LE_LIVRE) }, { say: [1] }, { say: son(LU) }], answer: 2, hint: 'Le *-an*, ce sont deux petits traits au-dessus, souvent avec un alif.', explain: '*kitâban* : Yûnus a lu un livre.' },
          { ask: 'Quelle maison finit par *-un* ?', image: 'maison', choices: [{ say: seul('بَيْتٌ كَبِيرٌ', 'baytun kabîrun') }, { say: son(DESSINE) }, { say: seul('خَلْفَ الْبَيْتِ', 'khalfa l-bayti') }], answer: 0, hint: 'Cherche d’abord le mot « maison » dans chaque phrase, puis regarde sa dernière lettre.', explain: '*baytun kabîrun* : une grande maison.' },
          { ask: 'Quelle mosquée finit par *-i* ?', image: 'mosquee', choices: [{ say: seul('الْمَسْجِدُ جَمِيلٌ', 'al-masjidu jamîlun') }, { say: seul('أُحِبُّ الْمَسْجِدَ', 'uḥibbu l-masjida') }, { say: seul('أُصَلِّي فِي الْمَسْجِدِ', 'uṣallî fi l-masjidi') }], answer: 2, hint: 'Le *-i* est un petit trait sous la dernière lettre.', explain: '*fi l-masjidi* : je prie à la mosquée.' },
        ],
      },
    },

    {
      title: 'Qui est monté sur qui ?',
      decor: 'cafe',
      text: [
        'Ils s’installent au café. Jaddî commande un verre de lait pour Yûsuf et ouvre le cahier au hasard. À côté de la phrase, il y a un âne dessiné au crayon.',
        layla(ANE_MONTE),
        '« Qui est monté ? » demande Jaddî. « Karîm. » « Et sur quoi ? » « Sur un âne. » « Et comment le sais-tu ? » Laylâ ouvre la bouche, et ne trouve rien à répondre.',
        'Yûsuf a déjà tourné la page. Il connaît la phrase suivante par cœur : c’est la sienne.',
        yusuf(ELEPHANT_MONTE),
        'Laylâ pose un doigt sur chaque nom. *Karîmun*, *Yûsufu* : *-u*, *-u*. *Ḥimâran*, *fîlan* : *-a*, *-a*. « Celui qui fait l’action finit par *-u*. Et ce qui la reçoit finit par *-a* ! »',
        '« Tu as de la chance, dit Jaddî à Yûsuf. Échange les deux fins, et c’est l’éléphant qui monte sur toi. »',
        'Yûsuf vide son verre d’un coup. Il a une moustache blanche. Jaddî écrit une nouvelle ligne sur la serviette, sans le quitter des yeux.',
        jaddi(BU),
      ],
      note: {
        title: 'Qui ? Quoi ?',
        formulas: [
          {
            parts: [
              { ar: 'رَكِبَ', tr: 'rakiba', fr: 'est monté' },
              { ar: 'كَرِيمٌ', tr: 'karîmun', fr: 'qui ? -u' },
              { ar: 'حِمَارًا', tr: 'ḥimâran', fr: 'quoi ? -a' },
            ],
            result: { say: son(ANE_MONTE), fr: ANE_MONTE.fr },
          },
        ],
        points: [
          '*-u* : celui qui fait l’action. *-a* : ce qui la reçoit.',
          'En français, c’est la place des mots qui le dit : « Le chat voit Yûsuf » n’est pas « Yûsuf voit le chat ». En arabe, c’est la fin du mot.',
          'L’arabe « monte un âne », sans dire « sur ». Voilà pourquoi l’âne finit ici par *-an*.',
          'يُوسُفُ et يُونُسُ finissent par *-u*, sans « n ». Quelques prénoms font ainsi, et le rôle ne change pas.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Qui fait quoi ?',
        intro: 'Lis la phrase, regarde les fins, puis réponds.',
        rounds: [
          { ask: 'Qui a bu ?', image: 'lait', say: son(BU), choices: [{ label: 'le lait', say: seul('لَبَنًا', 'labanan') }, { label: 'Yûsuf', say: YUSUF }], answer: 1, hint: 'Celui qui fait l’action finit par *-u*.', explain: '*yûsufu* : la fin *-u*, c’est lui qui boit.' },
          { ask: 'Qu’est-ce que Yûnus a lu ?', image: 'livre', say: son(LU), choices: [{ label: 'un livre', say: seul('كِتَابًا', 'kitâban') }, { label: 'une histoire', say: seul('قِصَّةً', 'qiṣṣatan') }], answer: 0, hint: 'Lis le dernier mot de la phrase.', explain: '*kitâban* : la fin *-an*, c’est ce qu’il a lu.' },
          { ask: 'Qui a vu l’autre ?', image: 'ane', say: son(FLEUR), choices: [{ label: 'la fleur', say: seul('وَرْدَةً', 'wardatan') }, { label: 'l’âne', say: seul('الْحِمَارُ', 'al-ḥimâru') }], answer: 1, hint: 'Lequel des deux finit par *-u* ?', explain: '*al-ḥimâru* a vu, *wardatan* a été vue. Et il a couru.' },
          { ask: 'Qu’est-ce que Bilâl a écrit ?', say: son(HISTOIRE), choices: [{ label: 'une histoire', say: seul('قِصَّةً', 'qiṣṣatan') }, { label: 'un livre', say: seul('كِتَابًا', 'kitâban') }], answer: 0, hint: 'Lis le dernier mot de la phrase.', explain: '*qiṣṣatan* : la fin *-an*, sans alif après un ة.' },
          { ask: 'Comment dis-tu « Karîm est monté sur un âne » ?', choices: [{ say: son(ELEPHANT_MONTE) }, { say: son(BU) }, { say: son(ANE_MONTE) }], answer: 2, explain: '*karîmun* fait l’action, *ḥimâran* la reçoit.' },
        ],
      },
    },

    {
      title: 'Une photo de Médine',
      decor: 'photo',
      text: [
        'Le téléphone de Jaddî vibre. C’est Karîm, qui habite déjà là-bas. Il envoie une photo : une maison blanche, un palmier, un âne qui regarde ailleurs. Laylâ écrit aussitôt sous la photo.',
        layla(BELLE),
        'Puis elle s’arrête. « Au café, c’était *Karîmun*. Et maintenant, j’ai écrit *Karîmin*. »',
        '« Et que fait Karîm, dans ta phrase ? » demande Jaddî. « Rien du tout. C’est juste sa maison. » « Voilà ta troisième fin. »',
        'Yûsuf agrandit la photo avec deux doigts. Quelqu’un leur fait signe.',
        yusuf(MERE),
        '« *Karîmin*, sa mère, ça va, dit Laylâ. Mais la porte aussi finit par *-i*. Et elle n’est à personne ! »',
        '« C’est à cause du petit mot, juste avant, dit Jaddî. “Devant” demande devant quoi. “Derrière”, derrière quoi. La réponse prend un *-i*. »',
        'Laylâ reprend la serviette aux trois portes, et relit la troisième ligne.',
        layla(DERRIERE),
        '« Trois portes, trois rôles, dit-elle. Tu ne t’étais pas trompé. » Jaddî a l’air de penser à autre chose. Mais il sourit.',
      ],
      note: {
        title: 'À qui ? Devant quoi ?',
        formulas: [
          {
            parts: [
              { ar: 'كِتَابُ', tr: 'kitâbu', fr: 'le livre' },
              { ar: 'بِلَالٍ', tr: 'bilâlin', fr: 'de qui ? -i' },
            ],
            result: { say: son(LIVRE_BILAL), fr: LIVRE_BILAL.fr },
          },
          {
            parts: [
              { ar: 'خَلْفَ', tr: 'khalfa', fr: 'derrière' },
              { ar: 'الْبَابِ', tr: 'al-bâbi', fr: 'quoi ? -i' },
            ],
            result: { say: son(DERRIERE), fr: DERRIERE.fr },
          },
        ],
        points: [
          'Le mot « de » ne se dit pas : on met les deux noms côte à côte, et le second finit par *-i*.',
          'Le premier perd son « n » : *kitâbun*, un livre ; *kitâbu bilâlin*, le livre de Bilâl.',
          'Après devant, derrière, sur ou dans, le nom finit aussi par *-i*.',
        ],
        mouth: 'le *kh* de *khalfa* gratte au fond de la gorge, comme la « jota » espagnole. Ce n’est pas un « k ».',
      },
      practice: {
        kind: 'choix',
        title: 'À qui est-ce ?',
        intro: 'Cette fois, c’est le petit trait du dessous qui te renseigne.',
        rounds: [
          { ask: 'Comment dis-tu « le livre de Bilâl » ?', image: 'livre', choices: [{ say: son(LIVRE_BILAL) }, { say: son(LIVRE_MUHAMMAD) }, { say: son(SUR_LE_LIVRE) }], answer: 0, explain: '*bilâlin* : la fin *-in* dit que le livre est à lui.' },
          { ask: 'À qui est cette maison ?', image: 'maison', say: son(BELLE), choices: [{ label: 'à Bilâl', say: BILAL }, { label: 'à Karîm', say: KARIM }], answer: 1, hint: 'Lis le deuxième mot.', explain: '*baytu karîmin*, la maison de Karîm. Tout seul, son prénom se dit *karîmun*.' },
          { ask: 'Qui est devant la porte ?', image: 'porte', say: son(MERE), choices: [{ label: 'Karîm', say: KARIM }, { label: 'sa mère', say: seul('أُمٌّ', 'ummun') }], answer: 1, hint: 'Lis le premier mot, celui qui finit par *-u*.', explain: '*ummu karîmin* : la mère de Karîm.' },
          { ask: 'Où te caches-tu ?', image: 'porte', say: son(DERRIERE), choices: [{ label: 'derrière', say: seul('خَلْفَ', 'khalfa') }, { label: 'devant', say: seul('أَمَامَ', 'amâma') }], answer: 0, hint: 'Lis le premier mot.', explain: '*khalfa l-bâbi* : derrière la porte.' },
          { ask: 'Où l’âne est-il à Karîm ?', image: 'ane', choices: [{ say: son(ANE_MONTE) }, { say: son(SORTI) }], answer: 1, hint: 'Là, *karîmun* : il fait l’action. Cherche *karîmin*.', explain: '*ḥimâru karîmin* : l’âne de Karîm est sorti.' },
        ],
      },
    },

    {
      title: 'La porte s’ouvre',
      decor: 'porte17',
      text: [
        '« Les passagers pour Médine, porte 17. » Une dame en gilet bleu s’approche. C’est elle qui voyagera avec les enfants. Yûsuf est déjà debout.',
        yusuf(ALLONS),
        'Papa vérifie les passeports pour la quatrième fois. Il ne dit pas grand-chose. Il remonte la fermeture du manteau de Laylâ, qui était déjà fermée.',
        'Jaddî, lui, plie une autre serviette en quatre et la glisse dans le cahier. « C’est la dernière énigme. Pour l’avion, pas avant. »',
        layla(MERCI),
        'Elle le serre très fort, et le thermos se retrouve coincé entre eux deux.',
        jaddi(AU_REVOIR),
        'Au bout du couloir, deux battants de verre glissent sans bruit. Yûsuf reconnaît la phrase. Tout à l’heure, elle était seulement sur une serviette.',
        yusuf(OUVERTE),
        'Ils se retournent une fois, puis encore une. Jaddî n’a pas bougé. Il sourit toujours, mais ses lunettes sont pleines de buée.',
      ],
      note: {
        title: 'Trois mots pour partir',
        words: [
          { say: son(ALLONS), fr: ALLONS.fr },
          { say: son(MERCI), fr: MERCI.fr },
          { say: son(AU_REVOIR), fr: 'Au revoir !' },
        ],
        points: [
          'هَيَّا بِنَا : on le dit quand tout le monde part ensemble.',
          'مَعَ السَّلَامَةِ souhaite à celui qui part d’arriver sain et sauf.',
          'مَعَ veut dire « avec ». Encore un petit mot, et encore un *-i* juste après : *as-salâmati*.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Que dis-tu ?',
        intro: 'Tu es à l’aéroport. Choisis la bonne phrase, puis répète-la à voix haute.',
        rounds: [
          { ask: 'On appelle ton avion, et ta famille est encore assise.', image: 'avion', choices: [{ say: son(AU_REVOIR) }, { say: son(ALLONS) }, { say: son(MERCI) }], answer: 1, explain: '*hayyâ binâ*, allons-y !' },
          { ask: 'Une dame ramasse ton livre et te le rend.', image: 'livre', choices: [{ say: son(MERCI) }, { say: son(ALLONS) }, { say: son(AU_REVOIR) }], answer: 0, explain: '*shukran*, merci.' },
          { ask: 'Ton ami s’en va pour un an.', choices: [{ say: son(ALLONS) }, { say: son(MERCI) }, { say: son(AU_REVOIR) }], answer: 2, explain: '*maʿa s-salâmati*, au revoir.' },
          { ask: 'Tu as les mains pleines, et la porte est fermée. Que demandes-tu à ton frère ?', image: 'porte', choices: [{ say: son(OUVERTE) }, { say: son(OUVRE) }, { say: son(DERRIERE) }], answer: 1, explain: '*iftaḥi l-bâba*, ouvre la porte.' },
          { ask: 'Il l’a ouverte. Que dis-tu aux autres ?', image: 'porte', choices: [{ say: son(OUVERTE) }, { say: son(OUVRE) }, { say: son(DERRIERE) }], answer: 0, explain: '*al-bâbu maftûḥun*, la porte est ouverte.' },
        ],
      },
    },

    {
      title: 'Au-dessus des nuages',
      decor: 'hublot',
      text: [
        'La nuit est tombée. Sous l’avion, les nuages sont tout blancs : la lune est juste au-dessus. Yûsuf a promis de ne pas dormir. Il dort.',
        'Laylâ déplie la serviette. Il n’y a qu’une ligne.',
        layla(DATTES),
        'Quatre mots, et les trois fins à la fois. Elle prend un stylo. Le premier mot, elle le connaît : c’est l’action, *il a porté*. Puis elle cherche.',
        'Qui a porté ? *Ḥimâru*, l’âne. L’âne de qui ? *Karîmin*, de Karîm. Et il a porté quoi ? *Tamran*, des dattes. Personne n’est monté sur personne. Tout est en ordre.',
        'En bas de la serviette, Jaddî avait ajouté trois mots en français : « Alors, tu vois ? »',
        'Elle voit. Elle range la serviette dans son cahier, et elle commence une page neuve : tous les mots qu’elle connaît, l’un après l’autre. Elle veut être prête.',
        'Quand Yûsuf ouvre un œil, l’avion descend. En bas, une ville entière est allumée. « On est arrivés ? » « Presque, dit Laylâ. Et tu ronfles. »',
      ],
      note: {
        title: 'Les trois fins d’un coup',
        formulas: [
          {
            parts: [
              { ar: 'حِمَارُ', tr: 'ḥimâru', fr: 'qui ? -u' },
              { ar: 'كَرِيمٍ', tr: 'karîmin', fr: 'de qui ? -i' },
              { ar: 'تَمْرًا', tr: 'tamran', fr: 'quoi ? -a' },
            ],
            result: { say: son(DATTES), fr: DATTES.fr },
          },
        ],
        points: [
          'Devant une phrase, cherche l’action, puis pose trois questions : qui ? quoi ? de qui ?',
          'Regarde la fin de chaque nom : elle te répond.',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Sans Jaddî',
        intro: 'Voici la phrase de la serviette. À toi de poser les questions.',
        rounds: [
          { ask: 'Qui a porté quelque chose ?', say: son(DATTES), choices: [{ label: 'Karîm', say: KARIM }, { label: 'son âne', say: seul('حِمَارٌ', 'ḥimârun') }], answer: 1, hint: 'Lequel des deux finit par *-u* dans la phrase ?', explain: '*ḥimâru* : la fin *-u*, c’est l’âne qui travaille.' },
          { ask: 'Qu’a-t-il porté ?', say: son(DATTES), choices: [{ label: 'des dattes', say: seul('تَمْرٌ', 'tamrun') }, { label: 'du lait', say: seul('لَبَنٌ', 'labanun') }], answer: 0, hint: 'Lis le dernier mot.', explain: '*tamran* : la fin *-an*, c’est ce qu’il a porté.' },
          { ask: 'Et cet âne, à qui est-il ?', image: 'ane', say: son(DATTES), choices: [{ label: 'à Yûsuf', say: YUSUF }, { label: 'à Karîm', say: KARIM }], answer: 1, hint: 'Cherche la fin en *-in*.', explain: '*karîmin* : la fin *-in*, l’âne est à lui.' },
          { ask: 'Comment dis-tu « Yûsuf a bu du lait » ?', image: 'lait', choices: [{ say: son(LU) }, { say: son(BU) }, { say: son(HISTOIRE) }], answer: 1, explain: 'شَرِبَ, il a bu. *yûsufu*, qui ? *labanan*, quoi ?' },
          { ask: 'Comment dis-tu « La maison de Karîm est belle » ?', image: 'maison', choices: [{ say: son(BELLE) }, { say: son(MERE) }, { say: son(DATTES) }], answer: 0, explain: '*baytu karîmin*, la maison de Karîm. *jamîlun*, belle.' },
        ],
      },
    },
  ],

  words: [
    { place: 'À l’aéroport', items: [mot('avion', 'طَائِرَةٌ', 'ṭâʾiratun', 'un avion'), mot('porte', 'بَابٌ', 'bâbun', 'une porte'), mot('lait', 'لَبَنٌ', 'labanun', 'du lait')] },
    { place: 'Dans le cahier de Laylâ', items: [mot('ane', 'حِمَارٌ', 'ḥimârun', 'un âne'), mot('elephant', 'فِيلٌ', 'fîlun', 'un éléphant'), mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')] },
    { place: 'Sur la photo de Karîm', items: [mot('maison', 'بَيْتٌ', 'baytun', 'une maison'), mot('mere', 'أُمٌّ', 'ummun', 'une mère')] },
    { place: 'Par le hublot, et sur la serviette', items: [mot('nuage', 'غَيْمَةٌ', 'ghaymatun', 'un nuage'), mot('lune', 'قَمَرٌ', 'qamarun', 'une lune'), mot('dattes', 'تَمْرٌ', 'tamrun', 'des dattes')] },
  ],

  small: [
    { ar: 'أَمَامَ', tr: 'amâma', fr: 'devant', say: seul('أَمَامَ', 'amâma') },
    { ar: 'خَلْفَ', tr: 'khalfa', fr: 'derrière', say: seul('خَلْفَ', 'khalfa') },
    { ar: 'عَلَى', tr: 'ʿalâ', fr: 'sur', say: seul('عَلَى', 'ʿalâ') },
    { ar: 'مَعَ', tr: 'maʿa', fr: 'avec', say: seul('مَعَ', 'maʿa') },
    { ...son(MERCI), fr: 'merci', say: son(MERCI) },
    { ...son(ALLONS), fr: 'allons-y', say: son(ALLONS) },
  ],

  keep: [
    '*-u* : celui qui fait l’action, ou celui dont on parle.',
    '*-a* : ce qui reçoit l’action.',
    '*-i* : à qui est la chose, ou ce qui vient après un petit mot comme خَلْفَ.',
    'Sans الْـ, on entend souvent un « n » en plus : *-un*, *-an*, *-in*.',
  ],

  writing: {
    copy: [son(OUVERTE), son(ANE_MONTE), son(LIVRE_BILAL)],
    tip: 'La fin *-an* s’écrit le plus souvent avec un alif : حِمَارًا. Après un ة, il n’y en a pas : وَرْدَةً.',
    dictation: [
      { say: son(DERRIERE), fr: DERRIERE.fr },
      { say: son(ALLONS), fr: ALLONS.fr },
      { say: son(BU), fr: BU.fr },
      { say: son(BELLE), fr: BELLE.fr },
      { say: son(DATTES), fr: DATTES.fr },
    ],
  },

  challenge: [
    { ask: 'Comment dis-tu « derrière la porte » ?', image: 'porte', choices: [{ say: son(OUVRE) }, { say: son(DERRIERE) }, { say: son(OUVERTE) }], answer: 1, explain: 'Après خَلْفَ, le nom finit par -i : خَلْفَ الْبَابِ' },
    { ask: 'Comment dis-tu « Yûsuf est monté sur un éléphant » ?', image: 'elephant', choices: [{ say: son(ELEPHANT_MONTE) }, { say: son(ANE_MONTE) }, { say: son(BU) }], answer: 0, explain: 'يُوسُفُ fait l’action, فِيلًا la reçoit.' },
    { ask: 'Dans quelle phrase est-ce Karîm qui fait l’action ?', image: 'ane', choices: [{ say: son(SORTI) }, { say: son(BELLE) }, { say: son(ANE_MONTE) }], answer: 2, explain: 'كَرِيمٌ finit par -un : c’est lui qui monte.' },
    { ask: 'Comment dis-tu « le livre de Muḥammad » ?', image: 'livre', choices: [{ say: son(LIVRE_BILAL) }, { say: son(LIVRE_MUHAMMAD) }, { say: son(SUR_LE_LIVRE) }], answer: 1, explain: 'مُحَمَّدٍ finit par -in : le livre est à lui.' },
    { ask: 'Où la maison reçoit-elle l’action ?', image: 'maison', choices: [{ say: son(DESSINE) }, { say: seul('خَلْفَ الْبَيْتِ', 'khalfa l-bayti') }, { say: seul('الْبَيْتُ كَبِيرٌ', 'al-baytu kabîrun') }], answer: 0, explain: 'بَيْتًا finit par -an : l’enfant dessine une maison.' },
    { ask: 'Tu montes dans l’avion. Jaddî reste. Que te dit-il ?', image: 'avion', choices: [{ say: son(ALLONS) }, { say: son(AU_REVOIR) }, { say: son(MERCI) }], answer: 1, explain: 'مَعَ السَّلَامَةِ : au revoir, et arrive sain et sauf.' },
  ],

  verse: {
    decor: 'oasis',
    title: 'Qui éprouve qui ?',
    before: 'Au début de cette ligne, il y a une action, « éprouver ». Juste après viennent deux noms : Ibrâhîm, et *rabbuhu*, « son Seigneur ». Ibrâhîm vient en premier. Est-ce lui qui fait l’action ? Regarde les fins avant de répondre.',
    ar: 'وَإِذِ ابْتَلَىٰ إِبْرَاهِيمَ رَبُّهُ بِكَلِمَاتٍ فَأَتَمَّهُنَّ ۖ قَالَ إِنِّي جَاعِلُكَ لِلنَّاسِ إِمَامًا',
    tr: 'wa-idhi btalâ ibrâhîma rabbuhu bi-kalimâtin fa-atammahunna qâla innî jâʿiluka li-n-nâsi imâman',
    fr: 'Et lorsque Ibrâhîm fut éprouvé par son Seigneur par certains ordres, et qu’il les accomplit, Il dit : “Je vais faire de toi un modèle pour les gens.”',
    source: 'Coran, sourate al-Baqara (2), début du verset 124',
    recited: '002-124',
    after: '*Ibrâhîma* finit par *-a* : il est éprouvé. *Rabbuhu* a son *-u* juste avant *-hu*, « son » : c’est son Seigneur qui l’éprouve. L’ordre des mots ne le dit pas, les voyelles le disent. Voilà pourquoi on lit le Coran avec tant de soin, jusqu’à la dernière. Tu ne comprends pas encore chaque mot, et c’est normal. Ces deux-là suffisent pour aujourd’hui.',
  },

  next: 'À Médine, une porte s’ouvre dans la nuit, et un petit garçon attend sur le seuil. Demain matin, c’est lui qui posera les questions.',

  grammar: [
    {
      title: 'Ce qu’il faut savoir pour commencer',
      level: 2,
      blocks: [
        { type: 'p', text: 'Il suffit de savoir lire l’arabe avec ses voyelles, même lentement, et de savoir l’écrire, même avec des hésitations. Si ce n’est pas encore le cas, commence par « Lire l’arabe ».' },
        { type: 'p', text: 'Ce livre t’emmène ensuite par étapes : comprendre des phrases simples, lire avec de moins en moins de voyelles, et parler. Parler est le plus difficile, alors on commence tout de suite.' },
      ],
    },
    {
      title: 'Les trois fins',
      level: 2,
      blocks: [
        { type: 'p', text: 'La fin d’un nom change avec son rôle. Voici la règle générale. Elle a des exceptions, et on les verra en leur temps.' },
        {
          type: 'table',
          head: ['La fin', 'Son nom', 'Le rôle du mot'],
          rows: [
            ['-u ou -un', 'ضَمَّة', 'il fait l’action, ou c’est de lui qu’on parle'],
            ['-a ou -an', 'فَتْحَة', 'il reçoit l’action'],
            ['-i ou -in', 'كَسْرَة', 'il complète un autre nom, ou il suit une préposition'],
          ],
        },
        { type: 'p', text: 'Dans الْبَابُ مَفْتُوحٌ, la porte ne fait rien. On parle d’elle, et cela suffit pour la fin *-u*.' },
      ],
    },
    {
      title: 'Le livre de Bilâl',
      level: 2,
      blocks: [
        { type: 'p', text: 'Deux noms côte à côte : le premier est à l’autre. Le premier ne prend ni الْـ ni « n » final : كِتَابُ. Le second finit par *-i* ou *-in* : بِلَالٍ.' },
        { type: 'p', text: 'La fin du premier, elle, dépend toujours de son rôle dans la phrase. Tu reverras tout cela au chapitre 8.' },
      ],
    },
    {
      title: 'Pourquoi la dernière voyelle disparaît parfois',
      level: 2,
      blocks: [{ type: 'p', text: 'Quand on parle, on ne prononce pas toujours la dernière voyelle au moment de s’arrêter : on entend *al-bâb*, tout court. Elle existe quand même, et elle revient dès que la phrase continue. Pour apprendre, ce livre la dit toujours.' }],
    },
    {
      title: 'D’où viennent les règles',
      level: 2,
      blocks: [
        { type: 'p', text: 'Longtemps, l’arabe s’est transmis de vive voix, des parents aux enfants. Les savants ont ensuite écrit les règles, pour que la langue du Coran ne se perde pas.' },
        { type: 'p', text: 'Al-Khalîl ibn Aḥmad est l’un des premiers. Parmi ses élèves, il y avait Sîbawayh, dont le livre sert encore aujourd’hui. L’arabe n’était pas sa langue maternelle. C’est plutôt encourageant.' },
      ],
    },
    {
      title: 'Comment travailler',
      level: 2,
      blocks: [
        {
          type: 'ul',
          items: [
            'Apprends les phrases entières, pas seulement les mots. Une phrase connue par cœur se retrouve toute prête quand on parle.',
            'Fais le chemin difficile : pars du français, et dis la phrase en arabe.',
            'Ne récite pas les règles. Il suffit de comprendre pourquoi une fin change.',
            'Une scène par jour, relue le lendemain, vaut mieux qu’un chapitre avalé d’un coup.',
          ],
        },
      ],
    },
  ],

  terms: [
    { ar: 'نَحْو', tr: 'naḥw', fr: 'la grammaire : le rôle des mots, et leurs fins' },
    { ar: 'ضَمَّة', tr: 'ḍamma', fr: 'la voyelle « ou », notée *u*' },
    { ar: 'فَتْحَة', tr: 'fatḥa', fr: 'la voyelle *a*' },
    { ar: 'كَسْرَة', tr: 'kasra', fr: 'la voyelle *i*' },
    { ar: 'الْمَفْعُول بِه', tr: 'al-mafʿûl bih', fr: 'ce qui reçoit l’action' },
    { ar: 'الْمُضَاف وَالْمُضَاف إِلَيْه', tr: 'al-muḍâf wa-l-muḍâf ilayh', fr: 'les deux noms de « le livre de Bilâl »' },
    { ar: 'حُرُوف الْجَرّ', tr: 'ḥurûf al-jarr', fr: 'les petits mots suivis d’un *-i*, comme « sur » ou « dans »' },
    { ar: 'تَفْسِير', tr: 'tafsîr', fr: 'l’explication du Coran' },
  ],
} satisfies Story
