"use client";

import { useLocale } from "@/contexts/LocaleContext";

interface ResizeControlsProps {
  enabled: boolean;
  maxWidth: number | null;
  maxHeight: number | null;
  onChange: (patch: {
    resizeEnabled?: boolean;
    maxWidth?: number | null;
    maxHeight?: number | null;
  }) => void;
}

export function ResizeControls({ enabled, maxWidth, maxHeight, onChange }: ResizeControlsProps) {
  const { t } = useLocale();
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => onChange({ resizeEnabled: e.target.checked })}
          className="h-4 w-4 accent-accent"
        />
        {t("resize")}
      </label>
      <div className="mt-2 flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <label htmlFor="max-width" className="text-xs text-muted">
            {t("width")}
          </label>
          <input
            id="max-width"
            type="number"
            min={1}
            disabled={!enabled}
            value={maxWidth ?? ""}
            onChange={(e) =>
              onChange({ maxWidth: e.target.value ? Number(e.target.value) : null })
            }
            className="w-20 rounded-md border border-border bg-background px-2 py-1 text-sm disabled:opacity-50"
          />
        </div>
        <span className="text-muted">×</span>
        <div className="flex items-center gap-1.5">
          <label htmlFor="max-height" className="text-xs text-muted">
            {t("height")}
          </label>
          <input
            id="max-height"
            type="number"
            min={1}
            disabled={!enabled}
            value={maxHeight ?? ""}
            onChange={(e) =>
              onChange({ maxHeight: e.target.value ? Number(e.target.value) : null })
            }
            className="w-20 rounded-md border border-border bg-background px-2 py-1 text-sm disabled:opacity-50"
          />
        </div>
        <span className="text-xs text-muted">px</span>
      </div>
    </div>
  );
}
