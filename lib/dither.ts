/**
 * Ordered dithering with an 8x8 Bayer matrix: the one visual idea the site is
 * built on. The landing scene, the page transition and the covers all use it.
 */
export const BAYER = Float32Array.from({ length: 64 }, (_, i) => {
  const x = i & 7;
  const y = i >> 3;
  let value = 0;
  for (let bit = 0; bit < 3; bit++) {
    const bx = (x >> bit) & 1;
    const by = (y >> bit) & 1;
    value += ((bx ^ by) * 2 + by) * 4 ** (2 - bit);
  }
  return (value + 0.5) / 64;
});

/** Packs a hex colour the way a canvas Uint32 buffer expects it. */
export const pack = (hex: string, alpha = 255) => {
  const n = parseInt(hex.slice(1), 16);
  return ((alpha << 24) | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
};

/** Dark to light. Matches the inks in scripts/art.mjs. */
export const INKS = ["#0a0a0c", "#0c5a41", "#0fc383", "#d9ffec"] as const;

/** The colour the next page transition dissolves from. */
export const transition: { ink: string } = { ink: INKS[0] };

export const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
