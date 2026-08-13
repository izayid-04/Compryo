"use client";

import { cn } from "@/lib/cn";
import { useLocale } from "@/contexts/LocaleContext";
import type { Locale } from "@/lib/translations";

const LOCALES: { value: Locale; label: string }[] = [
  { value: "fr", label: "FR" },
  { value: "en", label: "EN" },
];

export function LanguageSelect() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      role="group"
      aria-label={t("languageSelectorAria")}
      className="inline-flex rounded-lg border border-border bg-background p-1"
    >
      {LOCALES.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => setLocale(item.value)}
          aria-pressed={locale === item.value}
          className={cn(
            "rounded-md px-2.5 py-1 text-sm font-medium transition-colors",
            locale === item.value
              ? "bg-accent text-accent-foreground"
              : "text-muted hover:text-foreground"
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
