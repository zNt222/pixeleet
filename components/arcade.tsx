"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { controlClass } from "@/components/title-bar";
import type { Game } from "@/lib/games";
import { useWords } from "@/lib/i18n";
import { asset } from "@/lib/site";

/*
  The arcade: one cabinet per game, standing in a ring. Everything is HTML and CSS
  in three dimensions, so it weighs nothing and works on phones.

  A cabinet is its side view, below, stretched to WIDTH. Each pair of points is one
  panel of the front. Depth grows towards the player, height goes down. In pixels,
  before the whole room is scaled to fit.
*/
const WIDTH = 224;
const HEIGHT = 440;
const BACK = -100;
const FRONT = 112;
const PROFILE = [
  { part: "top", from: [BACK, 0], to: [70, 0] },
  { part: "marquee", from: [70, 0], to: [82, 66] },
  { part: "speaker", from: [82, 66], to: [22, 80] },
  { part: "screen", from: [22, 80], to: [62, 238] },
  { part: "panel", from: [62, 238], to: [FRONT, 262] },
  { part: "lip", from: [FRONT, 262], to: [FRONT, 280] },
  { part: "under", from: [FRONT, 280], to: [84, 292] },
  { part: "door", from: [84, 292], to: [84, HEIGHT] },
] as const;

const FACES = PROFILE.map(({ part, from: [z, y], to: [z2, y2] }) => ({
  part,
  style: {
    width: WIDTH,
    height: Math.hypot(z2 - z, y2 - y),
    transform: `translate3d(${-WIDTH / 2}px, ${y}px, ${z}px) rotateX(${(Math.atan2(z2 - z, y2 - y) * 180) / Math.PI}deg)`,
  },
}));

const OUTLINE: [number, number][] = [...PROFILE.map(({ from }) => [from[0], from[1]] as [number, number]), [84, HEIGHT], [BACK, HEIGHT]];
const SIDES = (["left", "right"] as const).map((side) => {
  const points = OUTLINE.map(([z, y]) => [side === "left" ? z - BACK : FRONT - z, y]);
  return {
    side,
    points: points.join(" "),
    style: {
      width: FRONT - BACK,
      height: HEIGHT,
      clipPath: `polygon(${points.map(([x, y]) => `${x}px ${y}px`).join(",")})`,
      transform: `translate3d(${((side === "left" ? -1 : 1) * WIDTH) / 2 - (FRONT - BACK) / 2}px, 0, ${(FRONT + BACK) / 2}px) rotateY(${side === "left" ? -90 : 90}deg)`,
    },
  };
});

/** Puts a cabinet, or its light, `offset` places away from the one in front. */
function place(node: HTMLElement | null, offset: number, count: number, spread: number) {
  if (!node) return;
  const angle = (offset * 2 * Math.PI) / count;
  // With many cabinets the ring gets wider, so that neighbours never overlap.
  const reach = spread / Math.sin(Math.min(Math.PI / 2, (2 * Math.PI) / count));
  node.style.zIndex = `${Math.round(Math.cos(angle) * 100) + 200}`; // the nearer, the more in front
  node.style.transform = `translate3d(${(Math.sin(angle) * reach).toFixed(2)}px, 0, ${((Math.cos(angle) - 1) * 210).toFixed(2)}px) rotateY(${(-Math.sin(angle) * 38).toFixed(2)}deg)`;
}

const wrap = (value: number, count: number) => ((value % count) + count) % count;
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

type Props = {
  games: Game[];
  index: number;
  onIndex: (index: number) => void;
  /** Called once the coin is in and the screen fills the view. */
  onPlay: (game: Game) => void;
  /** The camera, close to a screen while a game is open. Empty when standing back. */
  zoom: string;
  onZoom: (zoom: string) => void;
};

