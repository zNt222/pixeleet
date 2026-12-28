"use client";

import Link from "next/link";
import { Window } from "@/components/window";
import { guides, guideWords } from "@/lib/guides";
import { useLang } from "@/lib/i18n";

/** A shelf of thick software manuals. Each one opens in the reader. */
export function Library() {
  const words = guideWords[useLang()];
  return (
    <Window icon="book" label="C:\Society\Library" status={`${words.count}: ${guides.length}`}>
      <h1 className="text-[clamp(1.875rem,5vw,3rem)] leading-tight font-normal tracking-[-0.055em]">{words.title}</h1>
      <p className="mt-3 max-w-[38rem] text-[1.125rem] leading-relaxed text-pretty">{words.intro}</p>

      <ul aria-label={words.shelf} className="mt-9 grid grid-cols-6 gap-y-7 md:flex">
        {guides.map((guide) => (
          <li
            key={guide.slug}
            style={{ ["--w" as string]: guide.book.width }}
            className="flex h-56 items-end border-b-[9px] border-[#8a5a30] px-px shadow-[0_3px_0_#4d3017] md:h-80 md:flex-[var(--w)_1_0%]"
          >
            <Link
              href={`/guides/${guide.slug}/`}
              style={{ background: guide.book.color, height: `${guide.book.height}%` }}
              className="book flex w-full flex-col items-center justify-between overflow-hidden py-2 font-mono text-white md:py-3"
            >
              <span aria-hidden className="h-1.5 w-full border-y border-acid" />
              <span className="min-h-0 flex-1 py-2.5 text-[0.9375rem] leading-tight whitespace-pre [writing-mode:vertical-rl] md:text-[1.125rem]">
                {guide.book.spine ?? guide.system}
              </span>
              <span className="text-[0.75rem] leading-tight whitespace-nowrap text-white/85 [writing-mode:vertical-rl] max-md:hidden">{guide.emulator}</span>
              <span aria-hidden className="mt-2.5 h-1.5 w-full border-y border-acid" />
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="index" className="mt-12">
        <h2 id="index" className="text-[1rem] font-medium">
          {words.index}
        </h2>
        <ul className="mt-4 border-t border-line">
          {guides.map((guide) => (
            <li key={guide.slug} className="border-b border-line">
              <Link
                href={`/guides/${guide.slug}/`}
                className="group grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-4 px-2 py-4 hover:bg-signal hover:text-black focus-visible:-outline-offset-2 sm:px-3 md:grid-cols-[0.75rem_15rem_minmax(0,1fr)]"
              >
                <span aria-hidden style={{ background: guide.book.color }} className="row-span-2 border border-lit md:row-span-1" />
                <span className="font-mono leading-snug">
                  <span className="block text-[1.0625rem] text-ink group-hover:text-black">{guide.system}</span>
                  <span className="text-[0.9375rem]">{guide.emulator}</span>
                </span>
                <span className="text-[1rem] leading-relaxed text-pretty max-md:col-start-2 max-md:mt-1.5">{words.guides[guide.slug].about}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Window>
  );
}
