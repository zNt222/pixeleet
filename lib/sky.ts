/** The background video, controlled from the taskbar and paused during games. */
const KEY = "sky-paused";

export const sky = () => document.getElementById("sky") as HTMLVideoElement | null;

/** False when the visitor paused it, or asked their system for less motion or data. */
export function skyWanted() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return saved === "no";
  } catch {}
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !matchMedia("(prefers-reduced-motion: reduce)").matches && !connection?.saveData;
}

/** Browsers may refuse, for example in low power mode. The still picture stays. */
export const playSky = () => void sky()?.play().catch(() => {});

export function toggleSky() {
  const paused = !sky()?.paused;
  if (paused) sky()?.pause();
  else playSky();
  try {
    localStorage.setItem(KEY, paused ? "yes" : "no");
  } catch {}
}
