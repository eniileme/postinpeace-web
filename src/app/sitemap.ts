import type { MetadataRoute } from "next";
import { getSitemapEntries } from "@/content";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return getSitemapEntries().map((entry) => ({
    url: absoluteUrl(entry.url || "/"),
    lastModified: entry.lastModified,
    changeFrequency: entry.url === "" ? "weekly" : "monthly",
    priority: entry.url === "" ? 1 : 0.7,
  }));
}
