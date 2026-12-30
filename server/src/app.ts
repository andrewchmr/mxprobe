// The HTTP app: a request handler over node:http. Built by createApp() with
// its dependencies passed in, so the tests run it against an in-memory
// database, a canned verifier and fake Stripe, Resend and Telegram.
import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { createRequire } from "node:module";
import { isIPv6 } from "node:net";
import { parseAddress, checkDomain, errorMessage, summarize, type AccountResponse, type ApiErrorBody, type ApiKeyView, type BalanceResponse, type CheckoutResponse, type CreditsHistoryResponse, type KeysResponse, type LoginResponse, type NewKeyResponse, type Resolver, type SessionResponse, type SignupResponse, type UsageResponse, type Verifier, type VerifyResponse } from "mxprobe-core";
import { createBuckets } from "./ratelimit.ts";
import { isDisposableDomain } from "./disposable.ts";
import { isFreeMailDomain } from "./freemail.ts";
import { createCheckoutSession, verifyStripeSignature } from "./stripe.ts";
import { loginEmail, signupEmail, purchaseEmail, type Notifier } from "./notify.ts";
import { statusView } from "./status.ts";
import { googleAuthUrl, googleIdentity, type GoogleConfig } from "./google.ts";
import { buildMcpServer, handleMcp } from "./mcp.ts";
import { clientMetadata, destination, isChallenge, MCP_PATH, proves, redirectAllowed, redirectWith, RESOURCE_METADATA_PATH, resourceMetadata, SERVER_METADATA_PATH, serverMetadata } from "./oauth.ts";
import { NO_FIRST_KEY, type ApiKeyRow, type Db, type KeyRow, type OauthClientRow, type UsageDay } from "./db.ts";
import type { FetchLike, Logger } from "./types.ts";

/** The server version, read from package.json so a bump is one edit there. */
export const VERSION: string = (createRequire(import.meta.url)("../package.json") as { version: string }).version;
const MAX_BODY = 64 * 1024;
const MAX_EMAILS = 100;
/** API keys that work, per account. */
export const MAX_KEYS = 10;
const LOGIN_CODE_MINUTES = 10;
/** Eight digits: with the limits below, a guess of a code does not succeed in practice. */
const LOGIN_CODE_DIGITS = 8;
const LOGIN_CODE_ATTEMPTS = 5;
const LOGIN_MAIL_GAP_MS = 60_000;
/** Codes an hour for one address: from one IP address, and from all together. */
const LOGIN_MAILS_PER_IP = 5;
const LOGIN_MAILS = 30;
/** From the click on the Google button to the return from Google. */
const GOOGLE_MINUTES = 10;
/** The website uses the ticket at once. */
const GOOGLE_TICKET_MS = 2 * 60_000;
const OAUTH_CODE_MS = 5 * 60_000;
/** The usage page shows this many days at most. */
const MAX_USAGE_DAYS = 90;

type Extra = Omit<ApiErrorBody, "error" | "message"> & {
  /** The consent page only (oauthRequest): who asked, and where "return_to" goes. */
  client_name?: string;
  sent_to?: string;
  sent_to_kind?: "site" | "computer" | "app";
  return_to?: string;
};

export class HttpError extends Error {
  readonly status: number;
  readonly body: ApiErrorBody;

  constructor(status: number, error: string, message: string, extra: Extra = {}) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.body = { error, message, ...extra };
  }
}

/** The first four groups of an IPv6 address: "2001:db8::1" -> "2001:db8:0:0". */
export function ipv6Network(ip: string): string {
  const [head = "", tail] = ip.toLowerCase().split("%")[0]!.split("::");
  const left = head ? head.split(":") : [];
  const right = tail ? tail.split(":") : [];
  const zeros = tail === undefined ? 0 : Math.max(0, 8 - left.length - right.length);
  return [...left, ...Array<string>(zeros).fill("0"), ...right].slice(0, 4).map((g) => g.replace(/^0+(?=.)/, "")).join(":");
}

export function hashKey(key: string): string {
  return createHash("sha256").update(key).digest("hex");
}

export interface NewApiKey {
  key: string;
  hash: string;
  prefix: string;
}

export function newApiKey(): NewApiKey {
  const key = `mxp_${randomBytes(16).toString("hex")}`;
  return { key, hash: hashKey(key), prefix: key.slice(0, 12) };
}

/**
 * The path part of a key's payment link: "<id>-<tag>". The tag comes from the
 * key hash, so the link needs no extra secret, never shows the key, and never
 * expires. Anyone who has it can only pay for that key.
 */
export function buyToken(row: Pick<KeyRow, "id" | "key_hash">): string {
  return `${row.id}-${createHash("sha256").update(`buy:${row.key_hash}`).digest("hex").slice(0, 24)}`;
}

export interface AppConfig {
  freeCredits: number;
  /** A key from an IP that made a key in this many days gets no free credits; 0 turns it off. */
  freeKeyIpDays: number;
  /** A second key on a company domain (not free mail) gets no free credits. */
  freeKeyPerDomain: boolean;
  /** The low-credit mail goes out once when a key drops below this. */
  lowCredits: number;
  /** The Sequenzy template slug of the low-credit mail. */
  lowCreditsTemplate: string;
  packCredits: number;
  packUsd: number;
  checksPerMinute: number;
  /** How many checks an account can use at once. Not under MAX_EMAILS: a full call must fit. */
  checksBurst: number;
  signupsPerDayPerIp: number;
  siteUrl: string;
  apiUrl: string;
  /** How long a sign-in of the dashboard works. */
  sessionDays: number;
  /** Read the client IP from X-Forwarded-For (set behind Caddy). */
  trustProxy: boolean;
  stripeSecretKey: string | null;
  stripePriceId: string | null;
  stripeWebhookSecret: string | null;
  /** Null: the website shows no Google button. */
  google: GoogleConfig | null;
  /** For tests: the resolver the signup deliverability check uses. */
  resolver?: Resolver;
}

export interface AppDeps {
  db: Db;
  verifier: Pick<Verifier, "verifyBatch">;
  notifier: Notifier;
  config?: Partial<AppConfig>;
  fetchImpl?: FetchLike;
  log?: Logger;
  now?: () => number;
}

export type RequestHandler = (req: IncomingMessage, res: ServerResponse) => Promise<void>;

type JsonObject = Record<string, unknown>;
type Reply = readonly [status: number, body: unknown, headers?: Record<string, string>];
type Route = (req: IncomingMessage) => Reply | Promise<Reply>;

interface StripeCheckoutSession {
  id?: string;
  payment_status?: string;
  amount_total?: number | null;
  currency?: string | null;
  metadata?: Record<string, string | undefined>;
}

interface StripeEvent {
  id: string;
  type: string;
  data?: { object?: StripeCheckoutSession };
}

const isJsonObject = (v: unknown): v is JsonObject => typeof v === "object" && v !== null && !Array.isArray(v);
const isStringArray = (v: unknown[]): v is string[] => v.every((e) => typeof e === "string");
const isStripeEvent = (v: unknown): v is StripeEvent => isJsonObject(v) && typeof v["id"] === "string" && typeof v["type"] === "string";

