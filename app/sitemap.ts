import type { MetadataRoute } from "next";
import { getContent } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const content = getContent().seo.sitemap;
  return content.paths.map((path) => ({ url: path, changeFrequency: content.changeFrequency }));
}
