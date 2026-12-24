import { Link } from "react-router-dom";
import { getPath } from "../utils/routes";
import { createFAQSchema, createOrganizationSchema, createProjectsSchema, createServiceItemList, createTeamSchema } from "../utils/seo";
import { useSEO } from "../hooks/useSEO";
import { useContent } from "./content";
import { COOKIES, IMPRINT, KVKK, PRIVACY, type LegalText } from "./content/legal";
import { PRODUCT_ORDER, PROJECTS, isArchived, productLink, projectLink, type Project } from "./content/projects";
import { AppointmentForm, ContactForm } from "./Forms";
import { Closing, Start } from "./Home";
import { Arrow, Chevron, Go, Outside, usePageHead } from "./parts";

export function Services() {
  const { c } = useContent();
  usePageHead("services", c.meta.services, {
    structuredData: [createServiceItemList(c.services.title, c.services.intro, c.services.items.map((item) => ({ name: item.title, description: item.text })))],
  });
  return (
    <>
      <div className="page wrap" style={{ paddingBottom: 0 }}>
        <div className="intro"><h1>{c.services.title}</h1><p className="lead">{c.services.intro}</p></div>
        <div className="services-list">
          {c.services.items.map((item) => (
            <section className="service" key={item.title}>
              <div><h2>{item.title}</h2><p>{item.text}</p></div>
              <div>
                <strong>{c.services.tasksLabel}</strong>
                <ul>{item.tasks.map((task) => <li key={task}>{task}</li>)}</ul>
                <strong>{c.services.resultLabel}</strong>
                <p>{item.result}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
      <Start />
      <Closing />
    </>
  );
}

function People({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  const { c } = useContent();
  const profiles = ["/gulbeneser/", "/furkanyonat/"];
  return (
    <div className="people">
      {c.team.people.map((person, index) => (
        <article key={person.name}>
          <Heading>{person.name}</Heading>
          <span className="state">{person.role}</span>
          <p>{person.text}</p>
          <a className="more" href={profiles[index]}>{c.team.profile}<Arrow /></a>
        </article>
      ))}
    </div>
  );
}

const teamSchema = (people: { name: string; role: string; text: string }[]) =>
  createTeamSchema(people.map(({ name, role, text }) => ({ name, role, description: text })));

export function About() {
  const { c } = useContent();
  usePageHead("about", c.meta.about, { structuredData: [createOrganizationSchema(c.organisation), teamSchema(c.team.people)] });
  return (
    <>
      <div className="page wrap">
        <div className="intro"><h1>{c.about.title}</h1><p className="lead">{c.about.lead}</p></div>
        <div className="story">{c.about.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
        <section className="part"><h2>{c.team.title}</h2><People /></section>
        <section className="where"><div><h2>{c.about.whereTitle}</h2><p>{c.about.where}</p></div></section>
      </div>
      <Closing />
    </>
  );
}

export function Team() {
  const { c } = useContent();
  usePageHead("team", c.meta.team, { structuredData: [teamSchema(c.team.people)] });
  return (
    <div className="page wrap">
      <div className="intro"><h1>{c.team.title}</h1><p className="lead">{c.team.intro}</p></div>
      <div className="part"><People heading="h2" /></div>
    </div>
  );
}

export function Questions() {
  const { c } = useContent();
  usePageHead("faq", c.meta.faq, { structuredData: [createFAQSchema(c.faq.items.map(({ q, a }) => ({ question: q, answer: a })))] });
  return (
    <>
      <div className="page wrap">
        <div className="intro"><h1>{c.faq.title}</h1></div>
        <div className="questions">
          {c.faq.items.map(({ q, a }) => <details key={q}><summary>{q}<Chevron /></summary><p>{a}</p></details>)}
        </div>
      </div>
      <Closing />
    </>
  );
}

function Row({ name, text, target }: { name: string; text: string; target: ReturnType<typeof projectLink> }) {
  const body = <><h3>{name}</h3><p>{text}</p>{target && ("to" in target ? <Arrow /> : <Outside />)}</>;
  return <li>{target ? <Go className="item" target={target}>{body}</Go> : <div className="item">{body}</div>}</li>;
}

export function Work() {
  const { language, c } = useContent();
  const row = (project: Project) => (
    <Row key={project.id} name={project.text[language].name} text={project.text[language].description} target={projectLink(project, language)} />
  );
  const current = PROJECTS.filter((project) => !isArchived(project, language));
  const archive = PROJECTS.filter((project) => isArchived(project, language));

  usePageHead("projects", c.meta.work, {
    structuredData: [
      createProjectsSchema(
        [
          ...PRODUCT_ORDER.flatMap((id) => {
            const target = productLink(id, language);
            const { name, text } = c.products.items[id];
            return target ? [{ name, description: text, url: "to" in target ? target.to : target.href }] : [];
          }),
          ...current.flatMap((project) => {
            const target = projectLink(project, language);
            return target ? [{ ...project.text[language], url: "to" in target ? target.to : target.href }] : [];
          }),
        ],
        c.work.title,
        c.work.intro
      ),
    ],
  });

  return (
    <>
      <div className="page wrap">
        <div className="intro"><h1>{c.work.title}</h1><p className="lead">{c.work.intro}</p></div>
        <section className="part">
          <h2>{c.work.own}</h2>
          <ul className="list">
            {PRODUCT_ORDER.map((id) => {
              const item = c.products.items[id];
              return <Row key={id} name={item.name} text={`${item.text} ${item.state}.`} target={productLink(id, language)} />;
            })}
          </ul>
        </section>
        <section className="part"><h2>{c.work.clients}</h2><ul className="list">{current.filter((p) => p.kind === "client").map(row)}</ul></section>
        {archive.length === 0 && (
          <section className="part"><h2>{c.work.apps}</h2><ul className="list">{current.filter((p) => p.kind === "app").map(row)}</ul></section>
        )}
        <section className="part">
          <h2>{c.work.events}</h2>
          <p className="soft">{c.work.eventsNote}</p>
          <ul className="list">{current.filter((p) => p.kind === "event").map(row)}</ul>
        </section>
        {archive.length > 0 && (
          <section className="part">
            <h2>{c.work.apps}</h2>
            <p className="soft">{c.work.archived}</p>
            <ul className="list off">{archive.map(row)}</ul>
          </section>
        )}
      </div>
      <Closing title={c.work.similarTitle} text={c.work.similarText} />
    </>
  );
}

export function Contact() {
  const { c } = useContent();
  usePageHead("contact", c.meta.contact, { structuredData: [createOrganizationSchema(c.organisation)] });
  return (
    <div className="page wrap">
      <div className="intro"><h1>{c.contact.title}</h1><p className="lead">{c.contact.intro}</p></div>
      <div className="reach">
        <dl>
          <div><dt>{c.contact.email}</dt><dd><a href="mailto:office@fures.tech">office@fures.tech</a></dd></div>
          <div><dt>{c.contact.phone}</dt><dd><a href="tel:+4366499735268">+43 664 99735268</a></dd></div>
          <div><dt>{c.contact.office}</dt><dd>{c.contact.officeText}</dd></div>
          <div><dt>{c.contact.second}</dt><dd>{c.contact.secondText}<br /><a href="tel:+905488766819">+90 548 876 6819</a></dd></div>
        </dl>
        <ContactForm />
      </div>
      <section className="part reach" id="termin">
        <div><h2>{c.contact.appointment}</h2><p className="soft" style={{ marginTop: "1rem" }}>{c.contact.appointmentText}</p></div>
        <AppointmentForm />
      </section>
    </div>
  );
}

/** Turns the addresses inside a legal sentence into links. */
function Linked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(https?:\/\/[^\s)]+[^\s).,]|office@fures\.tech)/).map((piece, index) =>
        index % 2 === 0 ? piece : <a key={index} href={piece.includes("@") ? `mailto:${piece}` : piece}>{piece}</a>
      )}
    </>
  );
}

