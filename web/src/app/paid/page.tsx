import type { Metadata } from 'next';
import { Paid } from './paid';

export { viewport } from '../site-viewport';

export const metadata: Metadata = {
  title: 'Payment received',
  description: 'The payment for your credits went through.',
  robots: { index: false, follow: false },
};

// Stripe sends the person here after a payment.
export default function Page() {
  return (
    <main data-surface="site" className="mx-auto w-full max-w-3xl px-6 py-12">
      <Paid />
    </main>
  );
}
