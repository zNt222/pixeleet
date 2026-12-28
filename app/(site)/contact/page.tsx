import type { Metadata } from "next";
import { Contact } from "@/components/pages/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to The Pixeleet Society.",
};

export default function Page() {
  return <Contact />;
}
