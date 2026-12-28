"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { IconName } from "@/components/icon";
import { controlClass, Glyph, TitleBar } from "@/components/title-bar";

type Props = { icon: IconName; label: string; status?: ReactNode; children: ReactNode };

/** The window each page lives in. */
export function Window({ icon, label, status, children }: Props) {
  const [wide, setWide] = useState(false);
  return (
    <div className={`window raised mx-auto bg-chrome p-[3px] ${wide ? "max-w-none" : "max-w-[1080px]"}`}>
      <TitleBar icon={icon} label={label}>
        <Link href="/" aria-label="Minimize to the desktop" className={controlClass}>
          <Glyph name="minimize" />
        </Link>
        <button
          type="button"
          aria-label={wide ? "Restore window" : "Maximize window"}
          onClick={() => setWide(!wide)}
          className={`${controlClass} max-lg:hidden`}
        >
          <Glyph name={wide ? "restore" : "maximize"} />
        </button>
        <Link href="/" aria-label="Close window" className={controlClass}>
          <Glyph name="close" />
        </Link>
      </TitleBar>
      <div className="pressed mt-[3px] bg-pane px-5 py-10 sm:px-10 lg:px-14 lg:py-14">{children}</div>
      {status && <div className="pressed mt-[3px] px-2.5 py-0.5 font-mono text-[0.875rem] text-black">{status}</div>}
    </div>
  );
}
