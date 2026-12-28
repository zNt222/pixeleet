import type { Metadata } from "next";
import { Papers } from "@/components/pages/papers";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The rules for using the site, its games and its guides.",
};

export default function Page() {
  return <Papers document="terms" />;
}
