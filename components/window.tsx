"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { IconName } from "@/components/icon";
import { controlClass, Glyph, TitleBar } from "@/components/title-bar";
import { useWords } from "@/lib/i18n";

type Props = { icon: IconName; label: string; status?: ReactNode; /** Replaces the dark, padded pane. */ pane?: string; children: ReactNode };

/**
 * The window each page lives in. It moves by its bar and scrolls on the inside.
 * Only the window itself takes clicks: the desktop around it stays usable.
 */
export function Window({ icon, label, status, pane: look, children }: Props) {
  const { ui } = useWords();
  const [wide, setWide] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const pane = useRef<HTMLDivElement>(null);

  // So that arrows, Space and Page Down scroll the page straight away.
  useEffect(() => pane.current?.focus({ preventScroll: true }), []);

  const resize = () => {
    if (frame.current) frame.current.style.translate = "";
    setWide(!wide);
  };

  return (
    <main
      className={`pointer-events-none fixed inset-x-0 top-0 bottom-(--bar) grid grid-rows-[minmax(0,1fr)] place-items-center ${wide ? "p-0" : "p-1.5 sm:p-4 md:pl-36 xl:pr-16"}`}
    >
      <div
        ref={frame}
        data-window
        className={`window pointer-events-auto raised flex max-h-full min-h-0 w-full flex-col bg-chrome p-[3px] ${wide ? "h-full" : "max-w-[1040px] max-md:h-full"}`}
      >
        <TitleBar icon={icon} label={label} onDoubleClick={resize}>
          <Link href="/" aria-label={ui.minimize} className={controlClass}>
            <Glyph name="minimize" />
          </Link>
          <button type="button" aria-label={wide ? ui.restore : ui.maximize} onClick={resize} className={`${controlClass} max-md:hidden`}>
            <Glyph name={wide ? "restore" : "maximize"} />
          </button>
          <Link href="/" aria-label={ui.close} className={controlClass}>
            <Glyph name="close" />
          </Link>
        </TitleBar>
        <div
          ref={pane}
          tabIndex={0}
          className={`pressed scroll-pane mt-[3px] min-h-0 flex-auto outline-none ${look ?? "bg-pane px-4 py-8 sm:px-9 lg:px-12 lg:py-11"}`}
        >
          {children}
        </div>
        {status && (
          <div className="pressed mt-[3px] shrink-0 truncate px-2.5 py-0.5 font-mono text-[0.875rem] text-black">{status}</div>
        )}
      </div>
    </main>
  );
}
