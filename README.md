# The Pixeleet Society

A static website built with Next.js (App Router), Tailwind CSS and TypeScript. It looks like a Windows 98 desktop drawn with one-pixel lines, under a sky that glitches now and then. The terminal answers, and small windows turn up by themselves.

> Guida in italiano per pubblicare il sito con GitHub: [GUIDA-GITHUB.md](GUIDA-GITHUB.md)

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to /out
```

## Where things are

| To change | Edit |
| --- | --- |
| Name, tagline, email, social links, menu | `lib/site.ts` |
| Games | `lib/games.ts`, pictures in `public/games` |
| Articles | `content/blog/*.md` |
| About page | `app/(site)/about/page.tsx` |
| Background video | files in `public/video` |
| Pop-ups and stickers | `components/popups.tsx`, timing at the top |
| Terminal commands | top of `components/desktop.tsx` |
| Icons | `components/icon.tsx` |
| Colours | top of `app/globals.css` |

The email address in `lib/site.ts` is still a placeholder. Social links stay hidden until you give them an address.

### Articles

Each Markdown file in `content/blog` is an article, and its file name is its address.

```md
---
title: A new article
excerpt: One or two sentences for the list.
date: 2027-01-15
topic: Culture
featured: true            # optional, the large one at the top of Home
cover: /games/file.jpg    # optional, shown for the featured article
coverAlt: What the image shows
---

Text in Markdown.
```

## Games

Games open in a window on the site: full screen on a phone, in their own shape on a computer. There are two ways to feed it.

**The game's own files.** This is what [SCOR(i)E] does, and it works whatever the visibility of the itch.io page.

1. Unzip the same zip you upload to itch.io into `public/play/<slug>/`, so that `index.html` is right there.
2. In `lib/games.ts` set `embed: { src: "/play/<slug>/index.html", mode: "page", ratio: "9 / 16" }`.

To update a game, replace those files. GitHub refuses single files over 100 MB.

**The itch.io embed.** In the game's dashboard choose **More > Distribute > Embed game** and use the address inside `src="..."`. It works only while the itch.io page is public.

`mode: "launch"` shows a Launch button before loading. Without `embed`, the button opens itch.io instead.

## Background video

`sky.mp4` is for wide screens and `sky-tall.mp4` for phones, each with a `.jpg` still that shows first. Replace them with files of the same name, silent, looping and under about 3 MB. Visitors can pause the video from the taskbar, and it stops while a game is open.

## Contact form

With no setup, the form opens the visitor's email app with the message filled in. To send directly from the page, create a form at a service such as Formspree and paste its address into `formEndpoint` in `lib/site.ts`.

## Deploy

**GitHub Pages.** `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

**Vercel.** Import the repository and press Deploy. With a custom domain, set `NEXT_PUBLIC_SITE_URL` to it.
