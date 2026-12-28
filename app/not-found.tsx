import type { Metadata } from "next";
import { Lost } from "@/components/pages/lost";

export const metadata: Metadata = {
  title: "Page not found",
  description: "There is no page at this address.",
};

export default function Page() {
  return <Lost />;
}
