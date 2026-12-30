import type { MetadataRoute } from 'next';
import { LOCALES, localHref } from '@/lib/i18n';
import { languageLinks } from '@/lib/metadata';
import { publicPages } from '@/lib/public-pages';
import { orderedPages } from '@/lib/source';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

/** One entry for each language of a page, and each entry names all the languages. */
const entries = (
  path: string,
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'],
  priority: number,
): MetadataRoute.Sitemap =>
  LOCALES.map((l) => ({
    url: `${SITE}${localHref(l, path)}`,
    changeFrequency,
    priority,
    alternates: { languages: languageLinks(path) },
  }));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publicPages('en').flatMap((p) => entries(p.path, p.changes, p.priority)),
    // The reference is in English only.
    { url: `${SITE}/reference`, changeFrequency: 'weekly', priority: 0.8 },
    ...orderedPages('en').flatMap((p) =>
      entries(p.url, 'weekly', p.slugs.length === 0 ? 0.9 : 0.7),
    ),
  ];
}
