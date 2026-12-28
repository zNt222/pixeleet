import type { NextConfig } from "next";

/**
 * The whole site is static, so it exports to plain files in /out.
 * That output runs on GitHub Pages, Vercel, Netlify or any web server.
 *
 * NEXT_PUBLIC_BASE_PATH is only needed when the site lives in a subfolder,
 * e.g. username.github.io/my-repo. The GitHub workflow sets it for you.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
