// The footer of every public page: each page of the site in one place, the live status line and
// the notice.
import Link from 'next/link';
import { FooterStatus } from '@/components/footer-status';
import { comparisons } from '@/lib/compare';
import { orderedPages } from '@/lib/source';
import { GITHUB } from '@/lib/site';
import { USE_CASE_SLUGS, useCases } from '@/lib/use-cases';

interface Item {
  href: string;
  label: string;
  /** A file or another site, not a page of this one. */
  file?: boolean;
}

/** The first cards of /use-cases; the last link of the column goes to all of them. */
const FOOTER_USE_CASES = 4;

function columns(): { title: string; items: Item[] }[] {
  return [
    {
      title: 'Product',
      items: [
        { href: '/', label: 'Home' },
        { href: '/pricing', label: 'Pricing' },
        { href: '/reference', label: 'API reference' },
        { href: '/status', label: 'Status' },
        { href: '/dashboard', label: 'Dashboard' },
      ],
    },
    {
      title: 'Use cases',
      items: [
        ...USE_CASE_SLUGS.slice(0, FOOTER_USE_CASES).map((slug) => ({
          href: `/use-cases/${slug}`,
          label: useCases[slug]!.title,
        })),
        { href: '/use-cases', label: 'All use cases\u00a0→' },
      ],
    },
    {
      title: 'Docs',
      items: orderedPages().map((p) => ({ href: p.url, label: p.data.title ?? p.url })),
    },
    {
      title: 'Compare',
      items: [
        { href: '/best-email-verification-api', label: 'Best verification APIs 2026' },
        { href: '/zerobounce-alternatives', label: 'ZeroBounce alternatives' },
        { href: '/email-verification-cost-calculator', label: 'Cost calculator' },
        ...comparisons.map((c) => ({ href: `/vs/${c.slug}`, label: c.short })),
      ],
    },
    {
      title: 'Company',
      items: [
        { href: '/about', label: 'About' },
        { href: '/contact', label: 'Contact' },
        { href: '/terms', label: 'Terms' },
        { href: '/privacy', label: 'Privacy' },
        { href: GITHUB, label: 'GitHub', file: true },
        { href: '/openapi.json', label: 'openapi.json', file: true },
        { href: '/llms.txt', label: 'llms.txt', file: true },
      ],
    },
  ];
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10 text-sm text-muted-foreground">
      <nav
        aria-label="Site"
        className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5"
      >
        {columns().map((col) => (
          <div key={col.title}>
            <h2 className="font-medium text-foreground">{col.title}</h2>
            <ul className="mt-3 space-y-2">
              {col.items.map((it) => (
                <li key={it.href}>
                  {it.file ? (
                    <a href={it.href} className="hover:text-foreground">
                      {it.label}
                    </a>
                  ) : (
                    <Link href={it.href} className="hover:text-foreground">
                      {it.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="mt-10 border-t border-border pt-6">
        <div className="flex min-h-5 flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <FooterStatus />
        </div>
        <div className="mt-4 space-y-1 text-xs">
          <p>
            The probe never sends a message. Checked addresses are deleted after 24 hours. The
            engine and the command line tool are open source (MIT).
          </p>
          <p>
            Built by{' '}
            <a href="https://x.com/andrewchmr" className="hover:text-foreground">
              @andrewchmr
            </a>
            . MX Probe is not affiliated with the mail providers or the services that it is compared
            with.
          </p>
        </div>
      </div>
    </footer>
  );
}
