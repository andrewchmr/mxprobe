// One SQLite file. Keys and credits, a 24-hour verify log, daily counts
// without addresses, daily funnel counts, Stripe event ids, subscribers and
// feedback.
import { DatabaseSync } from "node:sqlite";
import { summarize, type VerifyResult } from "mxprobe-core";

const NOW = "strftime('%Y-%m-%dT%H:%M:%fZ','now')";

const SCHEMA = `
CREATE TABLE IF NOT EXISTS keys (
  id INTEGER PRIMARY KEY,
  key_hash TEXT NOT NULL UNIQUE,
  key_prefix TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  credits INTEGER NOT NULL DEFAULT 0,
  checks_total INTEGER NOT NULL DEFAULT 0,
  revoked INTEGER NOT NULL DEFAULT 0,
  signup_ip TEXT,
  created_at TEXT NOT NULL DEFAULT (${NOW}),
  last_used_at TEXT,
  low_notice_at TEXT,
  owner_at TEXT
);
CREATE INDEX IF NOT EXISTS keys_signup_ip ON keys(signup_ip, created_at);
CREATE TABLE IF NOT EXISTS credit_events (
  id INTEGER PRIMARY KEY,
  key_id INTEGER NOT NULL REFERENCES keys(id),
  delta INTEGER NOT NULL,
  kind TEXT NOT NULL,
  ref TEXT,
  created_at TEXT NOT NULL DEFAULT (${NOW})
);
CREATE TABLE IF NOT EXISTS verify_log (
  id INTEGER PRIMARY KEY,
  key_id INTEGER,
  email TEXT NOT NULL,
  action TEXT NOT NULL,
  verdict TEXT NOT NULL,
  reason TEXT,
  mx TEXT,
  smtp TEXT,
  catch_all INTEGER,
  ms INTEGER,
  created_at TEXT NOT NULL DEFAULT (${NOW})
);
CREATE INDEX IF NOT EXISTS verify_log_created ON verify_log(created_at);
CREATE TABLE IF NOT EXISTS stats_daily (
  day TEXT PRIMARY KEY,
  checks INTEGER NOT NULL DEFAULT 0,
  send INTEGER NOT NULL DEFAULT 0,
  hold INTEGER NOT NULL DEFAULT 0,
  kill INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS funnel_daily (
  day TEXT NOT NULL,
  name TEXT NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, name)
);
CREATE TABLE IF NOT EXISTS stripe_events (
  id TEXT PRIMARY KEY,
  type TEXT,
  created_at TEXT NOT NULL DEFAULT (${NOW})
);
CREATE TABLE IF NOT EXISTS subscribers (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  ip TEXT,
  created_at TEXT NOT NULL DEFAULT (${NOW})
);
CREATE TABLE IF NOT EXISTS feedback (
  id INTEGER PRIMARY KEY,
  email TEXT,
  message TEXT NOT NULL,
  ip TEXT,
  created_at TEXT NOT NULL DEFAULT (${NOW})
);
-- The API keys of an account. "keys" is the account (one row per address);
-- its key_hash is the first key and stays the secret of the payment link, so
-- it is never changed, not even when that key is revoked here.
CREATE TABLE IF NOT EXISTS api_keys (
  id INTEGER PRIMARY KEY,
  account_id INTEGER NOT NULL REFERENCES keys(id),
  key_hash TEXT NOT NULL UNIQUE,
  key_prefix TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (${NOW}),
  last_used_at TEXT,
  revoked_at TEXT,
  -- 1 for a key of a signup by API: nobody has proved the mailbox at that time,
  -- so the owner says in the dashboard to keep it or to revoke it.
  unconfirmed INTEGER NOT NULL DEFAULT 0,
  -- The app that holds this key, when the person connected one by OAuth.
  oauth_client_id TEXT
);
CREATE INDEX IF NOT EXISTS api_keys_account ON api_keys(account_id);
-- A sign-in that waits for its mailed code. The browser that asked holds the id
-- behind id_hash, so nobody else can use up the attempts of this code. A row
-- is there for each request, also with no account: the rows are the rate limit.
CREATE TABLE IF NOT EXISTS login_codes (
  id_hash TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  ip TEXT NOT NULL,
  code_hash TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  used INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS login_codes_email ON login_codes(email, created_at);
-- A session token of the dashboard. It works until expires_at or sign-out.
CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY,
  account_id INTEGER NOT NULL REFERENCES keys(id),
  token_hash TEXT NOT NULL UNIQUE,
  ip TEXT NOT NULL,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_account ON sessions(account_id);
-- A sign-in with Google. The browser keeps the secret behind "challenge", so
-- only the browser that started the sign-in can finish it.
CREATE TABLE IF NOT EXISTS google_logins (
  state_hash TEXT PRIMARY KEY,
  challenge TEXT NOT NULL,
  nonce TEXT NOT NULL,
  -- Set when Google sends the person back: who it is, and the ticket for the website.
  ticket_hash TEXT UNIQUE,
  email TEXT,
  created_at TEXT NOT NULL
);
-- The apps that registered themselves for the hosted MCP server. A row gives no access.
CREATE TABLE IF NOT EXISTS oauth_clients (
  client_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  redirect_uris TEXT NOT NULL,
  created_at TEXT NOT NULL,
  approved_at TEXT
);
CREATE TABLE IF NOT EXISTS oauth_codes (
  code_hash TEXT PRIMARY KEY,
  client_id TEXT NOT NULL REFERENCES oauth_clients(client_id),
  account_id INTEGER NOT NULL REFERENCES keys(id),
  redirect_uri TEXT NOT NULL,
  challenge TEXT NOT NULL,
  created_at TEXT NOT NULL
);
-- Counts per account and day, for the usage page. No addresses.
CREATE TABLE IF NOT EXISTS usage_daily (
  account_id INTEGER NOT NULL REFERENCES keys(id),
  day TEXT NOT NULL,
  requests INTEGER NOT NULL DEFAULT 0,
  checks INTEGER NOT NULL DEFAULT 0,
  send INTEGER NOT NULL DEFAULT 0,
  hold INTEGER NOT NULL DEFAULT 0,
  kill INTEGER NOT NULL DEFAULT 0,
  credits INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (account_id, day)
);
-- The status page: the newest result of each health check, and counts per day.
CREATE TABLE IF NOT EXISTS status_checks (
  name TEXT PRIMARY KEY,
  position INTEGER NOT NULL,
  ok INTEGER NOT NULL,
  detail TEXT NOT NULL,
  last_check_at TEXT NOT NULL,
  last_ok_at TEXT
);
CREATE TABLE IF NOT EXISTS status_days (
  day TEXT NOT NULL,
  name TEXT NOT NULL,
  ok INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, name)
);
`;

