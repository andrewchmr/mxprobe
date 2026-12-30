'use client';

import { ChartLine } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { api, type Usage } from '@/lib/api';
import { useLoad } from '@/hooks/use-api';
import { date, num } from '../format';
import { PageHeader } from '../page-header';
import { ErrorNote, Loading } from '../parts';
import { Bars } from './bars';

const DAYS = 30;

const ACTIONS = [
  { key: 'send', color: 'bg-emerald-500' },
  { key: 'hold', color: 'bg-amber-500' },
  { key: 'kill', color: 'bg-red-500' },
] as const;

export function UsageView() {
  const { data, error } = useLoad('usage', () => api<Usage>('GET', `/v1/usage?days=${DAYS}`));
  if (error) return <ErrorNote error={error} />;
  if (!data) return <Loading />;

  const { days, total } = data;
  const used = days.filter((d) => d.requests > 0).reverse();
  return (
    <>
      <PageHeader icon={ChartLine} title="Usage" note={`Last ${DAYS} days, UTC`} />

      <div className="grid gap-8 lg:grid-cols-[1fr_18rem] lg:gap-12">
        <div className="space-y-10">
          <section>
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="font-medium">Requests</h2>
              <span className="text-2xl font-medium tabular-nums">{num(total.requests)}</span>
            </div>
            <Bars
              points={days.map((d) => ({ day: d.day, value: d.requests }))}
              unit={total.requests === 1 ? 'request' : 'requests'}
            />
          </section>

          <section>
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="font-medium">Credits</h2>
              <span className="text-2xl font-medium tabular-nums">{num(total.credits)}</span>
            </div>
            <Bars
              points={days.map((d) => ({ day: d.day, value: d.credits }))}
              unit={total.credits === 1 ? 'credit' : 'credits'}
            />
          </section>
        </div>

        <aside className="lg:border-l lg:pl-8">
          <h2 className="mb-4 font-medium">By action</h2>
          {total.checks === 0 ? (
            <p className="text-sm text-muted-foreground">No checks in this period.</p>
          ) : (
            <ul className="space-y-3">
              {ACTIONS.map(({ key, color }) => (
                <li key={key} className="text-sm">
                  <div className="mb-1 flex justify-between gap-2">
                    <span className="truncate font-mono text-xs">{key}</span>
                    <span className="shrink-0 text-muted-foreground tabular-nums">
                      {num(total[key])} · {Math.round((total[key] / total.checks) * 100)}%
                    </span>
                  </div>
                  <div className="h-2 rounded-[2px] bg-muted">
                    <div
                      className={`h-2 rounded-[2px] ${color}`}
                      style={{
                        width: `${total[key] ? Math.max(2, (total[key] / total.checks) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>

      <section className="mt-12">
        <h2 className="mb-1 font-medium">Days</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          The addresses that you checked are not here: they are deleted after 24 hours. Only the
          counts stay.
        </p>
        {used.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No requests in this period. The quickstart in the docs shows the first one.
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Day</TableHead>
                <TableHead className="text-right">Requests</TableHead>
                <TableHead className="text-right">Checks</TableHead>
                <TableHead className="text-right">Send</TableHead>
                <TableHead className="text-right">Hold</TableHead>
                <TableHead className="text-right">Kill</TableHead>
                <TableHead className="text-right">Credits</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {used.map((d) => (
                <TableRow key={d.day}>
                  <TableCell className="tabular-nums">{date(d.day)}</TableCell>
                  <TableCell className="text-right tabular-nums">{num(d.requests)}</TableCell>
                  <TableCell className="text-right tabular-nums">{num(d.checks)}</TableCell>
                  <TableCell className="text-right tabular-nums">{num(d.send)}</TableCell>
                  <TableCell className="text-right tabular-nums">{num(d.hold)}</TableCell>
                  <TableCell className="text-right tabular-nums">{num(d.kill)}</TableCell>
                  <TableCell className="text-right tabular-nums">{num(d.credits)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>
    </>
  );
}
