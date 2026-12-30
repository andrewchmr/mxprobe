// The use case pages, as data: /use-cases (the index) and /use-cases/<slug>. A reader who arrives
// with a job finds the calls, the cost and the limits for that job on one page. The numbers must
// follow the server (server/src/app.ts) and site.ts. The same data renders as HTML and as Markdown
// (lib/llms.ts).
import type { Section } from './pages';
import { FREE_CREDITS, PACK_CREDITS, PACK_USD, num } from './site';

export interface UseCase {
  slug: string;
  /** The H1 and the card title. */
  title: string;
  /** One sentence on the card and in the related list. */
  short: string;
  /** The line under the H1. */
  lead: string;
  /** The meta description. */
  description: string;
  sections: Section[];
  /** The endpoints and commands that the page uses. */
  endpoints: string[];
  /** Slugs of three other use cases. */
  related: string[];
}

export const useCaseWords = {
  title: 'What you can do with email verification',
  lead: 'Eight jobs for an email check, each with the calls it uses, what it costs and the limits to plan for.',
  description:
    'Use cases for an email verification API: AI agents, cold outreach, signup forms, list cleaning, CRM data, lead generation, newsletters and import checks, with calls and costs.',
  free: `${FREE_CREDITS} free checks, no card.`,
};

const PACK = `$${PACK_USD} for ${num(PACK_CREDITS)} checks`;

