/**
 * Everything about the society that appears in more than one place.
 * Edit here and the whole site follows.
 */
export const site = {
  name: "The Pixeleet Society",
  handle: "thepixeleetsociety",
  tagline: "Gamers since the early nineties. Still playing, and happy to share what we know.",
  description:
    "A collective of gamers, active since the early 1990s. Enthusiasts who share what they know about games, old and new.",

  /** PLACEHOLDER: replace with an address you own. */
  email: "hello@example.com",

  /**
   * Optional. Paste a form endpoint (Formspree, Basin, Getform...) and the
   * contact form will post to it. Left empty, it opens the visitor's email app.
   */
  formEndpoint: "",

  nav: [
    { label: "Home", href: "/home/", icon: "folder" },
    { label: "Our Games", href: "/games/", icon: "joystick" },
    { label: "About", href: "/about/", icon: "computer" },
    { label: "Contact", href: "/contact/", icon: "letter" },
  ],

  /** Add an address between the quotes and the link appears on the site. */
  socials: [
    { label: "itch.io", href: "https://thepixeleetsociety.itch.io", note: "Our games" },
    { label: "Discord", href: "", note: "Come and talk" },
    { label: "Instagram", href: "https://www.instagram.com/thepixeleetsociety/", note: "Pictures and clips" },
    { label: "YouTube", href: "", note: "Videos" },
  ].filter((social) => social.href),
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
