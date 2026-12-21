# Médias de la série

Déposer ici les visuels et clips **validés** ; le site les prend sans autre réglage. Tant qu'un fichier
manque, la scène est dessinée en SVG/CSS (`src/components/Scene.tsx`).

| Fichier | Contenu | Source dans `Subuluna` |
|---|---|---|
| `personnage-garcon.webp` | le garçon de la ruelle | `assets/video-ia/personnages/garcon.webp` |
| `personnages-soeurs.webp` | les deux sœurs | `assets/video-ia/personnages/soeurs.webp` |
| `scene-conteur.webp` | la scène du conteur | fond « groupe » du chapitre 1 |
| `scene-porte.webp` | la porte | fond « porte » du chapitre 1 |
| `lire-l-arabe-01.mp4` (ou `.webm`) | extrait *bābun* / porte qui s'ouvre | `out/chapter_01.mp4`, recoupé |
| `lire-l-arabe-01.fr.vtt`, `.ar.vtt` | sous-titres synchronisés | minutage `voix/manifest.json` |

## Avant de copier

- **Droits** : le README du pipeline demande de vérifier les droits des images de personnages avant toute diffusion.
- **Vidéo** : `out/chapter_01_qa.md` indique « Diffusion : NON, BROUILLON » tant qu'aucun arabisant n'a relu
  l'arabe et la voix (voix de synthèse : licence à vérifier).
- **Poids** : moins de 1 Mo par fichier (le build échoue au-delà). Images en WebP ≈ 1280 px de large, qualité 70 ;
  clip en 720p, 10 à 20 s, sans piste audio non licenciée.

Exemple (avec `cwebp` et `ffmpeg` installés) :

```bash
cwebp -q 70 -resize 960 0 ../Subuluna/assets/video-ia/personnages/garcon.webp -o src/assets/media/personnage-garcon.webp
```

```bash
ffmpeg -i ../Subuluna/out/chapter_01.mp4 -ss 16 -t 8 -vf scale=1280:-2 -c:v libx264 -crf 30 -an src/assets/media/lire-l-arabe-01.mp4
```
