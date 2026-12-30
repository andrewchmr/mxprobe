// The comparison pages: /vs/<name>, /zerobounce-alternatives and /best-email-verification-api.
// lib/compare.ts puts the texts, the prices and the tables together.
//
// RULES FOR EDITING. Each fact about another service comes from its own pages, read on READ_ON
// (lib/cost-model.ts), and the link to the source is in the text. "Not found" means that we did not
// find it on those pages; it does not mean that the service has none. Give each service its real
// strength, and say where MX Probe is weaker. When a fact changes, change it in each language and
// move READ_ON.
import type { CompareText } from '@/lib/compare';
import { facts } from '../facts';

const { n, usd, FREE, PRICE, PACK } = facts('en');

export const compare: CompareText = {
  services: {
    zerobounce: {
      bestFor: 'spam-trap flags and deliverability tools',
      expire:
        '2 years after the last purchase, for customers who registered after June 1, 2026 ([terms](https://www.zerobounce.net/terms-of-use))',
      free: '100 a month, with a business domain',
      catchAll: 'a separate status; an extra step can resolve a part of them',
      notSure: '`unknown` is not charged',
      mcp: '[yes, hosted](https://www.zerobounce.net/mcp)',
      key: 'in the dashboard',
      limits: `[${n(80_000)} requests in 10 seconds](https://www.zerobounce.net/docs/api-dashboard/api-rate-limits)`,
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
    hunter: {
      bestFor: 'finding addresses and checking them in one place',
      expire: '12 months ([Data Platform](https://hunter.io/data-platform))',
      free: '50 credits a month, up to 100 verifications',
      catchAll: 'a separate status, `accept_all`',
      notSure: '`unknown` is not charged',
      mcp: '[yes, hosted](https://hunter.io/api-documentation/v2)',
      key: 'in the dashboard; more keys by API with a key that you have',
      limits: '[10 a second, 300 a minute](https://hunter.io/api-documentation/v2)',
      batch: `1 address in a call; up to ${n(100_000)} in the bulk tool`,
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
      summary:
        'It finds addresses, not only checks them, and shows the public pages where it saw an address. It has email sequences, integrations with CRMs, a browser extension and an add-on for Google Sheets. It has a bulk tool with an upload.',
    },
    millionverifier: {
      bestFor: 'large files at a low price',
      expire: 'never',
      free: '100, once',
      catchAll: 'a separate status; the credit is returned by default',
      notSure: '`unknown` is returned by default',
      mcp: 'not found',
      key: 'in the dashboard',
      limits:
        '[160 requests a second](https://help.millionverifier.com/email-verification-api/real-time-api)',
      batch: 'files with up to 1 million addresses',
      retention: '30 days for uploaded files',
      strengths: [
        `If you check more than about ${n(330_000)} addresses, it costs less: ${n(500_000)} checks are ${usd(299)} there and ${usd(450)} here, and 1 million are ${usd(449)} there and ${usd(900)} here.`,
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
      summary: `If you check more than about ${n(330_000)} addresses, it costs less than MX Probe: 1 million checks are ${usd(449)} there and ${usd(900)} here. It returns the credit for catch-all and unknown results by default. You can upload a file with up to 1 million addresses. It has more than 40 integrations, and a daily check of new contacts in Mailchimp, HubSpot and ActiveCampaign.`,
    },
    emailable: {
      bestFor: 'teams with many integrations',
      expire: 'never',
      free: '250, once',
      catchAll: 'in `risky`, with the field `accept_all`',
      notSure: '`unknown` is returned',
      mcp: 'not found; it has a CLI and a skill for coding agents',
      key: 'in the dashboard',
      limits: '[25 requests a second](https://emailable.com/docs/api/rate-limits/)',
      batch: `${n(50_000)} addresses in an API batch`,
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
      priceNote: `The pricing page of Emailable shows the local currency. The dollar prices for ${n(10_000)} and ${n(100_000)} are from its [own comparison page](https://emailable.com/compare/bouncer/).`,
      summary:
        'It has inbox placement reports and blocklist monitoring. You can upload a file in the dashboard, and it has many integrations. It gives more free checks at the start: 250.',
    },
    bouncer: {
      bestFor: 'data in the EU and risk scores',
      expire: 'never',
      free: '100, once',
      catchAll: 'in `risky`, with the field `domain.acceptAll`',
      notSure: '`unknown` is not charged',
      mcp: '[yes, hosted](https://www.usebouncer.com/email-verification-mcp-server/)',
      key: 'in the dashboard',
      limits: `[${n(1000)} requests a minute](https://docs.usebouncer.com/api-reference/real-time/verify-email)`,
      batch: `${n(100_000)} addresses in a batch`,
      retention: 'up to 60 days, then anonymized',
      strengths: [
        'Its toxicity check scores addresses that were in a breach, that are in many lists, or that can be spam traps.',
        'It processes and stores the data in the EU ([DPA](https://www.usebouncer.com/dpa/)).',
        `You can buy a small pack: ${n(1000)} for ${usd(8)}.`,
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`, `unknown`', '`hold`'],
      ],
      priceNote: 'Bouncer sells its deliverability tools apart from the verification credits.',
      summary: `Its toxicity check scores addresses that were in a breach, that are in many lists, or that can be spam traps. It processes and stores the data in the EU ([DPA](https://www.usebouncer.com/dpa/)). You can buy a small pack: ${n(1000)} for ${usd(8)}.`,
    },
  },

  /** The same words on more than one page. */
  words: {
    checks: '{n} checks',
    sizeFor: '{n} for {price}',
    never: 'never',
    mcpOurs: 'yes, hosted, and on your machine',
    notSureOurs: 'a `hold` costs 1 credit; an unreachable server is refunded',
    catchAllOurs: '`hold`, 1 credit',
    service: 'Service',
    bestFor: 'Best for',
    expire: 'Credits expire',
    mcp: 'MCP server',
    catchAll: 'Catch-all domain',
    notSure: 'No certain answer',
    bestForOurs: 'agents and small, clear integrations',
    moreAbout: 'More: [MX Probe vs {name}]({href}).',
  },

  /** /vs/<name>. {name} is the other service, {date} the day when its pages were read. */
  versus: {
    short: 'vs {name}',
    title: 'MX Probe vs {name}',
    lead: 'Two email verification APIs next to each other. The facts about {name} are from its own pages, read on {date}. We make MX Probe, so check what matters to you.',
    description: `MX Probe and {name} compared: price for ${n(10_000)} and ${n(100_000)} checks, credit expiry, catch-all and unknown results, rate limits, MCP and what {name} does better.`,
    same: {
      heading: 'What is the same',
      body: 'Both check the syntax, the domain and the mailbox, and both ask the mail server without sending a message. Both have an HTTP API with a key, and a dashboard with the usage and the balance. Neither can say for sure if one mailbox exists on a catch-all domain from the answer of the mail server alone.',
    },
    different: {
      heading: 'What is different',
      answer: ['Answer', '`send`, `hold` or `kill`, and the reason in a sentence'],
      catchAll: ['Catch-all domain', '`hold`, with `catch_all: true`'],
      notSure: 'No certain answer',
      key: ['API key', 'in the dashboard, or one call to `POST /v1/signup`'],
      mcp: ['MCP server', '[yes, hosted](/docs/mcp), and on your machine with `npx mxprobe mcp`'],
      limits: ['Speed limit', '60 checks a minute for an account'],
      batch: ['Size of a call', '100 addresses; no file upload'],
      retention: ['Checked addresses are kept', '24 hours'],
      freeCheck: ['Free check of the domain, no key', 'yes, with the open source CLI', 'not found'],
    },
    prices: {
      heading: 'Prices',
      smallest: 'Smallest purchase',
      free: ['Free', `${FREE}, once`],
      expire: 'Credits expire',
      after:
        'The [cost calculator](/email-verification-cost-calculator) gives the price for your own number.',
    },
    better: 'When {name} is the better choice',
    moving: {
      heading: 'Moving over',
      body: 'The API has one call: `POST /v1/verify` with `{"emails": [...]}` and `Authorization: Bearer <key>`. The result of each address has `action`, `verdict`, `reason` and `checks`. This is how the results of {name} read here:',
      after: `Every new account has ${FREE} free checks with no card. That is enough to run the same addresses through both services and compare the answers before you move. The [quickstart](/docs) has the first request.`,
    },
  },

  /** /best-email-verification-api */
  best: {
    title: 'The best email verification APIs in 2026',
    lead: 'Six services, compared on price, uncertain results, limits and MCP. We make MX Probe, and it is first here for one job: checks from an agent or from code at a low price. The facts were read on {date}.',
    description: `The best email verification APIs in 2026: MX Probe, MillionVerifier, Bouncer, Emailable, Hunter and ZeroBounce compared on price per ${n(10_000)} and ${n(100_000)} checks, credit expiry, catch-all results and MCP.`,
    list: {
      heading: 'The short list',
      after:
        'The prices are list prices for one purchase of that size, in US dollars, without discounts. The price of Hunter is for a plan of 12 months that renews.',
    },
    choose: {
      heading: 'How to choose',
      body: [
        'Do you check addresses one at a time from code or from an agent? Then a clear answer, a low minimum and an MCP server matter more than an upload page. MX Probe, Bouncer, Hunter and ZeroBounce have a hosted MCP server.',
        `Do you clean one large file and nothing else? Take a service with an upload. MillionVerifier takes a file of up to 1 million addresses, and it returns the credit for catch-all and unknown results. From about ${n(340_000)} checks it also has the lowest price of the six. MX Probe has no upload, and at 60 checks a minute a list of ${n(100_000)} takes a little more than a day.`,
        'Do you worry about spam traps and people who complain? ZeroBounce has a status for them, and Bouncer has a score. No service finds them all.',
        'Do you not have the addresses yet? Hunter finds and checks them in one place.',
      ],
    },
    uncertain: {
      heading: 'What you pay when the answer is not certain',
      body: [
        'Each list has addresses with no certain answer: the domain accepts everything, or the server does not talk to the probe. Compare this rule, not only the list price.',
      ],
    },
    limits: {
      heading: 'What no service can do',
      body: [
        'An API asks the mail server the same question that a sender asks. Some servers answer yes to each address, some refuse to talk to an unknown computer, and some ask to try later. In these cases an honest answer is "not sure". Look at how a service names that answer, and what it costs.',
        'A mailbox that exists is also not a permission to write to it. Check the rules for the country of the person.',
      ],
    },
  },

  /** /zerobounce-alternatives. {p10} and {p100} are the prices of ZeroBounce. */
  alternatives: {
    title: 'ZeroBounce alternatives in 2026',
    lead: 'Five services that can do the job of ZeroBounce, and when to stay with it. We make MX Probe, one of the five. The facts were read on {date}.',
    description: `Five ZeroBounce alternatives in 2026: MX Probe, MillionVerifier, Bouncer, Emailable and Hunter, with prices for ${n(10_000)} and ${n(100_000)} checks, credit expiry, and when ZeroBounce is the better choice.`,
    prices: {
      heading: 'The prices',
      body: `ZeroBounce costs {p10} for ${n(10_000)} checks and {p100} for ${n(100_000)}. All five alternatives cost less at ${n(10_000)} checks, and four of the five cost less at ${n(100_000)}.`,
    },
    ours: `One call gives \`send\`, \`hold\` or \`kill\` with the reason, so an agent does not have to interpret a score. ${PACK} checks cost ${PRICE}, the lowest list price of the six at that size, and credits never expire. It has no file upload and no spam-trap flag, and its limit is 60 checks a minute.`,
    stay: {
      heading: 'When to stay with ZeroBounce',
      body: 'Stay if you use its spam-trap and abuse statuses, its inbox tests or its warmup. Those are the parts that a cheaper checker does not replace. The page [MX Probe vs ZeroBounce](/vs/zerobounce) has the full table and shows how the statuses read here.',
    },
  },
};
