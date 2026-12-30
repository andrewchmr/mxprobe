// The landing page.
import Link from 'next/link';
import { Rich, plain } from '@/components/rich';
import { SitePage } from '@/components/site-page';
import { DEFAULT_LOCALE, INTL_TAG, localHref, type Locale } from '@/lib/i18n';
import {
  API,
  EMAIL,
  FREE_CREDITS,
  GITHUB,
  PACK_CREDITS,
  PACK_SIZES,
  PACK_USD,
  SITE,
} from '@/lib/site';
import { texts, type Texts } from '@/messages';
import { packTable } from './packs';
import { RequestSample } from './request-sample';
import { StatusLine } from './status-line';

const ORG = { '@id': `${SITE}/#org` };

const faqPage = (lang: Locale, faq: Texts['ui']['faq']) => ({
  '@type': 'FAQPage',
  '@id': `${SITE}${localHref(lang, '/')}#faq`,
  inLanguage: INTL_TAG[lang],
  mainEntity: faq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
  })),
});

/** The company, the API and the offers. On the English page only: one set of facts for the site. */
const about = [
  {
    '@type': 'Organization',
    ...ORG,
    name: 'MX Probe',
    url: SITE,
    description:
      'Email verification API for AI agents and developers, sold as prepaid credits that never expire.',
    email: EMAIL,
    logo: `${SITE}/icon-400.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: EMAIL,
      url: `${SITE}/contact`,
      availableLanguage: ['English'],
    },
    sameAs: [GITHUB, 'https://www.npmjs.com/package/mxprobe'],
  },
  {
    '@type': 'WebSite',
    '@id': `${SITE}/#site`,
    url: SITE,
    name: 'MX Probe',
    publisher: ORG,
  },
  {
    '@type': 'WebAPI',
    '@id': `${API}/#api`,
    name: 'MX Probe API',
    url: API,
    description:
      'Email verification: send, hold or kill for each address, with the reason. DNS check and mailbox probe, MCP server, command line tool and Node client.',
    documentation: `${SITE}/docs`,
    termsOfService: `${SITE}/terms`,
    provider: ORG,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: `${FREE_CREDITS} free checks, then prepaid packs from $${PACK_USD}.`,
    },
  },
  {
    '@type': 'Service',
    '@id': `${SITE}/#service`,
    name: 'MX Probe email verification',
    serviceType: 'Email verification API',
    description:
      'Checks if an email address can receive mail, billed one credit per address checked.',
    provider: ORG,
    termsOfService: `${SITE}/terms`,
    areaServed: 'Worldwide',
    audience: { '@type': 'Audience', audienceType: 'Developers and AI agents' },
    offers: [0, ...PACK_SIZES].map((n) => ({
      '@type': 'Offer',
      name: n === 0 ? 'Free' : n === 1 ? '1 pack' : `${n} packs`,
      price: String(n * PACK_USD),
      priceCurrency: 'USD',
      description: `${(n * PACK_CREDITS || FREE_CREDITS).toLocaleString('en-US')} checks.`,
      url: `${SITE}/pricing`,
      availability: 'https://schema.org/InStock',
    })),
  },
];

const inline = 'underline underline-offset-2';

export function Landing({ lang }: { lang: Locale }) {
  const { ui } = texts(lang);
  const w = ui.landing;
  const table = packTable(lang);
  const faq = faqPage(lang, ui.faq);
  return (
    <SitePage
      lang={lang}
      path="/"
      jsonLd={{ '@graph': lang === DEFAULT_LOCALE ? [...about, faq] : [faq] }}
    >
      <section className="py-14 sm:py-20">
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          {w.title}
          <br />
          <span className="text-neutral-500">{w.subtitle}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base text-neutral-600 sm:text-lg">{w.lead}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/login"
            className="rounded-md bg-neutral-900 px-5 py-3 text-center text-sm font-medium text-white hover:bg-neutral-700 sm:py-2.5"
          >
            {w.getKey}
          </Link>
          <Link
            href={localHref(lang, '/docs')}
            className="rounded-md border border-neutral-300 px-5 py-3 text-center text-sm font-medium hover:bg-neutral-100 sm:py-2.5"
          >
            {w.readDocs}
          </Link>
        </div>
      </section>

      <section className="grid gap-8 border-t border-neutral-200 py-14 sm:grid-cols-3">
        {w.points.map((p) => (
          <div key={p.title}>
            <h2 className="font-medium">{p.title}</h2>
            <p className="mt-2 text-sm text-neutral-600">
              <Rich text={p.text} lang={lang} linkClass={inline} />
            </p>
          </div>
        ))}
      </section>

      <section className="border-t border-neutral-200 py-14">
        <h2 className="text-2xl font-semibold tracking-tight">{w.request.title}</h2>
        <p className="mt-2 text-sm text-neutral-600">{w.request.text}</p>
        <RequestSample words={w.request} />
      </section>

      <section id="status" className="border-t border-neutral-200 py-14">
        <h2 className="text-2xl font-semibold tracking-tight">{w.status.title}</h2>
        <p className="mt-2 text-sm text-neutral-600">{w.status.text}</p>
        <StatusLine lang={lang} words={ui.status} more={w.status.more} />
      </section>

      <section id="pricing" className="border-t border-neutral-200 py-14">
        <h2 className="text-2xl font-semibold tracking-tight">{w.pricing.title}</h2>
        <p className="mt-2 text-sm text-neutral-600">{w.pricing.text}</p>
        {/* Bleeds to the screen edges on a phone so the sideways scroll starts where the
            finger is, and nowrap keeps each cell on one line instead of two. */}
        <div className="mt-6 -mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="border-b border-neutral-200 text-neutral-500">
              <tr>
                {table.head.map((h) => (
                  <th key={h} className="py-2 pr-4 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map(([name, price, checks, per]) => (
                <tr key={name} className="border-b border-neutral-100">
                  <td className="py-3 pr-4 font-medium">{name}</td>
                  <td className="py-3 pr-4">{price}</td>
                  <td className="py-3 pr-4 tabular-nums">{checks}</td>
                  <td className="py-3 text-neutral-600">{per}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-neutral-600">
          <Rich text={w.pricing.after} lang={lang} linkClass={inline} />
        </p>
      </section>

      <section id="faq" className="border-t border-neutral-200 py-14">
        <h2 className="text-2xl font-semibold tracking-tight">{w.faqTitle}</h2>
        <div className="mt-6 divide-y divide-neutral-100">
          {ui.faq.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                <span>{f.q}</span>
                <span
                  aria-hidden
                  className="text-neutral-400 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-2 max-w-2xl text-sm text-neutral-600">
                <Rich text={f.a} lang={lang} linkClass={inline} codeClass="break-words" />
              </p>
            </details>
          ))}
        </div>
      </section>
    </SitePage>
  );
}
