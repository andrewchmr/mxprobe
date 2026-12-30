'use client';

// The page that asks a person if an app may connect. An app sends the browser here with its request
// in the query. The API checks the request and says who asks and where the access goes; this page
// shows that, and only a click sends the person back to the app.
//
// The name of the app comes from the app, so the page always shows the address that gets the access.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ApiError, api, auth, type ConnectRequest } from '@/lib/api';
import { connectRequest } from '@/lib/connect-request';
import { fill } from '@/lib/format';
import { localHref } from '@/lib/i18n';
import { track } from '@/lib/track';
import { useWords } from '@/hooks/use-words';
import { BrandMark } from '@/components/brand-mark';
import { PageLang } from '@/components/page-lang';
import { Rich } from '@/components/rich';
import { Button } from '@/components/ui/button';

type State =
  | { at: 'reading' }
  | { at: 'none' }
  | { at: 'ask'; request: ConnectRequest }
  | { at: 'done' }
  | { at: 'failed'; error: unknown };

/** The request, read one time for the question and for the answer: the two must be the same. */
const NAMES = [
  'client_id',
  'redirect_uri',
  'response_type',
  'code_challenge',
  'code_challenge_method',
  'state',
];
function parse(query: string): Record<string, string> {
  const q = new URLSearchParams(query);
  if (NAMES.some((n) => q.getAll(n).length > 1))
    throw new ApiError(400, { message: 'The request of the app has a parameter two times.' });
  return Object.fromEntries(NAMES.filter((n) => q.has(n)).map((n) => [n, q.get(n)!]));
}

const link = 'underline underline-offset-4 hover:text-foreground';
const text = (v: unknown) => (typeof v === 'string' ? v : '');

