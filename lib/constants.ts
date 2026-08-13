import type { CompressionSettings } from "@/types";

export const DEFAULT_SETTINGS: CompressionSettings = {
  format: "image/jpeg",
  quality: 0.8,
  resizeEnabled: false,
  maxWidth: 1920,
  maxHeight: 1080,
};

/** Concurrent compression jobs. Bounds peak memory (each decode holds a full
 * pixel buffer) while still beating one-at-a-time on a batch. */
export const MAX_CONCURRENCY = 3;

/** Debounce for settings-driven recompression, so dragging the quality
 * slider doesn't fire a compression pass on every tick. */
export const DEBOUNCE_MS = 300;

export const ACCEPTED_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".bmp",
  ".avif",
];

/** Safety ceiling to avoid freezing the tab on absurdly large images. */
export const MAX_MEGAPIXELS = 100;

export const FORMAT_LABELS: Record<CompressionSettings["format"], string> = {
  "image/jpeg": "JPEG",
  "image/webp": "WebP",
  "image/png": "PNG",
};

export const FORMAT_EXTENSIONS: Record<CompressionSettings["format"], string> = {
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/png": "png",
};
