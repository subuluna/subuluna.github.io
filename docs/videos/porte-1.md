# Vidéo de la Porte 1 : la lettre Bāʾ (ب)

Pack de production pour une animation 3D jeunesse sur YouTube : environ 2 min 45 s, 1080p, 16:9.
Atelier relié : <https://subuluna.github.io/#/cours/lire-l-arabe/1>.

Le texte de la voix off est celui du pack d'origine, avec deux corrections, à 1:50 et à 2:15 (voir la fin de la page).

## 1. Bible visuelle

À verrouiller une fois, puis à réutiliser pour toutes les portes.

| Personnage | Allure |
|---|---|
| Le conteur (grand-père) | visage expressif, barbe blanche soignée, gandoura sable et ivoire, gilet brun chaud, voix posée et bienveillante |
| La fillette aînée (rose) | tunique corail et rose poudré, foulard crème, curieuse et souriante |
| La fillette cadette (verte) | tunique vert jardin, foulard crème, espiègle, réagit aux voyelles |
| Le garçon | tunique sable, ceinture de cuir, enthousiaste, adore ouvrir la porte |

| Décor | Ambiance |
|---|---|
| Ruelle dorée | pavés clairs, palmiers, lanternes suspendues, lumière de fin d'après-midi, grande porte en bois sculpté fermée au centre |
| Coin bibliothèque du conteur | étagères chaleureuses, coussins, lampe dorée, ambiance intime |

**Règle d'or : ne jamais demander à l'IA vidéo de dessiner des lettres ou des voyelles arabes.** Les formes
`بَ` `بِ` `بُ` `بَا` `بِي` `بُو` `بًا` `بٍ` `بٌ` `بَابٌ` s'ajoutent au montage, en calque vectoriel (police Amiri).

## 2. Voix off

| Temps | Séquence | Texte |
|---|---|---|
| 0:00 – 0:20 | Accroche (ruelle) | « Bienvenue dans Subuluna ! Devant nous se tient une grande porte dorée. Pour l'ouvrir, il faut rencontrer la première clé du voyage : la lettre *Bāʾ*. » |
| 0:20 – 0:45 | Découverte de la lettre (bibliothèque) | « Regarde sa forme : un bateau doux avec un seul point en dessous. C'est *Bāʾ*. » |
| 0:45 – 1:15 | Voyelles courtes, rapides et nettes | « Avec un petit trait au-dessus, la *fatḥa*, ça fait *ba*. Un petit trait en dessous, la *kasra*, ça fait *bi*. Une petite boucle au-dessus, la *ḍamma*, ça fait *bou*. » |
| 1:15 – 1:50 | Voyelles longues, tenues deux temps (*madd*) | « Attention, on allonge le chant ! *Bāāā*… *bīīī*… *boūūū*… Tu entends la différence avec le *ba* court ? » |
| 1:50 – 2:15 | Le tanwîn, le petit « n » final | « **Quand on double le petit signe** à la fin, un léger son *n* s'invite : *ban*, *bin*, *boun*. » |
| 2:15 – 2:45 | Mot-clé et ouverture de la porte | « **Assemble *bā* et *bun* : *bāboun*, une porte.** Bravo, la porte s'ouvre. À toi de jouer sur Subuluna ! » |

*Bun* se dit « boun » : l'indiquer au narrateur français, sinon il lira « bun » comme dans « brun ».

### Pistes arabes à poser au montage

Les sons arabes viennent des mêmes fichiers que l'atelier : l'enfant retrouve sur le site la voix de la vidéo.
Prendre seulement des pistes **validées** à l'écoute (`npm run listen`).

