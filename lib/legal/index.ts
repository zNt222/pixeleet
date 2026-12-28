import type { Lang } from "@/lib/lang";
import { site } from "@/lib/site";
import { en, type Legal } from "@/lib/legal/en";
import { es } from "@/lib/legal/es";
import { it } from "@/lib/legal/it";
import { ja } from "@/lib/legal/ja";
import { ru } from "@/lib/legal/ru";
import { zh } from "@/lib/legal/zh";

/** Terms of use and privacy policy, one file per language in this folder. */
export const legal: Record<Lang, Legal> = { en, it, es, zh, ja, ru };

export type Document = "terms" | "privacy";
export const sections = (words: Legal, document: Document) =>
  (document === "terms" ? words.termsText : words.privacyText).map(([title, text]) => ({ title, text: text.replaceAll("{email}", site.email) }));
