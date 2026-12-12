import type { MetadataRoute } from 'next'

import { NEWS } from '@/content/news'
import { SITE_URL } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '/',
    '/company/',
    '/brand/',
    '/facility/',
    '/character/',
    '/recruit/',
    '/news/',
    '/contact/',
    '/privacy/',
  ]
  return [
    ...pages.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.7,
    })),
    ...NEWS.map((post) => ({
      url: `${SITE_URL}/news/${post.slug}/`,
      lastModified: post.date,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  ]
}
