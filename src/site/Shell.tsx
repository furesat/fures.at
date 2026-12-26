import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { LANGUAGE_META, SUPPORTED_LANGUAGES, type Language } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import { DEUTSCHDA_LINKS } from "../data/deutschda";
import { MEINHOTEL_PATHS } from "../data/meinhotel";
import { getPath, isRouteAvailable, mapRouteToLanguage, type PageKey } from "../utils/routes";
import { normalizePath } from "../utils/seo";
import { Chevron, Close, Menu, Moon, Sun } from "./parts";
import { useContent } from "./content";
import helper from "./singra-helfer.js?url";

const MAIN: PageKey[] = ["services", "projects", "about", "blog", "contact"];

/** The same page in another language, or that language's closest overview when there is none. */
function counterpart(path: string, target: Language): string {
  const clean = normalizePath(path);
  for (const paths of [MEINHOTEL_PATHS, DEUTSCHDA_LINKS]) {
    if (Object.values(paths).includes(clean)) return paths[target];
  }
  const mapped = mapRouteToLanguage(clean, target);
  if (mapped) return mapped;
  for (const page of ["projects", "blog"] as const) {
    if (SUPPORTED_LANGUAGES.some((language) => clean.startsWith(`${getPath(language, page)}/`))) return getPath(target, page);
  }
  return getPath(target, "home");
}

function Languages({ onPick }: { onPick?: () => void }) {
  const { language } = useContent();
  const { pathname } = useLocation();
  return (
    <>
      {SUPPORTED_LANGUAGES.map((item) => (
        <li key={item}>
          <Link to={counterpart(pathname, item)} lang={item} hrefLang={item} aria-current={item === language ? "true" : undefined} onClick={onPick}>
            {LANGUAGE_META[item].label}
          </Link>
        </li>
      ))}
    </>
  );
}

function ThemeButton() {
  const { c } = useContent();
  const { theme, toggle } = useTheme();
  const label = theme === "dark" ? c.nav.toLight : c.nav.toDark;
  return (
    <button type="button" className="icon theme" onClick={toggle} aria-label={label} title={label}>
      {theme === "dark" ? <Sun /> : <Moon />}
    </button>
  );
}

