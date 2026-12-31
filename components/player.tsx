"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { controlClass, Glyph, TitleBar } from "@/components/title-bar";
import type { Game } from "@/lib/games";
import { useWords } from "@/lib/i18n";
import { asset } from "@/lib/site";

type PlayerProps = { game: Game; embed: NonNullable<Game["embed"]>; onClose: () => void; plain?: boolean };

/** What browsers can do but TypeScript does not list yet. */
type Extras = { keyboard?: { lock?: (keys: string[]) => Promise<void>; unlock?: () => void } };
type Turn = { lock?: (to: string) => Promise<void> };

/**
 * Fills the whole screen on a phone. On a computer it keeps the game's own shape.
 * Games marked `full` fill everything everywhere, with only a small button to leave.
 * The institutional version has a black bar instead of the Windows one.
 */
export function Player({ game, embed, onClose, plain }: PlayerProps) {
  const { games: words, ui } = useWords();
  const frame = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(embed.mode === "page");
  const [loaded, setLoaded] = useState(false);
  // iPhones do not offer full screen to web pages, so the button is not shown there.
  const canExpand = typeof document !== "undefined" && document.fullscreenEnabled;
  const expand = () => void stage.current?.requestFullscreen?.().catch(() => {});

  const launch = async () => {
    setStarted(true);
    if (!embed.full || !canExpand) return;
    try {
      await frame.current?.requestFullscreen({ navigationUI: "hide" });
      // Esc is the game's pause key, so it goes to the game. Holding it still leaves full screen.
      (navigator as Extras).keyboard?.lock?.(["Escape"]).catch(() => {});
      await (screen.orientation as Turn).lock?.("landscape");
    } catch {
      // Not offered here: the game still fills the browser window.
    }
  };

  useEffect(() => {
    if (!embed.full) return;
    // Without this, iPhones held sideways leave a strip on each side of the page.
    const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
    const before = meta?.content;
    if (meta) meta.content = `${before}, viewport-fit=cover`;
    return () => {
      if (meta && before) meta.content = before;
      (navigator as Extras).keyboard?.unlock?.();
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [embed.full]);

  const control = plain ? "plain-control" : controlClass;
  const bar = (children: ReactNode) =>
    plain ? (
      <div className="plain-player-bar">
        <span id="view-title">{game.title}</span>
        {children}
      </div>
    ) : (
      <TitleBar icon="joystick" labelId="view-title" label={game.title}>
        {children}
      </TitleBar>
    );

  return (
    <div ref={frame} className="relative flex h-full flex-col bg-[#000]">
      {embed.full ? (
        // In the gap of the game's own top bar, where it covers nothing.
        <button
          type="button"
          aria-label={ui.close}
          onClick={onClose}
          className="absolute top-0 left-[57%] z-10 grid size-11 place-items-center text-[#fff] opacity-60 hover:opacity-100 focus-visible:opacity-100"
        >
          <span id="view-title" className="sr-only">
            {game.title}
          </span>
          <span className="grid size-7 place-items-center border border-[#fff]/50 bg-[#000]/60">
            <Glyph name="close" />
          </span>
        </button>
      ) : (
        bar(
          <>
          {canExpand && (
            <button type="button" aria-label={ui.full} onClick={expand} className={control}>
              <Glyph name="expand" />
            </button>
          )}
          <button type="button" aria-label={ui.close} onClick={onClose} className={control}>
            <Glyph name="close" />
          </button>
          </>,
        )
      )}
      <div
        ref={stage}
        className={`relative w-full bg-[#000] ${
          embed.full
            ? "min-h-0 flex-1"
            : "max-md:min-h-0 max-md:flex-1 md:aspect-(--shape) md:w-[min(calc(100vw-3rem),calc((100dvh-5rem)*var(--shape)),84rem)]"
        } ${embed.full || plain ? "" : "mt-[3px]"}`}
        style={{ ["--shape" as string]: embed.ratio }}
      >
        {!started && (
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-4 px-6 text-center text-ink">
            <button type="button" autoFocus className="button min-h-13 bg-acid px-8 text-[1.25rem] hover:bg-signal" onClick={launch}>
              {words.launch}
            </button>
            {game.size && (
              <p>
                {words.size}: {game.size}
              </p>
            )}
          </div>
        )}
        {started && !loaded && (
          <div role="status" className="absolute inset-0 grid place-content-center gap-3 text-ink">
            {words.loading} {game.title}
            <span className="progress" aria-hidden />
          </div>
        )}
        {started && (
          <iframe
            src={asset(embed.src)}
            title={game.title}
            allow="autoplay; fullscreen; gamepad; pointer-lock; camera; microphone; web-share; clipboard-write"
            onLoad={(event) => {
              setLoaded(true);
              event.currentTarget.focus(); // so the keyboard works straight away
            }}
            className={`absolute inset-0 size-full border-0 ${loaded ? "" : "opacity-0"}`}
          />
        )}
      </div>
    </div>
  );
}
