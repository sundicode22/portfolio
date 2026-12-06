import type { MetadataRoute } from "next"
import { getSiteUrl } from "@/lib/site-config"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl()
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-06T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ]
}
