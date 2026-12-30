"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Arcade } from "@/components/arcade";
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
  /** The cabinet in front. */
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState("");
  /** True while the browser's Back button is set to close the game. */
  const guarded = useRef(false);

  const open = useCallback((next: View) => {
    if (dialog.current?.open) return;
    if (dialog.current) dialog.current.style.translate = "";
    setView(next);
    setIndex(games.indexOf(next.game));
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
    // It waits for the welcome window, which has to be answered first.
    let timer: ReturnType<typeof setTimeout>;
    const check = () => {
      if (!location.hash.startsWith("#play-")) return;
      if (document.getElementById("setup-title")?.closest("dialog")?.open) timer = setTimeout(check, 250);
      else play(location.hash.slice(6));
    };
    const asked = (event: Event) => play((event as CustomEvent<string>).detail);
    const back = () => {
      guarded.current = false;
      dialog.current?.close();
    };
    timer = setTimeout(check, 120); // the welcome window opens before this
    addEventListener("play", asked);
    addEventListener("hashchange", check);
    addEventListener("popstate", back);
    return () => {
      clearTimeout(timer);
      removeEventListener("play", asked);
      removeEventListener("hashchange", check);
      removeEventListener("popstate", back);
    };
  }, [open]);

  const closed = () => {
    setView(null); // emptying the window is what stops the game and its sound
    setZoom(""); // and step back from the cabinet
    if (skyWanted()) playSky();
    if (guarded.current) {
      guarded.current = false;
      history.back();
    }
  };

  const close = () => dialog.current?.close();
  const shot = view?.shot === undefined ? undefined : view.game.shots?.[view.shot];
  const playing = view && !shot && view.game.embed;
  const game = games[index];
  const facts = (
    [
      [words.genre, game.genre],
      [words.controls, game.controls],
      [words.characters, game.characters],
      [words.languages, game.languages],
      [words.size, game.size],
    ] as const
  ).filter(([, value]) => value);

  return (
    <Window
      icon="joystick"
      label="C:\Society\Games"
      status={`${words.count}: ${games.length}`}
      picture="joystick"
      attract={<span className="coin" aria-hidden><span /></span>}
      title={words.title}
      slim
      intro={words.intro}
      index={
        <>
          <Index
            label={words.title}
            items={games.map((item, i) => ({
              key: item.slug,
              name: item.title,
              note: item.embed ? item.size : words.soon,
              current: i === index,
              onClick: () => setIndex(i),
            }))}
          />
          <Beta className="border-b border-line lg:px-5" />
        </>
      }
      indexOnPhone={false}
    >
      <Arcade games={games} index={index} onIndex={setIndex} zoom={zoom} onZoom={setZoom} onPlay={(item) => open({ game: item })} />

      <article className="grid shrink-0 content-start gap-x-10 gap-y-6 px-4 pt-5 pb-7 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:px-8 md:pt-6 md:pb-8 lg:flex-1">
        <div>
          <div aria-live="polite">
            <h2 className="display [--shrink:1] [--size:clamp(2.75rem,12vw,3.5rem)] md:[--size:4rem]">{game.title}</h2>
          </div>
          <p className="mt-2 max-w-[38rem] leading-normal text-pretty">{pick(game.description, lang)}</p>
          {game.more && <p className="mt-3 max-w-[38rem] leading-normal text-pretty">{pick(game.more, lang)}</p>}
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
            {game.post && (
              <Link href={`/blog/${game.post}/`} className="link">
                {words.article}
              </Link>
            )}
            {game.itchUrl && (
              <a href={game.itchUrl} target="_blank" rel="noreferrer" className="link">
                {words.itch}
              </a>
            )}
          </p>
        </div>
        <div>
          <dl className="border-t border-line">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 border-b border-line py-1.5 leading-tight">
                <dt>{label}</dt>
                <dd className="text-right font-bold">{pick(value!, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
        {game.shots && (
          <ul aria-label={words.shots} className="flex gap-3 overflow-x-auto pb-2 md:col-span-2">
            {game.shots.map((item, shotIndex) => (
              <li key={item.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => open({ game, shot: shotIndex })}
                  aria-label={`${words.enlarge} ${shotIndex + 1}, ${game.title}`}
                  className="block border border-line hover:border-signal"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(item.src)} alt={item.alt} width={item.width} height={item.height} loading="lazy" className="block h-52 w-auto max-w-none md:h-60" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </article>

      <Beta className="border-t border-line sm:flex-row sm:items-center md:px-8 lg:hidden" />

      <dialog
        ref={dialog}
        data-window
        aria-labelledby="view-title"
        onClose={closed}
        onClick={(event) => shot && event.target === event.currentTarget && close()}
        className={`${playing && playing.full ? "m-0 h-dvh max-h-none w-screen overflow-hidden border-0 bg-[#000] p-0" : "raised m-auto bg-chrome p-[3px]"} ${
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
            <img src={asset(shot.src)} alt={shot.alt} className="mt-[3px] block max-h-[min(852px,calc(100dvh-5rem))] w-auto max-w-full object-contain" />
          </>
        )}
        {playing && <Player key={view.game.slug} game={view.game} embed={playing} onClose={close} />}
      </dialog>
    </Window>
  );
}

/** The notice about the games being unfinished: in the yellow panel, or after the text on narrow screens. */
function Beta({ className }: { className: string }) {
  const { games: words } = useWords();
  return (
    <aside aria-label={words.beta} className={`flex shrink-0 flex-col items-start gap-x-6 gap-y-2.5 bg-pane px-4 py-4 text-ink ${className}`}>
      <p className="display text-signal [--size:2.5rem]">{words.beta}</p>
      <p className="min-w-0 flex-1 leading-snug text-pretty">{words.betaText}</p>
      <Link href="/contact/" className="button shrink-0 bg-hot hover:bg-signal">
        {words.feedback}
      </Link>
    </aside>
  );
}

type PlayerProps = { game: Game; embed: NonNullable<Game["embed"]>; onClose: () => void };

/** What browsers can do but TypeScript does not list yet. */
type Extras = { keyboard?: { lock?: (keys: string[]) => Promise<void>; unlock?: () => void } };
type Turn = { lock?: (to: string) => Promise<void> };

/**
 * Fills the whole screen on a phone. On a computer it keeps the game's own shape.
 * Games marked `full` fill everything everywhere, with only a small button to leave.
 */
function Player({ game, embed, onClose }: PlayerProps) {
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
      )}
      <div
        ref={stage}
        className={`relative w-full bg-[#000] ${
          embed.full
            ? "min-h-0 flex-1"
            : "mt-[3px] max-md:min-h-0 max-md:flex-1 md:aspect-(--shape) md:w-[min(calc(100vw-3rem),calc((100dvh-5rem)*var(--shape)),84rem)]"
        }`}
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
            allow="autoplay; fullscreen; gamepad; pointer-lock; camera; microphone"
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
