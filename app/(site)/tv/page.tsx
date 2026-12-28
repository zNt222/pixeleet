import type { Metadata } from "next";
import { Tv } from "@/components/pages/tv";

export const metadata: Metadata = {
  title: "Pixeleet TV",
  description: "Our YouTube channel: old games for PSP, Game Boy Advance, PS2 and PS3, played in silence.",
};

export default function Page() {
  return <Tv />;
}
