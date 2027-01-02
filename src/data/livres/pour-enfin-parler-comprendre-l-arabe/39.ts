/** Chapitre 39, « Et vous, les sœurs ? » : vous au féminin, le rendez-vous secret de Maman et un examen dans deux mois. Les numéros sont ceux de `courses/…/39.json`. */
import type { Story } from '../../livres'
import { W } from './mots'
import { DAME, L, MAMAN, c, choix, dire, ecrit, f, fr, note, oral, petit, r, scene } from './outils'

export default {
  host: 'Laylâ',
  cover: {
    decor: 'secret39',
    text: [
      'Laylâ colle son oreille à la porte. Dedans, on répète en chœur : « Bon-jour. Comment al-lez-vous ? » Douze voix, et celle de Maman qui corrige, tout doucement. Laylâ pousse un peu trop. La porte s’ouvre. Elle tombe à plat ventre sur un tapis, devant douze paires de chaussures.',
      'Pour dire « vous » à un groupe de femmes, l’arabe a un mot à lui : *antunna*. Après toutes ces étiquettes, c’est la dernière de la boîte.',
    ],
    people: [
      { who: 'maman', text: 'a un secret, et de la craie sur la manche.' },
      { who: 'layla', text: 'est tombée au bon endroit.' },
      { who: 'dame', text: 'apprend vite et parle fort.' },
    ],
    goals: ['dire « vous » à des femmes : *antunna, -kunna*', 'dire « dans deux mois », « il y a trois jours »', 'demander « quand ? » : *matâ*'],
  },
  scenes: [
    scene(
      'Les sœurs du deuxième',
      'chute39',
      [
        'Laylâ relève la tête. Elle les connaît presque toutes : Umm Karîm, ʿÂʾisha, sa sœur l’infirmière, Zaynab, la dame aux quatre gendres. Elles la regardent comme on regarde un chat qui tombe d’une armoire.',
        L([0], 'Qui êtes-vous, ô sœurs ?'),
        'C’est sorti tout seul. Un silence. Puis douze éclats de rire.',
        DAME([2], 'Votre mère est mon enseignante.'),
        '— Ma mère ? Enseignante de quoi ?',
        'Au mur, une feuille : *Le français, le mardi, à quatre heures. Gâteaux bienvenus.* C’est l’écriture de Maman.',
      ],
      choix(
        'À qui parle-t-on ?',
        'La boîte est enfin complète.',
        r('Tu parles à un groupe de femmes : « vous » ?', [c({ ar: 'أَنْتُنَّ', tr: 'antunna' }), c({ ar: 'أَنْتُمْ', tr: 'antum' })], 0, '*antunna*. *Antum* est pour des hommes ou un groupe mélangé.', { image: 'fille' }),
        r('*Ummukunna*. La mère de qui ?', [fr('de vous, les filles', { ar: 'أَنْتُنَّ', tr: 'antunna' }), fr('d’elles', { ar: 'هُنَّ', tr: 'hunna' })], 0, '*-kunna*, votre ; *-hunna*, leur.', { say: [2] }),
        r('Qu’est-elle pour la dame ?', [fr('son enseignante', { ar: 'أُسْتَاذَة', tr: 'ustâdha' }), fr('sa tante', { ar: 'عَمَّة', tr: 'ʿamma' })], 0, '*ustâdhatî*, mon enseignante.', { say: [2] }),
      ),
      note(
        'Vous, les sœurs',
        [f([0], 'Qui êtes-vous, ô sœurs ?', 'مَنْ أَنْتُنَّ | man antunna | qui (êtes-)vous', 'يَا أَخَوَاتُ | yâ akhawâtu | ô sœurs')],
        ['*Antunna*, vous ; *-kunna*, votre. Elles vont par deux, comme *hunna* et *-hunna*. La *chadda* du ن est toujours là : appuie.'],
        { words: [{ say: { ar: 'أَنْتُنَّ', tr: 'antunna' }, fr: 'vous (femmes)' }, { say: { ar: 'ـكُنَّ', tr: '-kunna' }, fr: 'votre (femmes)' }, { say: { ar: 'أُسْتَاذَة', tr: 'ustâdha' }, fr: 'une enseignante' }] },
      ),
    ),
    scene(
      'Le tableau de Maman',
      'tableau39',
      [
        'Maman est debout devant une porte de placard qui sert de tableau. Laylâ ne l’a jamais vue debout devant un tableau. Elle a l’air plus grande.',
        '— Ton français contre leur arabe, explique-t-elle. J’apporte une heure, elles m’en rendent une. On n’a pas trouvé plus simple.',
        '— Depuis quand ?',
        '— Depuis la soupe à la carotte.',
        'Au premier rang, une dame lève la main. Elle veut lire sa phrase, elle s’est entraînée toute la semaine.',
        DAME([1], 'L’une d’entre elles.'),
        '— *L’une d’entre nous*, dit-elle en français, en détachant chaque mot, *a oublié ses lunettes dans le frigo.*',
        'Toutes les têtes se tournent vers Umm Karîm.',
      ],
      choix(
        'L’une d’elles',
        'Un groupe, puis une seule.',
        r('*Iḥdâhunna*, c’est…', [fr('l’une d’entre elles', [1]), fr('certaines d’entre elles', { ar: 'بَعْضُهُنَّ فِي الْمَدْرَسَةِ الْمُتَوَسِّطَةِ', tr: 'baʿḍuhunna fî l-madrasati l-mutawassiṭati' })], 0, '*iḥdâ*, une ; *-hunna*, d’elles.'),
        r('Une directrice ?', [c({ ar: 'مُدِيرَة', tr: 'mudîra' }), c({ ar: 'مُدِير', tr: 'mudîr' })], 0, '*mudîra*, avec le ة.'),
        r('« Des tantes » ?', [c({ ar: 'عَمَّة، عَمَّات', tr: 'ʿamma, pl. ʿammât', from: 1 }), c({ ar: 'عَمَّة، عَمَّات', tr: 'ʿamma, pl. ʿammât', from: 0 })], 0, '*ʿammât* : ة devient *-ât*.'),
      ),
      note(
        'L’une d’entre elles',
        [f([1], 'L’une d’entre elles.', 'إِحْدَا | iḥdâ | l’une', 'هُنَّ | -hunna | d’elles')],
        ['*Aḥad*, un ; *iḥdâ*, une. Au masculin : *aḥaduhum*, l’un d’entre eux.', '*Iḥdâ* finit par ى quand il est seul ; devant une étiquette, le ى devient un vrai alif.'],
      ),
    ),
    scene(
      'Quand ?',
      'date39',
      [
        'Il y a une raison à tout ça. ʿÂʾisha déplie une lettre pliée en huit.',
        DAME({ ar: 'مَتَى', tr: 'matâ' }, 'Quand ?'),
        DAME([3], 'Notre examen est dans deux mois.'),
        '— Un examen de français. Pour un stage dans un hôpital, à Lyon. J’en rêve depuis que j’ai ton âge. J’avais dit : quand j’aurai le temps.',
        '— Et tu as le temps ?',
        '— Non, dit ʿÂʾisha. Mais j’ai une enseignante.',
        'Deux mois. Laylâ compte. Dans deux mois, il y aura aussi autre chose. Une date que personne ne prononce à la maison, entourée au crayon sur le calendrier de la cuisine.',
      ],
      choix(
        'Le calendrier',
        'Avant, après, quand.',
        r('« Quand ? »', [c({ ar: 'مَتَى', tr: 'matâ' }), c({ ar: 'أَيْنَ', tr: 'ayna' })], 0, '*matâ ?*', { image: 'montre' }),
        r('Quand est l’examen ?', [fr('dans deux mois', [3]), fr('il y a trois jours', { ar: 'قَبْلَ ثَلَاثَةِ أَيَّامٍ', tr: 'qabla thalâthati ayyâmin' })], 0, '*baʿda shahrayni* : *shahr*, un mois ; *shahrayni*, deux mois.', { say: [3] }),
        r('« Avant » ou « il y a » ?', [c({ ar: 'قَبْلَ', tr: 'qabla' }), c({ ar: 'بَعْدَ', tr: 'baʿda' })], 0, '*qabla*, avant ; *baʿda*, après.'),
      ),
      note(
        'Dans deux mois',
        [f([3], 'Notre examen est dans deux mois.', 'اخْتِبَارُنَا | ikhtibârunâ | notre examen (est)', 'بَعْدَ | baʿda | après', 'شَهْرَيْنِ | shahrayni | deux mois')],
        ['L’arabe dit « après deux mois » pour « dans deux mois », et « avant trois jours » pour « il y a trois jours ».', '*Shahrayni* : un seul mot pour « deux mois ». Le « deux » de l’arabe arrive bientôt, à table.'],
        { words: [{ say: { ar: 'اخْتِبَار', tr: 'ikhtibâr' }, fr: 'un examen' }, { say: { ar: 'أُسْبُوع، أَسَابِيع', tr: 'usbûʿ, pl. asâbîʿ' }, fr: 'une semaine, des semaines' }] },
      ),
    ),
    scene(
      'Aller et retour',
      'retour39',
      [
        'On révise les verbes. Maman tend une boîte vide à trois élèves : exercice pratique. Il manque du sucre pour le thé. Consigne : tout raconter en rentrant.',
        'Cinq minutes. Une porte claque, des pas, un fou rire dans l’escalier.',
        MAMAN({ ar: 'أَيْنَ ذَهَبْتُمْ؟ ذَهَبْنَا إِلَى السُّوقِ', tr: 'ayna dhahabtum ? dhahabnâ ilâ s-sûqi', from: 0 }, 'Où êtes-vous allées ?'),
        DAME([4], 'Oui, nous sommes allées et revenues.'),
        '— Et le sucre ?',
        'Elles se regardent. Elles sont allées. Elles sont revenues. Elles ont parlé français tout le long, avec l’épicier, qui n’a rien compris et leur a offert trois citrons.',
        'Maman note : *verbes, excellent ; sucre, zéro*.',
      ],
      choix(
        'Le sucre',
        'Où en est-on ?',
        r('« Nous sommes revenus » ?', [c([4]), c({ ar: 'رَجَعَ', tr: 'rajaʿa' })], 0, '*rajaʿnâ*, avec *-nâ*. *Rajaʿa*, c’est « il est revenu ».', { say: [4] }),
        r('Que devaient-elles rapporter ?', [W.sucre, W.miel], 0, '*sukkarun*, du sucre.', { say: W.sucre.say }),
        r('À un groupe de femmes, « où êtes-vous allées ? » s’écrirait…', [fr('avec -tunna', { ar: 'أَنْتُنَّ ذَهَبْتُنَّ إِلَى الْمَسْجِدِ', tr: 'antunna dhahabtunna ilâ l-masjidi' }), fr('avec -tum', { ar: 'أَيْنَ ذَهَبْتُمْ؟ ذَهَبْنَا إِلَى السُّوقِ', tr: 'ayna dhahabtum ? dhahabnâ ilâ s-sûqi', from: 0 })], 0, '*dhahabtunna*. Maman a dit *dhahabtum* : douze mains se sont levées pour la corriger. C’est aussi leur heure d’arabe à elle.'),
      ),
      note(
        'Partis, revenus',
        [f([4], 'Oui, nous sommes allées et revenues.', 'نَعَمْ | naʿam | oui', 'ذَهَبْنَا | dhahabnâ | nous sommes allées', 'وَرَجَعْنَا | wa-rajaʿnâ | et revenues')],
        ['« Nous » se moque de savoir si l’on est hommes ou femmes : *dhahabnâ* pour tous.'],
      ),
    ),
    scene(
      'La treizième chaise',
      'gateau39',
      [
        'Cinq heures. On replie les chaises, on finit les gâteaux. La dame aux quatre gendres essuie le tableau avec sa manche, puis se ravise : elle recopie d’abord la dernière phrase.',
        '— Pourquoi tu ne me l’as pas dit ? demande Laylâ dans l’escalier.',
        'Maman réfléchit pendant tout un étage.',
        '— Vous, vous aviez déjà vos amis, vos mots, votre toit. Je voulais une chose que j’aurais trouvée toute seule.',
        'Le mardi suivant, à quatre heures, Laylâ frappe, cette fois. On lui ouvre. Il y a une treizième chaise.',
      ],
      oral(
        'Au cours du mardi',
        dire('mere', [0], [2], 'Qui êtes-vous, ô sœurs ? Votre mère est mon enseignante.'),
        dire('examen', { ar: 'مَتَى', tr: 'matâ' }, [3], 'Quand ? Notre examen est dans deux mois.'),
        dire('marche', { ar: 'أَيْنَ ذَهَبْتُمْ؟ ذَهَبْنَا إِلَى السُّوقِ', tr: 'ayna dhahabtum ? dhahabnâ ilâ s-sûqi', from: 0 }, [4], 'Où êtes-vous allés ? Oui, nous sommes allées et revenues.'),
      ),
    ),
  ],
  words: [
    { place: 'Au deuxième étage', items: [W.mere, W.soeur, W.fille, W.infirmiere] },
    { place: 'Le calendrier', items: [W.examen, W.montre, W.annee] },
    { place: 'Pour le thé', items: [W.the, W.sucre, W.miel, W.marche] },
  ],
  small: [petit({ ar: 'مَتَى', tr: 'matâ' }, 'quand'), petit({ ar: 'قَبْلَ', tr: 'qabla' }, 'avant, il y a'), petit({ ar: 'بَعْدَ', tr: 'baʿda' }, 'après, dans'), petit({ ar: 'أُسْبُوع', tr: 'usbûʿ' }, 'une semaine'), petit({ ar: 'مُدِيرَة', tr: 'mudîra' }, 'une directrice'), petit({ ar: 'رَجَعَ', tr: 'rajaʿa' }, 'il est revenu'), petit({ ar: 'إِحْدَى', tr: 'iḥdâ' }, 'une')],
  keep: [
    '*Antunna*, vous ; *-kunna*, votre, pour des femmes.',
    '*Baʿda shahrayni*, dans deux mois.',
    '*Dhahabnâ wa-rajaʿnâ* : « nous » est le même pour tous.',
    '*Iḥdâhunna*, l’une d’entre elles.',
  ],
  writing: {
    copy: [[0], [2], [3]],
    tip: 'أَنْتُنَّ porte deux ن : le premier est muet de voyelle, le second double. Dis *an-tun-na*, en trois marches.',
    dictation: [
      ecrit([1], 'L’une d’entre elles.'),
      ecrit([0], 'Qui êtes-vous, ô sœurs ?'),
      ecrit([2], 'Votre mère est mon enseignante.'),
      ecrit([3], 'Notre examen est dans deux mois.'),
      ecrit([4], 'Oui, nous sommes allées et revenues.'),
    ],
  },
  challenge: [
    r('« Votre » pour des femmes ?', [c({ ar: 'ـكُنَّ', tr: '-kunna' }), c({ ar: 'ـكُمْ', tr: '-kum' })], 0, '*-kunna*.', { image: 'fille' }),
    r('Écoute. De quoi parle-t-on ?', [W.examen, W.montre], 0, '*ikhtibârunâ*, notre examen.', { say: [3] }),
    r('« Dans deux mois », mot à mot ?', [fr('après deux mois', { ar: 'بَعْدَ', tr: 'baʿda' }), fr('avant deux mois', { ar: 'قَبْلَ', tr: 'qabla' })], 0, '*baʿda shahrayni*.', { say: [3] }),
    r('Écoute. Combien de personnes ?', [fr('une', { ar: 'إِحْدَى', tr: 'iḥdâ' }), fr('toutes', { ar: 'هُنَّ', tr: 'hunna' })], 0, '*iḥdâhunna*, l’une d’entre elles.', { say: [1] }),
    r('« Il est revenu » ?', [c({ ar: 'رَجَعَ', tr: 'rajaʿa' }), c({ ar: 'خَرَجَ', tr: 'kharaja' })], 0, '*rajaʿa*.'),
    r('« Qui êtes-vous, ô sœurs ? »', [c([0]), c({ ar: 'مَنْ فِي الْفَصْلِ ؟', tr: 'man fi l-faṣli ?' })], 0, '*man antunna yâ akhawâtu*.', { image: 'soeur' }),
  ],
  verse: {
    decor: 'lutrin',
    title: 'Dans vos maisons',
    before: 'Tu as vu l’étiquette *-kunna*. Le Coran l’emploie en s’adressant aux mères des croyants, dont Marwân parlait sur le toit. Voici le début du verset.',
    ar: 'وَاذْكُرْنَ مَا يُتْلَىٰ فِي بُيُوتِكُنَّ مِنْ آيَاتِ اللَّهِ وَالْحِكْمَةِ',
    tr: 'wa-dhkurna mâ yutlâ fî buyûtikunna min âyâti Llâhi wa-l-ḥikmati',
    fr: 'Et rappelez-vous ce qui est récité, dans vos maisons, des versets d’Allah et de la sagesse…',
    source: 'Coran, sourate al-Aḥzâb (33), verset 34 (début)',
    recited: '033-034',
    after: '*Buyûti-kunna*, « vos maisons » : *buyût*, le pluriel de *bayt*. *Udhkurna*, « rappelez-vous », finit par le « na » des femmes. La récitation s’arrête ici ; le verset, lui, continue un peu.',
  },
  next: 'Mercredi, à la sortie, Laylâ attend devant la grille. Yûsuf arrive. Karîm arrive. Le moineau arrive. Pas d’Ibrâhîm. « Où est votre frère ? » demande-t-on. Au même moment, du haut du minaret, une voix monte. Elle est un peu trop aiguë.',
  grammar: [
    {
      title: 'Vous, à lui, à eux, à elles',
      level: 2,
      blocks: [
        {
          type: 'table',
          head: ['À qui ?', 'Seul', 'Attaché', 'Au passé'],
          rows: [
            ['un homme', 'أَنْتَ (anta)', 'ـكَ (-ka)', 'ذَهَبْتَ (dhahabta)'],
            ['une femme', 'أَنْتِ (anti)', 'ـكِ (-ki)', 'ذَهَبْتِ (dhahabti)'],
            ['des hommes, un groupe', 'أَنْتُمْ (antum)', 'ـكُمْ (-kum)', 'ذَهَبْتُمْ (dhahabtum)'],
            ['des femmes', 'أَنْتُنَّ (antunna)', 'ـكُنَّ (-kunna)', 'ذَهَبْتُنَّ (dhahabtunna)'],
          ],
        },
      ],
    },
  ],
  terms: [{ ar: 'ظَرْفُ زَمَانٍ', tr: 'ẓarf zamân', fr: 'un mot de temps : avant, après' }],
} satisfies Story
