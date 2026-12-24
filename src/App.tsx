import type { ReactElement } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { LanguageProvider, SUPPORTED_LANGUAGES, type Language } from "./contexts/LanguageContext";
import { DEUTSCHDA_LINKS } from "./data/deutschda";
import { MEINHOTEL_PATHS } from "./data/meinhotel";
import { Article, ArticleList } from "./site/Articles";
import { Home } from "./site/Home";
import { About, Contact, Cookies, Imprint, Kvkk, NotFound, Privacy, Questions, Services, Team, Work } from "./site/Pages";
import { DeutschDa, MeinHotel, ReferencePage } from "./site/Products";
import { Shell } from "./site/Shell";
import { getPath, isRouteAvailable, type PageKey } from "./utils/routes";

const PAGES: Record<PageKey, ReactElement> = {
  home: <Home />,
  about: <About />,
  services: <Services />,
  projects: <Work />,
  team: <Team />,
  faq: <Questions />,
  contact: <Contact />,
  blog: <ArticleList kind="blog" />,
  campaigns: <ArticleList kind="campaigns" />,
  privacy: <Privacy />,
  cookies: <Cookies />,
  legal: <Kvkk />,
  imprint: <Imprint />,
};

/** Every language has the same pages; utils/routes.ts holds their addresses. */
function routesFor(language: Language) {
  const page = (path: string, element: ReactElement) => (
    <Route key={path} path={path} element={<LanguageProvider language={language}><Shell>{element}</Shell></LanguageProvider>} />
  );
  return [
    ...(Object.keys(PAGES) as PageKey[])
      .filter((key) => isRouteAvailable(language, key))
      .map((key) => page(getPath(language, key), PAGES[key])),
    page(MEINHOTEL_PATHS[language], <MeinHotel />),
    ...(language === "ru" ? [] : [page(DEUTSCHDA_LINKS[language], <DeutschDa />)]),
    ...(language === "de" ? [page(`${getPath("de", "projects")}/:id`, <ReferencePage />)] : []),
    page(`${getPath(language, "blog")}/:slug`, <Article kind="blog" />),
    ...(isRouteAvailable(language, "campaigns") ? [page(`${getPath(language, "campaigns")}/:slug`, <Article kind="campaigns" />)] : []),
    page(`/${language}/*`, <NotFound />),
  ];
}

/** On the website "/" and old addresses never get here: src/_redirects answers them first. */
export default function App() {
  return (
    <Routes>
      {SUPPORTED_LANGUAGES.flatMap(routesFor)}
      <Route path="/" element={<Navigate to="/de" replace />} />
      <Route path="*" element={<LanguageProvider language="en"><Shell><NotFound /></Shell></LanguageProvider>} />
    </Routes>
  );
}
