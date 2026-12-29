"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Flag } from "@/components/flag";
import { Icon } from "@/components/icon";
import { openLanguages } from "@/components/language-window";
import { surprise } from "@/components/popups";
import { games } from "@/lib/games";
import { useLang, useWords } from "@/lib/i18n";
import { sky, toggleSky } from "@/lib/sky";
import { legal } from "@/lib/legal";
import { nav, site, socials } from "@/lib/site";
import { setDark, useDark } from "@/lib/theme";

const subscribe = (tick: () => void) => {
  const timer = setInterval(tick, 5000);
  return () => clearInterval(timer);
};
const readClock = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

const row = "flex w-full items-center gap-4 px-4 py-2 text-left text-black hover:bg-signal focus-visible:-outline-offset-2 focus-visible:bg-signal focus-visible:outline-black";
const tray = "grid h-full w-9 place-items-center hover:bg-title hover:text-[#fff] focus-visible:-outline-offset-3 focus-visible:outline-black";
const rule = "mx-1 my-1 border-t-[#808080] border-b border-b-white";

/** The navigation bar: a taskbar, with a Start menu that doubles as the mobile menu. */
export function Taskbar() {
  const pathname = usePathname();
  const lang = useLang();
  const { nav: names, ui, gate } = useWords();
  const dark = useDark();
  const menu = useRef<HTMLDivElement>(null);
  const off = useRef<HTMLDialogElement>(null);
  const clock = useSyncExternalStore(subscribe, readClock, () => "");
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const video = sky();
    const update = () => setMoving(!video?.paused);
    video?.addEventListener("play", update);
    video?.addEventListener("pause", update);
    return () => {
      video?.removeEventListener("play", update);
      video?.removeEventListener("pause", update);
    };
  }, []);

  // Articles belong to Home.
  const isCurrent = (href: string) =>
    `${pathname.replace(/\/$/, "")}/` === href || (href === "/home/" && pathname.startsWith("/blog/"));
  const current = nav.find((item) => isCurrent(item.href));

  const close = () => menu.current?.matches(":popover-open") && menu.current.hidePopover();
  useEffect(() => void close(), [pathname]);

  return (
    <header className="fixed inset-x-0 bottom-0 z-40 h-(--bar) border-t border-white bg-chrome text-[1.0625rem] leading-tight text-black">
      <div className="flex h-full items-center gap-2 px-1.5">
        <button type="button" popoverTarget="start" className="raised flex h-9 items-center gap-2 px-3 font-bold whitespace-nowrap hover:bg-lift active:pressed focus-visible:outline-black">
          <Icon name="joystick" className="size-[18px]" />
          {ui.start}
        </button>

        <nav aria-label="Main" className="min-w-0 flex-1 border-l border-[#808080] pl-2">
          <ul className="flex gap-1.5">
            {nav.map((item) => (
              <li key={item.key} className={`min-w-0 ${item === current ? "" : "max-lg:hidden"}`}>
                <Link
                  href={item.href}
                  aria-current={item === current ? "page" : undefined}
                  className="raised flex h-9 items-center gap-2 px-3 whitespace-nowrap hover:bg-lift focus-visible:outline-black aria-[current=page]:pressed aria-[current=page]:bg-well aria-[current=page]:font-bold xl:min-w-32"
                >
                  <Icon name={item.icon} className="size-[18px]" />
                  <span className="truncate">{names[item.key]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="pressed flex h-9 items-center">
          <a href={site.instagram} target="_blank" rel="noreferrer" aria-label={ui.instagram} title={ui.instagram} className={`${tray} max-sm:hidden`}>
            <Icon name="camera" className="size-[18px]" />
          </a>
          <a href={`${site.youtube}?sub_confirmation=1`} target="_blank" rel="noreferrer" aria-label={ui.youtube} title={ui.youtube} className={`${tray} max-sm:hidden`}>
            <Icon name="video" className="size-[18px]" />
          </a>
          <button type="button" onClick={openLanguages} aria-label={ui.language} title={ui.language} className={tray}>
            <Flag lang={lang} className="h-3.5 w-[21px]" />
          </button>
          <button type="button" onClick={() => setDark(!dark)} aria-label={dark ? ui.light : ui.dark} title={dark ? ui.light : ui.dark} className={tray}>
            <Icon name={dark ? "sun" : "moon"} className="size-[18px]" />
          </button>
          <button type="button" onClick={toggleSky} aria-label={moving ? ui.pause : ui.resume} title={moving ? ui.pause : ui.resume} className={tray}>
            <Icon name={moving ? "pause" : "play"} className="size-[18px]" />
          </button>
          <time className="min-w-14 pr-3 pl-1 text-center" suppressHydrationWarning>
            {clock}
          </time>
        </div>
      </div>

      <div ref={menu} id="start" popover="auto" className="start-menu raised max-h-[calc(100dvh-3.25rem)] w-[min(20.5rem,100vw)] overflow-y-auto bg-chrome p-[3px] open:flex">
        <p aria-hidden className="flex w-10 shrink-0 items-center justify-end bg-linear-to-t from-title to-[#1084d0] py-4 text-[#fff] [writing-mode:vertical-rl]">
          <span className="mb-4 rotate-180">{site.name}</span>
        </p>
        <nav aria-label={ui.start} className="flex-1 py-1">
          {nav.map((item) => (
            <Link key={item.key} href={item.href} onClick={close} className={row}>
              <Icon name={item.icon} className="size-6" />
              {names[item.key]}
            </Link>
          ))}
          <hr className={rule} />
          <Link
            href={`/games/#play-${games[0].slug}`}
            onClick={(event) => {
              close();
              if (!pathname.startsWith("/games")) return;
              event.preventDefault(); // already there: just open the game
              dispatchEvent(new CustomEvent("play", { detail: games[0].slug }));
            }}
            className={row}
          >
            <Icon name="hazard" className="size-6" />
            {ui.play} {games[0].title}
          </Link>
          <button
            type="button"
            className={row}
            onClick={() => {
              close();
              openLanguages();
            }}
          >
            <Icon name="words" className="size-6" />
            {ui.language}
          </button>
          <button
            type="button"
            className={row}
            onClick={() => {
              close();
              surprise();
            }}
          >
            <Icon name="spark" className="size-6" />
            {ui.surprise}
          </button>
          <button
            type="button"
            className={row}
            onClick={() => {
              close();
              setDark(!dark);
            }}
          >
            <Icon name={dark ? "sun" : "moon"} className="size-6" />
            {dark ? ui.light : ui.dark}
          </button>
          <Link href="/" onClick={close} className={row}>
            <Icon name="note" className="size-6" />
            {gate.change}
          </Link>
          <hr className={rule} />
          {socials.map((social) => (
            <a key={social.key} href={social.href} target="_blank" rel="noreferrer" className={row}>
              <Icon name={social.icon} className="size-6" />
              {social.label}
            </a>
          ))}
          <hr className={rule} />
          <button
            type="button"
            className={row}
            onClick={() => {
              close();
              off.current?.showModal();
            }}
          >
            <Icon name="power" className="size-6" />
            {ui.off}
          </button>
          <p className="flex flex-wrap gap-x-4 px-4 pt-1 text-[0.9375rem]">
            {(["terms", "privacy"] as const).map((item) => (
              <Link key={item} href={`/${item}/`} onClick={close} className="py-1 text-black underline underline-offset-2 hover:bg-signal focus-visible:outline-black">
                {legal[lang][item]}
              </Link>
            ))}
          </p>
          <p className="px-4 pt-1 pb-1 text-[0.8125rem] text-[#404040]">
            © {new Date().getFullYear()} {site.name}
          </p>
        </nav>
      </div>

      <dialog ref={off} aria-label={ui.off} className="h-dvh max-h-none w-screen max-w-none bg-[#000]">
        <button
          type="button"
          onClick={() => off.current?.close()}
          className="grid size-full place-content-center gap-6 px-6 text-center text-[clamp(1.125rem,3vw,1.75rem)] leading-snug text-[#ff9a3c]"
        >
          {ui.off1}
          <br />
          {ui.off2}
          <span className="text-[0.9375rem] text-faint">{ui.off3}</span>
        </button>
      </dialog>
    </header>
  );
}
