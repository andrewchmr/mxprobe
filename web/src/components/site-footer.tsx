// The footer of every public page: each page of the site in one place, the live status line, the
// language menu and the notice.
import Link from 'next/link';
import { FooterLang } from '@/components/footer-lang';
import { FooterStatus } from '@/components/footer-status';
import { Rich } from '@/components/rich';
import { SERVICE_SLUGS, serviceName } from '@/lib/compare';
import { fill } from '@/lib/format';
import { localHref, type Locale } from '@/lib/i18n';
import { orderedPages } from '@/lib/source';
import { GITHUB } from '@/lib/site';
import { USE_CASE_SLUGS, casePath } from '@/lib/use-cases';
import { texts } from '@/messages';

interface Item {
  href: string;
  label: string;
  /** A file or another site, not a page of this one. */
  file?: boolean;
}

/** The first cards of /use-cases; the last link of the column goes to all of them. */
const FOOTER_USE_CASES = 4;

function columns(lang: Locale): { title: string; items: Item[] }[] {
  const { ui, useCases, compare } = texts(lang);
  const w = ui.footer;
  return [
    {
      title: w.product,
      items: [
        { href: '/', label: w.home },
        { href: '/pricing', label: ui.nav.pricing },
        { href: '/reference', label: ui.nav.reference },
        { href: '/status', label: ui.nav.status },
        { href: '/dashboard', label: ui.nav.dashboard },
      ],
    },
    {
      title: w.useCases,
      items: [
        ...USE_CASE_SLUGS.slice(0, FOOTER_USE_CASES).map((slug) => ({
          href: casePath(slug),
          label: useCases[slug].title,
        })),
        { href: '/use-cases', label: `${w.allUseCases}\u00a0→` },
      ],
    },
    {
      title: w.docs,
      items: orderedPages(lang).map((p) => ({ href: p.url, label: p.data.title ?? p.url })),
    },
    {
      title: w.compare,
      items: [
        { href: '/best-email-verification-api', label: w.best },
        { href: '/zerobounce-alternatives', label: w.alternatives },
        { href: '/email-verification-cost-calculator', label: w.calculator },
        ...SERVICE_SLUGS.map((slug) => ({
          href: `/vs/${slug}`,
          label: fill(compare.versus.short, { name: serviceName(slug) }),
        })),
      ],
    },
    {
      title: w.company,
      items: [
        { href: '/about', label: w.about },
        { href: '/contact', label: w.contact },
        { href: '/terms', label: w.terms },
        { href: '/privacy', label: w.privacy },
        { href: GITHUB, label: 'GitHub', file: true },
        { href: '/openapi.json', label: 'openapi.json', file: true },
        { href: '/llms.txt', label: 'llms.txt', file: true },
      ],
    },
  ];
}

export function SiteFooter({ lang, path }: { lang: Locale; path: string }) {
  const w = texts(lang).ui.footer;
  return (
    <footer className="border-t border-border py-10 text-sm text-muted-foreground">
      <nav
        aria-label={w.label}
        className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5"
      >
        {columns(lang).map((col) => (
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
                    // The address of a docs page has the language already.
                    <Link
                      href={it.href.startsWith(`/${lang}/`) ? it.href : localHref(lang, it.href)}
                      className="hover:text-foreground"
                    >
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
          <FooterStatus
            href={localHref(lang, '/status')}
            words={{ operational: w.operational, degraded: w.degraded, outage: w.outage }}
          />
          <div className="ml-auto">
            <FooterLang current={lang} path={path} />
          </div>
        </div>
        <div className="mt-4 space-y-1 text-xs">
          <p>{w.facts}</p>
          <p>
            <Rich text={w.notice} lang={lang} linkClass="hover:text-foreground" />
          </p>
        </div>
      </div>
    </footer>
  );
}
