/** Chapitre 38, « Dans quelle école ? » : *ayyu*, « quel », et un jeu à la radio en direct. Les numéros sont ceux de `courses/…/38.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { L, PAPA, VOISIN, Y, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Yûsuf',
  cover: {
    decor: 'radio38',
    text: [
      'Le studio est grand comme un placard. Il y a une lampe rouge, trois micros et un verre d’eau que personne n’ose toucher. La famille est tassée derrière la table. Papa transpire. De l’autre côté de la vitre, on leur fait signe : cinq, quatre, trois…',
      'Dans un jeu, toutes les questions commencent pareil : *quel* pays, *quelle* école, *quelle* rue ? En arabe, ce mot-là est *ayyu*. Il est tout petit. Il a fait trembler Yûsuf pendant vingt minutes.',
    ],
    people: [
      { who: 'yusuf', text: 'a la main sur le bouton.' },
      { who: 'marwan', text: 'n’a rien fait. Il le répète.' },
      { who: 'jaddi', text: 'sait. Mais il laisse chercher.' },
    ],
    goals: ['demander « quel ? » : *ayyu*', 'dire « nous sommes allés » : *dhahabnâ*', 'dire qu’il n’y a pas : *mâ fîhi*'],
  },
  scenes: [
    scene(
      'En direct',
      'micro38',
      [
        'La lampe s’allume. Le présentateur a une voix énorme et une toute petite moustache.',
        VOISIN([3], 'Dans quelle école es-tu ?'),
        'Yûsuf sait. Il y va tous les matins depuis huit mois. Il ouvre la bouche. Rien. Le nom de l’école est parti se cacher derrière le verre d’eau.',
        '— Prends ton temps, dit le présentateur. Nous avons… quatre secondes.',
        'Laylâ lui donne un coup de genou. Le nom revient d’un bloc. Applaudissements : c’est un bouton sur la console, mais ça fait plaisir quand même.',
        '— Question suivante !',
      ],
      choix(
        'Quel ?',
        'Le mot des jeux et des formulaires.',
        r('« Quel, lequel » ?', [c({ ar: 'أَيُّ', tr: 'ayyu' }), c({ ar: 'أَيْنَ', tr: 'ayna' })], 0, '*ayyu*, quel. *Ayna*, où.'),
        r('Que veut savoir le présentateur ?', [fr('l’école', { ar: 'مَدْرَسَة', tr: 'madrasa' }), fr('le quartier', { ar: 'حَيّ', tr: 'ḥayy' })], 0, '*fî ayyi madrasatin*, dans quelle école.', { say: [3] }),
        r('Après *fî*, *ayyu* devient…', [c([3]), fr('ayyu, pareil', { ar: 'أَيُّ', tr: 'ayyu' })], 0, '*fî ayyi* : après un petit mot comme *fî*, « u » devient « i ».'),
      ),
      note(
        'Dans quelle école ?',
        [f([3], 'Dans quelle école es-tu ?', 'فِي أَيِّ | fî ayyi | dans quelle', 'مَدْرَسَةٍ | madrasatin | école', 'أَنْتَ | anta | (es-)tu')],
        ['*Ayyu* se colle au nom comme le premier mot d’un couple : le nom qui suit finit par *-in* : *ayyu baladin ?*, quel pays ?', 'Il suit les voyelles : *ayyu*, *ayya*, *ayyi*, selon sa place.'],
      ),
    ),
    scene(
      'Où êtes-vous allés ?',
      'sac38',
      [
        '— Question pour toute l’équipe ! Hier, à dix-sept heures, on vous a vus courir. Où ?',
        VOISIN([4, 0], 'Où êtes-vous allés ?'),
        'La famille se regarde. Ils avaient oublié d’acheter des mouchoirs. Pour cinq nez.',
        PAPA([4, 1], 'Nous sommes allés au marché.'),
        '— Bonne réponse ! Et comment le savais-je ?',
        'Silence. Le présentateur sort de sous la table un paquet de mouchoirs. Rose.',
        '— Vous l’avez laissé tomber devant ma porte.',
      ],
      choix(
        'Vous et nous',
        '-tum, -nâ',
        r('« Nous sommes allés » ?', [c([4, 1]), c([4, 0])], 0, '*dhahabnâ*, avec un long « nâ ».', { image: 'marche' }),
        r('Où sont-ils allés ?', [W.marche, W.ecole], 0, '*ilâ s-sûqi*, au marché.', { say: [4, 1] }),
        r('*Dhahabnâ* et *dhahabna*. Qui est « nous » ?', [fr('le long', [4, 1]), fr('le court', { ar: 'ذَهَبُوا / ذَهَبْنَ', tr: 'dhahabû / dhahabna', from: 1 })], 0, 'Long, c’est « nous ». Court, c’est « elles ». Une seule voyelle les sépare.'),
      ),
      note(
        'Vous, nous',
        [f([4], 'Où êtes-vous allés ? Nous sommes allés au marché.', 'أَيْنَ ذَهَبْتُمْ | ayna dhahabtum | où êtes-vous allés', 'ذَهَبْنَا | dhahabnâ | nous sommes allés', 'إِلَى السُّوقِ | ilâ s-sûqi | au marché')],
        ['*-tum*, vous ; *-nâ*, nous. Ce *-nâ* est le même que dans *baytunâ*. Il est à l’aise partout.'],
      ),
    ),
    scene(
      'Combien de métiers ?',
      'question38',
      [
        '— Et maintenant, dit la moustache, présentez vos supporters !',
        'De l’autre côté de la vitre, tout l’immeuble est venu. ʿÂʾisha en blouse, Papa le remplaçant à la main levée, l’ingénieur Khâlid et ses plans, Umm Karîm et une assiette.',
        VOISIN([2], 'Certains d’entre nous sont médecins et d’autres ingénieurs.'),
        'C’est l’ingénieur qui a crié ça à travers la vitre. On n’a rien entendu, on l’a lu sur ses lèvres.',
        '— Et vous avez un jardin, dans cet immeuble formidable ?',
        L([1], 'Non, il n’y a pas de jardin.'),
        '— Mais il y a un arbre, ajoute-t-elle. Dans un seau.',
      ],
      choix(
        'L’immeuble',
        'Qui, et quoi ?',
        r('Que n’y a-t-il pas ?', [W.jardin, W.porte], 0, '*mâ fîhi ḥadîqatun*, il n’y a pas de jardin.', { say: [1] }),
        r('*Baʿḍunâ*, c’est…', [fr('certains d’entre nous', { ar: 'نَحْنُ', tr: 'naḥnu' }), fr('certaines d’entre elles', { ar: 'هُنَّ', tr: 'hunna' })], 0, '*baʿḍ-u-nâ*. Avec *-hum*, d’entre eux ; avec *-hunna*, d’entre elles.', { say: [2] }),
        r('Quels métiers entends-tu ?', [fr('médecins, ingénieurs', { ar: 'مُهَنْدِس، مُهَنْدِسُونَ', tr: 'muhandis, pl. muhandisûn' }), fr('commerçants, paysans', { ar: 'فَلَّاح، فَلَّاحُونَ', tr: 'fallâḥ, pl. fallâḥûn' })], 0, '*aṭibbâʾu* et *muhandisûna*.', { say: [2] }),
      ),
      note(
        'Il n’y a pas',
        [f([1], 'Non, il n’y a pas de jardin.', 'لَا | lâ | non', 'مَا فِيهِ | mâ fîhi | il n’y a pas dedans', 'حَدِيقَةٌ | ḥadîqatun | un jardin')],
        ['*Fîhi*, dans lui, dedans. *Mâ* devant, et tout disparaît : *mâ fîhi aḥadun*, il n’y a personne.'],
        { words: [{ say: { ar: 'سُؤَال، أَسْئِلَة', tr: 'suʾâl, pl. asʾila' }, fr: 'une question, des questions' }, { say: { ar: 'شَارِع', tr: 'shâriʿ' }, fr: 'une rue' }, { say: { ar: 'حَدِيقَة', tr: 'ḥadîqa' }, fr: 'un jardin' }] },
      ),
    ),
    scene(
      'La dernière question',
      'silence38',
      [
        'La lampe rouge clignote. Dernière question. Celle qui compte triple. Le présentateur baisse la voix.',
        '— Trouvez une phrase. Deux mots. Tout l’immeuble peut la dire ensemble.',
        'Yûsuf regarde les autres. *Notre maison est grande ?* Trois mots. Papa compte sur ses doigts. Maman ferme les yeux. Le chronomètre fait un bruit de goutte.',
        'Jaddî sourit dans sa barbe. Il ne souffle pas. Il lève seulement un doigt vers le plafond.',
        Y([0], 'Notre Seigneur est Allah.'),
        'Il l’a dit tout doucement. Derrière la vitre, les lèvres ont bougé en même temps que les siennes.',
        'Le présentateur n’appuie pas sur le bouton des applaudissements. Il pose la main dessus, et la laisse là.',
      ],
      choix(
        'Deux mots',
        'Écoute-les séparément.',
        r('« Notre Seigneur » ?', [c([0]), c({ ar: 'أُمِّي', tr: 'ummî' })], 0, '*rabbunâ* : *rabb*, Seigneur, et *-nâ*.', { say: [0] }),
        r('Combien de mots dans cette phrase ?', [fr('deux', { ar: 'مُثَنًّى', tr: 'muthannâ' }), fr('quatre', { ar: 'جَمْع', tr: 'jamʿ' })], 0, '*Rabbunâ*, *Allâh*. Pas de « est » : l’arabe n’en a pas besoin.', { say: [0] }),
        r('Une question se dit…', [c({ ar: 'سُؤَال، أَسْئِلَة', tr: 'suʾâl, pl. asʾila', from: 0 }), c({ ar: 'دِين، أَدْيَان', tr: 'dîn, pl. adyân', from: 0 })], 0, '*suʾâl*. *Dîn*, c’est la religion.'),
      ),
      note(
        'Rabbunâ',
        [f([0], 'Notre Seigneur est Allah.', 'رَبُّنَا | rabbunâ | notre Seigneur (est)', 'اللهُ | Llâh | Allah')],
        ['Dans le Coran, beaucoup d’invocations commencent par *rabbanâ*, « ô notre Seigneur ». Le même mot, avec un « a » : on appelle.'],
      ),
    ),
    scene(
      'Le gros lot',
      'lot38',
      [
        'Ils ont gagné. Le gros lot est derrière un rideau. Roulement de tambour (un bouton). Le rideau s’ouvre.',
        'C’est un poste de radio. Tout neuf. Énorme. Il ne marche pas.',
        '— C’est embêtant, dit le présentateur, rouge. Il marchait ce matin.',
        'Tout le monde se tourne vers Marwân. Il a déjà sorti son petit tournevis. Il pose l’oreille contre le bois, il écoute, il sourit.',
        '— Je n’ai rien fait, dit-il. Mais j’avoue que j’espérais.',
      ],
      oral(
        'À toi le micro',
        dire('ecole', [3], { ar: 'مَدْرَسَتِي قَرِيبَةٌ مِنَ الْمَطَارِ', tr: 'madrasatî qarîbatun mina l-maṭâri' }, 'Dans quelle école es-tu ? Mon école est proche de l’aéroport.'),
        dire('marche', [4, 0], [4, 1], 'Où êtes-vous allés ? Nous sommes allés au marché.'),
        dire('jardin', { ar: 'أَهَذَا بَيْتٌ ؟ نَعَمْ، هَذَا بَيْتٌ', tr: 'a-hâdhâ baytun ? naʿam, hâdhâ baytun', from: 0 }, [1], 'Y a-t-il un jardin ? Non, il n’y a pas de jardin.'),
      ),
    ),
  ],
  words: [
    { place: 'En ville', items: [W.ecole, W.marche, W.jardin, W.arbre] },
    { place: 'Les supporters', items: [W.medecin, W.ingenieur, W.famille] },
    { place: 'Dans le studio', items: [W.porte, W.verre, W.montre] },
  ],
  small: [petit({ ar: 'أَيُّ', tr: 'ayyu' }, 'quel, lequel'), petit({ ar: 'أَمَامَ', tr: 'amâma' }, 'devant'), petit({ ar: 'خَلْفَ', tr: 'khalfa' }, 'derrière'), petit({ ar: 'مَحْكَمَة', tr: 'maḥkama' }, 'un tribunal'), petit({ ar: 'حَفِيد، حَفَدَة', tr: 'ḥafîd, pl. ḥafada' }, 'un petit-fils, des petits-fils'), petit({ ar: 'بَلَد، بِلَاد', tr: 'balad, pl. bilâd' }, 'un pays, des pays'), petit({ ar: 'قِبْلَة', tr: 'qibla' }, 'la direction de la prière')],
  keep: [
    '*Fî ayyi madrasatin ?*, dans quelle école ?',
    '*Dhahabtum*, vous êtes allés ; *dhahabnâ*, nous sommes allés.',
    '*Mâ fîhi ḥadîqatun*, il n’y a pas de jardin.',
    '*Dhahabnâ*, nous ; *dhahabna*, elles. Écoute la longueur.',
  ],
  writing: {
    copy: [[0], [3], [1]],
    tip: 'أَيُّ : un alif, un ي avec *chadda*. Appuie dessus : *ay-yu*. Un seul « y » mou, et tu demandes « hein ? ».',
    dictation: [
      ecrit([0], 'Notre Seigneur est Allah.'),
      ecrit([3], 'Dans quelle école es-tu ?'),
      ecrit([1], 'Non, il n’y a pas de jardin.'),
      ecrit([4, 0], 'Où êtes-vous allés ?'),
      ecrit([4, 1], 'Nous sommes allés au marché.'),
    ],
  },
  challenge: [
    r('Tu veux savoir dans quelle école il va.', [c([3]), c([4, 0])], 0, '*fî ayyi madrasatin anta ?*', { image: 'ecole' }),
    r('Écoute. Qui y est allé ?', [fr('nous', { ar: 'نَحْنُ', tr: 'naḥnu' }), fr('elles', { ar: 'هُنَّ', tr: 'hunna' })], 0, '*dhahabnâ*, nous : le « nâ » est long.', { say: [4, 1] }),
    r('Écoute. Y a-t-il un jardin ?', [fr('oui', { ar: 'نَعَمْ', tr: 'naʿam' }), fr('non', { ar: 'لَا', tr: 'lâ' })], 1, '*mâ fîhi*, il n’y en a pas.', { say: [1] }),
    r('« Des questions » ?', [c({ ar: 'سُؤَال، أَسْئِلَة', tr: 'suʾâl, pl. asʾila', from: 1 }), c({ ar: 'بَلَد، بِلَاد', tr: 'balad, pl. bilâd', from: 1 })], 0, '*asʾila*. *Bilâd*, ce sont des pays.'),
    r('« Certains d’entre nous sont médecins… »', [c([2]), c({ ar: 'بَعْضُهُنَّ فِي الْمَدْرَسَةِ الْمُتَوَسِّطَةِ', tr: 'baʿḍuhunna fî l-madrasati l-mutawassiṭati' })], 0, '*baʿḍunâ aṭibbâʾu*.', { image: 'medecin' }),
    r('« Notre Seigneur est Allah. »', [c([0]), c({ ar: 'نَحْنُ مُسْلِمُونَ', tr: 'naḥnu muslimûna' })], 0, '*rabbunâ Llâh*.'),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Quelle parole ?',
    before: 'Le petit mot *ayyi*, le voici dans le dernier verset d’une sourate. Une question qui reste ouverte, comme une porte.',
    ar: 'فَبِأَيِّ حَدِيثٍ بَعْدَهُ يُؤْمِنُونَ',
    tr: 'fa-bi-ayyi ḥadîthin baʿdahu yuʾminûna',
    fr: 'Après cela, en quelle parole croiront-ils donc ?',
    source: 'Coran, sourate al-Mursalât (77), verset 50',
    recited: '077-050',
    after: '*Bi-ayyi ḥadîthin*, « en quelle parole » : après *bi-*, on dit *ayyi*, et le nom finit par *-in*. *Baʿdahu*, après cela. *Yuʾminûna*, ils croient. Le récitant s’arrête : on entend *yuʾminûn*.',
  },
  next: 'Le lendemain, Maman annonce qu’elle va à un rendez-vous, à quatre heures, sans dire lequel. À quatre heures et quart, Laylâ passe devant une porte, au deuxième étage. Derrière, il y a douze voix de femmes. L’une d’elles est celle de Maman. Et elle parle français.',
  grammar: [
    {
      title: 'Ayyu change de voyelle',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['En arabe', 'En français'],
          rows: [
            ['أَيُّ طَالِبٍ خَرَجَ ؟ (ayyu ṭâlibin kharaja ?)', 'Quel étudiant est sorti ?'],
            ['فِي أَيِّ مَدْرَسَةٍ أَنْتَ ؟ (fî ayyi madrasatin anta ?)', 'Dans quelle école es-tu ?'],
            ['مِنْ أَيِّ بَلَدٍ أَنْتَ ؟ (min ayyi baladin anta ?)', 'De quel pays es-tu ?'],
          ],
        },
      ],
    },
  ],
  terms: [{ ar: 'اسْم اسْتِفْهَام', tr: 'ism istifhâm', fr: 'un mot qui interroge' }],
} satisfies Story
