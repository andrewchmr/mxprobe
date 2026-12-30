// The text pages: about, contact, pricing and the cost calculator. The same marks as in ui.ts: a
// text can have `code`, **bold** and [text](address) links. Keep the addresses and the code.
import type { ProseText } from '@/lib/prose';
import { facts } from '../facts';

const { n, usd, usd2, FREE, PACK, PRICE, PER_1000 } = facts('en');

const about: ProseText = {
  title: 'About MX Probe',
  lead: 'What it is, why it exists, and what it does not do.',
  description:
    'What MX Probe is, why it exists, how billing works, and what an email verification API cannot tell you.',
  sections: [
    {
      heading: 'What this is',
      body: [
        'MX Probe is an email verification API. You send an address, and you get one instruction: `send`, `hold` or `kill`, with the reason in one sentence. Behind it are two steps: a check of the domain in DNS, and a question to the mail server of the domain about the mailbox. It is sold as prepaid packs: one credit is one address checked, credits never expire, and there is no subscription.',
        'It is built for two kinds of caller. Developers who want a clear answer and not a score, and AI agents, which can get a key with one call, use an [MCP server](/docs/mcp), and read the [OpenAPI document](https://mxprobe.dev/openapi.json). The engine and the command line tool are open source on [GitHub](https://github.com/andrewchmr/mxprobe), with the MIT licence.',
      ],
    },
    {
      heading: 'Why it exists',
      body: [
        'An outreach agent of the author sent a few thousand cold emails, and hundreds of them bounced, some of them days later. A part of those addresses was on domains that cannot receive mail at all: a check of one second finds that. The rest were mailboxes that no longer existed.',
        'The checker, run over the same list afterwards, would have stopped about half of the bounces, and it cleared every address that was delivered. That is the rule of the product: a `kill` needs proof. If the mail server refuses the probe, asks to try later, or accepts every address, the answer is `hold` and the reason, not a guess.',
      ],
    },
    {
      heading: 'How billing works',
      body: [
        `The first ${FREE} checks are free, with no card. Then you buy packs: ${PACK} checks for ${PRICE}. All packs land in one balance that every key on the account uses. An address with a syntax error costs nothing, a duplicate in one call counts once, and a check whose mail server could not be reached is refunded. The balance stops at zero: the API answers 402 with a link to buy more, and there is never an invoice for overage.`,
        'All prices and rules are on the [pricing page](/pricing).',
      ],
    },
    {
      heading: 'What it is not',
      body: [
        'It is not a list cleaner with a file upload: you call it from code, from a shell or from an agent. It does not find addresses. It does not mark spam traps or people who complain. It cannot tell if one mailbox exists on a catch-all domain, because such a domain accepts each address; no service can know that from the mail server alone.',
        'It also does not tell you if you may write to a person. A mailbox that exists is not a permission.',
      ],
    },
  ],
};

const contact: ProseText = {
  title: 'Contact',
  lead: 'One address for everything: hello@mxprobe.dev. It reaches a person.',
  description:
    'How to reach MX Probe: hello@mxprobe.dev for questions, refunds, limits and security reports, and a form for feedback.',
  sections: [
    {
      heading: 'Email',
      body: [
        'Write to [hello@mxprobe.dev](mailto:hello@mxprobe.dev). It reaches a person, not a queue. Questions before you buy, refunds, a wrong verdict, a higher rate limit and invoices all go to the same place.',
        'If a verdict looks wrong, include the full answer of the API for that address and the time. The `reason` field says what the mail server answered. The addresses are deleted from our log after 24 hours, so write on the same day if you can.',
      ],
    },
    {
      heading: 'Before you write',
      body: [
        'If the API answers with errors, look at the [status page](/status) first, or read [api.mxprobe.dev/status](https://api.mxprobe.dev/status) for the same numbers as JSON.',
        'Prices, credits, endpoints and limits are in the [docs](/docs), and in one file at [llms-full.txt](https://mxprobe.dev/llms-full.txt) if you want to give all of it to an agent.',
      ],
    },
    {
      heading: 'Refunds',
      body: [
        'Unused credits from a pack bought in the last 14 days are refunded on request. Send the request to hello@mxprobe.dev from the address on the account.',
      ],
    },
    {
      heading: 'Security',
      body: [
        'Report a vulnerability to hello@mxprobe.dev. The machine-readable policy is at [security.txt](https://mxprobe.dev/.well-known/security.txt). Please do not run load tests against the production API; ask first.',
      ],
    },
  ],
};

