/**
 * The games shown on /games. All four are placeholders.
 *
 * ADDING YOUR REAL ITCH.IO EMBED
 * 1. On itch.io open your game's dashboard, then More > Distribute > Embed game.
 * 2. Copy only the address inside src="..." from the code itch.io gives you:
 *      https://itch.io/embed-upload/1234567?color=0a0a0c   the playable game
 *      https://itch.io/embed/1234567                       the small store widget
 * 3. Paste it into `embed.src` below, and your game's page into `itchUrl`.
 *
 * TWO STYLES OF EMBED
 *   mode: "page"     The game loads inside the window as soon as it opens.
 *   mode: "launch"   The cover shows first. The game loads, full screen where
 *                    the browser allows it, only when the visitor presses Launch.
 *                    Best for heavier games, and for anything with sound.
 */
export type Game = {
  slug: string;
  title: string;
  description: string;
  /** Shown inside the game window, under the frame. */
  controls: string;
  /** A file in /public. 16:10 works best. */
  cover: string;
  coverAlt: string;
  embed: {
    mode: "page" | "launch";
    src: string;
    /** Shape of the game, width / height. Defaults to 16 / 10. */
    ratio?: string;
  };
  itchUrl: string;
};

/** A tiny playable stand-in, so every Play button works before you have embeds. */
const DEMO = "/demo/index.html";

export const games: Game[] = [
  {
    slug: "lamplighter",
    title: "Lamplighter",
    description:
      "One street, one night, and a lantern that is running low. Light every lamp before yours goes out.",
    controls: "Arrow keys or WASD. On a phone, hold where you want to walk.",
    cover: "/art/lamplighter.png",
    coverAlt: "A dark street with three lit lamps and a fourth still unlit",
    embed: { mode: "page", src: DEMO },
    itchUrl: "https://itch.io",
  },
  {
    slug: "soft-reset",
    title: "Soft Reset",
    description:
      "You have eight bits of memory. Each door asks for one. Decide what you can afford to forget.",
    controls: "Arrow keys or WASD. On a phone, hold where you want to walk.",
    cover: "/art/soft-reset.png",
    coverAlt: "A corridor of nested doorways above a row of eight squares, four of them lit",
    embed: { mode: "launch", src: DEMO },
    itchUrl: "https://itch.io",
  },
  {
    slug: "understory",
    title: "Understory",
    description:
      "Follow the roots of a very old tree, one quiet screen at a time, to find out what it has been holding.",
    controls: "Arrow keys or WASD. On a phone, hold where you want to walk.",
    cover: "/art/understory.png",
    coverAlt: "A figure with a light standing far below the roots of a large tree",
    embed: { mode: "page", src: DEMO },
    itchUrl: "https://itch.io",
  },
  {
    slug: "night-ferry",
    title: "Night Ferry",
    description:
      "Six passengers, one crossing. Each of them tells you a story, and only one of them is lying.",
    controls: "Arrow keys or WASD. On a phone, hold where you want to walk.",
    cover: "/art/night-ferry.png",
    coverAlt: "A small ferry with a lantern crossing dark water under a low moon",
    embed: { mode: "launch", src: DEMO },
    itchUrl: "https://itch.io",
  },
];
