# Compryo

![Compryo screenshot](docs/screenshot.png)

**Compresse tes images sans jamais les envoyer sur un serveur.** Tout se passe dans le navigateur : décodage, redimensionnement et ré-encodage se font avec l'API Canvas native, en local. Aucune image ne quitte jamais l'appareil.

**[Démo live →](#)** _(à remplacer une fois déployé sur Vercel)_

## Pourquoi ce projet

Je voulais un compresseur d'images simple, sans compte, sans upload, et sans coût serveur — l'idée m'a semblé être un bon terrain pour manipuler en profondeur `FileReader`, `Canvas`, `Blob` et les Object URLs plutôt que de m'appuyer sur une librairie qui masque tout ça. Le résultat : confidentialité totale (rien ne transite sur le réseau), compression quasi instantanée, et un hébergement qui ne coûte rien.

## Fonctionnalités

- **Drag & drop** ou sélection classique, traitement par lot avec file d'attente (jusqu'à 3 images compressées en parallèle)
- **Compression via Canvas** : `createImageBitmap` → `<canvas>` → `canvas.toBlob()`, avec repli automatique sur `<img>` si `createImageBitmap` n'est pas disponible
- **Qualité réglable** (0–100 %), **format de sortie** au choix (JPEG / WebP / PNG), **redimensionnement optionnel** (largeur/hauteur max, sans jamais agrandir)
- Recompression automatique et débouncée dès qu'un réglage change — pas de bouton "Compresser" à cliquer
- **Comparateur avant/après** par glisser-déposer (curseur clavier accessible)
- Taille avant/après, pourcentage économisé, par image et en agrégé
- Téléchargement individuel ou **export .zip** de tout le lot
- **Thème clair/sombre** (bascule manuelle + détection système, persisté)
- **Interface bilingue** FR/EN (persistée)

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- API Canvas native du navigateur pour la compression (pas de librairie de compression)
- [JSZip](https://stuk.github.io/jszip/) pour l'export en lot

## Lancer en local

```bash
pnpm install
pnpm dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

```bash
pnpm lint    # ESLint
pnpm build   # build de production
```

## Structure du projet

```
app/            routing App Router (page.tsx = Server Component, metadata, icônes)
components/     UI (Navbar, DropZone, SettingsPanel, ImageCard, CompareSlider, ...)
contexts/       LocaleContext (i18n FR/EN)
hooks/          useImageQueue (file de traitement + cycle de vie des Object URLs), useDebouncedValue
lib/            compress.ts (algorithme Canvas), zip.ts, translations.ts, format-bytes.ts, file-utils.ts, constants.ts
types/          types partagés (QueueItem, CompressionSettings, ...)
```

## Pistes d'amélioration (V3)

- Web Worker pour déporter la compression hors du thread principal sur les gros lots
- PWA installable / fonctionnement hors-ligne
- Statistiques de session persistées en `localStorage`

## Déploiement

Déployé sur [Vercel](https://vercel.com) :

```bash
vercel deploy
```
