"use client";

import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { CompressError, compressImage } from "@/lib/compress";
import { downloadAsZip, triggerDownload } from "@/lib/zip";
import { isImageFile, getOutputFilename } from "@/lib/file-utils";
import { DEFAULT_SETTINGS, DEBOUNCE_MS, MAX_CONCURRENCY } from "@/lib/constants";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import type { CompressionSettings, QueueItem } from "@/types";

let idCounter = 0;
function makeId(): string {
  idCounter += 1;
  return `img-${Date.now()}-${idCounter}`;
}

function revokeItemUrls(item: QueueItem): void {
  URL.revokeObjectURL(item.originalUrl);
  if (item.result) URL.revokeObjectURL(item.result.url);
}

export function useImageQueue() {
  const [items, setItems] = useState<QueueItem[]>([]);
  const [settings, setSettings] = useState<CompressionSettings>(DEFAULT_SETTINGS);
  const [skippedCount, setSkippedCount] = useState(0);
  const debouncedSettings = useDebouncedValue(settings, DEBOUNCE_MS);

  const itemsRef = useRef(items);
  const settingsRef = useRef(debouncedSettings);
  const activeIdsRef = useRef<Set<string>>(new Set());
  // `version` is bumped every time settings change; in-flight compression
  // jobs capture it at dispatch time and compare against the live value on
  // resolve, discarding results superseded by a newer settings change. Kept
  // as real state (not a ref) because it's set from the render-time "adjust
  // state" block below; `versionRef` mirrors it for use inside the async
  // scheduler, which must not touch refs during render.
  const [version, setVersion] = useState(0);
  const versionRef = useRef(version);
  // Incremented whenever an in-flight job frees a concurrency slot, so the
  // scheduler effect below re-runs even when the job's result was discarded
  // (and therefore didn't change `items` on its own).
  const [pumpTick, bumpPumpTick] = useReducer((n: number) => n + 1, 0);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    settingsRef.current = debouncedSettings;
  }, [debouncedSettings]);

  useEffect(() => {
    versionRef.current = version;
  }, [version]);

  // React to (debounced) settings changes by adjusting state during render
  // rather than in an Effect (see "Adjusting state when a prop changes" in
  // the React docs) — avoids an extra render pass for something that's
  // really just derived from `debouncedSettings`.
  const [prevDebouncedSettings, setPrevDebouncedSettings] = useState(debouncedSettings);
  if (debouncedSettings !== prevDebouncedSettings) {
    setPrevDebouncedSettings(debouncedSettings);
    setVersion((v) => v + 1);
    setItems((prev) =>
      prev.map((item) =>
        item.status === "error" ? item : { ...item, status: "pending" as const }
      )
    );
  }

  const pump = useCallback(() => {
    const active = activeIdsRef.current;
    if (active.size >= MAX_CONCURRENCY) return;

    const candidates = itemsRef.current.filter(
      (item) => item.status === "pending" && !active.has(item.id)
    );

    for (const item of candidates) {
      if (active.size >= MAX_CONCURRENCY) break;
      active.add(item.id);
      const version = versionRef.current;
      const currentSettings = settingsRef.current;

      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, status: "processing" } : i))
      );

      compressImage(item.file, {
        format: currentSettings.format,
        quality: currentSettings.quality,
        maxWidth: currentSettings.resizeEnabled ? currentSettings.maxWidth : null,
        maxHeight: currentSettings.resizeEnabled ? currentSettings.maxHeight : null,
      })
        .then((output) => {
          const stillExists = itemsRef.current.some((i) => i.id === item.id);
          if (!stillExists || version !== versionRef.current) return; // removed or superseded

          const url = URL.createObjectURL(output.blob);
          setItems((prev) =>
            prev.map((i) => {
              if (i.id !== item.id) return i;
              if (i.result) URL.revokeObjectURL(i.result.url);
              return {
                ...i,
                status: "done" as const,
                error: undefined,
                settingsVersion: version,
                originalDimensions:
                  i.originalDimensions ?? {
                    width: output.originalWidth,
                    height: output.originalHeight,
                  },
                result: {
                  blob: output.blob,
                  url,
                  size: output.blob.size,
                  width: output.width,
                  height: output.height,
                  format: currentSettings.format,
                },
              };
            })
          );
        })
        .catch((err: unknown) => {
          const stillExists = itemsRef.current.some((i) => i.id === item.id);
          if (!stillExists) return;
          setItems((prev) =>
            prev.map((i) =>
              i.id === item.id
                ? {
                    ...i,
                    status: "error" as const,
                    error: err instanceof CompressError ? err.code : "unknown",
                  }
                : i
            )
          );
        })
        .finally(() => {
          active.delete(item.id);
          bumpPumpTick();
        });
    }
  }, []);

  useEffect(() => {
    pump();
  }, [items, pumpTick, pump]);

  useEffect(() => {
    return () => {
      itemsRef.current.forEach(revokeItemUrls);
    };
  }, []);

  const addFiles = useCallback((files: File[]) => {
    const validFiles = files.filter(isImageFile);
    const skipped = files.length - validFiles.length;
    if (skipped > 0) setSkippedCount((c) => c + skipped);
    if (validFiles.length === 0) return;

    const newItems: QueueItem[] = validFiles.map((file) => ({
      id: makeId(),
      file,
      originalUrl: URL.createObjectURL(file),
      originalSize: file.size,
      originalDimensions: null,
      status: "pending",
      result: null,
      settingsVersion: versionRef.current,
    }));

    setItems((prev) => [...prev, ...newItems]);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) revokeItemUrls(item);
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const clearAll = useCallback(() => {
    itemsRef.current.forEach(revokeItemUrls);
    setItems([]);
  }, []);

  const downloadItem = useCallback((id: string) => {
    const item = itemsRef.current.find((i) => i.id === id);
    if (!item?.result) return;
    triggerDownload(item.result.blob, getOutputFilename(item.file.name, item.result.format));
  }, []);

  const downloadAll = useCallback(async () => {
    const done = itemsRef.current.filter((i) => i.status === "done" && i.result);
    if (done.length === 0) return;
    await downloadAsZip(
      done.map((i) => ({
        name: getOutputFilename(i.file.name, i.result!.format),
        blob: i.result!.blob,
      }))
    );
  }, []);

  const updateSettings = useCallback((patch: Partial<CompressionSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const clearSkipped = useCallback(() => setSkippedCount(0), []);

  return {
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
  };
}
