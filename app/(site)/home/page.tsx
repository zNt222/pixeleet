import type { Metadata } from "next";
import { Home } from "@/components/pages/home";
import { getSummaries } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Home",
  description: "Stories, tips and old tricks from people who have been playing since the early nineties.",
};

export default function Page() {
  return <Home posts={getSummaries()} />;
}
