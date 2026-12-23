import type { MetadataRoute } from 'next';
import { BASE_PATH, SITEMAP_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: `${BASE_PATH}/`,
    },
    sitemap: SITEMAP_URL,
  };
}
