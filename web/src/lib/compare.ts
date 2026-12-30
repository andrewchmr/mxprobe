// The comparison pages: /vs/<name>, /zerobounce-alternatives and /best-email-verification-api.
// The facts and the words are in src/messages/<language>/compare.ts, the prices in cost-model.ts.
// This file puts them together, the same for each language.
import { READ_ON, provider, sizePrice, type ProviderId } from './cost-model';
import { fill, formatters } from './format';
import type { Locale } from './i18n';
import type { ProseText, Section } from './prose';

/** Page order: the order of the links in the footer. */
export const SERVICE_SLUGS = [
  'zerobounce',
  'hunter',
  'millionverifier',
  'emailable',
  'bouncer',
] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

/** The names of the results of each service, as its API returns them. */
const ANSWERS: Record<ServiceSlug, string> = {
  zerobounce: '`valid`, `invalid`, `catch-all`, `unknown`, `spamtrap`, `abuse`, `do_not_mail`',
  hunter: '`valid`, `invalid`, `accept_all`, `webmail`, `disposable`, `unknown`',
  millionverifier: '`ok`, `catch_all`, `unknown`, `error`, `disposable`, `invalid`',
  emailable: '`deliverable`, `undeliverable`, `risky`, `unknown`',
  bouncer: '`deliverable`, `risky`, `undeliverable`, `unknown`',
};

/** The other services, the lowest price for 10,000 checks first. */
const BY_PRICE: ServiceSlug[] = ['millionverifier', 'bouncer', 'emailable', 'hunter', 'zerobounce'];

interface ServiceText {
  /** What it is best for, in a few words. */
  bestFor: string;
  expire: string;
  free: string;
  catchAll: string;
  notSure: string;
  mcp: string;
  key: string;
  limits: string;
  batch: string;
  retention: string;
  /** Where the other service is better. */
  strengths: string[];
  /** How its results read as send, hold and kill. */
  map: string[][];
  /** A note under the price table. */
  priceNote: string;
  /** The paragraph on /zerobounce-alternatives. ZeroBounce has none. */
  summary?: string;
}

type Block = { heading: string; body: string };

export interface CompareText {
  services: Record<ServiceSlug, ServiceText>;
  words: Record<
    | 'checks'
    | 'sizeFor'
    | 'never'
    | 'mcpOurs'
    | 'notSureOurs'
    | 'catchAllOurs'
    | 'service'
    | 'bestFor'
    | 'expire'
    | 'mcp'
    | 'catchAll'
    | 'notSure'
    | 'bestForOurs'
    | 'moreAbout',
    string
  >;
  versus: {
    short: string;
    title: string;
    lead: string;
    description: string;
    same: Block;
    /** Rows of a table: the subject, then the value for MX Probe. */
    different: {
      heading: string;
      answer: string[];
      catchAll: string[];
      notSure: string;
      key: string[];
      mcp: string[];
      limits: string[];
      batch: string[];
      retention: string[];
      freeCheck: string[];
    };
    prices: { heading: string; smallest: string; free: string[]; expire: string; after: string };
    better: string;
    moving: Block & { after: string };
  };
  best: {
    title: string;
    lead: string;
    description: string;
    list: { heading: string; after: string };
    choose: { heading: string; body: string[] };
    uncertain: { heading: string; body: string[] };
    limits: { heading: string; body: string[] };
  };
  alternatives: {
    title: string;
    lead: string;
    description: string;
    prices: Block;
    ours: string;
    stay: Block;
  };
}

export const serviceName = (slug: ServiceSlug) => provider(slug).name;

