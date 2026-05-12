import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { defaultLocale, Locale, translations, TranslationTree } from "./translations";

type I18nContextValue = {
  locale: Locale;
  toggleLocale: () => void;
  setLocale: (next: Locale) => void;
  t: (key: string) => string;
};

const STORAGE_KEY = "portfolio_locale";

const resolveTranslation = (tree: TranslationTree, key: string): string | undefined => {
  const path = key.split(".");
  let current: string | TranslationTree | undefined = tree;

  for (const segment of path) {
    if (typeof current === "string" || !current || !(segment in current)) {
      return undefined;
    }
    current = current[segment];
  }

  return typeof current === "string" ? current : undefined;
};

const getInitialLocale = (): Locale => {
  if (typeof window === "undefined") {
    return defaultLocale;
  }

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "pt" || saved === "en") {
    return saved;
  }

  const browserLocale = window.navigator.language.toLowerCase();
  return browserLocale.startsWith("en") ? "en" : defaultLocale;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider = ({ children }: { children: ReactNode }): JSX.Element => {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = (next: Locale): void => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
  };

  const toggleLocale = (): void => {
    setLocale(locale === "pt" ? "en" : "pt");
  };

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      toggleLocale,
      setLocale,
      t: (key: string) => resolveTranslation(translations[locale], key) ?? key,
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = (): I18nContextValue => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
};
