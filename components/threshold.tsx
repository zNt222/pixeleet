"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type MouseEvent } from "react";
import { BAYER, INKS, pack, prefersStill, transition } from "@/lib/dither";
import { site } from "@/lib/site";

/**
 * The landing scene: a lit doorway in a dark room, rendered live in four inks.
 * The visitor's pointer carries a small lantern. There is something scratched
 * into the wall for anyone who looks. Pressing Enter lets the light out.
 */

const FRAME = 1000 / 20; // 20 fps suits the look and spares the battery
const ENTER_MS = 620;

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** Rows of a small standing figure, feet first: which columns are solid. */
const FIGURE = ["1.1", "1.1", "1.1", "1.1", "11111", "11111", "11111", "11111", "111", "", "111", "111", "111"];

/** 3x5 digits scratched into the wall. */
const MARK = ["110 111 111 111", "010 001 001 001", "010 011 011 001", "010 001 001 001", "111 111 111 001"];

type Scene = {
  w: number;
  h: number;
  cell: number;
  light: Float32Array; // brightness, or -1 for silhouettes
  wall: Float32Array; // how strongly a surface answers the lantern
  distance: Float32Array; // distance to the doorway
  reach: number;
  door: { x: number; top: number; floor: number; half: number };
};

function buildScene(width: number, height: number): Scene {
  const portrait = width < 900 && height > width * 0.9;
  const cell = width < 700 ? 3 : 4;
  const w = Math.ceil(width / cell);
  const h = Math.ceil(height / cell);

  const x0 = Math.round(w * (portrait ? 0.64 : 0.76));
  const floor = Math.round(h * (portrait ? 0.4 : 0.68));
  const tall = Math.round(h * (portrait ? 0.24 : 0.42));
  const half = Math.round(tall * 0.21);
  const top = floor - tall;

  const light = new Float32Array(w * h);
  const wall = new Float32Array(w * h);
  const distance = new Float32Array(w * h);
  const spread = tall * 0.42;
  const slant = portrait ? w * 0.3 : w * 0.2;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const dx = Math.max(0, Math.abs(x - x0) - half);
      const dy = Math.max(0, top - y, y - floor);
      const d = Math.hypot(dx, dy);
      distance[i] = d;

      if (d === 0) {
        light[i] = 1;
        wall[i] = 0;
        continue;
      }
      const near = Math.exp(-d / spread);
      if (y < floor) {
        // Large stone blocks, visible only where light falls on them.
        const row = Math.floor((floor - y) / 14);
        const joint = (floor - y) % 14 === 0 || (x + (row % 2) * 17) % 34 === 0;
        wall[i] = joint ? 0.35 : 1;
        light[i] = near * 0.52 * (joint ? 0.72 : 1);
      } else {
        const t = (y - floor) / (h - floor);
        const offset = x - x0 + t * slant;
        const edge = half * (1 + t * 3.2) - Math.abs(offset);
        const body = Math.abs(offset) < half * (0.14 + t * 0.4) && t < 0.85 ? 0.12 : 1;
        const fade = Math.max(0, 1 - t * (portrait ? 2.2 : 1)) ** 1.25;
        wall[i] = 0.8;
        light[i] = near * 0.22 + clamp(edge / (3 + t * 8) + 0.5) * 0.86 * fade * body;
      }
    }
  }

  // The figure in the doorway.
  const scale = Math.max(1, Math.round((tall * 0.3) / FIGURE.length));
  FIGURE.forEach((row, r) => {
    [...row].forEach((bit, c) => {
      if (bit !== "1") return;
      for (let sy = 0; sy < scale; sy++)
        for (let sx = 0; sx < scale; sx++) {
          const x = x0 + Math.round((c - row.length / 2) * scale) + sx;
          const y = floor - 1 - r * scale - sy;
          light[y * w + x] = -1;
        }
    });
  });

  // The mark. Slightly brighter than the wall, but only under the lantern.
  const mx = portrait ? Math.round(w * 0.1) : Math.round(w * 0.48);
  const my = top + Math.round(tall * (portrait ? 0.3 : 0.12));
  MARK.forEach((row, r) =>
    [...row].forEach((bit, c) => {
      if (bit !== "1") return;
      for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]])
        wall[(my + r * 2 + sy) * w + mx + c * 2 + sx] = 5;
    }),
  );

  return { w, h, cell, light, wall, distance, reach: Math.hypot(w, h), door: { x: x0, top, floor, half } };
}

