"use client";

import Link from "next/link";
import { Follow } from "@/components/follow";
import { Poster } from "@/components/poster";
import { Index, Window } from "@/components/window";
import { useLang, useWords } from "@/lib/i18n";
import { formatDate, type Lang } from "@/lib/lang";
import type { PostSummary } from "@/lib/posts";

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
  const { home } = useWords();
  const lead = posts.find((post) => post.featured) ?? posts[0];
  const others = posts.filter((post) => post !== lead);

  return (
    <Window
      icon="folder"
      label="C:\Society\Home"
      status={`${home.count}: ${posts.length}`}
      picture="folder"
      title={home.title}
      intro={home.intro}
      index={<ArticleIndex posts={posts} />}
      indexOnPhone={false}
    >
      <Link href={`/blog/${lead.slug}/`} className="group block shrink-0 border-b border-black focus-visible:-outline-offset-4 focus-visible:outline-black">
        <Poster post={lead} className="aspect-[4/3] border-b border-black sm:aspect-[21/10]" />
        <span className="block px-4 pt-5 pb-7 md:px-8 md:pt-6 md:pb-8">
          <Details post={lead} />
          <h2 className="display mt-2 [--size:clamp(3rem,13vw,3.75rem)] md:[--size:5rem]">
            <span className="group-hover:bg-signal">{textOf(lead, lang).title}</span>
          </h2>
          <span className="mt-3 block max-w-[36rem] text-[1.25rem] leading-snug text-pretty">{textOf(lead, lang).excerpt}</span>
        </span>
      </Link>

      {/* One-pixel gaps over black make the lines between the tiles. */}
      <ul aria-label={home.recent} className="grid shrink-0 gap-px border-b border-black bg-black sm:grid-cols-2">
        {others.map((post) => (
          <li key={post.slug} className="bg-white">
            <Link href={`/blog/${post.slug}/`} className="group block h-full focus-visible:-outline-offset-4 focus-visible:outline-black">
              <Poster post={post} className="aspect-[2/1] border-b border-black" />
              <span className="block px-4 pt-4 pb-7 md:px-6 md:pt-5 md:pb-8">
                <Details post={post} />
                <h2 className="display mt-1.5 [--size:2.375rem]">
                  <span className="group-hover:bg-signal">{textOf(post, lang).title}</span>
                </h2>
                <span className="mt-2.5 block leading-snug text-pretty">{textOf(post, lang).excerpt}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Follow className="px-4 py-7 md:px-8" />
    </Window>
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
