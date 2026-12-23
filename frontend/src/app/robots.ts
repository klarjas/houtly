import type { MetadataRoute } from 'next';
import { privateRoutes, siteUrl } from '../lib/seo';

// /api stays open except for private data: search engines load the products through it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [...privateRoutes.map(route => `/${route}`), '/api/admin', '/api/me'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
