import type { Metadata } from "next";
import { PlainPapers } from "@/components/plain";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The rules for using the site, its games and its guides.",
  alternates: { canonical: `${siteUrl}/terms/` },
};

export default function Page() {
  return <PlainPapers document="terms" />;
}