export function comparePages(lang: Locale, t: CompareText) {
  const f = formatters(lang);
  const w = t.words;
  const date = f.date(READ_ON);
  const price = (id: ProviderId, checks: number) => f.usd(sizePrice(id, checks));
  const checks = (n: number) => fill(w.checks, { n: f.num(n) });
  const smallest = (id: ProviderId) => {
    const s = provider(id).sizes[0]!;
    return fill(w.sizeFor, { n: f.num(s.checks), price: f.usd(s.usd) });
  };

  function versus(slug: ServiceSlug): ProseText {
    const s = t.services[slug];
    const v = t.versus;
    const name = serviceName(slug);
    const say = (text: string) => fill(text, { name, date });
    const d = v.different;
    const head = ['', 'MX Probe', name];
    return {
      title: say(v.title),
      lead: say(v.lead),
      description: say(v.description),
      sections: [
        { heading: v.same.heading, body: [v.same.body] },
        {
          heading: d.heading,
          body: [],
          table: {
            head,
            rows: [
              [...d.answer, ANSWERS[slug]],
              [...d.catchAll, s.catchAll],
              [d.notSure, w.notSureOurs, s.notSure],
              [...d.key, s.key],
              [...d.mcp, s.mcp],
              [...d.limits, s.limits],
              [...d.batch, s.batch],
              [...d.retention, s.retention],
              d.freeCheck,
            ],
          },
        },
        {
          heading: v.prices.heading,
          body: [],
          table: {
            head,
            rows: [
              ...[10_000, 100_000].map((n) => [checks(n), price('mxprobe', n), price(slug, n)]),
              [v.prices.smallest, smallest('mxprobe'), smallest(slug)],
              [...v.prices.free, s.free],
              [v.prices.expire, w.never, s.expire],
            ],
          },
          after: [s.priceNote, v.prices.after],
        },
        { heading: say(v.better), body: s.strengths },
        {
          heading: v.moving.heading,
          body: [say(v.moving.body)],
          table: { head: [name, 'MX Probe'], rows: s.map },
          after: [v.moving.after],
        },
      ],
    };
  }

  const overview: Section['table'] = {
    head: [w.service, w.bestFor, checks(10_000), checks(100_000), w.expire, w.mcp],
    rows: [
      [
        'MX Probe',
        w.bestForOurs,
        price('mxprobe', 10_000),
        price('mxprobe', 100_000),
        w.never,
        w.mcpOurs,
      ],
      ...BY_PRICE.map((slug) => {
        const s = t.services[slug];
        return [
          `[${serviceName(slug)}](/vs/${slug})`,
          s.bestFor,
          price(slug, 10_000),
          price(slug, 100_000),
          s.expire,
          s.mcp,
        ];
      }),
    ],
  };

  const b = t.best;
  const best: ProseText = {
    title: b.title,
    lead: fill(b.lead, { date }),
    description: b.description,
    sections: [
      { heading: b.list.heading, body: [], table: overview, after: [b.list.after] },
      b.choose,
      {
        ...b.uncertain,
        table: {
          head: [w.service, w.catchAll, w.notSure],
          rows: [
            ['MX Probe', w.catchAllOurs, w.notSureOurs],
            ...SERVICE_SLUGS.map((slug) => [
              serviceName(slug),
              t.services[slug].catchAll,
              t.services[slug].notSure,
            ]),
          ],
        },
      },
      b.limits,
    ],
  };

  const a = t.alternatives;
  const alternatives: ProseText = {
    title: a.title,
    lead: fill(a.lead, { date }),
    description: a.description,
    sections: [
      {
        heading: a.prices.heading,
        body: [
          fill(a.prices.body, {
            p10: price('zerobounce', 10_000),
            p100: price('zerobounce', 100_000),
          }),
        ],
        table: overview,
      },
      { heading: 'MX Probe', body: [a.ours] },
      ...BY_PRICE.filter((slug) => slug !== 'zerobounce').map((slug) => ({
        heading: serviceName(slug),
        body: [
          t.services[slug].summary ?? '',
          fill(w.moreAbout, { name: serviceName(slug), href: `/vs/${slug}` }),
        ],
      })),
      { heading: a.stay.heading, body: [a.stay.body] },
    ],
  };

  return {
    best,
    alternatives,
    versus: Object.fromEntries(SERVICE_SLUGS.map((slug) => [slug, versus(slug)])) as Record<
      ServiceSlug,
      ProseText
    >,
  };
}
