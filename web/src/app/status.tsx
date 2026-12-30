'use client';

import Link from 'next/link';
import { CHECK_NAME, STATE_DOT, STATE_TEXT, useStatus } from '@/hooks/use-status';

/** One-line summary for the landing page; the full page is /status. */
export function Status() {
  const s = useStatus();
  const state = s?.state ?? 'unknown';
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
      <div className="flex items-center gap-3">
        <span className={`inline-block h-3 w-3 rounded-full ${STATE_DOT[state]}`} />
        <span className="text-lg font-medium">
          {s === undefined ? 'Reading the status…' : STATE_TEXT[state]}
        </span>
      </div>
      {s?.checks
        .filter((c) => c.success_rate !== null)
        .map((c) => (
          <span key={c.name} className="text-sm text-neutral-600">
            {CHECK_NAME[c.name]?.title ?? c.name}{' '}
            <span className="font-semibold tabular-nums text-neutral-900">
              {c.success_rate!.toFixed(2)}%
            </span>
          </span>
        ))}
      <Link href="/status" className="text-sm underline">
        Per check, 90 days
      </Link>
    </div>
  );
}
