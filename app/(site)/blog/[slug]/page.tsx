import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/art";
import { formatDate, getPosts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((item) => item.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const post = posts[index];
  const next = posts[(index + 1) % posts.length];

  return (
    <article className="shell">
      <header className="pt-16 pb-12 lg:pt-28 lg:pb-16">
        <h1 className="max-w-[56rem] font-mono text-[clamp(2rem,5.4vw,3.75rem)] leading-[1.1] font-medium tracking-[-0.055em]">
          {post.title}
        </h1>
        <p className="mt-8 text-faint">
          {post.topic}. <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.minutes} min read
        </p>
      </header>

      {post.cover && <Art src={post.cover} alt={post.coverAlt ?? ""} ratio="16 / 8" eager className="mb-14 lg:mb-20" />}

      <div className="grid lg:grid-cols-12">
        {/* Markdown from /content/posts, written by the site's owner. */}
        <div
          className={`article max-w-[40rem] lg:col-span-8 lg:col-start-4 ${post.cover ? "" : "border-t border-line pt-12"}`}
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </div>

      <nav aria-label="More articles" className="mt-24 grid border-t border-line pt-10 lg:grid-cols-12">
        <div className="max-w-[40rem] lg:col-span-8 lg:col-start-4">
          <p className="text-[0.9375rem] text-faint">Read next</p>
          <Link
            href={`/blog/${next.slug}/`}
            className="mt-2 block font-mono text-[1.375rem] leading-snug tracking-[-0.03em] text-ink transition-colors hover:text-signal"
          >
            {next.title}
          </Link>
        </div>
      </nav>
    </article>
  );
}
