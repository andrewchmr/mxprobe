'use client';

// The sign-in: POST /v1/login mails a code, POST /v1/login/confirm gives the session. The first
// sign-in with an address makes the account, so there is no separate form for a new account.

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import Link from 'next/link';
import { ApiError, api, auth, failure } from '@/lib/api';
import { track } from '@/lib/track';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const linkButton = 'underline underline-offset-4 hover:text-foreground disabled:no-underline';

function goToDashboard() {
  // A full page load on purpose: the dashboard starts with the new session.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign('/dashboard');
}

export function LoginForm() {
  const [stage, setStage] = useState<'email' | 'code'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  // Names the code request of this browser. The code works only together with it.
  const [loginId, setLoginId] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // The API sends one mail in a minute to an address, so the button for a new code waits.
  const [held, setHeld] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  // A signed-in visitor who clicks the landing button lands on the dashboard, not on the form.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  useEffect(() => {
    if (auth.token) goToDashboard();
  }, []);

  function fail(err: unknown) {
    track('login_error', { code: err instanceof ApiError ? err.code : 'unknown' });
    setError(failure(err));
  }

  async function requestCode(address: string) {
    setBusy(true);
    setError(null);
    try {
      const out = await api<{ login_id: string }>('POST', '/v1/login', { email: address });
      track('login_code_requested');
      setLoginId(out.login_id);
      setEmail(address);
      setCode('');
      setStage('code');
      setHeld(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setHeld(false), 60_000);
    } catch (err) {
      fail(err);
    }
    setBusy(false);
  }

  async function confirm(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const out = await api<{ session_token: string; new_account: boolean }>(
        'POST',
        '/v1/login/confirm',
        { login_id: loginId, code: code.replace(/\s/g, '') },
      );
      track('login_code_verified', { new_account: out.new_account ? 1 : 0 });
      auth.setSession(out.session_token);
      goToDashboard();
    } catch (err) {
      if (err instanceof ApiError && err.code === 'invalid_login_code') {
        track('login_error', { code: err.code });
        setError(
          'That code is not correct, or it is not valid now. A code works once, for 10 minutes and 5 attempts.',
        );
      } else fail(err);
      setBusy(false);
    }
  }

  // The dashboard loads: no form in the meantime.
  if (mounted && auth.token) return null;

  return (
    <div className="space-y-4">
      {error ? (
        <p
          role="alert"
          className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm"
        >
          {error}
        </p>
      ) : null}

      {stage === 'email' ? (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            void requestCode(email.trim());
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoFocus
            />
          </div>
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? 'Sending…' : 'Email me a code'}
          </Button>
          <p className="text-sm text-muted-foreground">
            No password. A new address gets an account with 100 free checks, and no card is
            necessary. When you continue, you agree to the{' '}
            <Link href="/terms" className={linkButton}>
              terms
            </Link>{' '}
            and the{' '}
            <Link href="/privacy" className={linkButton}>
              privacy policy
            </Link>
            .
          </p>
        </form>
      ) : (
        <form className="space-y-4" onSubmit={confirm}>
          <p className="text-sm text-muted-foreground" role="status">
            We sent a code to <span className="font-medium text-foreground">{email}</span>. Enter it
            here, in this browser.
          </p>
          <div className="space-y-2">
            <Label htmlFor="code">Eight-digit code</Label>
            <Input
              id="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9 ]{8,9}"
              title="The eight digits from the email"
              maxLength={9}
              placeholder="12345678"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              autoFocus
            />
          </div>
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? 'Checking…' : 'Sign in'}
          </Button>
          <p className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <button
              type="button"
              className={linkButton}
              disabled={busy}
              onClick={() => {
                setStage('email');
                setError(null);
              }}
            >
              Use a different email
            </button>
            <button
              type="button"
              className={linkButton}
              disabled={busy || held}
              onClick={() => void requestCode(email)}
            >
              {held ? 'New code possible in a minute' : 'Send a new code'}
            </button>
          </p>
        </form>
      )}
    </div>
  );
}
