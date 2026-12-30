import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';
import { LegalPage } from '../legal-page';

export { viewport } from '../site-viewport';

export const metadata: Metadata = pageMetadata(
  '/terms',
  'Terms of service',
  'The terms for using the MX Probe API and site.',
);

/** Each change to the text moves this date. */
const UPDATED = '2026-12-30';

export default function Terms() {
  return (
    <LegalPage>
      <h1>Terms of service</h1>
      <p className="text-sm text-neutral-500">
        Last updated {UPDATED}. Plain words on purpose. If a line is unclear, write to
        hello@mxprobe.dev.
      </p>

      <h2>1. What the service is</h2>
      <p>
        MX Probe (&quot;the service&quot;, &quot;we&quot;) is an HTTP API that checks if an email
        address can receive mail. It reads the DNS records of the domain and asks the mail server of
        the domain about the mailbox. It never sends a message to the address. The service is
        operated by the seller named on your receipt. The command line tool, the MCP server and the
        engine are open source under the MIT licence, and that licence applies to them.
      </p>

      <h2>2. Your account and keys</h2>
      <ul>
        <li>
          You sign in with an email address. You are responsible for every request made with a key
          of your account, also when an agent makes it.
        </li>
        <li>
          Keep keys secret. Revoke a key in the dashboard the moment you think it leaked; you can
          make a new one at once.
        </li>
        <li>
          One person or one company per account. Do not make more accounts to get more free checks.
        </li>
      </ul>

      <h2>3. Credits and payment</h2>
      <ul>
        <li>
          Credits are prepaid. One credit is one address checked. An address with a syntax error
          costs nothing, a duplicate in one call counts once, a check whose mail server could not be
          reached is refunded, and a failed request costs nothing. The current table is in{' '}
          <Link href="/docs/credits">the credits page</Link>.
        </li>
        <li>Credits do not expire. The balance never goes below zero.</li>
        <li>Payment is by card through Stripe. Prices are in US dollars.</li>
        <li>
          Refunds: unused credits from a pack bought in the last 14 days are refunded on request.
          Used credits are not refunded. If the service is shut down, unused paid credits are
          refunded pro rata.
        </li>
      </ul>

      <h2>4. Acceptable use</h2>
      <p>You may check addresses that you have a lawful reason to use. You may not:</p>
      <ul>
        <li>
          Use the service to find or collect addresses of people at random, or to prepare spam,
          fraud or harassment.
        </li>
        <li>
          Resell raw access to the API, or run a service whose main function is to mirror the API.
          The use of the API inside your own product is allowed.
        </li>
        <li>
          Try to defeat the rate limits, or interfere with the service or with the mail servers that
          it asks.
        </li>
        <li>Use the service where it would be unlawful for you to do so.</li>
      </ul>
      <p>
        We may suspend a key or an account that breaks these rules, with a refund of unused paid
        credits unless the breach was deliberate.
      </p>

      <h2>5. The results</h2>
      <p>
        A result says what the mail server answered at that moment. It is not a promise that a
        message arrives, and it is not a permission to write to the person. You decide what you do
        with a result, and you are responsible for the addresses that you send to the API, including
        the rights of the people they belong to.
      </p>

      <h2>6. Availability and changes</h2>
      <ul>
        <li>
          The live state is on the <Link href="/status">status page</Link>. There is no uptime
          guarantee unless you have a signed agreement.
        </li>
        <li>
          Endpoints and prices can change. Price increases and removed endpoints are announced by
          email at least 30 days ahead. Credits already bought keep their value in credits.
        </li>
        <li>
          We can end the service with 60 days notice and a pro-rata refund of unused paid credits.
        </li>
      </ul>

      <h2>7. Liability</h2>
      <p>
        The service is provided as is. To the extent the law allows, we are not liable for indirect
        damage, lost profit or lost data, and our total liability for any claim is limited to the
        amount you paid us in the 12 months before the claim. Nothing here limits liability for
        intent, gross negligence, or where the law does not allow a limit.
      </p>

      <h2>8. The rest</h2>
      <ul>
        <li>
          Privacy: see the <Link href="/privacy">privacy policy</Link>.
        </li>
        <li>
          These terms are governed by the law of the country of the seller named on your receipt,
          with its courts having jurisdiction, unless consumer law in your country says otherwise.
        </li>
        <li>
          If we change these terms, the date at the top changes and customers with paid credits get
          an email. Continued use after 14 days means you accept the change.
        </li>
      </ul>
    </LegalPage>
  );
}
