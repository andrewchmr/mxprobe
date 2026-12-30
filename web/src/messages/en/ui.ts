// The words of the public pages: header, footer, landing page, status, calculator, forms. A text
// can have `code`, **bold** and [text](address) links; {names} are filled in by the page. Keep the
// addresses, the code and the {names} in a translation.
import { facts } from '../facts';

const { n, FREE, PACK, PRICE, PER_1000 } = facts('en');

export const ui = {
  meta: {
    title: 'MX Probe: email verification for agents',
    description: `Email verification API for AI agents and developers. One call returns send, hold or kill for an address, with the reason. ${FREE} free checks, then ${PRICE} per ${PACK}. Credits never expire.`,
  },
  nav: {
    docs: 'Docs',
    status: 'Status',
    pricing: 'Pricing',
    reference: 'API reference',
    dashboard: 'Dashboard',
    getKey: 'Get API key',
  },
  footer: {
    label: 'Site',
    product: 'Product',
    home: 'Home',
    useCases: 'Use cases',
    allUseCases: 'All use cases',
    docs: 'Docs',
    compare: 'Compare',
    best: 'Best verification APIs 2026',
    alternatives: 'ZeroBounce alternatives',
    calculator: 'Cost calculator',
    company: 'Company',
    about: 'About',
    contact: 'Contact',
    terms: 'Terms',
    privacy: 'Privacy',
    facts:
      'The probe never sends a message. Checked addresses are deleted after 24 hours. The engine and the command line tool are open source (MIT).',
    notice:
      'Built by [@andrewchmr](https://x.com/andrewchmr). MX Probe is not affiliated with the mail providers or the services that it is compared with.',
    /** The live line in the footer. */
    operational: 'All services are online',
    degraded: 'Some services are degraded',
    outage: 'Service outage',
  },
  landing: {
    title: 'Email checks for agents.',
    subtitle: 'Send, hold or kill.',
    lead: `Email verification API for AI agents and developers. One call says if an address can receive mail, and why. ${FREE} checks are free, then ${PRICE} per ${PACK}. Credits never expire. Failed requests are free.`,
    getKey: `Get a key, ${FREE} free checks`,
    readDocs: 'Read the docs',
    points: [
      {
        title: 'An instruction, not a score',
        text: 'Each address gets `send`, `hold` or `kill`, and one sentence with the reason. A `kill` needs proof: a syntax error, no mail server, or the server says that the mailbox does not exist. All rules are in [the docs](/docs/verdicts).',
      },
      {
        title: 'Credits that do not punish',
        text: 'Failed request: free. Syntax error: free. Duplicate in a call: free. Mail server that could not be reached: refunded. Credits never expire, and the balance stops at zero, never below.',
      },
      {
        title: 'Built for agents',
        text: 'A hosted [MCP server](/docs/mcp) that you connect with one address, a key with one call, an OpenAPI document, a [command line tool](/docs/cli) and a Node client. The probe never sends a message. The engine is [open source](https://github.com/andrewchmr/mxprobe).',
      },
    ],
    request: {
      title: 'One request, your way',
      text: 'The same check from a shell, from Node, from the command line tool, or as a tool that an agent calls over MCP. Same answer, same price, whichever way you ask.',
      tabs: 'Request by client',
      cli: 'Command line',
      copy: 'Copy',
      copied: 'Copied',
      copyLabel: 'Copy the request',
      response: 'response, the same on every route',
      keyTitle: `Get a key: ${FREE} free checks, no card`,
    },
    status: {
      title: 'Status',
      text: 'The API and the mailbox probe are checked each hour. The page has 90 days of history.',
      more: 'Per check, 90 days',
    },
    pricing: {
      title: 'Pricing',
      text: 'Buy a pack, use it at any pace. All packs land in one balance. One payment, no subscription. Prices are in US dollars.',
      after:
        'Rate limit: 60 checks a minute, up to 100 addresses in a call. Unused credits are refunded for 14 days. [All prices and rules](/pricing).',
    },
    faqTitle: 'Questions',
  },
  /** The table of packs, on the landing page and on /pricing. */
  packs: {
    pack: 'Pack',
    price: 'Price',
    checks: 'Checks',
    per: `Per ${n(1000)} checks`,
    free: 'Free',
    freeNote: 'once, no card',
    one: '1 pack',
    many: '{n} packs',
  },
  // The questions on the landing page. The page and the FAQPage JSON-LD read the same text.
  faq: [
    {
      q: 'What is MX Probe?',
      a: `MX Probe is an email verification API for AI agents and developers. You send an address and get one instruction: send, hold or kill, with the reason. It asks the mail server of the domain if the mailbox exists. It never sends a message. ${FREE} checks are free, then ${PRICE} per ${PACK}.`,
    },
    {
      q: 'What do send, hold and kill mean?',
      a: '**send**: the mail server accepted the mailbox. **hold**: the answer is not certain, for example a catch-all domain, a greylist, or a server that refused the probe; send only if you have a fallback. **kill**: the domain has no mail server, or the server said that the mailbox does not exist. A refusal of the probe never becomes a kill.',
    },
    {
      q: 'What does one check cost?',
      a: `One credit for each address with a valid syntax. An address with a syntax error costs nothing, a duplicate in the same call counts once, and a check whose mail server could not be reached is refunded. A pack is ${PACK} credits for ${PRICE}, or ${PER_1000} per ${n(1000)}.`,
    },
    {
      q: 'Is there a subscription?',
      a: 'No. You buy a pack when you need one. Credits never expire. At zero the API answers 402 with a payment link, and there is never an invoice for overage.',
    },
    {
      q: 'How do I use it from an agent?',
      a: 'Connect the hosted MCP server: `claude mcp add --transport http mxprobe https://api.mxprobe.dev/mcp`. You sign in and allow the connection in your browser; there is no key to copy. It also works in Claude.ai, ChatGPT, Cursor and Codex. The same tools also run on your machine with `npx mxprobe mcp`, and an agent can get its own API key with one call to `POST /v1/signup`.',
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
      a: 'Yes. Unused credits from a pack bought in the last 14 days are refunded on request. Write to hello@mxprobe.dev.',
    },
  ],
  status: {
    title: 'Status',
    description:
      'Live state of the MX Probe API and of the mailbox probe, checked each hour, with 90 days of history.',
    reading: 'Reading the status…',
    states: {
      operational: 'All systems operational',
      degraded: 'Degraded performance',
      outage: 'Outage',
      unknown: 'Status unknown',
    },
    checkNames: {
      api: { title: 'API', sub: 'The API answers a request.' },
      smtp_probe: {
        title: 'Mailbox probe',
        sub: 'The probe asks a real mail server and gets a definite answer.',
      },
    },
    lastCheckAt: 'Last check {when}.',
    noAnswer: 'The API did not answer.',
    how: 'The state comes from a check that runs each hour on our server: it calls the API, and it asks a mail server of Google about a mailbox. Same data as JSON: [api.mxprobe.dev/status](https://api.mxprobe.dev/status).',
    daily: 'Daily success, last {n} days',
    noData: 'no data',
    noNewData: 'no new data',
    successIn: 'success in {n} days',
    lastCheck: 'Last check',
    lastSuccess: 'Last success',
    never: 'never',
    checks: 'Checks',
    checksText:
      'The newest result of each check. The history of a check starts on the day that this page went online; a grey bar is a day with no data.',
    check: 'Check',
    days90: '90 days',
    newest: 'Newest result',
    noCheck: 'No check has run yet.',
    promise: 'What we promise',
    promises: [
      'The numbers on this page are what the check saw. A failed check is counted as a failure.',
      'A request that fails costs nothing.',
      'A check whose mail server could not be reached gives `hold`, and its credit is refunded in the same answer.',
      'There is no signed uptime guarantee. If you need one, write to [hello@mxprobe.dev](mailto:hello@mxprobe.dev).',
    ],
    incidents: 'Incidents',
    noIncidents: 'None recorded.',
  },
  calculator: {
    addresses: 'Addresses to check',
    range: 'From {min} to {max}.',
    sizes: 'Usual sizes',
    caption:
      '{n} checks, in US dollars. “Up to”: the service also sells sizes that we do not have here, so the real price can be lower.',
    service: 'Service',
    pay: 'You pay',
    per: `Per ${n(1000)} used`,
    upTo: 'up to {price}',
  },
  useCases: {
    title: 'What you can do with email verification',
    lead: 'Eight jobs for an email check, each with the calls it uses, what it costs and the limits to plan for.',
    description:
      'Use cases for an email verification API: AI agents, cold outreach, signup forms, list cleaning, CRM data, lead generation, newsletters and import checks, with calls and costs.',
    free: `${FREE} free checks, no card.`,
    getKey: 'Get a free key',
    readDocs: 'Read the docs',
    readMore: 'Read more',
    calls: 'Calls used',
    reference: 'Full API reference',
    more: 'More use cases',
    all: 'All use cases',
    tryTitle: 'Try it on your own addresses',
    tryText: `${FREE} free checks, no card. Credits never expire, and failed requests cost nothing.`,
  },
  feedback: {
    title: 'Send feedback',
    message: 'Message',
    placeholder: 'What would make you pay for this, or what stopped you?',
    email: 'Your email, if you want an answer',
    send: 'Send',
    sending: 'Sending…',
    done: 'Got it. Thank you.',
    failed: 'It did not work. Write to hello@mxprobe.dev.',
  },
  /** The copy button of a code block on a text page. */
  copy: 'Copy',
  copied: 'Copied',
};

export type Ui = typeof ui;
