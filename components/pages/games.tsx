"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { controlClass, Glyph, TitleBar } from "@/components/title-bar";
import { Window } from "@/components/window";
import { games, type Game } from "@/lib/games";
import { useLang, useWords } from "@/lib/i18n";
import { pick } from "@/lib/lang";
import { asset } from "@/lib/site";
import { playSky, sky, skyWanted } from "@/lib/sky";

/** What the pop-up window shows: a game to play, or one of its pictures. */
type View = { game: Game; shot?: number };

export function Games() {
  const lang = useLang();
  const { games: words, ui } = useWords();
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<View | null>(null);
  /** True while the browser's Back button is set to close the game. */
  const guarded = useRef(false);

  const open = useCallback((next: View) => {
    if (dialog.current?.open) return;
    if (dialog.current) dialog.current.style.translate = "";
    setView(next);
    dialog.current?.showModal();
    if (next.shot === undefined) {
      sky()?.pause(); // leave the phone's power to the game
      // Back closes the game. The hash goes first, or Back would open it again.
      history.replaceState(null, "", location.pathname);
      history.pushState(null, "", location.pathname);
      guarded.current = true;
    }
  }, []);

  useEffect(() => {
    const play = (slug: string) => {
      const game = games.find((item) => item.slug === slug && item.embed);
      if (game) open({ game });
    };
    // /games/#play-<slug> opens a game directly.
    const check = () => location.hash.startsWith("#play-") && play(location.hash.slice(6));
    const asked = (event: Event) => play((event as CustomEvent<string>).detail);
    const back = () => {
      guarded.current = false;
      dialog.current?.close();
    };
    const frame = requestAnimationFrame(check);
    addEventListener("play", asked);
    addEventListener("hashchange", check);
    addEventListener("popstate", back);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("play", asked);
      removeEventListener("hashchange", check);
      removeEventListener("popstate", back);
    };
  }, [open]);

  const closed = () => {
    setView(null); // emptying the window is what stops the game and its sound
    if (skyWanted()) playSky();
    if (guarded.current) {
      guarded.current = false;
      history.back();
    }
  };

  const close = () => dialog.current?.close();
  const shot = view?.shot === undefined ? undefined : view.game.shots?.[view.shot];
  const playing = view && !shot && view.game.embed;
  const [first, ...others] = games;
  const facts = (
    [
      [words.genre, first.genre],
      [words.controls, first.controls],
      [words.characters, first.characters],
      [words.languages, first.languages],
      [words.size, first.size],
    ] as const
  ).filter(([, value]) => value);

  return (
    <Window icon="joystick" label="C:\Society\Games" status={`${words.count}: ${games.length}`}>
      <h1 className="text-[clamp(1.875rem,5vw,3rem)] leading-tight font-normal tracking-[-0.055em]">{words.title}</h1>

      <article className="mt-7 grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10">
        <div>
          <Cover game={first} onPlay={() => open({ game: first })} />
          <button type="button" onClick={() => open({ game: first })} className="button mt-3 min-h-14 w-full text-[1.125rem] font-bold md:hidden">
            {words.now}
          </button>
          <ul className="mt-3 flex gap-3">
            {first.shots?.map((item, index) => (
              <li key={item.src} className="w-20">
                <button
                  type="button"
                  onClick={() => open({ game: first, shot: index })}
                  aria-label={`${words.enlarge} ${index + 1}, ${first.title}`}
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
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-normal tracking-[-0.05em]">{first.title}</h2>
          <p className="mt-3 max-w-[32rem] text-pretty">{pick(first.description, lang)}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button type="button" onClick={() => open({ game: first })} className="button min-h-12 px-8 text-[1.0625rem] font-bold max-md:hidden">
              {words.now}
            </button>
            {first.itchUrl && (
              <a href={first.itchUrl} target="_blank" rel="noreferrer" className="link">
                {words.itch}
              </a>
            )}
          </div>
          <dl className="mt-7 border-t border-line text-[0.9375rem]">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 border-b border-line py-1.5">
                <dt className="font-mono text-faint">{label}</dt>
                <dd className="text-right text-ink">{pick(value!, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>

      <ul className="mt-14 grid gap-x-8 gap-y-12 border-t border-line pt-10 sm:grid-cols-2">
        {others.map((game) => (
          <li key={game.slug} className="flex flex-col">
            <Cover game={game} onPlay={game.embed && (() => open({ game }))} />
            <h2 className="mt-4 text-[1.375rem] leading-snug font-normal tracking-[-0.045em]">{game.title}</h2>
            <p className="mt-1.5 mb-4 text-pretty">{pick(game.description, lang)}</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
              {game.embed ? (
                <button type="button" onClick={() => open({ game })} className="button font-bold max-sm:min-h-13 max-sm:w-full">
                  {words.now}
                </button>
              ) : (
                <span className="inline-flex min-h-11 items-center border border-dashed border-lit px-5 font-mono text-[0.9375rem]">{words.soon}</span>
              )}
              {game.size && (
                <span className="text-[0.9375rem] text-faint">
                  {words.size}: {game.size}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        data-window
        aria-labelledby="view-title"
        onClose={closed}
        onClick={(event) => shot && event.target === event.currentTarget && close()}
        className={`raised m-auto bg-chrome p-[3px] ${
          playing ? "max-w-none max-md:m-0 max-md:h-dvh max-md:max-h-none max-md:w-screen max-md:border-0" : "max-w-[calc(100vw-1rem)]"
        }`}
      >
        {shot && (
          <>
            <TitleBar icon="note" labelId="view-title" label={shot.src.split("/").pop()}>
              <button type="button" aria-label={ui.close} onClick={close} className={controlClass}>
                <Glyph name="close" />
              </button>
            </TitleBar>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(shot.src)} alt={shot.alt} className="mt-[3px] block h-[min(852px,calc(100dvh-5rem))] w-auto max-w-full object-contain" />
          </>
        )}
        {playing && <Player key={view.game.slug} game={view.game} embed={playing} onClose={close} />}
      </dialog>
    </Window>
  );
}

/** The cover is a large play button too. */
function Cover({ game, onPlay }: { game: Game; onPlay?: () => void }) {
  // eslint-disable-next-line @next/next/no-img-element
  const picture = <img src={asset(game.cover.src)} alt={game.cover.alt} width={630} height={500} className="block aspect-[63/50] h-auto w-full object-cover" />;
  return onPlay ? (
    // The labelled button next to it does the same, so this one stays out of the tab order.
    <button type="button" tabIndex={-1} onClick={onPlay} className="block w-full border border-lit hover:border-hot">
      {picture}
    </button>
  ) : (
    <div className="border border-line">{picture}</div>
  );
}

type PlayerProps = { game: Game; embed: NonNullable<Game["embed"]>; onClose: () => void };

/** Fills the whole screen on a phone. On a computer it keeps the game's own shape. */
function Player({ game, embed, onClose }: PlayerProps) {
  const { games: words, ui } = useWords();
  const stage = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(embed.mode === "page");
  const [loaded, setLoaded] = useState(false);
  // iPhones do not offer full screen to web pages, so the button is not shown there.
  const canExpand = typeof document !== "undefined" && document.fullscreenEnabled;
  const expand = () => void stage.current?.requestFullscreen?.().catch(() => {});

  return (
    <div className="flex h-full flex-col">
      <TitleBar icon="joystick" labelId="view-title" label={game.title}>
        {canExpand && (
          <button type="button" aria-label={ui.full} onClick={expand} className={controlClass}>
            <Glyph name="expand" />
          </button>
        )}
        <button type="button" aria-label={ui.close} onClick={onClose} className={controlClass}>
          <Glyph name="close" />
        </button>
      </TitleBar>
      <div
        ref={stage}
        className="relative mt-[3px] w-full bg-black max-md:min-h-0 max-md:flex-1 md:aspect-(--shape) md:w-[min(calc(100vw-3rem),calc((100dvh-5rem)*var(--shape)),84rem)]"
        style={{ ["--shape" as string]: embed.ratio }}
      >
        {!started && (
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-4 px-6 text-center">
            <button type="button" autoFocus className="button min-h-13 px-8 text-[1.0625rem] font-bold" onClick={() => setStarted(true)}>
              {words.launch}
            </button>
            {game.size && (
              <p className="text-[0.9375rem]">
                {words.size}: {game.size}
              </p>
            )}
          </div>
        )}
        {started && !loaded && (
          <div role="status" className="absolute inset-0 grid place-content-center gap-3 font-mono text-[0.9375rem] text-ink">
            {words.loading} {game.title}
            <span className="progress" aria-hidden />
          </div>
        )}
        {started && (
          <iframe
            src={asset(embed.src)}
            title={game.title}
            allow="autoplay; fullscreen; gamepad; pointer-lock"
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