export function Arcade({ games, index, onIndex, onPlay, zoom, onZoom }: Props) {
  const { games: words } = useWords();
  const count = games.length;
  const game = games[index];

  const stage = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const coin = useRef<HTMLSpanElement>(null);
  const cabinets = useRef<(HTMLDivElement | null)[]>([]);
  const lights = useRef<(HTMLDivElement | null)[]>([]);
  /** The ring: where it is, where it is going, and how far apart cabinets stand. */
  const ring = useRef({ at: 0, goal: 0, spread: 300, scale: 1, frame: 0 });
  const drag = useRef<{ x: number; at: number; last: number; time: number; speed: number; moved: boolean } | null>(null);
  const busy = useRef(false);

  const draw = useCallback(() => {
    cabinets.current.forEach((node, i) => {
      place(node, i - ring.current.at, count, ring.current.spread);
      place(lights.current[i], i - ring.current.at, count, ring.current.spread);
    });
  }, [count]);

  /** Turns the ring until it reaches its goal. */
  const turn = useCallback(() => {
    const state = ring.current;
    cancelAnimationFrame(state.frame);
    if (still()) {
      state.at = state.goal;
      return draw();
    }
    let before = performance.now();
    const step = (now: number) => {
      const passed = Math.min(now - before, 50);
      before = now;
      state.at += (state.goal - state.at) * (1 - Math.exp(-passed / 110));
      if (Math.abs(state.goal - state.at) < 0.002) state.at = state.goal;
      else state.frame = requestAnimationFrame(step);
      draw();
    };
    state.frame = requestAnimationFrame(step);
  }, [draw]);

  // The room is drawn at one size and scaled to the space there is.
  useLayoutEffect(() => {
    const box = stage.current!;
    const state = ring.current;
    const fit = () => {
      const scale = box.clientHeight / 512;
      state.scale = scale;
      state.spread = Math.min(400, Math.max(258, (box.clientWidth / scale) * 0.36));
      room.current!.style.transform = `scale(${scale})`;
      box.dataset.ready = "";
      draw();
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(state.frame);
    };
  }, [draw]);

  // Another game was chosen: go there the short way round.
  useEffect(() => {
    const state = ring.current;
    const steps = wrap(index - state.goal, count);
    if (!steps) return;
    state.goal += steps > count / 2 ? steps - count : steps;
    turn();
  }, [index, count, turn]);

  const move = useCallback((by: number) => !busy.current && onIndex(wrap(index + by, count)), [index, count, onIndex]);

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || document.querySelector("dialog[open], :popover-open")) return;
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [move]);

  /** A coin goes in, and the camera with it. */
  const play = () => {
    if (!game.embed || busy.current) return;
    const cabinet = cabinets.current[index];
    const screen = cabinet?.querySelector("[data-screen]")?.getBoundingClientRect();
    const slot = cabinet?.querySelector("[data-slot]")?.getBoundingClientRect();
    if (still() || !screen || !slot || !coin.current) return onPlay(game);

    busy.current = true;
    const box = stage.current!.getBoundingClientRect();
    const x = slot.x + slot.width / 2 - box.x;
    const y = slot.y + slot.height / 2 - box.y;
    coin.current.animate(
      [
        { opacity: 1, transform: `translate(${x}px, ${box.height + 20}px) scale(1.5, 1.5)`, easing: "cubic-bezier(.2,.7,.4,1)" },
        { opacity: 1, transform: `translate(${x}px, ${y - 46}px) scale(-1.2, 1.2)`, offset: 0.6, easing: "ease-in" },
        { opacity: 1, transform: `translate(${x}px, ${y}px) scale(0.2, 0.7)` },
      ],
      { duration: 520 },
    );
    setTimeout(() => {
      const size = 1.12 * Math.max(box.width / screen.width, box.height / screen.height);
      const left = box.width / 2 - (screen.x + screen.width / 2 - box.x) * size;
      const top = box.height / 2 - (screen.y + screen.height / 2 - box.y) * size;
      onZoom(`translate(${left}px, ${top}px) scale(${size})`);
    }, 520);
    setTimeout(() => {
      busy.current = false;
      onPlay(game);
    }, 1000);
  };

  const down = (event: PointerEvent) => {
    if (busy.current || event.button) return;
    cancelAnimationFrame(ring.current.frame);
    drag.current = { x: event.clientX, at: ring.current.at, last: event.clientX, time: event.timeStamp, speed: 0, moved: false };
  };
  const pull = (event: PointerEvent) => {
    const hold = drag.current;
    if (!hold) return;
    const far = event.clientX - hold.x;
    if (!hold.moved && Math.abs(far) < 8) return;
    if (!hold.moved) stage.current!.setPointerCapture(event.pointerId);
    hold.moved = true;
    const unit = ring.current.spread * ring.current.scale;
    const passed = event.timeStamp - hold.time;
    if (passed > 0) hold.speed = (hold.last - event.clientX) / unit / passed;
    hold.last = event.clientX;
    hold.time = event.timeStamp;
    ring.current.at = hold.at - far / unit;
    draw();
  };
  const release = (event: PointerEvent) => {
    const hold = drag.current;
    if (!hold) return;
    const { current: state } = ring;
    if (hold.moved) {
      // A quick flick is enough: it counts for the next cabinet.
      const flick = event.timeStamp - hold.time < 80 ? Math.max(-0.5, Math.min(0.5, hold.speed * 180)) : 0;
      state.goal = Math.round(state.at + flick);
      onIndex(wrap(state.goal, count));
      // The click that follows a drag must not choose anything.
      setTimeout(() => (drag.current = null));
    } else drag.current = null;
    turn();
  };

  return (
    <section aria-label={words.title} className="shrink-0">
      <div
        ref={stage}
        className="arcade"
        aria-hidden
        onPointerDown={down}
        onPointerMove={pull}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <div className="arcade-camera" style={{ transform: zoom || "none" }}>
          <div className="arcade-wall" />
          <div ref={room} className="arcade-room">
            <div className="arcade-floor" />
            <div className="arcade-lights">
              {games.map((item, i) => (
                <div
                  key={item.slug}
                  ref={(node) => {
                    lights.current[i] = node;
                  }}
                  data-on={i === index ? "" : undefined}
                  className="cabinet"
                  style={{ "--trim": item.cabinet?.trim } as CSSProperties}
                >
                  <div className="cabinet-light" />
                </div>
              ))}
            </div>
            {games.map((item, i) => (
              <div
                key={item.slug}
                ref={(node) => {
                  cabinets.current[i] = node;
                }}
                data-on={i === index ? "" : undefined}
                className="cabinet"
                style={{ "--body": item.cabinet?.body, "--trim": item.cabinet?.trim, "--art": `url("${asset(item.cover.src)}")` } as CSSProperties}
                onClick={() => {
                  if (drag.current?.moved || busy.current) return;
                  if (i === index) play();
                  else onIndex(i);
                }}
              >
                <Cabinet game={item} />
              </div>
            ))}
          </div>
        </div>
        <span ref={coin} className="arcade-coin" />
      </div>

      {/* The control panel: everything a thumb needs, in one row. */}
      <div className="flex gap-1.5 border-y border-black bg-chrome p-1.5">
        <Arrow label={words.previous} onClick={() => move(-1)} />
        <button type="button" onClick={play} disabled={!game.embed} className="button min-h-14 min-w-0 flex-1 bg-acid px-2 text-[1.375rem] max-[22rem]:text-[1.125rem] hover:bg-signal disabled:bg-chrome">
          {game.embed ? words.now : words.soon}
        </button>
        <Arrow label={words.next} onClick={() => move(1)} flip />
      </div>
    </section>
  );
}

