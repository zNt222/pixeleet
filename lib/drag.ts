import type { PointerEvent } from "react";

/**
 * Lets a window be dragged by its title bar, with a mouse, a pen or a finger.
 * Put it on the bar's onPointerDown; the window is the nearest [data-window].
 */
export function dragWindow(event: PointerEvent<HTMLElement>) {
  const bar = event.currentTarget;
  const frame = bar.closest<HTMLElement>("[data-window]");
  if (!frame || event.button !== 0 || (event.target as Element).closest("button, a")) return;

  const [dx = 0, dy = 0] = frame.style.translate.split(" ").map((v) => parseFloat(v) || 0);
  const box = frame.getBoundingClientRect();
  const origin = { x: box.left - dx, y: box.top - dy };
  const grab = { x: event.clientX - dx, y: event.clientY - dy };
  const move = (e: globalThis.PointerEvent) => {
    // Some of the bar always stays within reach.
    const x = Math.min(innerWidth - 90 - origin.x, Math.max(90 - box.width - origin.x, e.clientX - grab.x));
    const y = Math.min(innerHeight - 100 - origin.y, Math.max(-origin.y, e.clientY - grab.y));
    frame.style.translate = `${x}px ${y}px`;
  };
  const drop = () => {
    bar.removeEventListener("pointermove", move);
    bar.removeEventListener("lostpointercapture", drop);
  };
  bar.setPointerCapture(event.pointerId);
  bar.addEventListener("pointermove", move);
  bar.addEventListener("lostpointercapture", drop);
}
