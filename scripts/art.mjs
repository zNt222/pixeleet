/**
 * Draws every placeholder image on the site as a 1-bit ordered-dither PNG.
 *
 *   npm run art
 *
 * Each scene is a function that returns a brightness (0 to 1) for a pixel.
 * The 8x8 Bayer matrix then decides whether that pixel is lit. No dependencies.
 * Once you have real covers, drop them in /public/art and ignore this file.
 */
import { deflateSync, crc32 } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = new URL("../public/art/", import.meta.url);
mkdirSync(OUT, { recursive: true });

/* ---------- helpers ---------- */

const bayer = (x, y) => {
  let v = 0;
  for (let bit = 0; bit < 3; bit++) {
    const bx = (x >> bit) & 1;
    const by = (y >> bit) & 1;
    v += ((bx ^ by) * 2 + by) * 4 ** (2 - bit);
  }
  return (v + 0.5) / 64;
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const glow = (x, y, cx, cy, r) => Math.exp(-Math.hypot(x - cx, y - cy) / r);
const inRect = (x, y, x0, y0, x1, y1) => x >= x0 && x < x1 && y >= y0 && y < y1;
const random = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 2 ** 32;
};

/** A small standing figure, drawn from the feet up. */
const isFigure = (x, y, fx, fy) => {
  const dx = Math.abs(x - fx);
  const h = fy - y;
  if (h < 0 || h > 13) return false;
  if (h < 5) return dx === 1;
  if (h < 10) return dx <= 2 - (h > 8 ? 1 : 0);
  return h > 10 && dx <= 1;
};

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
}

/** Writes an indexed-colour PNG (max 4 inks, 2 bits per pixel). */
function writePng(name, w, h, scale, inkAt, inks) {
  const W = w * scale;
  const H = h * scale;
  const stride = Math.ceil(W / 4) + 1;
  const raw = Buffer.alloc(stride * H);
  for (let y = 0; y < h; y++) {
    const row = Buffer.alloc(stride);
    for (let x = 0; x < w; x++) {
      const ink = inkAt(x, y);
      if (!ink) continue;
      for (let s = 0; s < scale; s++) {
        const px = x * scale + s;
        row[1 + (px >> 2)] |= ink << (6 - (px & 3) * 2);
      }
    }
    for (let s = 0; s < scale; s++) row.copy(raw, (y * scale + s) * stride);
  }
  const head = Buffer.alloc(13);
  head.writeUInt32BE(W, 0);
  head.writeUInt32BE(H, 4);
  head.set([2, 3, 0, 0, 0], 8);
  const palette = Buffer.from(inks.flatMap((c) => [...Buffer.from(c.slice(1), "hex")]));
  writeFileSync(
    new URL(name, OUT),
    Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      chunk("IHDR", head),
      chunk("PLTE", palette),
      chunk("IDAT", deflateSync(raw, { level: 9 })),
      chunk("IEND", Buffer.alloc(0)),
    ]),
  );
  console.log("drew", name, `${W}x${H}`);
}

/** Dithers a scene across four inks: each step dissolves into the next. */
const draw = (name, w, h, scale, inks, scene) =>
  writePng(name, w, h, scale, (x, y) => {
    const level = clamp(scene(x, y)) * 3;
    const step = Math.min(2, Math.floor(level));
    return step + (level - step > bayer(x, y) ? 1 : 0);
  }, inks);

const GREEN = ["#0a0a0c", "#0c5a41", "#0fc383", "#d9ffec"];
const CYAN = ["#0a0a0c", "#1d4a5c", "#5cb6c9", "#e2faff"];
const BONE = ["#0a0a0c", "#46494d", "#a3a9a6", "#f3f6f2"];

/* ---------- game covers, 200 x 125 ---------- */

const W = 200;
const H = 125;

{
  // Lamplighter: three lamps lit, one to go.
  const rnd = random(11);
  const roofs = Array.from({ length: 13 }, () => 38 + Math.floor(rnd() * 34));
  const windows = new Set();
  for (let i = 0; i < 26; i++) windows.add(`${Math.floor(rnd() * 25)}:${Math.floor(rnd() * 8)}`);
  const lamps = [22, 72, 122, 172];
  draw("lamplighter.png", W, H, 8, GREEN, (x, y) => {
    const ground = 102;
    for (const lx of lamps) {
      if (inRect(x, y, lx - 3, 48, lx + 4, 56)) return lx === 172 ? 0.12 : 1;
      if (inRect(x, y, lx - 4, 46, lx + 5, 48)) return 0;
      if (x === lx && y >= 56 && y < ground) return 0;
      if (inRect(x, y, lx - 2, ground - 3, lx + 3, ground)) return 0;
    }
    if (isFigure(x, y, 158, ground - 1)) return 0;
    if (inRect(x, y, 161, 90, 164, 94)) return 1;
    let l = 0;
    for (const lx of lamps.slice(0, 3)) {
      l += 0.78 * glow(x, y, lx, 52, 17);
      if (y >= ground) l += 0.75 * Math.exp(-Math.abs(x - lx) / 17) * (1 - (y - ground) / 26);
    }
    l += 0.7 * glow(x, y, 162, 92, 11);
    if (y >= ground) return l * ((y - ground) % 6 === 5 ? 0.35 : 1);
    const house = y > roofs[Math.floor(x / 16)];
    if (house) {
      const lit = windows.has(`${Math.floor(x / 8)}:${Math.floor((y - 40) / 8)}`);
      if (lit && x % 8 > 2 && x % 8 < 6 && (y - 40) % 8 > 1 && (y - 40) % 8 < 6) return 0.66;
      return l * 0.22;
    }
    return l + 0.05 + 0.24 * (y / ground);
  });
}

