# The Pixeleet Society

A static website built with Next.js (App Router), Tailwind CSS and TypeScript. It looks like a quiet Windows 98 desktop, drawn with one-pixel lines, and its terminal answers.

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

## Games and itch.io embeds

Without `embed`, the Play button opens the game's page on itch.io. To play inside the site:

1. Make the itch.io page public. Drafts and password-protected games cannot be embedded.
2. In the game's dashboard choose **More > Distribute > Embed game**.
3. Copy only the address inside `src="..."` and add it to the game in `lib/games.ts`:

```ts
embed: {
  src: "https://itch.io/embed-upload/1234567?color=090f10",
  mode: "page",      // starts at once, or "launch" to start on a click
  ratio: "9 / 16",
},
```

## Contact form

With no setup, the form opens the visitor's email app with the message filled in. To send directly from the page, create a form at a service such as Formspree and paste its address into `formEndpoint` in `lib/site.ts`.

## Deploy

**GitHub Pages.** `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

**Vercel.** Import the repository and press Deploy. With a custom domain, set `NEXT_PUBLIC_SITE_URL` to it.