/** /pricing. The page puts the table of packs under the first section. */
const pricing: ProseText = {
  title: `Pricing: ${PRICE} per ${PACK} checks`,
  lead: `Prepaid packs. One credit is one address checked. The first ${FREE} checks are free, and credits never expire.`,
  description: `MX Probe pricing: ${FREE} free checks, then ${PRICE} per ${PACK} email verifications (${PER_1000} per ${n(1000)}). One payment, no subscription, credits never expire.`,
  sections: [
    {
      heading: 'Packs',
      body: [
        `One pack is ${PACK} checks for ${PRICE}. The price for each check is the same at each size, so there is no reason to buy more than you need. One payment has 1 to 100 packs. All packs land in one balance, which every key on the account uses. There is no subscription and no monthly limit.`,
      ],
    },
    {
      heading: 'What one item costs',
      body: [
        'You pay for a check, not for a request. A call with 100 addresses costs 100 credits.',
      ],
      table: {
        head: ['Item', 'Credits'],
        rows: [
          ['Address with a valid syntax: `send`, `hold` or `kill`', '1'],
          ['Address with a syntax error', '0'],
          ['The same address again in one call', '0'],
          ['Address whose mail server could not be reached', '1, refunded in the same answer'],
          ['Request that fails (any status other than 200)', '0'],
          ['DNS check on your own machine, with the CLI or the local MCP server', '0'],
        ],
      },
    },
    {
      heading: 'What is free',
      body: [
        `Your first ${FREE} checks: once per IP address in 30 days and once per company domain, with no card.`,
        'The DNS check in the [command line tool](/docs/cli) and in the [local MCP server](/docs/mcp). It runs on your machine, it needs no key, and it finds the domains that cannot receive mail. With `--hosted`, only the addresses that pass it use credits.',
      ],
    },
    {
      heading: 'Rate limits',
      body: [
        `Each account has 60 checks a minute. One call takes up to 100 addresses. Above the limit the API answers 429 with a \`Retry-After\` header and charges nothing. At this speed, ${PACK} checks take a little under 3 hours. Write to [hello@mxprobe.dev](mailto:hello@mxprobe.dev) if you need more.`,
      ],
    },
    {
      heading: 'Examples',
      body: [
        `A signup form with ${n(3000)} new addresses a month: one ${PRICE} pack lasts more than 3 months.`,
        `An outreach agent that checks 500 addresses each working day, 22 days a month: ${n(11_000)} credits, or ${usd2(9.9)} a month.`,
        `An old list with ${n(50_000)} contacts: 5 packs, ${usd(45)}, once.`,
        'The [cost calculator](/email-verification-cost-calculator) gives the price for your own number at six services.',
      ],
    },
    {
      heading: 'Payment and refunds',
      body: [
        'Buy a pack in the [dashboard](/dashboard/billing), with `npx mxprobe buy`, or with the payment link that the API gives. Card checkout runs on Stripe, and the credits land as soon as Stripe confirms the payment, usually in seconds. Prices are in US dollars.',
        'An agent cannot pay. At zero balance the API answers 402 with a payment link, and the agent shows it to its operator.',
        'Unused credits from a pack bought in the last 14 days are refunded on request to [hello@mxprobe.dev](mailto:hello@mxprobe.dev). Used credits are not refunded. The [terms](/terms) give the full rules.',
      ],
    },
  ],
};

/** /email-verification-cost-calculator. {date} is the day when the prices were read. */
const calculator: ProseText = {
  title: 'Email verification cost calculator',
  lead: 'Type the number of addresses, and see what six services cost. The prices were read on {date} from the page of each service. We make MX Probe, one of the six.',
  description: `What it costs to verify ${n(1000)}, ${n(10_000)}, ${n(100_000)} or your own number of email addresses at MX Probe, MillionVerifier, Bouncer, Emailable, Hunter and ZeroBounce.`,
  sections: [
    {
      heading: 'How it is calculated',
      body: [
        `For each service we have the smallest size that you can buy, the price for ${n(10_000)} and the price for ${n(100_000)}. For MillionVerifier and Emailable we also have the sizes up to 1 million. The calculator covers your number with these sizes at the lowest price. That is why ${n(1000)} checks cost the same as ${n(10_000)} at a service whose smallest pack is ${n(10_000)}.`,
        `The other services also sell sizes between these. For some numbers the table says “up to”: their real price can be lower. Above ${n(100_000)} most of them give a discount. Open the price page of the service before you decide.`,
      ],
    },
    {
      heading: 'What the table does not show',
      body: [
        'What a result costs when it is not certain. MillionVerifier returns the credit for catch-all and unknown results by default, and the others do not charge for `unknown`. MX Probe charges one credit for a `hold`, and refunds only a server that it could not reach.',
        'Free checks each month: ZeroBounce and Hunter give some. For a small number of addresses, those can be enough.',
        `MX Probe is not the lowest price at each size. From about ${n(340_000)} checks MillionVerifier costs less: 1 million checks are ${usd(449)} there and ${usd(900)} here. For ${n(1000)} checks or fewer, Bouncer has a pack of ${usd(8)}.`,
        `The time. MX Probe has a limit of 60 checks a minute: ${n(10_000)} checks take a little under 3 hours.`,
      ],
    },
    {
      heading: 'Compare more than the price',
      body: [
        'The page [the best email verification APIs](/best-email-verification-api) compares the six on limits, statuses and MCP. Each service also has its own page: [ZeroBounce](/vs/zerobounce), [Hunter](/vs/hunter), [MillionVerifier](/vs/millionverifier), [Emailable](/vs/emailable) and [Bouncer](/vs/bouncer).',
      ],
    },
  ],
};

export const pages = {
  about,
  contact,
  pricing,
  calculator,
  /** One short line about the rule of each service, in the table of the calculator. */
  rules: {
    mxprobe: `Packs of ${n(10_000)}. Credits never expire.`,
    millionverifier: `Smallest pack ${n(10_000)}. Credits never expire.`,
    bouncer: 'Pay as you go. Credits never expire.',
    emailable: 'Pay as you go. Credits never expire.',
    hunter: 'A plan for 12 months that renews; credits last 12 months.',
    zerobounce: `Pay as you go. Smallest pack ${n(2000)}.`,
  },
};

export type Pages = typeof pages;
