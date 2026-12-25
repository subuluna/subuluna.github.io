# Audio du site

- `soundEngine.ts` : une seule piste à la fois, déverrouillage au premier geste (Chrome, Safari, mobile),
  Son ON/OFF gardé dans `localStorage` (`subuluna:sound`), repli sur la synthèse vocale `ar-SA`,
  petits sons Web Audio (`tap`, `success`, `reward`).
- `useAudio.ts` : état `idle` / `loading` / `playing` / `error` d'une piste pour un bouton.
- `../data/audioManifest.ts` : identifiant → chemin relatif `./audio/...` (sous `public/audio/`).

Déposer, déclarer et valider une piste : [`public/audio/README.md`](../../public/audio/README.md).
