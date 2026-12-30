import type { Metadata } from 'next';
import { ProsePage } from '@/components/prose-page';
import { alternatives } from '@/lib/compare';
import { pageMetadata } from '@/lib/metadata';

export { viewport } from '../site-viewport';

export const metadata: Metadata = pageMetadata(
  '/zerobounce-alternatives',
  alternatives.title,
  alternatives.description,
);

export default function Page() {
  return (
    <ProsePage
      title={alternatives.title}
      lead={alternatives.lead}
      sections={alternatives.sections}
    />
  );
}
