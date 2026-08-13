"use client";

import { DropZone } from "@/components/DropZone";
import { SettingsPanel } from "@/components/SettingsPanel";
import { ImageQueueList } from "@/components/ImageQueueList";
import { QueueActions } from "@/components/QueueActions";
import { useImageQueue } from "@/hooks/useImageQueue";
import { useLocale } from "@/contexts/LocaleContext";

export function Compressor() {
  const { t } = useLocale();
  const {
    items,
    settings,
    updateSettings,
    addFiles,
    removeItem,
    clearAll,
    downloadItem,
    downloadAll,
    skippedCount,
    clearSkipped,
  } = useImageQueue();

  return (
    <div className="flex w-full flex-col gap-6">
      <DropZone onFilesAdded={addFiles} />

      {skippedCount > 0 && (
        <div className="flex items-center justify-between rounded-lg border border-danger/30 bg-danger/5 px-4 py-2 text-sm text-danger">
          <span>{t("skippedFiles", skippedCount)}</span>
          <button type="button" onClick={clearSkipped} className="font-medium underline">
            OK
          </button>
        </div>
      )}

      <SettingsPanel settings={settings} onChange={updateSettings} />

      <QueueActions items={items} onDownloadAll={downloadAll} onClearAll={clearAll} />

      <ImageQueueList items={items} onRemove={removeItem} onDownload={downloadItem} />
    </div>
  );
}
