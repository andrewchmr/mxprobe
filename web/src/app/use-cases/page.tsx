import type { Metadata } from 'next';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { pageMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';
import { USE_CASE_SLUGS, useCaseWords, useCases } from '@/lib/use-cases';
import { Card, Closing, casePath } from './parts';

export { viewport } from '../site-viewport';

export const metadata: Metadata = pageMetadata(
  '/use-cases',
  useCaseWords.title,
  useCaseWords.description,
);

export default function UseCasesPage() {
  const url = `${SITE}/use-cases`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#webpage`,
    url,
    name: useCaseWords.title,
    description: useCaseWords.description,
    isPartOf: { '@id': `${SITE}/#site` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: USE_CASE_SLUGS.map((slug, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE}${casePath(slug)}`,
        name: useCases[slug]!.title,
      })),
    },
  };
  return (
    <main data-surface="site" className="mx-auto w-full max-w-5xl px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <section className="py-12 sm:py-16">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{useCaseWords.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-neutral-600">{useCaseWords.lead}</p>
      </section>
      <ul className="grid gap-4 pb-14 sm:grid-cols-2">
        {USE_CASE_SLUGS.map((slug) => (
          <Card key={slug} c={useCases[slug]!} />
        ))}
      </ul>
      <Closing />
      <SiteFooter />
    </main>
  );
}
