"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ColorIcon, type ColorIconName } from "@/components/color-icon";
import { openLanguages } from "@/components/language-window";
import { games } from "@/lib/games";
import { useWords } from "@/lib/i18n";
import { nav } from "@/lib/site";

const tile =
  "group flex w-full flex-col items-center gap-1 text-center text-[0.9375rem] leading-snug text-[#fff] outline-none";

/** The name turns green when its icon is pointed at, pressed, focused or open. */
function Tile({ icon, children }: { icon: ColorIconName; children: ReactNode }) {
  return (
    <>
      <ColorIcon name={icon} />
      <span className="max-w-full bg-[#17529f] px-1.5 group-hover:bg-signal group-hover:text-[#000] group-focus-visible:bg-signal group-focus-visible:text-[#000] group-active:bg-signal group-active:text-[#000] group-aria-[current=page]:bg-signal group-aria-[current=page]:text-[#000]">
        {children}
      </span>
    </>
  );
}

/** The icons on the desktop. On a phone they show only when no window is open. */
export function DesktopIcons() {
  const { nav: names, ui } = useWords();
  const pathname = usePathname();
  const landing = pathname.startsWith("/desktop");
  const game = games[0];

  return (
    <ul
      className={`fixed bottom-(--bar) left-0 grid grid-cols-4 content-start gap-x-1 gap-y-3 px-2 pb-3 max-md:right-0 md:top-0 md:flex md:w-32 md:flex-col md:gap-[clamp(0.125rem,1.4svh,0.875rem)] md:py-[clamp(0.375rem,1.6svh,1rem)] ${landing ? "" : "max-md:hidden"}`}
    >
      {nav.map((item) => (
        <li key={item.key}>
          <Link
            href={item.href}
            aria-current={pathname.startsWith(item.href) || (item.key === "home" && pathname.startsWith("/blog/")) ? "page" : undefined}
            className={tile}
          >
            <Tile icon={item.icon}>{names[item.key]}</Tile>
          </Link>
        </li>
      ))}
      <li>
        <button type="button" onClick={openLanguages} className={tile}>
          <Tile icon="words">{ui.language}</Tile>
        </button>
      </li>
      <li>
        <Link
          href={`/games/#play-${game.slug}`}
          onClick={(event) => {
            if (!pathname.startsWith("/games")) return;
            event.preventDefault(); // already there: just open the game
            dispatchEvent(new CustomEvent("play", { detail: game.slug }));
          }}
          className={tile}
        >
          <Tile icon="hazard">{game.title}</Tile>
        </Link>
      </li>
    </ul>
  );
}
