export type Locale = "fr" | "en";

type Dictionary = Record<string, string | ((count: number) => string)>;

export const fr = {
  heroTitle: "Compresse tes images, sans jamais les envoyer",
  heroSubtitle:
    "Tout se passe dans ton navigateur : zéro upload, zéro latence réseau, confidentialité totale.",
  footerNote:
    "Fait avec Next.js, TypeScript et l'API Canvas — aucune image ne quitte jamais ton appareil.",
  madeBy: "Créé par",

  featuresTitle: "Pourquoi Compryo",
  featuresSubtitle: "Un compresseur d'images pensé pour être rapide, privé et sans friction.",
  feature1Title: "100% dans ton navigateur",
  feature1Desc:
    "Le décodage, le redimensionnement et la compression tournent avec l'API Canvas native, directement sur ta machine. Aucun fichier n'est jamais envoyé à un serveur : tes images ne quittent jamais ton appareil.",
  feature2Title: "Réglages fins, résultat immédiat",
  feature2Desc:
    "Choisis le format de sortie (JPEG, WebP, PNG), ajuste la qualité et fixe une taille maximale. Dès qu'un réglage change, l'aperçu avant/après se met à jour automatiquement.",
  feature3Title: "Traitement par lot",
  feature3Desc:
    "Dépose plusieurs images d'un coup : elles sont compressées en parallèle (jusqu'à 3 à la fois), puis téléchargeables une par une ou toutes ensemble dans une archive .zip.",
  feature4Title: "Gratuit, sans compte",
  feature4Desc:
    "Pas d'inscription, pas de limite artificielle, pas de suivi. Le traitement se fait entièrement côté client, donc l'hébergement du site ne coûte quasiment rien.",

  dropzoneTitle: "Glisse tes images ici, ou clique pour parcourir",
  dropzoneSubtitle: "JPEG, PNG, WebP, GIF, BMP, AVIF — tout reste dans ton navigateur",

  outputFormat: "Format de sortie",
  quality: "Qualité",
  qualityPngNote: "Le PNG est un format sans perte, la qualité ne s'applique pas.",
  resize: "Redimensionner (taille max)",
  width: "Largeur",
  height: "Hauteur",

  statusPending: "En attente",
  statusProcessing: "Compression…",
  statusDone: "Terminé",
  statusError: "Erreur",

  removeImage: "Retirer",
  download: "Télécharger",
  downloadAllZip: "Télécharger tout (.zip)",
  clearAll: "Tout effacer",

  skippedFiles: (n: number) =>
    `${n} fichier${n > 1 ? "s" : ""} ignoré${n > 1 ? "s" : ""} (pas une image)`,
  compressedCount: (n: number) => `${n} image${n > 1 ? "s" : ""} compressée${n > 1 ? "s" : ""}`,
  processingCount: (n: number) => `${n} image${n > 1 ? "s" : ""} en cours de traitement…`,

  compareOriginal: "Original",
  compareCompressed: "Compressée",
  compareAriaLabel: "Comparer l'image originale et compressée",

  themeToggleAria: "Changer de thème (clair / sombre)",
  languageSelectorAria: "Choisir la langue",

  errorDecodeFailed: "Impossible de décoder cette image",
  errorTooLarge: "Image trop grande (>100MP), risque de bloquer le navigateur",
  errorCanvasUnavailable: "Contexte Canvas 2D indisponible",
  errorEncodeFailed: "La compression a échoué",
  errorUnknown: "Erreur de compression",
} satisfies Dictionary;

export const en: Record<keyof typeof fr, string | ((count: number) => string)> = {
  heroTitle: "Compress your images, without ever sending them",
  heroSubtitle:
    "Everything happens in your browser: zero upload, zero network latency, total privacy.",
  footerNote:
    "Built with Next.js, TypeScript and the Canvas API — your images never leave your device.",
  madeBy: "Made by",

  featuresTitle: "Why Compryo",
  featuresSubtitle: "An image compressor built to be fast, private, and frictionless.",
  feature1Title: "100% in your browser",
  feature1Desc:
    "Decoding, resizing, and compression all run on the native Canvas API, directly on your machine. No file is ever sent to a server — your images never leave your device.",
  feature2Title: "Fine-grained settings, instant results",
  feature2Desc:
    "Pick the output format (JPEG, WebP, PNG), adjust quality, and cap the maximum size. The before/after preview updates automatically the moment a setting changes.",
  feature3Title: "Batch processing",
  feature3Desc:
    "Drop several images at once: they're compressed in parallel (up to 3 at a time), then downloadable one by one or all together as a .zip archive.",
  feature4Title: "Free, no account needed",
  feature4Desc:
    "No sign-up, no artificial limits, no tracking. Everything runs client-side, so hosting the site costs next to nothing.",

  dropzoneTitle: "Drop your images here, or click to browse",
  dropzoneSubtitle: "JPEG, PNG, WebP, GIF, BMP, AVIF — it all stays in your browser",

  outputFormat: "Output format",
  quality: "Quality",
  qualityPngNote: "PNG is a lossless format, quality doesn't apply.",
  resize: "Resize (max dimensions)",
  width: "Width",
  height: "Height",

  statusPending: "Pending",
  statusProcessing: "Compressing…",
  statusDone: "Done",
  statusError: "Error",

  removeImage: "Remove",
  download: "Download",
  downloadAllZip: "Download all (.zip)",
  clearAll: "Clear all",

  skippedFiles: (n: number) => `${n} file${n > 1 ? "s" : ""} skipped (not an image)`,
  compressedCount: (n: number) => `${n} image${n > 1 ? "s" : ""} compressed`,
  processingCount: (n: number) => `${n} image${n > 1 ? "s" : ""} processing…`,

  compareOriginal: "Original",
  compareCompressed: "Compressed",
  compareAriaLabel: "Compare the original and compressed image",

  themeToggleAria: "Switch theme (light / dark)",
  languageSelectorAria: "Choose language",

  errorDecodeFailed: "Couldn't decode this image",
  errorTooLarge: "Image too large (>100MP), risk of freezing the browser",
  errorCanvasUnavailable: "Canvas 2D context unavailable",
  errorEncodeFailed: "Compression failed",
  errorUnknown: "Compression error",
};

export type TranslationKey = keyof typeof fr;

type LocaleDictionary = Record<TranslationKey, string | ((count: number) => string)>;

export const dictionaries: Record<Locale, LocaleDictionary> = { fr, en };

export type CompressErrorCode =
  | "decode-failed"
  | "too-large"
  | "canvas-unavailable"
  | "encode-failed";

export const ERROR_MESSAGE_KEYS: Record<CompressErrorCode | "unknown", TranslationKey> = {
  "decode-failed": "errorDecodeFailed",
  "too-large": "errorTooLarge",
  "canvas-unavailable": "errorCanvasUnavailable",
  "encode-failed": "errorEncodeFailed",
  unknown: "errorUnknown",
};
