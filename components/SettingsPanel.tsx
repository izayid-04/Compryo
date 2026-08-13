"use client";

import { QualitySlider } from "@/components/QualitySlider";
import { FormatSelect } from "@/components/FormatSelect";
import { ResizeControls } from "@/components/ResizeControls";
import type { CompressionSettings } from "@/types";

interface SettingsPanelProps {
  settings: CompressionSettings;
  onChange: (patch: Partial<CompressionSettings>) => void;
}

export function SettingsPanel({ settings, onChange }: SettingsPanelProps) {
  return (
    <div className="grid gap-6 rounded-2xl border border-border bg-card p-5 sm:grid-cols-3">
      <FormatSelect value={settings.format} onChange={(format) => onChange({ format })} />
      <QualitySlider
        value={settings.quality}
        onChange={(quality) => onChange({ quality })}
        disabled={settings.format === "image/png"}
      />
      <ResizeControls
        enabled={settings.resizeEnabled}
        maxWidth={settings.maxWidth}
        maxHeight={settings.maxHeight}
        onChange={onChange}
      />
    </div>
  );
}