export function Consent() {
  const router = useRouter();
  const { lang, t, f, fail } = useWords();
  const w = t.consent;
  const [state, setState] = useState<State>({ at: 'reading' });
  const [busy, setBusy] = useState(false);
  const asked = useRef<Record<string, string>>({});

  useEffect(() => {
    // The request leaves the address bar at once, so it does not stay in the history.
    const fresh = window.location.search.slice(1);
    if (fresh) {
      connectRequest.save(fresh);
      window.history.replaceState(null, '', window.location.pathname);
    }
    const query = fresh || connectRequest.read();
    let live = true;
    const read = async (): Promise<State> => {
      if (!query) return { at: 'none' };
      if (!auth.token) return toLogin();
      try {
        asked.current = parse(query);
        const params = new URLSearchParams(asked.current);
        const request = await api<ConnectRequest>('GET', `/v1/oauth/request?${params}`);
        return { at: 'ask', request };
      } catch (error) {
        return refused(error);
      }
    };
    void read().then((next) => live && setState(next));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the page opens
  }, []);

  function toLogin(): State {
    auth.clear();
    router.replace('/login');
    return { at: 'reading' };
  }

  const refused = (error: unknown): State =>
    error instanceof ApiError && error.status === 401 ? toLogin() : { at: 'failed', error };

  async function answer(allow: boolean) {
    setBusy(true);
    try {
      const out = await api<{ redirect: string }>('POST', '/v1/oauth/authorize', {
        allow,
        ...asked.current,
      });
      track(allow ? 'connect_allowed' : 'connect_cancelled');
      connectRequest.clear();
      setState({ at: 'done' });
      window.location.assign(out.redirect);
    } catch (error) {
      setState(refused(error));
    }
    setBusy(false);
  }

  async function otherAccount() {
    await api('POST', '/v1/logout').catch(() => {});
    setState(toLogin());
  }

  const strong = (v: ReactNode) => <span className="font-medium text-foreground">{v}</span>;
  const how = (
    <p className="text-sm text-muted-foreground">
      <a href={localHref(lang, '/docs/mcp')} target="_blank" rel="noreferrer" className={link}>
        {w.howItWorks}
      </a>
    </p>
  );

  let title: string = w.reading;
  let content: ReactNode = null;

  if (state.at === 'ask') {
    const { request: r } = state;
    const sent = { site: w.sentToSite, computer: w.sentToComputer, app: w.sentToApp }[
      r.sent_to_kind
    ];
    title = fill(w.title, { app: r.client_name });
    content = (
      <>
        <p className="text-sm text-muted-foreground">
          <Rich text={w.asks} lang={lang} values={{ email: strong(r.email) }} />
        </p>
        <p className="rounded-md border bg-muted/50 px-3 py-2 text-sm">
          <Rich
            text={sent}
            lang={lang}
            values={{ to: <strong className="wrap-anywhere">{r.sent_to}</strong> }}
          />
        </p>
        {r.too_many_keys ? (
          <TooManyKeys />
        ) : (
          <>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
              {w.points.map((p) => (
                <li key={p}>
                  <Rich
                    text={fill(p, { href: '/dashboard/keys', credits: f.num(r.credits) })}
                    lang={lang}
                    linkClass={link}
                    newTab
                  />
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 sm:flex-row-reverse">
              <Button className="sm:flex-1" disabled={busy} onClick={() => void answer(true)}>
                {w.allow}
              </Button>
              <Button
                className="sm:flex-1"
                variant="outline"
                disabled={busy}
                onClick={() => void answer(false)}
              >
                {w.cancel}
              </Button>
            </div>
          </>
        )}
        <p className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <button type="button" className={link} onClick={() => void otherAccount()}>
            {w.otherAccount}
          </button>
          <a href={localHref(lang, '/docs/mcp')} target="_blank" rel="noreferrer" className={link}>
            {w.howItWorks}
          </a>
        </p>
      </>
    );
  } else if (state.at === 'done') {
    title = w.opening;
    content = <p className="text-sm text-muted-foreground">{w.done}</p>;
  } else if (state.at === 'none') {
    title = w.noRequestTitle;
    content = (
      <>
        <p className="text-sm text-muted-foreground">{w.noRequest}</p>
        {how}
      </>
    );
  } else if (state.at === 'failed') {
    const { error } = state;
    const code = error instanceof ApiError ? error.code : '';
    const body = error instanceof ApiError ? error.body : {};
    if (code === 'too_many_keys') {
      title = w.failedTitle;
      content = <TooManyKeys />;
    } else {
      let message: string;
      if (code === 'unknown_client') [title, message] = [w.unknownTitle, w.unknown];
      else if (code === 'invalid_redirect_uri') [title, message] = [w.addressTitle, w.address];
      else if (code === 'invalid_oauth_request')
        [title, message] = [w.invalidTitle, fill(w.invalid, { app: text(body.client_name) })];
      else [title, message] = [w.failedTitle, fail(error)];
      content = (
        <>
          <p role="alert" className="text-sm text-muted-foreground">
            {message}
          </p>
          {/* Never by itself: the page must not send a person to an address that an app chose. */}
          {text(body.return_to) ? (
            <Button asChild variant="outline">
              <a href={text(body.return_to)}>{fill(w.goBack, { to: text(body.sent_to) })}</a>
            </Button>
          ) : null}
          {how}
        </>
      );
    }
  }

  return (
    <>
      <PageLang lang={lang} title={title} />
      <p className="mb-6 flex items-center gap-2 font-semibold tracking-tight">
        <BrandMark />
        MX Probe
      </p>
      <h1 className="text-2xl font-semibold tracking-tight break-words">{title}</h1>
      <div className="mt-4 space-y-5">{content}</div>
    </>
  );
}

function TooManyKeys() {
  const { t } = useWords();
  return (
    <div className="space-y-3 rounded-md border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
      <p className="font-medium">{t.consent.fullTitle}</p>
      <p className="text-muted-foreground">{t.consent.full}</p>
      <Button asChild size="sm" variant="outline">
        <Link href="/dashboard/keys">{t.consent.manageKeys}</Link>
      </Button>
    </div>
  );
}
