import { useParams } from "react-router-dom";
import type { Language } from "../contexts/LanguageContext";
import { DEUTSCHDA_APP, DEUTSCHDA_LINKS, FEATURE_ORDER, SCREEN_ORDER, getDeutschDaContent } from "../data/deutschda";
import { MEINHOTEL_APP, MEINHOTEL_PATHS, MODULE_ORDER, getMeinHotelContent } from "../data/meinhotel";
import { useSEO } from "../hooks/useSEO";
import { getPath } from "../utils/routes";
import { createBreadcrumbSchema, createSoftwareApplicationSchema } from "../utils/seo";
import { useContent } from "./content";
import { REFERENCES } from "./content/references";
import { Closing } from "./Home";
import { NotFound } from "./Pages";
import { Crumb, More, Outside } from "./parts";
import { FURESART_SHOT, MEINHOTEL_SHOTS, deutschdaShot } from "./shots";

type Piece = { title: string; description: string };

const Texts = ({ items, three, heading: Heading = "h3" }: { items: Piece[]; three?: boolean; heading?: "h2" | "h3" }) => (
  <ul className={`texts${three ? " three" : ""}`}>
    {items.map((item) => <li key={item.title}><Heading>{item.title}</Heading><p>{item.description}</p></li>)}
  </ul>
);

const Ticks = ({ items }: { items: string[] }) => <ul className="ticks">{items.map((item) => <li key={item}>{item}</li>)}</ul>;

function Status({ content }: { content: { statusHeading: string; statusLiveLabel: string; statusNextLabel: string; statusLive: string[]; statusNext: string[]; statusNote: string } }) {
  return (
    <section className="part">
      <h2>{content.statusHeading}</h2>
      <div className="texts">
        <div><h3>{content.statusLiveLabel}</h3><Ticks items={content.statusLive} /></div>
        <div><h3>{content.statusNextLabel}</h3><Ticks items={content.statusNext} /></div>
      </div>
      <p className="notice">{content.statusNote}</p>
    </section>
  );
}

function Technology({ content }: { content: { techHeading: string; techIntro: string; tech: { title: string; items: string[] }[] } }) {
  return (
    <section className="part">
      <h2>{content.techHeading}</h2>
      <p className="soft">{content.techIntro}</p>
      <ul className="texts">{content.tech.map((group) => <li key={group.title}><h3>{group.title}</h3><p>{group.items.join(", ")}</p></li>)}</ul>
    </section>
  );
}

function Audiences({ content }: { content: { audienceHeading: string; audiences: { title: string; body: string; bullets: string[] }[] } }) {
  return (
    <section className="part">
      <h2>{content.audienceHeading}</h2>
      <div className="texts">
        {content.audiences.map((audience) => <div key={audience.title}><h3>{audience.title}</h3><p>{audience.body}</p><Ticks items={audience.bullets} /></div>)}
      </div>
    </section>
  );
}

function useProductHead(language: Language, paths: Partial<Record<Language, string>>, path: string, title: string, seo: { title: string; description: string }, sameAs: string, category?: string) {
  const { c } = useContent();
  useSEO({
    title: seo.title,
    description: seo.description,
    canonicalPath: path,
    language,
    alternates: (Object.entries(paths) as [Language, string][]).map(([hrefLang, target]) => ({ hrefLang, path: target })),
    structuredData: [
      createSoftwareApplicationSchema({ name: title, description: seo.description, url: path, sameAs, applicationCategory: category }),
      createBreadcrumbSchema([
        { name: c.nav.home, path: getPath(language, "home") },
        { name: c.nav.work, path: getPath(language, "projects") },
        { name: title, path },
      ]),
    ],
  });
}

