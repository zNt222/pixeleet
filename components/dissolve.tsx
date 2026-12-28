"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { BAYER, INKS, pack, prefersStill, transition } from "@/lib/dither";

const CELL = 12;
const DURATION = 420;

/**
 * Page transition. The new page is already in place underneath; this canvas
 * starts opaque and dissolves away in Bayer order. It never blocks clicks and
 * does nothing on first load, so it costs nothing in loading time.
 */
export function Dissolve() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;

    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || prefersStill()) return;

    const w = (canvas.width = Math.ceil(window.innerWidth / CELL));
    const h = (canvas.height = Math.ceil(window.innerHeight / CELL));
    const image = ctx.createImageData(w, h);
    const pixels = new Uint32Array(image.data.buffer);
    const ink = pack(transition.ink);
    transition.ink = INKS[0];

    const paint = (progress: number) => {
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++)
          pixels[y * w + x] = BAYER[(y & 7) * 8 + (x & 7)] < progress ? 0 : ink;
      ctx.putImageData(image, 0, 0);
    };

    canvas.style.width = `${w * CELL}px`;
    canvas.style.height = `${h * CELL}px`;
    canvas.style.display = "block";
    paint(0);

    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const progress = (now - start) / DURATION;
      paint(progress);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else canvas.style.display = "none";
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      canvas.style.display = "none";
    };
  }, [pathname]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pixelated pointer-events-none fixed top-0 left-0 z-30 hidden"
    />
  );
}