const list: UseCase[] = [
  {
    slug: 'ai-agents',
    title: 'Email checks for AI agents',
    short: 'Give an agent a tool that says send, hold or kill before it writes to an address.',
    lead: 'An agent that sends mail needs a clear instruction, not a score. One tool call gives send, hold or kill, with the reason.',
    description:
      'Give an AI agent an email verification tool: an MCP server, a key by API, and one answer for each address: send, hold or kill.',
    sections: [
      {
        heading: 'The problem',
        body: [
          'Agents find addresses on web pages, build them from a name and a domain, or take them from an old file. Many of these do not exist. The bounces come later, when the agent has already moved on, and they hurt the reputation of your domain.',
        ],
      },
      {
        heading: 'How it works',
        body: [
          'Add the MCP server. It runs on your machine and has five tools: `verify_email`, `verify_batch`, `signup`, `balance` and `buy_credits`.',
          '```text\nclaude mcp add mxprobe -- npx -y mxprobe mcp\n```',
          'Then give the agent one rule: before each send, check the address. `send` means go. `hold` means ask me, or use another channel. `kill` means never write to it. The [guide for agents](/docs/agents) has the text to paste.',
        ],
      },
      {
        heading: 'The key and the payment',
        body: [
          'The agent can get a key itself: `POST /v1/signup` with your address returns a key, and the key also comes to you by mail. The agent cannot pay. When the credits are used, the answer has a payment link, and the agent shows it to you.',
          `Without a key the tools still work: the DNS check runs on your machine for free, and finds the domains that cannot receive mail. The mailbox check costs 1 credit, ${PACK}.`,
        ],
      },
    ],
    endpoints: ['verify_email', 'verify_batch', 'POST /v1/signup', 'POST /v1/verify'],
    related: ['cold-outreach', 'lead-generation', 'crm-data'],
  },
  {
    slug: 'cold-outreach',
    title: 'Fewer bounces in cold outreach',
    short: 'Check each address before the first message, so that bounces do not hurt your domain.',
    lead: 'Mail providers watch how many of your messages bounce. Check each address before the first message, and remove the ones that cannot receive mail.',
    description:
      'Check cold outreach addresses before you send. MX Probe finds domains without a mail server and mailboxes that do not exist, for $9 per 10,000 checks.',
    sections: [
      {
        heading: 'The problem',
        body: [
          'This is the job that MX Probe was made for. An outreach agent of the author sent a few thousand cold emails and hundreds bounced, some of them days later. The checker, run over the same list afterwards, would have stopped about half of the bounces, and it cleared every address that was delivered.',
          'The other half is the honest limit: some servers accept each address and send the bounce later. For those you get `hold`.',
        ],
      },
      {
        heading: 'How it works',
        body: [
          'Send up to 100 addresses in one call to `POST /v1/verify`. Put the `send` addresses in the sequence, and drop the `kill` addresses.',
          'Treat `hold` with care: send in small groups, look at the bounces, and stop if they come. The field `checks.catch_all` tells you if the domain accepts each address, and `reason` says what the server answered.',
        ],
      },
      {
        heading: 'What it costs',
        body: [
          `One credit for each address: ${PACK}. A sequence with 2,000 new contacts a month uses one pack in five months. Credits never expire.`,
          'A check does not tell you if you may write to a person. That depends on the law of the country and on how you got the address.',
        ],
      },
    ],
    endpoints: ['POST /v1/verify', 'GET /v1/balance'],
    related: ['ai-agents', 'lead-generation', 'list-cleaning'],
  },
  {
    slug: 'signup-forms',
    title: 'Check addresses at signup',
    short: 'Catch a typing error in the domain while the person is still on the page.',
    lead: 'A person who types the wrong address never gets your confirmation mail. Check the address when they send the form, while they can still correct it.',
    description:
      'Verify email addresses in a signup form: catch wrong domains and missing mailboxes before you create the account. One call from your server.',
    sections: [
      {
        heading: 'How it works',
        body: [
          'Call `POST /v1/verify` with one address from your server when the form comes in. Never call it from the browser: the key would be visible to everybody.',
          'On `kill`, show the field again with a short message, for example "This address cannot receive mail. Is it correct?". On `send` and `hold`, continue.',
        ],
      },
      {
        heading: 'Rules that keep real people in',
        body: [
          'Do not refuse a `hold`. Many company domains accept each address, and some servers ask an unknown sender to come back later. A real person can be behind each of them.',
          'Set a time limit on the call, and accept the address if the answer is late or if the API fails. A form must not depend on another service.',
          'Keep your confirmation mail. The check says that the mailbox exists; it does not say that it belongs to the person.',
        ],
      },
      {
        heading: 'Cost and limits',
        body: [
          `One credit for each address: ${PACK}. An address with a syntax error is free. An account has 60 checks a minute, with up to 100 at once. Write to us if your form gets more.`,
        ],
      },
    ],
    endpoints: ['POST /v1/verify'],
    related: ['newsletters', 'crm-data', 'import-checks'],
  },
  {
    slug: 'list-cleaning',
    title: 'Clean an old email list',
    short: 'Find the dead addresses in an old list before you use it again.',
    lead: 'People change jobs and companies close. Check an old list one time before you send to it, and remove what is dead.',
    description:
      'Clean an old email list from the command line or by API: remove dead domains for free, then check the mailboxes for $9 per 10,000.',
    sections: [
      {
        heading: 'How it works',
        body: [
          'Start with the free step. The command line tool checks each domain in DNS on your machine, with no key, and finds the domains that cannot receive mail.',
          '```text\nnpx mxprobe check --file list.txt\n```',
          'Then check the mailboxes that are left: send groups of 100 addresses to `POST /v1/verify`. The [batch page](/docs/batch) has a loop that you can copy. For a list of up to 100 addresses, `--hosted` does both steps in one command, and the dead domains use no credits.',
        ],
      },
      {
        heading: 'How long it takes',
        body: [
          'An account has 60 checks a minute. 1,000 addresses take about 17 minutes, 10,000 a little under 3 hours, and 100,000 about 28 hours. When you get a 429 answer, wait for the time in `retry_after_seconds` and send the same group again: a refused call costs nothing.',
          'There is no file upload. If you have one very large file and want the result in an hour, [another service](/best-email-verification-api) is a better choice.',
        ],
      },
      {
        heading: 'What it costs',
        body: [
          'A list with 50,000 addresses is 5 packs: $45, once. The same address two times in one call counts once. A server that could not be reached is refunded.',
        ],
      },
    ],
    endpoints: ['npx mxprobe check --file', 'POST /v1/verify'],
    related: ['newsletters', 'crm-data', 'cold-outreach'],
  },
  {
    slug: 'crm-data',
    title: 'Keep the addresses in your CRM correct',
    short: 'Check contacts on a schedule, and mark the people who left the company.',
    lead: 'A contact that was correct last year can be dead today. Check a part of your CRM each week, and mark what changed.',
    description:
      'Check CRM contacts on a schedule with an email verification API, and mark the mailboxes that no longer exist.',
    sections: [
      {
        heading: 'How it works',
        body: [
          'Run a script each week. Take the contacts that you did not check in the last 6 months, send them in groups of 100 to `POST /v1/verify`, and save `action`, `reason` and the date in the contact.',
          'When a contact changes from `send` to `kill`, the person has probably left. That is a signal for the owner of the account, not only for the mail tool.',
        ],
      },
      {
        heading: 'What to store',
        body: [
          'Store the `action` and the date. Do not delete a contact on a `kill`: the person still exists, only the mailbox does not. Check a `hold` again after some days, because a server that asked to wait can give an answer later.',
        ],
      },
      {
        heading: 'What it costs',
        body: [
          `20,000 contacts, checked two times a year, are 40,000 checks: 4 packs, $36 a year. ${PACK}, and credits never expire.`,
        ],
      },
    ],
    endpoints: ['POST /v1/verify'],
    related: ['list-cleaning', 'import-checks', 'lead-generation'],
  },
  {
    slug: 'lead-generation',
    title: 'Confirm addresses that you guessed',
    short: 'You know the name and the company. Find out which form of the address exists.',
    lead: 'You know the name and the domain, but not the form of the address. Check the usual forms, and use the one that the mail server accepts.',
    description:
      'Check guessed business email addresses: send the usual name patterns to one call and keep the address that the mail server accepts.',
    sections: [
      {
        heading: 'How it works',
        body: [
          'Make the usual forms: `anna.smith@`, `asmith@`, `anna@` and so on. Send them in one call. If one is `send` and the others are `kill`, you have the address.',
          'If all of them are `hold` and `checks.catch_all` is `true`, the domain accepts each address, and no check can tell you which form is correct. Do not send to all of them. Use another channel.',
        ],
      },
      {
        heading: 'What it costs',
        body: [
          `Each form is one check. 6 forms for 1,000 people are 6,000 credits: less than one pack, ${PACK}. If the domain has no mail server, the free DNS check of the command line tool finds that before you use a credit.`,
        ],
      },
      {
        heading: 'Rules',
        body: [
          'An address of a person is personal data in many countries, also when you guessed it. Have a reason to use it, tell the person where you got it, and stop when they ask.',
        ],
      },
    ],
    endpoints: ['POST /v1/verify'],
    related: ['cold-outreach', 'ai-agents', 'crm-data'],
  },
  {
    slug: 'newsletters',
    title: 'Check a newsletter list before a big send',
    short:
      'Remove the dead addresses before a big send, and pay your mail tool for fewer contacts.',
    lead: 'Most mail tools bill by contact, and they watch your bounce rate. Remove the dead addresses before a big send.',
    description:
      'Check newsletter subscribers before a big send: remove dead mailboxes, protect the bounce rate, and pay for fewer contacts.',
    sections: [
      {
        heading: 'How it works',
        body: [
          'Export the subscribers who did not open a message for some months. They are the ones where a dead mailbox is probable. Check them in groups of 100, and remove the `kill` addresses from the list.',
          'Keep the `hold` addresses if the person confirmed their address when they subscribed. A confirmed address on a catch-all domain is a real one.',
        ],
      },
      {
        heading: 'Before you import into a new tool',
        body: [
          'A new mail tool looks closely at your first sends. Check the list before the import, so that the first send has few bounces.',
        ],
      },
      {
        heading: 'What it costs',
        body: [`${PACK}. A list of 25,000 needs 3 packs, $27, and 5,000 checks are left over.`],
      },
    ],
    endpoints: ['POST /v1/verify'],
    related: ['list-cleaning', 'signup-forms', 'cold-outreach'],
  },
  {
    slug: 'import-checks',
    title: 'Check files that your customers import',
    short: 'Your customers import contacts into your product. Show them the bad rows first.',
    lead: 'Your customers import contacts into your product, and your domain sends the mail. Show them the bad rows before the import ends.',
    description:
      'Check imported contacts inside your own product: call the email verification API for each file and show the rows that cannot receive mail.',
    sections: [
      {
        heading: 'How it works',
        body: [
          'When a customer uploads a file, send the addresses in groups of 100 to `POST /v1/verify` from a background job. Show the `kill` rows with the `reason`, which is a sentence that a person can read.',
          'The free DNS check is also a library: `mxprobe-core` runs in your own Node process with no key, and finds dead domains before you use a credit.',
        ],
      },
      {
        heading: 'One key for each part of your product',
        body: [
          'An account has up to 10 keys, and all of them use one balance. Make one key for production and one for tests, and revoke one without a stop for the other. The [usage page](/dashboard/usage) shows the checks for each day.',
        ],
      },
      {
        heading: 'Limits',
        body: [
          'The limit of 60 checks a minute is for the account, not for a key. If your customers import large files, put the calls in a queue and use `retry_after_seconds`. Write to us if you need more.',
        ],
      },
    ],
    endpoints: ['POST /v1/verify', 'GET /v1/balance'],
    related: ['signup-forms', 'list-cleaning', 'crm-data'],
  },
];

/** Page order: the order of the cards on the index. */
export const USE_CASE_SLUGS = list.map((c) => c.slug);

export const useCases: Record<string, UseCase> = Object.fromEntries(list.map((c) => [c.slug, c]));
