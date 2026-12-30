import type { Metadata } from 'next';
import Link from 'next/link';
import { Status } from './status';
import { RequestSample } from './request-sample';
import { API, EMAIL, FREE_CREDITS, GITHUB, SITE, faq, ogImage, packs } from '@/lib/site';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  alternates: { canonical: '/', types: { 'text/plain': `${SITE}/llms.txt` } },
  openGraph: {
    type: 'website',
    siteName: 'MX Probe',
    locale: 'en_US',
    url: '/',
    images: [ogImage],
  },
};

const ORG = { '@id': `${SITE}/#org` };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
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
        description: `${FREE_CREDITS} free checks, then prepaid packs from $9.`,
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
      offers: packs.map((pack) => ({
        '@type': 'Offer',
        name: pack.name,
        price: pack.price.replace(/[$,]/g, ''),
        priceCurrency: 'USD',
        description: `${pack.credits} checks, ${pack.per}.`,
        url: `${SITE}/pricing`,
        availability: 'https://schema.org/InStock',
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE}/#faq`,
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

// The landing page, like the rest of the public site, keeps one theme: light.
export { viewport } from './site-viewport';

export default function Home() {
  return (
    <main data-surface="site" className="mx-auto w-full max-w-5xl px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <section className="py-14 sm:py-20">
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Email checks for agents.
          <br />
          <span className="text-neutral-500">Send, hold or kill.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base text-neutral-600 sm:text-lg">
          Email verification API for AI agents and developers. One call says if an address can
          receive mail, and why. {FREE_CREDITS} checks are free, then $9 per 10,000. Credits never
          expire. Failed requests are free.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/login"
            className="rounded-md bg-neutral-900 px-5 py-3 text-center text-sm font-medium text-white hover:bg-neutral-700 sm:py-2.5"
          >
            Get a key, {FREE_CREDITS} free checks
          </Link>
          <Link
            href="/docs"
            className="rounded-md border border-neutral-300 px-5 py-3 text-center text-sm font-medium hover:bg-neutral-100 sm:py-2.5"
          >
            Read the docs
          </Link>
        </div>
      </section>

      <section className="grid gap-8 border-t border-neutral-200 py-14 sm:grid-cols-3">
        <div>
          <h2 className="font-medium">An instruction, not a score</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Each address gets <code>send</code>, <code>hold</code> or <code>kill</code>, and one
            sentence with the reason. A <code>kill</code> needs proof: no mail server, or the server
            says that the mailbox does not exist. All rules are in{' '}
            <Link href="/docs/verdicts" className="underline underline-offset-2">
              the docs
            </Link>
            .
          </p>
        </div>
        <div>
          <h2 className="font-medium">Credits that do not punish</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Failed request: free. Syntax error: free. Duplicate in a call: free. Mail server that
            could not be reached: refunded. Credits never expire, and the balance stops at zero,
            never below.
          </p>
        </div>
        <div>
          <h2 className="font-medium">Built for agents</h2>
          <p className="mt-2 text-sm text-neutral-600">
            An{' '}
            <Link href="/docs/mcp" className="underline underline-offset-2">
              MCP server
            </Link>{' '}
            with five tools, a key with one call, an OpenAPI document, a{' '}
            <Link href="/docs/cli" className="underline underline-offset-2">
              command line tool
            </Link>{' '}
            and a Node client. The probe never sends a message. The engine is{' '}
            <a href={GITHUB} className="underline underline-offset-2">
              open source
            </a>
            .
          </p>
        </div>
      </section>

      <section className="border-t border-neutral-200 py-14">
        <h2 className="text-2xl font-semibold tracking-tight">One request, your way</h2>
        <p className="mt-2 text-sm text-neutral-600">
          The same check from a shell, from Node, from the command line tool, or as a tool that an
          agent calls over MCP. Same answer, same price, whichever way you ask.
        </p>
        <RequestSample />
      </section>

      <section id="status" className="border-t border-neutral-200 py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Status</h2>
        <p className="mt-2 text-sm text-neutral-600">
          The API and the mailbox probe are checked each hour. The page has 90 days of history.
        </p>
        <Status />
      </section>

      <section id="pricing" className="border-t border-neutral-200 py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Pricing</h2>
        <p className="mt-2 text-sm text-neutral-600">
          Buy a pack, use it at any pace. All packs land in one balance. One payment, no
          subscription. Prices are in US dollars.
        </p>
        {/* Bleeds to the screen edges on a phone so the sideways scroll starts where the
            finger is, and nowrap keeps "$0.90 per 1k" on one line instead of two. */}
        <div className="mt-6 -mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="border-b border-neutral-200 text-neutral-500">
              <tr>
                <th className="py-2 pr-4 font-medium">Pack</th>
                <th className="py-2 pr-4 font-medium">Price</th>
                <th className="py-2 pr-4 font-medium">Checks</th>
                <th className="py-2 font-medium">Effective</th>
              </tr>
            </thead>
            <tbody>
              {packs.map((p) => (
                <tr key={p.name} className="border-b border-neutral-100">
                  <td className="py-3 pr-4 font-medium">{p.name}</td>
                  <td className="py-3 pr-4">{p.price}</td>
                  <td className="py-3 pr-4 tabular-nums">{p.credits}</td>
                  <td className="py-3 text-neutral-600">{p.per}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-neutral-600">
          Rate limit: 60 checks a minute, up to 100 addresses in a call. Unused credits are refunded
          for 14 days.{' '}
          <Link href="/pricing" className="underline underline-offset-2">
            All prices and rules
          </Link>
          .
        </p>
      </section>

      <section id="faq" className="border-t border-neutral-200 py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Questions</h2>
        <div className="mt-6 divide-y divide-neutral-100">
          {faq.map((f) => (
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
              <p className="mt-2 max-w-2xl text-sm text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
