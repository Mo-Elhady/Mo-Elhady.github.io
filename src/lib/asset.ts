/**
 * Resolve a public-folder path against the site's base path.
 * GitHub Pages project sites are served from /<repo>/, so "/images/x.png"
 * has to become "/<repo>/images/x.png" there and stay "/images/x.png" on a
 * root domain. NEXT_PUBLIC_BASE_PATH is inlined at build time.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string): string {
  if (!path) return path;
  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
