// The comparison pages, as data: /vs/<slug>, /zerobounce-alternatives and
// /best-email-verification-api.
//
// RULES FOR EDITING. Each fact about another service comes from its own pages, read on READ_ON
// (cost-model.ts), and the link to the source is in the text. "Not found" means that we did not
// find it on those pages; it does not mean that the service has none. Give each service its real
// strength, and say where MX Probe is weaker. When a fact changes, change it here and move READ_ON.
import { READ_ON, sizePrice, type ProviderId } from './cost-model';
import type { ProseText, Section } from './pages';
import { FREE_CREDITS } from './site';

interface Facts {
  slug: Exclude<ProviderId, 'mxprobe'>;
  name: string;
  /** What it is best for, in a few words. */
  bestFor: string;
  /** The last word of the title of the page. */
  smallest: string;
  expire: string;
  free: string;
  answers: string;
  catchAll: string;
  notSure: string;
  mcp: string;
  key: string;
  limits: string;
  batch: string;
  retention: string;
  /** Where the other service is better. */
  strengths: string[];
  /** How their results read as send, hold and kill. */
  map: [string, string][];
  /** A note under the price table. */
  priceNote: string;
}

const FACTS: Facts[] = [
  {
    slug: 'zerobounce',
    name: 'ZeroBounce',
    bestFor: 'spam-trap flags and deliverability tools',
    smallest: '2,000 for $39',
    expire:
      '2 years after the last purchase, for customers who registered after June 1, 2026 ([terms](https://www.zerobounce.net/terms-of-use))',
    free: '100 a month, with a business domain',
    answers: '`valid`, `invalid`, `catch-all`, `unknown`, `spamtrap`, `abuse`, `do_not_mail`',
    catchAll: 'a separate status; an extra step can resolve a part of them',
    notSure: '`unknown` is not charged',
    mcp: '[yes, hosted](https://www.zerobounce.net/mcp)',
    key: 'in the dashboard',
    limits:
      '[80,000 requests in 10 seconds](https://www.zerobounce.net/docs/api-dashboard/api-rate-limits)',
    batch: '100 addresses in a batch call; files with the file API',
    retention: 'not more than 30 days',
    strengths: [
      'It marks known spam traps and people who complain as their own statuses. MX Probe does not.',
      'It has tools around delivery: inbox placement tests, email warmup, blocklist and DMARC monitoring.',
      'You can upload a file in the dashboard.',
    ],
    map: [
      ['`valid`', '`send`'],
      ['`invalid`', '`kill`'],
      ['`catch-all`, `unknown`', '`hold`'],
      ['`spamtrap`, `abuse`, `do_not_mail`', 'no equal: MX Probe does not know these'],
    ],
    priceNote:
      'The pricing page of ZeroBounce also says that credits never expire. The terms have the rule for new customers, so the table uses the terms.',
  },
  {
    slug: 'hunter',
    name: 'Hunter',
    bestFor: 'finding addresses and checking them in one place',
    smallest: '1,000 for $11',
    expire: '12 months ([Data Platform](https://hunter.io/data-platform))',
    free: '50 credits a month, up to 100 verifications',
    answers: '`valid`, `invalid`, `accept_all`, `webmail`, `disposable`, `unknown`',
    catchAll: 'a separate status, `accept_all`',
    notSure: '`unknown` is not charged',
    mcp: '[yes, hosted](https://hunter.io/api-documentation/v2)',
    key: 'in the dashboard; more keys by API with a key that you have',
    limits: '[10 a second, 300 a minute](https://hunter.io/api-documentation/v2)',
    batch: '1 address in a call; up to 100,000 in the bulk tool',
    retention:
      '15 months for paid bulk results; other rules for other data ([privacy policy](https://hunter.io/privacy-policy))',
    strengths: [
      'It finds addresses, not only checks them, and shows the public pages where it saw an address.',
      'It has email sequences, integrations with CRMs, a browser extension and an add-on for Google Sheets.',
      'It has a bulk tool with an upload.',
    ],
    map: [
      ['`valid`', '`send`'],
      ['`invalid`', '`kill`'],
      ['`accept_all`, `unknown`', '`hold`'],
      ['`webmail`', '`send`, `hold` or `kill`: MX Probe asks those servers as well'],
      ['`disposable`', 'no equal: MX Probe does not mark them in a check'],
    ],
    priceNote:
      'The prices of Hunter are for a Data Platform plan with verification credits only. It is paid once for 12 months and it renews until you cancel; Hunter says that it has no pay-as-you-go plan.',
  },
  {
    slug: 'millionverifier',
    name: 'MillionVerifier',
    bestFor: 'large files at a low price',
    smallest: '10,000 for $39',
    expire: 'never',
    free: '100, once',
    answers: '`ok`, `catch_all`, `unknown`, `error`, `disposable`, `invalid`',
    catchAll: 'a separate status; the credit is returned by default',
    notSure: '`unknown` is returned by default',
    mcp: 'not found',
    key: 'in the dashboard',
    limits:
      '[160 requests a second](https://help.millionverifier.com/email-verification-api/real-time-api)',
    batch: 'files with up to 1 million addresses',
    retention: '30 days for uploaded files',
    strengths: [
      'If you check more than about 330,000 addresses, it costs less: 500,000 checks are $299 there and $450 here, and 1 million are $449 there and $900 here.',
      'It returns the credit for catch-all and unknown results by default. MX Probe charges a `hold`, and refunds only a server that it could not reach.',
      'You can upload a file with up to 1 million addresses, and the API is much faster.',
      'It has more than 40 integrations, and a daily check of new contacts in Mailchimp, HubSpot and ActiveCampaign.',
    ],
    map: [
      ['`ok`', '`send`'],
      ['`invalid`', '`kill`'],
      ['`catch_all`, `unknown`, `error`', '`hold`'],
      ['`disposable`', 'no equal: MX Probe does not mark them in a check'],
    ],
    priceNote:
      'If a large part of your list is on catch-all domains, the returned credits make the real price of MillionVerifier lower than in the table.',
  },
  {
    slug: 'emailable',
    name: 'Emailable',
    bestFor: 'teams with many integrations',
    smallest: '5,000 for $38',
    expire: 'never',
    free: '250, once',
    answers: '`deliverable`, `undeliverable`, `risky`, `unknown`',
    catchAll: 'in `risky`, with the field `accept_all`',
    notSure: '`unknown` is returned',
    mcp: 'not found; it has a CLI and a skill for coding agents',
    key: 'in the dashboard',
    limits: '[25 requests a second](https://emailable.com/docs/api/rate-limits/)',
    batch: '50,000 addresses in an API batch',
    retention: 'not more than 30 days; you can set it shorter',
    strengths: [
      'It has inbox placement reports and blocklist monitoring.',
      'You can upload a file in the dashboard, and it has many integrations.',
      'It gives more free checks at the start: 250.',
    ],
    map: [
      ['`deliverable`', '`send`'],
      ['`undeliverable`', '`kill`'],
      ['`risky`, `unknown`', '`hold`'],
    ],
    priceNote:
      'The pricing page of Emailable shows the local currency. The dollar prices for 10,000 and 100,000 are from its [own comparison page](https://emailable.com/compare/bouncer/).',
  },
  {
    slug: 'bouncer',
    name: 'Bouncer',
    bestFor: 'data in the EU and risk scores',
    smallest: '1,000 for $8',
    expire: 'never',
    free: '100, once',
    answers: '`deliverable`, `risky`, `undeliverable`, `unknown`',
    catchAll: 'in `risky`, with the field `domain.acceptAll`',
    notSure: '`unknown` is not charged',
    mcp: '[yes, hosted](https://www.usebouncer.com/email-verification-mcp-server/)',
    key: 'in the dashboard',
    limits:
      '[1,000 requests a minute](https://docs.usebouncer.com/api-reference/real-time/verify-email)',
    batch: '100,000 addresses in a batch',
    retention: 'up to 60 days, then anonymized',
    strengths: [
      'Its toxicity check scores addresses that were in a breach, that are in many lists, or that can be spam traps.',
      'It processes and stores the data in the EU ([DPA](https://www.usebouncer.com/dpa/)).',
      'You can buy a small pack: 1,000 for $8.',
    ],
    map: [
      ['`deliverable`', '`send`'],
      ['`undeliverable`', '`kill`'],
      ['`risky`, `unknown`', '`hold`'],
    ],
    priceNote: 'Bouncer sells its deliverability tools apart from the verification credits.',
  },
];

