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

      <footer className="mt-2 flex flex-col gap-1 text-center text-xs text-muted sm:text-left">
        <p>{t("footerNote")}</p>
        <p>
          {t("madeBy")}{" "}
          <a
            href="https://izayid.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline underline-offset-2 hover:text-muted"
          >
            Izayid Ali
          </a>
        </p>
      </footer>
    </>
  );
}
