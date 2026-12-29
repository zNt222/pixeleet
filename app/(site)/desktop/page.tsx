import type { Metadata } from "next";
import { Desktop } from "@/components/desktop";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: site.name } };

export default function Page() {
  return <Desktop />;
}
