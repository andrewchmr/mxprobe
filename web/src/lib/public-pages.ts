// Every public page that is not a docs page, in one list: the sitemap and /llms.txt read it.
import { alternatives, best, comparisons } from './compare';
import { calculator } from './calculator';
import { about, contact } from './pages';
import { pricing } from './pricing';
import { USE_CASE_SLUGS, useCaseWords, useCases } from './use-cases';

export interface PublicPage {
  path: string;
  title: string;
  description: string;
  changes: 'hourly' | 'weekly' | 'monthly' | 'yearly';
  priority: number;
}

const page = (
  path: string,
  t: { title: string; description: string },
  priority: number,
  changes: PublicPage['changes'] = 'monthly',
): PublicPage => ({ path, title: t.title, description: t.description, changes, priority });

export const publicPages: PublicPage[] = [
  page('/pricing', pricing, 0.8),
  page('/use-cases', useCaseWords, 0.8),
  ...USE_CASE_SLUGS.map((slug) => page(`/use-cases/${slug}`, useCases[slug]!, 0.7)),
  page('/best-email-verification-api', best, 0.8),
  page('/zerobounce-alternatives', alternatives, 0.8),
  page('/email-verification-cost-calculator', calculator, 0.8),
  ...comparisons.map((c) => page(`/vs/${c.slug}`, c, 0.7)),
  page(
    '/status',
    { title: 'Status', description: 'Live state of the API and the mailbox probe, 90 days.' },
    0.6,
    'hourly',
  ),
  page('/about', about, 0.5),
  page('/contact', contact, 0.5),
  page(
    '/terms',
    { title: 'Terms of service', description: 'The terms for using the API and the site.' },
    0.2,
    'yearly',
  ),
  page(
    '/privacy',
    { title: 'Privacy policy', description: 'What is stored, why, and for how long.' },
    0.2,
    'yearly',
  ),
];
