/**
 * Writes one finished HTML file per page into public/, after Eleventy.
 * Search engines, link previews and visitors on slow connections get the full
 * page without running JavaScript; the app then takes the same page over.
 * Also writes the sitemap and the redirects, which depend on the same content.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { contentData } from './content-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public');
const { render, fixedPages, SITE_URL } = await import(pathToFileURL(path.join(root, '.ssr/entry-server.mjs')).href);

const LISTS = {
  blog: { de: '/de/blog', en: '/en/blog', tr: '/tr/blog', ru: '/ru/blog' },
  campaigns: { tr: '/tr/kampanyalar' },
};
/** Applications and older pages outside the app that search engines may show. */
const OTHER_PAGES = [
  '/furkanyonat/', '/gulbeneser/', '/kariyer/', '/aboutcyprus/', '/ai-content-detector/',
  ...['Abschluss', 'Gymnastik', 'ankem', 'desam', 'drift', 'hotel', 'icalt', 'moe', 'serakinci'].map((name) => `/projects/${name}/`),
  ...['ai-automation', 'digital-agency', 'social-media-management', 'technology-solutions', 'web-design'].map((name) => `/en/cyprus-${name}.html`),
];

const data = contentData();
const articles = [];
for (const [kind, lists] of Object.entries(LISTS)) {
  for (const [lang, list] of Object.entries(lists)) {
    for (const post of data.get(`/data/${kind}/${lang}.json`)) {
      articles.push({ kind, slug: post.slug, date: post.date, url: `${list}/${post.slug}` });
    }
  }
}

const template = readFileSync(path.join(out, 'index.html'), 'utf8');
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

function write(file, url) {
  const used = {};
  const { html, head } = render(url, (key) => {
    const value = data.get(key) ?? null;
    used[key] = value;
    return value;
  });
  if (!head) throw new Error(`No head for ${url}`);
  const tags = head.tags.map(({ tag, attributes }) =>
    `<${tag} ${Object.entries(attributes).map(([name, value]) => `${name}="${escape(value)}"`).join(' ')} data-managed="seo" />`);
  if (head.structuredData.length) {
    tags.push(`<script type="application/ld+json" data-managed="seo">${json(head.structuredData)}</script>`);
  }
  // Replacement functions: article text may contain "$&", which a string would expand.
  const page = template
    .replace('<html lang="de">', () => `<html lang="${url.split('/')[1]}">`)
    .replace('<title>Fures Tech</title>', () => `<title>${escape(head.title)}</title>`)
    .replace('<!--head-->', () => tags.join('\n    '))
    .replace('<!--app-->', () => html)
    .replace('<!--data-->', () => (Object.keys(used).length ? `<script type="application/json" id="page-data">${json(used)}</script>` : ''));
  const target = path.join(out, `${file}.html`);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, page);
}

const fixed = fixedPages();
for (const url of [...fixed, ...articles.map((article) => article.url)]) write(url, url);
for (const lang of ['de', 'en', 'tr', 'ru']) write(`/${lang}/404`, `/${lang}/404`);
// "/" is answered by a redirect; a file there would win over it.
rmSync(path.join(out, 'index.html'));

const day = (date) => (date ? `<lastmod>${date.slice(0, 10)}</lastmod>` : '');
writeFileSync(
  path.join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[
    ...[...fixed, ...OTHER_PAGES].map((url) => ({ url })),
    ...articles,
  ].map(({ url, date }) => `  <url><loc>${SITE_URL}${escape(encodeURI(url))}</loc>${day(date)}</url>`).join('\n')}\n</urlset>\n`
);

const old = articles.map(({ kind, slug, url }) => `/${kind === 'blog' ? 'blog' : 'kampanyalar'}/${encodeURI(slug)}  ${encodeURI(url)}  301`);
writeFileSync(path.join(out, '_redirects'), readFileSync(path.join(root, 'src/_redirects'), 'utf8').replace('{{articles}}', () => old.join('\n')));

console.log(`Prerendered ${fixed.length} pages and ${articles.length} articles.`);
