/** Chapitre 36, « Jour de lessive » : le futur, le partage du travail et une chaussette rouge. Les numéros sont ceux de `courses/…/36.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { JADDI, L, MAMAN, PAPA, Y, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Ibrâhîm',
  cover: {
    decor: 'linge36',
    text: [
      'La machine à laver est arrivée hier. Papa a lu la notice, trente pages, en neuf langues. Il lui reste deux vis dans la main et une expression inquiète.',
      'Demain, on lave. *Demain*, en arabe, tient dans une seule lettre : *sa-*. Tu la poses devant le verbe, et tout est promis. *Aghsilu*, je lave ; *sa-aghsilu*, je laverai. Le plus dur, ce n’est pas de le dire.',
    ],
    people: [
      { who: 'maman', text: 'distribue les tâches.' },
      { who: 'ibrahim', text: 'promet beaucoup.' },
      { who: 'papa', text: 'cherche où vont les deux vis.' },
    ],
    goals: ['parler de demain : *sa-*', 'demander « que vas-tu faire ? » à lui, à elle', 'nommer les travaux de la maison'],
  },
  scenes: [
    scene(
      'Que vas-tu faire ?',
      'conseil36',
      [
        'Conseil de famille autour du panier. Maman montre Yûsuf avec une pince à linge.',
        MAMAN([0], 'Que vas-tu faire (à un garçon) ?'),
        Y([2], 'Je vais laver les vêtements.'),
        '— Tous ?',
        '— Presque.',
        'La pince se tourne vers Laylâ.',
        MAMAN([1], 'Que vas-tu faire (à une fille) ?'),
        L([3], 'Je repasserai les vêtements.'),
        'La pince glisse vers Ibrâhîm. Il se lève, la main sur le cœur : il balaiera l’escalier, il lavera le toit, il fera briller la lune. Maman écrit : *Ibrâhîm, les chaussettes*.',
      ],
      choix(
        'La pince à linge',
        'À qui parle-t-on ?',
        r('Écoute. À qui est la question ?', [fr('Laylâ', { ar: 'اسْمِي لَيْلَى', tr: 'ismî laylâ' }), fr('Yûsuf', { ar: 'شَارِبُ يُوسُفَ جَمِيلٌ', tr: 'shâribu yûsufa jamîlun' })], 0, '*sa-tafʿalîna*, avec *-îna* : à une fille.', { say: [1] }),
        r('Que promet Yûsuf ?', [fr('de laver', { ar: 'غَسَلَ، يَغْسِلُ', tr: 'ghasala, yaghsilu' }), fr('de repasser', { ar: 'كَوَى، يَكْوِي', tr: 'kawâ, yakwî' })], 0, '*sa-aghsilu*, je laverai.', { say: [2] }),
        r('« Je lirai » ?', [c([4, 1]), c([4, 0])], 0, '*sa-aqraʾu*. Sans *sa-*, c’est maintenant : *aqraʾu*, je lis.', { image: 'livre' }),
      ),
      note(
        'Sa-, tout à l’heure, demain',
        [f([2], 'Je vais laver les vêtements.', 'سَ | sa- | (futur)', 'أَغْسِلُ | aghsilu | je lave', 'الْمَلَابِسَ | l-malâbisa | les vêtements')],
        ['Prends le présent, colle *sa-* devant : c’est fait. Aucun verbe ne résiste.', 'À une femme, « tu » au présent a une queue : *tafʿalu*, à lui ; *tafʿalîna*, à elle.'],
      ),
    ),
    scene(
      'Les trois verbes',
      'taches36',
      [
        'Le lendemain matin, on s’y met. Yûsuf frotte. Papa balaie. Laylâ attend que quelque chose soit sec.',
        'Jaddî, lui, a déplacé son fauteuil trois fois : on balayait toujours en dessous.',
        JADDI([4, 1], 'Je lirai.'),
        '— Tu lis déjà ! dit Ibrâhîm.',
        JADDI([4, 0], 'Je lis.'),
        '— Alors j’ai tenu ma promesse, dit Jaddî, avec beaucoup de dignité. Il soulève les pieds pour laisser passer le balai.',
      ],
      choix(
        'À chacun son verbe',
        'Trois gestes de la maison.',
        r('Le balai ?', [c({ ar: 'كَنَسَ، يَكْنُسُ', tr: 'kanasa, yaknusu' }), c({ ar: 'غَسَلَ، يَغْسِلُ', tr: 'ghasala, yaghsilu' })], 0, '*kanasa, yaknusu*, balayer.'),
        r('L’eau et le savon ?', [c({ ar: 'غَسَلَ، يَغْسِلُ', tr: 'ghasala, yaghsilu' }), c({ ar: 'كَوَى، يَكْوِي', tr: 'kawâ, yakwî' })], 0, '*ghasala, yaghsilu*, laver.', { image: 'savon' }),
        r('Le fer bien chaud ?', [c({ ar: 'كَوَى، يَكْوِي', tr: 'kawâ, yakwî' }), c({ ar: 'كَنَسَ، يَكْنُسُ', tr: 'kanasa, yaknusu' })], 0, '*kawâ, yakwî*, repasser. *Mikwâ*, le fer, est de la même famille.', { image: 'fer' }),
      ),
      note(
        'Il a fait, il fait',
        [f([3], 'Je repasserai les vêtements.', 'سَأَكْوِي | sa-akwî | je repasserai', 'الْمَلَابِسَ | l-malâbisa | les vêtements')],
        ['On apprend un verbe à deux temps : *kanasa, yaknusu* ; *ghasala, yaghsilu*. Le premier est fini, le second est en cours.', 'De *yaghsilu* tu fais *aghsilu*, *taghsilu*, *sa-aghsilu*. Un seul mot appris, quatre gagnés.'],
        { words: [{ say: { ar: 'كَنَسَ، يَكْنُسُ', tr: 'kanasa, yaknusu' }, fr: 'balayer' }, { say: { ar: 'غَسَلَ، يَغْسِلُ', tr: 'ghasala, yaghsilu' }, fr: 'laver' }, { say: { ar: 'كَوَى، يَكْوِي', tr: 'kawâ, yakwî' }, fr: 'repasser' }] },
      ),
    ),
    scene(
      'La chaussette',
      'rose36',
      [
        'La machine s’arrête avec un petit air de musique. Yûsuf ouvre. Il referme. Il rouvre.',
        '— Laylâ. Viens voir. N’appelle pas Maman.',
        'La chemise de Papa est rose. La nappe est rose. La blouse d’ʿÂʾisha, confiée hier par confiance, est rose. La calotte de Jaddî est d’un rose magnifique.',
        'Au fond du tambour, toute seule, toute petite, il y a une chaussette rouge.',
        '— Ibrâhîm, dit Laylâ. Les chaussettes, c’était qui ?',
        'Ibrâhîm regarde ses pieds. À gauche, une chaussette rouge. À droite, rien.',
      ],
      choix(
        'L’enquête',
        'Une chaussette, une seule.',
        r('Que lavait-on ?', [W.vetements, W.assiettes], 0, '*al-malâbisa*, les vêtements.', { say: [2] }),
        r('*Mikwâ*, c’est…', [W.fer, W.savon], 0, 'Le fer à repasser.', { say: { ar: 'مِكْوَاة', tr: 'mikwâ' } }),
        r('« Un vêtement, des vêtements » ?', [c({ ar: 'لِبَاس، مَلَابِس', tr: 'libâs, pl. malâbis' }), c({ ar: 'أَطْبَاق', tr: 'pl. aṭbâq' })], 0, '*libâs, malâbis*. *Aṭbâq*, ce sont les assiettes.', { image: 'vetements' }),
      ),
      note(
        'Les vêtements',
        [f({ ar: 'لِبَاس، مَلَابِس', tr: 'libâs, pl. malâbis' }, 'Un vêtement, des vêtements.', 'لِبَاسٌ | libâs | un vêtement', 'مَلَابِسُ | malâbis | des vêtements')],
        ['Dans *aghsilu l-malâbisa*, les vêtements finissent par « a » : ce sont eux qu’on lave. Celui qui agit prend « u », celui qui reçoit prend « a ».'],
      ),
    ),
    scene(
      'Vendredi en rose',
      'vendredi36',
      [
        'Il n’y a plus rien d’autre à se mettre. Le vendredi, une famille entière descend l’escalier en rose. Papa rase les murs. Jaddî, au contraire, marche au milieu, calotte au vent.',
        'Au quatrième, Karîm les regarde passer. Il rentre chez lui en courant.',
        'Le vendredi suivant, Karîm est en rose. Le grand Ḥasan aussi : on dirait un lever de soleil. ʿAbbâs met un mouchoir rose à la vitrine.',
        '— C’est une mode de chez vous ? demande-t-on à Maman.',
        'Maman regarde Ibrâhîm. Ibrâhîm regarde le ciel.',
        MAMAN({ ar: 'نَعَمْ', tr: 'naʿam' }, 'Oui.'),
      ],
      choix(
        'Oui ou non ?',
        'Relis l’histoire dans ta tête.',
        r('Le vendredi, on se repose. C’est un jour de…', [fr('congé', { ar: 'الْعُطْلَة', tr: 'al-ʿuṭla' }), fr('travail', { ar: 'الْعَمَل', tr: 'al-ʿamal' })], 0, '*al-ʿuṭla*, le congé.'),
        r('Demain, tu poses la question à Fâṭima.', [c([1]), c([0])], 0, '*mâdhâ sa-tafʿalîna ?*', { image: 'fer' }),
        r('« Je laverai les vêtements » :', [c([2]), c([3])], 0, '*sa-aghsilu*.', { image: 'savon' }),
      ),
      note(
        'Travail et repos',
        [f({ ar: 'هَذَا يَوْمُ الْعُطْلَةِ', tr: 'hâdhâ yawmu l-ʿuṭla' }, 'C’est le jour de repos.', 'هَذَا | hâdhâ | ceci (est)', 'يَوْمُ | yawmu | le jour', 'الْعُطْلَةِ | l-ʿuṭla | du congé')],
        ['*Yawmu l-ʿamal*, le jour du travail ; *yawmu l-ʿuṭla*, le jour du repos. Deux noms collés, comme *baytu l-imâmi*.'],
        { words: [{ say: { ar: 'الْعَمَل', tr: 'al-ʿamal' }, fr: 'le travail' }, { say: { ar: 'الْعُطْلَة', tr: 'al-ʿuṭla' }, fr: 'le congé, les vacances' }] },
      ),
    ),
    scene(
      'Les deux vis',
      'soir36',
      [
        'Le soir, Papa retrouve les deux vis dans sa poche rose. Il se glisse derrière la machine avec une lampe. On entend *tic, tic, aïe*.',
        'Ibrâhîm s’accroupit à côté de lui. Il tient la lampe. Il éclaire surtout le plafond.',
        '— Papa. Demain, je laverai *vraiment* quelque chose.',
        PAPA([0], 'Que vas-tu faire ?'),
        'Ibrâhîm sort de derrière son dos la chaussette rouge. Il l’a lavée tout seul, dans le lavabo, avec du savon. Elle est propre. Elle est un peu rose, elle aussi.',
      ],
      oral(
        'Promets quelque chose',
        dire('savon', [0], [2], 'Que vas-tu faire ? Je vais laver les vêtements.'),
        dire('fer', [1], [3], 'Et toi (à une fille) ? Je repasserai les vêtements.'),
        dire('livre', [0], [4, 1], 'Et toi, Jaddî ? Moi, je lirai.'),
      ),
    ),
  ],
  words: [
    { place: 'La lessive', items: [W.vetements, W.savon, W.fer, W.mouchoir] },
    { place: 'La maison', items: [W.salleDeBain, W.chambre, W.assiettes, W.livre] },
    { place: 'Dehors', items: [W.marche, W.mosquee, W.boutique] },
  ],
  small: [petit({ ar: 'مَاذَا', tr: 'mâdhâ' }, 'quoi, qu’est-ce que'), petit({ ar: 'الْعَمَل', tr: 'al-ʿamal' }, 'le travail'), petit({ ar: 'الْعُطْلَة', tr: 'al-ʿuṭla' }, 'le congé'), petit({ ar: 'غُرْفَة الْجُلُوس', tr: 'ghurfat al-julûs' }, 'le salon'), petit({ ar: 'غُرْفَة النَّوْم', tr: 'ghurfat an-nawm' }, 'la chambre à coucher'), petit({ ar: 'جِدًّا', tr: 'jiddan' }, 'très')],
  keep: [
    '*Sa-* devant le présent : demain. *Aghsilu, sa-aghsilu*.',
    '*Mâdhâ sa-tafʿalu ?* à lui ; *mâdhâ sa-tafʿalîna ?* à elle.',
    '*Kanasa*, balayer ; *ghasala*, laver ; *kawâ*, repasser.',
    'Vérifie toujours le fond du panier.',
  ],
  writing: {
    copy: [[2], [3], [0]],
    tip: 'Le سَـ du futur s’accroche au verbe sans espace : سَأَغْسِلُ. On ne coupe pas une promesse.',
    dictation: [
      ecrit([0], 'Que vas-tu faire (à un homme) ?'),
      ecrit([1], 'Que vas-tu faire (à une femme) ?'),
      ecrit([4, 1], 'Je lirai.'),
      ecrit([2], 'Je vais laver les vêtements.'),
      ecrit([3], 'Je repasserai les vêtements.'),
    ],
  },
  challenge: [
    r('Écoute. Maintenant ou plus tard ?', [fr('plus tard', { ar: 'بَعْدَ', tr: 'baʿda' }), fr('maintenant', { ar: 'الْآنَ', tr: 'al-âna' })], 0, '*sa-aqraʾu*, je lirai.', { say: [4, 1] }),
    r('« Je lis » ?', [c([4, 0]), c([4, 1])], 0, '*anâ aqraʾu*.', { image: 'livre' }),
    r('Écoute. Quel objet faut-il ?', [W.fer, W.savon], 0, '*sa-akwî*, je repasserai.', { say: [3] }),
    r('À une amie : « Que vas-tu faire ? »', [c([1]), c([0])], 0, '*mâdhâ sa-tafʿalîna ?*', { image: 'fer' }),
    r('« Balayer » ?', [c({ ar: 'كَنَسَ، يَكْنُسُ', tr: 'kanasa, yaknusu' }), c({ ar: 'كَوَى، يَكْوِي', tr: 'kawâ, yakwî' })], 0, '*kanasa, yaknusu*.'),
    r('Écoute. Que va-t-on laver ?', [W.vetements, W.assiettes], 0, '*al-malâbisa*, les vêtements.', { say: [2] }),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Et tes vêtements',
    before: 'Parmi les tout premiers versets révélés, il y en a un de trois mots, adressé au Prophète ﷺ. Il parle de vêtements. Et, disent les savants, du cœur aussi.',
    ar: 'وَثِيَابَكَ فَطَهِّرْ',
    tr: 'wa-thiyâbaka fa-ṭahhir',
    fr: 'Et tes vêtements, purifie-les.',
    source: 'Coran, sourate al-Muddaththir (74), verset 4',
    recited: '074-004',
    after: '*Thiyâb*, des vêtements, un autre mot que *malâbis*. *Thiyâba-ka*, « tes vêtements » : ils finissent par « a », car ce sont eux qui reçoivent l’action. *Ṭahhir*, « purifie », est un ordre.',
  },
  next: 'Lundi matin, Ibrâhîm éternue. Puis Yûsuf. Puis Jaddî, si fort que la poule pond. À dix heures, toute la famille est au lit, y compris Papa. On frappe à la porte. Une petite valise. Une voiture verte, en bas.',
  grammar: [
    {
      title: 'Dialogue : le jour de lessive',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['هَذَا يَوْمُ الْعَمَلِ (hâdhâ yawmu l-ʿamali)', 'C’est le jour du travail.'],
            ['مَاذَا سَتَفْعَلُ يَا طَارِقُ ؟ (mâdhâ sa-tafʿalu yâ Ṭâriqu ?)', 'Que vas-tu faire, Ṭâriq ?'],
            ['سَأَكْنُسُ غُرْفَةَ الْجُلُوسِ (sa-aknusu ghurfata l-julûsi)', 'Je vais balayer le salon.'],
            ['وَمَاذَا سَتَفْعَلِينَ يَا فَاطِمَةُ ؟ (wa-mâdhâ sa-tafʿalîna yâ Fâṭimatu ?)', 'Et toi, Fâṭima ?'],
            ['سَأَغْسِلُ الْمَلَابِسَ (sa-aghsilu l-malâbisa)', 'Je vais laver les vêtements.'],
            ['سَأَكْوِي الْمَلَابِسَ (sa-akwî l-malâbisa)', 'Je repasserai les vêtements.'],
            ['وَأَنَا سَأَقْرَأُ الْقُرْآنَ (wa-anâ sa-aqraʾu l-qurʾâna)', 'Et moi, je lirai le Coran.'],
          ],
        },
      ],
    },
    {
      title: 'Aujourd’hui, demain',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Je le fais', 'Je le ferai', 'Sens'],
          rows: [
            ['أَكْنُسُ (aknusu)', 'سَأَكْنُسُ (sa-aknusu)', 'balayer'],
            ['أَغْسِلُ (aghsilu)', 'سَأَغْسِلُ (sa-aghsilu)', 'laver'],
            ['أَكْوِي (akwî)', 'سَأَكْوِي (sa-akwî)', 'repasser'],
            ['أَذْهَبُ (adhhabu)', 'سَأَذْهَبُ (sa-adhhabu)', 'partir'],
          ],
        },
      ],
    },
  ],
  terms: [{ ar: 'الْمَفْعُول بِه', tr: 'al-mafʿûl bih', fr: 'ce qui reçoit l’action' }],
} satisfies Story