{
  // Soft Reset: doors inside doors, and eight bits of memory.
  const bits = [1, 1, 0, 1, 0, 0, 1, 0];
  draw("soft-reset.png", W, H, 8, CYAN, (x, y) => {
    if (y >= 106 && y < 116) {
      const i = Math.floor((x - 48) / 13);
      const inside = (x - 48) % 13 < 10;
      if (i >= 0 && i < 8 && inside && x >= 48) {
        const edge = (x - 48) % 13 === 0 || (x - 48) % 13 === 9 || y === 106 || y === 115;
        return bits[i] ? 1 : edge ? 0.6 : 0;
      }
    }
    if (y > 100) return 0;
    let l = 0;
    for (let k = 0; k < 8; k++) {
      const s = 0.7 ** k;
      const cx = 100 + (1 - s) * 22;
      const hw = 88 * s;
      const top = 50 - 44 * s;
      const bottom = 62 + 38 * s;
      if (x < cx - hw || x > cx + hw || y < top || y > bottom) break;
      const side = (x - (cx - hw)) / (2 * hw);
      l = k === 7 ? 1 : 0.06 + k * 0.115 + (k % 2 ? 0.1 : -0.05) + side * 0.12;
      if (x < cx - hw + 1 || y < top + 1) l = 0;
    }
    return l;
  });
}

{
  // Understory: roots descending toward a small light.
  const rnd = random(5);
  const ink = new Float32Array(W * H);
  const grow = (x, y, dir, width, life) => {
    while (life-- > 0 && y < H + 4) {
      x += Math.sin(dir);
      y += Math.cos(dir) * 0.9;
      dir += (rnd() - 0.5) * 0.42 - dir * 0.035;
      width *= 0.986;
      const r = Math.max(0.5, width);
      for (let j = Math.floor(y - r); j <= y + r; j++)
        for (let i = Math.floor(x - r); i <= x + r; i++)
          if (i >= 0 && i < W && j >= 0 && j < H && Math.hypot(i - x, j - y) <= r)
            ink[j * W + i] = Math.max(ink[j * W + i], 0.45 + 0.4 * ((i - x) / r));
      if (rnd() < 0.045 && width > 0.8) grow(x, y, dir + (rnd() < 0.5 ? -1 : 1) * (0.7 + rnd() * 0.5), width * 0.68, life * 0.8);
    }
  };
  for (const [x, d, w] of [[92, -1.1, 6], [97, -0.5, 7], [103, 0.1, 8], [108, 0.7, 7], [112, 1.2, 6]]) grow(x, 12, d, w, 130);
  draw("understory.png", W, H, 8, BONE, (x, y) => {
    if (isFigure(x, y, 142, 112)) return 0;
    const light = glow(x, y, 146, 104, 17);
    if (inRect(x, y, 145, 102, 148, 106)) return 1;
    const root = ink[y * W + x];
    if (y < 14) return x > 86 && x < 118 ? 0.3 + (x - 86) / 60 : y > 11 ? 0.5 : 0.05;
    if (root) return root * (0.75 - (y / H) * 0.45) + light * 0.6;
    return light * 0.85 + 0.03;
  });
}

