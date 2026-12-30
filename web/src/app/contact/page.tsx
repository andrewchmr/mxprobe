import type { Metadata } from 'next';
import { ProsePage } from '@/components/prose-page';
import { contact } from '@/lib/pages';
import { pageMetadata } from '@/lib/metadata';
import { FeedbackForm } from './feedback-form';

export { viewport } from '../site-viewport';

export const metadata: Metadata = pageMetadata('/contact', contact.title, contact.description);

export default function Page() {
  return (
    <ProsePage title={contact.title} lead={contact.lead} sections={contact.sections}>
      <FeedbackForm />
    </ProsePage>
  );
}
