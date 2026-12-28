"use client";

import { useRef, useState } from "react";
import { Art } from "@/components/art";
import type { Game } from "@/lib/games";
import { asset } from "@/lib/site";

/** The grid of games, and the window they are played in. */
export function GameLibrary({ games }: { games: Game[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [game, setGame] = useState<Game | null>(null);

  const open = (next: Game) => {
    setGame(next);
    dialog.current?.showModal();
  };

  return (
    <>
      <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-x-12 lg:gap-y-24">
        {games.map((item, index) => (
          <li key={item.slug} className="group relative">
            <Art
              src={item.cover}
              alt={item.coverAlt}
              eager={index < 2}
              className="transition-colors duration-150 group-hover:border-faint"
            />
            <div className="mt-6 flex items-start justify-between gap-6">
              <div>
                <h2 className="font-mono text-[1.375rem] leading-snug font-medium tracking-[-0.03em]">
                  {item.title}
                </h2>
                <p className="mt-2 max-w-[27rem] text-pretty">{item.description}</p>
              </div>
              <button
                type="button"
                onClick={() => open(item)}
                aria-label={`Play ${item.title}`}
                className="button shrink-0 after:absolute after:inset-0"
              >
                Play
              </button>
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="game-title"
        // Unmounting the frame is what stops the game and its sound.
        onClose={() => setGame(null)}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        className="m-auto w-[min(100%-1.5rem,calc((100dvh-11rem)*1.6),68rem)] max-w-none border border-line bg-panel"
      >
        {game && <GameWindow key={game.slug} game={game} onClose={() => dialog.current?.close()} />}
      </dialog>
    </>
  );
}

function GameWindow({ game, onClose }: { game: Game; onClose: () => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(game.embed.mode === "page");
  const [loaded, setLoaded] = useState(false);

  const launch = () => {
    setStarted(true);
    // Not every phone allows full screen. The game then plays in the window.
    stage.current?.requestFullscreen?.().catch(() => {});
  };

  return (
    <>
      <div className="flex items-center justify-between border-b border-line pl-5">
        <h2 id="game-title" className="font-mono text-[1.0625rem] font-medium">
          {game.title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="min-h-14 px-5 font-mono text-[0.9375rem] text-soft transition-colors hover:text-ink"
        >
          Close
        </button>
      </div>

      <div ref={stage} className="relative bg-night" style={{ aspectRatio: game.embed.ratio ?? "16 / 10" }}>
        {started ? (
          <>
            {!loaded && (
              <div role="status" className="absolute inset-0 grid place-content-center justify-items-center gap-4">
                <span className="bits" aria-hidden>
                  {Array.from({ length: 8 }, (_, i) => (
                    <i key={i} style={{ ["--i" as string]: i }} />
                  ))}
                </span>
                <span className="font-mono text-[0.9375rem]">Loading {game.title}</span>
              </div>
            )}
            {/* The itch.io embed. Its address comes from embed.src in lib/games.ts. */}
            <iframe
              src={asset(game.embed.src)}
              title={game.title}
              allow="autoplay; fullscreen; gamepad; clipboard-write"
              onLoad={(event) => {
                setLoaded(true);
                event.currentTarget.focus(); // so the keyboard works straight away
              }}
              className={`absolute inset-0 size-full border-0 ${loaded ? "" : "opacity-0"}`}
            />
          </>
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(game.cover)} alt="" className="size-full object-cover opacity-45" />
            <div className="absolute inset-0 grid place-content-center">
              <button type="button" autoFocus onClick={launch} className="button button-solid">
                Launch game
              </button>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col justify-between gap-x-8 gap-y-2 border-t border-line px-5 py-4 text-[0.9375rem] sm:flex-row">
        <p>{game.controls}</p>
        <a href={game.itchUrl} target="_blank" rel="noreferrer" className="link shrink-0 self-start">
          Open on itch.io
        </a>
      </div>
    </>
  );
}
