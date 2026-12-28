"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { IconName } from "@/components/icon";
import { controlClass, Glyph, TitleBar } from "@/components/title-bar";
import { dragWindow } from "@/lib/drag";
import { site } from "@/lib/site";

/**
 * Webpunk: things that turn up.
 *
 * Small windows open by themselves while someone looks around, one at a time,
 * each at most once per visit, and never over an article or a game.
 * Clicking the sky leaves a sticker that fades away.
 * "Surprise me" in the Start menu, or `popup` in the terminal, opens one on demand.
 */
const FIRST = 4000; // ms before the first one
const EVERY = 16000; // ms between the next ones
const EVENT = "surprise";

export const surprise = () => window.dispatchEvent(new Event(EVENT));

type Popup = { title: string; icon: IconName; body: (close: () => void) => ReactNode };

const popups: Record<string, Popup> = {
  winner: {
    title: "winner.htm",
    icon: "globe",
    body: (close) => (
      <div className="bg-acid p-4 text-center text-black">
        <p className="marquee bg-black py-1 font-mono text-hot">
          <span>*** CONGRATULATIONS *** you clicked on the internet *** CONGRATULATIONS ***</span>
        </p>
        <p className="mt-4 font-mono text-[1.5rem] leading-tight">Visitor 1337!</p>
        <p className="mt-2 leading-snug">So is everybody else. The prize is that we are all here.</p>
        <button type="button" onClick={close} className="button mt-4">
          Claim nothing
        </button>
      </div>
    ),
  },
  nostalgia: {
    title: "Warning",
    icon: "hazard",
    body: (close) => (
      <div className="bg-chrome p-4 text-black">
        <p className="leading-snug">
          <strong className="font-mono">NOSTALGIA.1991</strong> was found on this computer. It cannot be removed.
        </p>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={close} className="button flex-1 px-2">
            Keep it
          </button>
          <button type="button" onClick={close} className="button flex-1 px-2">
            Keep it
          </button>
        </div>
      </div>
    ),
  },
  ram: { title: "ram_doubler.exe", icon: "disk", body: () => <Ram /> },
  dialup: { title: "modem.exe", icon: "prompt", body: () => <Dialup /> },
  badges: {
    title: "links.htm",
    icon: "folder",
    body: () => (
      <div className="bg-pane p-4 text-center">
        <p className="font-mono text-[0.9375rem] text-ink">Our corner of the web</p>
        <ul className="mt-3 grid grid-cols-2 justify-items-center gap-2 font-mono text-[0.8125rem] leading-none">
          {site.socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noreferrer" className="raised grid h-11 w-28 place-items-center bg-hot text-black hover:bg-white">
                {social.label}
              </a>
            </li>
          ))}
          <li className="raised grid h-11 w-28 place-items-center bg-title leading-tight text-white">best viewed with friends</li>
          <li className="raised grid h-11 w-28 place-items-center bg-black leading-tight text-signal">made by players</li>
        </ul>
      </div>
    ),
  },
};
const names = Object.keys(popups);

function Ram() {
  const [step, setStep] = useState<"idle" | "busy" | "done">("idle");
  useEffect(() => {
    if (step !== "busy") return;
    const timer = setTimeout(() => setStep("done"), 1600);
    return () => clearTimeout(timer);
  }, [step]);
  return (
    <div className="bg-chrome p-4 text-black">
      <p className="mb-4 leading-snug" role="status">
        {step === "done" ? "0 MB installed. Feels faster, though." : "This computer could use more memory. Download some?"}
      </p>
      {step === "busy" ? (
        <div className="progress" />
      ) : (
        step === "idle" && (
          <button type="button" onClick={() => setStep("busy")} className="button w-full">
            Download more RAM
          </button>
        )
      )}
    </div>
  );
}

const CALL = "ATDT 1991\nCONNECT 14400\n\nlogin: guest\npassword: ********\n\n> welcome back\n> 3 friends online\n> your turn, player 2";
function Dialup() {
  const [length, setLength] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setLength((n) => Math.min(n + 1, CALL.length)), 45);
    return () => clearInterval(timer);
  }, []);
  return (
    <pre className="h-60 overflow-hidden bg-black p-4 font-mono text-[0.9375rem] leading-normal text-signal">
      {CALL.slice(0, length)}█
    </pre>
  );
}

/* ---------- stickers ---------- */

