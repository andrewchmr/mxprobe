'use client';

import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { api, type ApiKey, type CreditEvent } from '@/lib/api';
import { EMAIL } from '@/lib/site';
import { track } from '@/lib/track';
import { useAction, useLoad } from '@/hooks/use-api';
import { useAccount } from '../account';
import { date, money, num, usd } from '../format';
import { PageHeader } from '../page-header';
import { ErrorNote, Loading } from '../parts';
import { UnconfirmedNote } from '../unconfirmed-note';

/** The sizes on the page. The price of a pack is the same in each, and the API takes 1 to 100. */
const SIZES = [1, 5, 10, 50];

const KIND: Record<CreditEvent['kind'], { label: string; reference: string }> = {
  signup: { label: 'Free', reference: 'Free checks of a new account' },
  purchase: { label: 'Purchase', reference: 'Card payment' },
  refund: { label: 'Refund', reference: 'The mail server could not be reached' },
  manual: { label: 'Adjustment', reference: 'Changed by MX Probe' },
};

export function BillingView() {
  const { account } = useAccount();
  const { data, error } = useLoad('billing', async () => {
    const [history, keys] = await Promise.all([
      api<{ events: CreditEvent[] }>('GET', '/v1/credits/history'),
      api<{ keys: ApiKey[] }>('GET', '/v1/keys'),
    ]);
    return { events: history.events, keys: keys.keys };
  });
  const { busy, error: failed, run } = useAction();
  const [size, setSize] = useState<number | null>(null);
  if (error) return <ErrorNote error={error} />;
  if (!account || !data) return <Loading />;

  const { events, keys } = data;
  const payments = events.filter((e) => e.kind === 'purchase');
  const blocked = keys.some((k) => k.unconfirmed);

  const buy = (packs: number) => {
    setSize(packs);
    void run(async () => {
      track('checkout_started', { packs });
      const out = await api<{ url: string }>('POST', '/v1/credits/checkout', { packs });
      window.location.assign(out.url);
      // The button stays off while the browser opens the page of Stripe.
      await new Promise((done) => setTimeout(done, 8000));
    });
  };

  return (
    <>
      <PageHeader icon={CreditCard} title="Billing">
        <div className="text-right">
          <div className="text-2xl font-medium tabular-nums">{num(account.credits)}</div>
          <div className="text-xs text-muted-foreground">credits</div>
        </div>
      </PageHeader>
      <UnconfirmedNote keys={keys} />

      <section>
        <h2 className="mb-1 font-medium">Buy credits</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          {num(account.pack.credits)} checks for {usd(account.pack.usd)}, one payment, no
          subscription. Credits never expire and all packs land in one balance. Card checkout by
          Stripe.
        </p>
        <ErrorNote error={failed} className="mb-4" />
        {account.payments ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SIZES.map((packs) => (
              <div key={packs} className="rounded-lg border p-4">
                <div className="text-sm font-medium">
                  {packs} {packs === 1 ? 'pack' : 'packs'}
                </div>
                <div className="mt-1 text-2xl font-semibold tabular-nums">
                  {usd(packs * account.pack.usd)}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {num(packs * account.pack.credits)} credits
                </div>
                <Button
                  size="sm"
                  className="mt-3 w-full"
                  disabled={busy || blocked}
                  onClick={() => buy(packs)}
                >
                  {busy && size === packs ? 'Opening…' : 'Buy'}
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Payments are off at this moment. Write to {EMAIL}.
          </p>
        )}
      </section>

      <section className="mt-12">
        <h2 className="mb-1 font-medium">Payments</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          A confirmation goes to {account.email} after each payment. Questions and refunds: {EMAIL}.
        </p>
        {payments.length === 0 ? (
          <p className="text-sm text-muted-foreground">No payments yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Credits</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="tabular-nums">{date(p.created_at)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {p.amount_cents === null ? '' : money(p.amount_cents, p.currency ?? 'usd')}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{num(p.delta)}</TableCell>
                  <TableCell>
                    <Badge>Paid</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>

      <section className="mt-12">
        <h2 className="mb-1 font-medium">Credit history</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          What was added to the balance. What the checks used is on the Usage page.
        </p>
        {events.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nothing yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Kind</TableHead>
                <TableHead>Reference</TableHead>
                <TableHead className="text-right">Credits</TableHead>
                <TableHead>Expires</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="tabular-nums">{date(e.created_at)}</TableCell>
                  <TableCell>
                    <Badge variant={e.kind === 'purchase' ? 'default' : 'secondary'}>
                      {KIND[e.kind]?.label ?? e.kind}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-[24rem] truncate text-muted-foreground">
                    {KIND[e.kind]?.reference ?? ''}
                  </TableCell>
                  <TableCell
                    className={`text-right tabular-nums ${e.delta < 0 ? 'text-destructive' : ''}`}
                  >
                    {e.delta > 0 ? '+' : ''}
                    {num(e.delta)}
                  </TableCell>
                  <TableCell className="text-muted-foreground">Never</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>
    </>
  );
}
