'use client';

// The live status line in the footer of every page: "All services are online" with a green check,
// a link to /status. When the API does not answer or the state is not known, the line is left out:
// "Status unknown" on every page says nothing useful.
import Link from 'next/link';
import { STATE_DOT, useStatus } from '@/hooks/use-status';

const WORDS = {
  operational: 'All services are online',
  degraded: 'Some services are degraded',
  outage: 'Service outage',
} as const;

const RING = {
  operational: 'ring-emerald-500/20',
  degraded: 'ring-amber-500/20',
  outage: 'ring-red-500/20',
} as const;

export function FooterStatus() {
  const state = useStatus()?.state ?? 'unknown';
  if (state === 'unknown') return null;
  return (
    <Link
      href="/status"
      className="inline-flex items-center gap-2.5 text-foreground hover:underline"
    >
      <span
        aria-hidden
        className={`inline-flex h-4 w-4 items-center justify-center rounded-full ring-[3px] ${STATE_DOT[state]} ${RING[state]}`}
      >
        {state === 'operational' && (
          <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 text-white" fill="none">
            <path
              d="M3.5 8.5l3 3 6-7"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {WORDS[state]}
    </Link>
  );
}
