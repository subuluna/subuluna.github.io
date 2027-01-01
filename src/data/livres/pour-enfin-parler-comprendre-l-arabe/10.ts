/**
 * Chapitre 10, « Enchanté ! » : un thé chez le professeur. Le cours n'a ici que des dialogues, sans exemple enregistré :
 * chaque réplique vient d'un autre chapitre ou d'une porte, en entier ou en morceaux.
 */
import type { Glyph } from '../../adventures'
import type { Extrait, Line, Say, Story, Word } from '../../livres'

const ibrahim = (say: Say, fr: string): Line => ({ who: 'ibrahim', say, fr })
const yusuf = (say: Say, fr: string): Line => ({ who: 'yusuf', say, fr })
const layla = (say: Say, fr: string): Line => ({ who: 'layla', say, fr })
const said = (say: Say, fr: string): Line => ({ who: 'said', say, fr })
const faysal = (say: Say, fr: string): Line => ({ who: 'faysal', say, fr })

const seul = (ar: string, tr: string): Glyph => ({ ar, tr })
const bout = (whole: Glyph, from: number, to = from, read?: string): Extrait => ({ ...whole, from, to, read })

const SALAM = seul('السَّلَامُ عَلَيْكَ، السَّلَامُ عَلَيْكِ، السَّلَامُ عَلَيْكُمْ', 'as-salâmu ʿalayka, ʿalayki, ʿalaykum')
const SALAM_LUI = bout(SALAM, 0)
const SALAM_ELLE = bout(SALAM, 1, 1, 'as-salâmu ʿalayki')
const SALAM_TOUS = bout(SALAM, 2, 2, 'as-salâmu ʿalaykum')
const CA_VA = seul('كَيْفَ حَالُكَ؟ كَيْفَ حَالُكِ؟', 'kayfa ḥâluka ? kayfa ḥâluki ?')
const CA_VA_LUI = bout(CA_VA, 0)
const CA_VA_ELLE = bout(CA_VA, 1)
const NOM = seul('مَا اسْمُكَ / مَا اسْمُكِ', 'mâ smuka / mâ smuki')
const NOM_LUI = bout(NOM, 0)
const NOM_ELLE = bout(NOM, 1)
const FAYSAL = bout(seul('مَا اسْمُكَ؟ اسْمِي فَيْصَلٌ', 'mâ smuka ? ismî fayṣalun'), 1)
const JE_LAYLA = seul('اسْمِي لَيْلَى', 'ismî laylâ')
const SOEUR = seul('أَلَكَ أُخْتٌ؟ نَعَمْ، لِي أُخْتٌ وَاحِدَةٌ', 'a-laka ukhtun ? naʿam, lî ukhtun wâḥidatun')
const AS_TU_SOEUR = bout(SOEUR, 0)
const UNE_SOEUR = bout(SOEUR, 1, 2)
const FAIM = seul('أَأَنْتَ جَوْعَانُ ؟ لَا، أَنَا عَطْشَانُ', 'a-anta jawʿânu ? lâ, anâ ʿaṭshânu')
const AS_TU_FAIM = bout(FAIM, 0)
const SOIF = bout(FAIM, 1, 2)
const ZAYNAB = seul('هَذِهِ بِنْتٌ طَالِبَةٌ، اسْمُهَا زَيْنَبُ', 'hâdhihi bintun ṭâlibatun, ismuhâ zaynabu')
const ASSIS = seul('جَلَسَ الْمُدَرِّسُ مَعَ الْمُدِيرِ', 'jalasa l-mudarrisu maʿa l-mudîri')
const FRANCE = seul('أَنَا مِنْ فَرَنْسَا', 'anâ min faransâ')
const D_OU = seul('مِنْ أَيْنَ', 'min ayna')
const BIENVENUE = seul('أَهْلًا وَسَهْلًا', 'ahlan wa-sahlan')
const LOUANGE = seul('الْحَمْدُ لِلَّهِ', 'al-ḥamdu li-llâhi')
const BIEN = seul('بِخَيْر', 'bi-khayr')
const AU_REVOIR = seul('مَعَ السَّلَامَةِ', 'maʿa s-salâmati')
const TIENS = seul('تَفَضَّلْ', 'tafaḍḍal')
const MERCI = seul('شُكْرًا', 'shukran')
const DE_RIEN = seul('عَفْوًا', 'ʿafwan')
const LIVRE_LUI = seul('كِتَابِي لَكَ', 'kitâbî laka')
const LIVRE_ELLE = seul('كِتَابِي لَكِ', 'kitâbî laki')
const OUI = seul('نَعَمْ', 'naʿam')
const NON = seul('لَا', 'lâ')
const EST_CE_QUE = seul('هَلْ', 'hal')
const COMMENT = seul('كَيْفَ', 'kayfa')
const MOI = seul('أَنَا', 'anâ')
const TOI = seul('أَنْتَ', 'anta')
const MON_NOM = seul('اسْمِي', 'ismî')
const CECI = seul('هَذَا', 'hâdhâ')
const CELLE_CI = seul('هَذِهِ', 'hâdhihi')
const POSSESSIFS = seul('بَيْتِي، أُمِّي، أَبِي، سَيَّارَتِي', 'baytî, ummî, abî, sayyâratî')

