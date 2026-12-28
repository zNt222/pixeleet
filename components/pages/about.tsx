"use client";

import Link from "next/link";
import { Follow } from "@/components/follow";
import { Window } from "@/components/window";
import { useWords } from "@/lib/i18n";
import { asset } from "@/lib/site";

export function About() {
  const { about, nav } = useWords();
  return (
    <Window icon="computer" label={nav.about}>
      <h1 className="max-w-[44rem] text-[clamp(1.75rem,4.6vw,2.75rem)] leading-[1.14] font-normal tracking-[-0.055em]">{about.title}</h1>

      <div className="mt-9 grid gap-10 md:grid-cols-[minmax(0,1fr)_19rem] md:gap-12">
        <div className="space-y-5 text-[1.0625rem] text-pretty">
          <p>{about.p1}</p>
          <p>{about.p2}</p>
          <p>{about.p3}</p>
          <p>
            <Link href="/games/" className="link">
              {about.link}
            </Link>
          </p>
        </div>

        <div className="self-start border border-line bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/head.png")} alt="" width={450} height={582} className="mx-auto h-52 w-auto pt-4" />
          <dl className="border-t border-line bg-well px-5 py-3 text-[0.9375rem]">
            {about.props.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 border-b border-line py-2 last:border-0">
                <dt className="font-mono text-faint">{label}</dt>
                <dd className="text-right text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <dl className="mt-12 border-t border-line">
        {about.beliefs.map(([title, text]) => (
          <div key={title} className="grid gap-x-10 gap-y-1.5 border-b border-line py-5 md:grid-cols-[14rem_minmax(0,1fr)]">
            <dt className="font-mono text-[1.0625rem] text-ink">{title}</dt>
            <dd className="max-w-[36rem] text-pretty">{text}</dd>
          </div>
        ))}
      </dl>
      <Follow className="mt-9" />
    </Window>
  );
}
