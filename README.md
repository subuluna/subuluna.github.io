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

   Le manuel passe alors en « Cours disponible » dans le catalogue. Pour voir chaque passage écarté :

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

## Organisation

| Fichier | Rôle |
|---|---|
| `scripts/build-lessons.mjs` | extraction et questions de révision |
| `scripts/build-adventures.mjs` | portes jouables de « Lire l'arabe » |
| `src/data/adventures.ts` | portes, fiches des voyelles, images des mots |
| `src/assets/media/` | médias validés (manifeste, fallback SVG/CSS, < 1 Mo) |
| `src/components/Hub.tsx` | accueil style console : onglets, bandeau, niveau et étoiles |
| `src/components/Scene.tsx` | la ruelle animée en SVG, la porte, les enfants |
| `src/data/catalog.ts` | les 57 manuels et leurs thèmes |
| `src/data/courses.ts` | types et chargement des cours |
| `src/lib/progress.ts` | progression et réglages, dans `localStorage` |
| `src/components/Reader.tsx` | lecteur : scène, atelier, mini-jeu, coin des parents |

Le build échoue si un PDF se trouve dans `public/` ou `dist/`, ou si un média de `public/` ou `src/assets/media/` dépasse 1 Mo.

## Déploiement

Chaque push sur `main` lance [`deploy.yml`](.github/workflows/deploy.yml). Une seule fois, sur GitHub : **Settings → Pages → Source → GitHub Actions**. Le workflow ne régénère pas les cours : il publie ceux qui sont commités.
