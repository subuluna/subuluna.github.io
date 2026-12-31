# Voix du site

Déposer un MP3 au bon endroit suffit : le site le prend au prochain build. Tant qu'un fichier manque, le navigateur
lit le texte avec sa propre voix et le site affiche « Voix de secours ».

Les enregistrements de `ma-voix` au registre, et les narrations de `chapitres/`, sont libres, sous licence
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr) : on peut les réutiliser en citant « Subuluna ».

| Fichier | Contenu |
|---|---|
| `lettres/<lettre>/nom.mp3` | nom de la lettre (*bâʾ*) |
| `lettres/<lettre>/a.mp3`, `i.mp3`, `u.mp3` | voyelles courtes, 1 temps |
| `lettres/<lettre>/aa.mp3`, `ii.mp3`, `uu.mp3` | voyelles longues, 2 temps : la voyelle est vraiment tenue |
| `lettres/<lettre>/an.mp3`, `in.mp3`, `un.mp3` | tanwîn |
| `mots/<mot>.mp3`, `phrases/<phrase>.mp3` | mots et phrases des deux cours |
| `mots/<mot>-texte.mp3` | un mot déjà dit par « Lire l’arabe », dans la voix de l’autre cours : chaque cours garde une seule voix |
| `porte-N/<mot ou phrase>.mp3` | mots et phrases d’une porte de « Lire l’arabe » écrite comme un livre (`src/data/portes/`), même voix que le reste du cours |
| `coran/<sourate>-<verset>.mp3` | un passage du Coran, lu par un récitateur dont le nom s’affiche sous le verset : `026-107` est la sourate 26, verset 107. Ces fichiers restent sur l’ordinateur : le site public joue le même verset depuis Al Quran Cloud (`src/data/recitations.json`) |
| `subuluna/<l’un de ces chemins>` | le même son d’une porte, dans la voix des cours : le site le prend d’abord, et une seule voix s’entend partout. L’enregistrement d’origine reste à sa place. Ces sons ne sont pas sous licence libre |
| `chapitres/lire-l-arabe-NN.mp3` | narration de la scène (facultative) ; les images suivent les instants notés dans `src/data/adventures/narrations.json`, puis `npm run adventures` |
| `manifest.json` | le registre : une ligne par piste |

## Le registre

`manifest.json` est tenu par `npm run voices` et par la page d'écoute. Une ligne par piste :

| Champ | Sens |
|---|---|
| `text`, `say`, `tr` | texte affiché, texte à lire s'il diffère, translittération |
| `where`, `priority` | où on l'entend ; 1 Porte 1, 2 noms des lettres, 3 voyelles longues, 4 mots fréquents, 5 le reste |
| `voice`, `page` | qui parle (licence et lien sous `voices`), page d'origine du fichier |
| `status`, `note` | `à écouter`, `validé` ou `à refaire`, et pourquoi |
| `hash` | empreinte du fichier |

## Ajouter des enregistrements

1. Glisser les prises dans `essai/humain/`, que Git ignore : un fichier par son, nommé `بَا.wav` ou `ba-aa.wav`. Le dossier
   contient la liste des noms ; WAV, M4A, MP3, AIFF, CAF, AAC et FLAC sont lus.
2. Les comparer à la voix d'aujourd'hui, en A/B et au même volume, sur <http://127.0.0.1:4180/test> :

   ```bash
   npm run listen
   ```

   L'onglet <http://127.0.0.1:4180/test#extraits> les place face à des extraits de vidéos, un dossier de `essai/` par source.
   L'onglet <http://127.0.0.1:4180/test#parler> fait de même pour « Pour enfin parler et comprendre l'arabe », chapitre par chapitre,
   avec un bouton « Garder » pour retenir le meilleur extrait.
   L'extrait n'est qu'un repère : il n'entre ni dans le registre, ni sur le site.

3. Exporter les prises retenues en MP3, sous le nom du registre : `public/audio/lettres/ba/aa.mp3`.
4. Dire qui parle et sous quelle licence :

   ```bash
   npm run voices -- --human "Prénom Nom" --licence "CC0"
   ```

   Tant que le nom affiché ou la licence n'est pas décidé, ajouter `"provisoire": true` à cette voix, sous `voices` :
   le site marche sur cet ordinateur, mais l'audit refuse la mise en ligne.

5. Valider chaque piste à l'oreille sur <http://127.0.0.1:4180>.

La mesure signale un son coupé à la fin, ou une voyelle longue qui faiblit ; elle ne valide rien, seule l'oreille le fait.
Sur un Mac, `npm run audio` et le build refusent un son muet ou coupé tant qu'il n'est ni refait ni validé.
La liste de ce qui reste à enregistrer :

```bash
npm run audio -- --detail
```

### Consignes d'enregistrement

- Laisser deux secondes de silence avant d'arrêter l'enregistrement : certaines applications en perdent les derniers instants.
- MP3 mono, 64 à 96 kbit/s, moins de 1 Mo, silences coupés au début et à la fin.
- Une seule voix par lettre, au même débit : la longue doit durer au moins 1,4 fois la courte (l'audit le vérifie).
- Garder la bouche pleine pour خ ص ض غ ط ق ظ, et pour ر avec a ou u.
- Faire relire par un arabisant avant de publier.
- **Licence** : la voix doit pouvoir être redistribuée (CC0, CC BY, ou accord écrit de la personne). Les voix système d'Apple (`say`, Majed) sont réservées à un usage personnel : ne pas les publier.
