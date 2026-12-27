import type { MetadataRoute } from "next";
import { BASE_PATH } from "@/lib/asset";

export default function robots(): MetadataRoute.Robots {
  const base = `https://mo-elhady.github.io${BASE_PATH}`;
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${base}/sitemap.xml`,
  };
}
