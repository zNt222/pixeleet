import type { Metadata } from "next";
import { PlainContact } from "@/components/plain";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to The Pixeleet Society.",
  alternates: { canonical: `${siteUrl}/contact/` },
};

export default function Page() {
  return <PlainContact />;
}
