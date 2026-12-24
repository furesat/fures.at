import { createContext, useContext, useEffect, type ReactNode } from "react";

export type Language = "tr" | "en" | "ru" | "de";

export const LANGUAGE_META: Record<Language, { label: string; short: string; locale: string; hrefLang: string }> = {
  de: { label: "Deutsch", short: "DE", locale: "de_AT", hrefLang: "de" },
  tr: { label: "Türkçe", short: "TR", locale: "tr_TR", hrefLang: "tr" },
  en: { label: "English", short: "EN", locale: "en_GB", hrefLang: "en" },
  ru: { label: "Русский", short: "RU", locale: "ru_RU", hrefLang: "ru" },
};

/** The company sits in Austria and writes German first; `/` sends every visitor to their own language. */
export const DEFAULT_LANGUAGE: Language = "de";
export const SUPPORTED_LANGUAGES = Object.keys(LANGUAGE_META) as Language[];

const LanguageContext = createContext<Language>(DEFAULT_LANGUAGE);

/** The language is the first part of the path, nothing else decides it. Texts live in src/site/content. */
export function LanguageProvider({ language, children }: { language: Language; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): { language: Language } {
  return { language: useContext(LanguageContext) };
}
