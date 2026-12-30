// One source for the facts that appear on the landing page, in the JSON-LD, on the text pages and
// in the text views for agents, so the surfaces cannot differ.

export const SITE = 'https://mxprobe.dev';
/** The address that the texts show. */
export const API = 'https://api.mxprobe.dev';
/** The API that the sign-in, the dashboard and the status page call from the browser. */
export const API_CALLS = (process.env.NEXT_PUBLIC_MXPROBE_API || API).replace(/\/$/, '');
export const EMAIL = 'hello@mxprobe.dev';
export const GITHUB = 'https://github.com/andrewchmr/mxprobe';

export const PACK_CREDITS = 10_000;
export const PACK_USD = 9;
export const FREE_CREDITS = 100;

/** The card of a page that sets its own openGraph: metadata merges shallowly, so it needs one. */
export const ogImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'MX Probe: email verification for agents. One call returns send, hold or kill, with the reason.',
};

export const num = (n: number) => n.toLocaleString('en-US');

export interface Pack {
  name: string;
  /** How many packs of 10,000. Zero is the free start. */
  packs: number;
  price: string;
  credits: string;
  per: string;
}

const pack = (name: string, packs: number): Pack => ({
  name,
  packs,
  price: `$${num(packs * PACK_USD)}`,
  credits: num(packs * PACK_CREDITS),
  per: '$0.90 per 1k',
});

// One price for each size: a pack is 10,000 checks for 9 USD, and a payment has 1 to 100 packs.
export const packs: Pack[] = [
  { name: 'Free', packs: 0, price: '$0', credits: num(FREE_CREDITS), per: 'once, no card' },
  pack('1 pack', 1),
  pack('5 packs', 5),
  pack('10 packs', 10),
  pack('100 packs', 100),
];

export interface Qa {
  q: string;
  a: string;
}

// The questions on the landing page. The page and the FAQPage JSON-LD read the same text.
export const faq: Qa[] = [
  {
    q: 'What is MX Probe?',
    a: 'MX Probe is an email verification API for AI agents and developers. You send an address and get one instruction: send, hold or kill, with the reason. It asks the mail server of the domain if the mailbox exists. It never sends a message. 100 checks are free, then 9 USD per 10,000.',
  },
  {
    q: 'What do send, hold and kill mean?',
    a: 'send: the mail server accepted the mailbox. hold: the answer is not certain, for example a catch-all domain, a greylist, or a server that refused the probe; send only if you have a fallback. kill: the domain has no mail server, or the server said that the mailbox does not exist. A refusal of the probe never becomes a kill.',
  },
  {
    q: 'What does one check cost?',
    a: 'One credit for each address with a valid syntax. An address with a syntax error costs nothing, a duplicate in the same call counts once, and a check whose mail server could not be reached is refunded. A pack is 10,000 credits for 9 USD.',
  },
  {
    q: 'Is there a subscription?',
    a: 'No. You buy a pack when you need one. Credits never expire. At zero the API answers 402 with a payment link, and there is never an invoice for overage.',
  },
  {
    q: 'How do I use it from an agent?',
    a: 'Add the MCP server with one line: claude mcp add mxprobe -- npx -y mxprobe mcp. The agent can also get its own API key with one call to POST /v1/signup. There is an OpenAPI document, a command line tool and a Node client.',
  },
  {
    q: 'Can an agent pay?',
    a: 'No. When the credits are used, the agent gets a payment link for its operator. A person opens the link and pays by card at Stripe, and the credits land on the account.',
  },
  {
    q: 'Does the check send an email?',
    a: 'No. The probe opens a connection to the mail server, names the recipient, reads the answer and disconnects before any message is sent.',
  },
  {
    q: 'What happens to the addresses that I check?',
    a: 'They are in a log for 24 hours for debugging, and then they are deleted. They go to no other company: only the mail server of the address sees the address.',
  },
  {
    q: 'What can it not tell me?',
    a: 'A catch-all domain accepts each address, so no check can tell if one mailbox exists there. Some mail servers do not answer a probe. In these cases you get hold and the reason, not a guess.',
  },
  {
    q: 'Can I get a refund?',
    a: `Yes. Unused credits from a pack bought in the last 14 days are refunded on request. Write to ${EMAIL}.`,
  },
];
