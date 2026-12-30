'use client';

// The live part of /status. The browser reads GET /status of the API each minute.
import type { StatusCheck } from '@/lib/api';
import { when } from '@/lib/api';
import { API_CALLS } from '@/lib/site';
import { CHECK_NAME, STATE_DOT, STATE_TEXT, useStatus } from '@/hooks/use-status';

const pct = (n: number | null) => (n === null ? '—' : `${n.toFixed(2)}%`);

function Bars({ days, labels }: { days: StatusCheck['daily']; labels: string[] }) {
  return (
    <div
      role="img"
      className="flex h-8 items-end gap-px"
      aria-label={`Daily success, last ${labels.length} days`}
    >
      {days.map((r, i) => {
        const cls =
          r === null
            ? 'bg-neutral-200'
            : r >= 99.5
              ? 'bg-emerald-500'
              : r >= 95
                ? 'bg-amber-500'
                : 'bg-red-500';
        return (
          <span
            key={labels[i]}
            title={`${labels[i]}: ${r === null ? 'no data' : pct(r)}`}
            className={`h-full min-w-0 flex-1 rounded-[1px] ${cls}`}
          />
        );
      })}
    </div>
  );
}

function Summary({
  check,
  labels,
  stale,
}: {
  check: StatusCheck;
  labels: string[];
  stale: boolean;
}) {
  const name = CHECK_NAME[check.name];
  return (
    <div className="rounded-lg border border-neutral-200 p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-medium">{name?.title ?? check.name}</h2>
        {stale && (
          <span className="rounded bg-neutral-200 px-2 py-0.5 text-xs text-neutral-700">
            no new data
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-neutral-600">{name?.sub}</p>
      <div className="mt-4 flex items-baseline gap-3">
        <span className="text-4xl font-semibold tabular-nums tracking-tight">
          {pct(check.success_rate)}
        </span>
        <span className="text-sm text-neutral-500">success in {labels.length} days</span>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-neutral-500">Last check</dt>
          <dd className="text-[13px] tabular-nums sm:text-sm">{when(check.last_check_at)}</dd>
        </div>
        <div>
          <dt className="text-neutral-500">Last success</dt>
          <dd className="text-[13px] tabular-nums sm:text-sm">{when(check.last_ok_at)}</dd>
        </div>
      </dl>
      <div className="mt-4">
        <Bars days={check.daily} labels={labels} />
      </div>
      <div className="mt-1 flex justify-between text-xs text-neutral-500">
        <span>{labels[0]}</span>
        <span>{labels[labels.length - 1]}</span>
      </div>
    </div>
  );
}

export function StatusView() {
  const s = useStatus();
  const state = s?.state ?? 'unknown';
  return (
    <>
      <section className="py-10">
        <div className="flex items-baseline gap-3">
          <span className={`inline-block h-3.5 w-3.5 shrink-0 rounded-full ${STATE_DOT[state]}`} />
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {s === undefined ? 'Reading the status…' : STATE_TEXT[state]}
          </h1>
        </div>
        <p className="mt-2 text-sm text-neutral-600">
          {s ? `Last check ${when(s.updated_at)}. ` : null}
          {s === null ? 'The API did not answer. ' : null}
          The state comes from a check that runs each hour on our server: it calls the API, and it
          asks a mail server of Google about a mailbox. Same data as JSON:{' '}
          <a href={`${API_CALLS}/status`} className="underline">
            api.mxprobe.dev/status
          </a>
          .
        </p>
      </section>

      {s && s.checks.length > 0 ? (
        <>
          <section className="grid gap-4 sm:grid-cols-2">
            {s.checks.map((c) => (
              <Summary key={c.name} check={c} labels={s.days} stale={s.stale} />
            ))}
          </section>

          <section className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight">Checks</h2>
            <p className="mt-1 mb-4 text-sm text-neutral-600">
              The newest result of each check. The history of a check starts on the day that this
              page went online; a grey bar is a day with no data.
            </p>
            <div className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="border-b border-neutral-200 text-neutral-500">
                  <tr>
                    <th className="py-2 pr-4 font-medium">Check</th>
                    <th className="py-2 pr-4 font-medium">90 days</th>
                    <th className="py-2 pr-4 font-medium">Last success</th>
                    <th className="py-2 pr-4 font-medium">Newest result</th>
                  </tr>
                </thead>
                <tbody>
                  {s.checks.map((c) => {
                    const now = s.stale ? 'unknown' : c.ok ? 'operational' : 'outage';
                    return (
                      <tr key={c.name} className="border-b border-neutral-100">
                        <td className="py-3 pr-4 font-medium">
                          <span
                            aria-hidden
                            className={`mr-2 inline-block h-2 w-2 rounded-full align-middle ${STATE_DOT[now]}`}
                          />
                          {CHECK_NAME[c.name]?.title ?? c.name}
                        </td>
                        <td className="py-3 pr-4 tabular-nums">{pct(c.success_rate)}</td>
                        <td className="py-3 pr-4 tabular-nums text-neutral-600">
                          {when(c.last_ok_at)}
                        </td>
                        <td className="py-3 pr-4 text-neutral-600">{c.detail}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : null}
      {s && s.checks.length === 0 ? (
        <p className="text-sm text-neutral-500">No check has run yet.</p>
      ) : null}
    </>
  );
}