export function createApp({ db, verifier, notifier, config, fetchImpl = fetch, log = console, now = () => Date.now() }: AppDeps): RequestHandler {
  const cfg: AppConfig = {
    freeCredits: 100,
    freeKeyIpDays: 30,
    freeKeyPerDomain: true,
    lowCredits: 20,
    lowCreditsTemplate: "credits-low",
    packCredits: 10_000,
    packUsd: 9,
    checksPerMinute: 60,
    checksBurst: MAX_EMAILS,
    signupsPerDayPerIp: 3,
    siteUrl: "https://mxprobe.dev",
    apiUrl: "https://api.mxprobe.dev",
    sessionDays: 30,
    trustProxy: false,
    stripeSecretKey: null,
    stripePriceId: null,
    stripeWebhookSecret: null,
    google: null,
    ...config,
  };
  const checkBuckets = createBuckets({ capacity: cfg.checksBurst, refillPerSec: cfg.checksPerMinute / 60, now });
  const publicBuckets = createBuckets({ capacity: 10, refillPerSec: 10 / 3600, now });
  // Sign-in has its own buckets: a person who mistypes a code must not run out of signups.
  const loginBuckets = createBuckets({ capacity: 20, refillPerSec: 20 / 3600, now });
  const confirmBuckets = createBuckets({ capacity: 15, refillPerSec: 15 / 3600, now });
  // An app that runs on a server registers for all its users from few addresses, so this one is wide.
  const registerBuckets = createBuckets({ capacity: 60, refillPerSec: 60 / 3600, now });
  const startedAt = now();
  const iso = (): string => new Date(now()).toISOString();
  const paymentsConfigured = !!(cfg.stripeSecretKey && cfg.stripePriceId);

  // ------------------------------------------------------------ helpers

  /** The address of the caller. An IPv6 client gets a whole /64, so that network counts as one address. */
  function clientIp(req: IncomingMessage): string {
    const xff = cfg.trustProxy ? String(req.headers["x-forwarded-for"] ?? "").split(",")[0]?.trim() : "";
    const ip = xff || req.socket?.remoteAddress || "unknown";
    return isIPv6(ip) && !ip.toLowerCase().startsWith("::ffff:") ? `${ipv6Network(ip)}::/64` : ip;
  }

  function readBody(req: IncomingMessage): Promise<string> {
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      let size = 0;
      let overflow = false;
      req.on("data", (c: Buffer) => {
        if (overflow) return; // keep draining so the 413 can be written and the socket reused
        size += c.length;
        if (size > MAX_BODY) {
          overflow = true;
          chunks.length = 0;
          reject(new HttpError(413, "body_too_large", `Body over ${MAX_BODY} bytes`));
          return;
        }
        chunks.push(c);
      });
      req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
      req.on("error", reject);
    });
  }

  async function readJson(req: IncomingMessage): Promise<JsonObject> {
    const raw = await readBody(req);
    if (!raw.trim()) return {};
    let v: unknown;
    try {
      v = JSON.parse(raw);
    } catch {
      throw new HttpError(400, "invalid_json", "Body must be a JSON object");
    }
    if (!isJsonObject(v)) throw new HttpError(400, "invalid_json", "Body must be a JSON object");
    return v;
  }

  /** Who makes the call: an API key (mxp_...) or a sign-in of the dashboard (mxs_...). */
  function credential(req: IncomingMessage): { account: KeyRow; sessionId: number | null } {
    const auth = req.headers.authorization ?? "";
    const header = req.headers["x-api-key"];
    const key = auth.match(/^Bearer\s+(\S+)$/i)?.[1] ?? (Array.isArray(header) ? header[0] : header);
    if (!key) throw new HttpError(401, "missing_api_key", 'Send the key as Authorization: Bearer <key>. No key yet? POST /v1/signup {"email"}.');
    if (key.startsWith("mxs_")) {
      const session = db.sessionByHash(hashKey(key));
      const account = session && session.expires_at > iso() ? db.keyById(session.account_id) : null;
      if (!session || !account) throw new HttpError(401, "invalid_session", `That sign-in is not valid or has ended. Sign in again at ${cfg.siteUrl}/login.`);
      requireActive(account);
      return { account, sessionId: session.id };
    }
    const found = db.accountByApiKey(hashKey(key));
    if (!found) throw new HttpError(401, "invalid_api_key", "That API key is not known");
    requireActive(found.account);
    if (found.apiKey.revoked_at !== null) throw new HttpError(403, "key_revoked", `This key was revoked in the dashboard. Make a new one: ${cfg.siteUrl}/dashboard/keys.`);
    db.touchApiKey(found.apiKey.id);
    return { account: found.account, sessionId: null };
  }

  function requireActive(account: KeyRow): void {
    if (account.revoked) throw new HttpError(403, "key_revoked", "This key was revoked. Write to hello@mxprobe.dev.");
  }

  const authenticate = (req: IncomingMessage): KeyRow => credential(req).account;

  /** For what only the owner may do. A leaked API key must not make keys that outlive it. */
  function owner(req: IncomingMessage): { account: KeyRow; sessionId: number } {
    const { account, sessionId } = credential(req);
    if (sessionId === null) throw new HttpError(403, "sign_in_required", `This call needs a sign-in, not an API key. Sign in at ${cfg.siteUrl}/login.`);
    return { account, sessionId };
  }

  function limit(buckets: ReturnType<typeof createBuckets>, id: string | number, what: string): void {
    const r = buckets.take(id);
    if (!r.ok) throw new HttpError(429, "rate_limited", `Too many ${what}. Wait ${r.retryAfterSec} seconds.`, { retry_after_seconds: r.retryAfterSec });
  }

  function publicLimit(req: IncomingMessage, what: string): void {
    const r = publicBuckets.take(`${what}:${clientIp(req)}`);
    if (!r.ok) throw new HttpError(429, "rate_limited", `Too many ${what} requests from this address`, { retry_after_seconds: r.retryAfterSec });
  }

  const checkoutHint = `A person pays at checkout_url (show it to your operator): ${cfg.packUsd} USD per ${cfg.packCredits.toLocaleString("en-US")} checks, credits never expire. POST ${cfg.apiUrl}/v1/credits/checkout returns a fresh Stripe link too.`;
  const buyUrl = (row: Pick<KeyRow, "id" | "key_hash">): string => `${cfg.apiUrl}/v1/buy/${buyToken(row)}`;

  /** Once per drop below cfg.lowCredits: a mail to the key owner with the payment link. */
  function lowCreditNotice(row: KeyRow): void {
    if (row.credits >= cfg.lowCredits || !notifier.configured.templates || !db.claimLowNotice(row.id)) return;
    const claimed = db.keyById(row.id)?.low_notice_at ?? String(now());
    void notifier
      .template({
        to: row.email,
        slug: cfg.lowCreditsTemplate,
        variables: { credits: row.credits, buy_url: buyUrl(row), pack_credits: cfg.packCredits.toLocaleString("en-US"), pack_usd: cfg.packUsd },
        idempotencyKey: `credits-low-${row.id}-${claimed}`,
      })
      .then((sent) => {
        if (!sent) return db.releaseLowNotice(row.id); // the next call tries again
        db.countFunnel("low_notice");
        log.info(`[low] ${row.key_prefix} credits=${row.credits} mailed`);
        void notifier.telegram(`low credits: ${row.email} has ${row.credits} left, payment link mailed`);
      });
  }

  async function startCheckout(k: KeyRow, packs: number): Promise<{ id: string; url: string; credits: number }> {
    if (!cfg.stripeSecretKey || !cfg.stripePriceId) throw new HttpError(503, "payments_not_configured", "Payments are not set up on this server yet");
    const credits = packs * cfg.packCredits;
    const session = await createCheckoutSession({
      secretKey: cfg.stripeSecretKey,
      priceId: cfg.stripePriceId,
      quantity: packs,
      keyId: k.id,
      email: k.email,
      successUrl: `${cfg.siteUrl}/paid`,
      cancelUrl: `${cfg.siteUrl}/`,
      description: `MX Probe: ${credits.toLocaleString("en-US")} email checks`,
      fetchImpl,
    });
    db.countFunnel("checkout");
    log.info(`[checkout] ${k.key_prefix} packs=${packs} session=${session.id}`);
    return { ...session, credits };
  }

  const packsOf = (v: unknown): number => Math.min(100, Math.max(1, Number.parseInt(String(v ?? 1), 10) || 1));

  // ------------------------------------------------------------ handlers

  function signupLimit(ip: string): void {
    const since = new Date(now() - 24 * 3600 * 1000).toISOString();
    if (db.signupsFromIp(ip, since) >= cfg.signupsPerDayPerIp) {
      throw new HttpError(429, "too_many_signups", `At most ${cfg.signupsPerDayPerIp} signups a day from one address`);
    }
  }

  async function requireMailServer(domain: string): Promise<void> {
    if (isDisposableDomain(domain)) throw new HttpError(422, "disposable_domain", "Use an address you will keep; the key or the code is mailed there.");
    const dns = await checkDomain(domain, { resolver: cfg.resolver });
    if (dns.verdict === "DEAD") throw new HttpError(422, "undeliverable_email", `That address cannot receive mail: ${dns.reason}`);
  }

  /** The free checks come once per IP and once per company domain; a repeat account works but starts at 0. */
  function freeChecks(ip: string, domain: string): { credits: number; noFreeReason: string | null } {
    const since = new Date(now() - cfg.freeKeyIpDays * 24 * 3600 * 1000).toISOString();
    const noFreeReason =
      cfg.freeKeyIpDays > 0 && db.signupsFromIp(ip, since) > 0
        ? "this IP address already has a key with the free checks"
        : cfg.freeKeyPerDomain && !isFreeMailDomain(domain) && db.keysOnDomain(domain) > 0
          ? `${domain} already has a key with the free checks`
          : null;
    return { credits: noFreeReason ? 0 : cfg.freeCredits, noFreeReason };
  }

  async function signup(req: IncomingMessage): Promise<Reply> {
    publicLimit(req, "signup");
    const body = await readJson(req);
    const parsed = parseAddress(body["email"]);
    if (parsed.error !== undefined) throw new HttpError(400, "invalid_email", `email: ${parsed.error}`);
    // One key per mailbox: the whole address is compared case-insensitively.
    const email = parsed.email.toLowerCase();
    const { domain } = parsed;
    const ip = clientIp(req);
    signupLimit(ip);
    if (db.keyByEmail(email)) {
      throw new HttpError(409, "already_registered", `This address already has a key; it was mailed at signup. Lost it? Sign in at ${cfg.siteUrl}/login with a code by mail and make a new one.`);
    }
    await requireMailServer(domain);
    const { credits, noFreeReason } = freeChecks(ip, domain);

    const { key, hash, prefix } = newApiKey();
    let row: KeyRow;
    try {
      row = db.createKey({ email, keyHash: hash, keyPrefix: prefix, credits, ip });
    } catch (err) {
      if (/UNIQUE/.test(errorMessage(err))) throw new HttpError(409, "already_registered", "This address already has a key.");
      throw err;
    }
    const checkoutUrl = buyUrl(row);
    const mail = signupEmail({ key, credits, noFreeReason, buyUrl: checkoutUrl, apiUrl: cfg.apiUrl, siteUrl: cfg.siteUrl });
    const mailed = await notifier.email({ to: email, ...mail, replyTo: "hello@mxprobe.dev" });
    db.countFunnel(noFreeReason ? "signup_no_free" : "signup");
    log.info(`[signup] ${prefix} ${email} ip=${ip} mailed=${mailed} free=${credits}`);
    const free = noFreeReason
      ? `No free checks: ${noFreeReason}. A person can buy ${cfg.packCredits.toLocaleString("en-US")} checks for ${cfg.packUsd} USD at checkout_url.`
      : `${credits} free checks are on it.`;
    const res: SignupResponse = {
      api_key: key,
      email,
      credits: row.credits,
      mailed,
      message: `Keep this key; it is shown once${mailed ? " and was mailed to you" : ""}. Send it as Authorization: Bearer <key>. ${free}`,
      checkout_url: checkoutUrl,
    };
    return [201, res];
  }

  async function verify(req: IncomingMessage): Promise<Reply> {
    const keyRow = authenticate(req);
    return [200, await verifyFor(keyRow, await readJson(req))];
  }

  async function verifyFor(keyRow: KeyRow, body: JsonObject): Promise<VerifyResponse> {
    const raw: unknown[] | null = Array.isArray(body["emails"]) ? body["emails"] : typeof body["email"] === "string" ? [body["email"]] : null;
    if (!raw || raw.length === 0) throw new HttpError(400, "no_emails", 'Send {"emails": ["a@b.com", ...]} or {"email": "a@b.com"}');
    if (raw.length > MAX_EMAILS) throw new HttpError(400, "too_many_emails", `At most ${MAX_EMAILS} addresses per call`, { max: MAX_EMAILS });
    if (!isStringArray(raw)) throw new HttpError(400, "invalid_emails", "Every entry must be a string");
    const emails = [...new Set(raw.map((e) => e.trim()))];

    const billable = emails.filter((e) => parseAddress(e).error === undefined).length;
    const rl = checkBuckets.take(keyRow.id, billable);
    if (!rl.ok) throw new HttpError(429, "rate_limited", `${cfg.checksPerMinute} checks a minute per account`, { retry_after_seconds: rl.retryAfterSec });

    if (!db.chargeCredits(keyRow.id, billable)) {
      const fresh = db.keyById(keyRow.id) ?? keyRow;
      db.countFunnel("verify_402");
      lowCreditNotice(fresh);
      throw new HttpError(402, "insufficient_credits", `This call needs ${billable} credits and the key has ${fresh.credits}.`, {
        credits_left: fresh.credits,
        needed: billable,
        checkout_url: buyUrl(fresh),
        checkout_hint: checkoutHint,
      });
    }

    const t0 = now();
    const results = await verifier.verifyBatch(emails);
    const ms = now() - t0;

    // We could not even reach the mail server: that check is on us, not on the customer.
    const refund = results.filter((r) => r.checks.smtp === "unreachable").length;
    if (refund > 0) db.addCredits(keyRow.id, refund, "refund", "unreachable");
    db.logVerify(keyRow.id, results, ms);
    const after = db.keyById(keyRow.id) ?? keyRow;
    lowCreditNotice(after);
    const summary = summarize(results);
    db.countUsage(keyRow.id, iso().slice(0, 10), { requests: 1, checks: results.length, send: summary.send, hold: summary.hold, kill: summary.kill, credits: billable - refund });
    log.info(`[verify] ${keyRow.key_prefix} n=${results.length} send=${summary.send} hold=${summary.hold} kill=${summary.kill} ms=${ms} refund=${refund}`);
    return { results, summary, credits_used: billable - refund, credits_left: after.credits };
  }

  const balanceOf = (k: KeyRow): BalanceResponse => ({ email: k.email, credits: k.credits, checks_total: k.checks_total, created_at: k.created_at, buy_url: buyUrl(k) });
  const balance = (req: IncomingMessage): Reply => [200, balanceOf(authenticate(req))];

  /**
   * Anyone can sign up by API with the address of another person, and the owner must not pay for
   * credits that such a key can spend. So after the first sign-in of the owner, no payment starts
   * until the owner keeps or revokes that key. Each payment path asks this. Before the first
   * sign-in an agent can buy, as it always could; the signup mail tells a stranger not to pay.
   */
  const ownerMustDecide = (account: KeyRow): boolean => account.owner_at !== null && db.apiKeysOf(account.id).some((key) => key.unconfirmed);

  async function checkout(req: IncomingMessage): Promise<Reply> {
    const { account } = credential(req);
    return [200, await checkoutFor(account, async () => packsOf((await readJson(req))["packs"]))];
  }

  async function checkoutFor(k: KeyRow, readPacks: () => number | Promise<number>): Promise<CheckoutResponse> {
    if (ownerMustDecide(k)) {
      throw new HttpError(409, "unconfirmed_key", `An API key was made for this address before the first sign-in. Keep it or revoke it first: ${cfg.siteUrl}/dashboard/keys.`);
    }
    const packs = await readPacks();
    const session = await startCheckout(k, packs);
    return { url: session.url, credits: session.credits, amount_usd: packs * cfg.packUsd, packs, session_id: session.id, message: "Open the URL to pay. Credits land on the key when Stripe confirms the payment." };
  }

  /** GET /v1/buy/<token>[?packs=N]: the key's payment link, a redirect to a fresh Stripe Checkout. */
  async function buy(req: IncomingMessage, token: string, url: URL): Promise<Reply> {
    publicLimit(req, "buy");
    const id = Number.parseInt(token.split("-")[0] ?? "", 10);
    const row = Number.isSafeInteger(id) ? db.keyById(id) : null;
    const want = Buffer.from(row ? buyToken(row) : "");
    const got = Buffer.from(token);
    if (!row || want.length !== got.length || !timingSafeEqual(want, got)) throw new HttpError(404, "unknown_link", "That payment link is not known. Run `npx mxprobe buy` or POST /v1/credits/checkout with the key.");
    if (row.revoked) throw new HttpError(403, "key_revoked", "This key was revoked. Write to hello@mxprobe.dev.");
    // A person opens this link, so the answer is the page where the decision is made.
    const keysPage = `${cfg.siteUrl}/dashboard/keys`;
    if (ownerMustDecide(row)) return [303, { url: keysPage }, { location: keysPage }];
    db.countFunnel("buy_link");
    const session = await startCheckout(row, packsOf(url.searchParams.get("packs")));
    return [303, { url: session.url }, { location: session.url }];
  }

  async function stripeWebhook(req: IncomingMessage): Promise<Reply> {
    if (!cfg.stripeWebhookSecret) throw new HttpError(503, "webhook_not_configured", "STRIPE_WEBHOOK_SECRET is unset");
    const raw = await readBody(req);
    if (!verifyStripeSignature(raw, req.headers["stripe-signature"], cfg.stripeWebhookSecret, { nowSec: now() / 1000 })) {
      throw new HttpError(400, "invalid_signature", "Stripe signature did not verify");
    }
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new HttpError(400, "invalid_json", "Event body is not JSON");
    }
    if (!isStripeEvent(parsed)) throw new HttpError(400, "invalid_json", "Event body is not a Stripe event");
    const event = parsed;
    if (!db.claimStripeEvent(event.id, event.type)) return [200, { received: true, duplicate: true }];
    try {
      if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
        const s = event.data?.object ?? {};
        // The Stripe account has other products (CMS Brew, mxgate), and this
        // endpoint gets their checkout sessions too. Ours carry the key in
        // metadata.key_id; a session without it is not ours. Never read
        // client_reference_id: another product's id there once paid out
        // credits to the key with the same number.
        const ownKey = s.metadata?.["key_id"];
        if (ownKey === undefined) return [200, { received: true, ignored: true }];
        // "no_payment_required" is what Stripe sends when a 100% promotion brings the total to zero.
        if (s.payment_status === "paid" || s.payment_status === "no_payment_required") {
          const keyId = Number(ownKey);
          const packs = Number(s.metadata?.["packs"] ?? 1);
          const k = db.keyById(keyId);
          if (!k) throw new Error(`webhook: no key with id ${keyId}`);
          const credits = packs * cfg.packCredits;
          const paid = s.amount_total != null ? { amountCents: s.amount_total, currency: String(s.currency ?? "usd") } : null;
          const after = db.addCredits(k.id, credits, "purchase", s.id ?? null, paid);
          const amount = s.amount_total != null ? `${(s.amount_total / 100).toFixed(2)} ${String(s.currency ?? "usd").toUpperCase()}` : "?";
          void notifier.email({ to: k.email, ...purchaseEmail({ credits, total: after.credits, apiUrl: cfg.apiUrl }), replyTo: "hello@mxprobe.dev" });
          void notifier.telegram(`PAID ${amount} by ${k.email}: +${credits.toLocaleString("en-US")} checks (${after.credits.toLocaleString("en-US")} on the key)`);
          log.info(`[stripe] paid ${k.key_prefix} +${credits} session=${s.id}`);
        }
      }
    } catch (err) {
      db.releaseStripeEvent(event.id);
      throw err;
    }
    return [200, { received: true }];
  }

  // ------------------------------------------------------------ the dashboard

  /**
   * Mails a code, for an account that exists and for a new one: the first
   * sign-in makes the account. So the answer does not tell which one it is,
   * and nobody gets into an account without its mailbox.
   */
  async function login(req: IncomingMessage): Promise<Reply> {
    const ip = clientIp(req);
    limit(loginBuckets, ip, "sign-in requests from this address");
    const parsed = parseAddress((await readJson(req))["email"]);
    if (parsed.error !== undefined) throw new HttpError(400, "invalid_email", `email: ${parsed.error}`);
    const email = parsed.email.toLowerCase();
    await requireMailServer(parsed.domain);

    db.pruneLoginCodes(new Date(now() - 24 * 3600 * 1000).toISOString());
    const recent = db.loginCodesFor(email, new Date(now() - 3600 * 1000).toISOString());
    const mine = recent.filter((r) => r.ip === ip);
    // The ceiling stops a flood of mail from many addresses. It does not stop the owner: an address that is signed in has its own allowance.
    const crowded = recent.length >= LOGIN_MAILS && !db.hasSessionFrom(email, ip);
    const gapMs = mine[0] ? LOGIN_MAIL_GAP_MS - (now() - Date.parse(mine[0].created_at)) : 0;
    const waitSec = gapMs > 0 ? Math.ceil(gapMs / 1000) : mine.length >= LOGIN_MAILS_PER_IP || crowded ? 3600 : 0;
    if (waitSec > 0) throw new HttpError(429, "rate_limited", `A code was mailed to ${email} already. Use that one, or ask again in ${waitSec === 3600 ? "an hour" : `${waitSec} seconds`}.`, { retry_after_seconds: waitSec });

    const loginId = `mxl_${randomBytes(16).toString("hex")}`;
    const code = String(randomInt(0, 10 ** LOGIN_CODE_DIGITS)).padStart(LOGIN_CODE_DIGITS, "0");
    db.addLoginCode({ idHash: hashKey(loginId), email, ip, codeHash: hashKey(`${loginId}:${code}`), atIso: iso() });
    if (!(await notifier.email({ to: email, replyTo: "hello@mxprobe.dev", ...loginEmail({ code, siteUrl: cfg.siteUrl, minutes: LOGIN_CODE_MINUTES }) }))) {
      log.error("[login] the mail with the code failed");
      throw new HttpError(503, "mail_failed", "The code could not be mailed. Try again in some minutes, or write to hello@mxprobe.dev.");
    }
    const res: LoginResponse = { login_id: loginId, message: `A code was mailed to ${email}. It works once, for ${LOGIN_CODE_MINUTES} minutes.` };
    return [200, res];
  }

  async function confirmLogin(req: IncomingMessage): Promise<Reply> {
    const ip = clientIp(req);
    limit(confirmBuckets, ip, "sign-in attempts from this address");
    const body = await readJson(req);
    const loginId = typeof body["login_id"] === "string" ? body["login_id"] : "";
    const code = typeof body["code"] === "string" ? body["code"].replace(/\s+/g, "") : "";
    const refused = () => new HttpError(400, "invalid_login_code", `That code is not valid, was used already, had ${LOGIN_CODE_ATTEMPTS} wrong attempts, or is older than ${LOGIN_CODE_MINUTES} minutes. Ask for a new one.`);
    const idHash = hashKey(loginId);
    const row = db.loginCode(idHash);
    if (!row || row.used || now() - Date.parse(row.created_at) > LOGIN_CODE_MINUTES * 60_000) throw refused();
    if (!db.countLoginAttempt(idHash, LOGIN_CODE_ATTEMPTS)) throw refused();
    if (!timingSafeEqual(Buffer.from(row.code_hash), Buffer.from(hashKey(`${loginId}:${code}`)))) throw refused();

    return [201, enter(row.email, ip, "code", () => {
      if (!db.useLoginCode(idHash)) throw refused();
    })];
  }

  /** The person has shown that the mailbox is theirs. The first time, that makes the account. */
  function enter(email: string, ip: string, how: "code" | "google", spend: () => void = () => {}): SessionResponse {
    const known = db.keyByEmail(email);
    if (known) requireActive(known);
    else signupLimit(ip);
    spend();
    const account = known ?? newAccount(email, ip);
    log.info(`[login] account ${account.id} by ${how}${known ? "" : " new"}`);
    return newSession(account, ip, !known);
  }

  const loginOptions = (): Reply => [200, { google: cfg.google !== null }, { "cache-control": "public, max-age=60" }];
  const googleRedirectUri = `${cfg.apiUrl}/v1/login/google/callback`;
  const seeOther = (location: string): Reply => [303, { url: location }, { location, "cache-control": "no-store" }];
  /** Back to the sign-in page. The part after # does not go to a server or into a log. */
  const toLogin = (params: Record<string, string>): Reply => seeOther(`${cfg.siteUrl}/login#${new URLSearchParams(params).toString()}`);

  /** GET /v1/login/google?challenge=: the button opens this in the browser. */
  function googleStart(req: IncomingMessage, url: URL): Reply {
    limit(loginBuckets, clientIp(req), "sign-in requests from this address");
    const challenge = url.searchParams.get("challenge");
    if (!cfg.google || !isChallenge(challenge)) return toLogin({ google_error: "failed" });
    db.pruneGoogleLogins(new Date(now() - GOOGLE_MINUTES * 60_000).toISOString());
    const state = randomBytes(24).toString("base64url");
    const nonce = randomBytes(24).toString("base64url");
    db.addGoogleLogin({ stateHash: hashKey(state), challenge, nonce, atIso: iso() });
    return seeOther(googleAuthUrl(cfg.google, { redirectUri: googleRedirectUri, state, nonce }));
  }

  /** Google sends the browser here. The browser takes a ticket to the website, never the session. */
  async function googleCallback(req: IncomingMessage, url: URL): Promise<Reply> {
    limit(confirmBuckets, `google:${clientIp(req)}`, "sign-in attempts from this address");
    const stateHash = hashKey(url.searchParams.get("state") ?? "");
    const row = db.googleLogin(stateHash);
    if (!cfg.google || !row || now() - Date.parse(row.created_at) > GOOGLE_MINUTES * 60_000) return toLogin({ google_error: "expired" });
    const code = url.searchParams.get("code");
    if (!code) {
      db.deleteGoogleLogin(stateHash);
      return toLogin({ google_error: url.searchParams.get("error") === "access_denied" ? "denied" : "failed" });
    }
    try {
      const who = await googleIdentity(cfg.google, { code, redirectUri: googleRedirectUri, nonce: row.nonce, nowSec: now() / 1000, fetchImpl });
      if ("error" in who) {
        db.deleteGoogleLogin(stateHash);
        return toLogin({ google_error: "unverified" });
      }
      const ticket = randomBytes(24).toString("base64url");
      if (!db.finishGoogleLogin(stateHash, hashKey(ticket), who.email, iso())) return toLogin({ google_error: "expired" });
      return toLogin({ google: ticket });
    } catch (err) {
      log.error("[login] google:", errorMessage(err));
      db.deleteGoogleLogin(stateHash);
      return toLogin({ google_error: "failed" });
    }
  }

  /** The website changes the ticket for a session. It must know the secret behind the challenge. */
  async function googleFinish(req: IncomingMessage): Promise<Reply> {
    const ip = clientIp(req);
    limit(confirmBuckets, ip, "sign-in attempts from this address");
    const body = await readJson(req);
    const row = db.takeGoogleTicket(hashKey(String(body["ticket"] ?? "")));
    if (!row?.email || now() - Date.parse(row.created_at) > GOOGLE_TICKET_MS || !proves(body["verifier"], row.challenge)) {
      throw new HttpError(400, "invalid_google_login", "This sign-in with Google is not valid or has ended. Start again.");
    }
    return [201, enter(row.email, ip, "google")];
  }

  /** An account from the dashboard. It has no API key yet: the person makes one there. */
  function newAccount(email: string, ip: string): KeyRow {
    const { credits, noFreeReason } = freeChecks(ip, email.slice(email.lastIndexOf("@") + 1));
    // The hash is of a random value that nobody has: it is only the secret of the payment link.
    const row = db.createKey({ email, keyHash: hashKey(randomBytes(32).toString("hex")), keyPrefix: NO_FIRST_KEY, credits, ip });
    db.countFunnel(noFreeReason ? "signup_no_free" : "signup");
    log.info(`[signup] account ${row.id} ${email} ip=${ip} from=dashboard free=${credits}`);
    return row;
  }

  function newSession(account: KeyRow, ip: string, isNew: boolean): SessionResponse {
    const token = `mxs_${randomBytes(24).toString("hex")}`;
    const expiresAt = new Date(now() + cfg.sessionDays * 86_400_000).toISOString();
    db.pruneSessions(iso());
    db.createSession(account.id, hashKey(token), ip, iso(), expiresAt);
    return { session_token: token, expires_at: expiresAt, new_account: isNew };
  }

  function logout(req: IncomingMessage): Reply {
    db.deleteSession(owner(req).sessionId);
    return [200, { signed_out: true }];
  }

  function getAccount(req: IncomingMessage): Reply {
    const { account } = owner(req);
    const res: AccountResponse = {
      email: account.email,
      credits: account.credits,
      checks_total: account.checks_total,
      created_at: account.created_at,
      has_purchased: db.creditEvents(account.id).some((e) => e.kind === "purchase"),
      pack: { credits: cfg.packCredits, usd: cfg.packUsd },
      checks_per_minute: cfg.checksPerMinute,
      payments: paymentsConfigured,
    };
    return [200, res];
  }

  const keyView = (k: ApiKeyRow): ApiKeyView => ({ id: k.id, name: k.name, prefix: k.key_prefix, created_at: k.created_at, last_used_at: k.last_used_at, unconfirmed: k.unconfirmed === 1 });

  function listKeys(req: IncomingMessage): Reply {
    const res: KeysResponse = { keys: db.apiKeysOf(owner(req).account.id).map(keyView), max: MAX_KEYS };
    return [200, res];
  }

  async function createKey(req: IncomingMessage): Promise<Reply> {
    const { account } = owner(req);
    const given = (await readJson(req))["name"];
    const name = (typeof given === "string" ? given : "").replace(/\s+/g, " ").trim().slice(0, 60) || "Untitled";
    const { key, hash, prefix } = newApiKey();
    const row = db.addApiKey(account.id, { name, keyHash: hash, keyPrefix: prefix }, MAX_KEYS);
    if (!row) throw new HttpError(409, "too_many_keys", `An account has at most ${MAX_KEYS} API keys. Revoke one first.`, { max: MAX_KEYS });
    log.info(`[keys] ${account.key_prefix} made ${prefix}`);
    const res: NewKeyResponse = { api_key: key, key: keyView(row) };
    return [201, res];
  }

  /** The owner keeps a key that a signup by API made. */
  function confirmKey(req: IncomingMessage, id: number): Reply {
    const { account } = owner(req);
    if (!db.confirmApiKey(account.id, id)) throw new HttpError(404, "unknown_key", "This account has no such key");
    log.info(`[keys] ${account.key_prefix} keeps key ${id}`);
    return [200, { confirmed: id }];
  }

  function revokeKey(req: IncomingMessage, id: number): Reply {
    const { account } = owner(req);
    if (!db.revokeApiKey(account.id, id)) throw new HttpError(404, "unknown_key", "This account has no such key");
    log.info(`[keys] ${account.key_prefix} revoked key ${id}`);
    return [200, { revoked: id }];
  }

  // ------------------------------------------------------------ OAuth and the hosted MCP server

  const NO_STORE = { "cache-control": "no-store" };
  /** RFC 6749, 5.2: the clients read this shape, not ours. */
  const oauthError = (status: number, error: string, description: string): Reply => [status, { error, error_description: description }, NO_STORE];

  /** POST /oauth/register. It gives no access: a person decides on the consent page. */
  async function registerClient(req: IncomingMessage): Promise<Reply> {
    if (!registerBuckets.take(clientIp(req)).ok) return oauthError(429, "temporarily_unavailable", "Too many registrations from this address. Try again later.");
    const meta = clientMetadata(await readJson(req));
    if ("error" in meta) return oauthError(400, meta.code, meta.error);
    db.pruneOauthClients(new Date(now() - 90 * 86_400_000).toISOString());
    const clientId = `mxc_${randomBytes(16).toString("hex")}`;
    db.addOauthClient({ client_id: clientId, name: meta.name, redirect_uris: meta.redirectUris }, iso());
    return [
      201,
      { client_id: clientId, client_id_issued_at: Math.floor(now() / 1000), client_name: meta.name, redirect_uris: meta.redirectUris, grant_types: ["authorization_code"], response_types: ["code"], token_endpoint_auth_method: "none" },
      NO_STORE,
    ];
  }

  /**
   * The request that a client put in the address of the consent page. Anyone can register an app, so
   * a fault never moves the browser by itself: that would make our page a way to any address. The
   * page shows the error and where `return_to` goes, and the person decides.
   */
  function oauthRequest(p: JsonObject): { client: OauthClientRow; redirectUri: string; state: string | null; challenge: string } {
    const str = (k: string): string | null => (typeof p[k] === "string" ? p[k] : null);
    const client = db.oauthClient(str("client_id") ?? "");
    if (!client) throw new HttpError(404, "unknown_client", "That app is not registered here. Remove the connector and add it again.");
    const redirectUri = str("redirect_uri") ?? (client.redirect_uris.length === 1 ? client.redirect_uris[0]! : "");
    if (!redirectAllowed(redirectUri, client.redirect_uris)) throw new HttpError(400, "invalid_redirect_uri", "The app asked for the answer at an address that it did not register.");
    const state = str("state");
    const challenge = str("code_challenge") ?? "";
    const fault = (error: string, message: string): HttpError =>
      new HttpError(400, "invalid_oauth_request", message, { client_name: client.name, ...destination(redirectUri), return_to: redirectWith(redirectUri, { error, error_description: message }, state) });
    if (str("response_type") !== "code") throw fault("unsupported_response_type", "Only response_type=code is supported.");
    if (!isChallenge(challenge) || str("code_challenge_method") !== "S256") throw fault("invalid_request", "PKCE is required: send code_challenge with code_challenge_method=S256.");
    return { client, redirectUri, state, challenge };
  }

  /** What the consent page shows. */
  function oauthConsent(req: IncomingMessage, url: URL): Reply {
    const { account } = owner(req);
    // RFC 6749, 3.1: a parameter comes once. With two of them, this page and the answer could each read another one.
    const names = [...url.searchParams.keys()];
    if (new Set(names).size !== names.length) throw new HttpError(400, "repeated_parameter", "The request of the app has a parameter two times.");
    const r = oauthRequest(Object.fromEntries(url.searchParams));
    return [200, { client_name: r.client.name, ...destination(r.redirectUri), email: account.email, credits: account.credits, too_many_keys: db.countKeysWithout(account.id, r.client.client_id) >= MAX_KEYS }];
  }

  /** The decision of the person: {allow, ...the request}. The answer is where the browser goes next. */
  async function oauthDecide(req: IncomingMessage): Promise<Reply> {
    const { account } = owner(req);
    const body = await readJson(req);
    const r = oauthRequest(body);
    if (body["allow"] !== true) return [200, { redirect: redirectWith(r.redirectUri, { error: "access_denied", error_description: "The person did not allow the access." }, r.state) }];
    if (db.countKeysWithout(account.id, r.client.client_id) >= MAX_KEYS) throw new HttpError(409, "too_many_keys", `An account has at most ${MAX_KEYS} API keys. Revoke one first.`, { max: MAX_KEYS });
    db.pruneOauthCodes(new Date(now() - OAUTH_CODE_MS).toISOString());
    const code = randomBytes(32).toString("base64url");
    db.addOauthCode({ code_hash: hashKey(code), client_id: r.client.client_id, account_id: account.id, redirect_uri: r.redirectUri, challenge: r.challenge, created_at: iso() });
    log.info(`[oauth] account ${account.id} allowed ${r.client.client_id}`);
    return [200, { redirect: redirectWith(r.redirectUri, { code }, r.state) }, NO_STORE];
  }

  async function oauthToken(req: IncomingMessage): Promise<Reply> {
    if (!registerBuckets.take(`token:${clientIp(req)}`).ok) return oauthError(429, "temporarily_unavailable", "Too many requests from this address. Try again later.");
    const form = new URLSearchParams(await readBody(req));
    if (form.get("grant_type") !== "authorization_code") return oauthError(400, "unsupported_grant_type", "This server supports grant_type=authorization_code only.");
    const row = db.takeOauthCode(hashKey(form.get("code") ?? ""));
    const redirectUri = form.get("redirect_uri");
    const good = row && now() - Date.parse(row.created_at) <= OAUTH_CODE_MS && row.client_id === form.get("client_id") && (redirectUri === null || redirectUri === row.redirect_uri) && proves(form.get("code_verifier"), row.challenge);
    if (!good) return oauthError(400, "invalid_grant", "The code is not valid, was used already, or has ended. Start again.");
    const account = db.keyById(row.account_id);
    const client = db.oauthClient(row.client_id);
    if (!account || account.revoked || !client) return oauthError(400, "invalid_grant", "The account or the app is not active.");
    const { key, hash, prefix } = newApiKey();
    if (!db.addApiKey(account.id, { name: client.name, keyHash: hash, keyPrefix: prefix, oauthClientId: client.client_id }, MAX_KEYS)) return oauthError(400, "invalid_grant", `The account has ${MAX_KEYS} API keys, and that is the limit. Revoke one first.`);
    db.countFunnel("mcp_connect");
    log.info(`[oauth] account ${account.id} made ${prefix} for ${client.client_id}`);
    return [200, { access_token: key, token_type: "Bearer" }, NO_STORE];
  }

  /** RFC 7009: always 200, so the answer does not tell if the token was good. */
  async function oauthRevoke(req: IncomingMessage): Promise<Reply> {
    const token = new URLSearchParams(await readBody(req)).get("token") ?? "";
    if (db.revokeOauthKey(hashKey(token))) log.info(`[oauth] revoked ${token.slice(0, 12)}`);
    return [200, {}, NO_STORE];
  }

  async function mcp(req: IncomingMessage, res: ServerResponse): Promise<void> {
    let account: KeyRow;
    try {
      account = authenticate(req);
    } catch (err) {
      if (!(err instanceof HttpError)) throw err;
      // 401 with this header is how a client learns where to sign in, also when a key was revoked.
      const sent = err.body.error === "missing_api_key" ? "" : 'error="invalid_token", ';
      res.setHeader("www-authenticate", `Bearer ${sent}resource_metadata="${cfg.apiUrl}${RESOURCE_METADATA_PATH}"`);
      throw new HttpError(401, err.body.error, err.body.message);
    }
    if (req.method !== "POST") {
      res.setHeader("allow", "POST, OPTIONS");
      throw new HttpError(405, "method_not_allowed", "This MCP server keeps no session. Send each message with POST.");
    }
    const body = await readJson(req);
    const server = buildMcpServer(
      {
        verify: (emails) => verifyFor(db.keyById(account.id) ?? account, { emails }),
        balance: () => balanceOf(db.keyById(account.id) ?? account),
        checkout: (packs) => checkoutFor(db.keyById(account.id) ?? account, () => packs),
      },
      {
        version: VERSION,
        maxEmails: MAX_EMAILS,
        price: `${cfg.packUsd} USD per ${cfg.packCredits.toLocaleString("en-US")}`,
        errorBody(err) {
          if (err instanceof HttpError) return err.body;
          log.error("[mcp] tool failed:", err);
          return { error: "internal", message: "Something broke on our side. It is logged." };
        },
      },
    );
    await handleMcp(server, req, res, body);
  }

  /** The last N days, each day in the list, also a day with no calls. */
  function usage(req: IncomingMessage, url: URL): Reply {
    const { account } = owner(req);
    const n = Math.min(MAX_USAGE_DAYS, Math.max(1, Number.parseInt(url.searchParams.get("days") ?? "30", 10) || 30));
    const days = Array.from({ length: n }, (_, i) => new Date(now() - (n - 1 - i) * 86_400_000).toISOString().slice(0, 10));
    const byDay = new Map(db.usageOf(account.id, days[0]!).map((d) => [d.day, d]));
    const filled = days.map((day): UsageDay => byDay.get(day) ?? { day, requests: 0, checks: 0, send: 0, hold: 0, kill: 0, credits: 0 });
    const sum = (k: Exclude<keyof UsageDay, "day">): number => filled.reduce((t, d) => t + d[k], 0);
    const res: UsageResponse = { days: filled, total: { requests: sum("requests"), checks: sum("checks"), send: sum("send"), hold: sum("hold"), kill: sum("kill"), credits: sum("credits") } };
    return [200, res];
  }

  function creditsHistory(req: IncomingMessage): Reply {
    const res: CreditsHistoryResponse = { events: db.creditEvents(owner(req).account.id) };
    return [200, res];
  }

  const status = (): Reply => [200, statusView(db, now()), { "cache-control": "public, max-age=60" }];

  async function subscribe(req: IncomingMessage): Promise<Reply> {
    publicLimit(req, "subscribe");
    const body = await readJson(req);
    const parsed = parseAddress(body["email"]);
    if (parsed.error !== undefined) throw new HttpError(400, "invalid_email", `email: ${parsed.error}`);
    const fresh = db.addSubscriber(parsed.email.toLowerCase(), clientIp(req));
    if (fresh) void notifier.telegram(`subscriber ${parsed.email}`);
    return [200, { ok: true }];
  }

  async function feedback(req: IncomingMessage): Promise<Reply> {
    publicLimit(req, "feedback");
    const body = await readJson(req);
    const message = String(body["message"] ?? "")
      .trim()
      .slice(0, 2000);
    if (!message) throw new HttpError(400, "empty_message", "message is required");
    const parsed = typeof body["email"] === "string" ? parseAddress(body["email"]) : null;
    const email = parsed && parsed.error === undefined ? parsed.email : null;
    db.addFeedback(email, message, clientIp(req));
    void notifier.telegram(`feedback from ${email ?? "anonymous"}:\n${message}`);
    return [200, { ok: true }];
  }

  function health(): Reply {
    db.keyById(0); // proves the database answers
    return [200, { ok: true, version: VERSION, uptime_s: Math.round((now() - startedAt) / 1000), notifier: notifier.configured, payments: paymentsConfigured }];
  }

  function index(): Reply {
    return [
      200,
      {
        name: "MX Probe API",
        version: VERSION,
        docs: cfg.siteUrl,
        openapi: `${cfg.siteUrl}/openapi.json`,
        llms_txt: `${cfg.siteUrl}/llms.txt`,
        pricing: `${cfg.freeCredits} free checks at signup (once per IP address and company domain), then ${cfg.packUsd} USD per ${cfg.packCredits.toLocaleString("en-US")} checks, one payment, no expiry`,
        endpoints: {
          "POST /v1/signup": '{"email"} -> {api_key, credits}. No auth.',
          "POST /v1/verify": '{"emails": [...]} (max 100) -> {results, summary, credits_used, credits_left}. Bearer key. 1 credit per address.',
          "GET /v1/balance": "-> {email, credits, checks_total}. Bearer key.",
          "POST /v1/credits/checkout": '{"packs": 1} -> {url}. Bearer key. Pay at the URL; credits land on confirmation.',
          "GET /status": "-> {state, checks}. The hourly health check, 90 days. No auth.",
          "POST /mcp": "The hosted MCP server (Streamable HTTP). Bearer key, or sign in with OAuth.",
          "GET /v1/buy/{token}": "The key's own payment link (checkout_url in a 402, buy_url in balance). Redirects to Stripe Checkout; it never expires.",
        },
        verdict: { action: ["send", "hold", "kill"], verdict: ["OK", "WEAK", "DEAD"], checks: ["syntax", "mx", "provider", "smtp", "catch_all"] },
        privacy: "Addresses are logged for 24 hours for debugging, then deleted. They never leave the server except to the mail exchanger being asked.",
      },
    ];
  }

  const routes: Readonly<Record<string, Route>> = {
    "GET /": index,
    "GET /v1": index,
    "GET /v1/health": health,
    "GET /status": status,
    "POST /v1/signup": signup,
    "POST /v1/verify": verify,
    "GET /v1/balance": balance,
    "POST /v1/credits/checkout": checkout,
    "POST /v1/stripe/webhook": stripeWebhook,
    "POST /v1/subscribe": subscribe,
    "POST /v1/feedback": feedback,
    "POST /v1/login": login,
    "POST /v1/login/confirm": confirmLogin,
    "GET /v1/login/options": loginOptions,
    "POST /v1/login/google": googleFinish,
    "POST /v1/oauth/authorize": oauthDecide,
    "POST /oauth/register": registerClient,
    "POST /oauth/token": oauthToken,
    "POST /oauth/revoke": oauthRevoke,
    "POST /v1/logout": logout,
    "GET /v1/account": getAccount,
    "GET /v1/keys": listKeys,
    "POST /v1/keys": createKey,
    "GET /v1/credits/history": creditsHistory,
  };

  const METADATA_HEADERS = { "cache-control": "public, max-age=3600" };

  // ------------------------------------------------------------ dispatcher

  return async function handle(req, res) {
    const t0 = now();
    const method = req.method ?? "GET";
    const url = new URL(req.url ?? "/", "http://x");
    const path = url.pathname.replace(/\/+$/, "") || "/";
    res.setHeader("access-control-allow-origin", "*");
    res.setHeader("access-control-allow-methods", "GET, POST, DELETE, OPTIONS");
    res.setHeader("access-control-allow-headers", "authorization, content-type, x-api-key, mcp-protocol-version, mcp-session-id");
    res.setHeader("access-control-expose-headers", "www-authenticate, retry-after");
    res.setHeader("access-control-max-age", "86400");
    if (method === "OPTIONS") {
      res.writeHead(204).end();
      return;
    }
    let status = 500;
    let body: unknown;
    try {
      const route = routes[`${method} ${path}`];
      const buyPath = method === "GET" ? path.match(/^\/v1\/buy\/([^/]+)$/)?.[1] : undefined;
      const confirmPath = method === "POST" ? path.match(/^\/v1\/keys\/(\d{1,15})\/confirm$/)?.[1] : undefined;
      const keyPath = method === "DELETE" ? path.match(/^\/v1\/keys\/(\d{1,15})$/)?.[1] : undefined;
      let extra: Record<string, string> | undefined;
      if (path === MCP_PATH) {
        await mcp(req, res);
        log.info(`${method} ${path} ${res.statusCode} ${now() - t0}ms`);
        return;
      }
      if (route) [status, body, extra] = await route(req);
      // A client may put the path of the server after the well-known part (RFC 9728, 3.1).
      else if (method === "GET" && (path === RESOURCE_METADATA_PATH || path === `${RESOURCE_METADATA_PATH}${MCP_PATH}`)) [status, body, extra] = [200, resourceMetadata(cfg.apiUrl, cfg.siteUrl), METADATA_HEADERS];
      else if (method === "GET" && (path === SERVER_METADATA_PATH || path === `${SERVER_METADATA_PATH}${MCP_PATH}`)) [status, body, extra] = [200, serverMetadata(cfg.apiUrl, cfg.siteUrl), METADATA_HEADERS];
      else if (method === "GET" && path === "/v1/login/google") [status, body, extra] = googleStart(req, url);
      else if (method === "GET" && path === "/v1/login/google/callback") [status, body, extra] = await googleCallback(req, url);
      else if (method === "GET" && path === "/v1/oauth/request") [status, body, extra] = oauthConsent(req, url);
      else if (buyPath) [status, body, extra] = await buy(req, buyPath, url);
      else if (confirmPath) [status, body, extra] = confirmKey(req, Number(confirmPath));
      else if (keyPath) [status, body, extra] = revokeKey(req, Number(keyPath));
      else if (method === "GET" && path === "/v1/usage") [status, body, extra] = usage(req, url);
      else throw new HttpError(404, "not_found", `No route ${method} ${path}. GET / lists the endpoints.`);
      for (const [name, value] of Object.entries(extra ?? {})) res.setHeader(name, value);
    } catch (err) {
      if (err instanceof HttpError) {
        status = err.status;
        body = err.body;
        if (err.status === 429 && err.body.retry_after_seconds) res.setHeader("retry-after", String(err.body.retry_after_seconds));
      } else {
        status = 500;
        body = { error: "internal", message: "Something broke on our side. It is logged." } satisfies ApiErrorBody;
        log.error(`[500] ${method} ${path}:`, err);
      }
    }
    if (res.headersSent) return void res.end();
    const json = JSON.stringify(body);
    res.writeHead(status, { "content-type": "application/json; charset=utf-8", "content-length": Buffer.byteLength(json) });
    res.end(json);
    log.info(`${method} ${path} ${status} ${now() - t0}ms`);
  };
}
