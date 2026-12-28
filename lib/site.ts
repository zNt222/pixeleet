/**
 * Everything about the society that appears in more than one place.
 * Edit here and the whole site follows.
 */
export const site = {
  name: "The Pixel Leet Society",
  /** How the name breaks across lines on the landing page. */
  nameLines: ["The Pixel", "Leet Society"],
  handle: "thepixeleetsociety",
  tagline: "Small games, drawn by hand and finished with care. Someone left the light on for you.",
  description:
    "A small collective of indie developers and retro-gaming enthusiasts making small, polished games with a light pixel-art touch.",

  /** PLACEHOLDER: replace with an address you own. */
  email: "hello@example.com",

  /**
   * Optional. Paste a form endpoint (Formspree, Basin, Getform...) and the
   * contact form will post to it. Left empty, it opens the visitor's email app.
   */
  formEndpoint: "",

  nav: [
    { label: "Home", href: "/home/" },
    { label: "Our Games", href: "/games/" },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],

  /** PLACEHOLDERS: point these at your real profiles. */
  socials: [
    { label: "Discord", href: "https://discord.com", note: "Where we talk" },
    { label: "itch.io", href: "https://itch.io", note: "Where the games live" },
    { label: "X", href: "https://x.com", note: "Work in progress" },
    { label: "YouTube", href: "https://youtube.com", note: "Longer looks" },
  ],
} as const;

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
