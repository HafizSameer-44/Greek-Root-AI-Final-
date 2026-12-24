import type { MetadataRoute } from 'next'
import { services } from '@/lib/services'
import { industriesNav, legalNav, site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly') => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  })
  return [
    entry('', 1, 'weekly'),
    entry('/services', 0.9, 'weekly'),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.9, 'monthly')),
    entry('/request-review', 0.8, 'monthly'),
    entry('/how-it-works', 0.8, 'monthly'),
    entry('/industries', 0.7, 'monthly'),
    ...industriesNav.map((i) => entry(i.href, 0.7, 'monthly')),
    entry('/about', 0.7, 'monthly'),
    entry('/team', 0.6, 'monthly'),
    entry('/security-faq', 0.6, 'monthly'),
    entry('/resources', 0.6, 'monthly'),
    entry('/resources/guides', 0.6, 'monthly'),
    entry('/resources/workflows', 0.6, 'monthly'),
    ...legalNav.map((l) => entry(l.href, 0.3, 'yearly')),
  ]
}
