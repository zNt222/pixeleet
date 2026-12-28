import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/**
 * Articles are Markdown files in /content/posts.
 * The file name becomes the address: my-post.md is served at /blog/my-post/.
 */
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** YYYY-MM-DD */
  date: string;
  topic: string;
  featured: boolean;
  cover?: string;
  coverAlt?: string;
  minutes: number;
  html: string;
};

const DIR = path.join(process.cwd(), "content/posts");

const isoDate = (value: unknown) =>
  value instanceof Date ? value.toISOString().slice(0, 10) : String(value);

/** All articles, newest first. Runs at build time only. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title,
        excerpt: data.excerpt,
        date: isoDate(data.date),
        topic: data.topic,
        featured: Boolean(data.featured),
        cover: data.cover,
        coverAlt: data.coverAlt ?? "",
        minutes: Math.max(1, Math.round(content.split(/\s+/).length / 220)),
        html: marked.parse(content, { async: false }),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
