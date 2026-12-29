import type { Metadata } from "next";
import { PlainBlog } from "@/components/plain";
import { getSummaries } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Stories, tips and old tricks from people who have been playing since the early nineties.",
  alternates: { canonical: `${siteUrl}/institutional/` },
};

export default function Page() {
  return <PlainBlog posts={getSummaries()} />;
}
