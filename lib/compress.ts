import { MAX_MEGAPIXELS } from "@/lib/constants";
import type { CompressErrorCode } from "@/lib/translations";
import type { Dimensions, OutputFormat } from "@/types";

/** Thrown with a stable, localization-agnostic code — display components
 * translate the code to a message via ERROR_MESSAGE_KEYS instead of
 * hardcoding text here (this module has no access to the current locale). */
export class CompressError extends Error {
  code: CompressErrorCode;
  constructor(code: CompressErrorCode) {
    super(code);
    this.code = code;
  }
}

export interface CompressOptions {
  format: OutputFormat;
  quality: number;
  maxWidth: number | null;
  maxHeight: number | null;
}

export interface CompressOutput {
  blob: Blob;
  width: number;
  height: number;
  originalWidth: number;
  originalHeight: number;
}

type DrawableSource = ImageBitmap | HTMLImageElement;

function hasCreateImageBitmap(): boolean {
  return typeof window !== "undefined" && "createImageBitmap" in window;
}

/** Fallback decode path for browsers without createImageBitmap. */
function decodeViaImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new CompressError("decode-failed"));
    };
    img.src = url;
  });
}

async function decodeSource(file: File): Promise<DrawableSource> {
  if (hasCreateImageBitmap()) {
    try {
      return await createImageBitmap(file);
    } catch {
      // some formats (e.g. certain animated/exotic files) can fail via
      // createImageBitmap but still decode fine through <img>
      return decodeViaImageElement(file);
    }
  }
  return decodeViaImageElement(file);
}

function getSourceSize(source: DrawableSource): Dimensions {
  if (source instanceof HTMLImageElement) {
    return { width: source.naturalWidth, height: source.naturalHeight };
  }
  return { width: source.width, height: source.height };
}

export function computeTargetSize(
  srcWidth: number,
  srcHeight: number,
  maxWidth: number | null,
  maxHeight: number | null
): Dimensions {
  if (!maxWidth && !maxHeight) return { width: srcWidth, height: srcHeight };
  const wScale = maxWidth ? maxWidth / srcWidth : 1;
  const hScale = maxHeight ? maxHeight / srcHeight : 1;
  const scale = Math.min(wScale, hScale, 1); // never upscale
  return {
    width: Math.max(1, Math.round(srcWidth * scale)),
    height: Math.max(1, Math.round(srcHeight * scale)),
  };
}

export async function compressImage(
  file: File,
  opts: CompressOptions
): Promise<CompressOutput> {
  const source = await decodeSource(file);
  try {
    const { width: srcWidth, height: srcHeight } = getSourceSize(source);

    if (srcWidth * srcHeight > MAX_MEGAPIXELS * 1_000_000) {
      throw new CompressError("too-large");
    }

    const { width, height } = computeTargetSize(
      srcWidth,
      srcHeight,
      opts.maxWidth,
      opts.maxHeight
    );

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new CompressError("canvas-unavailable");

    if (opts.format === "image/jpeg") {
      // JPEG has no alpha channel: fill white first so a transparent PNG
      // source doesn't turn black once flattened.
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(source, 0, 0, width, height);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(
        resolve,
        opts.format,
        opts.format === "image/png" ? undefined : opts.quality
      )
    );
    if (!blob) throw new CompressError("encode-failed");

    return { blob, width, height, originalWidth: srcWidth, originalHeight: srcHeight };
  } finally {
    if ("close" in source) source.close();
  }
}
