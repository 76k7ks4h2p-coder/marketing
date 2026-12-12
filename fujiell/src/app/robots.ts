import type { MetadataRoute } from 'next'

import { ALLOW_INDEXING, SITE_URL } from '@/content/site'

/** 本番（NEXT_PUBLIC_ALLOW_INDEXING=true）のときだけ検索エンジンに公開する */
export default function robots(): MetadataRoute.Robots {
  if (!ALLOW_INDEXING) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