export interface Comparison extends ProseText {
  slug: string;
  /** The link text in the site footer. */
  short: string;
}

const NOT_SURE_OURS = 'a `hold` costs 1 credit; an unreachable server is refunded';

/** The last section of each comparison. */
function movingOver(f: Facts): Section {
  return {
    heading: 'Moving over',
    body: [
      `The API has one call: \`POST /v1/verify\` with \`{"emails": [...]}\` and \`Authorization: Bearer <key>\`. The result of each address has \`action\`, \`verdict\`, \`reason\` and \`checks\`. This is how the results of ${f.name} read here:`,
    ],
    table: { head: [f.name, 'MX Probe'], rows: f.map },
    after: [
      `Every new account has ${FREE_CREDITS} free checks with no card. That is enough to run the same addresses through both services and compare the answers before you move. The [quickstart](/docs) has the first request.`,
    ],
  };
}

function comparison(f: Facts): Comparison {
  return {
    slug: f.slug,
    short: `vs ${f.name}`,
    title: `MX Probe vs ${f.name}`,
    lead: `Two email verification APIs next to each other. The facts about ${f.name} are from its own pages, read on ${READ_ON}. We make MX Probe, so check what matters to you.`,
    description: `MX Probe and ${f.name} compared: price for 10,000 and 100,000 checks, credit expiry, catch-all and unknown results, rate limits, MCP and what ${f.name} does better.`,
    sections: [
      {
        heading: 'What is the same',
        body: [
          `Both check the syntax, the domain and the mailbox, and both ask the mail server without sending a message. Both have an HTTP API with a key, and a dashboard with the usage and the balance. Neither can say for sure if one mailbox exists on a catch-all domain from the answer of the mail server alone.`,
        ],
      },
      {
        heading: 'What is different',
        body: [],
        table: {
          head: ['', 'MX Probe', f.name],
          rows: [
            ['Answer', '`send`, `hold` or `kill`, and the reason in a sentence', f.answers],
            ['Catch-all domain', '`hold`, with `catch_all: true`', f.catchAll],
            ['No certain answer', NOT_SURE_OURS, f.notSure],
            ['API key', 'in the dashboard, or one call to `POST /v1/signup`', f.key],
            ['MCP server', 'yes, on your machine: `npx mxprobe mcp`', f.mcp],
            ['Speed limit', '60 checks a minute for an account', f.limits],
            ['Size of a call', '100 addresses; no file upload', f.batch],
            ['Checked addresses are kept', '24 hours', f.retention],
            ['Free check of the domain, no key', 'yes, with the open source CLI', 'not found'],
          ],
        },
      },
      {
        heading: 'Prices',
        body: [],
        table: {
          head: ['', 'MX Probe', f.name],
          rows: [
            ['10,000 checks', sizePrice('mxprobe', 10_000), sizePrice(f.slug, 10_000)],
            ['100,000 checks', sizePrice('mxprobe', 100_000), sizePrice(f.slug, 100_000)],
            ['Smallest purchase', '10,000 for $9', f.smallest],
            ['Free', `${FREE_CREDITS}, once`, f.free],
            ['Credits expire', 'never', f.expire],
          ],
        },
        after: [
          f.priceNote,
          'The [cost calculator](/email-verification-cost-calculator) gives the price for your own number.',
        ],
      },
      { heading: `When ${f.name} is the better choice`, body: f.strengths },
      movingOver(f),
    ],
  };
}

