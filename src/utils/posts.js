import fm from "front-matter";

export const categories = ["work", "it", "news", "travel"];

const files = import.meta.glob("../posts/*/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const bySlug = {};

for (const [path, raw] of Object.entries(files)) {
  const [, slug, lang] = path.match(/posts\/([^/]+)\/([^/]+)\.md$/);
  const { attributes, body } = fm(raw);

  const date =
    attributes.date instanceof Date
      ? attributes.date.toISOString().slice(0, 10)
      : String(attributes.date);

  bySlug[slug] ??= {};
  bySlug[slug][lang] = { ...attributes, date, slug, body };
}

const pick = (versions, lang) =>
  versions[lang] ?? versions.en ?? Object.values(versions)[0];

export const getPosts = (lang) =>
  Object.values(bySlug)
    .map((versions) => pick(versions, lang))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

export const getPost = (slug, lang) =>
  bySlug[slug] ? pick(bySlug[slug], lang) : null;