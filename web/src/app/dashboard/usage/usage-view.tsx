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
import { useWords } from '@/hooks/use-words';
import { fill } from '@/lib/format';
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
  const { t, f } = useWords();
  const w = t.usage;
  const { data, error } = useLoad('usage', () => api<Usage>('GET', `/v1/usage?days=${DAYS}`));
  if (error) return <ErrorNote error={error} />;
  if (!data) return <Loading />;

  const { days, total } = data;
  const used = days.filter((d) => d.requests > 0).reverse();
  return (
    <>
      <PageHeader icon={ChartLine} title={w.title} note={fill(w.note, { n: DAYS })} />

      <div className="grid gap-8 lg:grid-cols-[1fr_18rem] lg:gap-12">
        <div className="space-y-10">
          <section>
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="font-medium">{w.requests}</h2>
              <span className="text-2xl font-medium tabular-nums">{f.num(total.requests)}</span>
            </div>
            <Bars
              points={days.map((d) => ({ day: d.day, value: d.requests }))}
              unit={w.unitRequests}
            />
          </section>

          <section>
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="font-medium">{w.credits}</h2>
              <span className="text-2xl font-medium tabular-nums">{f.num(total.credits)}</span>
            </div>
            <Bars
              points={days.map((d) => ({ day: d.day, value: d.credits }))}
              unit={w.unitCredits}
            />
          </section>
        </div>

        <aside className="lg:border-l lg:pl-8">
          <h2 className="mb-4 font-medium">{w.byAction}</h2>
          {total.checks === 0 ? (
            <p className="text-sm text-muted-foreground">{w.noChecks}</p>
          ) : (
            <ul className="space-y-3">
              {ACTIONS.map(({ key, color }) => (
                <li key={key} className="text-sm">
                  <div className="mb-1 flex justify-between gap-2">
                    <span className="truncate font-mono text-xs">{key}</span>
                    <span className="shrink-0 text-muted-foreground tabular-nums">
                      {f.num(total[key])} · {f.percent((total[key] / total.checks) * 100, 0)}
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
        <h2 className="mb-1 font-medium">{w.days}</h2>
        <p className="mb-4 text-sm text-muted-foreground">{w.daysText}</p>
        {used.length === 0 ? (
          <p className="text-sm text-muted-foreground">{w.noRequests}</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{w.day}</TableHead>
                <TableHead className="text-right">{w.requests}</TableHead>
                <TableHead className="text-right">{w.checks}</TableHead>
                <TableHead className="text-right">Send</TableHead>
                <TableHead className="text-right">Hold</TableHead>
                <TableHead className="text-right">Kill</TableHead>
                <TableHead className="text-right">{w.credits}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {used.map((d) => (
                <TableRow key={d.day}>
                  <TableCell className="tabular-nums">{f.date(d.day)}</TableCell>
                  <TableCell className="text-right tabular-nums">{f.num(d.requests)}</TableCell>
                  <TableCell className="text-right tabular-nums">{f.num(d.checks)}</TableCell>
                  <TableCell className="text-right tabular-nums">{f.num(d.send)}</TableCell>
                  <TableCell className="text-right tabular-nums">{f.num(d.hold)}</TableCell>
                  <TableCell className="text-right tabular-nums">{f.num(d.kill)}</TableCell>
                  <TableCell className="text-right tabular-nums">{f.num(d.credits)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>
    </>
  );
}