export function Threshold() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const enteredAt = useRef(0);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;

    const still = prefersStill();
    const inks = INKS.map((ink) => pack(ink));
    const lantern = { x: 0, y: 0, tx: 0, ty: 0, power: 0, target: 0 };
    let scene = buildScene(innerWidth, innerHeight);
    let image = ctx.createImageData(1, 1);
    let pixels = new Uint32Array(image.data.buffer);
    let frame = 0;
    let last = 0;

    // Dust in the light.
    const dust = Array.from({ length: 16 }, (_, i) => ({
      seed: i * 1.7,
      speed: 0.5 + ((i * 37) % 10) / 14,
      side: (((i * 53) % 100) / 50 - 1) * 2.6,
    }));

    const draw = (now: number) => {
      const { w, h, light, wall, distance, reach, door } = scene;
      const breath = still ? 1 : 1 + 0.045 * Math.sin(now / 1300) + 0.02 * Math.sin(now / 370);
      const radius = Math.min(w, h) * 0.3;
      const entering = enteredAt.current ? clamp((now - enteredAt.current) / ENTER_MS) : 0;
      const front = entering ** 1.6 * reach * 1.15;

      lantern.x += (lantern.tx - lantern.x) * 0.3;
      lantern.y += (lantern.ty - lantern.y) * 0.3;
      lantern.power += (lantern.target - lantern.power) * 0.15;

      for (let y = 0; y < h; y++) {
        const dy = y - lantern.y;
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          let level = light[i];
          if (level < 0) {
            pixels[i] = inks[0];
            continue;
          }
          level *= breath;
          if (lantern.power > 0.01 && dy < radius && dy > -radius) {
            const dx = x - lantern.x;
            const near = 1 - (dx * dx + dy * dy) / (radius * radius);
            if (near > 0) level += near * near * 0.3 * wall[i] * lantern.power;
          }
          if (entering) {
            // The light leaves the doorway: a bright front, a calm green behind.
            const behind = front - distance[i];
            if (behind > 0) level = Math.max(level, 0.34, 0.8 - behind / 46);
          }
          level = Math.min(0.999, level) * 3;
          const step = level | 0;
          pixels[i] = inks[step + (level - step > BAYER[(y & 7) * 8 + (x & 7)] ? 1 : 0)];
        }
      }

      if (!still && !entering)
        for (const mote of dust) {
          const life = ((now / 1000) * 0.045 * mote.speed + mote.seed) % 1;
          const x = Math.round(door.x + mote.side * door.half + Math.sin(now / 2400 + mote.seed * 9) * 5);
          const y = Math.round(door.floor + 14 - life * (door.floor - door.top) * 1.1);
          if (Math.abs(x - door.x) > door.half + 1 && x >= 0 && x < w && y >= 0 && y < h)
            pixels[y * w + x] = inks[life > 0.15 && life < 0.8 ? 3 : 2];
        }

      ctx.putImageData(image, 0, 0);
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME - 2 && !enteredAt.current) return;
      last = now;
      draw(now);
    };

    const resize = () => {
      // The box is measured, not the window, so mobile toolbars don't stretch it.
      const box = canvas.parentElement!.getBoundingClientRect();
      if (!box.width || !box.height) return; // leaving the page
      scene = buildScene(box.width, box.height);
      canvas.width = scene.w;
      canvas.height = scene.h;
      canvas.style.width = `${scene.w * scene.cell}px`;
      canvas.style.height = `${scene.h * scene.cell}px`;
      image = ctx.createImageData(scene.w, scene.h);
      pixels = new Uint32Array(image.data.buffer);
      draw(performance.now());
    };

    const move = (event: PointerEvent) => {
      lantern.tx = event.clientX / scene.cell;
      lantern.ty = event.clientY / scene.cell;
      if (!lantern.target) {
        lantern.x = lantern.tx;
        lantern.y = lantern.ty;
      }
      lantern.target = 1;
      if (still) {
        Object.assign(lantern, { x: lantern.tx, y: lantern.ty, power: 1 });
        draw(0);
      }
    };
    const leave = () => {
      lantern.target = 0;
    };
    const visibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !still) frame = requestAnimationFrame(loop);
    };
    wake.current = visibility;

    resize();
    visibility();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas.parentElement!);
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  const enter = (event: MouseEvent<HTMLAnchorElement>) => {
    // Leave new-tab clicks and reduced motion to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || prefersStill()) return;
    event.preventDefault();
    if (enteredAt.current) return;
    enteredAt.current = performance.now();
    transition.ink = INKS[1];
    copyRef.current?.setAttribute("data-leaving", "");
    window.setTimeout(() => router.push(site.nav[0].href), ENTER_MS);
  };

  return (
    <main className="relative isolate h-svh min-h-[34rem] overflow-hidden">
      <canvas ref={canvasRef} aria-hidden className="pixelated absolute top-0 left-0 -z-10" />
      <div
        ref={copyRef}
        className="shell flex h-full max-w-[1440px] flex-col justify-end pb-[max(2.5rem,7svh)] transition-opacity duration-300 data-leaving:opacity-0 lg:pb-[12svh]"
      >
        <h1 className="font-pixel text-[clamp(2.75rem,min(12.4vw,15svh),8.5rem)] leading-[0.94] font-normal tracking-[-0.045em]">
          {site.nameLines.map((line) => (
            <span key={line} className="block whitespace-nowrap">
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-[27rem] text-[1.125rem] leading-relaxed text-pretty text-[#c3c7c4] lg:mt-8 lg:text-[1.25rem]">
          {site.tagline}
        </p>
        <div className="mt-8 lg:mt-10">
          <Link href={site.nav[0].href} onClick={enter} className="button button-solid">
            Enter the Society
          </Link>
        </div>
      </div>
    </main>
  );
}
