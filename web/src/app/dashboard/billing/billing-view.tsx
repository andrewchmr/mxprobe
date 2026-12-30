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
import { track } from '@/lib/track';
import { useAction, useLoad } from '@/hooks/use-api';
import { useWords } from '@/hooks/use-words';
import { fill } from '@/lib/format';
import { useAccount } from '../account';
import { PageHeader } from '../page-header';
import { ErrorNote, Loading } from '../parts';
import { UnconfirmedNote } from '../unconfirmed-note';

/** The sizes on the page. The price of a pack is the same in each, and the API takes 1 to 100. */
const SIZES = [1, 5, 10, 50];

export function BillingView() {
  const { account } = useAccount();
  const { t, f } = useWords();
  const w = t.billing;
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
      <PageHeader icon={CreditCard} title={w.title}>
        <div className="text-right">
          <div className="text-2xl font-medium tabular-nums">{f.num(account.credits)}</div>
          <div className="text-xs text-muted-foreground">{w.credits}</div>
        </div>
      </PageHeader>
      <UnconfirmedNote keys={keys} />

      <section>
        <h2 className="mb-1 font-medium">{w.buyTitle}</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          {fill(w.buyText, {
            checks: f.num(account.pack.credits),
            price: f.usd(account.pack.usd),
          })}
        </p>
        <ErrorNote error={failed} className="mb-4" />
        {account.payments ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SIZES.map((packs) => (
              <div key={packs} className="rounded-lg border p-4">
                <div className="text-sm font-medium">
                  {packs === 1 ? w.one : fill(w.many, { n: f.num(packs) })}
                </div>
                <div className="mt-1 text-2xl font-semibold tabular-nums">
                  {f.usd(packs * account.pack.usd)}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {fill(w.amount, { n: f.num(packs * account.pack.credits) })}
                </div>
                <Button
                  size="sm"
                  className="mt-3 w-full"
                  disabled={busy || blocked}
                  onClick={() => buy(packs)}
                >
                  {busy && size === packs ? w.opening : w.buy}
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{w.off}</p>
        )}
      </section>

      <section className="mt-12">
        <h2 className="mb-1 font-medium">{w.payments}</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          {fill(w.paymentsText, { email: account.email })}
        </p>
        {payments.length === 0 ? (
          <p className="text-sm text-muted-foreground">{w.noPayments}</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{w.date}</TableHead>
                <TableHead className="text-right">{w.amountHead}</TableHead>
                <TableHead className="text-right">{w.creditsHead}</TableHead>
                <TableHead>{w.status}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="tabular-nums">{f.date(p.created_at)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {p.amount_cents === null ? '' : f.money(p.amount_cents, p.currency ?? 'usd')}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{f.num(p.delta)}</TableCell>
                  <TableCell>
                    <Badge>{w.paid}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>

      <section className="mt-12">
        <h2 className="mb-1 font-medium">{w.history}</h2>
        <p className="mb-4 text-sm text-muted-foreground">{w.historyText}</p>
        {events.length === 0 ? (
          <p className="text-sm text-muted-foreground">{w.nothing}</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{w.date}</TableHead>
                <TableHead>{w.kind}</TableHead>
                <TableHead>{w.reference}</TableHead>
                <TableHead className="text-right">{w.creditsHead}</TableHead>
                <TableHead>{w.expires}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="tabular-nums">{f.date(e.created_at)}</TableCell>
                  <TableCell>
                    <Badge variant={e.kind === 'purchase' ? 'default' : 'secondary'}>
                      {w.kinds[e.kind]?.label ?? e.kind}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-[24rem] truncate text-muted-foreground">
                    {w.kinds[e.kind]?.reference ?? ''}
                  </TableCell>
                  <TableCell
                    className={`text-right tabular-nums ${e.delta < 0 ? 'text-destructive' : ''}`}
                  >
                    {e.delta > 0 ? '+' : ''}
                    {f.num(e.delta)}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{t.common.neverExpires}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>
    </>
  );
}
