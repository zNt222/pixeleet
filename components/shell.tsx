"use client";

import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { DesktopIcons } from "@/components/desktop-icons";
import { LanguageWindow } from "@/components/language-window";
import { Popups } from "@/components/popups";
import { Setup } from "@/components/setup";
import { Sky } from "@/components/sky";
import { Taskbar } from "@/components/taskbar";
import { useLang } from "@/lib/i18n";
import { localeOf } from "@/lib/lang";

/** The desktop around the pages. The first page and the institutional version go without. */
export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lang = useLang();
  const desk = pathname !== "/" && !pathname.startsWith("/institutional");

  useEffect(() => {
    // The first page guesses the language, and says so by itself.
    if (pathname !== "/") document.documentElement.lang = localeOf(lang);
  }, [lang, pathname]);

  return (
    <>
      {desk && <Sky />}
      {desk && <DesktopIcons />}
      {children}
      {desk && (
        <>
          <Popups />
          <LanguageWindow />
          <Taskbar />
          <Setup />
        </>
      )}
    </>
  );
}
