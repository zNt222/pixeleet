"use client";

import Link from "next/link";
import { Fragment, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { Icon } from "@/components/icon";
import { Drawing } from "@/components/manual";
import { ManualIndex } from "@/components/pages/library";
import { Window } from "@/components/window";
import { guides, guideWords, systems, type Guide, type Step, type System } from "@/lib/guides";
import type { GuideWords } from "@/lib/guides/en";
import { useLang } from "@/lib/i18n";

export const systemNames: Record<System, string> = { windows: "Windows", mac: "macOS", linux: "Linux", android: "Android" };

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

const tool =
  "raised flex min-h-11 items-center justify-center gap-2 bg-chrome px-3 font-bold whitespace-nowrap hover:bg-[#dcdcdc] focus-visible:-outline-offset-3 focus-visible:outline-black";

export const Address = ({ href }: { href: string }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
  </a>
);

/** Turns `code` and {link} into the real thing. */
export const rich = (text: string, link?: string): ReactNode =>
  text
    .split(/(`[^`]+`|\{link\})/)
    .map((part, index) => (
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

  const bar = (
    <div data-noprint className="sticky top-0 z-10 flex shrink-0 gap-1 border-y border-black bg-chrome p-1 leading-tight text-black lg:border-t-0">
      <div role="group" aria-label={words.os} className="grid min-w-0 flex-1 grid-cols-4 gap-1 md:flex-none">
        {systems.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === system}
            onClick={() => choose(item)}
            className={`${tool} max-md:px-0 max-sm:text-[1rem] aria-pressed:pressed aria-pressed:bg-signal`}
          >
            {systemNames[item]}
          </button>
        ))}
      </div>
      <button type="button" aria-label={words.pdf} title={words.pdf} onClick={() => print()} className={`${tool} md:ml-auto`}>
        <Icon name="print" className="size-5" />
        <span className="max-md:hidden">{words.pdf}</span>
      </button>
    </div>
  );

  return (
    <Window
      icon="book"
      label={guide.file}
      status={`${guide.system}, ${guide.emulator}`}
      picture="book"
      title={guide.system}
      long
      intro={
        <>
          <p>{text.about}</p>
          <dl className="mt-4 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-3 leading-tight gap-y-1 text-[1.0625rem]">
            {facts.map(([label, value]) => (
              <div key={label} className="contents">
                <dt>{label}</dt>
                <dd className="font-bold [overflow-wrap:anywhere] [&_a]:link">{value}</dd>
              </div>
            ))}
          </dl>
        </>
      }
      index={<ManualIndex label={words.index} current={slug} />}
      bar={bar}
    >
      <div data-noprint style={{ background: guide.book.background }} className="grid shrink-0 place-items-center border-b border-black py-5">
        <Drawing guide={guide} className="h-40 md:h-52" />
      </div>

      <article className="px-4 pt-7 pb-12 md:px-12 md:pt-9 md:pb-14">
        <div className="prose">
          {/* Paper has no tabs: the PDF gets all four systems. */}
          {systems.map((item) => (
            <section key={item} className={item === system ? "" : "hidden print:block"}>
              <h2 className={item === system ? "mt-0!" : ""}>
                {words.install}, {systemNames[item]}
              </h2>
              <Steps
                items={guide.install[item].map((step, index) => (
                  <Installation key={index} step={step} guide={guide} words={words} />
                ))}
              />
            </section>
          ))}

          <h2>{words.first}</h2>
          <Steps items={text.first.map((line) => rich(line, guide.link))} />

          <h2>{words.tip}</h2>
          <p className="text-pretty">{rich(text.tip, guide.link)}</p>

          <aside className="mt-10 border border-black bg-acid p-4 text-[1.0625rem] leading-snug text-pretty md:p-5">
            <strong className="display mb-1.5 block [--size:1.75rem]">{words.rule}</strong>
            {words.ruleText}
          </aside>
        </div>
      </article>

      <Link
        data-noprint
        href={`/guides/${next.slug}/`}
        className="group mt-auto grid shrink-0 grid-cols-[minmax(0,2fr)_minmax(0,3fr)] border-t border-black focus-visible:-outline-offset-4 focus-visible:outline-black"
      >
        <span style={{ background: next.book.background }} className="grid place-items-center border-r border-black py-4">
          <Drawing guide={next} className="h-24 max-w-full md:h-28" />
        </span>
        <span className="self-center px-4 py-6 md:px-8">
          <span className="block font-bold">{words.next}</span>
          <span className="display mt-1 block [--shrink:1] [--size:2.375rem]">
            <span className="group-hover:bg-signal">{next.system}</span>
          </span>
        </span>
      </Link>
    </Window>
  );
}

export const Steps = ({ items }: { items: ReactNode[] }) =>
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
      <span className="text-pretty">{sentence}</span> {value.startsWith("https:") && <Address href={value} />}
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
    <span className="mt-3 flex items-stretch bg-pane font-mono text-[1rem] print:border print:border-black print:bg-white">
      <span className="min-w-0 flex-1 px-4 py-3 leading-relaxed [overflow-wrap:anywhere] text-signal select-all print:text-black">{line}</span>
      <button
        type="button"
        onClick={() =>
          navigator.clipboard?.writeText(line).then(
            () => setCopied(true),
            () => {},
          )
        }
        className="raised m-1 min-w-24 bg-chrome px-3 font-sans font-bold text-black hover:bg-[#dcdcdc] focus-visible:-outline-offset-3 focus-visible:outline-black print:hidden"
      >
        <span aria-live="polite">{copied ? words.copied : words.copy}</span>
      </button>
    </span>
  );
}
