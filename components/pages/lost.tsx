"use client";

import Link from "next/link";
import { TitleBar } from "@/components/title-bar";
import { useWords } from "@/lib/i18n";

export function Lost() {
  const { lost } = useWords();
  return (
    <main className="pointer-events-none fixed inset-x-0 top-0 bottom-(--bar) grid place-items-center p-4">
      <div data-window className="window pointer-events-auto raised w-full max-w-[30rem] bg-chrome p-[3px]">
        <TitleBar icon="hazard" label={lost.window} />
        <div className="pressed mt-[3px] bg-white px-6 py-8 text-black">
          <h1 className="display [--size:2.75rem]">{lost.title}</h1>
          <p className="mt-2">{lost.text}</p>
          <Link href="/home/" className="button mt-6">
            {lost.go}
          </Link>
        </div>
      </div>
    </main>
  );
}