| Temps | Pistes de `public/audio/` | Repère |
|---|---|---|
| 0:20 | `lettres/ba/nom.mp3` | nom de la lettre |
| 0:45 | `lettres/ba/a.mp3`, `i.mp3`, `u.mp3` | 1 temps |
| 1:15 | `lettres/ba/aa.mp3`, `ii.mp3`, `uu.mp3` | 2 temps bien audibles : ni accélérer, ni couper la fin |
| 1:50 | `lettres/ba/an.mp3`, `in.mp3`, `un.mp3` | le « n » final s'entend |
| 2:15 | `lettres/ba/aa.mp3`, `lettres/ba/un.mp3`, `mots/baabun.mp3` | *bā*, *bun*, puis le mot entier |

## 3. Plans 3D (image vers vidéo)

| Plan | Durée | Décor et cadrage | Calque au montage |
|---|---|---|---|
| P1 | 0:00 – 0:20 | Ruelle, plan large | titre `Porte 1 · ب` |
| P2 | 0:20 – 0:45 | Bibliothèque, plan moyen | forme `ب` et ses 4 positions |
| P3 | 0:45 – 1:15 | Bibliothèque, gros plan | `بَ` `بِ` `بُ` |
| P4 | 1:15 – 1:50 | Ruelle, travelling latéral | `بَا` `بِي` `بُو` et chrono 2 temps |
| P5 | 1:50 – 2:15 | Bibliothèque, plan américain | `بًا` `بٍ` `بٌ` |
| P6 | 2:15 – 2:45 | Ruelle, plan final | `بَابٌ` et `subuluna.github.io` |

**P1**

```text
3D Pixar-inspired children's animation, golden hour sunlight, camera slowly pushes toward a carved wooden door between palm trees, two girls and a boy look up excitedly, gentle breeze, warm depth of field, no text
```

**P2**

```text
Warm 3D animated storytelling room, grandfather smiles and gestures toward a glowing golden lantern, children lean in attentively, subtle head tilts and blinking, soft camera drift, no text
```

**P3**

```text
3D animated children's story, the younger girl in green hops with joy as three soft golden light sparks float up in sequence, warm rim light, smooth easing, no text
```

**P4**

```text
3D animated kids adventure, camera glides smoothly along sunlit arches as ribbons of warm golden light stretch across the sky like waves, children follow with wonder, no text
```

**P5**

```text
3D animated storybook, the older girl in coral and the boy clap gently in rhythm as two tiny glowing chimes bounce softly, cozy shadows, no text
```

**P6**

```text
3D animated children's film, the boy pushes the carved wooden door, warm golden rays spill out across the cobblestones, children laugh and step forward, lens flare subtle, no text
```

## 4. Fiche YouTube

**Titre** : Porte 1 : La lettre Bāʾ (ب) — Voyelles courtes, longues & tanwîn | Subuluna 3D

**Chapitres**

```text
00:00 La porte dorée
00:20 Reconnaître Bāʾ
00:45 Voyelles courtes (ba, bi, bou)
01:15 Voyelles longues (bā, bī, boū)
01:50 Le tanwîn (ban, bin, boun)
02:15 Le mot bāboun et l'ouverture de la porte
```

**Lien de fin** : <https://subuluna.github.io/#/cours/lire-l-arabe/1>

**Mention à ajouter tant que la voix arabe est de synthèse** : « Voix arabe : synthèse vocale Microsoft Azure ». Azure l'exige ; la retirer quand toutes les pistes utilisées sont humaines.

La vignette et tout média ajouté à ce dépôt pèsent moins de 1 Mo.

## Corrections apportées au pack d'origine

| Temps | Avant | Après | Pourquoi |
|---|---|---|---|
| 1:50 | « Quand on double la voyelle à la fin… » | « Quand on double le petit signe à la fin… » | Doubler la voyelle, c'est l'allonger (*bā*) : l'enfant confondrait avec la séquence précédente. |
| 2:15 | « Assemble *bā* et *boū*… » | « Assemble *bā* et *bun*… » | `بَابٌ` se compose de `بَا` et `بٌ` : la seconde syllabe est courte et finit par « n ». |
