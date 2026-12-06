import type { MetadataRoute } from "next"
import { readPortfolio } from "@/lib/portfolio-store"
import { getSiteUrl } from "@/lib/site-config"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl()
  const data = await readPortfolio()
  const lastModified = data.updatedAt ? new Date(data.updatedAt) : new Date()

  const images = [
    `${baseUrl}/opengraph-image`,
    data.profile.avatarUrl
      ? data.profile.avatarUrl.startsWith("http")
        ? data.profile.avatarUrl
        : `${baseUrl}${data.profile.avatarUrl}`
      : null,
  ].filter(Boolean) as string[]

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images,
    },
  ]
}
