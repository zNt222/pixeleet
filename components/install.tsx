"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { games } from "@/lib/games";
import { useGuess, wordsIn } from "@/lib/i18n";
import { localeOf } from "@/lib/lang";
import { asset, PLAIN } from "@/lib/site";

/**
 * One page, two lives. In a browser it explains how to put the game on the Home
 * Screen, or does it with a button where the browser allows it. Opened from its
 * icon, it is just the game, full screen.
 */

/** Chrome's offer to install. It can arrive before the page is ready, so a small script keeps it. */
type Offer = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };
type Shelf = { offer?: Offer };
const EVENT = "offer";
const catcher = `addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.offer=e;dispatchEvent(new Event("${EVENT}"))})`;

const nothing = () => () => {};
const offered = (tick: () => void) => {
  addEventListener(EVENT, tick);
  return () => removeEventListener(EVENT, tick);
};

const APP = "(display-mode: standalone), (display-mode: fullscreen)";
const opened = () => matchMedia(APP).matches || (navigator as { standalone?: boolean }).standalone === true;

type Device = "ios" | "android" | "desk";
const device = (): Device => {
  const agent = navigator.userAgent;
  // iPads say they are Macs, but Macs have no touch screen.
  if (/iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) return "ios";
  return /Android/.test(agent) ? "android" : "desk";
};
/** Instagram and similar open links in a browser of their own, which cannot install anything. */
const borrowed = () => /Instagram|FBAN|FBAV|TikTok|musical_ly|Line\/|Twitter/.test(navigator.userAgent);

export function InstallPage({ slug }: { slug: string }) {
  const game = games.find((item) => item.slug === slug)!;
  const lang = useGuess();
  const { app, games: words, nav } = wordsIn(lang);
  const asApp = useSyncExternalStore(nothing, opened, () => false);
  const kind = useSyncExternalStore<Device | null>(nothing, device, () => null);
  const inside = useSyncExternalStore(nothing, borrowed, () => false);
  const offer = useSyncExternalStore(offered, () => (window as Shelf).offer, () => undefined);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.documentElement.lang = localeOf(lang);
  }, [lang]);

  const install = async () => {
    if (!offer) return;
    await offer.prompt();
    const { outcome } = await offer.userChoice;
    (window as Shelf).offer = undefined; // an offer can be used once
    dispatchEvent(new Event(EVENT));
    if (outcome === "accepted") setDone(true);
  };

  if (asApp)
    return (
      <iframe
        src={asset(game.embed!.src)}
        title={game.title}
        allow="autoplay; fullscreen; gamepad; pointer-lock; camera; microphone"
        onLoad={(event) => event.currentTarget.focus()}
        className="fixed inset-0 size-full border-0 bg-[#000]"
      />
    );

  return (
    <main className="plain plain-page plain-install" style={{ "--tint": game.cabinet?.trim } as React.CSSProperties}>
      <script dangerouslySetInnerHTML={{ __html: catcher }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(`/icons/${slug}-512.png`)} alt="" width={128} height={128} />
      <h1>{game.title}</h1>
      <p>{app.intro}</p>
      {done ? (
        <p role="status">
          <strong>{app.done}</strong>
        </p>
      ) : inside ? (
        <p>
          <strong>{app.inapp}</strong>
        </p>
      ) : offer ? (
        <p>
          <button type="button" onClick={install} className="plain-button">
            {app.install}
          </button>
        </p>
      ) : (
        kind &&
        (kind === "desk" ? (
          <p>{app.desk}</p>
        ) : (
          <ol>
            {app[kind].map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        ))
      )}
      <p>{app.online}</p>
      <p className="plain-actions">
        <a href={asset(game.embed!.src)}>{words.now}</a>
        <Link href={`${PLAIN}games/`}>{nav.games}</Link>
      </p>
    </main>
  );
}
