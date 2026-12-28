import type { Metadata } from "next";
import { About } from "@/components/pages/about";

export const metadata: Metadata = {
  title: "About",
  description: "Who we are: gamers, active since the early 1990s.",
};

export default function Page() {
  return <About />;
}
