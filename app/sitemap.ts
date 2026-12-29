import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { getPosts } from "@/lib/posts";
import { DESK, nav, PLAIN, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: siteUrl + DESK },
    { url: siteUrl + PLAIN },
    ...nav.map(({ href }) => ({ url: siteUrl + href })),
    ...guides.map(({ slug }) => ({ url: `${siteUrl}/guides/${slug}/` })),
    { url: `${siteUrl}/terms/` },
    { url: `${siteUrl}/privacy/` },
    ...getPosts().map(({ slug, date }) => ({ url: `${siteUrl}/blog/${slug}/`, lastModified: date })),
  ];
}
