import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { Window } from "@/components/window";
import { formatDate, getPosts } from "@/lib/posts";
import { asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "Home",
  description: "Stories, tips and old tricks from people who have been playing since the early nineties.",
};

export default function HomePage() {
  const posts = getPosts();
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const recent = posts.filter((post) => post !== featured);

  return (
    <Window icon="folder" label="C:\Society\Home" status={`${posts.length} articles`}>
      <h1 className="text-[clamp(1.875rem,5vw,3rem)] leading-tight font-normal tracking-[-0.055em]">What we know</h1>
      <p className="mt-4 max-w-[36rem] text-[1.125rem] leading-relaxed text-pretty">
        Stories, tips and old tricks, written down so they don&apos;t get lost.
      </p>

      <article className="group relative mt-12 grid items-center gap-7 md:grid-cols-2 md:gap-10">
        {featured.cover && (
          <div className="aspect-[16/10] overflow-hidden border border-lit group-hover:border-hot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(featured.cover)} alt={featured.coverAlt} className="size-full object-cover object-[50%_20%]" />
          </div>
        )}
        <div>
          <h2 className="text-[clamp(1.375rem,3vw,1.75rem)] leading-snug font-normal tracking-[-0.045em]">
            <Link href={`/blog/${featured.slug}/`} className="group-hover:bg-title group-hover:text-white after:absolute after:inset-0">
              {featured.title}
            </Link>
          </h2>
          <p className="mt-3 text-pretty">{featured.excerpt}</p>
          <p className="mt-4 text-[0.9375rem] text-faint">
            <time dateTime={featured.date}>{formatDate(featured.date)}</time>
          </p>
        </div>
      </article>

      <section aria-labelledby="recent" className="mt-14">
        <h2 id="recent" className="text-[1rem] font-medium">
          Recent articles
        </h2>
        <ul className="mt-4 border-t border-line">
          {recent.map((post) => (
            <li key={post.slug} className="border-b border-line">
              <Link
                href={`/blog/${post.slug}/`}
                className="group grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 px-2 py-5 hover:bg-title sm:px-3 md:grid-cols-[1.75rem_minmax(0,1fr)_7.5rem]"
              >
                <Icon name="note" className="size-7 text-lit group-hover:text-white" />
                <span>
                  <span className="block font-mono text-[1.0625rem] leading-snug text-ink group-hover:text-white">{post.title}</span>
                  <span className="mt-1 block text-pretty group-hover:text-white">{post.excerpt}</span>
                </span>
                <time
                  dateTime={post.date}
                  className="text-[0.9375rem] text-faint group-hover:text-white max-md:col-start-2 max-md:mt-2 md:text-right"
                >
                  {formatDate(post.date)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Window>
  );
}
