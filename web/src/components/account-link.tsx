'use client';

// Header link to the account: "Get API key" for a visitor, "Dashboard" once the browser holds a
// session. The check runs in the browser, so each page stays a static file.

import Link from 'next/link';
import { useToken } from '@/hooks/use-api';

export function AccountLink({ getKey, dashboard }: { getKey: string; dashboard: string }) {
  const signedIn = Boolean(useToken());
  return (
    <Link
      href={signedIn ? '/dashboard' : '/login'}
      prefetch={false}
      className="rounded-md bg-neutral-900 px-3.5 py-1.5 font-medium whitespace-nowrap text-white hover:bg-neutral-700"
    >
      {signedIn ? dashboard : getKey}
    </Link>
  );
}