function Arrow({ label, onClick, flip }: { label: string; onClick: () => void; flip?: boolean }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={`${controlClass} button h-auto min-h-14 w-16 shrink-0 px-0 sm:w-24`}>
      <svg viewBox="0 0 16 16" className={`size-6 ${flip ? "-scale-x-100" : ""}`} aria-hidden>
        <path d="M11 2v12L4 8z" fill="currentColor" />
      </svg>
    </button>
  );
}

function Cabinet({ game }: { game: Game }) {
  return (
    <>
      {SIDES.map(({ side, points, style }) => (
        <div key={side} className="face cabinet-side" style={style}>
          {/* The rubber edge: a coloured band with a line of light along it. */}
          <svg viewBox={`0 0 ${FRONT - BACK} ${HEIGHT}`} className="block size-full" fill="none">
            <polygon points={points} stroke="#0008" strokeWidth="14" />
            <polygon points={points} stroke="var(--trim)" strokeWidth="10" />
            <polygon points={points} stroke="#fff9" strokeWidth="2.500" />
          </svg>
        </div>
      ))}
      {FACES.map(({ part, style }) => (
        <div key={part} className={`face cabinet-${part}`} style={style}>
          {part === "marquee" && (
            <span className="display" style={{ fontSize: Math.min(50, 440 / game.title.length) }}>
              {game.title}
            </span>
          )}
          {part === "screen" && (
            <div data-screen className="cabinet-tube">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(game.cover.src)} alt="" draggable={false} />
            </div>
          )}
          {part === "panel" && (
            <>
              {["#ff3d8b", "#ffd21b", "#35d94a", "#ff3d8b", "#ffd21b", "#35d94a"].map((color, i) => (
                <i key={i} style={{ "--key": color, left: 112 + (i % 3) * 27 + (i > 2 ? 5 : 0), top: (i > 2 ? 29 : 7) - (i % 3 === 1 ? 3 : 0) } as CSSProperties} />
              ))}
            </>
          )}
          {part === "door" && (
            <div className="cabinet-coins">
              <b data-slot />
              <b />
              <u />
            </div>
          )}
        </div>
      ))}
      <span className="cabinet-stick" />
    </>
  );
}
