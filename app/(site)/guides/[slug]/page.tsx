import type { Metadata } from "next";
import { Reader } from "@/components/pages/reader";
import { guides } from "@/lib/guides";
import { en } from "@/lib/guides/en";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug)!;
  return { title: `${guide.system}: ${guide.emulator}`, description: (en.guides as Record<string, { about: string }>)[slug].about };
}

export default async function Page({ params }: Props) {
  return <Reader slug={(await params).slug} />;
}
