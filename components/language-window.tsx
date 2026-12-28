"use client";

import { useEffect, useRef, useState } from "react";
import { Flag } from "@/components/flag";
import { controlClass, Glyph, TitleBar } from "@/components/title-bar";
import { setLang, useLang, useWords } from "@/lib/i18n";
import { languages, localeOf, type Lang } from "@/lib/lang";

const EVENT = "languages";
export const openLanguages = () => dispatchEvent(new Event(EVENT));

/** A small setup window that translates the whole site, articles included. */
export function LanguageWindow() {
  const lang = useLang();
  const { lang: words, ui } = useWords();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<Lang | null>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    document.documentElement.lang = localeOf(lang);
  }, [lang]);

  useEffect(() => {
    const show = () => setOpen(true);
    const key = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    addEventListener(EVENT, show);
    addEventListener("keydown", key);
    return () => {
      removeEventListener(EVENT, show);
      removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>("[aria-pressed=true]")?.focus();
  }, [open]);

  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => {
      setLang(busy);
      setBusy(null);
    }, 650);
    return () => clearTimeout(timer);
  }, [busy]);

  if (!open) return null;
  return (
    <section
      aria-label={words.window}
      data-window
      className="window raised fixed inset-0 bottom-(--bar) z-35 m-auto h-fit w-[min(25rem,calc(100vw-1rem))] bg-chrome p-[3px] text-black"
    >
      <TitleBar icon="words" label={words.window}>
        <button type="button" aria-label={ui.close} onClick={() => setOpen(false)} className={controlClass}>
          <Glyph name="close" />
        </button>
      </TitleBar>

      {/* A thin globe, with the chosen flag pinned on it. */}
      <div className="pressed relative mt-[3px] h-28 overflow-hidden bg-pane text-signal">
        <svg viewBox="0 0 400 112" fill="none" stroke="currentColor" aria-hidden className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="200" cy="150" r="132" />
          {[24, 58, 92, 118].map((rx) => (
            <ellipse key={rx} cx="200" cy="150" rx={rx} ry="132" opacity=".55" />
          ))}
          {[40, 66, 96].map((y) => {
            const half = Math.sqrt(132 ** 2 - (150 - y) ** 2);
            return <path key={y} d={`M${200 - half} ${y}Q200 ${y - 11} ${200 + half} ${y}`} opacity=".55" />;
          })}
        </svg>
        <span className="absolute inset-0 grid place-items-center">
          <Flag lang={busy ?? lang} className="h-12 w-[4.5rem]" />
        </span>
      </div>

      <div className="px-3 pt-3 pb-3">
        <p className="font-mono text-[0.9375rem]" role="status">
          {busy ? words.busy : words.title}
        </p>
        <div className="mt-2 h-5">{busy && <div className="progress" />}</div>
        <ul ref={list} className="mt-2 grid grid-cols-2 gap-1.5">
          {languages.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                lang={item.locale}
                aria-pressed={item.id === lang}
                onClick={() => item.id !== lang && setBusy(item.id)}
                className="raised flex min-h-11 w-full items-center gap-3 px-3 text-left font-mono text-[0.9375rem] hover:bg-white focus-visible:outline-black aria-pressed:pressed aria-pressed:bg-title aria-pressed:text-white"
              >
                <Flag lang={item.id} />
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
