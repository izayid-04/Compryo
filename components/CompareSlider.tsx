"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useLocale } from "@/contexts/LocaleContext";

interface CompareSliderProps {
  originalUrl: string;
  compressedUrl: string;
  width: number;
  height: number;
}

export function CompareSlider({ originalUrl, compressedUrl, width, height }: CompareSliderProps) {
  const { t } = useLocale();
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative touch-none select-none overflow-hidden rounded-xl bg-black/5"
      style={{ aspectRatio: `${width} / ${height}` }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setIsDragging(true);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (isDragging) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setIsDragging(false)}
      onPointerCancel={() => setIsDragging(false)}
      onDoubleClick={() => setPosition(50)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- blob: object URLs can't go through next/image's optimizer */}
      <img
        src={compressedUrl}
        draggable={false}
        alt={t("compareCompressed")}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- blob: object URLs can't go through next/image's optimizer */}
        <img
          src={originalUrl}
          draggable={false}
          alt={t("compareOriginal")}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      <div
        role="slider"
        tabIndex={0}
        aria-label={t("compareAriaLabel")}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 2));
          else if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 2));
          else if (e.key === "Home") setPosition(0);
          else if (e.key === "End") setPosition(100);
        }}
        className={cn(
          "absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          !isDragging && "transition-[left] duration-150"
        )}
        style={{ left: `${position}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-md">
          <HandleIcon className="h-4 w-4" />
        </span>
      </div>

      <span className="pointer-events-none absolute bottom-2 left-2 rounded-md bg-black/60 px-2 py-0.5 text-xs font-medium text-white">
        {t("compareOriginal")}
      </span>
      <span className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-black/60 px-2 py-0.5 text-xs font-medium text-white">
        {t("compareCompressed")}
      </span>
    </div>
  );
}

function HandleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={className}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7 4 12l4 5M16 7l4 5-4 5" />
    </svg>
  );
}
