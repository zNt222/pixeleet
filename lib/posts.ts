import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { languages, type Lang } from "@/lib/lang";

/**
 * Articles are Markdown files in /content/blog, in English. The file name
 * becomes the address: my-post.md is served at /blog/my-post/.
 * A translation has the same name inside a language folder, for example
 * /content/blog/it/my-post.md. Without one, the English text is shown.
 */
export type PostText = { title: string; excerpt: string; topic: string; html: string };
export type Post = {
  slug: string;
  /** YYYY-MM-DD */
  date: string;
  featured: boolean;
  cover?: string;
  coverAlt: string;
  /** Without a cover, a few huge characters stand in for it. Arrows are drawn. */
  poster?: { text: string; background: string; color: string };
  text: { en: PostText } & Partial<Record<Lang, PostText>>;
};
export type PostSummary = Omit<Post, "text"> & { text: { en: Omit<PostText, "html"> } & Partial<Record<Lang, Omit<PostText, "html">>> };

const DIR = path.join(process.cwd(), "content/blog");

function readFile(file: string) {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const text: PostText = {
    title: data.title,
    excerpt: data.excerpt,
    topic: data.topic,
    html: marked.parse(content, { async: false }),
  };
  return { data, text };
}

/** All articles, newest first. Runs at build time only. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, text } = readFile(path.join(DIR, file));
      const translations = languages
        .map(({ id }) => [id, path.join(DIR, id, file)] as const)
        .filter(([, full]) => fs.existsSync(full))
        .map(([id, full]) => [id, readFile(full).text]);
      return {
        slug: file.replace(/\.md$/, ""),
        date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date),
        featured: Boolean(data.featured),
        cover: data.cover,
        coverAlt: data.coverAlt ?? "",
        poster: data.poster && { text: String(data.poster), background: data.posterBackground, color: data.posterColor },
        text: { ...Object.fromEntries(translations), en: text },
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** The same list without the article bodies, for pages that only need titles. */
export const getSummaries = (): PostSummary[] =>
  getPosts().map((post) => ({
    ...post,
    text: Object.fromEntries(
      Object.entries(post.text).map(([lang, { title, excerpt, topic }]) => [lang, { title, excerpt, topic }]),
    ) as PostSummary["text"],
  }));
