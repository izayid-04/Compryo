"use client";

import { useLocale } from "@/contexts/LocaleContext";
import type { TranslationKey } from "@/lib/translations";

const FEATURES: { titleKey: TranslationKey; descKey: TranslationKey; icon: IconName }[] = [
  { titleKey: "feature1Title", descKey: "feature1Desc", icon: "lock" },
  { titleKey: "feature2Title", descKey: "feature2Desc", icon: "sliders" },
  { titleKey: "feature3Title", descKey: "feature3Desc", icon: "layers" },
  { titleKey: "feature4Title", descKey: "feature4Desc", icon: "gift" },
];

export function FeatureSection() {
  const { t } = useLocale();

  return (
    <section className="flex flex-col gap-6 border-t border-border pt-10">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          {t("featuresTitle")}
        </h2>
        <p className="text-sm text-muted">{t("featuresSubtitle")}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {FEATURES.map(({ titleKey, descKey, icon }) => (
          <div
            key={titleKey}
            className="flex gap-3 rounded-2xl border border-border bg-card p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <FeatureIcon name={icon} className="h-5 w-5" />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-semibold text-foreground">{t(titleKey)}</h3>
              <p className="text-sm text-muted">{t(descKey)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

type IconName = "lock" | "sliders" | "layers" | "gift";

function FeatureIcon({ name, className }: { name: IconName; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "lock":
      return (
        <svg {...common}>
          <rect x="4.5" y="10.5" width="15" height="9" rx="2" />
          <path d="M7.5 10.5V7a4.5 4.5 0 0 1 9 0v3.5" />
        </svg>
      );
    case "sliders":
      return (
        <svg {...common}>
          <path d="M5 6h6M15 6h4M5 12h9M18 12h1M5 18h1M9 18h10" />
          <circle cx="13" cy="6" r="2" />
          <circle cx="16" cy="12" r="2" />
          <circle cx="7" cy="18" r="2" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="m12 3 8 4.5-8 4.5-8-4.5Z" />
          <path d="m4 12 8 4.5 8-4.5" />
          <path d="m4 16.5 8 4.5 8-4.5" />
        </svg>
      );
    case "gift":
      return (
        <svg {...common}>
          <rect x="4" y="9" width="16" height="11" rx="1.5" />
          <path d="M4 13h16M12 9v11" />
          <path d="M12 9c-1.5 0-4-1-4-3a2 2 0 0 1 4 0 2 2 0 0 1 4 0c0 2-2.5 3-4 3Z" />
        </svg>
      );
  }
}
