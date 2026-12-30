// The terms and the privacy policy. The English text is the one that counts; each translation says
// so (`translation`). SAME CLAUSES, SAME ORDER in each language. {date} is the day of the last
// change: TERMS_UPDATED and PRIVACY_UPDATED in site/legal.tsx.
//
// The rows of the privacy table follow the tables of the server (server/src/db.ts) and the access
// log in deploy/Caddyfile. A new table there is a new row here.
import type { LegalText } from '@/lib/prose';

const terms: LegalText = {
  title: 'Terms of service',
  description: 'The terms for using the MX Probe API and site.',
  intro:
    'Last updated {date}. Plain words on purpose. If a line is unclear, write to hello@mxprobe.dev.',
  sections: [
    {
      heading: '1. What the service is',
      blocks: [
        'MX Probe ("the service", "we") is an HTTP API that checks if an email address can receive mail. It reads the DNS records of the domain and asks the mail server of the domain about the mailbox. It never sends a message to the address. The service is operated by the seller named on your receipt. The command line tool, the local MCP server and the engine are open source under the MIT licence, and that licence applies to them.',
      ],
    },
    {
      heading: '2. Your account and keys',
      blocks: [
        [
          'You sign in with an email address or with a Google account. You are responsible for every request made with a key of your account, also when an agent or a connected app makes it.',
          'Keep keys secret. Revoke a key in the dashboard the moment you think it leaked; you can make a new one at once.',
          'If you allow an app to connect to your account, it gets its own key and uses your credits. You can revoke that key in the dashboard at any time.',
          'One person or one company per account. Do not make more accounts to get more free checks.',
        ],
      ],
    },
    {
      heading: '3. Credits and payment',
      blocks: [
        [
          'Credits are prepaid. One credit is one address checked. An address with a syntax error costs nothing, a duplicate in one call counts once, a check whose mail server could not be reached is refunded, and a failed request costs nothing. The current table is in [the credits page](/docs/credits).',
          'Credits do not expire. The balance never goes below zero.',
          'Payment is by card through Stripe. Prices are in US dollars.',
          'Refunds: unused credits from a pack bought in the last 14 days are refunded on request. Used credits are not refunded. If the service is shut down, unused paid credits are refunded pro rata.',
        ],
      ],
    },
    {
      heading: '4. Acceptable use',
      blocks: [
        'You may check addresses that you have a lawful reason to use. You may not:',
        [
          'Use the service to find or collect addresses of people at random, or to prepare spam, fraud or harassment.',
          'Resell raw access to the API, or run a service whose main function is to mirror the API. The use of the API inside your own product is allowed.',
          'Try to defeat the rate limits, or interfere with the service or with the mail servers that it asks.',
          'Use the service where it would be unlawful for you to do so.',
        ],
        'We may suspend a key or an account that breaks these rules, with a refund of unused paid credits unless the breach was deliberate.',
      ],
    },
    {
      heading: '5. The results',
      blocks: [
        'A result says what the mail server answered at that moment. It is not a promise that a message arrives, and it is not a permission to write to the person. You decide what you do with a result, and you are responsible for the addresses that you send to the API, including the rights of the people they belong to.',
      ],
    },
    {
      heading: '6. Availability and changes',
      blocks: [
        [
          'The live state is on the [status page](/status). There is no uptime guarantee unless you have a signed agreement.',
          'Endpoints and prices can change. Price increases and removed endpoints are announced by email at least 30 days ahead. Credits already bought keep their value in credits.',
          'We can end the service with 60 days notice and a pro-rata refund of unused paid credits.',
        ],
      ],
    },
    {
      heading: '7. Liability',
      blocks: [
        'The service is provided as is. To the extent the law allows, we are not liable for indirect damage, lost profit or lost data, and our total liability for any claim is limited to the amount you paid us in the 12 months before the claim. Nothing here limits liability for intent, gross negligence, or where the law does not allow a limit.',
      ],
    },
    {
      heading: '8. The rest',
      blocks: [
        [
          'Privacy: see the [privacy policy](/privacy).',
          'These terms are governed by the law of the country of the seller named on your receipt, with its courts having jurisdiction, unless consumer law in your country says otherwise.',
          'If we change these terms, the date at the top changes and customers with paid credits get an email. Continued use after 14 days means you accept the change.',
        ],
      ],
    },
  ],
};