/** An account: one address, one balance. The API keys are in ApiKeyRow. */
export interface KeyRow {
  id: number;
  key_hash: string;
  key_prefix: string;
  email: string;
  credits: number;
  checks_total: number;
  /** 0 or 1 */
  revoked: number;
  signup_ip: string | null;
  created_at: string;
  last_used_at: string | null;
  /** When the low-credit mail went out; cleared by a purchase. */
  low_notice_at: string | null;
  /** The first sign-in with a code by mail: from then on, the owner of the address is known. */
  owner_at: string | null;
}

/** A key as `admin keys` lists it: everything but the hash. */
export type KeyListing = Omit<KeyRow, "key_hash" | "owner_at">;

export interface ApiKeyRow {
  id: number;
  account_id: number;
  key_prefix: string;
  name: string;
  created_at: string;
  last_used_at: string | null;
  revoked_at: string | null;
  /** 1 until the owner keeps a key that a signup by API made. */
  unconfirmed: number;
}

/** The name of the key that a signup by API gives. */
const SIGNUP_KEY_NAME = "API signup";

/** The key_prefix of an account that a person made in the dashboard: it has no key yet. */
export const NO_FIRST_KEY = "dashboard";

export interface LoginCodeRow {
  id_hash: string;
  email: string;
  ip: string;
  code_hash: string;
  attempts: number;
  /** 0 or 1 */
  used: number;
  created_at: string;
}

export interface GoogleLoginRow {
  challenge: string;
  nonce: string;
  email: string | null;
  created_at: string;
}

export interface OauthClientRow {
  client_id: string;
  name: string;
  redirect_uris: string[];
}

export interface OauthCodeRow {
  client_id: string;
  account_id: number;
  redirect_uri: string;
  challenge: string;
  created_at: string;
}

export interface SessionRow {
  id: number;
  account_id: number;
  created_at: string;
  expires_at: string;
}

export interface CreditEventRow {
  id: number;
  delta: number;
  kind: CreditKind;
  /** What the person paid, in cents; null for older purchases and for every other kind. */
  amount_cents: number | null;
  currency: string | null;
  created_at: string;
}

export interface UsageDay {
  day: string;
  requests: number;
  checks: number;
  send: number;
  hold: number;
  kill: number;
  credits: number;
}

export interface StatusCheckRow {
  name: string;
  /** 0 or 1 */
  ok: number;
  detail: string;
  last_check_at: string;
  last_ok_at: string | null;
}

export interface StatusDayRow {
  day: string;
  name: string;
  ok: number;
  total: number;
}

export type CreditKind = "signup" | "purchase" | "refund" | "manual";

export interface NewKey {
  email: string;
  keyHash: string;
  keyPrefix: string;
  credits: number;
  ip?: string | null;
}

export interface DailyStats {
  day: string;
  checks: number;
  send: number;
  hold: number;
  kill: number;
}

/** Steps of the way to a payment, counted per day. */
export type FunnelEvent = "signup" | "signup_no_free" | "verify_402" | "checkout" | "buy_link" | "low_notice" | "mcp_connect";

