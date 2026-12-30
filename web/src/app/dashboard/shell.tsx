'use client';

// The frame of the dashboard: the sidebar, the account menu and the sign-in
// check. The pages are static files, so the check runs in the browser: with no
// session the shell goes to /login and shows nothing of the dashboard.

import Link from 'next/link';
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { Toaster } from '@/components/ui/sonner';
import { BrandMark } from '@/components/brand-mark';
import { ApiError, api, type Account } from '@/lib/api';
import { Rich } from '@/components/rich';
import { signOutLocal, useToken } from '@/hooks/use-api';
import { useWords } from '@/hooks/use-words';
import { localHref } from '@/lib/i18n';
import { AccountContext } from './account';
import { Nav } from './nav';
import { UserMenu } from './user-menu';
import { Surface } from './surface';

export function Shell({ children }: { children: ReactNode }) {
  const token = useToken();
  const { lang, t } = useWords();
  const [account, setAccount] = useState<Account | undefined>(undefined);
  // False on the server and in the first frame, so the static file and the first render agree.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const reload = useCallback(async () => {
    try {
      setAccount(await api<Account>('GET', '/v1/account'));
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) signOutLocal();
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!token) {
      window.location.replace('/login');
      return;
    }
    let live = true;
    api<Account>('GET', '/v1/account').then(
      (a) => live && setAccount(a),
      (err) => err instanceof ApiError && err.status === 401 && signOutLocal(),
    );
    return () => {
      live = false;
    };
  }, [mounted, token]);

  const state = useMemo(() => ({ account, reload }), [account, reload]);
  const user = { email: account?.email ?? '' };

  return (
    <AccountContext.Provider value={state}>
      <div className="flex min-h-screen bg-background text-foreground">
        <Surface name="dashboard" />
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r bg-muted/30 md:flex">
          <div className="flex h-14 items-center px-5">
            <Link
              href={localHref(lang, '/')}
              className="flex items-center gap-2 font-semibold tracking-tight"
            >
              <BrandMark />
              MX Probe
            </Link>
          </div>
          <div className="flex-1 px-3 py-2">
            <Nav />
          </div>
          <div className="border-t p-3">
            <UserMenu user={user} />
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Small screens: brand row and a horizontal nav. */}
          <header className="flex h-14 items-center justify-between border-b px-4 md:hidden">
            <Link
              href={localHref(lang, '/')}
              className="flex items-center gap-2 font-semibold tracking-tight"
            >
              <BrandMark />
              MX Probe
            </Link>
            <UserMenu user={user} compact />
          </header>
          <div className="overflow-x-auto border-b px-2 md:hidden">
            <Nav horizontal />
          </div>
          <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-6 md:py-8">
            {mounted && token ? children : null}
          </main>
        </div>
        <Toaster />
      </div>
      <noscript>
        <p className="p-6 text-sm">
          <Rich text={t.common.noScript} lang={lang} />
        </p>
      </noscript>
    </AccountContext.Provider>
  );
}
