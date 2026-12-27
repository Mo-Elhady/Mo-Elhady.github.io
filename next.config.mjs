/** @type {import('next').NextConfig} */
// When the site is served from a sub-path (GitHub Pages project sites live at
// https://<user>.github.io/<repo>/), set NEXT_PUBLIC_BASE_PATH to that sub-path.
// On a root domain, leave it unset and everything resolves from "/".
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  // Fully static export: every page is pre-rendered to HTML at build time.
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: "https", hostname: "cdn.jsdelivr.net" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
