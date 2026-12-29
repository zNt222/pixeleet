import type { Metadata } from "next";
import { About } from "@/components/pages/about";

export const metadata: Metadata = {
  title: "About",
  description: "A club of gamers with no place on social media, active since the early 1990s.",
};

export default function Page() {
  return <About />;
}
