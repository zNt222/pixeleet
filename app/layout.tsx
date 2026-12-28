import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import type { ReactNode } from "react";
import { DesktopIcons } from "@/components/desktop-icons";
import { LanguageWindow } from "@/components/language-window";
import { Popups } from "@/components/popups";
import { Setup } from "@/components/setup";
import { Sky } from "@/components/sky";
import { Taskbar } from "@/components/taskbar";
import { site, siteUrl } from "@/lib/site";
import "@fontsource-variable/sofia-sans";
import "@fontsource-variable/sofia-sans-extra-condensed";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: `${siteUrl}/og.png`, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#c0c0c0", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={GeistMono.variable}>
      <body>
        <Sky />
        <DesktopIcons />
        {children}
        <Popups />
        <LanguageWindow />
        <Taskbar />
        <Setup />
      </body>
    </html>
  );
}
