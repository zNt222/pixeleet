import type { Metadata } from "next";
import { PlainGames } from "@/components/plain";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our games",
  description: "Games made by The Pixeleet Society, free to play.",
  alternates: { canonical: `${siteUrl}/games/` },
};

export default function Page() {
  return <PlainGames />;
}
