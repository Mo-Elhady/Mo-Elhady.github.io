import type { MetadataRoute } from "next";
import { BASE_PATH } from "@/lib/asset";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://mo-elhady.github.io${BASE_PATH}`;
  return [
    {
      url: `${base}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/#projects`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
