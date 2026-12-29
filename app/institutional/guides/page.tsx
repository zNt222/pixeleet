import type { Metadata } from "next";
import { PlainGuides } from "@/components/plain";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guides",
  description: "Short manuals to get an emulator running.",
  alternates: { canonical: `${siteUrl}/guides/` },
};

export default function Page() {
  return <PlainGuides />;
}
