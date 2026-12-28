/** The languages of the site. `locale` formats dates and tells the browser. */
export const languages = [
  { id: "en", name: "English", locale: "en-GB" },
  { id: "it", name: "Italiano", locale: "it-IT" },
  { id: "es", name: "Español", locale: "es-ES" },
  { id: "zh", name: "中文", locale: "zh-CN" },
  { id: "ja", name: "日本語", locale: "ja-JP" },
  { id: "ru", name: "Русский", locale: "ru-RU" },
] as const;

export type Lang = (typeof languages)[number]["id"];
export const localeOf = (lang: Lang) => languages.find((item) => item.id === lang)!.locale;

/** Text that may have translations. English is used where one is missing. */
export type Text = string | ({ en: string } & Partial<Record<Lang, string>>);
export const pick = (text: Text, lang: Lang) => (typeof text === "string" ? text : (text[lang] ?? text.en));

export const formatDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(localeOf(lang), { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
