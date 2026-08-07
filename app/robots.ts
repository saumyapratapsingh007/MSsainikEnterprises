import type { MetadataRoute } from "next";
import { getContent } from "@/content";

export default function robots(): MetadataRoute.Robots {
  const robotsContent = getContent().seo.robots;
  return { rules: { userAgent: "*", allow: robotsContent.allowIndexing ? "/" : undefined, disallow: robotsContent.allowIndexing ? undefined : "/" }, sitemap: "/sitemap.xml" };
}
