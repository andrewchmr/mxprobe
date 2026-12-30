import type { Metadata } from 'next';
import { CostCalculator } from '@/components/cost-calculator';
import { ProseSections, paragraph } from '@/components/prose-page';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { calculator } from '@/lib/calculator';
import { pageMetadata } from '@/lib/metadata';

export { viewport } from '../site-viewport';

export const metadata: Metadata = pageMetadata(
  '/email-verification-cost-calculator',
  calculator.title,
  calculator.description,
);

export default function CalculatorPage() {
  return (
    <main data-surface="site" className="mx-auto w-full max-w-5xl px-6">
      <SiteHeader />
      <article className="site-prose site-prose-neutral max-w-none py-10 site-prose-headings:tracking-tight">
        <h1>{calculator.title}</h1>
        <div className="text-sm text-neutral-500">{paragraph(calculator.lead, 0)}</div>
        <CostCalculator />
        <ProseSections sections={calculator.sections} />
      </article>
      <SiteFooter />
    </main>
  );
}
