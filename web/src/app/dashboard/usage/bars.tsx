'use client';

import { useState } from 'react';
import { useWords } from '@/hooks/use-words';
import { fill } from '@/lib/format';

export interface Point {
  /** YYYY-MM-DD, UTC. */
  day: string;
  value: number;
}

/** Round a maximum up to 1, 2 or 5 times a power of ten, so ticks are clean numbers. */
export function niceMax(max: number): number {
  if (max <= 0) return 4;
  const pow = 10 ** Math.floor(Math.log10(max));
  for (const m of [1, 2, 5, 10]) if (m * pow >= max) return m * pow;
  return 10 * pow;
}

/** Daily bar chart, one series, one hue. Hover shows the value. */
export function Bars({ points, unit }: { points: Point[]; unit: string }) {
  const { t, f } = useWords();
  const [hover, setHover] = useState<number | null>(null);
  // At least 4, so that a quarter of the axis is a whole number.
  const top = Math.max(4, niceMax(Math.max(...points.map((p) => p.value))));
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((part) => part * top);
  const every = Math.max(1, Math.ceil(points.length / 6));
  const h = hover === null ? null : points[hover]!;

  return (
    <div className="relative">
      <div className="flex gap-3">
        <div className="relative h-44 w-12 shrink-0 text-right text-[11px] text-muted-foreground tabular-nums">
          {ticks.map((t) => (
            <span
              key={t}
              className="absolute right-0 -translate-y-1/2"
              style={{ top: `${(1 - t / top) * 100}%` }}
            >
              {f.num(t)}
            </span>
          ))}
        </div>
        <div className="relative flex-1">
          <div
            className="relative flex h-44 items-end gap-[2px]"
            onMouseLeave={() => setHover(null)}
          >
            {/* The lines are in the box of the bars, so that zero is at their foot and not below the dates. */}
            {ticks.map((t) => (
              <div
                key={t}
                className="absolute inset-x-0 border-t border-border/70"
                style={{ top: `${(1 - t / top) * 100}%` }}
                aria-hidden
              />
            ))}
            {points.map((p, i) => (
              <div
                key={p.day}
                className="group relative flex h-full flex-1 items-end justify-center"
                onMouseEnter={() => setHover(i)}
              >
                <div
                  className={`w-full max-w-6 rounded-t-[4px] transition-colors ${
                    hover === i ? 'bg-blue-700 dark:bg-blue-300' : 'bg-blue-500 dark:bg-blue-400'
                  }`}
                  style={{ height: `${Math.max(p.value > 0 ? 1.5 : 0, (p.value / top) * 100)}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex text-[11px] text-muted-foreground">
            {points.map((p, i) => (
              <div key={p.day} className="flex-1 text-center whitespace-nowrap">
                {i % every === 0 ? f.shortDay(p.day) : ''}
              </div>
            ))}
          </div>
          {h ? (
            <div
              className="pointer-events-none absolute -top-2 z-10 -translate-x-1/2 -translate-y-full rounded-md border bg-popover px-2.5 py-1.5 text-xs shadow-md"
              style={{ left: `${((hover! + 0.5) / points.length) * 100}%` }}
              role="status"
            >
              <div className="text-muted-foreground">{f.shortDay(h.day)}</div>
              <div className="font-medium tabular-nums">
                {f.num(h.value)} {unit}
              </div>
            </div>
          ) : null}
        </div>
      </div>
      {/* The wrapper carries sr-only: overflow:hidden on a table itself does not clip its rows,
          which stretched the page by the table's full height. */}
      <div className="sr-only">
        <table>
          <caption>{fill(t.usage.perDay, { unit })}</caption>
          <tbody>
            {points.map((p) => (
              <tr key={p.day}>
                <th scope="row">{p.day}</th>
                <td>{f.num(p.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
