"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Follow } from "@/components/follow";
import { openLanguages } from "@/components/language-window";
import { surprise } from "@/components/popups";
import { TitleBar } from "@/components/title-bar";
import { games } from "@/lib/games";
import { setLang, useWords } from "@/lib/i18n";
import { languages } from "@/lib/lang";

/** Words the terminal understands, and where they lead. */
const places: Record<string, string> = {
  home: "/home/",
  games: "/games/",
  guides: "/guides/",
  tv: "/tv/",
  about: "/about/",
  contact: "/contact/",
  ...Object.fromEntries(games.filter((game) => game.embed).map((game) => [game.slug, `/games/#play-${game.slug}`])),
};

/** The landing page: one open window, a terminal that answers. */
export function Desktop() {
  const router = useRouter();
  const { land, ui } = useWords();
  const [lines, setLines] = useState<{ command: string; reply: string }[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ready to type at a desk, without summoning the keyboard on a phone.
    if (matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (lines.length) screen.current?.scrollTo(0, screen.current.scrollHeight);
  }, [lines]);

  const answer = (word: string) => {
    if (!word) return "";
    if (Object.hasOwn(places, word)) {
      router.push(places[word]);
      return `${land.opening} ${word}`;
    }
    const language = languages.find(({ id }) => word === id || word === `lang ${id}`);
    if (language) {
      setLang(language.id);
      return language.name;
    }
    switch (word) {
      case "help":
        return `${land.help}\n  ${Object.keys(places).join("\n  ")}\n  lang, popup, dir, ver, cls`;
      case "dir":
        return Object.keys(places)
          .map((name) => `${name.toUpperCase().padEnd(17)}<DIR>`)
          .join("\n");
      case "lang":
      case "language":
        openLanguages();
        return ui.language;
      case "popup":
        surprise();
        return land.popup;
      case "ver":
        return "Pixeleet 98";
      case "1337":
        return land.welcome;
      default:
        return land.bad;
    }
  };

  const run = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const command = input.current?.value.trim() ?? "";
    if (input.current) input.current.value = "";
    const word = command.toLowerCase().replace(/^(cd|open|play|run|start)\s+/, "").replace(/\.exe$/, "");
    if (word === "cls") return setLines([]);
    const reply = answer(word);
    setLines((all) => [...all, { command, reply }]);
  };

  return (
    <main
      className="pointer-events-none fixed inset-x-0 top-0 bottom-(--bar) grid grid-rows-[minmax(0,1fr)] place-items-center p-2 max-md:place-items-start max-md:pb-52 sm:p-5 md:px-36"
    >
      <div data-window className="window pointer-events-auto raised flex max-h-full min-h-0 w-full max-w-[46rem] flex-col bg-chrome p-[3px]">
        <TitleBar icon="prompt" label="society.exe" />
        <div
          ref={screen}
          onClick={(event) => {
            if (!(event.target as Element).closest("a, button") && !getSelection()?.toString()) input.current?.focus();
          }}
          className="pressed scroll-pane mt-[3px] min-h-0 bg-pane px-5 py-5 font-mono text-[0.9375rem] md:px-9 md:py-8"
        >
          <p className="text-faint">C:\&gt;society</p>
          <h1 className="display mt-4 text-ink [--lead:0.86] [--shrink:1] [--size:clamp(3.25rem,min(16.5vw,16svh),7.25rem)] md:mt-5">
            The Pixeleet
            <br />
            Society
          </h1>
          <p className="mt-4 max-w-[31rem] font-sans text-[1.1875rem] leading-snug text-pretty md:mt-5 md:text-[1.3125rem]">{land.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-2 md:mt-7">
            <Link href="/home/" className="button bg-acid hover:bg-white">
              {land.enter}
            </Link>
            <Follow />
          </div>

          <div className="mt-6 space-y-1 md:mt-8">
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
                aria-label={ui.command}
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
    </main>
  );
}
