"use client";

import { formatBytes, formatSavings } from "@/lib/format-bytes";
import { useLocale } from "@/contexts/LocaleContext";
import type { QueueItem } from "@/types";

interface QueueActionsProps {
  items: QueueItem[];
  onDownloadAll: () => void;
  onClearAll: () => void;
}

export function QueueActions({ items, onDownloadAll, onClearAll }: QueueActionsProps) {
  const { t } = useLocale();
  if (items.length === 0) return null;

  const done = items.filter((i) => i.status === "done" && i.result);
  const totalOriginal = done.reduce((sum, i) => sum + i.originalSize, 0);
  const totalCompressed = done.reduce((sum, i) => sum + (i.result?.size ?? 0), 0);
  const savings = done.length > 0 ? formatSavings(totalOriginal, totalCompressed) : null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
      <div className="text-sm text-muted">
        {done.length > 0 ? (
          <>
            {t("compressedCount", done.length)} ·{" "}
            {formatBytes(totalOriginal)} → {formatBytes(totalCompressed)}
            {savings && (
              <span className={savings.isSmaller ? "text-success" : "text-danger"}>
                {" "}
                ({savings.isSmaller ? "-" : "+"}
                {savings.percent}%)
              </span>
            )}
          </>
        ) : (
          t("processingCount", items.length)
        )}
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onClearAll}
          className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-background"
        >
          {t("clearAll")}
        </button>
        <button
          type="button"
          disabled={done.length === 0}
          onClick={onDownloadAll}
          className="rounded-lg bg-accent px-3 py-2 text-sm font-medium text-accent-foreground disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t("downloadAllZip")}
        </button>
      </div>
    </div>
  );
}
