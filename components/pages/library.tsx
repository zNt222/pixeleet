"use client";

import Link from "next/link";
import { Manual } from "@/components/manual";
import { Index, Window } from "@/components/window";
import { guides, guideWords } from "@/lib/guides";
import { useLang } from "@/lib/i18n";

/** Every manual, for the yellow panel. */
export const ManualIndex = ({ label, current }: { label: string; current?: string }) => (
  <Index label={label} items={guides.map((guide) => ({ key: guide.slug, name: guide.system, href: `/guides/${guide.slug}/`, current: guide.slug === current }))} />
);

/** Manuals on metal shelves, covers to the front, as in a shop. */
export function Library() {
  const words = guideWords[useLang()];
  return (
    <Window
      icon="book"
      label="C:\Society\Library"
      status={`${words.count}: ${guides.length}`}
      picture="book"
      title={words.title}
      intro={words.intro}
      index={<ManualIndex label={words.index} />}
      indexOnPhone={false}
    >
      <ul aria-label={words.shelf} className="grid shrink-0 grid-cols-2 border-black pb-8 max-lg:border-t sm:grid-cols-3 lg:grid-cols-4">
        {guides.map((guide) => (
          <li key={guide.slug} className="flex items-end px-3.5 pt-6 md:px-4 md:pt-7">
            <Link
              href={`/guides/${guide.slug}/`}
              aria-label={`${guide.system}, ${guide.emulator}`}
              className="group relative block w-full pb-3.5 outline-offset-4 after:absolute after:-inset-x-3.5 after:bottom-0 after:h-3.5 after:border-y after:border-t-white after:border-b-black after:bg-chrome focus-visible:outline-black md:after:-inset-x-4"
            >
              <span className="block transition-transform duration-150 ease-out group-hover:-translate-y-2.5 group-focus-visible:-translate-y-2.5">
                <Manual guide={guide} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Window>
  );
}
