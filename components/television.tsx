"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Follow } from "@/components/follow";
import { Icon } from "@/components/icon";
import { Window } from "@/components/window";
import { useWords } from "@/lib/i18n";
import { asset, site } from "@/lib/site";
import { playSky, sky, skyWanted } from "@/lib/sky";
import { videos, type System } from "@/lib/videos";

/** Each system has its own case, like in a real pile of games. */
const cases: Record<System, { box: string; band: string }> = {
  PSP: { box: "bg-[#e6e6ec] text-[#000]", band: "bg-[#000] text-[#fff]" },
  GBA: { box: "bg-[#5b3fb0] text-[#fff]", band: "bg-[#d8d0f5] text-[#000]" },
  PS2: { box: "bg-[#10207a] text-[#fff]", band: "bg-[#000] text-[#fff]" },
  PS3: { box: "bg-[#17181d] text-[#fff]", band: "bg-[#c0c0c0] text-[#000]" },
};

/** How far each case sticks out, in pixels. Nobody piles games straight. */
const nudge = [0, 5, 2, 9, 3, 7, 1, 10, 4, 0, 8, 3, 6];

const ZAP = 520; // ms of static between channels

/** Snow between channels, drawn small and scaled up. */
function Static() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const image = ctx.createImageData(160, 90);
    const pixels = new Uint32Array(image.data.buffer);
    let frame = 0;
    let last = 0;
    const draw = (now: number) => {
      if (now - last > 45) {
        last = now;
        for (let i = 0; i < pixels.length; i++) {
          // Mid greys only, so the change of channel never flashes.
          const v = 40 + Math.random() * 110;
          pixels[i] = (255 << 24) | (v << 16) | (v << 8) | v;
        }
        ctx.putImageData(image, 0, 0);
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <canvas ref={canvas} width={160} height={90} aria-hidden className="absolute inset-0 size-full [image-rendering:pixelated]" />;
}

/** The YouTube channel as a television, with the games piled up beside it. */
export function Television() {
  const { tv } = useWords();
  const [channel, setChannel] = useState<number | null>(null);
  const [zapping, setZapping] = useState(false);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const set = useRef<HTMLDivElement>(null);
  const video = channel === null ? null : videos[channel];

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      if (skyWanted()) playSky();
    },
    [],
  );

  const tune = useCallback((next: number, play: boolean) => {
    clearTimeout(timer.current);
    setChannel(next);
    setPlaying(false);
    setZapping(true);
    if (play) sky()?.pause();
    timer.current = setTimeout(() => {
      setZapping(false);
      setPlaying(play);
    }, ZAP);
  }, []);

  const step = (by: number) => tune(((channel ?? (by > 0 ? -1 : 0)) + by + videos.length) % videos.length, playing);
  const number = channel === null ? "--" : String(channel + 1).padStart(2, "0");

  return (
    <Window
      icon="tv"
      label="C:\Society\TV"
      status={`${tv.count}: ${videos.length}`}
      picture="tv"
      title={tv.title}
      intro={tv.intro}
      dark
      index={
        <section aria-labelledby="shelf" className="px-4 pb-6 md:px-5">
          <h2 id="shelf" className="sr-only">
            {tv.shelf}
          </h2>
        <ul className="overflow-x-clip">
          {videos.map((item, index) => {
            const look = cases[item.system];
            return (
              <li key={item.id} style={{ paddingLeft: nudge[index % nudge.length], paddingRight: 10 - nudge[index % nudge.length] }}>
                <button
                  type="button"
                  aria-pressed={index === channel}
                  onClick={() => {
                    tune(index, true);
                    set.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
                  }}
                  className={`flex w-full items-stretch border border-line text-left text-[1rem] leading-none font-semibold transition-transform duration-150 hover:-translate-x-1.5 focus-visible:-outline-offset-3 aria-pressed:-translate-x-2.5 aria-pressed:outline aria-pressed:outline-2 aria-pressed:-outline-offset-2 aria-pressed:outline-hot max-md:min-h-11 md:min-h-[2.1875rem] ${look.box}`}
                >
                  <span className={`grid w-10 shrink-0 place-items-center text-[0.875rem] font-bold ${look.band}`}>{item.system}</span>
                  <span className="min-w-0 flex-1 self-center truncate px-2.5 py-1">{item.title}</span>
                  <span className="self-center pr-2 text-[0.875rem] font-normal">{item.length}</span>
                </button>
              </li>
            );
          })}
        </ul>
          <div className="h-2.5 border border-line bg-[#8a5a30]" aria-hidden />
        </section>
      }
    >
      <div className="mx-auto flex w-full flex-1 flex-col justify-center px-2 py-4 sm:p-7 lg:max-w-[max(36rem,calc((100svh-23rem)*1.78))]">
      <div ref={set} className="raised scroll-mt-3 bg-chrome p-2 text-black sm:p-3.5">
        <div className="pressed bg-[#1b1c22] p-2 sm:p-3">
          <div data-playing={playing || undefined} className="tube relative aspect-video overflow-hidden bg-[#000]">
            {video ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" className="absolute inset-0 size-full object-cover" />
            ) : (
              <div className="absolute inset-0 grid grid-cols-[auto_1fr] items-end gap-4 bg-[#000] sm:gap-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset("/head.png")} alt="" className="h-[88%] max-h-full self-end pl-[6%]" style={{ height: "100%", objectFit: "contain", objectPosition: "bottom" }} />
                <p className="self-center pr-4 font-mono text-[clamp(0.9375rem,2.6vw,1.375rem)] leading-snug text-signal">
                  {tv.ident}
                  <span aria-hidden className="ml-1">
                    █
                  </span>
                </p>
              </div>
            )}

            {video && !playing && !zapping && (
              <button type="button" onClick={() => tune(channel!, true)} aria-label={`${tv.play}: ${video.title}`} className="group absolute inset-0 z-10 grid place-items-center">
                <span className="raised grid size-16 place-items-center bg-chrome text-black group-hover:bg-white">
                  <Icon name="play" className="size-9" />
                </span>
              </button>
            )}
            {playing && video && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                className="absolute inset-0 z-10 size-full border-0"
              />
            )}
            {zapping && <Static />}

            {/* On-screen display, as old sets did it */}
            {!playing && (
              <p aria-hidden className="absolute top-[6%] right-[5%] font-mono text-[clamp(1.125rem,3.6vw,1.875rem)] leading-none text-signal [text-shadow:0_2px_0_#000]">
                CH {number}
              </p>
            )}
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-3 sm:mt-3.5 sm:gap-5">
          <div className="grille hidden h-9 w-20 lg:block" aria-hidden />
          <p role="status" className="pressed min-w-0 flex-1 truncate bg-[#000] px-3 py-1.5 font-mono text-[0.9375rem] text-signal">
            {video ? `${number} ${video.title}` : tv.title}
          </p>
          <div className="flex gap-1.5">
            <button type="button" onClick={() => step(-1)} aria-label={tv.prev} className="button min-w-11 px-0 text-[1.25rem]">
              −
            </button>
            <button type="button" onClick={() => step(1)} aria-label={tv.next} className="button min-w-11 px-0 text-[1.25rem]">
              +
            </button>
          </div>
        </div>
      </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 text-ink">
          <Follow />
          <a href={video ? `https://www.youtube.com/watch?v=${video.id}` : site.youtube} target="_blank" rel="noreferrer" className="link">
            {tv.watch}
          </a>
        </div>
      </div>
    </Window>
  );
}
