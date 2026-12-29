import type { Metadata } from "next";
import { PlainGuide } from "@/components/plain";
import { guides } from "@/lib/guides";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug)!;
  return { title: `${guide.system}: ${guide.emulator}`, alternates: { canonical: `${siteUrl}/guides/${slug}/` } };
}

export default async function Page({ params }: Props) {
  return <PlainGuide slug={(await params).slug} />;
}
