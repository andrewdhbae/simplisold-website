import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { markets } from "@/lib/markets";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-27");

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteConfig.url}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...markets.map((market) => ({
      url: `${siteConfig.url}/markets/${market.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
