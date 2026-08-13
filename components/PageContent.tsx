"use client";

import { Compressor } from "@/components/Compressor";
import { FeatureSection } from "@/components/FeatureSection";
import { useLocale } from "@/contexts/LocaleContext";

export function PageContent() {
  const { t } = useLocale();

  return (
    <>
      <header className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {t("heroTitle")}
        </h1>
        <p className="max-w-2xl text-base text-muted sm:text-lg">{t("heroSubtitle")}</p>
      </header>

      <Compressor />

      <FeatureSection />

      <footer className="mt-2 text-center text-xs text-muted sm:text-left">
        {t("footerNote")}
      </footer>
    </>
  );
}
