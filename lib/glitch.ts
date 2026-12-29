import { asset } from "@/lib/site";

/*
  The way into the desktop. The white page tears into strips, the sky comes through
  them, the page behind changes, and the last strips fall away.

  It is drawn on one canvas above everything, kept outside React so that it lives
  through the change of page. Only thin strips change at a time and the whole screen
  never flashes. People who ask for less motion go straight in.
*/
const IN = 760;
const OUT = 520;
const STEP = 48; // jerky on purpose
const COLORS = ["#ff6ac1", "#7cff6b", "#ffe01b", "#c0c0c0", "#000080", "#0a0b14"];
const LINES = ["C:\\>pixeleet.exe", "LOADING SKY.AVI", "0x1337 0x1991 0x0098", "HIMEM.SYS OK", "404: battle pass not found", "PLAYER 2 READY"];

let picture: HTMLImageElement | null = null;

/** Fetches the sky ahead of the click. */
export function prepare() {
  picture ??= new Image();
  picture.src = asset(matchMedia("(orientation: portrait)").matches ? "/video/sky-tall.jpg" : "/video/sky.jpg");
}

const random = (from: number, to: number) => from + Math.random() * (to - from);
const any = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export function glitch(arrive: () => void) {
  if (document.querySelector("[data-glitch]")) return;
  const canvas = document.createElement("canvas");
  const paint = canvas.getContext("2d");
  if (!paint || matchMedia("(prefers-reduced-motion: reduce)").matches) return arrive();

  const width = (canvas.width = innerWidth);
  const height = (canvas.height = innerHeight);
  canvas.dataset.glitch = "";
  canvas.ariaHidden = "true";
  canvas.style.cssText = "position:fixed;inset:0;margin:0;padding:0;border:0;width:100vw;height:100%;max-width:none;max-height:none;background:none;z-index:99";
  document.body.append(canvas);
  // Above the windows that open by themselves, too.
  canvas.popover = "manual";
  canvas.showPopover?.();

  // The sky, where the desktop is going to show it.
  const sky = document.createElement("canvas");
  sky.width = width;
  sky.height = height;
  const above = sky.getContext("2d")!;
  above.fillStyle = "#3f7fd0";
  above.fillRect(0, 0, width, height);
  if (picture?.complete && picture.naturalWidth) {
    const size = Math.max(width / picture.naturalWidth, height / picture.naturalHeight);
    const [w, h] = [picture.naturalWidth * size, picture.naturalHeight * size];
    above.drawImage(picture, (width - w) / 2, (height - h) / 2, w, h);
  }

  // The title, exactly over the real one.
  const title = document.querySelector<HTMLElement>("[data-title]");
  const place = title?.getBoundingClientRect();
  const look = title && getComputedStyle(title);
  const write = (x: number, color: string) => {
    if (!place || !look) return;
    paint.font = `${look.fontWeight} ${look.fontSize} ${look.fontFamily}`;
    paint.letterSpacing = look.letterSpacing;
    paint.textBaseline = "middle";
    paint.fillStyle = color;
    paint.fillText(title.textContent ?? "", place.x + x, place.y + place.height / 2);
  };

  const strips: { y: number; h: number; turn: number }[] = [];
  for (let y = 0; y < height; ) {
    const h = Math.ceil(Math.random() < 0.3 ? random(24, 70) : random(3, 20));
    strips.push({ y, h, turn: random(0.12, 0.98) });
    y += h;
  }

  /** Things that belong to the other side: colours, bits of title bar, words. */
  const debris = (amount: number) => {
    for (let i = 0; i < amount; i++) {
      const [x, y, w] = [random(-40, width), random(0, height), random(30, Math.min(360, width * 0.6))];
      const kind = Math.random();
      if (kind < 0.55) {
        paint.fillStyle = any(COLORS);
        paint.fillRect(x, y, w, random(2, 14));
      } else if (kind < 0.8) {
        paint.fillStyle = "#c0c0c0";
        paint.fillRect(x, y, w, 26);
        paint.fillStyle = "#000080";
        paint.fillRect(x + 3, y + 3, w - 6, 20);
      } else {
        paint.font = "16px ui-monospace, Consolas, monospace";
        paint.letterSpacing = "0px";
        paint.textBaseline = "middle";
        const line = any(LINES);
        paint.fillStyle = "#0a0b14";
        paint.fillRect(x, y, paint.measureText(line).width + 20, 26);
        paint.fillStyle = "#7cff6b";
        paint.fillText(line, x + 10, y + 13);
      }
    }
  };

  const tear = (part: number) => {
    for (const { y, h, turn } of strips) {
      paint.save();
      paint.beginPath();
      paint.rect(0, y, width, h);
      paint.clip();
      if (part >= turn) {
        const shift = random(-1, 1) * 46 * (1.05 - part);
        paint.drawImage(sky, 0, 0);
        paint.drawImage(sky, shift, 0);
      } else if (turn - part < 0.45) {
        // Not gone yet, but no longer whole: ink splits into the colours of the site.
        const shift = random(-1, 1) * 70 * part;
        paint.fillStyle = "#fff";
        paint.fillRect(0, y, width, h);
        write(shift - 7 * part, "#ff6ac1");
        write(shift + 7 * part, "#7cff6b");
        write(shift, "#000");
      }
      paint.restore();
    }
  };

  let phase: "in" | "wait" | "out" = "in";
  let since = performance.now();
  let last = 0;
  const end = () => canvas.remove();
  const step = (now: number) => {
    if (!canvas.isConnected) return;
    requestAnimationFrame(step);
    if (now - last < STEP) return;
    last = now;
    const spent = now - since;

    if (phase === "in") {
      const part = Math.min(1, spent / IN);
      paint.clearRect(0, 0, width, height);
      tear(part);
      debris(Math.round(9 * Math.sin(part * Math.PI)));
      if (part === 1) {
        phase = "wait";
        since = now;
        arrive();
      }
    } else if (phase === "wait") {
      paint.drawImage(sky, 0, 0);
      debris(2);
      // The desktop is there once its taskbar is.
      if (document.getElementById("start") || spent > 5000) {
        phase = "out";
        since = now;
      }
    } else {
      const part = spent / OUT;
      if (part >= 1) return end();
      paint.clearRect(0, 0, width, height);
      for (const { y, h, turn } of strips) {
        if (part < turn) paint.drawImage(sky, 0, y, width, h, random(-1, 1) * 40 * part, y, width, h);
      }
      debris(Math.round(5 * (1 - part)));
    }
  };
  requestAnimationFrame((now) => {
    since = now;
    step(now);
  });
}
