import type { CompressErrorCode } from "@/lib/translations";

export type OutputFormat = "image/jpeg" | "image/webp" | "image/png";

export type ItemStatus = "pending" | "processing" | "done" | "error";

/** Stable, localization-agnostic reason — display components translate this
 * to a message via ERROR_MESSAGE_KEYS. */
export type ErrorReason = CompressErrorCode | "unknown";

export interface CompressionSettings {
  format: OutputFormat;
  /** 0-1, ignored by the encoder for image/png (lossless) */
  quality: number;
  resizeEnabled: boolean;
  maxWidth: number | null;
  maxHeight: number | null;
}

export interface Dimensions {
  width: number;
  height: number;
}

export interface CompressedResult {
  blob: Blob;
  url: string;
  size: number;
  width: number;
  height: number;
  format: OutputFormat;
}

export interface QueueItem {
  id: string;
  file: File;
  originalUrl: string;
  originalSize: number;
  originalDimensions: Dimensions | null;
  status: ItemStatus;
  error?: ErrorReason;
  result: CompressedResult | null;
  /** stamped on (re)compression; used to discard results superseded by newer settings */
  settingsVersion: number;
}
