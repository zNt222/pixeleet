/**
 * The games shown on /games, in order. To add one, copy the block and change it.
 * Pictures go in /public/games.
 *
 * TWO WAYS TO PLAY INSIDE THE SITE, on phones too
 *
 * 1. The game's own files (what [SCOR(i)E] does). Unzip the same zip you upload
 *    to itch.io into /public/play/<slug>/ so that index.html is right there,
 *    then set  src: "/play/<slug>/index.html".
 *    To update a game, replace those files. Anyone can play it, whatever the
 *    visibility of its itch.io page.
 *
 * 2. The itch.io embed. Dashboard > More > Distribute > Embed game, and use the
 *    address inside src="...". Works only while the itch.io page is public.
 *
 * `mode` is "page" to start at once, or "launch" to show a Launch button first.
 * Leave `embed` out and the button opens itch.io instead.
 */
export type Game = {
  slug: string;
  title: string;
  description: string;
  details: { label: string; value: string }[];
  cover: { src: string; alt: string };
  shots: { src: string; alt: string }[];
  itchUrl?: string;
  /** `ratio` is the shape of the game on a computer. Phones use the full screen. */
  embed?: { src: string; mode: "page" | "launch"; ratio?: string };
};

export const games: Game[] = [
  {
    slug: "scorie",
    title: "[SCOR(i)E]",
    description:
      "The bunker door opens and the wasteland is not empty. Pick who goes out, keep moving while your weapons do the shooting, and build something strong enough to last another minute.",
    details: [
      { label: "Genre", value: "Survival action" },
      { label: "Controls", value: "One finger is enough" },
      { label: "Characters", value: "9, some to unlock" },
      { label: "Languages", value: "Italian, English, Spanish, Chinese" },
    ],
    cover: {
      src: "/games/scorie-cover.jpg",
      alt: "[SCOR(i)E]: a man with sunglasses and a chain faces the horde at sunset, ruined city behind him",
    },
    shots: [
      {
        src: "/games/scorie-1.jpg",
        alt: "A survivor and two dachshunds fighting raiders and rats across cracked desert ground",
      },
      {
        src: "/games/scorie-2.jpg",
        alt: "Character selection: Franco, Cugino, Jims, Tiziano, Diego and four more still locked",
      },
    ],
    itchUrl: "https://thepixeleetsociety.itch.io/scorie",
    embed: { src: "/play/scorie/index.html", mode: "page", ratio: "9 / 16" },
  },
];

/** Empty slots shown after the games. Set to 0 to hide them. */
export const emptySlots = 2;