export function MeinHotel() {
  const { language, c } = useContent();
  const content = getMeinHotelContent(language);
  useProductHead(language, MEINHOTEL_PATHS, MEINHOTEL_PATHS[language], content.title, content.seo, MEINHOTEL_APP.appUrl);
  return (
    <>
      <div className="page wrap">
        <Crumb to={getPath(language, "projects")}>{content.backToProjects}</Crumb>
        <div className="intro">
          <h1>{content.title}</h1>
          <p className="lead">{content.tagline}</p>
          <div className="buttons"><a className="button" href={MEINHOTEL_APP.demoUrl} target="_blank" rel="noopener">{content.ctaDemo}<Outside /></a></div>
        </div>
        <div className="part shots wide">
          <div className="shot"><img src={MEINHOTEL_SHOTS.reception} width="1440" height="900" alt={content.modules.reception.title} /></div>
          <div className="shot"><img src={MEINHOTEL_SHOTS.dashboard} width="1440" height="900" loading="lazy" alt={content.modules.reports.title} /></div>
          <div className="shot"><img src={MEINHOTEL_SHOTS.housekeeping} width="1440" height="900" loading="lazy" alt={content.modules.housekeeping.title} /></div>
        </div>
        <p className="story" style={{ marginTop: "3rem" }}>{content.intro}</p>
        <section className="part access">
          <div><h2>{content.demo.heading}</h2><p>{content.demo.body}</p><p className="soft">{content.demo.note}</p></div>
          <div>
            <dl>
              <div><dt>{content.demo.addressLabel}</dt><dd><a href={MEINHOTEL_APP.demoUrl} target="_blank" rel="noopener">{MEINHOTEL_APP.demoUrl.replace("https://", "")}</a></dd></div>
              <div><dt>{content.demo.userLabel}</dt><dd>{MEINHOTEL_APP.demoEmail}</dd></div>
              <div><dt>{content.demo.passwordLabel}</dt><dd>{MEINHOTEL_APP.demoPassword}</dd></div>
            </dl>
            <p className="soft">{content.demo.loginHint} <a href={MEINHOTEL_APP.loginUrl} target="_blank" rel="noopener">{content.ctaLogin}</a></p>
          </div>
        </section>
        <section className="part"><h2>{content.modulesHeading}</h2><p className="soft">{content.modulesIntro}</p><Texts three items={MODULE_ORDER.map((id) => content.modules[id])} /></section>
        <section className="part"><h2>{content.flowHeading}</h2><p className="soft">{content.flowIntro}</p><Texts items={content.flow} /></section>
        <Status content={content} />
        <Audiences content={content} />
        <Technology content={content} />
      </div>
      <Closing title={content.finalHeading} text={content.finalBody} key={c.nav.home} />
    </>
  );
}

export function DeutschDa() {
  const { language, c } = useContent();
  const content = getDeutschDaContent(language);
  const { ru: _english, ...paths } = DEUTSCHDA_LINKS;
  useProductHead(language, paths, DEUTSCHDA_LINKS[language], content.title, content.seo, DEUTSCHDA_APP.url, "EducationalApplication");
  return (
    <>
      <div className="page wrap">
        <Crumb to={getPath(language, "projects")}>{content.backToProjects}</Crumb>
        <div className="intro">
          <h1>{content.title}</h1>
          <p className="lead">{content.tagline}</p>
          <div className="buttons"><a className="button" href={DEUTSCHDA_APP.url} target="_blank" rel="noopener">{content.ctaOpen}<Outside /></a></div>
        </div>
        <p className="story">{content.intro}</p>
        <section className="part">
          <h2>{content.screensHeading}</h2>
          <p className="soft">{content.screensIntro}</p>
          <div className="shots phones">
            {SCREEN_ORDER.map((id) => (
              <figure key={id}><img src={deutschdaShot(id, language)} loading="lazy" alt={content.screens[id].alt} /><figcaption>{content.screens[id].caption}</figcaption></figure>
            ))}
          </div>
        </section>
        <section className="part"><h2>{content.featuresHeading}</h2><p className="soft">{content.featuresIntro}</p><Texts three items={FEATURE_ORDER.map((id) => content.features[id])} /></section>
        <section className="part">
          <h2>{content.levelsHeading}</h2>
          <p className="soft">{content.levelsIntro}</p>
          <Texts items={content.levels.map((level) => ({ title: `${level.level}: ${level.title}`, description: level.description }))} />
        </section>
        <Audiences content={content} />
        <section className="part"><h2>{content.principlesHeading}</h2><Texts three items={content.principles} /></section>
        <Status content={content} />
        <Technology content={content} />
      </div>
      <Closing title={content.finalHeading} text={content.finalBody} key={c.nav.home} />
    </>
  );
}

/** German detail pages; ids without a text are not served. */
export function ReferencePage() {
  const { id = "" } = useParams();
  const reference = REFERENCES[id];
  return reference ? <Reference id={id} /> : <NotFound />;
}

function Reference({ id }: { id: string }) {
  const { c } = useContent();
  const reference = REFERENCES[id];
  const list = getPath("de", "projects");
  const path = `${list}/${id}`;
  useSEO({
    title: `${reference.name} | Fures Tech`,
    description: reference.lead,
    canonicalPath: path,
    language: "de",
    alternates: [{ hrefLang: "de", path }],
    structuredData: [createBreadcrumbSchema([{ name: c.nav.home, path: "/de" }, { name: c.work.title, path: list }, { name: reference.name, path }])],
  });
  return (
    <>
      <div className="page wrap">
        <Crumb to={list}>{c.work.all}</Crumb>
        <div className="intro"><h1>{reference.name}</h1><p className="lead">{reference.lead}</p></div>
        {reference.status && <p className="notice">{reference.status}</p>}
        {reference.visit && <p style={{ marginTop: "1.25rem" }}><More target={{ href: reference.visit.href }}>{reference.visit.label}</More></p>}
        {id === "furesart" && <div className="part shot"><img src={FURESART_SHOT} width="1440" height="900" loading="lazy" alt="Startseite der FuresArt-Galerie" /></div>}
        <section className="part"><Texts heading="h2" items={reference.sections.map(({ title, text }) => ({ title, description: text }))} /></section>
      </div>
      <Closing title={c.work.similarTitle} text={c.work.similarText} />
    </>
  );
}
