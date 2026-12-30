import type { Metadata } from 'next';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { pageMetadata } from '@/lib/metadata';
import { EMAIL } from '@/lib/site';
import { StatusView } from './status-view';

export { viewport } from '../site-viewport';

export const metadata: Metadata = pageMetadata(
  '/status',
  'Status',
  'Live state of the MX Probe API and of the mailbox probe, checked each hour, with 90 days of history.',
);

export default function StatusPage() {
  return (
    <main data-surface="site" className="mx-auto w-full max-w-5xl px-6">
      <SiteHeader />
      <StatusView />

      <section className="mt-12 border-t border-neutral-200 pt-10">
        <h2 className="text-xl font-semibold tracking-tight">What we promise</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-neutral-700">
          <li>
            The numbers on this page are what the check saw. A failed check is counted as a failure.
          </li>
          <li>A request that fails costs nothing.</li>
          <li>
            A check whose mail server could not be reached gives <code>hold</code>, and its credit
            is refunded in the same answer.
          </li>
          <li>
            There is no signed uptime guarantee. If you need one, write to{' '}
            <a href={`mailto:${EMAIL}`} className="underline">
              {EMAIL}
            </a>
            .
          </li>
        </ul>
      </section>

      <section className="mt-12 border-t border-neutral-200 pt-10 pb-16">
        <h2 className="text-xl font-semibold tracking-tight">Incidents</h2>
        <p className="mt-3 text-sm text-neutral-500">None recorded.</p>
      </section>
      <SiteFooter />
    </main>
  );
}
