import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/art";
import { PageTitle } from "@/components/page-title";
import { games } from "@/lib/games";
import { formatDate, getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Home",
  description: "Notes from the society on making small games, pixel art and design.",
};

export default function HomePage() {
  const posts = getPosts();
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const recent = posts.filter((post) => post !== featured);

  return (
    <div className="shell">
      <PageTitle title="Field notes">
        What we learn while making small games: drawing with few pixels, cutting good ideas, and knowing when a thing is
        finished.
      </PageTitle>

      <article className="group relative grid gap-8 lg:grid-cols-12 lg:items-end">
        {featured.cover && (
          <Art
            src={featured.cover}
            alt={featured.coverAlt ?? ""}
            eager
            className="transition-colors duration-150 group-hover:border-faint lg:col-span-7"
          />
        )}
        <div className="lg:col-span-5 lg:pl-4">
          <h2 className="font-mono text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.2] font-medium tracking-[-0.04em]">
            <Link href={`/blog/${featured.slug}/`} className="transition-colors group-hover:text-signal after:absolute after:inset-0">
              {featured.title}
            </Link>
          </h2>
          <p className="mt-5 text-[1.125rem] leading-relaxed text-pretty">{featured.excerpt}</p>
          <p className="mt-6 text-[0.9375rem] text-faint">
            <time dateTime={featured.date}>{formatDate(featured.date)}</time>, {featured.minutes} min read
          </p>
        </div>
      </article>

      <section aria-labelledby="recent" className="mt-24 lg:mt-32">
        <h2 id="recent" className="font-mono text-[1.0625rem] font-medium">
          Recent
        </h2>
        <ul className="mt-6 border-t border-line">
          {recent.map((post) => (
            <li
              key={post.slug}
              className="group relative grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-12 lg:py-10"
            >
              <div className="text-[0.9375rem] text-faint md:col-span-3 md:pt-1">
                <time dateTime={post.date} className="md:block">
                  {formatDate(post.date)}
                </time>
                <span className="md:hidden">, </span>
                <span>{post.minutes} min read</span>
              </div>
              <div className="md:col-span-7">
                <h3 className="font-mono text-[1.375rem] leading-snug font-medium tracking-[-0.03em]">
                  <Link href={`/blog/${post.slug}/`} className="transition-colors group-hover:text-signal after:absolute after:inset-0">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-[38rem] text-pretty">{post.excerpt}</p>
              </div>
              <p className="text-[0.9375rem] text-soft md:col-span-2 md:pt-1 md:text-right">{post.topic}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="play" className="mt-24 lg:mt-32">
        <div className="flex items-baseline justify-between gap-6">
          <h2 id="play" className="font-mono text-[1.0625rem] font-medium">
            Something to play
          </h2>
          <Link href="/games/" className="link">
            All games
          </Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {games.map((game) => (
            <li key={game.slug}>
              <Link href="/games/" className="group block">
                <Art src={game.cover} alt="" className="transition-colors duration-150 group-hover:border-faint" />
                <span className="mt-3 block font-mono text-[0.9375rem] text-ink transition-colors group-hover:text-signal">
                  {game.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
