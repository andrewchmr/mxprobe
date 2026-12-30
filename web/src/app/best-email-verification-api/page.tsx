import type { Metadata } from 'next';
import { ProsePage } from '@/components/prose-page';
import { best } from '@/lib/compare';
import { pageMetadata } from '@/lib/metadata';

export { viewport } from '../site-viewport';

export const metadata: Metadata = pageMetadata(
  '/best-email-verification-api',
  best.title,
  best.description,
);

export default function Page() {
  return <ProsePage title={best.title} lead={best.lead} sections={best.sections} />;
}