const petit = (say: Glyph, fr: string) => ({ ...say, fr, say })

const mot = (image: Word['image'], ar: string, tr: string, fr: string, say: Say = { ar, tr }): Word => ({ image, ar, tr, fr, say })
const GARCON = mot('garcon', 'وَلَدٌ', 'waladun', 'un garçon')
const FILLE = mot('fille', 'بِنْتٌ', 'bintun', 'une fille')
const FRERE = mot('frere', 'أَخ', 'akh', 'un frère')
const SOEUR_MOT = mot('soeur', 'أُخْتٌ', 'ukhtun', 'une sœur')
const AMIS = mot('ami', 'صَدِيقٌ', 'ṣadîqun', 'un ami')
const ETUDIANTE = mot('etudiante', 'طَالِبَة', 'ṭâliba', 'une étudiante')
const MEDECIN = mot('medecin', 'طَبِيب', 'ṭabîb', 'un médecin')
const DOCTORESSE = mot('doctoresse', 'طَبِيبَة', 'ṭabîba', 'une femme médecin')
const PROFESSEUR = mot('maitre', 'مُدَرِّسٌ', 'mudarrisun', 'un professeur')
const DIRECTEUR = mot('directeur', 'مُدِير', 'mudîr', 'un directeur')
const THE = mot('the', 'شَايٌ', 'shâyun', 'du thé')
const LIVRE = mot('livre', 'كِتَابٌ', 'kitâbun', 'un livre')
const MAISON = mot('maison', 'بَيْتٌ', 'baytun', 'une maison')

