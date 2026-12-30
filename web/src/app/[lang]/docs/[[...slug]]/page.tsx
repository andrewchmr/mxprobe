// The docs in each language with a prefix: /de/docs/credits. English is app/docs.
import type { Metadata } from 'next';
import { OTHER_LOCALES, type Locale } from '@/lib/i18n';
import { source } from '@/lib/source';
import { DocsView, docsMetadata } from '@/site/docs';

type Props = { params: Promise<{ lang: string; slug?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  OTHER_LOCALES.flatMap((lang) => source.getPages(lang).map((p) => ({ lang, slug: p.slugs })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  return docsMetadata(lang as Locale, slug);
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  return <DocsView lang={lang as Locale} slug={slug} />;
}
