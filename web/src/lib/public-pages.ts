// Every public page that is not a docs page, in one list. The route of these pages
// (app/[[...path]]), the sitemap and /llms.txt read it; site/views.tsx has the view of each one.
import { texts, type Texts } from '@/messages';
import { SERVICE_SLUGS, comparePages } from './compare';
import type { Locale } from './i18n';
import { USE_CASE_SLUGS, casePath } from './use-cases';

export interface PublicPage {
  /** The address without a language. */
  path: string;
  title: string;
  description: string;
  changes: 'hourly' | 'weekly' | 'monthly' | 'yearly';
  priority: number;
}

type Words = { title: string; description: string };

const page = (
  path: string,
  { title, description }: Words,
  priority: number,
  changes: PublicPage['changes'] = 'monthly',
): PublicPage => ({ path, title, description, changes, priority });

function list(lang: Locale, t: Texts): PublicPage[] {
  const c = comparePages(lang, t.compare);
  return [
    page('/', t.ui.meta, 1, 'weekly'),
    page('/pricing', t.pages.pricing, 0.8),
    page('/use-cases', t.ui.useCases, 0.8),
    ...USE_CASE_SLUGS.map((slug) => page(casePath(slug), t.useCases[slug], 0.7)),
    page('/best-email-verification-api', c.best, 0.8),
    page('/zerobounce-alternatives', c.alternatives, 0.8),
    page('/email-verification-cost-calculator', t.pages.calculator, 0.8),
    ...SERVICE_SLUGS.map((slug) => page(`/vs/${slug}`, c.versus[slug], 0.7)),
    page('/status', t.ui.status, 0.6, 'hourly'),
    page('/about', t.pages.about, 0.5),
    page('/contact', t.pages.contact, 0.5),
    page('/terms', t.legal.terms, 0.2, 'yearly'),
    page('/privacy', t.legal.privacy, 0.2, 'yearly'),
  ];
}

export const publicPages = (lang: Locale): PublicPage[] => list(lang, texts(lang));
