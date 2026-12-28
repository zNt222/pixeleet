import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { nav, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...nav.map(({ href }) => ({ url: siteUrl + href })),
    ...getPosts().map(({ slug, date }) => ({ url: `${siteUrl}/blog/${slug}/`, lastModified: date })),
  ];
}
