import type { MetadataRoute } from "next";
import { site, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** What Android uses when someone adds the site to the home screen. iPhones use apple-icon.png. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "pixeleet",
    start_url: `${siteUrl}/`,
    display: "browser",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [192, 512].map((size) => ({ src: `${siteUrl}/icon-${size}.png`, sizes: `${size}x${size}`, type: "image/png" })),
  };
}
