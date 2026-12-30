import { games } from "@/lib/games";
import { asset } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => games.filter((game) => game.embed).map(({ slug }) => ({ slug }));

/** What a phone needs to turn one game into an app: its name, its icon and how to open it. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = games.find((item) => item.slug === slug)!;
  const start = asset(`/install/${slug}/`);
  return new Response(
    JSON.stringify({
      id: start,
      name: game.title,
      short_name: game.title,
      start_url: start,
      scope: start,
      display: "fullscreen",
      display_override: ["fullscreen", "standalone"],
      orientation: game.hold ?? "any",
      background_color: "#000000",
      theme_color: "#000000",
      icons: [192, 512].flatMap((size) =>
        ["any", "maskable"].map((purpose) => ({ src: asset(`/icons/${slug}-${size}.png`), sizes: `${size}x${size}`, type: "image/png", purpose })),
      ),
    }),
    { headers: { "Content-Type": "application/manifest+json" } },
  );
}
