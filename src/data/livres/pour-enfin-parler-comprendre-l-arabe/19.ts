/** Chapitre 19, « Studieux ou paresseux ? » : les 8 exemples du cours, un réveil manqué et un secret de boulanger. Les numéros sont ceux de `courses/…/19.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { I, JADDI, L, SAID, Y, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Yûsuf',
  cover: {
    decor: 'reveil19',
    text: [
      'Neuf heures. Le soleil est haut, les oreillers sont froids, et Yûsuf dort encore, la joue sur son cahier de vocabulaire. Le mot *mujtahid* s’est imprimé sur son front, à l’envers.',
      'Ce matin, tu apprends les mots qui disent dans quel état on se trouve : affamé, assoiffé, en colère, plein à ras bord. Ils ont tous la même musique : *-ân*. Et ils ont tous le même caprice : ils refusent le *tanwîn*.',
    ],
    people: [
      { who: 'yusuf', text: 'court en pantoufles.' },
      { who: 'layla', text: 'suit une trace de poudre blanche.' },
      { who: 'ibrahim', text: 'a soif. Non, faim. Non, soif.' },
    ],
    goals: ['dire comment tu te sens : *anâ ʿaṭshânu*', 'demander pourquoi : *li-mâdhâ… ?*', 'reconnaître les mots en *-ân*, sans *tanwîn*'],
  },
  scenes: [
    scene(
      'En pantoufles',
      'classe19',
      [
        'Yûsuf traverse le quartier en quatre minutes, un record. Il pousse la porte de la classe sur la pointe des pieds. Trop tard. Le maître est debout, tout raide, la mâchoire serrée.',
        '— Aïe, murmure Yûsuf en se glissant près d’Ibrâhîm.',
        I([6], 'Pourquoi l’enseignant est-il en colère aujourd’hui ?'),
        '— C’est toi qui me le demandes ? souffle Yûsuf. C’est à cause de moi !',
        '— Non. Il ne sait même pas que tu es en retard. Il a dit : « Ah, Yûsuf, tu es déjà là. »',
        'Yûsuf regarde l’horloge, puis le maître, puis ses pantoufles. Il ne comprend plus rien. Le maître ouvre la main. Dedans, il y a la réponse.',
      ],
      choix(
        'Pourquoi ?',
        'Le maître est fâché, mais pas contre toi.',
        r('Quel mot veut dire « en colère » ?', [c({ ar: 'غَضْبَانُ', tr: 'ghaḍbân' }), c({ ar: 'كَسْلَان', tr: 'kaslân' })], 0, '*ghaḍbân*. *Kaslân*, c’est « paresseux ».', { image: 'colere' }),
        r('Qui est en colère ?', [W.professeur, W.garcon], 0, '*al-mudarrisu ghaḍbânu*, l’enseignant est en colère.', { say: [6] }),
        r('Quel mot demande la raison ?', [c({ ar: 'لِمَاذَا', tr: 'li-mâdhâ' }), c({ ar: 'أَيْنَ', tr: 'ayna' })], 0, '*li-mâdhâ*, pourquoi. *Ayna*, c’est « où ».'),
      ),
      note(
        'Pourquoi ?',
        [f([6], 'Pourquoi l’enseignant est-il en colère aujourd’hui ?', 'لِمَاذَا | li-mâdhâ | pourquoi', 'الْمُدَرِّسُ | l-mudarrisu | l’enseignant (est)', 'غَضْبَانُ | ghaḍbânu | en colère', 'الْيَوْمَ | l-yawma | aujourd’hui')],
        [
          '*Li-mâdhâ*, c’est *li-*, « pour », et *mâdhâ*, « quoi » : pour quoi ?',
          '*Yawm*, un jour. *Al-yawma*, « ce jour », donc aujourd’hui.',
          '*Ghaḍbânu* finit par « u », pas par « un ». Retiens cette fin, elle revient trois fois avant ce soir.',
        ],
      ),
    ),
    scene(
      'Une perte tragique',
      'stylo19',
      [
        'Dans la main du maître, il y a deux moitiés de stylo.',
        SAID([3], 'C’est un stylo cassé.'),
        '— Vingt-deux ans, dit-il. J’ai corrigé onze mille cahiers avec lui.',
        'Un silence. Khadîja, la camarade chinoise, se lève. Elle sort de sa trousse un ruban, une goutte de colle, et une patience infinie. En trois minutes, le stylo a un pansement.',
        L([0], 'Khadîja est une étudiante studieuse.'),
        'Le maître essaie une ligne. Le stylo écrit. Un peu en zigzag, mais il écrit.',
        '— Et tu as appris l’arabe en combien de temps, Khadîja ?',
        '— Oh, dit-elle, vous savez, après le chinois…',
        Y([1], 'L’arabe est une langue facile.'),
        '— C’est exactement ce que j’allais dire, répond Khadîja.',
      ],
      choix(
        'La trousse de Khadîja',
        'Répare les phrases.',
        r('Qu’est-ce qui est cassé ?', [W.stylo, W.reveil], 0, '*qalamun maksûrun*, un stylo cassé.', { say: [3] }),
        r('Quel mot veut dire « facile » ?', [c({ ar: 'الْعَرَبِيَّةُ لُغَةٌ سَهْلَةٌ', tr: 'al-ʿarabiyyatu lughatun sahlatun' }), c({ ar: 'الْقَاهِرَةُ مَدِينَةٌ قَدِيمَةٌ', tr: 'al-Qâhiratu madînatun qadîmatun' })], 0, '*lughatun sahlatun*, une langue facile.', { image: 'langue' }),
        r('Tu parles de Khadîja. Quel mot choisis-tu ?', [c({ ar: 'مُجْتَهِد', tr: 'mujtahid' }), c({ ar: 'مُجْتَهِدَةٌ', tr: 'mujtahidatun' })], 1, '*ṭâlibatun mujtahidatun*, avec ة.', { image: 'fille' }),
      ),
      note(
        'Un stylo cassé, le stylo est cassé',
        [
          f([3], 'C’est un stylo cassé.', 'هَذَا | hâdhâ | ceci (est)', 'قَلَمٌ | qalamun | un stylo', 'مَكْسُورٌ | maksûrun | cassé'),
          f([1], 'L’arabe est une langue facile.', 'الْعَرَبِيَّةُ | al-ʿarabiyyatu | l’arabe (est)', 'لُغَةٌ | lughatun | une langue', 'سَهْلَةٌ | sahlatun | facile'),
        ],
        ['Tu connaissais *al-qalamu maksûrun*, « le stylo est cassé ». Sans *al-*, les deux mots se collent : *qalamun maksûrun*, « un stylo cassé ».', '*Sahl*, facile. *Ṣaʿb*, difficile.'],
        { words: [{ say: { ar: 'صَعْبٌ', tr: 'ṣaʿb' }, fr: 'difficile' }, { say: { ar: 'مَكْسُور', tr: 'maksûr' }, fr: 'cassé' }] },
      ),
    ),
    scene(
      'À ras bord',
      'recre19',
      [
        'À la récréation, Yûsuf s’écroule sur le banc. Il n’a pas pris de petit déjeuner, et il a couru deux kilomètres. Laylâ lui tend un morceau de pain.',
        L([5, 0], 'As-tu faim ?'),
        Y([5, 1, 2], 'Non, j’ai soif.'),
        'Ibrâhîm part chercher de l’eau. Il revient très lentement, les deux mains autour du verre, la langue entre les dents.',
        I([7], 'Le verre est plein.'),
        'Il l’était. Il ne l’est plus tout à fait : une bonne moitié est maintenant dans la pantoufle de Yûsuf.',
        'Laylâ, elle, ne regarde ni le verre ni la pantoufle. Elle regarde le sable de la cour. Une fine trace blanche part du portail, et elle va tout droit jusqu’au banc où dort Maḥmûd.',
      ],
      choix(
        'Faim ou soif ?',
        'Écoute bien, les mots se ressemblent.',
        r('Yûsuf veut-il manger ou boire ?', [W.pain, W.eau], 1, '*anâ ʿaṭshânu*, j’ai soif.', { say: [5, 1, 2] }),
        r('Quelle question demande « as-tu faim ? »', [c([5, 0]), c([6])], 0, '*a-anta jawʿânu ?*', { image: 'pain' }),
        r('Que dit Ibrâhîm du verre ?', [fr('il est plein', { ar: 'مَلْآنُ', tr: 'malʾân' }), fr('il est cassé', { ar: 'مَكْسُور', tr: 'maksûr' })], 0, '*malʾânu*, plein.', { say: [7] }),
      ),
      note(
        'La famille en -ân',
        [
          f([5, 0], 'As-tu faim ?', 'أَ | a- | est-ce que', 'أَنْتَ | anta | tu (es)', 'جَوْعَانُ | jawʿânu | affamé'),
          f([7], 'Le verre est plein.', 'الْكُوبُ | al-kûbu | le verre (est)', 'مَلْآنُ | malʾânu | plein'),
        ],
        [
          'En français, on a faim, on a soif. En arabe, on est affamé, on est assoiffé.',
          'Tous ces mots finissent par *-ânu* et refusent le *tanwîn* : *jawʿânu*, *ʿaṭshânu*, *ghaḍbânu*, *malʾânu*, *kaslânu*.',
        ],
        { words: [{ say: { ar: 'جَوْعَان', tr: 'jawʿân' }, fr: 'affamé' }, { say: { ar: 'عَطْشَانُ', tr: 'ʿaṭshân' }, fr: 'assoiffé' }, { say: { ar: 'مَلْآنُ', tr: 'malʾân' }, fr: 'plein' }] },
      ),
    ),
    scene(
      'La trace blanche',
      'four19',
      [
        'Après l’école, ils suivent la poudre. Elle tourne à gauche, longe la mosquée, et passe sous une porte basse. Il fait très chaud derrière. Et ça sent… ça sent merveilleusement bon.',
        'C’est une boulangerie. Maḥmûd enfourne des pains plus grands qu’Ibrâhîm. Son père est assis à côté, le bras dans une écharpe.',
        '— Il s’est blessé, explique Maḥmûd. Alors je me lève à trois heures. À sept heures, le quartier a son pain, et moi j’ai école.',
        'Personne ne dit rien. Yûsuf pense à la phrase du tableau, et il a un peu honte pour elle.',
        'Le petit Fayṣal, qui achetait du pain avec son père, s’est endormi contre un sac de farine, tout blanc, la bouche ouverte.',
        I([4], 'Fayṣal est un étudiant paresseux.'),
        'Maḥmûd éclate de rire. C’est la première fois qu’ils le voient vraiment réveillé.',
      ],
      choix(
        'Devant le four',
        'Fais attention, c’est chaud.',
        r('Qui dort contre un sac ?', [fr('Fayṣal', { ar: 'مَا اسْمُكَ؟ اسْمِي فَيْصَلٌ', tr: 'mâ smuka ? ismî Fayṣalun', from: 1 }), fr('Khadîja', { ar: 'خَدِيجَةُ', tr: 'khadîjatu' })], 0, '*Fayṣalun*.', { say: [4] }),
        r('*Ṭâlibun… ?* Comment finit « paresseux » ?', [c({ ar: 'كَسْلَان', tr: 'kaslân' }), c({ ar: 'مُجْتَهِد', tr: 'mujtahid' })], 0, '*kaslânu*, sans *tanwîn*, à côté de *ṭâlibun* qui en a un.'),
        r('Que sort Maḥmûd du four ?', [W.pain, W.eau, W.stylo], 0, '*khubzun*, du pain.', { say: W.pain.say }),
      ),
      note(
        'Deux voisins qui ne finissent pas pareil',
        [f([4], 'Fayṣal est un étudiant paresseux.', 'فَيْصَلٌ | Fayṣalun | Fayṣal (est)', 'طَالِبٌ | ṭâlibun | un étudiant', 'كَسْلَانُ | kaslânu | paresseux')],
        [
          'Le compagnon copie la fin du nom : « u » avec « u ». Mais *kaslân* ne prend pas de *tanwîn*. On entend donc *ṭâlib-un kaslân-u*.',
          'Ce n’est pas une faute d’accord. C’est son caractère.',
        ],
      ),
    ),
    scene(
      'Le mot qui manquait',
      'mot19',
      [
        'Le lendemain, une nouvelle carte de Jaddî est arrivée : une pyramide, un chameau, et lui, minuscule, entre les deux.',
        JADDI([2], 'Le Caire est une ville ancienne.'),
        '« Plus ancienne que moi, ajoute-t-il. Ça fait du bien. »',
        'En classe, Yûsuf va d’abord au bulletin de Maḥmûd. Il barre *kaslânu*. Il écrit *mujtahidun*, et il souligne deux fois. Le maître hoche la tête et pousse la table neuve près de la fenêtre. Maḥmûd s’y assoit. Avec l’air frais, il ne dort plus. Presque plus.',
        '— Et toi, Yûsuf ? Ton blanc ?',
        'Yûsuf réfléchit. *Mujtahidun* ? Pas encore. *Kaslânu* ? Plus maintenant. Il prend le stylo au pansement et il écrit, en zigzag : *ṭâlibun jadîdun*. Un nouvel élève.',
        'Le maître relit le mot. Il range le bulletin dans son tiroir, celui qui ferme à clé.',
      ],
      oral(
        'Le bulletin de tout le monde',
        dire('stylo', { ar: 'مَا هَذَا ؟ هَذَا بَيْتٌ', tr: 'mâ hâdhâ ? hâdhâ baytun', from: 0 }, [3], 'Qu’est-ce que c’est ? C’est un stylo cassé.'),
        dire('eau', [5, 0], [5, 1, 2], 'As-tu faim ? Non, j’ai soif.'),
        dire('fille', { ar: 'مَنْ هَذِهِ ؟ هَذِهِ أُخْتُ الْمُهَنْدِسِ', tr: 'man hâdhihi ? hâdhihi ukhtu l-muhandisi', from: 0 }, [0], 'Qui est-ce ? Khadîja est une étudiante studieuse.'),
      ),
    ),
  ],
  words: [
    { place: 'En classe', items: [W.stylo, W.professeur, W.garcon, W.fille, W.langue] },
    { place: 'À la récréation', items: [W.pain, W.eau, W.verre] },
    { place: 'Autour du réveil', items: [W.reveil, W.colere, W.ville] },
  ],
  small: [petit({ ar: 'لِمَاذَا', tr: 'li-mâdhâ' }, 'pourquoi'), petit({ ar: 'الْيَوْمَ', tr: 'al-yawma' }, 'aujourd’hui'), petit({ ar: 'جَوْعَان', tr: 'jawʿân' }, 'affamé'), petit({ ar: 'عَطْشَانُ', tr: 'ʿaṭshân' }, 'assoiffé'), petit({ ar: 'غَضْبَانُ', tr: 'ghaḍbân' }, 'en colère'), petit({ ar: 'مَلْآنُ', tr: 'malʾân' }, 'plein'), petit({ ar: 'كَسْلَان', tr: 'kaslân' }, 'paresseux'), petit({ ar: 'مَكْسُور', tr: 'maksûr' }, 'cassé'), petit({ ar: 'صَعْبٌ', tr: 'ṣaʿb' }, 'difficile')],
  keep: [
    '*Li-mâdhâ* demande la raison.',
    'En arabe, on est affamé : *anâ jawʿânu*.',
    'Les mots en *-ân* finissent par *-u*, jamais par *-un*.',
    '*Qalamun maksûrun*, un stylo cassé ; *al-qalamu maksûrun*, le stylo est cassé.',
  ],
  writing: {
    copy: [[3], [1], [7]],
    tip: 'Dans مَلْآنُ, le petit trait couché sur l’alif, آ, vaut une hamza et un long « â ». On l’écrit en dernier, comme un chapeau.',
    dictation: [
      ecrit([3], 'C’est un stylo cassé.'),
      ecrit([7], 'Le verre est plein.'),
      ecrit([1], 'L’arabe est une langue facile.'),
      ecrit([0], 'Khadîja est une étudiante studieuse.'),
      ecrit([2], 'Le Caire est une ville ancienne.'),
    ],
  },
  challenge: [
    r('Tu as couru, il fait chaud. Que dis-tu ?', [c([5, 1, 2]), c([7])], 0, '*lâ, anâ ʿaṭshânu*, non, j’ai soif.', { image: 'eau' }),
    r('Lequel de ces mots refuse le *tanwîn* ?', [c({ ar: 'مُجْتَهِد', tr: 'mujtahid' }), c({ ar: 'غَضْبَانُ', tr: 'ghaḍbân' })], 1, '*ghaḍbânu*, comme tous ceux en *-ân*.'),
    r('Lis. Comment est la ville du Caire ?', [fr('ancienne', { ar: 'قَدِيم', tr: 'qadîm' }), fr('nouvelle', { ar: 'جَدِيدٌ', tr: 'jadîd' })], 0, '*madînatun qadîmatun*, une ville ancienne.', { say: [2] }),
    r('Quelle question commence par « pourquoi » ?', [c([5, 0]), c([6])], 1, '*li-mâdhâ… ?*'),
    r('Lis. Qui est studieuse ?', [fr('Khadîja', { ar: 'خَدِيجَةُ', tr: 'khadîjatu' }), fr('Laylâ', { ar: 'لَيْلَى', tr: 'laylâ' })], 0, '*Khadîjatu ṭâlibatun mujtahidatun*.', { say: [0] }),
    r('Quel est le contraire de « facile » ?', [c({ ar: 'صَعْبٌ', tr: 'ṣaʿb' }), c({ ar: 'جَمِيل', tr: 'jamîl' })], 0, '*ṣaʿb*, difficile.'),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Avec la difficulté',
    before: 'Tu as appris *sahl*, facile, et *ṣaʿb*, difficile. Le Coran emploie deux autres mots, *yusr* et *ʿusr*. Ils ne diffèrent que d’une lettre, et le verset les met côte à côte.',
    ar: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
    tr: 'fa-inna maʿa l-ʿusri yusran',
    fr: 'Certes, avec la difficulté vient une facilité.',
    source: 'Coran, sourate ash-Sharḥ (94), verset 5',
    recited: '094-005',
    after: '*Maʿa*, « avec » : pas après la difficulté, avec elle. *Al-ʿusr*, la difficulté ; *yusr*, une facilité. Le récitant s’arrête : *yusran* se termine alors par un long « â ».',
  },
  next: 'Mardi, à huit heures pile, tout le monde est assis. Même Yûsuf. La porte s’ouvre quand même. Un garçon qu’on n’a jamais vu entre, regarde la classe, s’incline poliment… et ressort par la fenêtre.',
  grammar: [
    {
      title: 'Les mots en -ân',
      level: 2,
      blocks: [
        { type: 'p', text: 'Ils disent un état qui passe. Ils ne prennent ni *tanwîn*, ni « un ».' },
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['جَوْعَانُ (jawʿânu)', 'affamé'],
            ['عَطْشَانُ (ʿaṭshânu)', 'assoiffé'],
            ['غَضْبَانُ (ghaḍbânu)', 'en colère'],
            ['كَسْلَانُ (kaslânu)', 'paresseux'],
            ['مَلْآنُ (malʾânu)', 'plein'],
          ],
        },
      ],
    },
    {
      title: 'Une nouvelle ou une description ?',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['قَلَمٌ مَكْسُورٌ (qalamun maksûrun)', 'un stylo cassé'],
            ['الْقَلَمُ مَكْسُورٌ (al-qalamu maksûrun)', 'Le stylo est cassé.'],
          ],
        },
      ],
    },
  ],
  terms: [{ ar: 'النَّعْتُ', tr: 'an-naʿt', fr: 'le mot qui décrit' }],
} satisfies Story
