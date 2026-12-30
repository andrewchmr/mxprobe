'use client';

import { useSyncExternalStore } from 'react';
import type { StatusBody } from '@/lib/api';
import { API_CALLS } from '@/lib/site';

// GET /status, read once for the page (the footer, the landing page and /status share it) and
// again each minute while a component shows it. undefined: no answer yet. null: the API did not
// answer.
let body: StatusBody | null | undefined;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

async function read() {
  try {
    const res = await fetch(`${API_CALLS}/status`);
    const s = res.ok ? ((await res.json()) as StatusBody) : null;
    body = s && Array.isArray(s.checks) ? s : null;
  } catch {
    body = null;
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  if (!timer) {
    void read();
    timer = setInterval(() => void read(), 60_000);
  }
  return () => {
    listeners.delete(fn);
    if (listeners.size === 0) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

export function useStatus(): StatusBody | null | undefined {
  return useSyncExternalStore(
    subscribe,
    () => body,
    () => undefined,
  );
}

/** The colour of the dot next to a state, on the landing page, in the footer and on /status. */
export const STATE_DOT: Record<StatusBody['state'], string> = {
  operational: 'bg-emerald-500',
  degraded: 'bg-amber-500',
  outage: 'bg-red-500',
  unknown: 'bg-neutral-400',
};

export const STATE_TEXT: Record<StatusBody['state'], string> = {
  operational: 'All systems operational',
  degraded: 'Degraded performance',
  outage: 'Outage',
  unknown: 'Status unknown',
};

/** The names of the health checks for a reader. A new check shows its own name. */
export const CHECK_NAME: Record<string, { title: string; sub: string }> = {
  api: { title: 'API', sub: 'The API answers a request.' },
  smtp_probe: {
    title: 'Mailbox probe',
    sub: 'The probe asks a real mail server and gets a definite answer.',
  },
};
