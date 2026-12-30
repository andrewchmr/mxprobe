// The frame of /terms and /privacy.
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export function LegalPage({ children }: { children: ReactNode }) {
  return (
    <main data-surface="site" className="mx-auto w-full max-w-5xl px-6">
      <SiteHeader />
      <article className="site-prose site-prose-neutral max-w-none py-10 site-prose-headings:tracking-tight">
        {children}
      </article>
      <SiteFooter />
    </main>
  );
}
