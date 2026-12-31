import type { ColorIconName } from "@/components/color-icon";
import type { IconName } from "@/components/icon";

/**
 * Names, addresses and links. The words of the pages are in lib/i18n, one file
 * per language.
 */
export const site = {
  name: "The Pixeleet Society",
  description:
    "A club for those who remember the internet as a different place, and games without a battle pass.",

  /** PLACEHOLDER: replace with an address you own. */
  email: "hello@example.com",

  /**
   * Optional. Paste a form endpoint (Formspree, Basin, Getform...) and the
   * contact form will post to it. Left empty, it opens the visitor's email app.
   */
  formEndpoint: "",

  instagram: "https://www.instagram.com/thepixeleetsociety/",
  youtube: "https://www.youtube.com/@pixeleet",
};

/** The service that keeps the scores of the games (Cloudflare Worker "pixeleet-punteggi"). */
export const scoresUrl = "https://pixeleet-punteggi.akazante.workers.dev";

/** Where the two versions of the site begin. The page at / asks which one. */
export const DESK = "/desktop/";
export const PLAIN = "/institutional/";

type NavItem = { key: "home" | "games" | "guides" | "tv" | "about" | "contact"; href: string; icon: ColorIconName & IconName };
export const nav: NavItem[] = [
  { key: "home", href: "/home/", icon: "folder" },
  { key: "games", href: "/games/", icon: "joystick" },
  { key: "guides", href: "/guides/", icon: "book" },
  { key: "tv", href: "/tv/", icon: "tv" },
  { key: "about", href: "/about/", icon: "computer" },
  { key: "contact", href: "/contact/", icon: "letter" },
];

type Social = { key: "itch" | "instagram" | "youtube" | "discord"; label: string; href: string; icon: IconName };
/** Add an address between the quotes and the link appears on the site. */
export const socials: Social[] = (
  [
    { key: "instagram", label: "Instagram", href: site.instagram, icon: "camera" },
    { key: "youtube", label: "YouTube", href: site.youtube, icon: "video" },
    { key: "itch", label: "itch.io", href: "https://thepixeleetsociety.itch.io", icon: "globe" },
    { key: "discord", label: "Discord", href: "", icon: "globe" },
  ] satisfies Social[]
).filter((social) => social.href);

/** The public address, without a trailing slash. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/** Path to a file in /public that also works when the site is in a subfolder. */
export const asset = (path: string) =>
  /^https?:/.test(path) ? path : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
