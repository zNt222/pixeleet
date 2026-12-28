/**
 * The games shown on /games, in order. To add one, copy the block below the
 * first and change it. Pictures go in /public/games.
 *
 * PLAYING INSIDE THE SITE
 * Without `embed`, Play opens the game's page on itch.io. To play it here:
 * 1. The itch.io page must be public. itch.io does not embed games that are
 *    drafts or protected by a password.
 * 2. In the itch.io dashboard: More > Distribute > Embed game.
 * 3. Copy only the address inside src="..." and add:
 *
 *    embed: {
 *      src: "https://itch.io/embed-upload/1234567?color=090f10",
 *      mode: "page",      // starts at once, or "launch" to start on a click
 *      ratio: "9 / 16",   // width / height
 *    },
 */
export type Game = {
  slug: string;
  title: string;
  description: string;
  details: { label: string; value: string }[];
  /** The first picture is the cover. */
  shots: { src: string; alt: string }[];
  itchUrl: string;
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
      { label: "Characters", value: "9, some to unlock" },
      { label: "Maps", value: "3" },
      { label: "Runs on", value: "Phone and browser" },
    ],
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
  },
];

/** Empty slots shown after the games. Set to 0 to hide them. */
export const emptySlots = 2;
