"use client";

import { cn } from "@/lib/cn";
import { useLocale } from "@/contexts/LocaleContext";
import type { ItemStatus } from "@/types";
import type { TranslationKey } from "@/lib/translations";

const LABEL_KEYS: Record<ItemStatus, TranslationKey> = {
  pending: "statusPending",
  processing: "statusProcessing",
  done: "statusDone",
  error: "statusError",
};

const STYLES: Record<ItemStatus, string> = {
  pending: "bg-muted/15 text-muted",
  processing: "bg-accent/15 text-accent",
  done: "bg-success/15 text-success",
  error: "bg-danger/15 text-danger",
};

export function StatusBadge({ status }: { status: ItemStatus }) {
  const { t } = useLocale();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        STYLES[status]
      )}
    >
      {status === "processing" && (
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
      )}
      {t(LABEL_KEYS[status])}
    </span>
  );
}
