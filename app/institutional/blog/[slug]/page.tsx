import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlainPost } from "@/components/plain";
import { getPosts, getSummaries } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((item) => item.slug === slug);
  if (!post) return {};
  return { title: post.text.en.title, description: post.text.en.excerpt, alternates: { canonical: `${siteUrl}/blog/${slug}/` } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const all = getSummaries();
  return <PlainPost post={posts[index]} newer={all[index - 1]} older={all[index + 1]} />;
}
