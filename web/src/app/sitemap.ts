import type { MetadataRoute } from 'next';
import { publicPages } from '@/lib/public-pages';
import { orderedPages } from '@/lib/source';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE}/reference`, changeFrequency: 'weekly', priority: 0.8 },
    ...publicPages.map((p) => ({
      url: `${SITE}${p.path}`,
      changeFrequency: p.changes,
      priority: p.priority,
    })),
    ...orderedPages().map((p) => ({
      url: `${SITE}${p.url}`,
      changeFrequency: 'weekly' as const,
      priority: p.slugs.length === 0 ? 0.9 : 0.7,
    })),
  ];
}