export const comparisons: Comparison[] = FACTS.map(comparison);

const link = (f: Facts) => `[${f.name}](/vs/${f.slug})`;

const overview: Section['table'] = {
  head: ['Service', 'Best for', '10,000 checks', '100,000 checks', 'Credits expire', 'MCP server'],
  rows: [
    [
      'MX Probe',
      'agents and small, clear integrations',
      sizePrice('mxprobe', 10_000),
      sizePrice('mxprobe', 100_000),
      'never',
      'yes, on your machine',
    ],
    ...['millionverifier', 'bouncer', 'emailable', 'hunter', 'zerobounce'].map((slug) => {
      const f = FACTS.find((x) => x.slug === slug)!;
      return [
        link(f),
        f.bestFor,
        sizePrice(f.slug, 10_000),
        sizePrice(f.slug, 100_000),
        f.expire,
        f.mcp,
      ];
    }),
  ],
};

export const best: ProseText = {
  title: 'The best email verification APIs in 2026',
  lead: `Six services, compared on price, uncertain results, limits and MCP. We make MX Probe, and it is first here for one job: checks from an agent or from code at a low price. The facts were read on ${READ_ON}.`,
  description:
    'The best email verification APIs in 2026: MX Probe, MillionVerifier, Bouncer, Emailable, Hunter and ZeroBounce compared on price per 10,000 and 100,000 checks, credit expiry, catch-all results and MCP.',
  sections: [
    {
      heading: 'The short list',
      body: [],
      table: overview,
      after: [
        'The prices are list prices for one purchase of that size, in US dollars, without discounts. The price of Hunter is for a plan of 12 months that renews.',
      ],
    },
    {
      heading: 'How to choose',
      body: [
        'Do you check addresses one at a time from code or from an agent? Then a clear answer, a low minimum and an MCP server matter more than an upload page. MX Probe, Bouncer, Hunter and ZeroBounce have an MCP server.',
        'Do you clean one large file and nothing else? Take a service with an upload. MillionVerifier takes a file of up to 1 million addresses, and it returns the credit for catch-all and unknown results. From about 340,000 checks it also has the lowest price of the six. MX Probe has no upload, and at 60 checks a minute a list of 100,000 takes a little more than a day.',
        'Do you worry about spam traps and people who complain? ZeroBounce has a status for them, and Bouncer has a score. No service finds them all.',
        'Do you not have the addresses yet? Hunter finds and checks them in one place.',
      ],
    },
    {
      heading: 'What you pay when the answer is not certain',
      body: [
        'Each list has addresses with no certain answer: the domain accepts everything, or the server does not talk to the probe. Compare this rule, not only the list price.',
      ],
      table: {
        head: ['Service', 'Catch-all domain', 'No certain answer'],
        rows: [
          ['MX Probe', '`hold`, 1 credit', NOT_SURE_OURS],
          ...FACTS.map((f) => [f.name, f.catchAll, f.notSure]),
        ],
      },
    },
    {
      heading: 'What no service can do',
      body: [
        'An API asks the mail server the same question that a sender asks. Some servers answer yes to each address, some refuse to talk to an unknown computer, and some ask to try later. In these cases an honest answer is "not sure". Look at how a service names that answer, and what it costs.',
        'A mailbox that exists is also not a permission to write to it. Check the rules for the country of the person.',
      ],
    },
  ],
};

