'use client';

import Link from 'next/link';
import { STATE_DOT, useStatus } from '@/hooks/use-status';
import { formatters } from '@/lib/format';
import { localHref, type Locale } from '@/lib/i18n';
import { checkName, type StatusWords } from './status-words';

/** One-line summary for the landing page; the full page is /status. */
export function StatusLine({
  lang,
  words: w,
  more,
}: {
  lang: Locale;
  words: StatusWords;
  more: string;
}) {
  const s = useStatus();
  const f = formatters(lang);
  const state = s?.state ?? 'unknown';
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
      <div className="flex items-center gap-3">
        <span className={`inline-block h-3 w-3 rounded-full ${STATE_DOT[state]}`} />
        <span className="text-lg font-medium">{s === undefined ? w.reading : w.states[state]}</span>
      </div>
      {s?.checks
        .filter((c) => c.success_rate !== null)
        .map((c) => (
          <span key={c.name} className="text-sm text-neutral-600">
            {checkName(w, c.name).title}{' '}
            <span className="font-semibold tabular-nums text-neutral-900">
              {f.percent(c.success_rate!)}
            </span>
          </span>
        ))}
      <Link href={localHref(lang, '/status')} className="text-sm underline">
        {more}
      </Link>
    </div>
  );
}
