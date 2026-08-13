"use client";

import { ImageCard } from "@/components/ImageCard";
import type { QueueItem } from "@/types";

interface ImageQueueListProps {
  items: QueueItem[];
  onRemove: (id: string) => void;
  onDownload: (id: string) => void;
}

export function ImageQueueList({ items, onRemove, onDownload }: ImageQueueListProps) {
  if (items.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <ImageCard key={item.id} item={item} onRemove={onRemove} onDownload={onDownload} />
      ))}
    </div>
  );
}
