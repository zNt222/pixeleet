import type { Metadata } from "next";
import { PlainAbout } from "@/components/plain";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "A club of gamers with no place on social media, active since the early 1990s.",
  alternates: { canonical: `${siteUrl}/about/` },
};

export default function Page() {
  return <PlainAbout />;
}
