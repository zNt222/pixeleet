"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { IconName } from "@/components/icon";
import { controlClass, Glyph, TitleBar } from "@/components/title-bar";
import { useWords } from "@/lib/i18n";
import type { Dict } from "@/lib/i18n/en";
import { socials } from "@/lib/site";

/**
 * Webpunk: things that turn up.
 *
 * A small window opens by itself now and then: two per visit at most, minutes apart,
 * and never over an article or a game. Each one has a button that stops them for good.
 * "Surprise me" in the Start menu, or `popup` in the terminal, opens one on demand.
 */
const FIRST = 40_000; // ms before the first one
const EVERY = 180_000; // ms between that and the next
const MOST = 2; // per visit
const OFF = "popups-off"; // remembered by the browser
const EVENT = "surprise";

export const surprise = () => window.dispatchEvent(new Event(EVENT));

type Popup = { title: string; icon: IconName; body: (close: () => void, words: Dict["pop"]) => ReactNode };

const popups: Record<string, Popup> = {
  winner: {
    title: "winner.htm",
    icon: "globe",
    body: (close, words) => (
      <div className="bg-acid p-4 text-center text-black">
        <p className="marquee bg-[#000] py-1 font-mono text-hot">
          <span>{words.marquee}</span>
        </p>
        <p className="display mt-4 [--size:2.5rem]">{words.visitor}</p>
        <p className="mt-2 leading-snug">{words.prize}</p>
        <button type="button" onClick={close} className="button mt-4">
          {words.claim}
        </button>
      </div>
    ),
  },
  nostalgia: {
    title: "Warning",
    icon: "hazard",
    body: (close, words) => (
      <div className="bg-chrome p-4 text-black">
        <p className="leading-snug">
          <strong>NOSTALGIA.1991</strong> {words.virus}
        </p>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={close} className="button flex-1 px-2">
            {words.keep}
          </button>
          <button type="button" onClick={close} className="button flex-1 px-2">
            {words.keep}
          </button>
        </div>
      </div>
    ),
  },
  ram: { title: "ram_doubler.exe", icon: "disk", body: (close, words) => <Ram words={words} /> },
  dialup: { title: "modem.exe", icon: "prompt", body: (close, words) => <Dialup words={words} /> },
  badges: {
    title: "links.htm",
    icon: "folder",
    body: (close, words) => (
      <div className="bg-pane p-4 text-center">
        <p className="font-bold text-ink">{words.links}</p>
        <ul className="mt-3 grid grid-cols-2 justify-items-center gap-2 text-[0.9375rem] leading-none font-bold">
          {socials.map((social) => (
            <li key={social.key}>
              <a href={social.href} target="_blank" rel="noreferrer" className="raised grid h-11 w-28 place-items-center bg-hot text-black hover:bg-white">
                {social.label}
              </a>
            </li>
          ))}
          <li className="raised grid h-11 w-28 place-items-center bg-title leading-tight text-[#fff]">{words.best}</li>
          <li className="raised grid h-11 w-28 place-items-center bg-[#000] leading-tight text-signal">{words.made}</li>
        </ul>
      </div>
    ),
  },
};
const names = Object.keys(popups);

function Ram({ words }: { words: Dict["pop"] }) {
  const [step, setStep] = useState<"idle" | "busy" | "done">("idle");
  useEffect(() => {
    if (step !== "busy") return;
    const timer = setTimeout(() => setStep("done"), 1600);
    return () => clearTimeout(timer);
  }, [step]);
  return (
    <div className="bg-chrome p-4 text-black">
      <p className="mb-4 leading-snug" role="status">
        {step === "done" ? words.ramDone : words.ram}
      </p>
      {step === "busy" ? (
        <div className="progress" />
      ) : (
        step === "idle" && (
          <button type="button" onClick={() => setStep("busy")} className="button w-full">
            {words.ramGo}
          </button>
        )
      )}
    </div>
  );
}

