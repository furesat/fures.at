/**
 * Blog and campaign Markdown → data for the site.
 * The posts used to be compiled into the JavaScript bundle, so every visitor
 * downloaded all of them (6.4 MB) before the first line appeared. Now a list
 * per language and one small file per post are written instead.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { parse as parseYaml } from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = { blog: 'blog', campaigns: 'kampanyalar' };
const LANGUAGES = new Set(['tr', 'en', 'ru', 'de']);
const FRONT_MATTER = /^---\s*[\r\n]+([\s\S]*?)\r?\n---\s*[\r\n]*/;

const plain = (markdown) =>
  markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[*_`#>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/** Some 2025 posts open with the model answering its prompt ("Absolut! Hier ist der …"). */
const PREAMBLE = /^(absolut|klar|gerne|natürlich|selbstverständlich|alright|sure|of course|absolutely|certainly|okay|harika|elbette|tabii|kesinlikle|işte|конечно|отлично|безусловно|хорошо|here'?s|here is|hier ist|вот)/iu;
const ABOUT_TASK = /(hier ist|hier kommt|here is|here's|işte|вот|görev|aufgabe|blogbeitrag|blog-?artikel|blog post|blog yazısı|stil eines|in the style|tarzında|в стиле|статья для|статью для)/iu;

function withoutPreamble(body) {
  const blocks = body.split(/\n{2,}/);
  const first = plain(blocks[0] ?? '');
  if (blocks.length > 2 && first.length < 420 && PREAMBLE.test(first) && ABOUT_TASK.test(first)) blocks.shift();
  while (blocks.length > 1 && /^\s*([-*_]\s*){3,}$/.test(blocks[0])) blocks.shift();
  return blocks.join('\n\n').trim();
}

/** Ends with a whole sentence where one fits, otherwise after a whole word. */
const shorten = (text, limit = 230) => {
  if (text.length <= limit) return text;
  const sentences = text.slice(0, limit).match(/^.{60,}[.!?](?=\s)/su);
  return sentences ? sentences[0] : `${text.slice(0, limit).replace(/[\s,;:–-]+\S*$/, '')} …`;
};

function markdownFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? markdownFiles(file) : entry.name.endsWith('.md') ? [file] : [];
  });
}

export function loadPosts(kind) {
  return markdownFiles(path.join(root, SOURCES[kind]))
    .map((file) => {
      const raw = readFileSync(file, 'utf8');
      const match = raw.match(FRONT_MATTER);
      let data = {};
      try {
        data = (match && parseYaml(match[1])) || {};
      } catch (error) {
        console.warn(`[content] ${path.basename(file)}: ${error.message}`);
      }
      let body = withoutPreamble((match ? raw.slice(match[0].length) : raw).trim());
      const slug = path.basename(file, '.md');
      const folder = path.basename(path.dirname(file));
      const lang = LANGUAGES.has(data.lang) ? data.lang : LANGUAGES.has(folder) ? folder : 'tr';

      // The generated posts are all called "AI Daily"; their first heading is the real title.
      let title = typeof data.title === 'string' ? data.title.trim() : slug;
      const heading = body.match(/^#{1,4}\s+(.+)$/m);
      if (kind === 'blog' && /^AI Daily/i.test(title) && heading && body.indexOf(heading[0]) < 400) {
        title = plain(heading[1]);
        body = withoutPreamble(body.replace(heading[0], '').trim());
      } else if (heading && body.startsWith(heading[0]) && plain(heading[1]) === title) {
        body = body.slice(heading[0].length).trim();
      }

      const firstParagraph = body.split(/\n{2,}/).map(plain).find((block) => block.length > 60) ?? '';
      const excerpt = shorten(plain(String(data.excerpt || data.description || firstParagraph)));
      const date = new Date(data.date ?? 0);

      return {
        slug,
        lang,
        title,
        excerpt,
        date: Number.isNaN(date.getTime()) ? null : date.toISOString(),
        image: typeof data.image === 'string' ? data.image : null,
        imageAlt: typeof data.imageAlt === 'string' ? data.imageAlt : '',
        body,
      };
    })
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

/** Bare addresses become a readable source name; the generated posts list Google News links of 300 characters. */
function nameSources(html) {
  let count = 0;
  return html.replace(/(<a href="https?:\/\/(?:www\.)?([^/"]+)[^"]*">)https?:[^<]*<\/a>/g, (_, open, host) =>
    `${open}${host === 'news.google.com' ? `Google News ${(count += 1)}` : host}</a>`);
}

/** Demotes headings so the page keeps a single h1. */
export const renderPost = ({ body, ...post }) => ({
  ...post,
  html: nameSources(marked
    .parse(body, { gfm: true, breaks: true })
    .replace(/<(\/?)h([1-4])\b/g, (_, slash, level) => `<${slash}h${Math.min(6, Math.max(2, Number(level)))}`)
    .replace(/<img /g, '<img loading="lazy" ')),
});

export const listEntry = ({ slug, title, excerpt, date }) => ({ slug, title, excerpt, date });

/** Path under the site root → JSON value. */
export function contentData() {
  const files = new Map();
  for (const kind of Object.keys(SOURCES)) {
    const posts = loadPosts(kind);
    for (const lang of LANGUAGES) {
      files.set(`/data/${kind}/${lang}.json`, posts.filter((post) => post.lang === lang).map(listEntry));
    }
    for (const post of posts) files.set(`/data/${kind}/${post.lang}/${post.slug}.json`, renderPost(post));
  }
  return files;
}
