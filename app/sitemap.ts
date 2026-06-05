import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://almehdistore.com'
  const routes = [
    { path: '', priority: 1.0, freq: 'daily' as const },
    { path: '/products', priority: 0.9, freq: 'daily' as const },
    { path: '/contact', priority: 0.8, freq: 'monthly' as const },
    { path: '/cart', priority: 0.6, freq: 'weekly' as const },
    { path: '/checkout', priority: 0.6, freq: 'weekly' as const },
    { path: '/policies/shipping', priority: 0.5, freq: 'monthly' as const },
    { path: '/policies/returns', priority: 0.5, freq: 'monthly' as const },
    { path: '/policies/privacy', priority: 0.4, freq: 'monthly' as const },
    { path: '/policies/terms', priority: 0.4, freq: 'monthly' as const },
  ]

  return routes.map(({ path, priority, freq }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: freq,
    priority,
  }))
}
