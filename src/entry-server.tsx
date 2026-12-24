import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { SUPPORTED_LANGUAGES } from "./contexts/LanguageContext";
import { DEUTSCHDA_LINKS } from "./data/deutschda";
import { MEINHOTEL_PATHS } from "./data/meinhotel";
import { HeadCollector, type Head } from "./hooks/useSEO";
import { REFERENCES } from "./site/content/references";
import { DataSource, type DataReader } from "./site/data";
import { getPath, isRouteAvailable, LANGUAGE_ROUTES, type PageKey } from "./utils/routes";

export { SITE_URL } from "./utils/seo";

export function render(url: string, read: DataReader) {
  let head: Head | null = null;
  const html = renderToString(
    <StrictMode>
      <HeadCollector.Provider value={(value) => { head = value; }}>
        <DataSource.Provider value={read}>
          <StaticRouter location={url}><App /></StaticRouter>
        </DataSource.Provider>
      </HeadCollector.Provider>
    </StrictMode>
  );
  return { html, head: head as Head | null };
}

/** All fixed pages. Articles are added from the content files. */
export function fixedPages(): string[] {
  return SUPPORTED_LANGUAGES.flatMap((language) => [
    ...(Object.keys(LANGUAGE_ROUTES[language]) as PageKey[])
      .filter((page) => isRouteAvailable(language, page))
      .map((page) => getPath(language, page)),
    MEINHOTEL_PATHS[language],
    ...(language === "ru" ? [] : [DEUTSCHDA_LINKS[language]]),
    ...(language === "de" ? Object.keys(REFERENCES).map((id) => `${getPath("de", "projects")}/${id}`) : []),
  ]);
}
