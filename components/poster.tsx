import type { PostSummary } from "@/lib/posts";
import { asset } from "@/lib/site";

const turns: Record<string, number> = { "↑": 0, "→": 90, "↓": 180, "←": 270 };

/** The picture of an article: its cover, or a few characters as large as they fit. */
export function Poster({ post, className = "" }: { post: Pick<PostSummary, "cover" | "coverAlt" | "poster">; className?: string }) {
  if (post.cover)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(post.cover)} alt={post.coverAlt} className={`block w-full object-cover object-[50%_5%] ${className}`} />;
  if (!post.poster) return null;

  const { text, background, color } = post.poster;
  const letters = [...text];
  const width = letters.reduce((sum, letter) => sum + (letter in turns ? 0.66 : 0.46), 0);
  return (
    <div aria-hidden style={{ background, color }} className={`grid w-full place-items-center overflow-hidden [container-type:size] ${className}`}>
      <span
        className="flex items-center leading-none font-[850] whitespace-pre"
        style={{ fontFamily: "var(--font-display)", fontSize: `min(92cqh, ${(90 / width).toFixed(1)}cqw)` }}
      >
        {letters.map((letter, index) =>
          letter in turns ? (
            <svg key={index} viewBox="0 0 20 20" fill="currentColor" className="mx-[.03em] size-[.6em]" style={{ rotate: `${turns[letter]}deg` }}>
              <path d="M10 1 19 11h-5.500v8h-7v-8H1z" />
            </svg>
          ) : (
            <span key={index}>{letter}</span>
          ),
        )}
      </span>
    </div>
  );
}
