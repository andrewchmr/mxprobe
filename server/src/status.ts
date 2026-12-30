// The public status: GET /status shows what the hourly health check saw
// (bin/healthcheck.ts writes each run to the database). No data of customers.
import type { StatusCheckView, StatusResponse, StatusState } from "mxprobe-core";
import type { Db } from "./db.ts";

export const STATUS_WINDOW_DAYS = 90;
/** The check runs each hour. No run for this long: the state is unknown, not "operational". */
export const STATUS_STALE_MS = 150 * 60_000;

const dayKey = (ms: number): string => new Date(ms).toISOString().slice(0, 10);
const percent = (ok: number, total: number): number | null => (total > 0 ? Math.round((ok / total) * 10_000) / 100 : null);

export function statusView(db: Db, nowMs: number): StatusResponse {
  const days = Array.from({ length: STATUS_WINDOW_DAYS }, (_, i) => dayKey(nowMs - (STATUS_WINDOW_DAYS - 1 - i) * 86_400_000));
  const history = db.statusDays(days[0]!);
  const checks: StatusCheckView[] = db.statusChecks().map((r) => {
    const own = history.filter((h) => h.name === r.name);
    const byDay = new Map(own.map((h) => [h.day, h]));
    return {
      name: r.name,
      ok: r.ok === 1,
      detail: r.detail,
      last_check_at: r.last_check_at,
      last_ok_at: r.last_ok_at,
      success_rate: percent(own.reduce((n, h) => n + h.ok, 0), own.reduce((n, h) => n + h.total, 0)),
      daily: days.map((d) => {
        const h = byDay.get(d);
        return h ? percent(h.ok, h.total) : null;
      }),
    };
  });
  const updatedAt = checks.reduce<string | null>((max, c) => (max === null || c.last_check_at > max ? c.last_check_at : max), null);
  const stale = updatedAt === null || nowMs - Date.parse(updatedAt) > STATUS_STALE_MS;
  const down = checks.filter((c) => !c.ok).length;
  const state: StatusState = stale ? "unknown" : down === 0 ? "operational" : down === checks.length ? "outage" : "degraded";
  return { state, updated_at: updatedAt, stale, window_days: STATUS_WINDOW_DAYS, days, checks };
}
