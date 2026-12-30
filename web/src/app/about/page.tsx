import type { Metadata } from 'next';
import { ProsePage } from '@/components/prose-page';
import { about } from '@/lib/pages';
import { pageMetadata } from '@/lib/metadata';

export { viewport } from '../site-viewport';

export const metadata: Metadata = pageMetadata('/about', about.title, about.description);

export default function Page() {
  return <ProsePage title={about.title} lead={about.lead} sections={about.sections} />;
}
