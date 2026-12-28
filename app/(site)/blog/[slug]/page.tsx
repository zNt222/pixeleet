import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/pages/article";
import { getPosts, getSummaries } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((item) => item.slug === slug);
  return post ? { title: post.text.en.title, description: post.text.en.excerpt } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  return <Article posts={getSummaries()} post={posts[index]} next={getSummaries()[(index + 1) % posts.length]} />;
}
