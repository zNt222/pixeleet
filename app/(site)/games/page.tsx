import type { Metadata } from "next";
import { Games } from "@/components/pages/games";

export const metadata: Metadata = {
  title: "Our Games",
  description: "Games by The Pixeleet Society, free to play in the browser and on your phone.",
};

export default function Page() {
  return <Games />;
}
