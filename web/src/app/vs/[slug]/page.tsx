import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProsePage } from '@/components/prose-page';
import { comparisons } from '@/lib/compare';
import { pageMetadata } from '@/lib/metadata';

export { viewport } from '../../site-viewport';

export const dynamicParams = false;
export const generateStaticParams = () => comparisons.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = comparisons.find((x) => x.slug === slug);
  return c ? pageMetadata(`/vs/${slug}`, c.title, c.description) : {};
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params;
  const c = comparisons.find((x) => x.slug === slug);
  if (!c) notFound();
  return <ProsePage title={c.title} lead={c.lead} sections={c.sections} />;
}
