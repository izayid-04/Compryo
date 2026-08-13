"use client";

import { CompareSlider } from "@/components/CompareSlider";
import { StatusBadge } from "@/components/StatusBadge";
import { formatBytes, formatSavings } from "@/lib/format-bytes";
import { cn } from "@/lib/cn";
import { useLocale } from "@/contexts/LocaleContext";
import { ERROR_MESSAGE_KEYS } from "@/lib/translations";
import type { QueueItem } from "@/types";

interface ImageCardProps {
  item: QueueItem;
  onRemove: (id: string) => void;
  onDownload: (id: string) => void;
}

export function ImageCard({ item, onRemove, onDownload }: ImageCardProps) {
  const { t } = useLocale();
  const savings = item.result ? formatSavings(item.originalSize, item.result.size) : null;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="truncate text-sm font-medium text-foreground" title={item.file.name}>
          {item.file.name}
        </p>
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label={`${t("removeImage")} ${item.file.name}`}
          className="shrink-0 rounded-md p-1 text-muted hover:bg-danger/10 hover:text-danger"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      {item.status === "done" && item.result && item.originalDimensions ? (
        <CompareSlider
          originalUrl={item.originalUrl}
          compressedUrl={item.result.url}
          width={item.originalDimensions.width}
          height={item.originalDimensions.height}
        />
      ) : (
        <div className="relative aspect-square overflow-hidden rounded-xl bg-black/5">
          {/* eslint-disable-next-line @next/next/no-img-element -- blob: object URL can't go through next/image's optimizer */}
          <img
            src={item.originalUrl}
            alt={item.file.name}
            className={cn(
              "h-full w-full object-cover",
              item.status === "processing" && "opacity-60"
            )}
          />
          {item.status === "processing" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <StatusBadge status={item.status} />
        {item.status === "error" && item.error && (
          <span className="text-xs text-danger">{t(ERROR_MESSAGE_KEYS[item.error])}</span>
        )}
      </div>

      {item.status === "done" && item.result && savings && (
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="text-muted">
            {formatBytes(item.originalSize)} → {formatBytes(item.result.size)}
          </span>
          <span className={cn("font-semibold", savings.isSmaller ? "text-success" : "text-danger")}>
            {savings.isSmaller ? "-" : "+"}
            {savings.percent}%
          </span>
        </div>
      )}

      <button
        type="button"
        disabled={item.status !== "done"}
        onClick={() => onDownload(item.id)}
        className="rounded-lg bg-accent px-3 py-2 text-sm font-medium text-accent-foreground transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
      >
        {t("download")}
      </button>
    </div>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}
