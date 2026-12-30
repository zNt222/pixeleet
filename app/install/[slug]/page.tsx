import type { Metadata, Viewport } from "next";
import { InstallPage } from "@/components/install";
import { games } from "@/lib/games";
import { asset, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => games.filter((game) => game.embed).map(({ slug }) => ({ slug }));
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "light", viewportFit: "cover" };

/** Each game has a page with its own name, icon and manifest, so it can become an app of its own. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = games.find((item) => item.slug === slug)!;
  return {
    title: { absolute: game.title },
    manifest: asset(`/install/${slug}/app.webmanifest`),
    appleWebApp: { capable: true, title: game.title, statusBarStyle: "black-translucent" },
    icons: { icon: asset(`/icons/${slug}-192.png`), apple: asset(`/icons/${slug}-192.png`) },
    alternates: { canonical: `${siteUrl}/games/` },
    robots: { index: false },
  };
}

export default async function Page({ params }: Props) {
  return <InstallPage slug={(await params).slug} />;
}
