import type { MetadataRoute } from 'next'

const siteUrl = 'https://portfolio-fawn-three-26.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date('2026-11-03'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
