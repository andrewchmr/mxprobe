// "Continue with Google". The API talks to Google; this browser keeps a secret (the verifier) and
// sends only its hash. The API sends the browser back to /login with a ticket in the hash of the
// address, and the ticket works only together with the secret. So a ticket that another person made
// cannot sign this browser in to their account.
import { ApiError, api } from './api';
import { API_CALLS } from './site';

const KEY = 'mxprobe_google';

const base64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

/** Leaves the page for Google. */
export async function startGoogle(): Promise<void> {
  const verifier = base64url(crypto.getRandomValues(new Uint8Array(32)));
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  sessionStorage.setItem(KEY, verifier);
  const challenge = base64url(new Uint8Array(hash));
  // Another host: the API sends the browser on to Google.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign(`${API_CALLS}/v1/login/google?challenge=${challenge}`);
}

/** What the API put in the hash of the address, once: the hash is removed at the same time. */
export function takeGoogleReturn(): { ticket?: string; error?: string } | null {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const ticket = params.get('google') ?? undefined;
  const error = params.get('google_error') ?? undefined;
  if (!ticket && !error) return null;
  window.history.replaceState(null, '', window.location.pathname);
  return { ticket, error };
}

export async function finishGoogle(ticket: string) {
  const verifier = sessionStorage.getItem(KEY);
  sessionStorage.removeItem(KEY);
  // This browser did not start a sign-in: the ticket is of another person.
  if (!verifier) throw new ApiError(400, { error: 'invalid_google_login' });
  return api<{ session_token: string; new_account: boolean }>('POST', '/v1/login/google', {
    ticket,
    verifier,
  });
}