export interface Stats {
  keys: number;
  keys_revoked: number;
  purchases: number;
  paying_keys: number;
  checks_total: number;
  credits_outstanding: number;
  subscribers: number;
  feedback: number;
  last_30_days: DailyStats[];
  verdict_mix: Omit<DailyStats, "day">;
  /** All-time totals per funnel event. */
  funnel: Partial<Record<FunnelEvent, number>>;
  /** Keys that were sent the low-credit mail and have not bought since. */
  low_credit_keys: number;
}

export interface Db {
  readonly raw: DatabaseSync;
  createKey(key: NewKey): KeyRow;
  keyById(id: number | bigint): KeyRow | null;
  /** The account of an API key, and the key. A revoked key is returned too: the caller tells the person. */
  accountByApiKey(hash: string): { account: KeyRow; apiKey: ApiKeyRow } | null;
  keyByEmail(email: string): KeyRow | null;
  signupsFromIp(ip: string, sinceIso: string): number;
  /** Keys whose address is on this domain. */
  keysOnDomain(domain: string): number;
  /** Atomic: false when the key has fewer than n credits. */
  chargeCredits(keyId: number, n: number): boolean;
  addCredits(keyId: number, n: number, kind: CreditKind, ref?: string | null, paid?: { amountCents: number; currency: string } | null): KeyRow;
  /** The newest credit events. Refunds of one day are one row. */
  creditEvents(accountId: number, limit?: number): CreditEventRow[];
  /** The API keys that work, the newest first. */
  apiKeysOf(accountId: number): ApiKeyRow[];
  /** Null when the account has `max` keys that work. */
  addApiKey(accountId: number, key: { name: string; keyHash: string; keyPrefix: string; oauthClientId?: string }, max: number): ApiKeyRow | null;
  /** The keys of the account without the one that this app holds: a new connection replaces that key. */
  countKeysWithout(accountId: number, oauthClientId: string): number;
  /** Revokes a key that an app got by OAuth. Another key stays as it is. */
  revokeOauthKey(keyHash: string): boolean;
  addGoogleLogin(row: { stateHash: string; challenge: string; nonce: string; atIso: string }): void;
  googleLogin(stateHash: string): GoogleLoginRow | null;
  deleteGoogleLogin(stateHash: string): boolean;
  /** Atomic: false when the state came back before. */
  finishGoogleLogin(stateHash: string, ticketHash: string, email: string, atIso: string): boolean;
  /** Takes the row out, so a ticket works once. */
  takeGoogleTicket(ticketHash: string): GoogleLoginRow | null;
  pruneGoogleLogins(beforeIso: string): number;
  addOauthClient(client: OauthClientRow, atIso: string): void;
  oauthClient(clientId: string): OauthClientRow | null;
  /** Delete the apps that nobody approved and that registered before the ISO timestamp. */
  pruneOauthClients(beforeIso: string): number;
  addOauthCode(row: OauthCodeRow & { code_hash: string }): void;
  /** Takes the row out, so a code works once. */
  takeOauthCode(codeHash: string): OauthCodeRow | null;
  pruneOauthCodes(beforeIso: string): number;
  /** False when the account has no such key that works. */
  revokeApiKey(accountId: number, id: number): boolean;
  /** False when the account has no such key that works. */
  confirmApiKey(accountId: number, id: number): boolean;
  touchApiKey(id: number): void;
  addLoginCode(row: { idHash: string; email: string; ip: string; codeHash: string; atIso: string }): void;
  loginCode(idHash: string): LoginCodeRow | null;
  /** When the sign-ins for this address were asked for, the newest first. */
  loginCodesFor(email: string, sinceIso: string): { ip: string; created_at: string }[];
  /** Atomic: false when the code had `max` attempts already. */
  countLoginAttempt(idHash: string, max: number): boolean;
  /** Atomic: true for the one caller that may use the code. */
  useLoginCode(idHash: string): boolean;
  /** Delete the codes asked for before the ISO timestamp. */
  pruneLoginCodes(beforeIso: string): number;
  createSession(accountId: number, tokenHash: string, ip: string, atIso: string, expiresIso: string): void;
  /** True when this address has a sign-in of the account that has not ended. */
  hasSessionFrom(email: string, ip: string): boolean;
  sessionByHash(tokenHash: string): SessionRow | null;
  deleteSession(id: number): void;
  /** Delete the sessions that ended before the ISO timestamp. */
  pruneSessions(beforeIso: string): number;
  countUsage(accountId: number, day: string, u: Omit<UsageDay, "day">): void;
  usageOf(accountId: number, sinceDay: string): UsageDay[];
  /** One run of the health check. */
  recordStatus(atIso: string, checks: readonly { name: string; ok: boolean; detail: string }[]): void;
  statusChecks(): StatusCheckRow[];
  statusDays(sinceDay: string): StatusDayRow[];
  setRevoked(email: string, flag: boolean): boolean;
  /** True for the one caller that may send the low-credit mail; a purchase clears it. */
  claimLowNotice(keyId: number): boolean;
  releaseLowNotice(keyId: number): void;
  countFunnel(name: FunnelEvent, n?: number): void;
  logVerify(keyId: number, results: readonly VerifyResult[], ms: number): void;
  /** Delete log rows older than the ISO timestamp; returns how many. */
  purgeLog(olderThanIso: string): number;
  /** False when the event id was seen before. */
  claimStripeEvent(id: string, type: string): boolean;
  releaseStripeEvent(id: string): number;
  /** False when the address was already subscribed. */
  addSubscriber(email: string, ip?: string | null): boolean;
  addFeedback(email: string | null, message: string, ip?: string | null): number | bigint;
  /** The numbers the kill rule reads. */
  stats(): Stats;
  listKeys(): KeyListing[];
  close(): void;
}

