"use client";

import Link from "next/link";
import { Follow } from "@/components/follow";
import { Window } from "@/components/window";
import { useWords } from "@/lib/i18n";
import { asset, site } from "@/lib/site";

export function About() {
  const { about, nav } = useWords();
  return (
    <Window
      icon="computer"
      label="C:\Society\About"
      status={site.name}
      picture="computer"
      title={nav.about}
      index={
        <dl className="border-b border-black">
          {about.props.map(([label, value]) => (
            <div key={label} className="flex min-h-10 items-center justify-between gap-4 border-t border-black px-4 py-1.5 leading-tight md:px-5">
              <dt>{label}</dt>
              <dd className="text-right font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      }
    >
      <div className="grid shrink-0 overflow-hidden border-y border-black bg-hot sm:grid-cols-[minmax(0,1fr)_auto] lg:border-t-0">
        <h2 className="display px-4 pt-7 pb-7 [--size:clamp(3.25rem,14vw,4rem)] sm:self-center md:px-8 md:[--size:4.75rem]">{about.title}</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/head.png")} alt="" width={450} height={582} className="h-64 w-full bg-black object-contain object-bottom pt-4 max-sm:border-t max-sm:border-black sm:h-full sm:min-h-80 sm:w-64 md:w-72 sm:border-l sm:border-black sm:px-4" />
      </div>

      <div className="shrink-0 px-4 py-8 md:px-8 md:py-10">
        <p className="max-w-[40rem] text-[1.4375rem] leading-[1.4] font-medium text-pretty">{about.p1}</p>
        <div className="mt-6 grid gap-x-10 gap-y-5 text-[1.1875rem] sm:grid-cols-2">
          <p className="text-pretty">{about.p2}</p>
          <p className="text-pretty">{about.p3}</p>
        </div>
        <Link href="/games/" className="button mt-7 bg-acid hover:bg-signal">
          {about.link}
        </Link>
      </div>

      <dl className="grid shrink-0 gap-px border-y border-black bg-black sm:grid-cols-2">
        {about.beliefs.map(([title, text]) => (
          <div key={title} className="bg-white px-4 pt-5 pb-7 md:px-8 md:pt-6 md:pb-8">
            <dt className="display [--size:2.5rem]">{title}</dt>
            <dd className="mt-2 leading-snug text-pretty">{text}</dd>
          </div>
        ))}
      </dl>
      <Follow className="px-4 py-7 md:px-8" />
    </Window>
  );
}
