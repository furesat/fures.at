import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { PROJECTS, isProjectArchived } from "../components/Projects";
import { Button } from "../components/ui/button";
import { CardIcon, GradientTitle, Section, SectionHeading } from "../components/ui/section";
import { GERMAN_REFERENCES } from "../data/germanReferences";
import { useSEO, createBreadcrumbSchema } from "../hooks/useSEO";
import { LANGUAGE_META } from "../contexts/LanguageContext";

const LIST = "/de/referenzen";

export function GermanReferencePage() {
  const { projectId } = useParams();
  const project = PROJECTS.find((item) => item.id === projectId);
  const reference = projectId ? GERMAN_REFERENCES[projectId] : undefined;
  const archived = project ? isProjectArchived(project, "de") : false;
  const valid = Boolean(project && reference && !archived);
  const name = project?.translations.de.name ?? "Referenz nicht gefunden";
  const description = archived ? "Dieses Projekt ist archiviert und derzeit nicht verfügbar." : project?.translations.de.description ?? "Entdecken Sie weitere Projekte von Fures Tech.";
  const canonicalPath = valid ? LIST + "/" + projectId : LIST;

  useEffect(() => { window.scrollTo(0, 0); }, [projectId]);

  useSEO({
    title: name + " | Fures Tech",
    description,
    canonicalPath,
    language: "de",
    robots: valid ? "index, follow" : "noindex, follow",
    alternates: valid ? [{ hrefLang: LANGUAGE_META.de.hrefLang, path: canonicalPath }, { hrefLang: "x-default", path: canonicalPath }] : [],
    structuredData: createBreadcrumbSchema([
      { name: "Startseite", path: "/de" },
      { name: "Referenzen", path: LIST },
      ...(valid ? [{ name, path: canonicalPath }] : []),
    ]),
  });

  if (!project || !reference || archived) {
    return <div className="pt-16"><Section><SectionHeading as="h1" title={name} description={description} /><div className="text-center"><Button asChild variant="outline"><Link to={LIST}>Alle Referenzen</Link></Button></div></Section></div>;
  }

  const Icon = project.icon;
  return (
    <div className="pt-16">
      <section className="page-hero-glow relative overflow-hidden py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Brotkrumennavigation" className="mb-10">
            <Link to={LIST} className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Alle Referenzen
            </Link>
          </nav>
          <div className="mx-auto max-w-3xl text-center">
            <span className="fures-nav-glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {reference.category}
            </span>
            <h1 className="fures-gradient-text is-centered mx-auto mb-5 text-4xl font-bold sm:text-5xl lg:text-6xl" style={{ letterSpacing: "-0.03em" }}>{name}</h1>
            <p className="text-base leading-relaxed text-white/60 sm:text-lg">{description}</p>
            {reference.status && <p className="fures-card mt-7 rounded-2xl p-4 text-left text-sm leading-relaxed text-white/60">{reference.status}</p>}
          </div>
        </div>
      </section>
      <Section>
        <SectionHeading eyebrow="Projekt im Detail" title="Konzept & Umsetzung" />
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          {reference.sections.map((item) => (
            <article key={item.title} className="fures-card rounded-[2rem] p-7 sm:p-8">
              <CardIcon><Icon className="h-5 w-5 text-white" aria-hidden="true" /></CardIcon>
              <h3 className="mb-3 text-xl font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-white/60 sm:text-base">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section>
        <div className="fures-card mx-auto max-w-4xl rounded-[2.5rem] p-8 text-center sm:p-12">
          <GradientTitle className="mb-4 text-2xl font-bold sm:text-3xl">Interesse an einem ähnlichen Projekt?</GradientTitle>
          <p className="mb-8 text-white/60">Besprechen Sie Ihre Idee mit Fures Tech.</p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg" variant="gradient"><Link to="/de/kontakt">Kontakt aufnehmen <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link></Button>
            {reference.visit && <Button asChild size="lg" variant="outline"><a href={reference.visit.href} target="_blank" rel="noopener noreferrer">{reference.visit.label} <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" /></a></Button>}
          </div>
        </div>
        <div className="mt-8 text-center"><Button asChild variant="ghost"><Link to={LIST}><ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" /> Alle Referenzen</Link></Button></div>
      </Section>
    </div>
  );
}
