import type { ReactNode } from "react";
import { getPath } from "../utils/routes";
import { createOrganizationSchema, createWebsiteSchema } from "../utils/seo";
import { MEINHOTEL_APP } from "../data/meinhotel";
import { Go, More, usePageHead } from "./parts";
import { PRODUCT_ORDER, PROJECTS, productLink, projectLink } from "./content/projects";
import { useContent } from "./content";
import { Link } from "react-router-dom";
import rock from "./img/massif.webp";
import rockSmall from "./img/massif-s.webp";
import front from "./img/vorne.svg";
import post from "./img/beitrag-2412.webp";
import { MEINHOTEL_SHOTS } from "./shots";

export function Home() {
  const { language, c } = useContent();
  const contact = getPath(language, "contact");
  usePageHead("home", c.meta.home, {
    structuredData: [createOrganizationSchema(c.organisation), createWebsiteSchema(c.meta.home.description)],
  });

  const { day } = c;
  const scenes: ReactNode[] = [
    <div className="sheet-paper letter">
      <p className="from">{day.mail.from}</p>
      <blockquote>{day.mail.question}</blockquote>
      <div className="draft"><strong>{day.mail.draftLabel}</strong><p>{day.mail.draft}</p></div>
      <div className="acts" aria-hidden="true"><span>{day.mail.send}</span><span>{day.mail.change}</span></div>
    </div>,
    <ul className="talk">
      <li className="guest">{day.chat.ask1}</li>
      <li className="assistant">{day.chat.answer1}</li>
      <li className="guest">{day.chat.ask2}</li>
      <li className="assistant">{day.chat.answer2}</li>
    </ul>,
    <div className="sheet-paper rooms">
      <strong>{day.rooms.label}</strong>
      <ul>
        {day.rooms.rows.map((row) => <li key={row.room}><b>{row.room}</b><span>{row.note}</span><em>{row.state}</em></li>)}
      </ul>
    </div>,
    <div className="print">
      <img src={post} width="800" height="1000" loading="lazy" alt={day.post.alt} />
      <a href="https://www.instagram.com/fures.at/" target="_blank" rel="noopener">{day.post.link}</a>
    </div>,
    <div className="ask">
      <p>{day.evening.ask}</p>
      <p>{day.evening.answer}</p>
      <p>{day.evening.source}</p>
    </div>,
  ];

  const main = c.products.items.meinhotel;

  return (
    <>
      <section className="hero">
        <div className="scene" role="img" aria-label={c.hero.picture}>
          <div className="far">
            <img className="rock" src={rock} srcSet={`${rockSmall} 1440w, ${rock} 2880w`} sizes="(max-width: 48rem) 200vw, 100vw" alt="" {...{ fetchpriority: "high" }} style={{ position: "absolute", width: "100%" }} />
          </div>
          <div className="haze" />
          <img className="front" src={front} alt="" />
          <div className="shade" />
        </div>
        <div className="wrap">
          <h1>{c.hero.title}</h1>
          <p>{c.hero.text}</p>
          <div className="buttons">
            <Link className="button" to={contact}>{c.hero.primary}</Link>
            <a className="button quiet" href={MEINHOTEL_APP.demoUrl} target="_blank" rel="noopener">{c.hero.secondary}</a>
          </div>
        </div>
      </section>

      <section className="band offers">
        <div className="wrap">
          <h2>{c.services.title}</h2>
          <p className="lead">{c.services.intro}</p>
          <ol>{c.services.items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol>
          <More target={{ to: getPath(language, "services") }}>{c.services.more}</More>
        </div>
      </section>

      <div className="day-head wrap">
        <h2>{day.title}</h2>
        <p className="lead">{day.intro}</p>
      </div>
      <div>
        {day.moments.map((moment, index) => (
          <section className={`hour h${index + 1}`} key={moment.time}>
            <div className="wrap">
              <div className="told">
                <time>{moment.time}</time>
                <h3>{moment.title}</h3>
                <p>{moment.text}</p>
                <dl>
                  <div><dt>{day.aiLabel}</dt><dd>{moment.ai}</dd></div>
                  <div><dt>{day.youLabel}</dt><dd>{moment.you}</dd></div>
                </dl>
              </div>
              {scenes[index]}
            </div>
          </section>
        ))}
      </div>

      <section className="band made">
        <div className="wrap">
          <h2>{c.products.title}</h2>
          <p className="lead">{c.products.intro}</p>
          <div className="made-main">
            <div>
              <h3>{main.name}</h3>
              <span className="state">{main.state}</span>
              <p>{main.text}</p>
              <More target={productLink("meinhotel", language)!}>{main.more}</More>
            </div>
            <div className="shot"><img src={MEINHOTEL_SHOTS.reception} width="1440" height="900" loading="lazy" alt="MeinHotel" /></div>
          </div>
          <ul className="made-rest">
            {PRODUCT_ORDER.filter((id) => id !== "meinhotel").map((id) => {
              const item = c.products.items[id];
              const target = productLink(id, language);
              return (
                <li key={id}>
                  <h3>{item.name}</h3>
                  <span className="state">{item.state}</span>
                  <p>{item.text}</p>
                  {target && <More target={target}>{item.more}</More>}
                </li>
              );
            })}
          </ul>
          <div className="made-more">
            {(["client", "app", "event"] as const).map((kind) => (
              <section key={kind}>
                <h3>{{ client: c.work.clients, app: c.work.apps, event: c.work.events }[kind]}</h3>
                <ul>
                  {PROJECTS.filter((project) => project.kind === kind).map((project) => {
                    const target = projectLink(project, language);
                    const { name } = project.text[language];
                    return <li key={project.id}>{target ? <Go target={target}>{name}</Go> : name}</li>;
                  })}
                </ul>
              </section>
            ))}
          </div>
          <More target={{ to: getPath(language, "projects") }}>{c.products.all}</More>
        </div>
      </section>

      <Start />

      <section className="band rules">
        <div className="wrap">
          <h2>{c.rules.title}</h2>
          <ul>{c.rules.items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
        </div>
      </section>

      <Closing />
    </>
  );
}

export function Start() {
  const { c } = useContent();
  return (
    <section className="band wrap">
      <h2>{c.start.title}</h2>
      <ol className="steps">{c.start.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
    </section>
  );
}

export function Closing({ title, text }: { title?: string; text?: string }) {
  const { language, c } = useContent();
  return (
    <section className="closing wrap">
      <h2>{title ?? c.closing.title}</h2>
      <p>{text ?? c.closing.text}</p>
      <Link className="button" to={getPath(language, "contact")}>{c.closing.button}</Link>
    </section>
  );
}
