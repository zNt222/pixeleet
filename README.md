# The Pixel Leet Society

A static website built with Next.js (App Router), Tailwind CSS and TypeScript.

> Guida in italiano per pubblicare il sito con GitHub: [GUIDA-GITHUB.md](GUIDA-GITHUB.md)

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to /out
npm run lint
```

## Where things are

| To change | Edit |
| --- | --- |
| Name, tagline, email, social links, menu | `lib/site.ts` |
| Games and itch.io embeds | `lib/games.ts` |
| Articles | `content/posts/*.md` |
| About page and manifesto | `app/(site)/about/page.tsx` |
| Colours and fonts | top of `app/globals.css` |
| Images | `public/art/` |

### Before going live

These are placeholders: the email address and social links in `lib/site.ts`, all four games in `lib/games.ts`, and the five articles.

### Articles

Each Markdown file in `content/posts` is an article, and its file name is its address. Start from this:

```md
---
title: A new article
excerpt: One or two sentences for the list.
date: 2027-01-15
topic: Pixel art
featured: true          # optional, the large one at the top of Home
cover: /art/file.png    # optional
coverAlt: What the image shows
---

Text in Markdown.
```

## Replace a game embed

1. On itch.io, open the game's dashboard and choose **More > Distribute > Embed game**.
2. From the code it gives you, copy only the address inside `src="..."`.
3. In `lib/games.ts`, paste it into `embed.src`, and put the game's page in `itchUrl`.

```ts
embed: {
  mode: "page",                                             // or "launch"
  src: "https://itch.io/embed-upload/1234567?color=0a0a0c",
  ratio: "16 / 9",                                          // optional
},
itchUrl: "https://yourname.itch.io/your-game",
```

- `mode: "page"` loads the game inside the window as soon as it opens.
- `mode: "launch"` shows the cover first, then loads the game on click, full screen where the browser allows it.

`embed-upload` addresses are playable HTML5 games. `embed` addresses are the small store widget, which suits downloadable games; give those `ratio: "552 / 167"`.

Until then, every Play button opens a tiny playable stand-in from `public/demo`. Delete that folder once no game uses it.

## Contact form

With no setup, the form opens the visitor's email app with the message filled in. To send directly from the page, create a form at a service such as Formspree and paste its address into `formEndpoint` in `lib/site.ts`.

## Deploy

**GitHub Pages.** The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`. Turn it on once in **Settings > Pages > Source > GitHub Actions**. It detects the subfolder or custom domain by itself.

**Vercel.** Import the repository and press Deploy. No settings needed. With a custom domain, set `NEXT_PUBLIC_SITE_URL` to it so share images and the sitemap use the right address.

## Notes

- The look rests on one technique, ordered dithering (`lib/dither.ts`). `npm run art` redraws the placeholder images from `scripts/art.mjs`.
- Motion is CSS and canvas, with no animation library to download. Everything respects "reduce motion".
- Typefaces are Geist Sans, Geist Mono and Geist Pixel, served from the site itself.