const CALL = "ATDT 1991\nCONNECT 14400\n\nlogin: guest\npassword: ********\n\n";
function Dialup({ words }: { words: Dict["pop"] }) {
  const text = CALL + words.call;
  const [length, setLength] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setLength((n) => n + 1), 45);
    return () => clearInterval(timer);
  }, []);
  return (
    <pre className="h-60 overflow-hidden bg-[#000] p-4 font-mono text-[0.9375rem] leading-normal text-signal">
      {text.slice(0, length)}█
    </pre>
  );
}

/* ---------- the part that decides when ---------- */

/** Kept across pages, so that moving around does not bring them sooner. */
let next = 0;

const isOff = () => {
  try {
    return localStorage.getItem(OFF) !== null;
  } catch {
    return false;
  }
};

export function Popups() {
  const { pop: words, ui } = useWords();
  const pathname = usePathname();
  const reading = pathname.startsWith("/blog/");
  const landing = pathname.startsWith("/desktop");
  const [open, setOpen] = useState<{ name: string; style: CSSProperties } | null>(null);
  const [off, setOff] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    busy.current = open !== null;
  }, [open]);

  useEffect(() => {
    const show = (asked: boolean) => {
      let seen: string[] = [];
      try {
        seen = JSON.parse(sessionStorage.getItem("popups") ?? "[]");
      } catch {}
      if (!asked && (Date.now() < next || seen.length >= MOST || isOff() || busy.current || document.hidden || document.querySelector("dialog[open], :popover-open, iframe"))) return;
      const roomy = innerWidth >= 1000;
      if (!asked && landing && !roomy) return; // on a phone it would cover the icons
      const left = names.filter((name) => !seen.includes(name));
      next = Date.now() + EVERY;
      const pool = left.length ? left : names;
      const name = pool[Math.floor(Math.random() * pool.length)];
      try {
        sessionStorage.setItem("popups", JSON.stringify([...new Set([...seen, name])]));
      } catch {}
      // Phones: always bottom right, over the taskbar. Larger screens: anywhere along the sides.
      const side = Math.random() < 0.7 ? "right" : "left";
      setOff(isOff());
      setOpen({
        name,
        style: roomy
          ? { [side]: `${side === "left" ? 9 + Math.random() * 4 : 1.5 + Math.random() * 5}rem`, bottom: `${4.5 + Math.random() * 18}rem` }
          : { right: "0.5rem", bottom: "3.5rem" },
      });
    };
    const ask = () => show(true);
    addEventListener(EVENT, ask);
    next ||= Date.now() + FIRST;
    const again = reading ? undefined : setInterval(() => show(false), 2000);
    return () => {
      removeEventListener(EVENT, ask);
      clearInterval(again);
    };
  }, [reading, landing]);

  const toggle = () => {
    try {
      if (off) localStorage.removeItem(OFF);
      else localStorage.setItem(OFF, "yes");
    } catch {}
    setOpen(null);
  };

  const popup = open ? popups[open.name] : null;
  if (!open || !popup) return null;
  return (
    <aside
      key={open.name}
      aria-label={popup.title}
      data-window
      style={open.style}
      className="window raised fixed z-30 w-[17.5rem] bg-chrome p-[3px] text-[1.0625rem]"
    >
      <TitleBar icon={popup.icon} label={popup.title}>
        <button type="button" aria-label={ui.close} onClick={() => setOpen(null)} className={controlClass}>
          <Glyph name="close" />
        </button>
      </TitleBar>
      <div className="mt-[3px]">{popup.body(() => setOpen(null), words)}</div>
      <button type="button" onClick={toggle} className="mt-[3px] block min-h-10 w-full px-3 text-center text-[1rem] text-black underline underline-offset-4 hover:bg-black hover:text-white">
        {off ? words.on : words.off}
      </button>
    </aside>
  );
}
