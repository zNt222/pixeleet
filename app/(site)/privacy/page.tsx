import type { Metadata } from "next";
import { Papers } from "@/components/pages/papers";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What data the site uses, and what it doesn't.",
};

export default function Page() {
  return <Papers document="privacy" />;
}
