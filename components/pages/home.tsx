"use client";

import Link from "next/link";
import { Icon } from "@/components/icon";
import { Window } from "@/components/window";
import { useLang, useWords } from "@/lib/i18n";
import { formatDate } from "@/lib/lang";
import type { PostSummary } from "@/lib/posts";
import { asset } from "@/lib/site";

export function Home({ posts }: { posts: PostSummary[] }) {
  const lang = useLang();
  const { home } = useWords();
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const recent = posts.filter((post) => post !== featured);
  const text = (post: PostSummary) => post.text[lang] ?? post.text.en;

  return (
    <Window icon="folder" label="C:\Society\Home" status={`${home.count}: ${posts.length}`}>
      <h1 className="text-[clamp(1.875rem,5vw,3rem)] leading-tight font-normal tracking-[-0.055em]">{home.title}</h1>
      <p className="mt-3 max-w-[36rem] text-[1.125rem] leading-relaxed text-pretty">{home.intro}</p>

      <article className="group relative mt-9 grid items-center gap-7 md:grid-cols-2 md:gap-10">
        {featured.cover && (
          <div className="aspect-[16/10] overflow-hidden border border-lit group-hover:border-hot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(featured.cover)} alt={featured.coverAlt} className="size-full object-cover object-[50%_20%]" />
          </div>
        )}
        <div>
          <h2 className="text-[clamp(1.375rem,3vw,1.75rem)] leading-snug font-normal tracking-[-0.045em]">
            <Link href={`/blog/${featured.slug}/`} className="group-hover:bg-title group-hover:text-white after:absolute after:inset-0">
              {text(featured).title}
            </Link>
          </h2>
          <p className="mt-3 text-pretty">{text(featured).excerpt}</p>
          <p className="mt-4 text-[0.9375rem] text-faint">
            <time dateTime={featured.date}>{formatDate(featured.date, lang)}</time>
          </p>
        </div>
      </article>

      <section aria-labelledby="recent" className="mt-12">
        <h2 id="recent" className="text-[1rem] font-medium">
          {home.recent}
        </h2>
        <ul className="mt-4 border-t border-line">
          {recent.map((post) => (
            <li key={post.slug} className="border-b border-line">
              <Link
                href={`/blog/${post.slug}/`}
                className="group grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 px-2 py-5 hover:bg-title focus-visible:-outline-offset-2 sm:px-3 md:grid-cols-[1.75rem_minmax(0,1fr)_8rem]"
              >
                <Icon name="note" className="size-7 text-lit group-hover:text-white" />
                <span>
                  <span className="block font-mono text-[1.0625rem] leading-snug text-ink group-hover:text-white">{text(post).title}</span>
                  <span className="mt-1 block text-pretty group-hover:text-white">{text(post).excerpt}</span>
                </span>
                <time
                  dateTime={post.date}
                  className="text-[0.9375rem] text-faint group-hover:text-white max-md:col-start-2 max-md:mt-2 md:text-right"
                >
                  {formatDate(post.date, lang)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Window>
  );
}