{
  // Night Ferry: one boat, one lantern, a low moon.
  const rnd = random(8);
  const wave = Array.from({ length: H }, () => [rnd() * 40, 0.18 + rnd() * 0.3]);
  const stars = new Set(Array.from({ length: 46 }, () => `${Math.floor(rnd() * W)}:${Math.floor(rnd() * 62)}`));
  draw("night-ferry.png", W, H, 8, CYAN, (x, y) => {
    const sea = 76;
    const d = Math.hypot(x - 138, y - 42);
    // Boat
    const hull = y >= 80 && y < 88 && x > 40 + (y - 80) * 1.2 && x < 92 - (y - 80) * 1.4;
    if (hull || inRect(x, y, 52, 71, 70, 80) || inRect(x, y, 84, 62, 85, 80)) return 0;
    if (inRect(x, y, 56, 74, 59, 77) || inRect(x, y, 63, 74, 66, 77)) return 1;
    if (inRect(x, y, 83, 62, 87, 66)) return 1;
    const lamp = 0.8 * glow(x, y, 85, 64, 9);
    if (y < sea) {
      if (d < 27) return clamp(0.98 - Math.max(0, (138 - x + (y - 42) * 0.7) / 44) * 0.9, 0.12);
      if (stars.has(`${x}:${y}`)) return 0.99;
      return 0.3 * Math.exp(-(d - 27) / 22) + lamp + 0.03 + 0.26 * (y / sea) ** 2;
    }
    const depth = (y - sea) / (H - sea);
    const [phase, freq] = wave[y];
    const ripple = Math.sin(x * freq + phase);
    const path = Math.exp(-Math.abs(x - 138) / (12 + depth * 34));
    const reflect = Math.exp(-Math.abs(x - 85) / 5) * (1 - depth) * 0.8;
    return (path * 0.95 + reflect) * (ripple > -0.1 ? 1 : 0.15) + 0.24 * (1 - depth) + (y >= 88 && y < 90 && x > 44 && x < 88 ? -0.4 : 0);
  });
}

/* ---------- journal and about ---------- */

{
  // Featured article: one sphere, sixty-four shades.
  const lx = -0.5;
  const ly = -0.62;
  const lz = 0.6;
  draw("thresholds.png", 240, 150, 6, GREEN, (x, y) => {
    const nx = (x - 148) / 50;
    const ny = (y - 66) / 50;
    const r2 = nx * nx + ny * ny;
    if (r2 < 1) {
      const nz = Math.sqrt(1 - r2);
      return clamp(0.04 + 1.05 * Math.max(0, nx * lx + ny * ly + nz * lz) ** 1.15);
    }
    if (y > 104) {
      const shadow = Math.hypot((x - 172) / 62, (y - 119) / 9);
      return clamp((0.46 - (y - 104) / 130) * (0.35 + (1 - x / 240) * 0.8) * clamp(shadow * shadow, 0.05));
    }
    // Eight steps of the same light, kept as a swatch on the left.
    if (x >= 20 && x < 30 && y >= 26 && y < 90) return Math.floor((y - 26) / 8) / 7.2 + 0.02;
    return 0.05 * (1 - y / 104);
  });
}

{
  // About: a building at night with one floor awake.
  const rnd = random(21);
  const lit = { "13:3": 1, "14:3": 1, "15:3": 0.9, "4:5": 0.3, "25:2": 0.22 };
  const stars = new Set(Array.from({ length: 30 }, () => `${Math.floor(rnd() * 360)}:${Math.floor(rnd() * 24)}`));
  draw("awake.png", 360, 120, 5, GREEN, (x, y) => {
    const roof = x < 60 ? 46 : x < 262 ? 14 : 32;
    if (y < roof) return stars.has(`${x}:${y}`) ? 0.99 : 0.06 + 0.2 * (y / 46);
    const c = Math.floor(x / 12);
    const r = Math.floor((y - 14) / 17);
    const ix = x % 12;
    const iy = (y - 14) % 17;
    const key = `${c}:${r}`;
    const pane = ix >= 3 && ix < 10 && iy >= 4 && iy < 14;
    if (pane && y > roof + 4 && lit[key]) {
      if (key === "14:3" && ix > 4 && ix < 8 && iy > 7) return 0;
      if (ix === 6 && key !== "14:3") return 0.2;
      return lit[key];
    }
    const near = 0.62 * glow(x, y * 1.2, 175, 88, 26);
    if (pane) return near * 0.35 + 0.02;
    if (iy === 0 || y === roof) return near + 0.14;
    return near + 0.02;
  });
}

{
  // Social share image: the door from the landing page.
  draw("og.png", 240, 126, 5, GREEN, (x, y) => {
    const floor = 84;
    const cx = 168;
    if (isFigure(x, y, cx - 1, floor - 1)) return 0;
    if (inRect(x, y, cx - 11, 34, cx + 11, floor)) return 1;
    const dx = Math.max(0, Math.abs(x - cx) - 11);
    const dy = Math.max(0, 34 - y, y - floor);
    const near = Math.exp(-Math.hypot(dx, dy) / 24);
    if (y < floor) return near * 0.5;
    const t = (y - floor) / (126 - floor);
    const edge = 11 * (1 + t * 3) - Math.abs(x - cx + t * 26);
    const shade = Math.abs(x - cx + t * 26) < 2 + t * 4 && t < 0.8 ? 0.15 : 1;
    return near * 0.25 + clamp(edge / 5 + 0.5) * 0.85 * (1 - t) ** 1.2 * shade;
  });
}

{
  // Grain: a tile of quiet noise laid over the whole site.
  const rnd = random(3);
  writePng("../../app/grain.png", 128, 128, 1, () => Math.floor(rnd() * 4), ["#000000", "#3a3a3a", "#8a8a8a", "#ffffff"]);
}
