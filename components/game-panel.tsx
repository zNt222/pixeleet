"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { controlClass, Glyph, TitleBar } from "@/components/title-bar";
import type { Game } from "@/lib/games";
import { playSky, sky, skyWanted } from "@/lib/sky";
import { asset } from "@/lib/site";

/** One game: its pictures, what it is, and the window to play it in. */
export function GamePanel({ game }: { game: Game }) {
  const dialog = useRef<HTMLDialogElement>(null);
  /** What the window shows: a picture by number, the game itself, or nothing. */
  const [view, setView] = useState<number | "game" | null>(null);
  /** True while the browser's Back button is set to close the game. */
  const guarded = useRef(false);

  const open = useCallback((next: number | "game") => {
    if (dialog.current?.open) return;
    setView(next);
    dialog.current?.showModal();
    if (next === "game") {
      sky()?.pause(); // leave the phone's power to the game
      // Back closes the game. The hash goes first, or Back would open it again.
      history.replaceState(null, "", location.pathname);
      history.pushState(null, "", location.pathname);
      guarded.current = true;
    }
  }, []);

  useEffect(() => {
    // /games/#play-<slug> opens the game directly.
    const check = () => location.hash === `#play-${game.slug}` && game.embed && open("game");
    const frame = requestAnimationFrame(check);
    const back = () => {
      guarded.current = false;
      dialog.current?.close();
    };
    const asked = (event: Event) => (event as CustomEvent<string>).detail === game.slug && open("game");
    addEventListener("play", asked);
    addEventListener("hashchange", check);
    addEventListener("popstate", back);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("play", asked);
      removeEventListener("hashchange", check);
      removeEventListener("popstate", back);
    };
  }, [game, open]);

  const closed = () => {
    setView(null); // emptying the window is what stops the game and its sound
    if (skyWanted()) playSky();
    if (guarded.current) {
      guarded.current = false;
      history.back();
    }
  };

  const shot = typeof view === "number" ? game.shots[view] : undefined;
  const playing = view === "game" && game.embed;

  return (
    <article id={game.slug} className="scroll-mt-8">
      <div className="grid gap-9 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 lg:gap-14">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(game.cover.src)} alt={game.cover.alt} className="block w-full border border-lit" />
          {/* On a phone the button comes first, right under the cover. */}
          {game.embed && (
            <button type="button" onClick={() => open("game")} className="button mt-3 min-h-14 w-full text-[1.125rem] font-bold md:hidden">
              Play now
            </button>
          )}
          <ul className="mt-3 flex gap-3">
            {game.shots.map((item, index) => (
              <li key={item.src} className="w-24">
                <button
                  type="button"
                  onClick={() => open(index)}
                  aria-label={`Enlarge picture ${index + 1} of ${game.title}`}
                  className="block w-full border border-line hover:border-hot"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(item.src)} alt={item.alt} loading="lazy" className="block aspect-[3/4] w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-normal tracking-[-0.05em]">{game.title}</h2>
          <p className="mt-4 max-w-[32rem] text-pretty">{game.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            {game.embed ? (
              <>
                <button type="button" onClick={() => open("game")} className="button min-h-12 px-8 text-[1.0625rem] font-bold max-md:hidden">
                  Play now
                </button>
                {game.itchUrl && (
                  <a href={game.itchUrl} target="_blank" rel="noreferrer" className="link">
                    Page on itch.io
                  </a>
                )}
              </>
            ) : (
              <a href={game.itchUrl} target="_blank" rel="noreferrer" className="button">
                Play on itch.io
              </a>
            )}
          </div>
          <dl className="mt-8 border-t border-line text-[0.9375rem]">
            {game.details.map((item) => (
              <div key={item.label} className="flex justify-between gap-6 border-b border-line py-2">
                <dt className="font-mono text-faint">{item.label}</dt>
                <dd className="text-right text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={`${game.slug}-window`}
        onClose={closed}
        onClick={(event) => shot && event.target === event.currentTarget && dialog.current?.close()}
        className={`raised m-auto bg-chrome p-[3px] ${
          playing ? "max-md:m-0 max-md:h-dvh max-md:max-h-none max-md:w-screen max-md:max-w-none max-md:border-0" : "max-w-[calc(100vw-1rem)]"
        }`}
      >
        {shot && (
          <>
            <TitleBar icon="note" labelId={`${game.slug}-window`} label={shot.src.split("/").pop()}>
              <button type="button" aria-label="Close window" onClick={() => dialog.current?.close()} className={controlClass}>
                <Glyph name="close" />
              </button>
            </TitleBar>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(shot.src)} alt={shot.alt} className="mt-[3px] block h-[min(852px,calc(100dvh-5rem))] w-auto max-w-full object-contain" />
          </>
        )}
        {playing && <Player game={game} embed={playing} onClose={() => dialog.current?.close()} />}
      </dialog>
    </article>
  );
}

type PlayerProps = { game: Game; embed: NonNullable<Game["embed"]>; onClose: () => void };

/** Fills the whole screen on a phone. On a computer it keeps the game's own shape. */
function Player({ game, embed, onClose }: PlayerProps) {
  const stage = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(embed.mode === "page");
  const [loaded, setLoaded] = useState(false);
  // iPhones do not offer full screen to web pages, so the button is not shown there.
  const canExpand = typeof document !== "undefined" && document.fullscreenEnabled;
  const expand = () => void stage.current?.requestFullscreen?.().catch(() => {});

  return (
    <div className="flex h-full flex-col">
      <TitleBar icon="joystick" labelId={`${game.slug}-window`} label={game.title}>
        {canExpand && (
          <button type="button" aria-label="Full screen" onClick={expand} className={controlClass}>
            <Glyph name="expand" />
          </button>
        )}
        <button type="button" aria-label="Close game" onClick={onClose} className={controlClass}>
          <Glyph name="close" />
        </button>
      </TitleBar>
      <div
        ref={stage}
        className="relative mt-[3px] w-full bg-black max-md:min-h-0 max-md:flex-1 md:h-[min(calc(100dvh-5rem),54rem)] md:[aspect-ratio:var(--shape)]"
        style={{ ["--shape" as string]: embed.ratio ?? "16 / 10" }}
      >
        {!started && (
          <div className="absolute inset-0 grid place-content-center">
            <button type="button" className="button" onClick={() => setStarted(true)}>
              Launch game
            </button>
          </div>
        )}
        {started && !loaded && (
          <div role="status" className="absolute inset-0 grid place-content-center gap-3 font-mono text-[0.9375rem] text-ink">
            Loading {game.title}
            <span className="progress" aria-hidden />
          </div>
        )}
        {started && (
          <iframe
            src={asset(embed.src)}
            title={game.title}
            allow="autoplay; fullscreen; gamepad"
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
