import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';
import { LegalPage } from '../legal-page';

export { viewport } from '../site-viewport';

export const metadata: Metadata = pageMetadata(
  '/privacy',
  'Privacy policy',
  'What MX Probe stores about you and about the addresses that you check, why, and for how long.',
);

/** Each change to the text moves this date. */
const UPDATED = '2026-12-30';

// The rows follow the tables of the server (server/src/db.ts) and the access log in
// deploy/Caddyfile. A new table there is a new row here.
const ROWS: [string, string, string][] = [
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
    'API keys as a hash, with the first characters and the name',
    'Authentication and the list in the dashboard',
    'While the account exists',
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
    'Sessions: a hash of the session token and the IP address',
    'To keep you signed in',
    'Until you sign out, at most 30 days',
  ],
  [
    'Feedback that you send: the message, your address if you give it, the IP address',
    'To read it and to answer',
    'Until you ask us to delete it',
  ],
  ['Server logs with IP address, user agent and request path', 'Security and debugging', '30 days'],
];

export default function Privacy() {
  return (
    <LegalPage>
      <h1>Privacy policy</h1>
      <p className="text-sm text-neutral-500">
        Last updated {UPDATED}. The controller is the seller named on your receipt; contact
        hello@mxprobe.dev.
      </p>

      <h2>What we store</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Why</th>
              <th>Kept</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([data, why, kept]) => (
              <tr key={data}>
                <td>{data}</td>
                <td>{why}</td>
                <td>{kept}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        We do not sell data, and we do not use the addresses that you check for anything else than
        the check. The server logs do not hold the body of a request, so they hold no checked
        address and no key.
      </p>

      <h2>The addresses that you check</h2>
      <p>
        We act as a processor of these addresses on your instruction. To check an address, our
        server asks the mail server of its domain, so that mail server sees the address. No other
        company gets it. The free check of the command line tool and the MCP server runs on your own
        machine, and sends no address to us.
      </p>

      <h2>Who processes data for us</h2>
      <ul>
        <li>
          <strong>OVH</strong>: the server of the API, the database and this website.
        </li>
        <li>
          <strong>Stripe</strong>: payments. Your card details go to Stripe only; we never see them.
        </li>
        <li>
          <strong>Resend</strong>: sign-in codes, your key and confirmations by email.
        </li>
        <li>
          <strong>Sequenzy</strong>: the email that says that your credits are low.
        </li>
        <li>
          <strong>Telegram</strong>: notices to the operator about a purchase, low credits or
          feedback. A notice can hold your email address and the text of your feedback, never an
          address that you checked.
        </li>
        <li>
          <strong>Umami</strong>, on our own server: page analytics without cookies. It records the
          page, referrer, country, browser and screen size, and actions on the site, such as a
          sign-in step or the start of a checkout. An action is recorded with fixed codes only,
          never with the key, your email address or text that you typed.
        </li>
      </ul>

      <h2>Legal basis</h2>
      <p>
        Contract, for everything needed to run your account and bill you. Legitimate interest, for
        security logs, abuse detection and analytics without cookies. Legal obligation, for
        accounting records. This site sets no cookies. When you sign in, your browser keeps the
        session in its local storage until you sign out.
      </p>

      <h2>Your rights</h2>
      <p>
        You can see your keys, usage and credits in the dashboard at any time. Write to
        hello@mxprobe.dev to export or delete your account. Deletion removes the email address and
        the keys, and keeps only what accounting law requires. If you are in the EU/EEA or UK you
        can also complain to your data protection authority.
      </p>
      <p>
        If somebody checked your address with this service, the record is gone after 24 hours. You
        can write to us if you do not want your address to be checked.
      </p>

      <h2>Changes</h2>
      <p>
        The date at the top changes with every edit. Customers with paid credits get an email for
        material changes. The rules for the service are in the <Link href="/terms">terms</Link>.
      </p>
    </LegalPage>
  );
}
