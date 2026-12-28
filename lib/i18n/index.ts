"use client";

import { useSyncExternalStore } from "react";
import { en, type Dict } from "@/lib/i18n/en";
import { es } from "@/lib/i18n/es";
import { it } from "@/lib/i18n/it";
import { ja } from "@/lib/i18n/ja";
import { ru } from "@/lib/i18n/ru";
import { zh } from "@/lib/i18n/zh";
import type { Lang } from "@/lib/lang";

/** The words of the site, one file per language in this folder. */
const dictionaries: Record<Lang, Dict> = { en, it, es, zh, ja, ru };

const KEY = "language";
const EVENT = "language-change";

const read = (): Lang => {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && saved in dictionaries) return saved as Lang;
  } catch {}
  return "en";
};
const subscribe = (tick: () => void) => {
  addEventListener(EVENT, tick);
  addEventListener("storage", tick);
  return () => {
    removeEventListener(EVENT, tick);
    removeEventListener("storage", tick);
  };
};

export const useLang = () => useSyncExternalStore(subscribe, read, () => "en" as Lang);
export const useWords = () => dictionaries[useLang()];

export function setLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {}
  dispatchEvent(new Event(EVENT));
}