const count = (row: Record<string, unknown> | undefined): number => Number(row?.["n"] ?? 0);

// node:sqlite rows have a null prototype; callers (and deepEqual in tests) expect plain objects.
const plain = <T>(row: Record<string, unknown> | undefined): T | null => (row ? ({ ...row } as T) : null);
const plainAll = <T>(rows: readonly Record<string, unknown>[]): T[] => rows.map((r) => ({ ...r }) as T);

export function openDb(path = ":memory:"): Db {
  const db = new DatabaseSync(path);
  db.exec("PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON;");
  db.exec(SCHEMA);
  // Columns added after the first deploy; CREATE TABLE IF NOT EXISTS skips them on an old file.
  const keyColumns = new Set(db.prepare("PRAGMA table_info(keys)").all().map((c) => String(c["name"])));
  if (!keyColumns.has("low_notice_at")) db.exec("ALTER TABLE keys ADD COLUMN low_notice_at TEXT");
  if (!keyColumns.has("owner_at")) db.exec("ALTER TABLE keys ADD COLUMN owner_at TEXT");
  const eventColumns = new Set(db.prepare("PRAGMA table_info(credit_events)").all().map((c) => String(c["name"])));
  if (!eventColumns.has("amount_cents")) db.exec("ALTER TABLE credit_events ADD COLUMN amount_cents INTEGER");
  if (!eventColumns.has("currency")) db.exec("ALTER TABLE credit_events ADD COLUMN currency TEXT");
  const apiKeyColumns = new Set(db.prepare("PRAGMA table_info(api_keys)").all().map((c) => String(c["name"])));
  if (!apiKeyColumns.has("oauth_client_id")) db.exec("ALTER TABLE api_keys ADD COLUMN oauth_client_id TEXT");
  db.exec("CREATE INDEX IF NOT EXISTS credit_events_key ON credit_events(key_id)");
  // Accounts from before the api_keys table: their one key moves in. A key that is there stays as it is.
  db.exec(`INSERT OR IGNORE INTO api_keys (account_id, key_hash, key_prefix, name, created_at, last_used_at, unconfirmed)
    SELECT id, key_hash, key_prefix, '${SIGNUP_KEY_NAME}', created_at, last_used_at, 1 FROM keys WHERE key_prefix <> '${NO_FIRST_KEY}'`);

  const q = {
    insertKey: db.prepare("INSERT INTO keys (key_hash, key_prefix, email, credits, signup_ip) VALUES (?, ?, ?, ?, ?)"),
    keyById: db.prepare("SELECT * FROM keys WHERE id = ?"),
    apiKeyByHash: db.prepare("SELECT id, account_id, key_prefix, name, created_at, last_used_at, revoked_at, unconfirmed FROM api_keys WHERE key_hash = ?"),
    apiKeyById: db.prepare("SELECT id, account_id, key_prefix, name, created_at, last_used_at, revoked_at, unconfirmed FROM api_keys WHERE id = ?"),
    apiKeysOf: db.prepare("SELECT id, account_id, key_prefix, name, created_at, last_used_at, revoked_at, unconfirmed FROM api_keys WHERE account_id = ? AND revoked_at IS NULL ORDER BY created_at DESC, id DESC"),
    insertApiKey: db.prepare("INSERT INTO api_keys (account_id, key_hash, key_prefix, name, unconfirmed, oauth_client_id) VALUES (?, ?, ?, ?, ?, ?)"),
    countKeysWithout: db.prepare("SELECT COUNT(*) AS n FROM api_keys WHERE account_id = ? AND revoked_at IS NULL AND oauth_client_id IS NOT ?"),
    revokeKeyOfApp: db.prepare(`UPDATE api_keys SET revoked_at = ${NOW} WHERE account_id = ? AND oauth_client_id = ? AND revoked_at IS NULL`),
    revokeOauthKey: db.prepare(`UPDATE api_keys SET revoked_at = ${NOW} WHERE key_hash = ? AND oauth_client_id IS NOT NULL AND revoked_at IS NULL`),
    addGoogleLogin: db.prepare("INSERT INTO google_logins (state_hash, challenge, nonce, created_at) VALUES (?, ?, ?, ?)"),
    googleLogin: db.prepare("SELECT challenge, nonce, email, created_at FROM google_logins WHERE state_hash = ? AND ticket_hash IS NULL"),
    deleteGoogleLogin: db.prepare("DELETE FROM google_logins WHERE state_hash = ? AND ticket_hash IS NULL"),
    finishGoogleLogin: db.prepare("UPDATE google_logins SET ticket_hash = ?, email = ?, created_at = ? WHERE state_hash = ? AND ticket_hash IS NULL"),
    takeGoogleTicket: db.prepare("DELETE FROM google_logins WHERE ticket_hash = ? RETURNING challenge, nonce, email, created_at"),
    pruneGoogleLogins: db.prepare("DELETE FROM google_logins WHERE created_at < ?"),
    addOauthClient: db.prepare("INSERT INTO oauth_clients (client_id, name, redirect_uris, created_at) VALUES (?, ?, ?, ?)"),
    oauthClient: db.prepare("SELECT client_id, name, redirect_uris FROM oauth_clients WHERE client_id = ?"),
    approveOauthClient: db.prepare("UPDATE oauth_clients SET approved_at = ? WHERE client_id = ?"),
    pruneOauthClients: db.prepare("DELETE FROM oauth_clients WHERE approved_at IS NULL AND created_at < ?"),
    addOauthCode: db.prepare("INSERT INTO oauth_codes (code_hash, client_id, account_id, redirect_uri, challenge, created_at) VALUES (?, ?, ?, ?, ?, ?)"),
    takeOauthCode: db.prepare("DELETE FROM oauth_codes WHERE code_hash = ? RETURNING client_id, account_id, redirect_uri, challenge, created_at"),
    pruneOauthCodes: db.prepare("DELETE FROM oauth_codes WHERE created_at < ?"),
    confirmApiKey: db.prepare("UPDATE api_keys SET unconfirmed = 0 WHERE id = ? AND account_id = ? AND revoked_at IS NULL"),
    revokeApiKey: db.prepare(`UPDATE api_keys SET revoked_at = ${NOW} WHERE id = ? AND account_id = ? AND revoked_at IS NULL`),
    touchApiKey: db.prepare(`UPDATE api_keys SET last_used_at = ${NOW} WHERE id = ?`),
    addLoginCode: db.prepare("INSERT INTO login_codes (id_hash, email, ip, code_hash, created_at) VALUES (?, ?, ?, ?, ?)"),
    loginCode: db.prepare("SELECT * FROM login_codes WHERE id_hash = ?"),
    loginCodesFor: db.prepare("SELECT ip, created_at FROM login_codes WHERE email = ? AND created_at > ? ORDER BY created_at DESC"),
    countLoginAttempt: db.prepare("UPDATE login_codes SET attempts = attempts + 1 WHERE id_hash = ? AND attempts < ?"),
    useLoginCode: db.prepare("UPDATE login_codes SET used = 1 WHERE id_hash = ? AND used = 0"),
    pruneLoginCodes: db.prepare("DELETE FROM login_codes WHERE created_at < ?"),
    setOwner: db.prepare("UPDATE keys SET owner_at = ? WHERE id = ? AND owner_at IS NULL"),
    createSession: db.prepare("INSERT INTO sessions (account_id, token_hash, ip, created_at, expires_at) VALUES (?, ?, ?, ?, ?)"),
    sessionFrom: db.prepare("SELECT COUNT(*) AS n FROM sessions s JOIN keys k ON k.id = s.account_id WHERE k.email = ? AND s.ip = ?"),
    sessionByHash: db.prepare("SELECT id, account_id, created_at, expires_at FROM sessions WHERE token_hash = ?"),
    deleteSession: db.prepare("DELETE FROM sessions WHERE id = ?"),
    pruneSessions: db.prepare("DELETE FROM sessions WHERE expires_at < ?"),
    creditEvents: db.prepare(`SELECT MAX(id) AS id, SUM(delta) AS delta, kind, MAX(amount_cents) AS amount_cents, MAX(currency) AS currency, MAX(created_at) AS created_at
      FROM credit_events WHERE key_id = ? AND delta <> 0
      GROUP BY kind, CASE WHEN kind = 'refund' THEN substr(created_at, 1, 10) ELSE id END
      ORDER BY MAX(created_at) DESC, MAX(id) DESC LIMIT ?`),
    countUsage: db.prepare(`INSERT INTO usage_daily (account_id, day, requests, checks, send, hold, kill, credits) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(account_id, day) DO UPDATE SET requests = requests + excluded.requests, checks = checks + excluded.checks, send = send + excluded.send,
        hold = hold + excluded.hold, kill = kill + excluded.kill, credits = credits + excluded.credits`),
    usageOf: db.prepare("SELECT day, requests, checks, send, hold, kill, credits FROM usage_daily WHERE account_id = ? AND day >= ? ORDER BY day"),
    statusUpsert: db.prepare(`INSERT INTO status_checks (name, position, ok, detail, last_check_at, last_ok_at) VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(name) DO UPDATE SET position = excluded.position, ok = excluded.ok, detail = excluded.detail, last_check_at = excluded.last_check_at,
        last_ok_at = coalesce(excluded.last_ok_at, status_checks.last_ok_at)`),
    statusDay: db.prepare("INSERT INTO status_days (day, name, ok, total) VALUES (?, ?, ?, 1) ON CONFLICT(day, name) DO UPDATE SET ok = ok + excluded.ok, total = total + 1"),
    statusPrune: db.prepare("DELETE FROM status_days WHERE day < date(?, '-120 days')"),
    statusChecks: db.prepare("SELECT name, ok, detail, last_check_at, last_ok_at FROM status_checks ORDER BY position, name"),
    statusDays: db.prepare("SELECT day, name, ok, total FROM status_days WHERE day >= ?"),
    keyByEmail: db.prepare("SELECT * FROM keys WHERE email = ?"),
    signupsFromIp: db.prepare("SELECT COUNT(*) AS n FROM keys WHERE signup_ip = ? AND created_at > ?"),
    keysOnDomain: db.prepare("SELECT COUNT(*) AS n FROM keys WHERE substr(email, instr(email, '@') + 1) = ?"),
    charge: db.prepare(`UPDATE keys SET credits = credits - ?, checks_total = checks_total + ?, last_used_at = ${NOW} WHERE id = ? AND credits >= ?`),
    credit: db.prepare("UPDATE keys SET credits = credits + ? WHERE id = ?"),
    creditEvent: db.prepare("INSERT INTO credit_events (key_id, delta, kind, ref, amount_cents, currency) VALUES (?, ?, ?, ?, ?, ?)"),
    setRevoked: db.prepare("UPDATE keys SET revoked = ? WHERE email = ?"),
    claimLowNotice: db.prepare(`UPDATE keys SET low_notice_at = ${NOW} WHERE id = ? AND low_notice_at IS NULL`),
    releaseLowNotice: db.prepare("UPDATE keys SET low_notice_at = NULL WHERE id = ?"),
    countFunnel: db.prepare("INSERT INTO funnel_daily (day, name, n) VALUES (?, ?, ?) ON CONFLICT(day, name) DO UPDATE SET n = n + excluded.n"),
    logVerify: db.prepare("INSERT INTO verify_log (key_id, email, action, verdict, reason, mx, smtp, catch_all, ms) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"),
    purgeLog: db.prepare("DELETE FROM verify_log WHERE created_at < ?"),
    bumpStats: db.prepare(`INSERT INTO stats_daily (day, checks, send, hold, kill) VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(day) DO UPDATE SET checks = checks + excluded.checks, send = send + excluded.send, hold = hold + excluded.hold, kill = kill + excluded.kill`),
    claimEvent: db.prepare("INSERT OR IGNORE INTO stripe_events (id, type) VALUES (?, ?)"),
    releaseEvent: db.prepare("DELETE FROM stripe_events WHERE id = ?"),
    addSubscriber: db.prepare("INSERT OR IGNORE INTO subscribers (email, ip) VALUES (?, ?)"),
    addFeedback: db.prepare("INSERT INTO feedback (email, message, ip) VALUES (?, ?, ?)"),
  };

  const keyRow = (id: number | bigint): KeyRow => {
    const row = plain<KeyRow>(q.keyById.get(id));
    if (!row) throw new Error(`no key with id ${id}`);
    return row;
  };

  function transaction<T>(mode: "BEGIN" | "BEGIN IMMEDIATE", fn: () => T): T {
    db.exec(mode);
    try {
      const out = fn();
      db.exec("COMMIT");
      return out;
    } catch (err) {
      db.exec("ROLLBACK");
      throw err;
    }
  }

  return {
    raw: db,

    createKey({ email, keyHash, keyPrefix, credits, ip }) {
      return transaction("BEGIN IMMEDIATE", () => {
        const { lastInsertRowid } = q.insertKey.run(keyHash, keyPrefix, email, credits, ip ?? null);
        if (keyPrefix !== NO_FIRST_KEY) q.insertApiKey.run(lastInsertRowid, keyHash, keyPrefix, SIGNUP_KEY_NAME, 1, null);
        q.creditEvent.run(lastInsertRowid, credits, "signup", null, null, null);
        return keyRow(lastInsertRowid);
      });
    },
    keyById: (id) => plain<KeyRow>(q.keyById.get(id)),
    accountByApiKey(hash) {
      const apiKey = plain<ApiKeyRow>(q.apiKeyByHash.get(hash));
      return apiKey ? { account: keyRow(apiKey.account_id), apiKey } : null;
    },
    keyByEmail: (email) => plain<KeyRow>(q.keyByEmail.get(email)),
    signupsFromIp: (ip, sinceIso) => count(q.signupsFromIp.get(ip, sinceIso)),
    keysOnDomain: (domain) => count(q.keysOnDomain.get(domain)),

    chargeCredits(keyId, n) {
      if (n <= 0) return true;
      return Number(q.charge.run(n, n, keyId, n).changes) === 1;
    },
    addCredits(keyId, n, kind, ref = null, paid = null) {
      return transaction("BEGIN IMMEDIATE", () => {
        q.credit.run(n, keyId);
        q.creditEvent.run(keyId, n, kind, ref, paid?.amountCents ?? null, paid?.currency ?? null);
        if (kind === "purchase") q.releaseLowNotice.run(keyId);
        return keyRow(keyId);
      });
    },
    creditEvents: (accountId, limit = 100) => plainAll<CreditEventRow>(q.creditEvents.all(accountId, limit)),

    apiKeysOf: (accountId) => plainAll<ApiKeyRow>(q.apiKeysOf.all(accountId)),
    addApiKey(accountId, { name, keyHash, keyPrefix, oauthClientId }, max) {
      return transaction("BEGIN IMMEDIATE", () => {
        if (oauthClientId) q.revokeKeyOfApp.run(accountId, oauthClientId);
        if (q.apiKeysOf.all(accountId).length >= max) return null;
        const { lastInsertRowid } = q.insertApiKey.run(accountId, keyHash, keyPrefix, name, 0, oauthClientId ?? null);
        return plain<ApiKeyRow>(q.apiKeyById.get(lastInsertRowid));
      });
    },
    confirmApiKey: (accountId, id) => Number(q.confirmApiKey.run(id, accountId).changes) === 1,
    revokeApiKey: (accountId, id) => Number(q.revokeApiKey.run(id, accountId).changes) === 1,
    touchApiKey: (id) => void q.touchApiKey.run(id),
    countKeysWithout: (accountId, oauthClientId) => count(q.countKeysWithout.get(accountId, oauthClientId)),
    revokeOauthKey: (keyHash) => Number(q.revokeOauthKey.run(keyHash).changes) === 1,

    addGoogleLogin: ({ stateHash, challenge, nonce, atIso }) => void q.addGoogleLogin.run(stateHash, challenge, nonce, atIso),
    googleLogin: (stateHash) => plain<GoogleLoginRow>(q.googleLogin.get(stateHash)),
    deleteGoogleLogin: (stateHash) => Number(q.deleteGoogleLogin.run(stateHash).changes) === 1,
    finishGoogleLogin: (stateHash, ticketHash, email, atIso) => Number(q.finishGoogleLogin.run(ticketHash, email, atIso, stateHash).changes) === 1,
    takeGoogleTicket: (ticketHash) => plain<GoogleLoginRow>(q.takeGoogleTicket.get(ticketHash)),
    pruneGoogleLogins: (beforeIso) => Number(q.pruneGoogleLogins.run(beforeIso).changes),

    addOauthClient: (c, atIso) => void q.addOauthClient.run(c.client_id, c.name, JSON.stringify(c.redirect_uris), atIso),
    oauthClient(clientId) {
      const row = plain<Omit<OauthClientRow, "redirect_uris"> & { redirect_uris: string }>(q.oauthClient.get(clientId));
      return row ? { ...row, redirect_uris: JSON.parse(row.redirect_uris) as string[] } : null;
    },
    pruneOauthClients: (beforeIso) => Number(q.pruneOauthClients.run(beforeIso).changes),
    addOauthCode(row) {
      transaction("BEGIN IMMEDIATE", () => {
        q.addOauthCode.run(row.code_hash, row.client_id, row.account_id, row.redirect_uri, row.challenge, row.created_at);
        q.approveOauthClient.run(row.created_at, row.client_id);
      });
    },
    takeOauthCode: (codeHash) => plain<OauthCodeRow>(q.takeOauthCode.get(codeHash)),
    pruneOauthCodes: (beforeIso) => Number(q.pruneOauthCodes.run(beforeIso).changes),

    addLoginCode: ({ idHash, email, ip, codeHash, atIso }) => void q.addLoginCode.run(idHash, email, ip, codeHash, atIso),
    loginCode: (idHash) => plain<LoginCodeRow>(q.loginCode.get(idHash)),
    loginCodesFor: (email, sinceIso) => plainAll<{ ip: string; created_at: string }>(q.loginCodesFor.all(email, sinceIso)),
    countLoginAttempt: (idHash, max) => Number(q.countLoginAttempt.run(idHash, max).changes) === 1,
    useLoginCode: (idHash) => Number(q.useLoginCode.run(idHash).changes) === 1,
    pruneLoginCodes: (beforeIso) => Number(q.pruneLoginCodes.run(beforeIso).changes),
    createSession(accountId, tokenHash, ip, atIso, expiresIso) {
      q.createSession.run(accountId, tokenHash, ip, atIso, expiresIso);
      q.setOwner.run(atIso, accountId);
    },
    hasSessionFrom: (email, ip) => count(q.sessionFrom.get(email, ip)) > 0,
    sessionByHash: (tokenHash) => plain<SessionRow>(q.sessionByHash.get(tokenHash)),
    deleteSession: (id) => void q.deleteSession.run(id),
    pruneSessions: (beforeIso) => Number(q.pruneSessions.run(beforeIso).changes),

    countUsage: (accountId, day, u) => void q.countUsage.run(accountId, day, u.requests, u.checks, u.send, u.hold, u.kill, u.credits),
    usageOf: (accountId, sinceDay) => plainAll<UsageDay>(q.usageOf.all(accountId, sinceDay)),

    recordStatus(atIso, checks) {
      transaction("BEGIN IMMEDIATE", () => {
        checks.forEach((c, i) => {
          q.statusUpsert.run(c.name, i, c.ok ? 1 : 0, c.detail.slice(0, 300), atIso, c.ok ? atIso : null);
          q.statusDay.run(atIso.slice(0, 10), c.name, c.ok ? 1 : 0);
        });
        q.statusPrune.run(atIso.slice(0, 10));
      });
    },
    statusChecks: () => plainAll<StatusCheckRow>(q.statusChecks.all()),
    statusDays: (sinceDay) => plainAll<StatusDayRow>(q.statusDays.all(sinceDay)),

    setRevoked: (email, flag) => Number(q.setRevoked.run(flag ? 1 : 0, email).changes) === 1,
    claimLowNotice: (keyId) => Number(q.claimLowNotice.run(keyId).changes) === 1,
    releaseLowNotice: (keyId) => void q.releaseLowNotice.run(keyId),
    countFunnel: (name, n = 1) => void q.countFunnel.run(new Date().toISOString().slice(0, 10), name, n),

    logVerify(keyId, results, ms) {
      const day = new Date().toISOString().slice(0, 10);
      const s = summarize(results);
      transaction("BEGIN", () => {
        for (const r of results) {
          q.logVerify.run(keyId, r.email, r.action, r.verdict, r.reason, r.checks.mx, r.checks.smtp, r.checks.catch_all == null ? null : r.checks.catch_all ? 1 : 0, ms);
        }
        q.bumpStats.run(day, s.total, s.send, s.hold, s.kill);
      });
    },
    purgeLog: (olderThanIso) => Number(q.purgeLog.run(olderThanIso).changes),

    claimStripeEvent: (id, type) => Number(q.claimEvent.run(id, type).changes) === 1,
    releaseStripeEvent: (id) => Number(q.releaseEvent.run(id).changes),

    addSubscriber: (email, ip = null) => Number(q.addSubscriber.run(email, ip).changes) === 1,
    addFeedback: (email, message, ip = null) => q.addFeedback.run(email, message, ip).lastInsertRowid,

    stats() {
      const one = (sql: string) => db.prepare(sql).get() as Record<string, unknown> | undefined;
      const mix = one("SELECT COALESCE(SUM(checks),0) AS checks, COALESCE(SUM(send),0) AS send, COALESCE(SUM(hold),0) AS hold, COALESCE(SUM(kill),0) AS kill FROM stats_daily") ?? {};
      return {
        keys: count(one("SELECT COUNT(*) AS n FROM keys")),
        keys_revoked: count(one("SELECT COUNT(*) AS n FROM keys WHERE revoked = 1")),
        purchases: count(one("SELECT COUNT(*) AS n FROM credit_events WHERE kind = 'purchase'")),
        paying_keys: count(one("SELECT COUNT(DISTINCT key_id) AS n FROM credit_events WHERE kind = 'purchase'")),
        checks_total: count(one("SELECT COALESCE(SUM(checks_total), 0) AS n FROM keys")),
        credits_outstanding: count(one("SELECT COALESCE(SUM(credits), 0) AS n FROM keys")),
        subscribers: count(one("SELECT COUNT(*) AS n FROM subscribers")),
        feedback: count(one("SELECT COUNT(*) AS n FROM feedback")),
        last_30_days: plainAll<DailyStats>(db.prepare("SELECT day, checks, send, hold, kill FROM stats_daily WHERE day >= date('now', '-30 days') ORDER BY day").all()),
        verdict_mix: { checks: Number(mix["checks"] ?? 0), send: Number(mix["send"] ?? 0), hold: Number(mix["hold"] ?? 0), kill: Number(mix["kill"] ?? 0) },
        funnel: Object.fromEntries(db.prepare("SELECT name, SUM(n) AS n FROM funnel_daily GROUP BY name ORDER BY name").all().map((r) => [String(r["name"]), Number(r["n"])])),
        low_credit_keys: count(one("SELECT COUNT(*) AS n FROM keys WHERE low_notice_at IS NOT NULL")),
      };
    },
    listKeys: () => plainAll<KeyListing>(db.prepare("SELECT id, key_prefix, email, credits, checks_total, revoked, signup_ip, created_at, last_used_at, low_notice_at FROM keys ORDER BY created_at DESC, id DESC").all()),
    close: () => db.close(),
  };
}
