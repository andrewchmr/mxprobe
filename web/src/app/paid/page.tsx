import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { EMAIL } from '@/lib/site';

export { viewport } from '../site-viewport';

export const metadata: Metadata = {
  title: 'Payment received',
  description: 'The payment for your credits went through.',
  robots: { index: false, follow: false },
};

// Stripe sends the person here after a payment from a payment link.
export default function Paid() {
  return (
    <main data-surface="site" className="mx-auto w-full max-w-5xl px-6">
      <SiteHeader />
      <article className="site-prose site-prose-neutral max-w-none py-10 site-prose-headings:tracking-tight">
        <h1>Payment received</h1>
        <p>
          The credits land on your account as soon as Stripe confirms the payment, usually within a
          few seconds. A receipt is on its way by mail.
        </p>
        <h2>Check it</h2>
        <p>
          Open the <Link href="/dashboard/billing">dashboard</Link>, run{' '}
          <code>npx mxprobe balance</code>, or call <code>GET /v1/balance</code>. An agent that
          waits for the credits can continue at once with the same key.
        </p>
        <p className="text-sm text-neutral-500">
          If the balance has not moved in five minutes, reply to the receipt or write to{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with the payment time.
        </p>
      </article>
      <SiteFooter />
    </main>
  );
}
