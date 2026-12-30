// The prose of the About and Contact pages, as data, and the shape of each text page.
import { API, EMAIL, FREE_CREDITS, GITHUB, PACK_CREDITS, PACK_USD, SITE, num } from './site';

export interface Section {
  heading: string;
  /** An optional anchor (id) for the section, so a link can open the page at it. */
  id?: string;
  body: string[];
  /** An optional table after the paragraphs. Cells take `code` and [text](href) links, as the
   *  paragraphs do. */
  table?: { head: string[]; rows: string[][] };
  /** Optional paragraphs after the table. */
  after?: string[];
}

/** A text page: its title, the line under it, the meta description and the sections. */
export interface ProseText {
  title: string;
  lead: string;
  description: string;
  sections: Section[];
}

export const about: ProseText = {
  title: 'About MX Probe',
  lead: 'What it is, why it exists, and what it does not do.',
  description:
    'What MX Probe is, why it exists, how billing works, and what an email verification API cannot tell you.',
  sections: [
    {
      heading: 'What this is',
      body: [
        `MX Probe is an email verification API. You send an address, and you get one instruction: \`send\`, \`hold\` or \`kill\`, with the reason in one sentence. Behind it are two steps: a check of the domain in DNS, and a question to the mail server of the domain about the mailbox. It is sold as prepaid packs: one credit is one address checked, credits never expire, and there is no subscription.`,
        `It is built for two kinds of caller. Developers who want a clear answer and not a score, and AI agents, which can get a key with one call, use an [MCP server](/docs/mcp), and read the [OpenAPI document](${SITE}/openapi.json). The engine and the command line tool are open source on [GitHub](${GITHUB}), with the MIT licence.`,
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
        `The first ${FREE_CREDITS} checks are free, with no card. Then you buy packs: ${num(PACK_CREDITS)} checks for $${PACK_USD}. All packs land in one balance that every key on the account uses. An address with a syntax error costs nothing, a duplicate in one call counts once, and a check whose mail server could not be reached is refunded. The balance stops at zero: the API answers 402 with a link to buy more, and there is never an invoice for overage.`,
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

export const contact: ProseText = {
  title: 'Contact',
  lead: `One address for everything: ${EMAIL}. It reaches a person.`,
  description: `How to reach MX Probe: ${EMAIL} for questions, refunds, limits and security reports, and a form for feedback.`,
  sections: [
    {
      heading: 'Email',
      body: [
        `Write to [${EMAIL}](mailto:${EMAIL}). It reaches a person, not a queue. Questions before you buy, refunds, a wrong verdict, a higher rate limit and invoices all go to the same place.`,
        'If a verdict looks wrong, include the full answer of the API for that address and the time. The `reason` field says what the mail server answered. The addresses are deleted from our log after 24 hours, so write on the same day if you can.',
      ],
    },
    {
      heading: 'Before you write',
      body: [
        `If the API answers with errors, look at the [status page](/status) first, or read [${API.replace('https://', '')}/status](${API}/status) for the same numbers as JSON.`,
        `Prices, credits, endpoints and limits are in the [docs](/docs), and in one file at [llms-full.txt](${SITE}/llms-full.txt) if you want to give all of it to an agent.`,
      ],
    },
    {
      heading: 'Refunds',
      body: [
        `Unused credits from a pack bought in the last 14 days are refunded on request. Send the request to ${EMAIL} from the address on the account.`,
      ],
    },
    {
      heading: 'Security',
      body: [
        `Report a vulnerability to ${EMAIL}. The machine-readable policy is at [security.txt](${SITE}/.well-known/security.txt). Please do not run load tests against the production API; ask first.`,
      ],
    },
  ],
};
