'use client';

// The form and result table of /email-verification-cost-calculator. The build renders it with the
// default number, so the HTML holds a table for readers without JavaScript; in the browser every
// change computes the table again from lib/cost-model.ts.
import { useId, useState } from 'react';
import { BOUNDS, DEFAULT_CHECKS, clampChecks, computeCosts } from '@/lib/cost-model';

const PRESETS = [1_000, 10_000, 25_000, 50_000, 100_000, 500_000];

const field =
  'mt-1 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 shadow-xs focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-200';

const usd = (n: number, digits = 0) =>
  `$${n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;

export function CostCalculator() {
  const id = useId();
  // The field keeps what the reader typed (also an empty field); the model gets a number.
  const [draft, setDraft] = useState(String(DEFAULT_CHECKS));
  const checks = clampChecks(draft.trim() === '' ? NaN : Number(draft));
  const rows = computeCosts(checks);

  return (
    <div>
      <form
        className="not-site-prose grid gap-4 rounded-lg border border-neutral-200 bg-neutral-50 p-4 sm:grid-cols-2 sm:p-5"
        onSubmit={(e) => e.preventDefault()}
      >
        <div>
          <label className="block text-sm font-medium text-neutral-800" htmlFor={id}>
            Addresses to check
          </label>
          <input
            id={id}
            className={field}
            type="number"
            inputMode="numeric"
            min={BOUNDS.min}
            max={BOUNDS.max}
            step={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <span className="mt-1 block text-xs text-neutral-500">
            From 1 to {BOUNDS.max.toLocaleString('en-US')}.
          </span>
        </div>
        <div>
          <span className="block text-sm font-medium text-neutral-800">Usual sizes</span>
          <div className="mt-1 flex flex-wrap gap-2">
            {PRESETS.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={n === checks}
                onClick={() => setDraft(String(n))}
                className="rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-700 hover:bg-neutral-100 aria-pressed:border-neutral-900 aria-pressed:text-neutral-900"
              >
                {n.toLocaleString('en-US')}
              </button>
            ))}
          </div>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table>
          <caption className="text-left text-sm text-neutral-500" aria-live="polite">
            {checks.toLocaleString('en-US')} checks, in US dollars. “Up to”: the service also sells
            sizes that we do not have here, so the real price can be lower.
          </caption>
          <thead>
            <tr>
              <th>Service</th>
              <th>You pay</th>
              <th>Per 1,000 used</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ provider: p, usd: total, perThousand, exact }) => (
              <tr key={p.id} data-provider={p.id}>
                <td>
                  <span className="font-medium">
                    <a href={p.priceUrl ?? '/pricing'}>{p.name}</a>
                  </span>
                  <span className="block text-xs text-neutral-500">{p.rule}</span>
                </td>
                <td className="font-semibold whitespace-nowrap tabular-nums">
                  {exact ? '' : 'up to '}
                  {usd(total)}
                </td>
                <td className="whitespace-nowrap tabular-nums">
                  {exact ? '' : 'up to '}
                  {usd(perThousand, 2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
