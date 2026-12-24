import type { Language } from '../contexts/LanguageContext';

export type PageKey =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'team'
  | 'faq'
  | 'contact'
  | 'blog'
  | 'campaigns'
  | 'privacy'
  | 'cookies'
  | 'legal'
  | 'imprint';

export const LANGUAGE_ROUTES: Record<Language, Record<PageKey, string>> = {
  tr: {
    home: '/tr',
    about: '/tr/hakkimizda',
    services: '/tr/hizmetler',
    projects: '/tr/projeler',
    team: '/tr/ekip',
    faq: '/tr/sss',
    contact: '/tr/iletisim',
    blog: '/tr/blog',
    campaigns: '/tr/kampanyalar',
    privacy: '/tr/gizlilik-politikasi',
    cookies: '/tr/cerez-politikasi',
    legal: '/tr/kvkk-aydinlatma-metni',
    imprint: '/tr/kunye',
  },
  en: {
    home: '/en',
    about: '/en/about',
    services: '/en/services',
    projects: '/en/projects',
    team: '/en/team',
    faq: '/en/faq',
    contact: '/en/contact',
    blog: '/en/blog',
    campaigns: '/en/campaigns',
    privacy: '/en/privacy-policy',
    cookies: '/en/cookie-policy',
    legal: '/en/gdpr-disclosure',
    imprint: '/en/imprint',
  },
  ru: {
    home: '/ru',
    about: '/ru/about',
    services: '/ru/services',
    projects: '/ru/projects',
    team: '/ru/team',
    faq: '/ru/faq',
    contact: '/ru/contact',
    blog: '/ru/blog',
    campaigns: '/ru/campaigns',
    privacy: '/ru/privacy-policy',
    cookies: '/ru/cookie-policy',
    legal: '/ru/gdpr-disclosure',
    imprint: '/ru/imprint',
  },
  de: {
    home: '/de',
    about: '/de/ueber-uns',
    services: '/de/leistungen',
    projects: '/de/referenzen',
    team: '/de/team',
    faq: '/de/faq',
    contact: '/de/kontakt',
    blog: '/de/blog',
    campaigns: '/de/kampagnen',
    privacy: '/de/datenschutz',
    cookies: '/de/cookies',
    legal: '/de/datenschutzhinweis',
    imprint: '/de/impressum',
  },
};

export function getPath(lang: Language, page: PageKey): string {
  return LANGUAGE_ROUTES[lang][page];
}

/**
 * Routes that exist in LANGUAGE_ROUTES but are not served for that locale.
 * Campaigns are written in Turkish only, so the other locales must never link
 * them or announce them as an hreflang alternate. The separate "legal" notice
 * covers the Turkish KVKK only; elsewhere the address leads to the privacy page.
 */
const UNAVAILABLE_ROUTES: Partial<Record<Language, PageKey[]>> = {
  de: ['campaigns', 'legal'],
  en: ['campaigns', 'legal'],
  ru: ['campaigns', 'legal'],
};

export function isRouteAvailable(lang: Language, page: PageKey): boolean {
  return !UNAVAILABLE_ROUTES[lang]?.includes(page);
}

const LOCALE_PREFIX_PATTERN = new RegExp(`^/(${Object.keys(LANGUAGE_ROUTES).join('|')})(?=/|$)`);

/** Returns the locale a path is prefixed with, or null for unprefixed paths. */
export function languageFromPath(path: string): Language | null {
  const match = path.match(LOCALE_PREFIX_PATTERN);
  return match ? (match[1] as Language) : null;
}

/** Finds the page a path belongs to, in whichever locale declares it. */
export function pageKeyFromPath(path: string): PageKey | null {
  for (const lang of Object.keys(LANGUAGE_ROUTES) as Language[]) {
    const routes = LANGUAGE_ROUTES[lang];
    for (const page of Object.keys(routes) as PageKey[]) {
      if (routes[page] === path) return page;
    }
  }
  return null;
}

/**
 * Translates a known route into another locale. Returns null when the path is
 * not a catalogued route (blog and campaign detail slugs differ per language,
 * so they must never be mapped by guessing) or when the target locale does not
 * serve that page.
 */
export function mapRouteToLanguage(path: string, target: Language): string | null {
  const page = pageKeyFromPath(path);
  if (!page) return null;
  if (!isRouteAvailable(target, page)) return null;
  return LANGUAGE_ROUTES[target][page];
}
