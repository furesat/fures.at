import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { LANGUAGE_META } from "../contexts/LanguageContext";
import { useSEO } from "../hooks/useSEO";
import { getPath } from "../utils/routes";
import { buildAbsoluteUrl, createBreadcrumbSchema } from "../utils/seo";
import { useContent } from "./content";
import { useData, type Post, type PostEntry } from "./data";
import { NotFound } from "./Pages";
import { Arrow, Crumb, usePageHead } from "./parts";

type Kind = "blog" | "campaigns";
const STEP = 12;

function Day({ date, language }: { date: string | null; language: keyof typeof LANGUAGE_META }) {
  if (!date) return null;
  const text = new Intl.DateTimeFormat(LANGUAGE_META[language].locale.replace("_", "-"), { dateStyle: "long", timeZone: "Europe/Vienna" }).format(new Date(date));
  return <time dateTime={date}>{text}</time>;
}

export function ArticleList({ kind }: { kind: Kind }) {
  const { language, c } = useContent();
  const text = c[kind];
  const posts = useData<PostEntry[]>(`/data/${kind}/${language}.json`);
  const [shown, setShown] = useState(STEP);
  usePageHead(kind, c.meta[kind]);

  return (
    <div className="page wrap">
      <div className="intro"><h1>{text.title}</h1><p className="lead">{text.intro}</p></div>
      {posts && posts.length > 0 && (
        <>
          <ul className="list posts">
            {posts.slice(0, shown).map((post) => (
              <li key={post.slug}>
                <Link className="item" to={`${getPath(language, kind)}/${post.slug}`}>
                  <Day date={post.date} language={language} />
                  <div><h2>{post.title}</h2><p>{post.excerpt}</p></div>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
          {shown < posts.length && <button type="button" className="button quiet" onClick={() => setShown(shown + STEP)}>{c.blog.more}</button>}
        </>
      )}
      {(posts === null || posts?.length === 0) && <p className="part">{c.blog.empty}</p>}
    </div>
  );
}

export function Article({ kind }: { kind: Kind }) {
  const { slug = "" } = useParams();
  const { language } = useContent();
  const post = useData<Post>(`/data/${kind}/${language}/${slug}.json`);
  if (post === undefined) return <div className="page wrap lost" aria-busy="true" />;
  return post ? <Loaded post={post} kind={kind} /> : <NotFound />;
}

function Loaded({ post, kind }: { post: Post; kind: Kind }) {
  const { language, c } = useContent();
  const list = getPath(language, kind);
  const path = `${list}/${post.slug}`;
  const image = post.image ?? undefined;
  useSEO({
    title: `${post.title} | Fures Tech`,
    description: post.excerpt,
    canonicalPath: path,
    language,
    alternates: [{ hrefLang: LANGUAGE_META[language].hrefLang, path }],
    image,
    type: "article",
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        ...(post.date ? { datePublished: post.date } : {}),
        ...(image ? { image: buildAbsoluteUrl(image) } : {}),
        inLanguage: LANGUAGE_META[language].hrefLang,
        mainEntityOfPage: buildAbsoluteUrl(path),
        author: { "@id": `${buildAbsoluteUrl("/")}#organization` },
        publisher: { "@id": `${buildAbsoluteUrl("/")}#organization` },
      },
      createBreadcrumbSchema([{ name: c.nav.home, path: getPath(language, "home") }, { name: c[kind].title, path: list }, { name: post.title, path }]),
    ],
  });
  return (
    <div className="page wrap">
      <article className="article">
        <Crumb to={list}>{kind === "blog" ? c.blog.back : c.campaigns.title}</Crumb>
        <h1>{post.title}</h1>
        <Day date={post.date} language={language} />
        {image && <img src={image} alt={post.imageAlt} />}
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
    </div>
  );
}
