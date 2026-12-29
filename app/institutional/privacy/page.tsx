import type { Metadata } from "next";
import { PlainPapers } from "@/components/plain";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What this site does with data.",
  alternates: { canonical: `${siteUrl}/privacy/` },
};

export default function Page() {
  return <PlainPapers document="privacy" />;
}
