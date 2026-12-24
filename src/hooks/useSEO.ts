import { createContext, useContext, useEffect } from "react";
import { DEFAULT_LANGUAGE, LANGUAGE_META, SUPPORTED_LANGUAGES, type Language } from "../contexts/LanguageContext";
import { DEFAULT_OG_IMAGE, buildAbsoluteUrl, buildLanguageAlternates } from "../utils/seo";

interface AlternateLink { hrefLang: string; path: string }

export interface SEOConfig {
  title: string;
  description: string;
  canonicalPath: string;
  language: Language;
  robots?: string;
  alternates?: AlternateLink[];
  image?: string;
  type?: "website" | "article";
  structuredData?: Record<string, unknown>[];
}

export type HeadTag = { tag: "meta" | "link"; attributes: Record<string, string> };
export interface Head { title: string; tags: HeadTag[]; structuredData: Record<string, unknown>[] }

/** One description of the page head, used by the browser and by the prerendered HTML alike. */
export function buildHead(config: SEOConfig): Head {
  const { title, description, canonicalPath, language, robots = "index, follow", type = "website" } = config;
  const canonical = buildAbsoluteUrl(canonicalPath);
  const image = buildAbsoluteUrl(config.image ?? DEFAULT_OG_IMAGE.replace("/de.", `/${language}.`));
  const indexed = !robots.startsWith("noindex");
  const alternates = indexed ? [...(config.alternates ?? buildLanguageAlternates(canonicalPath))] : [];

  // English is the neutral page for visitors no alternate fits; pages without
  // an English version point x-default at themselves.
  if (alternates.length > 0) {
    const neutral = alternates.find((item) => item.hrefLang === LANGUAGE_META.en.hrefLang) ?? alternates[0];
    alternates.push({ hrefLang: "x-default", path: neutral.path });
  }

  const meta = (key: "name" | "property", name: string, content: string): HeadTag => ({
    tag: "meta",
    attributes: { [key]: name, content },
  });

  return {
    title,
    tags: [
      meta("name", "description", description),
      meta("name", "robots", robots),
      ...(indexed ? [{ tag: "link" as const, attributes: { rel: "canonical", href: canonical } }] : []),
      ...alternates.map((item) => ({
        tag: "link" as const,
        attributes: { rel: "alternate", hreflang: item.hrefLang, href: buildAbsoluteUrl(item.path) },
      })),
      meta("property", "og:title", title),
      meta("property", "og:description", description),
      meta("property", "og:type", type),
      meta("property", "og:url", canonical),
      meta("property", "og:image", image),
      meta("property", "og:site_name", "Fures Tech"),
      meta("property", "og:locale", (LANGUAGE_META[language] ?? LANGUAGE_META[DEFAULT_LANGUAGE]).locale),
      ...SUPPORTED_LANGUAGES.filter((other) => other !== language).map((other) =>
        meta("property", "og:locale:alternate", LANGUAGE_META[other].locale)
      ),
      meta("name", "twitter:card", "summary_large_image"),
      meta("name", "twitter:title", title),
      meta("name", "twitter:description", description),
      meta("name", "twitter:image", image),
    ],
    structuredData: config.structuredData ?? [],
  };
}

/** During prerendering the page hands its head to this collector instead of to `document`. */
export const HeadCollector = createContext<((head: Head) => void) | null>(null);

export function useSEO(config: SEOConfig) {
  const collect = useContext(HeadCollector);
  const head = buildHead(config);
  collect?.(head);
  const key = JSON.stringify(head);

  useEffect(() => {
    const { title, tags, structuredData } = JSON.parse(key) as Head;
    document.title = title;
    document.head.querySelectorAll("[data-managed='seo']").forEach((element) => element.remove());
    for (const { tag, attributes } of tags) {
      const element = document.createElement(tag);
      Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
      element.dataset.managed = "seo";
      document.head.appendChild(element);
    }
    if (structuredData.length > 0) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.managed = "seo";
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [key]);
}