const privacy: LegalText = {
  title: 'Privacy policy',
  description:
    'What MX Probe stores about you and about the addresses that you check, why, and for how long.',
  intro:
    'Last updated {date}. The controller is the seller named on your receipt; contact hello@mxprobe.dev.',
  sections: [
    {
      heading: 'What we store',
      blocks: [
        {
          head: ['Data', 'Why', 'Kept'],
          rows: [
            [
              'The addresses that you check and their results',
              'Debugging, and questions about a result',
              '24 hours, then deleted',
            ],
            [
              'Your email address',
              'Sign-in codes, your key, notices about your credits and the service',
              'While the account exists',
            ],
            [
              'The IP address that made the account',
              'The free checks are given once per IP address in 30 days',
              'While the account exists',
            ],
            [
              'API keys as a hash, with the first characters and the name; for a connected app, the name of the app',
              'Authentication and the list in the dashboard',
              'While the account exists',
            ],
            [
              'Apps that register for the MCP server: the name and the return addresses that the app gives',
              'To connect the app and to show you its name',
              '90 days if nobody allows the app; longer if somebody does',
            ],
            [
              'Checks for each day: the number of requests and results, without the addresses',
              'The usage page',
              'While the account exists',
            ],
            [
              'Credits: free checks, purchases, refunds, with the Stripe reference and the amount',
              'Your balance and its history, proof of purchase',
              'While the account exists, and longer where accounting law requires it',
            ],
            [
              'Sign-in codes as a hash, with the address and IP address that asked',
              'Sign-in, protection against abuse',
              '24 hours',
            ],
            [
              'A sign-in with Google: your email address, until the sign-in is complete',
              'Sign-in',
              'Not more than 20 minutes',
            ],
            [
              'Sessions: a hash of the session token and the IP address',
              'To keep you signed in',
              'Until you sign out, at most 30 days',
            ],
            [
              'Feedback that you send: the message, your address if you give it, the IP address',
              'To read it and to answer',
              'Until you ask us to delete it',
            ],
            [
              'Server logs with IP address, user agent and request path',
              'Security and debugging',
              '30 days',
            ],
          ],
        },
        'We do not sell data, and we do not use the addresses that you check for anything else than the check. The server logs do not hold the body of a request, so they hold no checked address and no key.',
      ],
    },
    {
      heading: 'The addresses that you check',
      blocks: [
        'We act as a processor of these addresses on your instruction. To check an address, our server asks the mail server of its domain, so that mail server sees the address. No other company gets it. The hosted MCP server works in the same way as the API. The free check of the command line tool and of the local MCP server runs on your own machine, and sends no address to us.',
      ],
    },
    {
      heading: 'Sign-in with Google',
      blocks: [
        'If you choose "Continue with Google", Google tells us your email address and that it is confirmed. We ask for nothing else: no name, no contacts and no access to your mail. We use the address only to sign you in to the account with that address, and we do not keep a token of Google. Google learns that you signed in to MX Probe. You can always sign in with a code by email in place of Google.',
      ],
    },
    {
      heading: 'Who processes data for us',
      blocks: [
        [
          '**OVH**: the server of the API, the database and this website.',
          '**Stripe**: payments. Your card details go to Stripe only; we never see them.',
          '**Resend**: sign-in codes, your key and confirmations by email.',
          '**Sequenzy**: the email that says that your credits are low.',
          '**Telegram**: notices to the operator about a purchase, low credits or feedback. A notice can hold your email address and the text of your feedback, never an address that you checked.',
          '**Umami**, on our own server: page analytics without cookies. It records the page, referrer, country, browser and screen size, and actions on the site, such as a sign-in step or the start of a checkout. An action is recorded with fixed codes only, never with the key, your email address or text that you typed.',
        ],
      ],
    },
    {
      heading: 'Legal basis',
      blocks: [
        'Contract, for everything needed to run your account and bill you. Legitimate interest, for security logs, abuse detection and analytics without cookies. Legal obligation, for accounting records. This site sets no cookies. Your browser keeps the session in its local storage until you sign out, and also the language that you choose.',
      ],
    },
    {
      heading: 'Your rights',
      blocks: [
        'You can see your keys, usage and credits in the dashboard at any time. Write to hello@mxprobe.dev to export or delete your account. Deletion removes the email address and the keys, and keeps only what accounting law requires. If you are in the EU/EEA or UK you can also complain to your data protection authority.',
        'If somebody checked your address with this service, the record is gone after 24 hours. You can write to us if you do not want your address to be checked.',
      ],
    },
    {
      heading: 'Changes',
      blocks: [
        'The date at the top changes with every edit. Customers with paid credits get an email for material changes. The rules for the service are in the [terms](/terms).',
      ],
    },
  ],
};

export const legal = {
  /** Empty in English. In another language: this is a translation, and the English version counts,
   *  with a link to [the English version]({href}). */
  translation: '',
  terms,
  privacy,
};

export type Legal = typeof legal;
