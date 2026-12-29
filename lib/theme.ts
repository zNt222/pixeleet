import { useSyncExternalStore } from "react";

/*
  Light or dark, for the desktop only: the first page and the institutional version
  are always black on white. It starts light and the browser remembers the choice.
*/
const KEY = "theme"; // also in theme-script.ts
const EVENT = "theme-change";

const read = () => {
  try {
    return localStorage.getItem(KEY) === "dark";
  } catch {
    return false;
  }
};
let current: boolean | undefined;
const now = () => (current ??= read());

const subscribe = (changed: () => void) => {
  addEventListener(EVENT, changed);
  return () => removeEventListener(EVENT, changed);
};
export const useDark = () => useSyncExternalStore(subscribe, now, () => false);

export function setDark(dark: boolean) {
  current = dark;
  try {
    localStorage.setItem(KEY, dark ? "dark" : "light");
  } catch {}
  dispatchEvent(new Event(EVENT));
}
