"use client";

import { cn } from "@/lib/cn";
import { FORMAT_LABELS } from "@/lib/constants";
import { useLocale } from "@/contexts/LocaleContext";
import type { OutputFormat } from "@/types";

const FORMATS: OutputFormat[] = ["image/jpeg", "image/webp", "image/png"];

interface FormatSelectProps {
  value: OutputFormat;
  onChange: (format: OutputFormat) => void;
}

export function FormatSelect({ value, onChange }: FormatSelectProps) {
  const { t } = useLocale();
  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-foreground">
        {t("outputFormat")}
      </span>
      <div className="inline-flex rounded-lg border border-border bg-background p-1">
        {FORMATS.map((format) => (
          <button
            key={format}
            type="button"
            onClick={() => onChange(format)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              value === format
                ? "bg-accent text-accent-foreground"
                : "text-muted hover:text-foreground"
            )}
          >
            {FORMAT_LABELS[format]}
          </button>
        ))}
      </div>
    </div>
  );
}