function Header({ over }: { over: boolean }) {
  const { language, c } = useContent();
  const { pathname } = useLocation();
  const [moved, setMoved] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const tongue = useRef<HTMLDetailsElement>(null);
  const label: Partial<Record<PageKey, string>> = {
    services: c.nav.services, projects: c.nav.work, about: c.nav.about, blog: c.nav.blog, contact: c.nav.contact,
  };

  useEffect(() => {
    const check = () => setMoved(window.scrollY > 24);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  useEffect(() => {
    menu.current?.close();
    if (tongue.current) tongue.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const leave = (event: Event) => {
      const box = tongue.current;
      if (!box?.open) return;
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !box.contains(event.target as Node)) box.open = false;
    };
    document.addEventListener("click", leave);
    document.addEventListener("keydown", leave);
    return () => {
      document.removeEventListener("click", leave);
      document.removeEventListener("keydown", leave);
    };
  }, []);

  const links = (
    <ul>
      {MAIN.map((page) => (
        <li key={page}><NavLink to={getPath(language, page)}>{label[page]}</NavLink></li>
      ))}
    </ul>
  );
  const logo = <Link className="logo" to={getPath(language, "home")} aria-label={`Fures Tech, ${c.nav.home}`} />;

  return (
    <header className={`head${over ? " over" : ""}${moved ? " moved" : ""}`}>
      <div className="wrap">
        {logo}
        <nav className="main" aria-label="Fures Tech">{links}</nav>
        <div className="tools">
          <details className="tongue" ref={tongue}>
            <summary aria-label={`${c.nav.language}: ${LANGUAGE_META[language].label}`}>{LANGUAGE_META[language].short}<Chevron /></summary>
            <ul><Languages /></ul>
          </details>
          <ThemeButton />
          <Link className="button" to={getPath(language, "contact")}>{c.nav.talk}</Link>
          <button type="button" className="icon burger" aria-label={c.nav.menu} onClick={() => menu.current?.showModal()}><Menu /></button>
        </div>
      </div>
      <dialog className="sheet" ref={menu} aria-label={c.nav.menu}>
        <div className="row">
          {logo}
          <ThemeButton />
          <button type="button" className="icon" aria-label={c.nav.close} onClick={() => menu.current?.close()}><Close /></button>
        </div>
        <nav aria-label="Fures Tech">{links}</nav>
        <div className="end">
          <Link className="button" to={getPath(language, "contact")}>{c.nav.talk}</Link>
          <ul className="langs"><Languages /></ul>
        </div>
      </dialog>
    </header>
  );
}

function Footer({ plain }: { plain: boolean }) {
  const { language, c } = useContent();
  const columns: { page: PageKey; label: string }[][] = [
    [
      { page: "services", label: c.nav.services }, { page: "projects", label: c.nav.work },
      { page: "blog", label: c.nav.blog }, { page: "campaigns", label: c.nav.campaigns },
    ],
    [
      { page: "about", label: c.nav.about }, { page: "team", label: c.nav.team },
      { page: "faq", label: c.nav.faq }, { page: "contact", label: c.nav.contact },
    ],
    [
      { page: "imprint", label: c.nav.imprint }, { page: "privacy", label: c.nav.privacy },
      { page: "cookies", label: c.nav.cookies }, { page: "legal", label: c.nav.legal },
    ],
  ];
  return (
    <footer className={`foot${plain ? " plain" : ""}`}>
      <div className="wrap">
        <div className="top">
          <div>
            <Link className="logo" to={getPath(language, "home")} aria-label={`Fures Tech, ${c.nav.home}`} />
            <p>{c.footer.line}</p>
            <p><a href="mailto:office@fures.tech">office@fures.tech</a></p>
            <p><a href="https://www.instagram.com/fures.at/" target="_blank" rel="noopener">Instagram</a>: {c.footer.instagram}</p>
          </div>
          {columns.map((column, index) => (
            <ul key={index}>
              {column.filter(({ page }) => isRouteAvailable(language, page)).map(({ page, label }) => (
                <li key={page}><Link to={getPath(language, page)}>{label}</Link></li>
              ))}
            </ul>
          ))}
        </div>
        <div className="bottom">
          <p>© 2026 Fures Tech. {c.footer.rights}.</p>
          <p className="project">
            {c.footer.project[0]} <a href="https://tourismusverband.net/" target="_blank" rel="noopener">Tourismus Förder Verband</a>{c.footer.project[1]}
          </p>
        </div>
      </div>
    </footer>
  );
}

declare global {
  interface Window { singraHelfer?: { set(v: { lang?: string }): void; open(): void } }
}

/** The Singra chat. Loaded after the page is ready; the file comes unchanged from the Singra repository (nous/src/site_widget). */
function useHelper(language: Language) {
  useEffect(() => {
    if (window.singraHelfer) return window.singraHelfer.set({ lang: language });
    if (document.getElementById("singra-helfer")) {
      document.getElementById("singra-helfer")!.dataset.lang = language;
      return;
    }
    const timer = setTimeout(() => {
      const s = document.createElement("script");
      s.id = "singra-helfer";
      s.src = helper;
      Object.assign(s.dataset, { lang: language, mail: "office@fures.tech", sie: "1", bottom: "76px" });
      document.head.append(s);
    }, 1500);
    return () => clearTimeout(timer);
  }, [language]);
}

export function Shell({ children }: { children: ReactNode }) {
  const { language, c } = useContent();
  const { pathname, hash } = useLocation();
  const home = normalizePath(pathname) === getPath(language, "home");
  const first = useRef(true);
  useHelper(language);

  // A new page starts at the top, and screen readers continue from its heading.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (hash) return;
    window.scrollTo(0, 0);
    document.getElementById("content")?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#content">{c.nav.skip}</a>
      <Header over={home} />
      <main id="content" tabIndex={-1} style={{ outline: "none" }}>{children}</main>
      <Footer plain={!home} />
    </>
  );
}
