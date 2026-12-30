import type { Metadata } from 'next';
import { source } from '@/lib/source';
import { DocsView, docsMetadata } from '@/site/docs';

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => source.getPages('en').map((p) => ({ slug: p.slugs }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return docsMetadata('en', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <DocsView lang="en" slug={(await params).slug} />;
}
