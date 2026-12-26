# subuluna.github.io

Plateforme de cours interactifs Subuluna : React, Vite, TypeScript et Tailwind CSS. Le site n'expose aucun PDF.

```bash
npm install
```

```bash
npm run dev
```

## Mettre à jour les cours

Les cours de `src/data/courses/` sont générés à partir des manuels **validés** du dépôt Subuluna, lu sans jamais y écrire. Ne pas les modifier à la main.

1. Dans Subuluna, valider la série et publier son PDF dans `pdf-valides/` avec `publier_valides.py`.
2. Ici, régénérer les cours (macOS, avec `swiftc`) :

   ```bash
   npm run lessons
   ```

   Le manuel passe alors en « Cours disponible » sur cet ordinateur ; en ligne, il attend d'être [ouvert](#déploiement). Pour voir chaque passage écarté :

   ```bash
   npm run lessons -- --detail
   ```

3. Relire le résultat avec `git diff`, puis vérifier :

   ```bash
   npm run build
   ```

Si le dépôt source est ailleurs : `SUBULUNA_DIR=/chemin npm run lessons`.

### Ce qui est écarté

- Toute série sans validation éditoriale, sans PDF validé, ou dont le PDF porte le filigrane.
- Les lignes que `regle_effective` a fait retirer à l'export, lues dans le rapport de la série, et leurs copies.
- Tout passage qui ne figure pas dans le PDF validé.
- Les mots signalés dans les notes de relecture, les passages « à vérifier » et les paroles citées sans source.

`transcriptions/`, `logs/`, `session/`, `inventaire.json` et `progress.json` ne sont jamais lus.

### Les portes de « Lire l'arabe »

```bash
npm run adventures
```

Lit `data/chapter_XX.json` (fiche leçon tirée du PDF validé : lettres, voyelles, mot-repère) et, s'il existe,
le minutage de la voix, puis écrit `src/data/adventures/lire-l-arabe.json`. Un chapitre sans validation
éditoriale ou dont le mot-repère n'est pas « ok » et conforme au PDF est écarté.
Une porte dont la narration est enregistrée suit les instants de `src/data/adventures/narrations.json`, mesurés dans son MP3.

### Contrôles

`npm run build` s'arrête si l'un d'eux échoue.

```bash
npm run doors
```

Vérifie que chaque lettre a son atelier complet (voyelles, tanwîn, formes, écriture, mots) et que les liens des cours existent.

```bash
npm run audio
```

Audite les enregistrements de [`public/audio/`](public/audio/README.md) : vides, trop lourds, orphelins, sans licence, durées incohérentes,
sons coupés à la fin, voyelles longues qui faiblissent, pistes mélangées, signes invisibles dans les textes.

## Les voix arabes

| Commande | Effet |
|---|---|
| `npm run listen` | pages locales : écouter et valider les pistes ; sur `/test`, comparer en A/B les prises glissées dans `essai/humain/` à la voix d'aujourd'hui, ou à des extraits de vidéos |
| `npm run voices:test` | enregistre la voix de secours du Mac comme repère (cinq alifs longs, Porte 1) et mesure les prises |
| `npm run voices` | ce qui manque ; avec `--human "Nom" --licence "…"`, déclare les voix humaines déposées |

Le registre [`public/audio/manifest.json`](public/audio/manifest.json) dit qui parle dans chaque fichier et s'il a été écouté.
Prises, consignes d'enregistrement et licences : [`public/audio/README.md`](public/audio/README.md).
Script de la vidéo de la Porte 1 : [`docs/videos/porte-1.md`](docs/videos/porte-1.md).

## Adresses

| Adresse | Page |
|---|---|
| `#/cours/<cours>/` | sommaire du cours (`?type=dialogue` pour filtrer) |
| `#/cours/<cours>/<n>` | chapitre ; aussi `/lecon`, `/atelier`, `/recap`, `/jeu` |

`03`, `porte-3`, `chapitre-3` et `03-ancien-nom` mènent au chapitre 3. Une adresse inconnue affiche une page qui propose les cours.

## Organisation

| Fichier | Rôle |
|---|---|
| `scripts/build-lessons.mjs` | extraction et questions de révision |
| `scripts/build-adventures.mjs` | portes jouables de « Lire l'arabe » |
| `src/data/adventures.ts` | portes, fiches des voyelles, images des mots |
| `src/assets/media/` | médias validés (manifeste, fallback SVG/CSS, < 1 Mo) |
| `src/components/Hub.tsx` | accueil style console : onglets, bandeau, niveau et étoiles |
| `src/components/Scene.tsx` | la scène animée, dans un des dix décors de `scenes/themes.tsx` |
| `src/data/catalog.ts` | les 57 manuels et leurs thèmes |
| `src/data/courses.ts` | types et chargement des cours |
| `src/lib/progress.ts` | progression et réglages, dans `localStorage` |
| `src/lib/version.ts` | recharge un onglet resté ouvert quand une nouvelle version du site est servie |
| `src/components/Reader.tsx` | lecteur : objectif, atelier, récap, mini-exercice, leçon détaillée |
| `src/components/CourseIndex.tsx` | sommaire d'un cours |
| `src/components/Workshop.tsx` | atelier d'une porte, le même pour toutes les lettres |
| `src/data/letters.ts` | syllabes, points d'articulation, sources phonétiques |
| `src/data/paths.ts` | marches du parcours, freins, compétences et « Par où commencer ? » |
| `src/data/audioManifest.ts` | piste attendue pour chaque lettre, syllabe, mot et phrase, et son de chaque case de quiz |
| `src/audio/soundEngine.ts` | seul endroit où un son démarre ou s'arrête |
| `scripts/audio-book.mjs` | liste des pistes du site et registre des voix |
| `scripts/azure.mjs` | phonétique arabe, requête et prix Azure |

Le build échoue si un PDF se trouve dans `public/` ou `dist/`, ou si un média de `public/` ou `src/assets/media/` dépasse 1 Mo.

## Déploiement

Chaque push sur `main` lance [`deploy.yml`](.github/workflows/deploy.yml). Une seule fois, sur GitHub : **Settings → Pages → Source → GitHub Actions**. Le workflow ne régénère pas les cours : il publie ceux qui sont commités et ouverts.

Le site est servi sur <https://subuluna.fr/> ; `www.subuluna.fr`, `subuluna.com` et `subuluna.github.io` y renvoient. Le domaine se règle à deux endroits : sur GitHub, **Settings → Pages → Custom domain** avec **Enforce HTTPS** ; chez l'hébergeur du domaine, des enregistrements `A` vers GitHub Pages, `www` en `CNAME` vers `subuluna.github.io`, et la redirection du `.com`. GitHub crée et renouvelle lui-même le certificat : aucune clé n'a sa place dans le dépôt.

### Ouvrir un cours en ligne

Le site public ne contient que les cours de la liste `EN_LIGNE`, dans [`vite.config.ts`](vite.config.ts) : ceux dont tous les sons sont enregistrés et écoutés.
Les autres restent visibles sur un ordinateur (`npm run dev`, `npm run build`) ; en ligne, leur manuel s'annonce « Bientôt ».

1. Enregistrer et valider les sons du cours. D'ici là, les garder hors de Git : l'audit refuse la mise en ligne d'un son qu'aucun cours ouvert ne joue.
2. Ajouter le dossier du cours à `EN_LIGNE`, puis construire comme GitHub le fera :

   ```bash
   CI=1 npm run build
   ```

3. Commiter la liste, les sons et le registre, puis pousser sur `main`.
