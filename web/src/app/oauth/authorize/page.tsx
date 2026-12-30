import type { Metadata } from 'next';
import { Consent } from './consent';

export { viewport } from '../../site-viewport';

export const metadata: Metadata = {
  title: 'Connect an app',
  description: 'Allow or refuse the access of an app to your MX Probe account.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main
      data-surface="site"
      className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-16"
    >
      <Consent />
      <noscript>
        <p className="text-sm">This page needs JavaScript.</p>
      </noscript>
    </main>
  );
}
