// The hosted API's wire types. The server returns them, the `mxprobe` client
// expects them. Types only: nothing here runs.
import type { Summary, VerifyResult } from "./types.ts";

/** Every error response: { error, message } plus route-specific extras. */
export interface ApiErrorBody {
  error: string;
  message: string;
  retry_after_seconds?: number;
  credits_left?: number;
  needed?: number;
  /** On a 402: the key's payment link, for a person to open. */
  checkout_url?: string;
  checkout_hint?: string;
  max?: number;
}

export interface SignupResponse {
  api_key: string;
  email: string;
  credits: number;
  mailed: boolean;
  message: string;
  /** The key's payment link; it never expires. */
  checkout_url?: string;
}

export interface VerifyResponse {
  results: VerifyResult[];
  summary: Summary;
  credits_used: number;
  credits_left: number;
}

export interface BalanceResponse {
  email: string;
  credits: number;
  checks_total: number;
  created_at: string;
  /** The key's payment link; it never expires. */
  buy_url?: string;
}

export interface CheckoutResponse {
  url: string;
  credits: number;
  amount_usd: number;
  packs: number;
  session_id: string;
  message: string;
}

// ------------------------------------------------------------ the dashboard

export interface LoginResponse {
  /** Send it back with the code. The code works only together with it. */
  login_id: string;
  message: string;
}

/** A sign-in of the dashboard: a bearer token that ends at expires_at. */
export interface SessionResponse {
  session_token: string;
  expires_at: string;
  /** True when this sign-in made the account. */
  new_account: boolean;
}

export interface AccountResponse {
  email: string;
  credits: number;
  checks_total: number;
  created_at: string;
  has_purchased: boolean;
  pack: { credits: number; usd: number };
  checks_per_minute: number;
  /** False when the server cannot take a payment. */
  payments: boolean;
}

export interface ApiKeyView {
  id: number;
  name: string;
  prefix: string;
  created_at: string;
  last_used_at: string | null;
  /** True for a key of a signup by API that the owner has not kept or revoked yet. */
  unconfirmed: boolean;
}

export interface KeysResponse {
  keys: ApiKeyView[];
  max: number;
}

export interface NewKeyResponse {
  /** The key itself. This is the only answer that has it. */
  api_key: string;
  key: ApiKeyView;
}

export interface UsageCounts {
  requests: number;
  checks: number;
  send: number;
  hold: number;
  kill: number;
  /** Credits used, after the refunds. */
  credits: number;
}

export interface UsageResponse {
  /** One entry per UTC day, the oldest first. */
  days: (UsageCounts & { day: string })[];
  total: UsageCounts;
}

export interface CreditsHistoryResponse {
  /** The newest first, at most 100. The refunds of one day are one event. */
  events: { id: number; kind: "signup" | "purchase" | "refund" | "manual"; delta: number; amount_cents: number | null; currency: string | null; created_at: string }[];
}

export type StatusState = "operational" | "degraded" | "outage" | "unknown";

export interface StatusCheckView {
  name: string;
  ok: boolean;
  detail: string;
  last_check_at: string;
  last_ok_at: string | null;
  /** Percent of good runs in the window; null without a run. */
  success_rate: number | null;
  /** Percent of good runs per day of `days`; null for a day without a run. */
  daily: (number | null)[];
}

export interface StatusResponse {
  state: StatusState;
  updated_at: string | null;
  /** True when the newest run is too old to say something about now. */
  stale: boolean;
  window_days: number;
  days: string[];
  checks: StatusCheckView[];
}
