import { useLanguage, type Language } from "../../contexts/LanguageContext";
import type { SiteContent } from "./types";
import { de } from "./de";
import { en } from "./en";
import { ru } from "./ru";
import { tr } from "./tr";

export const CONTENT: Record<Language, SiteContent> = { de, en, ru, tr };

export function useContent(): { language: Language; c: SiteContent } {
  const { language } = useLanguage();
  return { language, c: CONTENT[language] };
}

export type { ProductId, SiteContent } from "./types";
