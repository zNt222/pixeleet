"use client";

import Link from "next/link";
import { ColorIcon } from "@/components/color-icon";
import { Follow } from "@/components/follow";
import { Poster } from "@/components/poster";
import { Index, Window } from "@/components/window";
import { games } from "@/lib/games";
import { guides, guideWords } from "@/lib/guides";
import { useLang, useWords } from "@/lib/i18n";
import { formatDate, pick, type Lang } from "@/lib/lang";
import type { PostSummary } from "@/lib/posts";
import { asset } from "@/lib/site";

export const textOf = (post: PostSummary, lang: Lang) => post.text[lang] ?? post.text.en;

/** Every article, for the yellow panel. */
export function ArticleIndex({ posts, current }: { posts: PostSummary[]; current?: string }) {
  const lang = useLang();
  const { home } = useWords();
  return (
    <Index
      label={home.recent}
      items={posts.map((post) => ({ key: post.slug, name: textOf(post, lang).title, href: `/blog/${post.slug}/`, current: post.slug === current }))}
    />
  );
}

export function Home({ posts }: { posts: PostSummary[] }) {
  const lang = useLang();
  const { home, nav, tv, about, games: words, contact } = useWords();
  const lead = posts.find((post) => post.featured) ?? posts[0];
  const others = posts.filter((post) => post !== lead);
  const manuals = guideWords[lang];
  const rest = [
    { key: "guides", href: "/guides/", icon: "book", text: manuals.intro },
    { key: "tv", href: "/tv/", icon: "tv", text: tv.intro },
    { key: "about", href: "/about/", icon: "computer", text: about.title },
    { key: "contact", href: "/contact/", icon: "letter", text: contact.intro },
  ] as const;

  return (
    <Window
      icon="folder"
      label="C:\Society\Home"
      status={`${home.count}: ${posts.length}`}
      picture="folder"
      title={nav.home}
      intro={
        <>
          <span className="block text-[1rem] font-bold">thepixeleetsociety</span>
          <span className="mt-3 block">{home.intro}</span>
        </>
      }
      index={
        <Index
          label={nav.home}
          items={[
            { key: "games", name: nav.games, note: `${games.length}`, href: "/games/" },
            { key: "guides", name: nav.guides, note: `${guides.length}`, href: "/guides/" },
            { key: "tv", name: nav.tv, href: "/tv/" },
            { key: "about", name: nav.about, href: "/about/" },
            { key: "contact", name: nav.contact, href: "/contact/" },
          ]}
        />
      }
      indexOnPhone={false}
    >
      <Heading>{home.articles}</Heading>
      <Link
        href={`/blog/${lead.slug}/`}
        className="group grid shrink-0 grid-cols-[minmax(0,1fr)] border-b border-line focus-visible:-outline-offset-4 focus-visible:outline-black md:grid-cols-[1.15fr_1fr]"
      >
        <Poster post={lead} className="aspect-[16/9] max-md:border-b max-md:border-line md:aspect-auto md:h-72 md:border-r md:border-line" />
        <span className="block px-4 pt-4 pb-6 md:self-center md:px-7">
          <Details post={lead} />
          <h3 className="display mt-1.5 [--size:2.75rem]">
            <span className="group-hover:bg-signal">{textOf(lead, lang).title}</span>
          </h3>
          <span className="mt-2.5 block text-[1.1875rem] leading-snug text-pretty">{textOf(lead, lang).excerpt}</span>
        </span>
      </Link>
      {/* One-pixel gaps over black make the lines between the tiles. */}
      <ul className="grid shrink-0 gap-px border-b border-line bg-line sm:grid-cols-2">
        {others.map((post) => (
          <li key={post.slug} className="bg-white sm:last:odd:col-span-2">
            <Link href={`/blog/${post.slug}/`} className="group flex h-full focus-visible:-outline-offset-4 focus-visible:outline-black">
              <Poster post={post} className="w-28! shrink-0 border-r border-line" />
              <span className="block min-w-0 px-4 py-4">
                <Details post={post} />
                <h3 className="display mt-1 [--size:1.75rem]">
                  <span className="group-hover:bg-signal">{textOf(post, lang).title}</span>
                </h3>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Heading href="/games/">{nav.games}</Heading>
      {/* A shelf that scrolls sideways. A click opens the game at once. */}
      <ul className="shelf-row flex shrink-0 gap-3 overflow-x-auto border-b border-line bg-pane px-4 py-5 md:px-7">
        {games.map((game) => (
          <li key={game.slug} className="w-44 shrink-0 snap-start">
            <Link href={`/games/#play-${game.slug}`} aria-label={`${words.now}: ${game.title}`} className="group block text-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(game.cover.src)} alt="" loading="lazy" className="block aspect-[5/4] w-full border border-line object-cover group-hover:outline-4 group-hover:outline-signal" />
              <span className="mt-2 block truncate font-bold group-hover:text-signal">{game.title}</span>
              <span className="block truncate text-[1rem] leading-tight">{game.genre && pick(game.genre, lang)}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Heading>{home.rest}</Heading>
      <ul className="grid shrink-0 gap-px border-b border-line bg-line sm:grid-cols-2">
        {rest.map(({ key, href, icon, text }) => (
          <li key={key} className="bg-white">
            <Link href={href} className="group flex h-full items-start gap-4 px-4 py-4 focus-visible:-outline-offset-4 focus-visible:outline-black md:px-5">
              <ColorIcon name={icon} className="size-10" />
              <span className="min-w-0">
                <h3 className="display [--size:1.75rem]">
                  <span className="group-hover:bg-signal">{nav[key]}</span>
                </h3>
                <span className="mt-1 block text-[1.0625rem] leading-snug text-pretty">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Follow className="px-4 py-7 md:px-8" />
    </Window>
  );
}

/** The band that opens each part of the page. */
function Heading({ children, href }: { children: string; href?: string }) {
  return (
    <h2 className="display shrink-0 border-b border-line bg-signal px-4 py-2.5 [--size:2rem] md:px-7">
      {href ? (
        <Link href={href} className="underline decoration-2 underline-offset-4 hover:no-underline">
          {children}
        </Link>
      ) : (
        children
      )}
    </h2>
  );
}

/** Topic and date. */
export function Details({ post }: { post: PostSummary }) {
  const lang = useLang();
  return (
    <span className="flex gap-3 text-[1rem] leading-tight">
      <span className="font-bold">{textOf(post, lang).topic}</span>
      <time dateTime={post.date} className="text-mute">
        {formatDate(post.date, lang)}
      </time>
    </span>
  );
}
