import type { ReactNode, SVGProps } from "react";
import { Link } from "react-router-dom";
import { useSEO, type SEOConfig } from "../hooks/useSEO";
import { createBreadcrumbSchema } from "../utils/seo";
import { getPath, type PageKey } from "../utils/routes";
import { useContent } from "./content";
import type { PageMeta } from "./content/types";

const icon = (children: ReactNode) => (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    {children}
  </svg>
);

export const Arrow = icon(<path d="M4 12.4c5.2-.6 10.4-.6 15.5-.2M14 6.6l5.7 5.6-5.9 5.3" />);
export const Outside = icon(<path d="M7.5 6.8c3.2-.3 6.4-.3 9.5-.1.3 3.2.3 6.3 0 9.5M16.6 7.1 6.4 17.5" />);
export const Chevron = icon(<path d="m5 9 7 6.5L19 9" strokeWidth="2.4" />);
export const Moon = icon(<path d="M19.5 14.2A8 8 0 0 1 9.7 4.4a8 8 0 1 0 9.8 9.8Z" />);
export const Sun = icon(<><circle cx="12" cy="12" r="4.2" /><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4" /></>);
export const Menu = icon(<path d="M4 8.2c5.3-.3 10.7-.3 16 0M4 15.8c5.3.3 10.7.3 16 0" />);
export const Close = icon(<path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />);

type Target = { to: string } | { href: string };

/** Internal targets stay in the app, everything else opens as a normal link. */
export function Go({ target, className, children }: { target: Target; className?: string; children: ReactNode }) {
  if ("to" in target) return <Link className={className} to={target.to}>{children}</Link>;
  const outside = /^https?:/.test(target.href);
  return (
    <a className={className} href={target.href} {...(outside ? { target: "_blank", rel: "noopener" } : {})}>
      {children}
    </a>
  );
}

export function More({ target, children }: { target: Target; children: ReactNode }) {
  return (
    <Go target={target} className="more">
      {children}
      {"to" in target ? <Arrow /> : <Outside />}
    </Go>
  );
}

/** Head of a page that exists in the route table: title, canonical, hreflang and breadcrumb. */
export function usePageHead(page: PageKey, meta: PageMeta, extra: Partial<SEOConfig> = {}) {
  const { language, c } = useContent();
  const path = getPath(language, page);
  const crumbs = [
    { name: c.nav.home, path: getPath(language, "home") },
    ...(page === "home" ? [] : [{ name: meta.title.split(/[|:]/)[0].trim(), path }]),
  ];
  useSEO({
    ...meta,
    canonicalPath: path,
    language,
    ...extra,
    structuredData: [...(extra.structuredData ?? []), ...(page === "home" ? [] : [createBreadcrumbSchema(crumbs)])],
  });
}

export function Crumb({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="crumb" to={to}><Arrow />{children}</Link>;
}
