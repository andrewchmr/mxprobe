'use client';

// The sign-in, with Google (lib/google-login.ts) or with a code: POST /v1/login mails a code, POST
// /v1/login/confirm gives the session. The first sign-in with an address makes the account, so
// there is no separate form for a new account.

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { ApiError, api, auth } from '@/lib/api';
import { connectRequest } from '@/lib/connect-request';
import { finishGoogle, startGoogle, takeGoogleReturn } from '@/lib/google-login';
import { track } from '@/lib/track';
import { useWords } from '@/hooks/use-words';
import { GoogleIcon } from '@/components/icons/google-icon';
import { PageLang } from '@/components/page-lang';
import { Rich } from '@/components/rich';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const linkButton = 'underline underline-offset-4 hover:text-foreground disabled:no-underline';

/** To the app that waits for an answer, or to the dashboard. */
function goOn() {
  // A full page load on purpose: the next page starts with the new session.
  window.location.assign(connectRequest.read() ? '/oauth/authorize' : '/dashboard');
}

export function LoginForm() {
  const { lang, t, fail: text } = useWords();
  const w = t.login;
  const [stage, setStage] = useState<'email' | 'code'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  // Names the code request of this browser. The code works only together with it.
  const [loginId, setLoginId] = useState('');
  const [busy, setBusy] = useState(false);
  // The failure itself and not its text: the text follows the language of the reader.
  const [error, setError] = useState<unknown>(null);
  // The button shows only when the API says that the sign-in with Google is on.
  const [google, setGoogle] = useState<'off' | 'on' | 'leaving' | 'back'>('off');
  // The API sends one mail in a minute to an address, so the button for a new code waits.
  const [held, setHeld] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const connecting = useSyncExternalStore(
    () => () => {},
    () => connectRequest.read() !== null,
    () => false,
  );

  // A signed-in visitor who clicks the landing button lands on the dashboard, not on the form.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  useEffect(() => {
    const back = takeGoogleReturn();
    if (auth.token) return goOn();
    if (back?.ticket) {
      const { ticket } = back;
      void Promise.resolve().then(() => setGoogle('back'));
      finishGoogle(ticket).then(
        (out) => {
          track('login_google', { new_account: out.new_account ? 1 : 0 });
          auth.setSession(out.session_token);
          goOn();
        },
        (err) => {
          setGoogle('on');
          fail(err);
        },
      );
      return;
    }
    if (back?.error) {
      const error = new ApiError(400, { error: `google_${back.error}` });
      void Promise.resolve().then(() => fail(error));
    }
    api<{ google: boolean }>('GET', '/v1/login/options').then(
      (o) => setGoogle(o.google ? 'on' : 'off'),
      () => {}, // The form with the code says it when the API does not answer.
    );
  }, []);

  // The Back button of the browser can show this page again as it was when it left for Google.
  useEffect(() => {
    const shown = (e: PageTransitionEvent) => {
      if (e.persisted) setGoogle((g) => (g === 'leaving' ? 'on' : g));
    };
    window.addEventListener('pageshow', shown);
    return () => window.removeEventListener('pageshow', shown);
  }, []);

  function fail(err: unknown) {
    track('login_error', { code: err instanceof ApiError ? err.code : 'unknown' });
    setError(err);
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
      goOn();
    } catch (err) {
      fail(err);
      setBusy(false);
    }
  }

  // The next page loads: no form in the meantime.
  if (mounted && auth.token) return null;

  return (
    <>
      <PageLang lang={lang} title={w.signIn} />
      <h1 className="text-2xl font-semibold tracking-tight">{w.title}</h1>
      {connecting ? <p className="mt-2 text-sm text-muted-foreground">{w.connecting}</p> : null}
      <div className="mt-8 space-y-4">
        {error ? (
          <p
            role="alert"
            className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm"
          >
            {text(error)}
          </p>
        ) : null}

        {google === 'back' ? (
          <p role="status" className="text-sm text-muted-foreground">
            {w.googleBack}
          </p>
        ) : stage === 'email' ? (
          <>
            {google === 'off' ? null : (
              <>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  disabled={google === 'leaving'}
                  onClick={() => {
                    setGoogle('leaving');
                    setError(null);
                    track('login_google_click');
                    startGoogle().catch((err) => {
                      setGoogle('on');
                      fail(err);
                    });
                  }}
                >
                  <GoogleIcon className="size-4" />
                  {google === 'leaving' ? w.googleBusy : w.google}
                </Button>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="h-px flex-1 bg-border" />
                  {w.or}
                  <span className="h-px flex-1 bg-border" />
                </div>
              </>
            )}
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void requestCode(email.trim());
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="email">{w.email}</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder={w.emailPlaceholder}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoFocus
                />
              </div>
              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? w.sending : w.send}
              </Button>
              <p className="text-sm text-muted-foreground">
                <Rich text={w.agree} lang={lang} linkClass={linkButton} />
              </p>
            </form>
          </>
        ) : (
          <form className="space-y-4" onSubmit={confirm}>
            <p className="text-sm text-muted-foreground" role="status">
              <Rich
                text={w.sent}
                lang={lang}
                values={{ email: <span className="font-medium text-foreground">{email}</span> }}
              />
            </p>
            <div className="space-y-2">
              <Label htmlFor="code">{w.code}</Label>
              <Input
                id="code"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9 ]{8,9}"
                title={w.codeTitle}
                maxLength={9}
                placeholder="12345678"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                autoFocus
              />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? w.checking : w.signIn}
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
                {w.otherEmail}
              </button>
              <button
                type="button"
                className={linkButton}
                disabled={busy || held}
                onClick={() => void requestCode(email)}
              >
                {held ? w.newCodeWait : w.newCode}
              </button>
            </p>
          </form>
        )}
      </div>
    </>
  );
}
