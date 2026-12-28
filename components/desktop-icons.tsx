"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icon";
import { openLanguages } from "@/components/language-window";
import { games } from "@/lib/games";
import { useWords } from "@/lib/i18n";
import { nav } from "@/lib/site";

function Tile({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <>
      <span className="raised grid size-11 place-items-center bg-chrome text-black group-hover:bg-white">
        <Icon name={icon} className="size-7" />
      </span>
      <span className="bg-[#17529f] px-1.5 group-hover:bg-title">{children}</span>
    </>
  );
}

/** The icons on the desktop. On a phone they show only when no window is open. */
export function DesktopIcons() {
  const { nav: names, ui } = useWords();
  const landing = usePathname() === "/";
  const tile = "group flex w-full flex-col items-center gap-1 text-center font-mono text-[0.8125rem] leading-snug text-white";
  const game = games[0];

  return (
    <ul
      data-sky
      className={`fixed bottom-(--bar) left-0 grid grid-cols-4 content-start gap-x-1 gap-y-3 px-2 pb-3 max-md:right-0 md:top-0 md:w-32 md:grid-flow-row md:grid-cols-1 md:gap-y-3.5 md:overflow-hidden md:py-4 ${landing ? "" : "max-md:hidden"}`}
    >
      {nav.map((item) => (
        <li key={item.key}>
          <Link href={item.href} className={tile}>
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
        <Link href={`/games/#play-${game.slug}`} className={tile}>
          <Tile icon="hazard">{game.title}</Tile>
        </Link>
      </li>
    </ul>
  );
}
