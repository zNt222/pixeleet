"use client";

import Link from "next/link";
import { Window } from "@/components/window";
import { useLang, useWords } from "@/lib/i18n";
import { formatDate } from "@/lib/lang";
import type { Post, PostSummary } from "@/lib/posts";

export function Article({ post, next }: { post: Post; next: PostSummary }) {
  const lang = useLang();
  const words = useWords().post;
  const text = post.text[lang] ?? post.text.en;

  return (
    <Window icon="note" label={`${post.slug}.txt`} status={`${text.topic}, ${formatDate(post.date, lang)}`}>
      <article className="mx-auto max-w-[40rem]">
        <h1 className="mb-8 text-[clamp(1.75rem,5vw,2.75rem)] leading-[1.15] font-normal tracking-[-0.055em]">{text.title}</h1>
        {/* Markdown from /content/blog, written by the site's owner. */}
        <div className="article" dangerouslySetInnerHTML={{ __html: text.html }} />
        <nav aria-label={words.all} className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line pt-6">
          <Link href="/home/" className="link">
            {words.all}
          </Link>
          <Link href={`/blog/${next.slug}/`} className="link">
            {words.next}: {(next.text[lang] ?? next.text.en).title}
          </Link>
        </nav>
      </article>
    </Window>
  );
}
