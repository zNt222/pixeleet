"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon, type IconName } from "@/components/icon";
import { TitleBar } from "@/components/title-bar";
import { surprise } from "@/components/popups";
import { dragWindow } from "@/lib/drag";
import { games } from "@/lib/games";
import { site } from "@/lib/site";

/** Words the terminal understands, and where they lead. */
const places: Record<string, string> = {
  home: "/home/",
  games: "/games/",
  about: "/about/",
  contact: "/contact/",
  ...Object.fromEntries(games.map((game) => [game.slug, `/games/#play-${game.slug}`])),
};

const answers: Record<string, string> = {
  help: `Type a name and press Enter:\n  ${Object.keys(places).join("\n  ")}\n  popup, dir, ver, cls`,
  dir: Object.keys(places)
    .map((name) => `${name.toUpperCase().padEnd(10)}<DIR>`)
    .join("\n"),
  ver: "Pixeleet 98",
  "1337": "Welcome back.",
  popup: "You asked for it.",
};

const shortcuts: { label: string; href: string; icon: IconName }[] = [
  ...site.nav,
  { label: games[0].title, href: places[games[0].slug], icon: "hazard" },
];

/** The landing page: a desktop with one open window, a terminal that answers. */
export function Desktop() {
  const router = useRouter();
  const [lines, setLines] = useState<{ command: string; reply: string }[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ready to type at a desk, without summoning the keyboard on a phone.
    if (matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    screen.current?.scrollTo(0, screen.current.scrollHeight);
  }, [lines]);

  const run = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const command = input.current?.value.trim() ?? "";
    if (input.current) input.current.value = "";
    const word = command.toLowerCase().replace(/^(cd|open|play|run|start)\s+/, "").replace(/\.exe$/, "");
    if (word === "cls") return setLines([]);
    const place = Object.hasOwn(places, word) ? places[word] : undefined;
    const reply = place
      ? `Opening ${word}`
      : !word
        ? ""
        : Object.hasOwn(answers, word)
          ? answers[word]
          : "Bad command or file name. Type help.";
    setLines((all) => [...all, { command, reply }]);
    if (place) router.push(place);
    if (word === "popup") surprise();
  };

  return (
    <main data-sky className="flex min-h-[calc(100svh-var(--bar))] flex-col gap-10 px-4 py-4 md:flex-row md:p-6">
      <div data-sky className="flex flex-1 items-center justify-center md:order-2 md:pr-[7rem]">
        <div data-window className="window raised w-full max-w-[46rem] bg-chrome p-[3px]">
          <TitleBar icon="prompt" label="society.exe" onPointerDown={dragWindow} className="select-none" />
          <div
            ref={screen}
            onClick={() => !getSelection()?.toString() && input.current?.focus()}
            className="pressed mt-[3px] max-h-[calc(100svh-var(--bar)-6rem)] overflow-y-auto bg-pane px-5 pt-7 pb-6 font-mono text-[0.9375rem] md:px-9 md:pt-9 md:pb-8"
          >
            <p className="text-faint">C:\&gt;society</p>
            <h1 className="mt-6 text-[clamp(2.125rem,min(8.6vw,9svh),4.25rem)] leading-[1.02] font-normal tracking-[-0.065em]">
              The Pixeleet
              <br />
              Society
            </h1>
            <p className="mt-6 max-w-[30rem] font-sans text-[1.125rem] leading-relaxed text-pretty">{site.tagline}</p>
            <Link href="/home/" className="button mt-7">
              Enter the Society
            </Link>

            <div className="mt-9 space-y-1">
              <div role="log" className="space-y-1 whitespace-pre-wrap">
                {lines.map((line, index) => (
                  <div key={index}>
                    <p className="text-faint">C:\&gt;{line.command}</p>
                    {line.reply && <p className="text-ink">{line.reply}</p>}
                  </div>
                ))}
              </div>
              <form onSubmit={run} className="flex text-signal">
                <label htmlFor="command">C:\&gt;</label>
                <input
                  ref={input}
                  id="command"
                  aria-label="Command"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="help"
                  className="min-w-0 flex-1 bg-transparent text-base text-ink caret-signal outline-none [caret-shape:block] placeholder:text-faint md:text-[0.9375rem]"
                />
              </form>
            </div>
          </div>
        </div>
      </div>

      <ul data-sky className="grid grid-cols-3 content-start gap-y-5 md:order-1 md:w-28 md:grid-cols-1 md:gap-y-6">
        {shortcuts.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="group flex flex-col items-center gap-1.5 text-center font-mono text-[0.875rem] leading-snug text-white">
              <span className="raised grid size-12 place-items-center bg-chrome text-black">
                <Icon name={item.icon} className="size-8" />
              </span>
              <span className="bg-[#17529f] px-1.5 group-hover:bg-title">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
