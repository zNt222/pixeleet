"use client";

import { useEffect, useRef, useState } from "react";
import { ColorIcon } from "@/components/color-icon";
import { Flag } from "@/components/flag";
import { TitleBar } from "@/components/title-bar";
import { setLang, useLang } from "@/lib/i18n";
import { languages } from "@/lib/lang";
import { legal, sections, type Document } from "@/lib/legal";

/**
 * The window that greets everyone who arrives: language first, then the terms.
 *
 * It comes back at every new visit (a new tab, or the browser opened again) and
 * not while someone moves between the pages. To ask only once per device, use
 * localStorage in place of sessionStorage here.
 */
const memory = () => sessionStorage;
const KEY = "accepted";

const accepted = () => {
  try {
    return memory().getItem(KEY) === "yes";
  } catch {
    return false;
  }
};

export function Setup() {
  const lang = useLang();
  const words = legal[lang];
  const [document, setDocument] = useState<Document>("terms");
  const [ticked, setTicked] = useState(false);
  const [missing, setMissing] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const done = useRef(false);
  const box = useRef<HTMLInputElement>(null);
  const text = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const greet = () => {
      // Whoever comes from the first page sees the glitch through before being asked.
      if (window.document.querySelector("[data-glitch]")) timer = setTimeout(greet, 80);
      else if (!accepted() && !dialog.current?.open) dialog.current?.showModal();
    };
    // A moment later, so that it lands on top of a game opened from a direct link.
    let timer = setTimeout(greet, 60);
    return () => clearTimeout(timer);
  }, []);

  const enter = () => {
    if (!ticked) {
      setMissing(true);
      box.current?.focus();
      return;
    }
    try {
      memory().setItem(KEY, "yes");
    } catch {}
    done.current = true;
    dialog.current?.close();
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="setup-title"
      // Esc doesn't skip it.
      onCancel={(event) => event.preventDefault()}
      onClose={() => !done.current && dialog.current?.showModal()}
      className="window raised m-auto h-[min(44rem,calc(100dvh-0.75rem))] max-h-none w-[min(36rem,calc(100vw-0.75rem))] max-w-none flex-col bg-chrome p-[3px] text-black backdrop:bg-black/45 open:flex"
    >
      <TitleBar icon="words" label={words.window} />
      <div className="pressed mt-[3px] flex min-h-0 flex-1 flex-col bg-white [@media(max-height:520px)]:overflow-y-auto">
        <div className="flex shrink-0 items-center gap-4 border-b border-black bg-acid px-4 py-2.5 sm:py-4">
          <ColorIcon name="words" className="size-10 sm:size-14" />
          <div>
            <h2 id="setup-title" className="display [--size:2.25rem] sm:[--size:3.25rem]">
              {words.title}
            </h2>
            <p className="mt-0.5 leading-tight">{words.choose}</p>
          </div>
        </div>

        <ul className="grid shrink-0 grid-cols-2 gap-px border-b border-black bg-black sm:grid-cols-3">
          {languages.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                lang={item.locale}
                aria-pressed={item.id === lang}
                onClick={() => setLang(item.id)}
                className="flex min-h-11 w-full items-center gap-3 bg-white px-3 text-left leading-tight hover:bg-[#e4e4e4] focus-visible:-outline-offset-3 focus-visible:outline-black aria-pressed:bg-signal aria-pressed:font-bold sm:min-h-12 sm:px-4"
              >
                <Flag lang={item.id} />
                {item.name}
              </button>
            </li>
          ))}
        </ul>

        <div role="group" aria-label={`${words.terms}, ${words.privacy}`} className="grid shrink-0 grid-cols-2 border-b border-black">
          {(["terms", "privacy"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === document}
              onClick={() => {
                setDocument(item);
                text.current?.scrollTo(0, 0);
              }}
              className="min-h-11 min-w-0 bg-[#d4d4d4] px-1.5 text-[1.0625rem] leading-tight break-words hyphens-auto max-sm:text-[1rem] font-bold not-first:border-l not-first:border-black hover:bg-[#e4e4e4] focus-visible:-outline-offset-3 focus-visible:outline-black aria-pressed:bg-white aria-pressed:underline aria-pressed:decoration-hot aria-pressed:decoration-[3px] aria-pressed:underline-offset-4"
            >
              {words[item]}
            </button>
          ))}
        </div>
        <div ref={text} tabIndex={0} aria-label={words[document]} role="region" className="scroll-pane min-h-20 flex-1 [@media(max-height:520px)]:flex-none [@media(max-height:520px)]:overflow-visible px-4 py-3 text-[1.0625rem] leading-normal focus-visible:-outline-offset-3 focus-visible:outline-black">
          <p className="text-mute">{words.updated}</p>
          {sections(words, document).map((section) => (
            <section key={section.title} className="mt-3">
              <h3 className="font-bold">{section.title}</h3>
              <p className="text-pretty">{section.text}</p>
            </section>
          ))}
        </div>
      </div>

      <div className="shrink-0 px-2 pt-2.5 pb-2 sm:px-3">
        <label className="flex cursor-pointer items-start gap-3 leading-snug">
          <input
            ref={box}
            type="checkbox"
            checked={ticked}
            aria-invalid={missing || undefined}
            aria-describedby={missing ? "setup-need" : undefined}
            onChange={(event) => {
              setTicked(event.target.checked);
              setMissing(false);
            }}
            className="mt-0.5 size-5 shrink-0 scheme-light accent-black focus-visible:outline-black"
          />
          {words.accept}
        </label>
        <div className="mt-2 flex items-center justify-end gap-4">
          <p id="setup-need" role="alert" className="leading-tight font-bold text-[#a3005f] empty:hidden">
            {missing && words.need}
          </p>
          <button type="button" onClick={enter} className="button shrink-0 bg-acid px-7 hover:bg-signal">
            {words.enter}
          </button>
        </div>
      </div>
    </dialog>
  );
}
