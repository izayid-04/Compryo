"use client";

import { useLocale } from "@/contexts/LocaleContext";

interface QualitySliderProps {
  value: number; // 0-1
  onChange: (value: number) => void;
  disabled?: boolean;
}

export function QualitySlider({ value, onChange, disabled }: QualitySliderProps) {
  const { t } = useLocale();
  const percent = Math.round(value * 100);
  return (
    <div className={disabled ? "opacity-50" : undefined}>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <label htmlFor="quality-slider" className="font-medium text-foreground">
          {t("quality")}
        </label>
        <span className="tabular-nums text-muted">{disabled ? "—" : `${percent}%`}</span>
      </div>
      <input
        id="quality-slider"
        type="range"
        min={1}
        max={100}
        value={percent}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        className="w-full accent-accent disabled:cursor-not-allowed"
      />
      {disabled && <p className="mt-1 text-xs text-muted">{t("qualityPngNote")}</p>}
    </div>
  );
}
