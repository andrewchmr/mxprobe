// The sign-in state of this browser and the one function that calls the API.
// The website has no server of its own: every page that shows account data
// calls api.mxprobe.dev from the browser with the session of this browser.
import { API_CALLS } from './site';

// A session token (mxs_...) from the sign-in stays in localStorage until
// sign-out or until it expires.
const SESSION = 'mxprobe_session';

function read(store: () => Storage, name: string): string | null {
  try {
    return store().getItem(name);
  } catch {
    return null; // no browser, or storage is blocked
  }
}

const listeners = new Set<() => void>();
const changed = () => listeners.forEach((fn) => fn());

export const auth = {
  get token(): string | null {
    return read(() => localStorage, SESSION);
  },
  setSession(token: string) {
    localStorage.setItem(SESSION, token);
    changed();
  },
  clear() {
    try {
      localStorage.removeItem(SESSION);
    } catch {
      /* nothing to clear */
    }
    changed();
  },
  /** For useSyncExternalStore: runs `fn` when the sign-in state changes, in this tab or another. */
  subscribe(fn: () => void): () => void {
    listeners.add(fn);
    window.addEventListener('storage', fn);
    return () => {
      listeners.delete(fn);
      window.removeEventListener('storage', fn);
    };
  },
};

interface ErrorBody {
  error?: string;
  message?: string;
  fix?: string;
  [more: string]: unknown;
}

export class ApiError extends Error {
  status: number;
  code: string;
  fix: string;
  /** The whole answer: some errors have more fields. */
  body: ErrorBody;
  constructor(status: number, body: ErrorBody) {
    super(body.message || `The API answered ${status}`);
    this.status = status;
    this.code = body.error || 'error';
    this.fix = body.fix || '';
    this.body = body;
  }
}

/** One call to the API. Throws ApiError with the code, the message and the fix of the answer. */
export async function api<T = unknown>(method: string, path: string, body?: unknown): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers['content-type'] = 'application/json';
  const token = auth.token;
  if (token) headers.authorization = `Bearer ${token}`;
  let res: Response;
  try {
    res = await fetch(API_CALLS + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, {
      error: 'network',
      message: 'The API did not answer.',
      fix: 'Check your connection and the status page, then try again.',
    });
  }
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    /* not JSON */
  }
  if (!res.ok) throw new ApiError(res.status, (data as ErrorBody) || {});
  return data as T;
}

/** The message of a failed call, with the next step when it is one for a person. */
export function failure(err: unknown): string {
  if (!(err instanceof ApiError)) return err instanceof Error ? err.message : String(err);
  const stop = /[.!?]$/.test(err.message) ? '' : '.';
  // A fix that names an endpoint is for a program, not for a person.
  const fix =
    err.fix && err.code !== 'network' && !/\b(POST|GET|PUT|DELETE) \//.test(err.fix)
      ? ` ${err.fix}`
      : '';
  return `${err.message}${stop}${fix}`;
}

// ---------------------------------------------------------------- answers of the API
// The same shapes as packages/core/src/api.ts, which the server uses.

export interface Account {
  email: string;
  credits: number;
  checks_total: number;
  created_at: string;
  has_purchased: boolean;
  pack: { credits: number; usd: number };
  checks_per_minute: number;
  payments: boolean;
}

/** GET /v1/oauth/request: the app that asks for access, and the account that would give it. */
export interface ConnectRequest {
  client_name: string;
  sent_to: string;
  /** A website, a program on this computer, or an app that opens addresses of its own. */
  sent_to_kind: 'site' | 'computer' | 'app';
  email: string;
  credits: number;
  too_many_keys: boolean;
}

export interface ApiKey {
  id: number;
  name: string;
  prefix: string;
  created_at: string;
  last_used_at: string | null;
  /** True for a key of a signup by API that the owner did not keep or revoke yet. */
  unconfirmed: boolean;
}

export interface UsageCounts {
  requests: number;
  checks: number;
  send: number;
  hold: number;
  kill: number;
  credits: number;
}

export interface Usage {
  days: (UsageCounts & { day: string })[];
  total: UsageCounts;
}

export interface CreditEvent {
  id: number;
  kind: 'signup' | 'purchase' | 'refund' | 'manual';
  delta: number;
  amount_cents: number | null;
  currency: string | null;
  created_at: string;
}

export interface StatusCheck {
  name: string;
  ok: boolean | null;
  detail: string;
  last_check_at: string | null;
  last_ok_at: string | null;
  success_rate: number | null;
  daily: (number | null)[];
}

export interface StatusBody {
  state: 'operational' | 'degraded' | 'outage' | 'unknown';
  updated_at: string | null;
  stale: boolean;
  window_days: number;
  days: string[];
  checks: StatusCheck[];
}

// ---------------------------------------------------------------- text helpers

export const when = (iso: string | null | undefined, never: string) =>
  iso ? `${iso.slice(0, 16).replace('T', ' ')} UTC` : never;
export const day = (iso: string | null | undefined) => (iso ? iso.slice(0, 10) : '');
