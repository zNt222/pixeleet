import type { Viewport } from "next";
import type { ReactNode } from "react";
import { Plain } from "@/components/plain";

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

/** The institutional version of the site: the same contents, black on white. */
export default function PlainLayout({ children }: { children: ReactNode }) {
  return <Plain>{children}</Plain>;
}