const line = { fill: "none", strokeWidth: 2 } as const;
const stickers: ReactNode[] = [
  <path key="star" d="M50 2l10 38 38 10-38 10-10 38-10-38-38-10 38-10z" fill="#ffe45c" stroke="#000" strokeWidth="2" />,
  <g key="globe" stroke="#ff6ac1" {...line}>
    <circle cx="50" cy="50" r="40" />
    <path d="M10 50h80M50 10v80M16 30h68M16 70h68M50 10c-30 24-30 56 0 80M50 10c30 24 30 56 0 80" />
  </g>,
  <g key="smile" stroke="#000" strokeWidth="2">
    <circle cx="50" cy="50" r="38" fill="#7cff6b" />
    <path d="M36 34v14M64 34v14M28 58c8 18 36 18 44 0" fill="none" />
  </g>,
  <g key="window">
    <path d="M10 20h80v60H10z" fill="#c0c0c0" stroke="#000" strokeWidth="2" />
    <path d="M13 23h74v12H13z" fill="#000080" />
    <text x="50" y="66" textAnchor="middle" fontSize="22" fontFamily="monospace" fill="#000">
      x_x
    </text>
  </g>,
  <g key="cube" stroke="#7cff6b" {...line}>
    <path d="M20 34h46v46H20zM34 18h46v46H34zM20 34l14-16M66 34l14-16M66 80l14-16M20 80l14-16" />
  </g>,
  <text key="tag" x="50" y="60" textAnchor="middle" fontSize="30" fontFamily="monospace" fontWeight="700" fill="#ff6ac1" stroke="#000" strokeWidth="5" paintOrder="stroke">
    &lt;br&gt;
  </text>,
  <text key="www" x="50" y="60" textAnchor="middle" fontSize="34" fontFamily="monospace" fontWeight="700" fill="#ffe45c" stroke="#000" strokeWidth="5" paintOrder="stroke">
    www.
  </text>,
];

type Sticker = { id: number; kind: number; style: CSSProperties };

/* ---------- the part that decides when ---------- */

export function Popups() {
  const pathname = usePathname();
  const reading = pathname.startsWith("/blog/");
  const landing = pathname === "/";
  const [open, setOpen] = useState<{ name: string; style: CSSProperties } | null>(null);
  const [placed, setPlaced] = useState<Sticker[]>([]);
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
      if (!asked && (busy.current || document.hidden || document.querySelector("dialog[open], :popover-open"))) return;
      const roomy = innerWidth >= 1000;
      if (!asked && landing && !roomy) return; // on a phone it would cover the icons
      const left = names.filter((name) => !seen.includes(name));
      if (!asked && !left.length) return;
      const pool = left.length ? left : names;
      const name = pool[Math.floor(Math.random() * pool.length)];
      try {
        sessionStorage.setItem("popups", JSON.stringify([...new Set([...seen, name])]));
      } catch {}
      // Phones: always bottom right, over the taskbar. Larger screens: anywhere along the sides.
      const side = Math.random() < 0.7 ? "right" : "left";
      setOpen({
        name,
        style: roomy
          ? { [side]: `${side === "left" ? 9 + Math.random() * 4 : 1.5 + Math.random() * 5}rem`, bottom: `${4.5 + Math.random() * 18}rem` }
          : { right: "0.5rem", bottom: "3.5rem" },
      });
    };
    const ask = () => show(true);
    addEventListener(EVENT, ask);
    const timers = reading ? [] : [setTimeout(() => show(false), FIRST)];
    const again = reading ? undefined : setInterval(() => show(false), EVERY);
    return () => {
      removeEventListener(EVENT, ask);
      timers.forEach(clearTimeout);
      clearInterval(again);
    };
  }, [reading, landing]);

  useEffect(() => {
    const stick = (event: MouseEvent) => {
      if (!(event.target as Element).matches("html, body, [data-sky]")) return;
      const turn = Math.random() * 50 - 25;
      setPlaced((all) => [
        ...all.slice(-11),
        {
          id: event.timeStamp,
          kind: ((all.at(-1)?.kind ?? Math.floor(Math.random() * 7)) + 1) % stickers.length,
          style: {
            left: event.clientX,
            top: event.clientY,
            width: 70 + Math.random() * 70,
            ["--from" as string]: `${turn}deg`,
            ["--to" as string]: `${turn * 2}deg`,
          },
        },
      ]);
    };
    document.addEventListener("click", stick);
    return () => document.removeEventListener("click", stick);
  }, []);

  const popup = open ? popups[open.name] : null;
  return (
    <>
      {placed.map((sticker) => (
        <svg key={sticker.id} viewBox="0 0 100 100" aria-hidden className="sticker" style={sticker.style}>
          {stickers[sticker.kind]}
        </svg>
      ))}
      {open && popup && (
        <aside
          key={open.name}
          aria-label={popup.title}
          data-window
          style={open.style}
          className="window raised fixed z-30 w-[17.5rem] bg-chrome p-[3px] text-[0.9375rem]"
        >
          <TitleBar icon={popup.icon} label={popup.title} onPointerDown={dragWindow} className="select-none">
            <button type="button" aria-label={`Close ${popup.title}`} onClick={() => setOpen(null)} className={controlClass}>
              <Glyph name="close" />
            </button>
          </TitleBar>
          <div className="mt-[3px]">{popup.body(() => setOpen(null))}</div>
        </aside>
      )}
    </>
  );
}
