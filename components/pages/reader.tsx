"use client";

import Link from "next/link";
import { Fragment, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { Icon } from "@/components/icon";
import { Window } from "@/components/window";
import { guides, guideWords, systems, type Guide, type Step, type System } from "@/lib/guides";
import type { GuideWords } from "@/lib/guides/en";
import { useLang } from "@/lib/i18n";

const systemNames: Record<System, string> = { windows: "Windows", mac: "macOS", linux: "Linux", android: "Android" };

/* The system starts as the visitor's own, and a choice stays while they browse. */
let chosen: System | null = null;
const EVENT = "guide-system";
const detect = (): System => {
  if (chosen) return chosen;
  const agent = navigator.userAgent;
  if (/Android/.test(agent)) return "android";
  if (/Mac OS X|Macintosh/.test(agent)) return "mac";
  return /Linux|CrOS/.test(agent) ? "linux" : "windows";
};
const subscribe = (tick: () => void) => {
  addEventListener(EVENT, tick);
  return () => removeEventListener(EVENT, tick);
};
const choose = (system: System) => {
  chosen = system;
  dispatchEvent(new Event(EVENT));
};

const tool = "raised flex min-h-9 items-center justify-center gap-2 bg-chrome px-3 whitespace-nowrap hover:bg-[#dcdcdc] focus-visible:-outline-offset-3 focus-visible:outline-black";

const Address = ({ href }: { href: string }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
  </a>
);

/** Turns `code` and {link} into the real thing. */
const rich = (text: string, link?: string): ReactNode =>
  text.split(/(`[^`]+`|\{link\})/).map((part, index) => (
    <Fragment key={index}>{part === "{link}" && link ? <Address href={link} /> : part.startsWith("`") ? <code>{part.slice(1, -1)}</code> : part}</Fragment>
  ));

/** One manual on white paper, in a reader that can also save it as a PDF. */
export function Reader({ slug }: { slug: string }) {
  const lang = useLang();
  const words = guideWords[lang];
  const system = useSyncExternalStore(subscribe, detect, () => "windows" as System);
  const at = guides.findIndex((item) => item.slug === slug);
  const guide = guides[at];
  const next = guides[(at + 1) % guides.length];
  const text = words.guides[slug];
  const facts = [
    [words.emulator, guide.emulator],
    [words.bios, words.biosIs[guide.bios]],
    [words.power, words.powerIs[guide.power]],
    [words.site, <Address key="site" href={guide.site} />],
  ] as const;

  return (
    <Window icon="book" label={guide.file} pane="bg-[#808080]" status={`${guide.system}, ${guide.emulator}`}>
      <div className="sticky top-0 z-10 flex flex-wrap gap-1 border-b border-[#4a4a4a] bg-chrome p-1 font-mono text-[0.875rem] text-black print:hidden">
        <Link href="/guides/" className={tool}>
          <Icon name="book" className="size-[18px]" />
          {words.all}
        </Link>
        <button type="button" onClick={() => print()} className={`${tool} max-md:ml-auto md:order-last`}>
          <Icon name="print" className="size-[18px]" />
          {words.pdf}
        </button>
        <div role="group" aria-label={words.os} className="grid grid-cols-4 gap-px max-md:w-full md:mr-auto md:ml-3">
          {systems.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === system}
              onClick={() => choose(item)}
              className={`${tool} max-md:min-h-11 max-md:px-1 aria-pressed:pressed aria-pressed:bg-signal`}
            >
              {systemNames[item]}
            </button>
          ))}
        </div>
      </div>

      <article className="paper mx-auto my-4 max-w-[47rem] border border-black bg-white text-black max-md:mx-2 md:my-8">
        <header style={{ background: guide.book.color }} className="px-5 py-7 text-white sm:px-12 sm:py-10">
          <h1 className="text-[clamp(1.875rem,6vw,3.25rem)] leading-[1.05] font-normal tracking-[-0.055em] text-white">{guide.system}</h1>
          <p className="mt-3 max-w-[34rem] text-[1.125rem] leading-relaxed text-pretty">{text.about}</p>
        </header>
        <div className="px-5 pt-6 pb-10 sm:px-12 sm:pb-14">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-b border-[#b5b5b5] pb-6 sm:grid-cols-[repeat(3,auto)_minmax(0,1.6fr)]">
            {facts.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-[0.875rem] text-[#5a5a5a]">{label}</dt>
                <dd className="leading-snug break-words">{value}</dd>
              </div>
            ))}
          </dl>

          {/* Paper has no tabs: the PDF gets all four systems. */}
          {systems.map((item) => (
            <section key={item} className={item === system ? "" : "hidden print:block"}>
              <h2>
                {words.install}, {systemNames[item]}
              </h2>
              <Steps items={guide.install[item].map((step, index) => <Installation key={index} step={step} guide={guide} words={words} />)} />
            </section>
          ))}

          <h2>{words.first}</h2>
          <Steps items={text.first.map((line) => rich(line, guide.link))} />

          <h2>{words.tip}</h2>
          <p className="text-pretty">{rich(text.tip, guide.link)}</p>

          <aside className="mt-9 border-l-[5px] pl-4 text-[1rem] leading-relaxed text-pretty" style={{ borderColor: guide.book.color }}>
            <strong className="font-mono font-medium">{words.rule}</strong>
            <br />
            {words.ruleText}
          </aside>
        </div>
      </article>

      <p className="mx-auto mb-8 flex max-w-[47rem] justify-end px-2 md:px-0 print:hidden">
        <Link href={`/guides/${next.slug}/`} className="button">
          {words.next}: {next.system}
        </Link>
      </p>
    </Window>
  );
}

const Steps = ({ items }: { items: ReactNode[] }) =>
  items.length === 1 ? (
    <div>{items[0]}</div>
  ) : (
    <ol>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ol>
  );

function Installation({ step, guide, words }: { step: Step; guide: Guide; words: GuideWords }) {
  const { how, value = "" } = step;
  const sentence = words.how[how].replace("{name}", step.name ?? guide.emulator).replace("{value}", value);
  return (
    <>
      <span className="text-pretty">{sentence}</span>{" "}
      {value.startsWith("https:") && <Address href={value} />}
      {/^(winget|brew|flatpak) /.test(value) && <Command line={value} words={words} />}
    </>
  );
}

function Command({ line, words }: { line: string; words: GuideWords }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <span className="mt-3 flex items-stretch bg-pane font-mono text-[0.9375rem] print:border print:border-black print:bg-white">
      <span className="min-w-0 flex-1 px-4 py-3 leading-relaxed [overflow-wrap:anywhere] text-signal select-all print:text-black">{line}</span>
      <button
        type="button"
        onClick={() => navigator.clipboard?.writeText(line).then(() => setCopied(true), () => {})}
        className="raised m-1 min-w-24 bg-chrome px-3 text-black hover:bg-[#dcdcdc] focus-visible:-outline-offset-3 focus-visible:outline-black print:hidden"
      >
        <span aria-live="polite">{copied ? words.copied : words.copy}</span>
      </button>
    </span>
  );
}
