import type { Viewport } from "next";
import { Gate } from "@/components/gate";

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

/** The first page: a white sheet that asks which version of the site to open. */
export default function Page() {
  return <Gate />;
}
