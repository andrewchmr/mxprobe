import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProseSections } from '@/components/prose-page';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { pageMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';
import { USE_CASE_SLUGS, useCaseWords, useCases } from '@/lib/use-cases';
import { Buttons, Card, Closing, casePath } from '../parts';

export { viewport } from '../../site-viewport';

export const dynamicParams = false;
export const generateStaticParams = () => USE_CASE_SLUGS.map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = useCases[slug];
  return c ? pageMetadata(casePath(slug), c.title, c.description) : {};
}

export default async function UseCasePage({ params }: Props) {
  const { slug } = await params;
  const c = useCases[slug];
  if (!c) notFound();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Use cases', item: `${SITE}/use-cases` },
      { '@type': 'ListItem', position: 2, name: c.title, item: `${SITE}${casePath(slug)}` },
    ],
  };
  return (
    <main data-surface="site" className="mx-auto w-full max-w-5xl px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <section className="py-10 sm:py-14">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-neutral-600">{c.lead}</p>
        <Buttons />
        <p className="mt-4 text-sm text-neutral-500">{useCaseWords.free}</p>
      </section>
      <div className="grid gap-10 border-t border-neutral-200 py-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <article className="site-prose site-prose-neutral max-w-none min-w-0 site-prose-headings:tracking-tight">
          <ProseSections sections={c.sections} />
        </article>
        <aside className="lg:pt-10">
          <div className="rounded-lg border border-neutral-200 p-5 lg:sticky lg:top-6">
            <h2 className="text-sm font-medium">Calls used</h2>
            <ul className="mt-3 space-y-2">
              {c.endpoints.map((e) => (
                <li key={e}>
                  <code className="text-xs break-words text-neutral-700">{e}</code>
                </li>
              ))}
            </ul>
            <Link href="/reference" className="mt-4 inline-block text-sm underline">
              Full API reference
            </Link>
          </div>
        </aside>
      </div>
      <section className="border-t border-neutral-200 py-14">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">More use cases</h2>
          <Link href="/use-cases" className="text-sm underline">
            All use cases
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {c.related.map((r) => (
            <Card key={r} c={useCases[r]!} />
          ))}
        </ul>
      </section>
      <Closing />
      <SiteFooter />
    </main>
  );
}