export default {
  host: 'Laylâ',
  cover: {
    decor: 'invitation',
    text: [
      'Des coussins tout autour de la pièce, un plateau de cuivre, des verres qui fument. C’est la première fois que Yûsuf et Laylâ sont invités chez quelqu’un, ici, sans personne pour parler à leur place.',
      'Ils savent lire, montrer, chercher, raconter. Ce soir, ils vont faire ce que tout cela préparait : bavarder. Une petite chose va tout compliquer. En arabe, on ne parle pas à un garçon comme on parle à une fille.',
    ],
    people: [
      { who: 'said', text: 'le professeur, qui sert le thé debout.' },
      { who: 'faysal', text: 'son fils, quatre ans, sans aucune timidité.' },
      { who: 'yusuf', text: 'a la gorge sèche, et pas seulement de soif.' },
      { who: 'layla', text: 'remarque une voyelle qui change tout.' },
    ],
    goals: ['saluer et prendre des nouvelles', 'demander et dire son nom', 'parler à un garçon, à une fille, à un groupe'],
  },

  scenes: [
    {
      title: 'Le seuil',
      decor: 'entree',
      text: [
        'Trois paires de chaussures s’alignent à côté d’une dizaine d’autres. Yûsuf passe le premier. C’est à celui qui arrive de saluer. Il respire un grand coup, et s’adresse à toute la pièce.',
        yusuf(SALAM_TOUS, 'Que la paix soit sur vous.'),
        'Dix voix lui répondent en même temps. C’est comme une porte qu’on ouvrirait de l’autre côté. Le professeur Saʿîd s’avance, une théière à la main.',
        said(BIENVENUE, 'Bienvenue !'),
        'Le petit Fayṣal veut saluer aussi, mais un par un, pour que cela dure. Il se plante devant Yûsuf.',
        faysal(SALAM_LUI, 'Que la paix soit sur toi. (à un garçon)'),
        'Puis devant Laylâ.',
        faysal(SALAM_ELLE, 'Que la paix soit sur toi. (à une fille)'),
        'Laylâ penche la tête. À Yûsuf, il a dit *ʿalayka*. À elle, *ʿalayki*. Elle tâte sa poche : son cahier est resté dans une chaussure.',
      ],
      note: {
        title: 'Toi, toi et vous',
        words: [
          { say: SALAM_LUI, fr: 'à un garçon, à un homme' },
          { say: SALAM_ELLE, fr: 'à une fille, à une femme' },
          { say: SALAM_TOUS, fr: 'à plusieurs' },
        ],
        points: [
          'Tout se joue à la fin : *-ka* pour lui, *-ki* pour elle, *-kum* pour plusieurs.',
          'En français, « toi » ne dit pas à qui l’on parle. En arabe, une seule voyelle le dit.',
          'Le plus souvent, on salue avec *ʿalaykum*, même une seule personne. On répond en retournant la phrase : *wa-ʿalaykumu s-salâm*, « et sur vous la paix ».',
          '*Ahlan wa-sahlan* accueille celui qui entre.',
        ],
        mouth: 'dans *ʿalayka*, commence par le *ʿayn*, serré au milieu de la gorge. Puis glisse : *lay*, comme dans « ail ».',
      },
      practice: {
        kind: 'choix',
        title: 'À qui parles-tu ?',
        intro: 'Regarde bien la dernière voyelle.',
        rounds: [
          { ask: 'À qui Fayṣal parle-t-il ?', say: SALAM_ELLE, choices: [GARCON, FILLE], answer: 1, hint: 'La fin est *-ki*.', explain: '*ʿalayki*, sur toi, à une fille.' },
          { ask: 'Et maintenant ?', say: SALAM_LUI, choices: [FILLE, GARCON], answer: 1, hint: 'La fin est *-ka*.', explain: '*ʿalayka*, sur toi, à un garçon.' },
          { ask: 'Tu entres dans une pièce pleine de monde.', image: 'maison', choices: [{ say: SALAM_LUI }, { say: SALAM_ELLE }, { say: SALAM_TOUS }], answer: 2, hint: 'Cherche la fin *-kum*.', explain: 'السَّلَامُ عَلَيْكُمْ : que la paix soit sur vous.' },
          { ask: 'Un ami sonne chez toi. Tu ouvres grand la porte.', image: 'porteOuverte', choices: [{ say: AU_REVOIR }, { say: BIENVENUE }], answer: 1, explain: '*ahlan wa-sahlan*, bienvenue.' },
          { ask: 'Il repart. Que lui dis-tu ?', image: 'porte', choices: [{ say: AU_REVOIR }, { say: BIENVENUE }, { say: DE_RIEN }], answer: 0, explain: '*maʿa s-salâmati*, au revoir : « avec la paix ».' },
        ],
      },
    },

    {
      title: 'Comment vas-tu ?',
      decor: 'nouvelles',
      text: [
        'On s’installe sur les coussins. Ici, avant de parler de quoi que ce soit, on prend des nouvelles. Le professeur commence par Yûsuf.',
        said(CA_VA_LUI, 'Comment vas-tu ?'),
        yusuf(LOUANGE, 'Louange à Allah.'),
        '— C’est une réponse, ça ? chuchote-t-il à sa sœur.',
        '— La meilleure, dit Ibrâhîm. Ça veut dire que ça va, et merci à Celui grâce à qui ça va.',
        'Le professeur se tourne vers Laylâ. Elle attend la fin de la question, les yeux fermés.',
        said(CA_VA_ELLE, 'Comment vas-tu ?'),
        '— Encore *-ki* ! s’écrie-t-elle en français. Puis elle se reprend.',
        layla(BIEN, 'Bien.'),
        'Fier de sa découverte, Yûsuf demande à son tour des nouvelles à Laylâ. Il dit *ḥâluka*. Fayṣal se roule de rire sur le tapis : il vient d’appeler sa sœur « mon garçon ».',
      ],
      note: {
        title: 'Ton état est comment ?',
        formulas: [
          {
            parts: [
              { ar: 'كَيْفَ', tr: 'kayfa', fr: 'comment (est)' },
              { ar: 'حَالُكَ', tr: 'ḥâluka', fr: 'ton état (à lui)' },
            ],
            result: { say: CA_VA_LUI, fr: 'Comment vas-tu ? (à un garçon)' },
          },
          {
            parts: [
              { ar: 'كَيْفَ', tr: 'kayfa', fr: 'comment (est)' },
              { ar: 'حَالُكِ', tr: 'ḥâluki', fr: 'ton état (à elle)' },
            ],
            result: { say: CA_VA_ELLE, fr: 'Comment vas-tu ? (à une fille)' },
          },
        ],
        points: [
          '*Ḥâl*, c’est l’état, la forme. Le petit bout collé derrière veut dire « ton » : *ḥâlu-ka*, *ḥâlu-ki*.',
          'C’est encore une annexion ! À la place du deuxième nom, il y a « toi ».',
          'Deux réponses toutes prêtes : *bi-khayr*, « bien », et *al-ḥamdu li-llâhi*, « louange à Allah ». Tu peux dire les deux à la suite.',
        ],
        mouth: 'le *ḥ* de *ḥâl* est un souffle chaud, sans gratter. Trop fort, il deviendrait *khâl*, « oncle » !',
      },
      practice: {
        kind: 'choix',
        title: 'Prends des nouvelles',
        intro: 'Choisis la bonne question, ou la bonne réponse.',
        rounds: [
          { ask: 'Tu rencontres Khâlid dans la cour.', image: 'garcon', choices: [{ say: CA_VA_ELLE }, { say: CA_VA_LUI }], answer: 1, hint: 'C’est un garçon : *-ka*.', explain: 'كَيْفَ حَالُكَ ؟ *kayfa ḥâluka ?*' },
          { ask: 'Puis Fâṭima.', image: 'fille', choices: [{ say: CA_VA_ELLE }, { say: CA_VA_LUI }], answer: 0, hint: 'C’est une fille : *-ki*.', explain: 'كَيْفَ حَالُكِ ؟ *kayfa ḥâluki ?*' },
          { ask: 'On te pose la question. Que réponds-tu ?', say: CA_VA_LUI, choices: [{ say: AU_REVOIR }, { say: BIEN }, { say: BIENVENUE }], answer: 1, explain: '*bi-khayr*, bien.' },
          { ask: 'Et si tu veux remercier Allah ?', choices: [{ say: LOUANGE }, { say: MERCI }, { say: DE_RIEN }], answer: 0, hint: 'Cherche لِلَّهِ, « à Allah ».', explain: '*al-ḥamdu li-llâhi*, louange à Allah.' },
          { ask: 'Quel mot veut dire « comment » ?', choices: [{ say: EST_CE_QUE }, { say: D_OU }, { say: COMMENT }], answer: 2, explain: '*kayfa*, comment.' },
        ],
      },
    },

    {
      title: 'Comment t’appelles-tu ?',
      decor: 'prenoms',
      text: [
        'Fayṣal en a assez d’attendre. Il s’assoit pile entre les invités et prend un air de professeur. Yûsuf le devance.',
        yusuf(NOM_LUI, 'Comment t’appelles-tu ?'),
        faysal(FAYSAL, 'Je m’appelle Fayṣal.'),
        'Le petit se tourne vers Laylâ, et cette fois, tout le monde tend l’oreille.',
        faysal(NOM_ELLE, 'Comment t’appelles-tu ?'),
        layla(JE_LAYLA, 'Je m’appelle Laylâ.'),
        '— *-ki*, note tout bas Laylâ. Il ne se trompe jamais. Il a quatre ans !',
        'Reste à savoir d’où ils sortent, avec leur drôle d’accent. Yûsuf connaît la réponse par cœur.',
        yusuf(FRANCE, 'Je viens de France.'),
        'Le professeur les regarde l’un après l’autre. Mêmes fossettes, même façon de tenir le verre à deux mains.',
        said(AS_TU_SOEUR, 'As-tu une sœur ?'),
        yusuf(UNE_SOEUR, 'Oui, j’ai une seule sœur.'),
        '— Et c’est bien assez, ajoute-t-il en français. Laylâ lui prend une datte.',
      ],
      note: {
        title: 'Mon nom, ton nom',
        formulas: [
          {
            parts: [
              { ar: 'مَا', tr: 'mâ', fr: 'quel (est)' },
              { ar: 'اسْمُكَ', tr: 'smuka', fr: 'ton nom' },
            ],
            result: { say: NOM_LUI, fr: 'Comment t’appelles-tu ? (à un garçon)' },
          },
        ],
        words: [
          { say: MON_NOM, fr: 'mon nom (est)' },
          { say: bout(POSSESSIFS, 0), fr: 'ma maison' },
          { say: bout(POSSESSIFS, 1), fr: 'ma mère' },
          { say: bout(POSSESSIFS, 2), fr: 'mon père' },
        ],
        points: [
          'Pour dire « mon », un « î » long suffit, à la fin : *ismî*, *baytî*, *ummî*.',
          'Il remplace la voyelle finale du mot. Et il est le même, que tu sois une fille ou un garçon.',
          'On écrit مَا اسْمُكَ, on dit *mâ smuka* : le « i » de *ism* s’efface, comme hier celui de *ibn*.',
          '*Laka*, « à toi » ; *lî*, « à moi ». *A-laka ukhtun ?*, mot à mot « à toi, une sœur ? ».',
        ],
      },
      practice: {
        kind: 'choix',
        title: 'Fais connaissance',
        intro: 'Quelqu’un est en face de toi. À toi de jouer.',
        rounds: [
          { ask: 'Tu veux connaître le nom de cette fille.', image: 'fille', choices: [{ say: NOM_LUI }, { say: NOM_ELLE }], answer: 1, hint: 'La fin doit être *-ki*.', explain: 'مَا اسْمُكِ ؟ *mâ smuki ?*' },
          { ask: 'Qui répond ?', say: JE_LAYLA, choices: [SOEUR_MOT, FRERE], answer: 0, explain: '*ismî laylâ* : c’est la sœur de Yûsuf.' },
          { ask: 'De qui parle-t-on ?', say: UNE_SOEUR, choices: [FRERE, SOEUR_MOT, AMIS], answer: 1, explain: '*ukhtun*, une sœur.' },
          { ask: 'Comment dis-tu « ma maison » ?', image: 'maison', choices: [{ say: MAISON.say }, { say: bout(POSSESSIFS, 0) }], answer: 1, hint: '« Mon » et « ma » se disent avec un « î » à la fin.', explain: '*baytî*, ma maison.' },
          { ask: 'On te demande d’où tu viens.', image: 'france', choices: [{ say: FRANCE }, { say: JE_LAYLA }], answer: 0, explain: 'أَنَا مِنْ فَرَنْسَا' },
        ],
      },
    },

    {
      title: 'Faim ou soif ?',
      decor: 'plateau10',
      text: [
        'Un deuxième plateau arrive, puis un troisième. Du pain, des olives, du fromage, des figues. Le professeur remplit une assiette et la tend à Yûsuf.',
        said(TIENS, 'Tiens, je t’en prie.'),
        yusuf(MERCI, 'Merci.'),
        said(DE_RIEN, 'De rien.'),
        'Yûsuf pose l’assiette et regarde la théière avec tant d’espoir que le professeur s’inquiète.',
        said(AS_TU_FAIM, 'As-tu faim ?'),
        yusuf(SOIF, 'Non, j’ai soif.'),
        'Parler, ça dessèche. Ibrâhîm, qui n’a pas soif du tout, rapproche discrètement l’assiette abandonnée.',
        'La théière est aux mains d’une jeune fille qui vient de rentrer, un sac plein de livres sur l’épaule. Fayṣal fait les présentations, très solennel.',
        faysal(ZAYNAB, 'Voici une étudiante, elle s’appelle Zaynab.'),
        '— C’est ma grande sœur, ajoute-t-il. Encore une Zaynab ! pense Laylâ. Celle-ci, au moins, ne met pas les montres au lit.',
      ],
      note: {
        title: 'Lui et elle',
        words: [
          { say: CECI, fr: 'voici, ceci (masculin)' },
          { say: CELLE_CI, fr: 'voici, celle-ci (féminin)' },
        ],
        points: [
          '*Hâdhâ* pour un garçon, *hâdhihi* pour une fille. Ce n’est que le début de leur histoire : tu les retrouveras bientôt.',
          'Beaucoup de noms de métiers passent au féminin avec un *-atun* à la fin : *ṭâlibun*, étudiant ; *ṭâlibatun*, étudiante.',
          'La lettre ة, à la fin, est un *tâʾ marbûṭa*. Quand on s’arrête dessus, on entend « ah » : *ṭâliba*.',
          '*Ismuhâ*, « son nom », quand on parle d’une femme. *-hâ*, c’est « elle ».',
        ],
        mouth: '*ʿaṭshânu* : le *ṭ* est un « t » lourd, la langue bien à plat. Il assombrit le « a » qui précède.',
      },
      practice: {
        kind: 'choix',
        title: 'Autour du plateau',
        intro: 'Lis ou regarde, puis choisis.',
        rounds: [
          { ask: 'De quoi Yûsuf a-t-il envie ?', say: SOIF, choices: [LIVRE, THE, MAISON], answer: 1, hint: 'Il n’a pas faim.', explain: '*anâ ʿaṭshânu*, j’ai soif.' },
          { ask: 'Qui est Zaynab ?', say: ZAYNAB, choices: [ETUDIANTE, DOCTORESSE, PROFESSEUR], answer: 0, explain: '*ṭâlibatun*, une étudiante.' },
          { ask: 'Lequel de ces mots parle d’une femme ?', choices: [{ say: MEDECIN.say }, { say: DOCTORESSE.say }], answer: 1, hint: 'Cherche le ة.', explain: '*ṭabîba*, une femme médecin.' },
          { ask: 'Tu offres une datte à un ami. Que dis-tu ?', image: 'dattes', choices: [{ say: TIENS }, { say: MERCI }], answer: 0, explain: '*tafaḍḍal*, tiens, je t’en prie.' },
          { ask: 'Il te dit merci.', say: MERCI, choices: [{ say: BIENVENUE }, { say: BIEN }, { say: DE_RIEN }], answer: 2, explain: '*ʿafwan*, de rien.' },
        ],
      },
    },

    {
      title: 'Quelqu’un s’assoit',
      decor: 'assis',
      text: [
        'On frappe. C’est le cheikh Bilâl, qui a retrouvé sa voiture, et donc ses soirées. Il se cale entre deux coussins. Le professeur sert, ressert, passe derrière chacun. Debout, encore et toujours.',
        'Laylâ regarde autour d’elle, et comprend. Il n’y a pas une seule chaise dans cette pièce. Rien qui puisse craquer. Elle pousse vers lui le plus gros coussin.',
        'Le professeur hésite. Il appuie dessus avec la main. Il appuie encore. Et puis, tout doucement…',
        ibrahim(ASSIS, 'Le professeur s’est assis avec le directeur.'),
        'Personne ne bouge. Le coussin tient bon. Alors toute la pièce applaudit.',
        'Au moment de partir, Saʿîd sort de sa poche un vieux stylo rayé. Il n’a jamais demandé à qui il était. Il va prendre deux livres sur l’étagère, écrit un mot dans chacun, et les tend aux enfants.',
        said(LIVRE_LUI, 'Mon livre est pour toi. (à Yûsuf)'),
        said(LIVRE_ELLE, 'Mon livre est pour toi. (à Laylâ)'),
        'Une phrase, deux fins. Ils n’ont plus besoin qu’on la leur traduise.',
        layla(AU_REVOIR, 'Au revoir.'),
      ],
      practice: {
        kind: 'oral',
        title: 'Ta première conversation',
        intro: 'Du début à la fin, comme si tu étais assis sur un coussin. Écoute, réponds à voix haute, puis vérifie.',
        cards: [
          { image: 'garcon', question: CA_VA_LUI, reply: LOUANGE, fr: 'Comment vas-tu ? Louange à Allah.' },
          { image: 'garcon', question: NOM_LUI, reply: FAYSAL, fr: 'Comment t’appelles-tu ? Je m’appelle Fayṣal. (Mets ton nom à la place !)' },
          { image: 'fille', question: NOM_ELLE, reply: JE_LAYLA, fr: 'Comment t’appelles-tu ? Je m’appelle Laylâ.' },
          { image: 'france', question: D_OU, reply: FRANCE, fr: 'D’où ? Je viens de France.' },
          { image: 'soeur', question: AS_TU_SOEUR, reply: UNE_SOEUR, fr: 'As-tu une sœur ? Oui, j’ai une seule sœur.' },
          { image: 'the', question: AS_TU_FAIM, reply: SOIF, fr: 'As-tu faim ? Non, j’ai soif.' },
        ],
      },
    },
  ],

  words: [
    { place: 'La famille et les amis', items: [FRERE, SOEUR_MOT, AMIS, GARCON, FILLE] },
    { place: 'Ce qu’on fait dans la vie', items: [ETUDIANTE, MEDECIN, DOCTORESSE, PROFESSEUR, DIRECTEUR] },
    { place: 'Chez Saʿîd', items: [MAISON, THE, LIVRE, mot('dattes', 'تَمْرٌ', 'tamrun', 'des dattes')] },
  ],

  small: [
    petit(COMMENT, 'comment'),
    petit(BIEN, 'bien'),
    petit(MERCI, 'merci'),
    petit(DE_RIEN, 'de rien, pardon'),
    petit(TIENS, 'tiens, je t’en prie (à un homme)'),
    petit(OUI, 'oui'),
    petit(NON, 'non'),
    petit(EST_CE_QUE, 'est-ce que'),
    petit(MOI, 'je, moi'),
    petit(TOI, 'tu, toi (à un garçon)'),
    petit(CECI, 'ceci'),
    petit(CELLE_CI, 'celle-ci'),
  ],

  keep: [
    'À la fin du mot : *-ka* pour un garçon, *-ki* pour une fille, *-kum* pour plusieurs, *-î* pour moi.',
    '*Kayfa ḥâluka ?* Comment vas-tu ? On répond *bi-khayr*, ou *al-ḥamdu li-llâhi*.',
    '*Mâ smuka ?* Comment t’appelles-tu ? *Ismî…*, et ton prénom.',
    'Pour beaucoup de métiers, le féminin ajoute ة : *ṭabîb*, *ṭabîba*.',
  ],

  writing: {
    copy: [JE_LAYLA, FRANCE, LOUANGE],
    tip: 'Le « mon » arabe s’écrit avec un simple *yâʾ* au bout du mot : اسْمِي, بَيْتِي. Remplace لَيْلَى par ton prénom, et tu as écrit ta première présentation.',
    dictation: [
      { say: FRANCE, fr: 'Je viens de France.' },
      { say: JE_LAYLA, fr: 'Je m’appelle Laylâ.' },
      { say: SALAM_TOUS, fr: 'Que la paix soit sur vous.' },
      { say: ASSIS, fr: 'Le professeur s’est assis avec le directeur.' },
      { say: ZAYNAB, fr: 'Voici une étudiante, elle s’appelle Zaynab.' },
    ],
  },

  challenge: [
    { ask: 'Tante Âmina arrive. Tu prends de ses nouvelles.', image: 'fille', choices: [{ say: CA_VA_LUI }, { say: CA_VA_ELLE }], answer: 1, hint: 'Tu parles à une femme.', explain: 'كَيْفَ حَالُكِ ؟' },
    { ask: 'Un nouveau est assis à côté de toi. Tu veux savoir son nom.', image: 'garcon', choices: [{ say: NOM_LUI }, { say: AS_TU_FAIM }, { say: NOM_ELLE }], answer: 0, hint: 'C’est un garçon : *-ka*.', explain: 'مَا اسْمُكَ ؟' },
    { ask: 'On te demande si tu as une sœur. Tu en as une.', image: 'soeur', choices: [{ say: SOIF }, { say: UNE_SOEUR }], answer: 1, hint: 'Cherche نَعَمْ, « oui ».', explain: 'Oui, j’ai une seule sœur : نَعَمْ، لِي أُخْتٌ وَاحِدَةٌ' },
    { ask: 'Tu offres ton livre à Laylâ. Que dis-tu ?', image: 'livre', choices: [{ say: LIVRE_LUI }, { say: LIVRE_ELLE }], answer: 1, hint: 'Regarde la toute dernière voyelle.', explain: 'كِتَابِي لَكِ, *kitâbî laki*.' },
    { ask: 'Qu’est-il arrivé, ce soir, que personne n’avait jamais vu ?', image: 'maitre', choices: [{ say: ZAYNAB }, { say: FRANCE }, { say: ASSIS }], answer: 2, explain: 'Le professeur s’est assis avec le directeur : جَلَسَ الْمُدَرِّسُ مَعَ الْمُدِيرِ' },
    { ask: 'La soirée est finie. Tu t’en vas.', image: 'porte', choices: [{ say: AU_REVOIR }, { say: BIENVENUE }, { say: D_OU }], answer: 0, explain: '*maʿa s-salâmati*, au revoir.' },
  ],

  verse: {
    decor: 'lutrin',
    title: 'Une nuit de paix',
    before: 'Toute la soirée, on s’est souhaité la paix, *salâm*. Une petite sourate parle d’une nuit qui vaut mieux que mille mois : la nuit du Destin. Voici comment elle se termine.',
    ar: 'سَلَامٌ هِيَ حَتَّى مَطْلَعِ الْفَجْرِ',
    tr: 'salâmun hiya ḥattâ maṭlaʿi l-fajri',
    fr: 'Elle est paix, jusqu’au lever de l’aube.',
    source: 'Coran, sourate al-Qadr (97), verset 5',
    recited: '097-005',
    after: '*Salâmun*, le mot que tu viens de dire à toute une pièce. *Hiya*, « elle » : la nuit est féminine, comme en français. *Maṭlaʿi l-fajri*, « le lever de l’aube » : deux noms collés, et le premier finit par *-i*, à cause de *ḥattâ*, « jusqu’à ». Tu peux tout expliquer. Le récitant s’arrête, et l’on entend *al-fajr*.',
  },

  next: 'Voilà les dix premiers chapitres derrière toi. Tu sais montrer, chercher, raconter et te présenter. Dehors, en sortant, Yûsuf manque de tomber : contre le mur, il y a un vélo. Il n’y était pas en arrivant. À qui est-il ?',

  grammar: [
    {
      title: 'Les petits mots collés à la fin',
      level: 2,
      blocks: [
        { type: 'p', text: 'En arabe, « mon », « ton », « son » se collent à la fin du nom. Avec eux, le nom ne prend ni *al-* ni *tanwîn*, comme dans l’annexion.' },
        {
          type: 'table',
          head: ['Fin', 'Sens', 'Avec ism, le nom', 'Avec ḥâl, l’état'],
          rows: [
            ['ـِي (-î)', 'mon', 'اسْمِي (ismî)', 'حَالِي (ḥâlî)'],
            ['ـكَ (-ka)', 'ton, à lui', 'اسْمُكَ (ismuka)', 'حَالُكَ (ḥâluka)'],
            ['ـكِ (-ki)', 'ton, à elle', 'اسْمُكِ (ismuki)', 'حَالُكِ (ḥâluki)'],
            ['ـهَا (-hâ)', 'son, à elle', 'اسْمُهَا (ismuhâ)', 'حَالُهَا (ḥâluhâ)'],
          ],
        },
        { type: 'p', text: 'À plusieurs personnes, on dit *-kum* : عَلَيْكُمْ, *ʿalaykum*, « sur vous ».' },
      ],
    },
    {
      title: 'Masculin et féminin',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Un homme', 'Une femme', 'Sens'],
          rows: [
            ['طَالِبٌ (ṭâlibun)', 'طَالِبَةٌ (ṭâlibatun)', 'étudiant, étudiante'],
            ['طَبِيبٌ (ṭabîbun)', 'طَبِيبَةٌ (ṭabîbatun)', 'médecin'],
            ['صَدِيقٌ (ṣadîqun)', 'صَدِيقَةٌ (ṣadîqatun)', 'ami, amie'],
            ['مُدَرِّسٌ (mudarrisun)', 'مُدَرِّسَةٌ (mudarrisatun)', 'professeur, professeure'],
          ],
        },
        { type: 'p', text: 'أَنْتَ, *anta*, « toi », devient أَنْتِ, *anti*, quand on parle à une femme. C’est la même voyelle que dans *-ki*. Et أَخٌ, *akhun*, le frère, a une sœur un peu à part : أُخْتٌ, *ukhtun*.' },
      ],
    },
    {
      title: 'Une conversation, dans l’ordre',
      level: 2,
      blocks: [
        {
          type: 'ol',
          items: [
            'Saluer : السَّلَامُ عَلَيْكُمْ. Répondre : وَعَلَيْكُمُ السَّلَامُ.',
            'Accueillir : أَهْلًا وَسَهْلًا.',
            'Prendre des nouvelles : كَيْفَ حَالُكَ ؟ Répondre : بِخَيْرٍ، الْحَمْدُ لِلَّهِ.',
            'Demander le nom : مَا اسْمُكَ ؟ Répondre : اسْمِي…',
            'Se quitter : مَعَ السَّلَامَةِ.',
          ],
        },
      ],
    },
  ],

  terms: [
    { ar: 'التَّحِيَّة', tr: 'at-taḥiyya', fr: 'le salut, la salutation' },
    { ar: 'حِوَار', tr: 'ḥiwâr', fr: 'un dialogue' },
    { ar: 'جِنْسِيَّة', tr: 'jinsiyya', fr: 'la nationalité' },
  ],
} satisfies Story
