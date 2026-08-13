"use client";

import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";
import { dictionaries, type Locale, type TranslationKey } from "@/lib/translations";

const STORAGE_KEY = "compryo-locale";

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "fr";
  return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "fr";
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey, count?: number) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  // Lazy initializer restores a persisted choice without an effect — see
  // Next.js's "Syncing with React state" guidance in
  // preventing-flash-before-hydration.md. A returning visitor who picked
  // English may see one initial frame of French before this settles; text
  // content can't cheaply avoid that the way the theme toggle's CSS
  // variables do (no inline script can rewrite dozens of text nodes before
  // paint), so it's an accepted trade-off rather than an oversight.
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale);

  // Keep <html lang> correct for a11y/SEO, including on first mount.
  useLayoutEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function setLocale(next: Locale) {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  function t(key: TranslationKey, count?: number): string {
    const entry = dictionaries[locale][key];
    return typeof entry === "function" ? entry(count ?? 0) : entry;
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within a LocaleProvider");
  return ctx;
}