export const alternatives: ProseText = {
  title: 'ZeroBounce alternatives in 2026',
  lead: `Five services that can do the job of ZeroBounce, and when to stay with it. We make MX Probe, one of the five. The facts were read on ${READ_ON}.`,
  description:
    'Five ZeroBounce alternatives in 2026: MX Probe, MillionVerifier, Bouncer, Emailable and Hunter, with prices for 10,000 and 100,000 checks, credit expiry, and when ZeroBounce is the better choice.',
  sections: [
    {
      heading: 'The prices',
      body: [
        `ZeroBounce costs ${sizePrice('zerobounce', 10_000)} for 10,000 checks and ${sizePrice('zerobounce', 100_000)} for 100,000. All five alternatives cost less at 10,000 checks, and four of the five cost less at 100,000.`,
      ],
      table: overview,
    },
    {
      heading: 'MX Probe',
      body: [
        'One call gives `send`, `hold` or `kill` with the reason, so an agent does not have to interpret a score. It has the lowest list price of the six, and credits never expire. It has no file upload and no spam-trap flag, and its limit is 60 checks a minute.',
      ],
    },
    ...['millionverifier', 'bouncer', 'emailable', 'hunter'].map((slug): Section => {
      const f = FACTS.find((x) => x.slug === slug)!;
      return {
        heading: f.name,
        body: [
          f.strengths.map((s) => s.replace(/ MX Probe (does not|charges).*$/, '')).join(' '),
          `More: [MX Probe vs ${f.name}](/vs/${f.slug}).`,
        ],
      };
    }),
    {
      heading: 'When to stay with ZeroBounce',
      body: [
        'Stay if you use its spam-trap and abuse statuses, its inbox tests or its warmup. Those are the parts that a cheaper checker does not replace. The page [MX Probe vs ZeroBounce](/vs/zerobounce) has the full table and shows how the statuses read here.',
      ],
    },
  ],
};
