"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { controlClass, Glyph, TitleBar } from "@/components/title-bar";
import { Index, Window } from "@/components/window";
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
    <Window
      icon="joystick"
      label="C:\Society\Games"
      status={`${words.count}: ${games.length}`}
      picture="joystick"
      title={words.title}
      index={
        <Index
          label={words.title}
          items={games.map((game) => ({
            key: game.slug,
            name: game.title,
            note: game.embed ? game.size : words.soon,
            onClick: game.embed && (() => open({ game })),
          }))}
        />
      }
      indexOnPhone={false}
    >
      <aside aria-label={words.beta} className="flex shrink-0 flex-col items-start gap-x-6 gap-y-3 border-b border-black bg-pane px-4 py-4 text-ink sm:flex-row sm:items-center md:px-8">
        <p className="display text-signal [--size:3rem]">{words.beta}</p>
        <p className="min-w-0 flex-1 leading-snug text-pretty">{words.betaText}</p>
        <Link href="/contact/" className="button shrink-0 bg-hot hover:bg-signal">
          {words.feedback}
        </Link>
      </aside>

      <article className="shrink-0 border-b border-black">
        <Cover game={first} onPlay={() => open({ game: first })} className="aspect-[5/4] sm:aspect-[21/10]" />
        <div className="grid gap-x-10 gap-y-7 px-4 pt-5 pb-8 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:px-8 md:pt-7 md:pb-10">
          <div>
            <h2 className="display [--shrink:1] [--size:clamp(3.75rem,17vw,5rem)] md:[--size:5.5rem]">{first.title}</h2>
            <p className="mt-3 max-w-[34rem] text-[1.1875rem] text-pretty">{pick(first.description, lang)}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button type="button" onClick={() => open({ game: first })} className="button min-h-14 bg-acid px-9 text-[1.375rem] hover:bg-signal max-sm:w-full">
                {words.now}
              </button>
              {first.itchUrl && (
                <a href={first.itchUrl} target="_blank" rel="noreferrer" className="link">
                  {words.itch}
                </a>
              )}
            </div>
          </div>
          <div>
            <dl className="border-t border-black">
              {facts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 border-b border-black py-1.5 leading-tight">
                  <dt>{label}</dt>
                  <dd className="text-right font-bold">{pick(value!, lang)}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-4 flex gap-3">
              {first.shots?.map((item, index) => (
                <li key={item.src} className="w-24">
                  <button
                    type="button"
                    onClick={() => open({ game: first, shot: index })}
                    aria-label={`${words.enlarge} ${index + 1}, ${first.title}`}
                    className="block w-full border border-black outline-offset-0 hover:outline-4 hover:outline-signal hover:outline-solid"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(item.src)} alt={item.alt} loading="lazy" className="block aspect-[3/4] w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <ul className="grid shrink-0 gap-px border-b border-black bg-black sm:grid-cols-2 lg:grid-cols-3">
        {others.map((game) => (
          <li key={game.slug} className="flex flex-col bg-white">
            <Cover game={game} onPlay={game.embed && (() => open({ game }))} className="aspect-[63/50] border-b border-black" />
            <div className="flex flex-1 flex-col px-4 pt-4 pb-6 md:px-5">
              <h2 className="display [--shrink:1] [--size:2.375rem]">{game.title}</h2>
              <p className="mt-2 mb-5 leading-snug text-pretty">{pick(game.description, lang)}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">
                {game.embed ? (
                  <button type="button" onClick={() => open({ game })} className="button bg-acid hover:bg-signal max-sm:min-h-13 max-sm:w-full">
                    {words.now}
                  </button>
                ) : (
                  <span className="inline-flex min-h-11 items-center border border-dashed border-black px-5 font-bold">{words.soon}</span>
                )}
                {game.size && <span className="text-mute">{game.size}</span>}
              </div>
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
function Cover({ game, onPlay, className }: { game: Game; onPlay?: () => void; className: string }) {
  const picture = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset(game.cover.src)} alt={game.cover.alt} width={630} height={500} className={`block h-auto w-full object-cover object-[50%_5%] ${className}`} />
  );
  return onPlay ? (
    // The labelled button next to it does the same, so this one stays out of the tab order.
    <button type="button" tabIndex={-1} onClick={onPlay} className="block w-full">
      {picture}
    </button>
  ) : (
    picture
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
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-4 px-6 text-center text-ink">
            <button type="button" autoFocus className="button min-h-13 bg-acid px-8 text-[1.25rem] hover:bg-signal" onClick={() => setStarted(true)}>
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
