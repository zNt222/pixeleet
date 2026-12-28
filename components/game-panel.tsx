"use client";

import { useRef, useState } from "react";
import { controlClass, Glyph, TitleBar } from "@/components/title-bar";
import type { Game } from "@/lib/games";
import { asset } from "@/lib/site";

/** One game: its pictures, what it is, and how to play it. */
export function GamePanel({ game }: { game: Game }) {
  const dialog = useRef<HTMLDialogElement>(null);
  /** What the dialog shows: a picture by number, the game itself, or nothing. */
  const [view, setView] = useState<number | "game" | null>(null);

  const open = (next: number | "game") => {
    setView(next);
    dialog.current?.showModal();
  };
  const shot = typeof view === "number" ? game.shots[view] : undefined;

  return (
    <article id={game.slug} className="scroll-mt-8">
      <div className="grid gap-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 lg:gap-14">
        <ul className="grid grid-cols-2 gap-3">
          {game.shots.map((item, index) => (
            <li key={item.src}>
              <button
                type="button"
                onClick={() => open(index)}
                aria-label={`Enlarge picture ${index + 1} of ${game.title}`}
                className="pressed block w-full p-1 hover:border-signal"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(item.src)} alt={item.alt} width={476} height={852} className="block h-auto w-full" />
              </button>
            </li>
          ))}
        </ul>

        <div className="self-center">
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-normal tracking-[-0.05em]">{game.title}</h2>
          <p className="mt-4 max-w-[32rem] text-pretty">{game.description}</p>
          <dl className="mt-7 border-t border-line text-[0.9375rem]">
            {game.details.map((item) => (
              <div key={item.label} className="flex justify-between gap-6 border-b border-line py-2">
                <dt className="font-mono text-faint">{item.label}</dt>
                <dd className="text-right text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            {game.embed ? (
              <>
                <button type="button" onClick={() => open("game")} className="button border-signal! text-signal hover:text-white">
                  Play
                </button>
                <a href={game.itchUrl} target="_blank" rel="noreferrer" className="link">
                  Open on itch.io
                </a>
              </>
            ) : (
              <a href={game.itchUrl} target="_blank" rel="noreferrer" className="button border-signal! text-signal hover:text-white">
                Play on itch.io
              </a>
            )}
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={`${game.slug}-window`}
        // Emptying the window is what stops the game and its sound.
        onClose={() => setView(null)}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        className="raised m-auto max-w-[calc(100vw-1rem)] bg-pane text-soft open:block"
      >
        <TitleBar
          icon={shot ? "note" : "joystick"}
          labelId={`${game.slug}-window`}
          label={shot ? `${game.slug}-${(view as number) + 1}.jpg` : game.title}
        >
          <button type="button" aria-label="Close window" onClick={() => dialog.current?.close()} className={controlClass}>
            <Glyph name="close" />
          </button>
        </TitleBar>
        {shot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(shot.src)} alt={shot.alt} className="block h-[min(852px,calc(100dvh-5rem))] w-auto max-w-full object-contain" />
        )}
        {view === "game" && game.embed && <GameFrame game={game} embed={game.embed} />}
      </dialog>
    </article>
  );
}

function GameFrame({ game, embed }: { game: Game; embed: NonNullable<Game["embed"]> }) {
  const stage = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(embed.mode === "page");
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      ref={stage}
      className="relative h-[min(calc(100dvh-5rem),52rem)] max-w-full bg-black"
      style={{ aspectRatio: embed.ratio ?? "16 / 10" }}
    >
      {!started && (
        <div className="absolute inset-0 grid place-content-center">
          <button
            type="button"
            className="button"
            onClick={() => {
              setStarted(true);
              // Not every phone allows full screen. The game then plays in the window.
              stage.current?.requestFullscreen?.().catch(() => {});
            }}
          >
            Launch game
          </button>
        </div>
      )}
      {started && !loaded && (
        <div role="status" className="absolute inset-0 grid place-content-center gap-3 font-mono text-[0.9375rem]">
          Loading {game.title}
          <span className="progress" aria-hidden />
        </div>
      )}
      {started && (
        <iframe
          src={embed.src}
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
  );
}
