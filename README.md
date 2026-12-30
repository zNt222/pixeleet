# The Pixeleet Society

A static website built with Next.js (App Router), Tailwind CSS and TypeScript. It looks like a Windows 98 desktop drawn with one-pixel lines, under a sky that glitches now and then. The terminal answers, small windows turn up by themselves, and everything speaks six languages.

> Guida in italiano per pubblicare il sito con GitHub: [GUIDA-GITHUB.md](GUIDA-GITHUB.md)

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to /out
```

## Two versions

The first page (`/`, `components/gate.tsx`) asks which version to open.

- `/desktop/` is the real site, reached through a glitch (`lib/glitch.ts`). Its pages keep their own addresses, such as `/games/`, and can be linked directly.
- `/institutional/` is a plain black on white blog with the same contents (`components/plain.tsx`, and the `.plain` styles in `app/globals.css`). It updates by itself when you change articles, games, guides or texts.

## Where things are

| To change | Edit |
| --- | --- |
| Email, Instagram, YouTube and other links | `lib/site.ts` |
| The words of the pages | `lib/i18n`, one file per language |
| Games | `lib/games.ts`, covers in `public/games`, files in `public/play` |
| Guides in the library | `lib/guides/index.ts`, texts in one file per language next to it |
| The television | `lib/videos.ts` |
| Terms and privacy policy | `lib/legal`, one file per language |
| The welcome window (language and terms) | `components/setup.tsx`: how often it returns is set at the top |
| Articles | `content/blog/*.md`, translations in `content/blog/<language>` |
| Background video | files in `public/video` |
| Pop-ups | `components/popups.tsx`, timing at the top |
| Terminal commands | `components/desktop.tsx` |
| Icons | `components/color-icon.tsx` on the desktop, `components/icon.tsx` elsewhere |
| Colours and typefaces | top of `app/globals.css` |
| The layout every page shares | `components/window.tsx` |
| Covers of the manuals | colours in `lib/guides/index.ts`, drawings in `components/manual.tsx` |

Every page uses the same window: a yellow panel with the headline and the index of the section on the left, the content on the right. Headlines are Sofia Sans Extra Condensed (class `display`, size with `[--size:3rem]`), text is Sofia Sans, and only commands use a monospaced face.

The email address in `lib/site.ts` is still a placeholder. Social links stay hidden until you give them an address.

### Articles

Each Markdown file in `content/blog` is an article in English, and its file name is its address. A translation has the same file name inside a language folder (`it`, `es`, `zh`, `ja`, `ru`), with its own title, excerpt and topic. Without one, the English text is shown.

```md
---
title: A new article
excerpt: One or two sentences for the list.
date: 2027-01-15          # only in the English file
topic: Culture
featured: true            # optional, only in the English file
cover: /games/file.jpg    # optional, only in the English file
coverAlt: What the image shows
poster: "1337"            # without a cover: a few characters drawn huge (arrows work too)
posterBackground: "#0a0b14"
posterColor: "#7cff6b"
---

Text in Markdown.
```

### Terms and privacy

The texts in `lib/legal` are defaults that describe how the site works today. Have them checked, and update them (with the date) if you add statistics, a form service (`formEndpoint`) or anything else that handles data.

### Videos

To put a new video in the television, copy a line in `lib/videos.ts`. The `id` is the part after `v=` in the video's address.

### Guides

Commands, links, cover colours and requirements are in `lib/guides/index.ts`; the texts are in `lib/guides/en.ts` and in one file per language. There are no PDF files to keep: the reader makes one from the page when someone presses Save as PDF.

Emulators move often. The commands and links were checked in December 2026.

## Games

Games open in a window on the site: full screen on a phone, in their own shape on a computer. There are two ways to feed it.

**The game's own files.** This is what [SCOR(i)E] does, and it works whatever the visibility of the itch.io page.

1. Unzip the same zip you upload to itch.io into `public/play/<slug>/`, so that `index.html` is right there.
2. In `lib/games.ts` set `embed: { src: "/play/<slug>/index.html", mode: "page", ratio: 9 / 16 }`.

To update a game, replace those files. GitHub refuses single files over 100 MB.

**The itch.io embed.** In the game's dashboard choose **More > Distribute > Embed game** and use the address inside `src="..."`. It works only while the itch.io page is public.

`mode: "launch"` shows a Launch button and the download size first, which is kinder for big games. Without `embed`, the game is listed as coming soon.

Each game is a cabinet in the arcade (`components/arcade.tsx`). `cabinet: { body: "#b93a12", trim: "#7cff6b" }` sets its colours; the picture on the screen is the cover.

**Godot games** ship a large engine file. `unpack.js` lets it travel compressed, at about a third of the size: compress `index.wasm` with gzip into `index.wasm.gz`, leave the original out, and load `unpack.js` just before the engine's own script. Cat Tower Climb already does this.

**On the Home Screen.** Every game with an `embed` also gets a page at `/install/<slug>/`, which puts it on a phone's Home Screen as an app of its own. It needs two square icons, `public/icons/<slug>-192.png` and `<slug>-512.png`. `hold: "landscape"` in `lib/games.ts` tells the phone which way up the game is.

## Background video

`sky.mp4` is for wide screens and `sky-tall.mp4` for phones, each with a `.jpg` still that shows first. Replace them with files of the same name, silent, looping and under about 3 MB. Visitors can pause the video from the taskbar, and it stops while a game is open.

## Contact form

With no setup, the form opens the visitor's email app with the message filled in. To send directly from the page, create a form at a service such as Formspree and paste its address into `formEndpoint` in `lib/site.ts`.

## Deploy

**GitHub Pages.** `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

**Vercel.** Import the repository and press Deploy. With a custom domain, set `NEXT_PUBLIC_SITE_URL` to it.
