import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site'
import { services } from '@/lib/services'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return [
    { url: siteConfig.url, lastModified, changeFrequency: 'monthly', priority: 1 },
    ...services.map((service) => ({
      url: `${siteConfig.url}/servicos/${service.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
