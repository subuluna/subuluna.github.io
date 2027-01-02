/** Les lieux du chapitre 19, « Studieux ou paresseux ? ». */
import { Vue } from './decors-01'
import { Pupitre } from './decors-07'
import { Chez, EnChambre, EnClasse, EnCour, Mot, Nous, Ob, Qui, scenes } from './lieux'

export const [DECORS_19, LIEUX_19] = scenes({
  reveil19: (
    <EnChambre>
      <Vue n="yusuf" x={626} y={322} h={96} />
      <Ob n="reveil" x={500} y={400} h={104} />
      <circle cx="500" cy="352" r="26" fill="#fff" />
      <path d="M500 352 V332 M500 352 H486" stroke="#26346f" strokeWidth="5" strokeLinecap="round" />
      <Ob n="cahier" x={700} y={328} h={52} tilt={12} />
      <Nous h={186} sauf="yusuf" />
      <path d="M560 210 h24 l-24 26 h24 M600 170 h32 l-32 34 h32 M652 118 h42 l-42 46 h42" stroke="#26346f" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </EnChambre>
  ),
  classe19: (
    <EnClasse mot="لِمَاذَا ؟" tables>
      <Qui n="prof" x={470} y={384} h={230} z="professeur" />
      <Ob n="colere" x={560} y={150} h={84} />
      <Vue n="ibrahim" x={150} y={440} h={168} flip />
      <Vue n="yusuf" x={250} y={440} h={166} flip />
      <Pupitre x={200} y={452} w={220} />
    </EnClasse>
  ),
  stylo19: (
    <EnClasse mot="قَلَمٌ مَكْسُورٌ">
      <Qui n="prof" x={420} y={436} h={228} z="professeur" />
      <Ob n="styloCasse" nom="stylo" x={512} y={350} h={84} />
      <Qui n="fille-jardin" x={640} y={440} h={186} z="fille" />
      <Nous h={176} />
    </EnClasse>
  ),
  recre19: (
    <EnCour>
      <path d="M150 372 H440 V388 H150 Z M176 388 V436 h14 V388 M400 388 V436 h14 V388" fill="#a9632f" />
      <Vue n="yusuf" x={216} y={378} h={150} />
      <Vue n="fille-oasis" x={90} y={440} h={186} ombre={34} />
      <Ob n="pain" x={142} y={362} h={54} />
      <Vue n="ibrahim" x={490} y={444} h={166} ombre={32} />
      <Ob n="verre" x={556} y={408} h={76} />
      <Ob n="eau" x={620} y={444} h={50} />
      <path d="M520 442 q40 -10 90 2" stroke="#6cc0e8" strokeWidth="7" fill="none" strokeLinecap="round" />
    </EnCour>
  ),
  four19: (
    <Chez mur="#f3c89a" bas="#d99a62" fenetre={-200}>
      <path d="M430 330 V170 a120 120 0 0 1 240 0 V330 Z" fill="#a9632f" />
      <path d="M470 330 V200 a80 80 0 0 1 160 0 V330 Z" fill="#ff9d3b" />
      <path d="M490 330 Q500 250 530 290 Q548 220 566 290 Q600 240 612 330 Z" fill="#ffe08a" />
      <Ob n="pain" x={550} y={352} h={96} />
      <Qui n="garcon-village" x={404} y={440} h={196} z="garcon" />
      <Vue n="oreiller" x={690} y={440} h={96} />
      <Qui n="faysal" x={700} y={434} h={128} />
      <g transform="translate(330 60)">
        <Mot x={0} y={0} w={120}>
          خُبْزٌ
        </Mot>
      </g>
      <Nous h={176} />
    </Chez>
  ),
  mot19: (
    <EnClasse mot="طَالِبٌ جَدِيدٌ">
      <Qui n="garcon-village" x={150} y={436} h={178} z="garcon" />
      <Pupitre x={150} y={452} w={180} />
      <Vue n="garcon-soleil" x={400} y={440} h={186} ombre={34} />
      <Qui n="prof" x={560} y={430} h={224} z="professeur" />
      <Ob n="ville" x={700} y={424} h={96} />
    </EnClasse>
  ),
}, {
  classe19: { professeur: [34, 2, 218, 446], colere: [110, 4, 92, 106] },
  stylo19: { professeur: [312, 7, 222, 412], fille: [526, 113, 268, 335], stylo: [344, 175, 180, 40] },
  recre19: { pain: [262, 182, 66, 48], verre: [590, 160, 76, 104], eau: [602, 192, 50, 60] },
  four19: { garcon: [350, 92, 214, 356], pain: [580, 192, 218, 112] },
  mot19: { professeur: [38, 28, 190, 395], garcon: [220, 144, 226, 278], ville: [444, 338, 166, 110] },
})
