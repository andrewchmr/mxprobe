import type { Metadata } from 'next';
import { ProsePage } from '@/components/prose-page';
import { pricing } from '@/lib/pricing';
import { pageMetadata } from '@/lib/metadata';

export { viewport } from '../site-viewport';

export const metadata: Metadata = pageMetadata('/pricing', pricing.title, pricing.description);

export default function Page() {
  return <ProsePage title={pricing.title} lead={pricing.lead} sections={pricing.sections} />;
}
