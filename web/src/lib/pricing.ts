// The pricing page, as data: /pricing. The table is made from `packs` in site.ts, the data of the
// landing page and of its JSON-LD, so they cannot disagree. The rules follow the server
// (server/src/app.ts) and docs/credits; the refund sentence is the one in /terms.
import type { ProseText } from './pages';
import { EMAIL, FREE_CREDITS, PACK_CREDITS, PACK_USD, num, packs } from './site';

const PER_THOUSAND = `$${((PACK_USD / PACK_CREDITS) * 1000).toFixed(2)}`;

export const pricing: ProseText = {
  title: `Pricing: $${PACK_USD} per ${num(PACK_CREDITS)} checks`,
  lead: `Prepaid packs. One credit is one address checked. The first ${FREE_CREDITS} checks are free, and credits never expire.`,
  description: `MX Probe pricing: ${FREE_CREDITS} free checks, then $${PACK_USD} per ${num(PACK_CREDITS)} email verifications (${PER_THOUSAND} per 1,000). One payment, no subscription, credits never expire.`,
  sections: [
    {
      heading: 'Packs',
      body: [
        `One pack is ${num(PACK_CREDITS)} checks for $${PACK_USD}. The price for each check is the same at each size, so there is no reason to buy more than you need. One payment has 1 to 100 packs. All packs land in one balance, which every key on the account uses. There is no subscription and no monthly limit.`,
      ],
      table: {
        head: ['Pack', 'Price', 'Checks', 'Per 1,000 checks'],
        rows: packs.map((p) => [
          p.name,
          p.price,
          p.credits,
          p.packs ? PER_THOUSAND : 'once, no card',
        ]),
      },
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
          ['DNS check on your own machine, with the CLI or the MCP server', '0'],
        ],
      },
    },
    {
      heading: 'What is free',
      body: [
        `Your first ${FREE_CREDITS} checks: once per IP address in 30 days and once per company domain, with no card.`,
        'The DNS check in the [command line tool](/docs/cli) and in the [MCP server](/docs/mcp). It runs on your machine, it needs no key, and it finds the domains that cannot receive mail. With `--hosted`, only the addresses that pass it use credits.',
      ],
    },
    {
      heading: 'Rate limits',
      body: [
        `Each account has 60 checks a minute. One call takes up to 100 addresses. Above the limit the API answers 429 with a \`Retry-After\` header and charges nothing. At this speed, ${num(PACK_CREDITS)} checks take a little under 3 hours. Write to [${EMAIL}](mailto:${EMAIL}) if you need more.`,
      ],
    },
    {
      heading: 'Examples',
      body: [
        `A signup form with 3,000 new addresses a month: one $${PACK_USD} pack lasts more than 3 months.`,
        `An outreach agent that checks 500 addresses each working day, 22 days a month: 11,000 credits, or $9.90 a month.`,
        'An old list with 50,000 contacts: 5 packs, $45, once.',
        'The [cost calculator](/email-verification-cost-calculator) gives the price for your own number at six services.',
      ],
    },
    {
      heading: 'Payment and refunds',
      body: [
        'Buy a pack in the [dashboard](/dashboard/billing), with `npx mxprobe buy`, or with the payment link that the API gives. Card checkout runs on Stripe, and the credits land as soon as Stripe confirms the payment, usually in seconds. Prices are in US dollars.',
        'An agent cannot pay. At zero balance the API answers 402 with a payment link, and the agent shows it to its operator.',
        `Unused credits from a pack bought in the last 14 days are refunded on request to [${EMAIL}](mailto:${EMAIL}). Used credits are not refunded. The [terms](/terms) give the full rules.`,
      ],
    },
  ],
};
