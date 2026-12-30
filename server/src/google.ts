// Sign in with Google: the authorization code flow, with the client secret on this server.
// Google is asked for one fact only: which address the person has.
import type { FetchLike } from "./types.ts";

export interface GoogleConfig {
  clientId: string;
  clientSecret: string;
  /** For tests. */
  authUrl?: string;
  tokenUrl?: string;
}

const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const ISSUERS = new Set(["https://accounts.google.com", "accounts.google.com"]);

export function googleAuthUrl(cfg: GoogleConfig, p: { redirectUri: string; state: string; nonce: string }): string {
  const url = new URL(cfg.authUrl ?? AUTH_URL);
  const params = { client_id: cfg.clientId, redirect_uri: p.redirectUri, response_type: "code", scope: "openid email", state: p.state, nonce: p.nonce, prompt: "select_account" };
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return url.toString();
}

/** The address of the person, or why Google cannot vouch for it. */
export type GoogleIdentity = { email: string } | { error: "unverified" };

/**
 * The code for the address. The ID token comes from Google over TLS as the answer to our own
 * request, so OpenID Connect (Core 3.1.3.7, point 6) lets us skip its signature; the claims are
 * all checked.
 */
export async function googleIdentity(cfg: GoogleConfig, p: { code: string; redirectUri: string; nonce: string; nowSec: number; fetchImpl: FetchLike }): Promise<GoogleIdentity> {
  const res = await p.fetchImpl(cfg.tokenUrl ?? TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ code: p.code, client_id: cfg.clientId, client_secret: cfg.clientSecret, redirect_uri: p.redirectUri, grant_type: "authorization_code" }).toString(),
  });
  const body = (await res.json()) as { id_token?: unknown; error?: unknown } | null;
  if (!res.ok || typeof body?.id_token !== "string") throw new Error(`google token endpoint: ${res.status} ${typeof body?.error === "string" ? body.error : ""}`);
  const claims = JSON.parse(Buffer.from(body.id_token.split(".")[1] ?? "", "base64url").toString("utf8")) as Record<string, unknown>;
  if (!ISSUERS.has(String(claims["iss"])) || claims["aud"] !== cfg.clientId || claims["nonce"] !== p.nonce || !(Number(claims["exp"]) > p.nowSec)) throw new Error("google id token: a claim is not correct");
  const email = typeof claims["email"] === "string" ? claims["email"].toLowerCase() : "";
  // An address opens the account of that address here, so Google must be the one that runs the
  // mailbox now: Gmail, or a Workspace domain ("hd"). For another address Google only knows that
  // somebody had it at some time. That person signs in with a code by mail.
  const runsMailbox = /@(gmail|googlemail)\.com$/.test(email) || (typeof claims["hd"] === "string" && claims["hd"] !== "");
  return email && claims["email_verified"] === true && runsMailbox ? { email } : { error: "unverified" };
}
