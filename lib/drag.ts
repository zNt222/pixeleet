import type { PointerEvent } from "react";

/** Lets the mouse drag a window by its title bar. Put it on the bar's onPointerDown. */
export function dragWindow(event: PointerEvent<HTMLElement>) {
  const bar = event.currentTarget;
  const frame = bar.closest<HTMLElement>("[data-window]");
  if (!frame || event.pointerType !== "mouse" || event.button !== 0) return;
  if ((event.target as Element).closest("button, a")) return;
  event.preventDefault();

  const [dx = 0, dy = 0] = frame.style.translate.split(" ").map((v) => parseFloat(v) || 0);
  const box = frame.getBoundingClientRect();
  const origin = { x: box.left - dx, y: box.top - dy };
  const grab = { x: event.clientX - dx, y: event.clientY - dy };
  const move = (e: globalThis.PointerEvent) => {
    const x = Math.min(innerWidth - 120 - origin.x, Math.max(120 - box.width - origin.x, e.clientX - grab.x));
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
