const { DateTime } = require("luxon");
const markdownIt = require("markdown-it");

module.exports = function(eleventyConfig) {
  // /static ve Vite çıktısı → üretim çıktısına aynen kopyala
  eleventyConfig.addPassthroughCopy({ "static": "static" });
  eleventyConfig.addPassthroughCopy({ "dist": "." });
  eleventyConfig.addPassthroughCopy({ "aboutcyprus": "aboutcyprus" });
  eleventyConfig.addPassthroughCopy({ "tatilneu": "tatilneu" });

  // TR tarih formatı
  const readableDate = (dateObj) => {
    try {
      return DateTime.fromISO(dateObj).setZone("Europe/Istanbul").toFormat("dd LLL yyyy");
    } catch {
      return dateObj;
    }
  };

  const rssDate = (dateObj) => {
    if (!dateObj) {
      return "";
    }

    try {
      return DateTime.fromISO(dateObj, { zone: "utc" }).toUTC().toHTTP();
    } catch {
      try {
        return DateTime.fromJSDate(new Date(dateObj)).toUTC().toHTTP();
      } catch {
        return dateObj;
      }
    }
  };

  const markdownRenderer = markdownIt({ html: true, linkify: true, typographer: true });
  eleventyConfig.setLibrary("md", markdownRenderer);

  const markdownFilter = (content) => (content ? markdownRenderer.render(String(content)) : "");

  const toPlainText = (value) => {
    if (value === undefined || value === null) {
      return "";
    }

    const rendered = markdownFilter(value);

    if (!rendered) {
      return "";
    }

    const normalised = rendered
      .replace(/\r\n/g, "\n")
      .replace(/<\s*br\s*\/?\s*>/gi, "\n")
      .replace(/<\/(p|div|h[1-6]|blockquote)\s*>/gi, "\n\n")
      .replace(/<\/(tr|table|thead|tbody)\s*>/gi, "\n")
      .replace(/<li[^>]*>/gi, "- ")
      .replace(/<\/(li)\s*>/gi, "\n")
      .replace(/<\/(ul|ol)\s*>/gi, "\n\n");

    const withoutTags = normalised.replace(/<[^>]+>/g, "");

    const collapsed = withoutTags
      .replace(/\u00a0/g, " ")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n[ \t]+/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .replace(/[ \t]{2,}/g, " ");

    const trimmed = collapsed.trim();

    return trimmed ? markdownRenderer.utils.unescapeAll(trimmed) : "";
  };

  eleventyConfig.addFilter("readableDate", readableDate);
  eleventyConfig.addNunjucksFilter("readableDate", readableDate);
  const sitemapDate = (dateObj) => {
    if (!dateObj) {
      return "";
    }

    try {
      const parsed = DateTime.fromISO(dateObj, { zone: "utc" });

      if (parsed.isValid) {
        return parsed.toUTC().toISODate();
      }
    } catch {
      // Fall through to JS Date fallback.
    }

    try {
      const parsed = DateTime.fromJSDate(new Date(dateObj));

      return parsed.isValid ? parsed.toUTC().toISODate() : "";
    } catch {
      return "";
    }
  };

  eleventyConfig.addFilter("rssDate", rssDate);
  eleventyConfig.addNunjucksFilter("rssDate", rssDate);
  eleventyConfig.addFilter("sitemapDate", sitemapDate);
  eleventyConfig.addNunjucksFilter("sitemapDate", sitemapDate);
  eleventyConfig.addFilter("markdown", markdownFilter);
  eleventyConfig.addNunjucksFilter("markdown", markdownFilter);
  eleventyConfig.addFilter("plainText", toPlainText);
  eleventyConfig.addNunjucksFilter("plainText", toPlainText);

  return {
    dir: {
      input: ".",
      output: "public",
      includes: "src/_includes",
      data: "src/_data"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    // Only the RSS feeds. The pages come from scripts/prerender.mjs, and
    // repository notes (README and the like) must not end up on the website.
    templateFormats: ["njk"]
  };
};
