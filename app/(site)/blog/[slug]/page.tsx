import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Window } from "@/components/window";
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
    <Window icon="note" label={`${post.slug}.txt`} status={`${post.topic}, ${formatDate(post.date)}`}>
      <article className="mx-auto max-w-[40rem]">
        <h1 className="mb-9 text-[clamp(1.75rem,5vw,2.75rem)] leading-[1.15] font-normal tracking-[-0.055em]">
          {post.title}
        </h1>
        {/* Markdown from /content/blog, written by the site's owner. */}
        <div className="article" dangerouslySetInnerHTML={{ __html: post.html }} />
        <nav aria-label="More articles" className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line pt-6">
          <Link href="/home/" className="link">
            All articles
          </Link>
          <Link href={`/blog/${next.slug}/`} className="link">
            Next: {next.title}
          </Link>
        </nav>
      </article>
    </Window>
  );
}
