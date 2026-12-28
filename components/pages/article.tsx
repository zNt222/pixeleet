"use client";

import Link from "next/link";
import { ArticleIndex, Details, textOf } from "@/components/pages/home";
import { Poster } from "@/components/poster";
import { Window } from "@/components/window";
import { useLang, useWords } from "@/lib/i18n";
import { formatDate } from "@/lib/lang";
import type { Post, PostSummary } from "@/lib/posts";

export function Article({ post, posts, next }: { post: Post; posts: PostSummary[]; next: PostSummary }) {
  const lang = useLang();
  const words = useWords().post;
  const text = post.text[lang] ?? post.text.en;

  return (
    <Window
      icon="note"
      label={`${post.slug}.txt`}
      status={`${text.topic}, ${formatDate(post.date, lang)}`}
      picture="folder"
      title={text.title}
      long
      intro={text.excerpt}
      index={<ArticleIndex posts={posts} current={post.slug} />}
    >
      <Poster post={post} className="aspect-[2/1] shrink-0 border-y border-black md:aspect-[5/2] lg:border-t-0" />
      <article className="px-4 pt-6 pb-12 md:px-12 md:pt-9 md:pb-16">
        <Details post={post} />
        {/* Markdown from /content/blog, written by the site's owner. */}
        <div className="prose mt-4" dangerouslySetInnerHTML={{ __html: text.html }} />
      </article>

      <Link
        href={`/blog/${next.slug}/`}
        className="group mt-auto grid shrink-0 border-t border-black focus-visible:-outline-offset-4 focus-visible:outline-black sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
      >
        <Poster post={next} className="aspect-[2/1] max-sm:border-b max-sm:border-black sm:border-r sm:border-black" />
        <span className="self-center px-4 py-6 md:px-8">
          <span className="block font-bold">{words.next}</span>
          <span className="display mt-1 block [--size:2.375rem]">
            <span className="group-hover:bg-signal">{textOf(next, lang).title}</span>
          </span>
        </span>
      </Link>
    </Window>
  );
}
