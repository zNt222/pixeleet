"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Icon } from "@/components/icon";
import { games } from "@/lib/games";
import { site } from "@/lib/site";

const subscribe = (tick: () => void) => {
  const timer = setInterval(tick, 5000);
  return () => clearInterval(timer);
};
const readClock = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

const row = "flex w-full items-center gap-4 px-4 py-2.5 text-left text-ink hover:bg-title hover:text-white";

/** The navigation bar: a taskbar, with a Start menu that doubles as the mobile menu. */
export function Taskbar() {
  const pathname = usePathname();
  const menu = useRef<HTMLDivElement>(null);
  const off = useRef<HTMLDialogElement>(null);
  const clock = useSyncExternalStore(subscribe, readClock, () => "");

  // Articles belong to Home.
  const isCurrent = (href: string) =>
    `${pathname.replace(/\/$/, "")}/` === href || (href === "/home/" && pathname.startsWith("/blog/"));
  const current = site.nav.find((item) => isCurrent(item.href));

  const close = () => menu.current?.matches(":popover-open") && menu.current.hidePopover();
  useEffect(() => void close(), [pathname]);

  return (
    <header className="fixed inset-x-0 bottom-0 z-40 h-(--bar) border-t border-lit bg-pane font-mono text-[0.9375rem]">
      <div className="flex h-full items-center gap-2 px-1.5">
        <button type="button" popoverTarget="start" className="raised flex h-9 items-center gap-2 bg-desk px-3 text-ink hover:bg-title hover:text-white active:pressed">
          <Icon name="joystick" className="size-[18px]" />
          Start
        </button>

        <nav aria-label="Main" className="min-w-0 flex-1 border-l border-line pl-2">
          <ul className="flex gap-1.5">
            {site.nav.map((item) => (
              <li key={item.href} className={item === current ? "min-w-0" : "max-md:hidden"}>
                <Link
                  href={item.href}
                  aria-current={item === current ? "page" : undefined}
                  className="raised flex h-9 items-center gap-2 px-3 text-soft hover:bg-title hover:text-white aria-[current=page]:pressed aria-[current=page]:bg-desk aria-[current=page]:text-ink aria-[current=page]:hover:bg-title lg:min-w-36"
                >
                  <Icon name={item.icon} className="size-[18px]" />
                  <span className="truncate">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <time className="pressed flex h-9 min-w-[4.5rem] items-center justify-center px-3 text-soft" suppressHydrationWarning>
          {clock}
        </time>
      </div>

      <div ref={menu} id="start" popover="auto" className="start-menu raised max-h-[calc(100dvh-4rem)] w-[min(20rem,100vw)] overflow-y-auto bg-pane open:flex">
        <p aria-hidden className="flex w-10 shrink-0 items-center justify-end bg-title py-4 text-white [writing-mode:vertical-rl]">
          <span className="mb-4 rotate-180">{site.name}</span>
        </p>
        <nav aria-label="Start menu" className="flex-1 py-2">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={close} className={row}>
              <Icon name={item.icon} className="size-6" />
              {item.label}
            </Link>
          ))}
          <hr className="my-2 border-line" />
          <Link href={`/games/#${games[0].slug}`} onClick={close} className={row}>
            <Icon name="hazard" className="size-6" />
            {games[0].title}
          </Link>
          {site.socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className={row}>
              <Icon name="globe" className="size-6" />
              {social.label}
            </a>
          ))}
          <hr className="my-2 border-line" />
          <button
            type="button"
            className={row}
            onClick={() => {
              close();
              off.current?.showModal();
            }}
          >
            <Icon name="power" className="size-6" />
            Shut down
          </button>
        </nav>
      </div>

      <dialog
        ref={off}
        aria-label="Shut down"
        className="h-dvh max-h-none w-screen max-w-none bg-black"
      >
        <button
          type="button"
          onClick={() => off.current?.close()}
          className="grid size-full place-content-center gap-6 px-6 text-center text-[clamp(1.125rem,3vw,1.75rem)] leading-snug text-[#ff9a3c]"
        >
          It&apos;s now safe to turn off
          <br />
          your computer.
          <span className="text-[0.9375rem] text-faint">Or click to keep playing</span>
        </button>
      </dialog>
    </header>
  );
}
