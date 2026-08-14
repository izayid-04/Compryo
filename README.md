# Compryo

<p align="center">
  <img src="public/logo-full.png" alt="Compryo" width="420">
</p>

**Compresse tes images sans jamais les envoyer sur un serveur.** Tout se passe dans le navigateur : décodage, redimensionnement et ré-encodage se font avec l'API Canvas native, en local. Aucune image ne quitte jamais l'appareil.

**[Démo live →](#)** _(à remplacer une fois déployé sur Vercel)_

> Une vraie capture d'écran / GIF de démo remplacera ce README dès que possible — pour l'instant, lance le projet en local (voir plus bas) pour voir l'interface.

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
- **Thème clair/sombre** (bascule manuelle + détection système, persisté, sans flash au chargement)
- **Interface bilingue** FR/EN (persistée)

## Comment ça marche

```mermaid
flowchart LR
    A["DropZone\ndrag & drop / input file"] --> B["useImageQueue\nfile d'attente + scheduler"]
    B -- "≤ 3 en parallèle" --> C["compress.ts\ndecode → resize → canvas.toBlob"]
    C -- "Blob compressé" --> B
    B --> D["ImageCard\nCompareSlider avant/après"]
    B --> E["zip.ts\nexport JSZip"]
    D --> F["Téléchargement\nindividuel"]
    E --> G["Téléchargement\n.zip"]
```

### Pipeline de compression (`lib/compress.ts`)

Chaque image passe par : décodage (`createImageBitmap`, avec repli sur un élément `<img>` si l'API n'est pas supportée) → calcul de la taille cible si un redimensionnement est actif (le ratio est préservé et l'image n'est jamais agrandie) → dessin sur un `<canvas>` hors-DOM → export via `canvas.toBlob(callback, mimeType, quality)`. Deux détails qui comptent : `quality` est ignoré pour le PNG (format sans perte, le slider est grisé côté UI), et un fond blanc est peint avant le `drawImage` quand la sortie est du JPEG, sinon une image PNG transparente tournerait au noir une fois aplatie (le JPEG n'a pas de canal alpha).

### File de traitement (`hooks/useImageQueue.ts`)

C'est la pièce la plus délicate du projet. Chaque image ajoutée devient un item avec un statut (`pending` → `processing` → `done`/`error`). Un scheduler traite jusqu'à **3 images en parallèle** (compromis mémoire/vitesse : `createImageBitmap` garde tout le buffer de pixels décodé en mémoire, donc un lot de 50 photos en parallèle illimité risquerait de faire chuter l'onglet). Changer un réglage (qualité, format, taille) est **débouncé à 300 ms** puis remet en `pending` toutes les images déjà traitées — sans bouton "recompresser" à cliquer.

Le point subtil : si un réglage change pendant qu'une compression est en cours, le job en vol devient obsolète. Plutôt que d'essayer de l'annuler (le `canvas.toBlob` n'est pas interruptible), chaque job capture un numéro de version au lancement et le compare à la version courante à sa résolution — s'il ne correspond plus, le résultat est silencieusement jeté (et aucune Object URL n'est créée pour rien).

### Cycle de vie des Object URLs

Règle unique : **seul `useImageQueue` crée et révoque des Object URLs** (`URL.createObjectURL` / `URL.revokeObjectURL`). Les composants ne font que lire `item.originalUrl` / `item.result.url` en props. Ça évite les fuites mémoire et les doubles révocations : une URL est créée à l'ajout du fichier, recréée (avec révocation de l'ancienne) à chaque recompression, et révoquée à la suppression de l'image, au "Tout effacer", ou au démontage du composant.

### Thème & langue sans flash

Le thème clair/sombre pose un problème classique de SSR : le serveur ne connaît pas la préférence stockée côté client. Solution : un attribut `data-theme` sur `<html>`, piloté par un script inline dans `<head>` qui s'exécute **avant le premier paint** (voir le guide Next.js *Preventing Flash Before Hydration*) — zéro flash, zéro JS de rendu impliqué, juste des variables CSS. Pour la langue, le texte ne peut pas se corriger aussi tôt (un script ne va pas réécrire des dizaines de nœuds de texte avant l'hydratation) : `LocaleProvider` restaure la préférence via un lazy initializer `useState`, ce qui peut occasionner un très bref flash de FR pour un visiteur revenant après avoir choisi EN — compromis assumé plutôt que contourné artificiellement.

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

## Auteur

Créé par [Izayid Ali](https://izayid.dev).