function Legal({ page, text }: { page: "imprint" | "privacy" | "cookies" | "legal"; text: LegalText }) {
  usePageHead(page, { title: `${text.title} | Fures Tech`, description: text.intro[0] });
  return (
    <div className="page wrap">
      <article className="article">
        <h1>{text.title}</h1>
        <p className="soft" style={{ marginTop: "1rem" }}>{text.updatedOn}</p>
        <div className="prose">
          {text.intro.map((line) => <p key={line}>{line}</p>)}
          {text.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((line) => <p key={line}><Linked text={line} /></p>)}
              {section.list && <ul>{section.list.map((line) => <li key={line}>{line}</li>)}</ul>}
            </section>
          ))}
          {text.closingNote && <p>{text.closingNote}</p>}
        </div>
      </article>
    </div>
  );
}

export const Imprint = () => <Legal page="imprint" text={IMPRINT[useContent().language]} />;
export const Privacy = () => <Legal page="privacy" text={PRIVACY[useContent().language]} />;
export const Cookies = () => <Legal page="cookies" text={COOKIES[useContent().language]} />;
export const Kvkk = () => <Legal page="legal" text={KVKK} />;

export function NotFound() {
  const { language, c } = useContent();
  useSEO({ ...c.meta.notFound, canonicalPath: getPath(language, "home"), language, robots: "noindex, follow" });
  return (
    <div className="page wrap lost">
      <h1>{c.notFound.title}</h1>
      <p className="lead">{c.notFound.text}</p>
      <Link className="button" to={getPath(language, "home")}>{c.notFound.home}</Link>
    </div>
  );
}
