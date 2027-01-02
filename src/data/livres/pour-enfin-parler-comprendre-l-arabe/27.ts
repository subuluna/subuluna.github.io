/** Chapitre 27, « Ma maison » : révision des mots de la maison, une fenêtre ouverte, un appartement vide qui ne l'est pas et une page entière à lire. Les numéros sont ceux de `courses/…/27.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { I, L, PAPA, Y, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  spelled: {"0": ["an-nâfidhatu maftûḥatun"]},
  host: 'Laylâ',
  cover: {
    decor: 'pret27',
    text: [
      'Vendredi, enfin. Laylâ a lissé le tapis onze fois. Yûsuf a nettoyé le miroir, et le mur autour du miroir. Ibrâhîm a mis sa plus belle tunique, à l’envers, puis à l’endroit.',
      'Ce chapitre rassemble tout ce que tu as appris depuis la première page : la maison, ses portes, ce qui est ouvert, ce qui est fermé, à qui, avec qui. Et à la fin, il y a une page entière en arabe. Tu vas la lire. Toute.',
    ],
    people: [
      { who: 'layla', text: 'a mal au ventre, mais du bon côté.' },
      { who: 'yusuf', text: 'surveille le ciel.' },
      { who: 'ibrahim', text: 'a dessiné une pancarte plus grande que lui.' },
    ],
    goals: ['dire « ouvre la porte » : *iftaḥi l-bâba*', 'dire « il n’y a personne »', 'lire une page entière, seul'],
  },
  scenes: [
    scene(
      'Le terminal deux',
      'terminal27',
      [
        'Quatorze heures. Les portes vitrées s’ouvrent et se referment. Il sort des valises, des chapeaux, un perroquet, une équipe de football. Chaque fois, Ibrâhîm lève sa pancarte. Dessus, il a écrit un seul mot : أَبِي وَأُمِّي. Enfin, deux.',
        'Quinze heures. Les portes ne s’ouvrent presque plus.',
        '— Ils ont raté l’avion, dit Yûsuf d’une toute petite voix.',
        'Aḥmad parle avec une dame au comptoir. Il revient en se grattant la tête.',
        '— Ils sont arrivés. Il y a une heure. Au terminal un.',
        '— Et nous, on est…',
        '— Au deux.',
        'Ils courent. Au terminal un, il reste un balayeur et un mouchoir à fleurs, oublié sur un banc. Laylâ le ramasse. Il sent la lessive de la maison, celle d’avant.',
        L([1], 'Il n’y a personne.'),
      ],
      choix(
        'Aux arrivées',
        'Cherche bien.',
        r('Que voit Laylâ au terminal un ?', [c([1]), c({ ar: 'أَبِي وَأُمِّي فِي الْبَيْتِ', tr: 'abî wa-ummî fî l-bayti' })], 0, '*mâ fîhi aḥadun*, il n’y a personne.', { image: 'aeroport' }),
        r('Quel mot veut dire « quelqu’un » ?', [c({ ar: 'أَحَدٌ', tr: 'aḥadun' }), c({ ar: 'وَاحِد', tr: 'wâḥid' })], 0, '*aḥadun*. Avec *mâ*, il devient « personne ».'),
        r('Qu’est-ce qu’elle ramasse ?', [W.mouchoir, W.cle], 0, '*mindîl*, un mouchoir.', { say: W.mouchoir.say }),
      ),
      note(
        'Personne',
        [f([1], 'Il n’y a personne.', 'مَا فِيهِ | mâ fîhi | il n’y a pas (dedans)', 'أَحَدٌ | aḥadun | quelqu’un')],
        ['Le français a un mot exprès, « personne ». L’arabe dit : pas, dedans, quelqu’un.', 'Tu connais *aḥad* autrement : le Coran l’emploie pour dire qu’Allah est Un, *Allâhu aḥad*.'],
      ),
    ),
    scene(
      'La fenêtre du cinquième',
      'fenetre27',
      [
        'Le taxi les dépose au coin. Yûsuf lève les yeux, compte les étages, et attrape la manche de sa sœur.',
        Y([0], 'La fenêtre est ouverte.'),
        '— C’est moi, dit Laylâ. Ce matin. Pour l’air.',
        '— Tu avais ouvert les rideaux aussi ?',
        'Non. Les rideaux, elle les avait laissés fermés. Elle en est sûre, elle les avait repassés.',
        'Là-haut, quelque chose bouge. Une ombre. Deux. Une odeur descend dans la rue, une odeur que le quartier n’a jamais sentie, et que tous les trois reconnaissent avant leur propre nom : de l’oignon, du beurre, de la cannelle.',
        'Personne ne prend l’ascenseur. C’est trop lent.',
      ],
      choix(
        'Depuis la rue',
        'Lève la tête.',
        r('Qu’est-ce qui est ouvert ?', [W.porte, W.fenetre], 1, '*an-nâfidhatu maftûḥatun*, la fenêtre est ouverte.', { say: [0] }),
        r('« Ouverte », pour la fenêtre :', [c({ ar: 'مَفْتُوحَة', tr: 'maftûḥa' }), c({ ar: 'مَفْتُوح', tr: 'maftûḥ' })], 0, '*maftûḥatun*, avec ة, comme *nâfidhatun*.'),
        r('« La porte est ouverte » ?', [c({ ar: 'الْبَابُ مَفْتُوحٌ', tr: 'al-bâbu maftûḥun' }), c([0])], 0, '*al-bâbu maftûḥun* : la porte est masculine en arabe.', { image: 'porte' }),
      ),
      note(
        'Ouvert, ouverte',
        [f([0], 'La fenêtre est ouverte.', 'النَّافِذَةُ | an-nâfidhatu | la fenêtre (est)', 'مَفْتُوحَةٌ | maftûḥatun | ouverte')],
        ['*Bâb*, la porte, est masculin ; *nâfidha*, la fenêtre, est féminin. En français, les deux sont féminins. Fie-toi au ة.'],
      ),
    ),
    scene(
      'Ouvre la porte',
      'porte27',
      [
        'Au cinquième, la porte est fermée. Laylâ cherche la clé dans sa poche, dans l’autre, dans celle d’Ibrâhîm. Elle l’a donnée à Aḥmad. Aḥmad est au deuxième, il monte, il n’a plus vingt ans, il en a vingt et un.',
        'Alors Ibrâhîm frappe. De ses deux poings, avec la pancarte, avec le front.',
        I([4], 'Ouvre la porte !'),
        'Derrière, quelqu’un rit. Un rire de gorge, qui commence en bas et qui monte. Et une voix demande, avec un accent français épouvantable, une phrase apprise par cœur dans un avion :',
        PAPA({ ar: 'مَا اسْمُكَ؟ اسْمِي فَيْصَلٌ', tr: 'mâ smuka ? ismî Fayṣalun', from: 0 }, 'Quel est ton nom ?'),
        'La porte s’ouvre.',
        'Ce qui se passe ensuite n’est écrit dans aucun livre d’arabe. Il n’y a pas de verbe. Il y a cinq personnes et dix bras.',
      ],
      choix(
        'Toc, toc, toc',
        'Demande qu’on t’ouvre.',
        r('Que crie Ibrâhîm ?', [c([4]), c([0])], 0, '*iftaḥi l-bâba*, ouvre la porte !', { image: 'porte' }),
        r('*Al-bâbu* est devenu *al-bâba*. Pourquoi ?', [fr('on agit sur la porte', { ar: 'اِفْتَحِ الْبَابَ', tr: 'iftaḥi l-bâba' }), fr('la porte agit', { ar: 'الْبَابُ مَفْتُوحٌ', tr: 'al-bâbu maftûḥun' })], 0, 'Celui qui subit l’action finit par « a ».'),
        r('Quelle question pose Papa ?', [fr('le nom', { ar: 'اسْمِي', tr: 'ismî' }), fr('l’âge', { ar: 'السَّنَةُ', tr: 'as-sanatu' })], 0, '*mâ smuka ?*, quel est ton nom ?', { say: { ar: 'مَا اسْمُكَ؟ اسْمِي فَيْصَلٌ', tr: 'mâ smuka ? ismî Fayṣalun', from: 0 } }),
      ),
      note(
        'Un ordre et sa cible',
        [f([4], 'Ouvre la porte.', 'اِفْتَحِ | iftaḥi | ouvre', 'الْبَابَ | l-bâba | la porte')],
        ['Le nom qui reçoit l’action finit par *-a*. C’est la troisième fin : *al-bâbu*, *al-bâbi*, *al-bâba*.', 'Avec « j’aime », c’est pareil : *uḥibbu l-masjida*.'],
      ),
    ),
    scene(
      'Trois fins pour un seul mot',
      'vue27',
      [
        'Ils étaient arrivés depuis midi. Maman avait trouvé la porte grâce aux deux petits bonshommes. Elle avait compris tout de suite qui c’était. Papa avait essayé tous les robinets. Le canapé rouge avait déjà un creux à sa forme.',
        'Puis il s’est mis à la fenêtre. Il est resté longtemps, sans rien dire. Le soleil descendait derrière le minaret.',
        PAPA([2], 'La mosquée est belle.'),
        'Ibrâhîm s’est glissé sous son bras. Il connaît cette mosquée par cœur : le tapis qui pique, le pilier frais, Marwân qui récite.',
        I([3], 'J’aime la mosquée.'),
        '— Tu parles arabe, dit Papa.',
        '— Non, dit Ibrâhîm. Je parle.',
      ],
      choix(
        '-u, -a, -i',
        'Le même mot, trois costumes.',
        r('Papa décrit la mosquée. Quelle phrase ?', [c([2]), c([3])], 0, '*al-masjidu jamîlun* : on parle de la mosquée, elle finit par « u ».', { image: 'mosquee' }),
        r('Ibrâhîm l’aime. Comment finit le mot ?', [fr('-a', { ar: 'أُحِبُّ الْمَسْجِدَ', tr: 'uḥibbu l-masjida' }), fr('-u', { ar: 'الْمَسْجِدُ جَمِيلٌ', tr: 'al-masjidu jamîlun' })], 0, '*uḥibbu l-masjid-a*.', { say: [3] }),
        r('Après *fî* ou *ilâ*, il finit par…', [fr('-i', { ar: 'أَنَا ذَهَبْتُ إِلَى الْمَسْجِدِ', tr: 'anâ ḏahabtu ilâ l-masjidi', from: 0, read: 'anâ dhahabtu ilâ l-masjidi' }), fr('-a', { ar: 'أُحِبُّ الْمَسْجِدَ', tr: 'uḥibbu l-masjida' })], 0, '*ilâ l-masjid-i*, à la mosquée.'),
      ),
      note(
        'Trois costumes',
        [f([2], 'La mosquée est belle.', 'الْمَسْجِدُ | al-masjidu | la mosquée (est)', 'جَمِيلٌ | jamîlun | belle'), f([3], 'J’aime la mosquée.', 'أُحِبُّ | uḥibbu | j’aime', 'الْمَسْجِدَ | l-masjida | la mosquée')],
        ['*-u* : celui dont on parle, ou celui qui agit. *-a* : celui qui reçoit l’action. *-i* : après un petit mot comme *fî*, ou quand il est « de » quelque chose.', 'Tu entends ces fins depuis le premier chapitre. Maintenant, tu sais ce qu’elles disent.'],
      ),
    ),
    scene(
      'Celui du toit',
      'toit27',
      [
        '— Il manque une assiette, dit Maman. J’en compte six.',
        '— On est cinq.',
        '— Six, dit Maman, avec un drôle de sourire. Va donc arroser ton jardin, Laylâ.',
        'Elle monte les douze marches. Le petit arbre est là, dans son seau. À côté, il y a une valise ficelée, une canne, une cage avec une poule qui voyage. Et, sur une chaise longue, un chapeau sur le nez, un vieux monsieur ronfle doucement.',
        'Il est arrivé hier soir dans le camion du fermier. Il n’a pas voulu déranger. Il a dormi sous les étoiles, et ce matin il a ouvert la porte à tout le monde.',
        'Laylâ s’assoit par terre, contre ses genoux. Elle ne le réveille pas. Elle sort son cahier, et elle écrit la page que tu vas lire. Elle est pour toi. Il n’y a pas une phrase que tu ne connaisses.',
      ],
      oral(
        'La page de Laylâ',
        dire('fenetre', { ar: 'مَا هَذَا ؟ هَذَا بَيْتٌ', tr: 'mâ hâdhâ ? hâdhâ baytun', from: 1 }, [0], 'Ceci est une maison. La fenêtre est ouverte.'),
        dire('pere', { ar: 'أَبِي وَأُمِّي فِي الْبَيْتِ', tr: 'abî wa-ummî fî l-bayti' }, { ar: 'بَيْتُكَ، بَيْتُكِ، بَيْتُهُ، بَيْتُهَا', tr: 'baytuka, baytuki, baytuhu, baytuhâ', from: 3 }, 'Mon père et ma mère sont à la maison. Sa maison à elle.'),
        dire('mosquee', [2], [3], 'La mosquée est belle. J’aime la mosquée.'),
        dire('porte', { ar: 'الْبَابُ مَفْتُوحٌ', tr: 'al-bâbu maftûḥun' }, { ar: 'تَفَضَّلْ', tr: 'tafaḍḍal' }, 'La porte est ouverte. Je t’en prie, entre.'),
      ),
    ),
  ],
  words: [
    { place: 'La maison', items: [W.maison, W.porte, W.fenetre, W.cle, W.jardin] },
    { place: 'Dehors', items: [W.aeroport, W.mosquee, W.voiture] },
    { place: 'Eux', items: [W.pere, W.mere, W.grandpere, W.famille, W.mouchoir] },
  ],
  small: [petit({ ar: 'أَحَد', tr: 'aḥad' }, 'quelqu’un'), petit({ ar: 'أُحِبُّ', tr: 'uḥibbu' }, 'j’aime'), petit({ ar: 'مَفْتُوح', tr: 'maftûḥ' }, 'ouvert'), petit({ ar: 'مُغْلَق', tr: 'mughlaq' }, 'fermé'), petit({ ar: 'أَمَامَ', tr: 'amâma' }, 'devant'), petit({ ar: 'خَلْفَ', tr: 'khalfa' }, 'derrière'), petit({ ar: 'نَبِيّ', tr: 'nabiyy' }, 'un prophète'), petit({ ar: 'أُسْتَاذ', tr: 'ustâdh' }, 'un professeur')],
  keep: [
    '*Mâ fîhi aḥadun*, il n’y a personne.',
    '*Al-bâbu*, celui dont on parle ; *al-bâba*, celui qu’on ouvre ; *al-bâbi*, après un petit mot.',
    '*Uḥibbu*, j’aime, puis un nom en *-a*.',
    '*Baytî, ummî, abî* : la maison est pleine.',
  ],
  writing: {
    copy: [[0], [2], [3]],
    tip: 'Regarde الْمَسْجِدُ et الْمَسْجِدَ : seul le petit signe du dernier د change. Un trait au-dessus ou une petite boucle, et la phrase dit autre chose.',
    dictation: [
      ecrit([2], 'La mosquée est belle.'),
      ecrit([3], 'J’aime la mosquée.'),
      ecrit([0], 'La fenêtre est ouverte.'),
      ecrit([4], 'Ouvre la porte.'),
      ecrit([1], 'Il n’y a personne.'),
    ],
  },
  challenge: [
    r('« J’aime la mosquée. »', [c([2]), c([3])], 1, '*uḥibbu l-masjida*, avec « a ».', { image: 'mosquee' }),
    r('Écoute. Combien de gens ?', [fr('personne', { ar: 'مَا فِيهِ أَحَدٌ', tr: 'mâ fîhi aḥadun' }), fr('un seul', { ar: 'وَاحِد', tr: 'wâḥid' })], 0, '*mâ fîhi aḥadun*.', { say: [1] }),
    r('Écoute. Où sont-ils ?', [W.maison, W.aeroport], 0, '*fî l-bayti*, à la maison.', { say: { ar: 'أَبِي وَأُمِّي فِي الْبَيْتِ', tr: 'abî wa-ummî fî l-bayti' } }),
    r('Ta sœur est derrière la porte, avec la clé. Que dis-tu ?', [c([4]), c([1])], 0, '*iftaḥi l-bâba !*', { image: 'cle' }),
    r('Le contraire de *maftûḥ* ?', [c({ ar: 'مُغْلَق', tr: 'mughlaq' }), c({ ar: 'مَكْسُور', tr: 'maksûr' })], 0, '*mughlaq*, fermé.', { image: 'porte' }),
    r('« Sa maison », à elle :', [c({ ar: 'بَيْتُكَ، بَيْتُكِ، بَيْتُهُ، بَيْتُهَا', tr: 'baytuka, baytuki, baytuhu, baytuhâ', from: 3 }), c({ ar: 'بَيْتُكَ، بَيْتُكِ، بَيْتُهُ، بَيْتُهَا', tr: 'baytuka, baytuki, baytuhu, baytuhâ', from: 0 })], 0, '*baytuhâ*.', { image: 'maison' }),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Une source qui coule',
    before: 'Dans le verset du chapitre 26, on parlait des lits du Paradis. Juste avant, le Coran nomme autre chose qu’on y trouve. *ʿAyn*, tu connais ce mot : l’œil. C’est aussi la source, l’œil de l’eau.',
    ar: 'فِيهَا عَيْنٌ جَارِيَةٌ',
    tr: 'fîhâ ʿaynun jâriyatun',
    fr: 'On y trouvera une source qui coule.',
    source: 'Coran, sourate al-Ghâshiya (88), verset 12',
    recited: '088-012',
    after: '*ʿAynun* n’a pas de ة, et pourtant *jâriyatun* en a un : *ʿayn* est féminin, comme *yad*, la main. Le récitant s’arrête : on entend *jâriyah*.',
  },
  next: 'Au petit déjeuner, Papa pose sa tasse. « Racontez-moi tout. Depuis le début. » Laylâ ouvre la bouche pour dire « elle est partie », et s’aperçoit qu’elle ne sait dire que « il est parti ». Vingt-sept chapitres, et pas une seule fille n’est encore allée nulle part.',
  grammar: [
    {
      title: 'La page de Laylâ',
      level: 2,
      blocks: [
        { type: 'p', text: 'Lis chaque ligne à voix haute, sans regarder la colonne de droite. Puis relis tout d’un trait.' },
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['هَذَا بَيْتِي (hâdhâ baytî)', 'Voici ma maison.'],
            ['الْبَيْتُ كَبِيرٌ (al-baytu kabîrun)', 'La maison est grande.'],
            ['النَّافِذَةُ مَفْتُوحَةٌ (an-nâfidhatu maftûḥatun)', 'La fenêtre est ouverte.'],
            ['الْمَسْجِدُ جَمِيلٌ (al-masjidu jamîlun)', 'La mosquée est belle.'],
            ['أَبِي وَأُمِّي فِي الْبَيْتِ (abî wa-ummî fî l-bayti)', 'Mon père et ma mère sont à la maison.'],
            ['أُحِبُّ الْمَسْجِدَ (uḥibbu l-masjida)', 'J’aime la mosquée.'],
          ],
        },
      ],
    },
    {
      title: 'Les trois fins',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['Fin', 'Quand ?', 'Exemple'],
          rows: [
            ['-u', 'celui dont on parle, celui qui agit', 'الْبَابُ مَفْتُوحٌ (al-bâbu maftûḥun)'],
            ['-a', 'celui qui reçoit l’action', 'اِفْتَحِ الْبَابَ (iftaḥi l-bâba)'],
            ['-i', 'après fî, min, ilâ… ou « de »', 'مِنَ الْبَابِ (mina l-bâbi)'],
          ],
        },
      ],
    },
  ],
  terms: [
    { ar: 'الرَّفْعُ', tr: 'ar-rafʿ', fr: 'la fin en -u' },
    { ar: 'النَّصْبُ', tr: 'an-naṣb', fr: 'la fin en -a' },
    { ar: 'الْجَرُّ', tr: 'al-jarr', fr: 'la fin en -i' },
  ],
} satisfies Story
