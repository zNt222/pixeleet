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

const saved = (): Lang | null => {
  try {
    const value = localStorage.getItem(KEY);
    if (value && value in dictionaries) return value as Lang;
  } catch {}
  return null;
};
const read = (): Lang => saved() ?? "en";
/** Before anyone has chosen: the first language of the browser that the site speaks. */
const guess = (): Lang => saved() ?? (navigator.languages.map((tag) => tag.slice(0, 2)).find((tag) => tag in dictionaries) as Lang | undefined) ?? "en";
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

/** For the first page, which comes before the choice of a language. */
export const useGuess = () => useSyncExternalStore(subscribe, guess, () => "en" as Lang);
export const wordsIn = (lang: Lang) => dictionaries[lang];
/** Makes the guess stick, without overriding a choice. */
export const keepLang = (lang: Lang) => void (saved() ?? setLang(lang));

export function setLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {}
  dispatchEvent(new Event(EVENT));
}
