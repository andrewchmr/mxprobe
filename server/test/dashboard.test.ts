// The routes behind the dashboard: sign-in by code, sessions, API keys, usage,
// credit history and the public status.
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { NO_FIRST_KEY, openDb } from "../src/db.ts";
import { buyToken, MAX_KEYS } from "../src/app.ts";
import { signPayload } from "../src/stripe.ts";
import { STATUS_STALE_MS } from "../src/status.ts";
import { boot, canned, fakeVerifier, type Booted } from "./helpers.ts";

const codeIn = (t: Booted): string => t.notifier.sent.emails.at(-1)?.text.match(/^ {2}(\d{8})$/m)?.[1] ?? "";
const wrong = (code: string): string => (code === "00000000" ? "00000001" : "00000000");

async function ask(t: Booted, email = "ops@good.test"): Promise<{ login_id: string; code: string }> {
  const r = await t.api("POST", "/v1/login", { email });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  return { login_id: r.body.login_id, code: codeIn(t) };
}

async function signIn(t: Booted, email = "ops@good.test"): Promise<Record<string, string>> {
  const r = await t.api("POST", "/v1/login/confirm", await ask(t, email));
  assert.equal(r.status, 201, JSON.stringify(r.body));
  assert.match(r.body.session_token, /^mxs_[0-9a-f]{48}$/);
  return t.bearer(r.body.session_token);
}

test("login: a mailed code gives a session once; sign-out ends it", async () => {
  const t = await boot();
  try {
    const { headers: keyHeaders } = await t.signup();
    const asked = await ask(t);
    const done = await t.api("POST", "/v1/login/confirm", asked);
    assert.equal(done.status, 201);
    assert.equal(done.body.new_account, false);
    const session = t.bearer(done.body.session_token);
    const a = await t.api("GET", "/v1/account", undefined, session);
    assert.equal(a.status, 200);
    assert.equal(a.body.email, "ops@good.test");
    assert.equal(a.body.credits, 100);
    assert.equal(a.body.has_purchased, false);
    assert.equal((await t.api("POST", "/v1/login/confirm", asked)).body.error, "invalid_login_code", "a code works once");
    assert.equal((await t.api("GET", "/v1/balance", undefined, session)).status, 200, "a session can do what a key can");
    assert.equal((await t.api("GET", "/v1/account", undefined, keyHeaders)).body.error, "sign_in_required", "an API key is not a sign-in");
    assert.equal((await t.api("POST", "/v1/logout", {}, session)).status, 200);
    assert.equal((await t.api("GET", "/v1/account", undefined, session)).body.error, "invalid_session");
  } finally {
    await t.close();
  }
});

test("login: the first sign-in makes the account, with the free checks and without a key", async () => {
  const t = await boot({ freeKeyIpDays: 30 });
  try {
    const asked = await ask(t, "New@good.test");
    assert.equal(t.db.keyByEmail("new@good.test"), null, "no account before the code comes back");
    const r = await t.api("POST", "/v1/login/confirm", asked);
    assert.equal(r.body.new_account, true);
    const session = t.bearer(r.body.session_token);
    assert.equal((await t.api("GET", "/v1/account", undefined, session)).body.credits, 100);
    assert.deepEqual((await t.api("GET", "/v1/keys", undefined, session)).body.keys, []);
    const again = await t.api("POST", "/v1/login/confirm", await ask(t, "second@good.test"));
    assert.equal((await t.api("GET", "/v1/account", undefined, t.bearer(again.body.session_token))).body.credits, 0, "the free checks come once per IP address");
    assert.equal((await t.api("POST", "/v1/login", { email: "x@mailinator.com" })).body.error, "disposable_domain");
    assert.equal((await t.api("POST", "/v1/signup", { email: "new@good.test" })).body.error, "already_registered");
  } finally {
    await t.close();
  }
});

test("signup by API gives no session, so a signup with the address of another person opens no dashboard", async () => {
  const t = await boot();
  try {
    const r = await t.api("POST", "/v1/signup", { email: "a@good.test", session: true });
    assert.equal(r.status, 201);
    assert.ok(!JSON.stringify(r.body).includes("mxs_"));
  } finally {
    await t.close();
  }
});

test("login: the answer does not tell if the account exists, and one code a minute goes out", async () => {
  let clock = Date.now();
  const t = await boot({}, { now: () => clock });
  try {
    await t.signup();
    const known = await t.api("POST", "/v1/login", { email: "ops@good.test" });
    const unknown = await t.api("POST", "/v1/login", { email: "who@good.test" });
    assert.equal(known.status, unknown.status);
    assert.equal(known.body.message.replace("ops@", "who@"), unknown.body.message);
    for (const email of ["ops@good.test", "who@good.test"]) assert.equal((await t.api("POST", "/v1/login", { email })).status, 429);
    clock += 61_000;
    assert.equal((await t.api("POST", "/v1/login", { email: "OPS@good.test" })).status, 200);
    for (let i = 0; i < 3; i++) {
      clock += 61_000;
      await t.api("POST", "/v1/login", { email: "ops@good.test" });
    }
    clock += 61_000;
    assert.equal((await t.api("POST", "/v1/login", { email: "ops@good.test" })).status, 429, "five an hour from one IP address");
  } finally {
    await t.close();
  }
});

test("login: five wrong attempts or ten minutes end a code", async () => {
  let clock = Date.now();
  const t = await boot({}, { now: () => clock });
  try {
    const good = await ask(t);
    for (let i = 0; i < 5; i++) assert.equal((await t.api("POST", "/v1/login/confirm", { ...good, code: wrong(good.code) })).status, 400);
    assert.equal((await t.api("POST", "/v1/login/confirm", good)).status, 400, "the good code is dead too");
    clock += 61_000;
    const late = await ask(t);
    clock += 11 * 60_000;
    assert.equal((await t.api("POST", "/v1/login/confirm", late)).status, 400);
    for (const code of [undefined, 123456, "12345", "abcdef"]) assert.equal((await t.api("POST", "/v1/login/confirm", { login_id: late.login_id, code })).body.error, "invalid_login_code");
  } finally {
    await t.close();
  }
});

test("login: a stranger who asks for a code cannot use up or read the code of the owner", async () => {
  const t = await boot({ trustProxy: true });
  const from = (ip: string) => ({ "x-forwarded-for": ip });
  try {
    const own = await t.api("POST", "/v1/login", { email: "ops@good.test" }, from("10.0.0.1"));
    const code = codeIn(t);
    const other = await t.api("POST", "/v1/login", { email: "ops@good.test" }, from("10.0.0.2"));
    assert.equal(other.status, 200);
    for (let i = 0; i < 6; i++) await t.api("POST", "/v1/login/confirm", { login_id: other.body.login_id, code: wrong(codeIn(t)) }, from("10.0.0.2"));
    assert.equal((await t.api("POST", "/v1/login/confirm", { login_id: other.body.login_id, code }, from("10.0.0.3"))).status, 400, "a code works only with its own login_id");
    assert.equal((await t.api("POST", "/v1/login/confirm", { login_id: own.body.login_id, code }, from("10.0.0.1"))).status, 201);
  } finally {
    await t.close();
  }
});

test("a session ends after sessionDays, and a revoked account cannot get one", async () => {
  let clock = Date.now();
  const t = await boot({ sessionDays: 2 }, { now: () => clock });
  try {
    await t.signup();
    const old = await signIn(t);
    clock += 2 * 86_400_000 + 1000;
    assert.equal((await t.api("GET", "/v1/account", undefined, old)).body.error, "invalid_session");
    const session = await signIn(t);
    t.db.setRevoked("ops@good.test", true);
    assert.equal((await t.api("GET", "/v1/account", undefined, session)).status, 403);
    clock += 61_000;
    assert.equal((await t.api("POST", "/v1/login/confirm", await ask(t))).body.error, "key_revoked");
  } finally {
    await t.close();
  }
});

test("keys: create, list, use, revoke; the payment link of the account stays the same", async () => {
  const t = await boot();
  try {
    const first = await t.signup();
    const session = await signIn(t);
    const row = t.db.keyById(first.id)!;
    const link = `/v1/buy/${buyToken(row)}`;
    const made = await t.api("POST", "/v1/keys", { name: "  CI   server " }, session);
    assert.equal(made.status, 201);
    assert.equal(made.body.key.name, "CI server");
    assert.equal(made.body.key.last_used_at, null);
    const second = t.bearer(made.body.api_key);
    const v = await t.api("POST", "/v1/verify", { email: "x@good.test" }, second);
    assert.equal(v.body.credits_left, 99, "every key uses the one balance");
    const list = await t.api("GET", "/v1/keys", undefined, session);
    assert.deepEqual(list.body.keys.map((k: { name: string }) => k.name).sort(), ["API signup", "CI server"]);
    assert.ok(!JSON.stringify(list.body).includes(made.body.api_key));
    assert.ok(list.body.keys.find((k: { name: string }) => k.name === "CI server").last_used_at);

    const defaultId = list.body.keys.find((k: { name: string }) => k.name === "API signup").id;
    assert.equal((await t.api("DELETE", `/v1/keys/${defaultId}`, undefined, second)).body.error, "sign_in_required");
    assert.equal((await t.api("DELETE", `/v1/keys/${defaultId}`, undefined, session)).status, 200);
    assert.equal((await t.api("DELETE", `/v1/keys/${defaultId}`, undefined, session)).status, 404);
    assert.equal((await t.api("GET", "/v1/balance", undefined, first.headers)).body.error, "key_revoked");
    assert.equal((await t.api("GET", "/v1/balance", undefined, second)).status, 200);
    const res = await fetch(t.base + link, { redirect: "manual" });
    assert.equal(res.status, 303);
    assert.equal((await t.api("POST", "/v1/keys", {}, second)).status, 403, "a key cannot make a key");
  } finally {
    await t.close();
  }
});

test("keys: the owner keeps or revokes the key of a signup by API before the first payment", async () => {
  const t = await boot();
  try {
    const stranger = await t.signup("owner@good.test");
    const link = new URL((await t.api("GET", "/v1/balance", undefined, stranger.headers)).body.buy_url).pathname;
    const buy = async () => (await fetch(t.base + link, { redirect: "manual" })).headers.get("location") ?? "";
    assert.equal((await t.api("POST", "/v1/credits/checkout", {}, stranger.headers)).status, 200, "an agent can buy before a person signs in");
    assert.doesNotMatch(await buy(), /dashboard/);
    const session = await signIn(t, "owner@good.test");
    assert.equal((await t.api("POST", "/v1/credits/checkout", {}, stranger.headers)).body.error, "unconfirmed_key");
    assert.match(await buy(), /\/dashboard\/keys$/, "the payment link leads to the decision");
    const key = (await t.api("GET", "/v1/keys", undefined, session)).body.keys[0];
    assert.equal(key.unconfirmed, true);
    assert.equal((await t.api("POST", "/v1/credits/checkout", {}, session)).body.error, "unconfirmed_key");
    assert.equal((await t.api("GET", "/v1/balance", undefined, stranger.headers)).status, 200, "the key works until the owner decides");
    assert.equal((await t.api("POST", `/v1/keys/${key.id}/confirm`, {}, stranger.headers)).body.error, "sign_in_required", "a key cannot keep itself");
    assert.equal((await t.api("POST", `/v1/keys/${key.id}/confirm`, {}, session)).status, 200);
    assert.equal((await t.api("POST", "/v1/credits/checkout", {}, session)).status, 200);
    assert.equal((await t.api("POST", "/v1/credits/checkout", {}, stranger.headers)).status, 200);
    assert.doesNotMatch(await buy(), /dashboard/);
    const made = await t.api("POST", "/v1/keys", { name: "mine" }, session);
    assert.equal(made.body.key.unconfirmed, false);
  } finally {
    await t.close();
  }
});

test("login: a flood from many addresses does not stop the owner, and an IPv6 /64 is one address", async () => {
  let clock = Date.now();
  const t = await boot({ trustProxy: true }, { now: () => clock });
  const from = (ip: string) => ({ "x-forwarded-for": ip });
  const login = (ip: string) => t.api("POST", "/v1/login", { email: "ops@good.test" }, from(ip));
  try {
    const first = await login("10.0.0.1");
    assert.equal((await t.api("POST", "/v1/login/confirm", { login_id: first.body.login_id, code: codeIn(t) }, from("10.0.0.1"))).status, 201);
    clock += 61_000;
    for (let i = 0; i < 30; i++) await login(`10.1.0.${i}`);
    assert.equal((await login("10.2.0.1")).status, 429);
    assert.equal((await login("10.0.0.1")).status, 200);
    clock += 3_700_000;
    assert.equal((await login("2001:db8:1:2::1")).status, 200);
    assert.equal((await login("2001:db8:1:2:ffff::9")).status, 429);
    assert.equal((await login("2001:db8:1:3::1")).status, 200);
  } finally {
    await t.close();
  }
});

test("keys: an account sees only its own keys and has at most MAX_KEYS", async () => {
  const t = await boot();
  try {
    await t.signup("a@good.test");
    await t.signup("b@good.test");
    const a = await signIn(t, "a@good.test");
    const b = await signIn(t, "b@good.test");
    const bKey = (await t.api("GET", "/v1/keys", undefined, b)).body.keys[0].id;
    assert.equal((await t.api("DELETE", `/v1/keys/${bKey}`, undefined, a)).status, 404);
    for (let i = 1; i < MAX_KEYS; i++) assert.equal((await t.api("POST", "/v1/keys", { name: `k${i}` }, a)).status, 201);
    const over = await t.api("POST", "/v1/keys", { name: "one more" }, a);
    assert.equal(over.status, 409);
    assert.equal(over.body.error, "too_many_keys");
  } finally {
    await t.close();
  }
});

test("usage: counts per day for this account only, and every day is in the list", async () => {
  const t = await boot({}, { verifier: fakeVerifier({ "dead@good.test": canned("dead@good.test", "DEAD"), "gone@good.test": canned("gone@good.test", "WEAK", { smtp: "unreachable" }) }) });
  try {
    const a = await t.signup("a@good.test");
    await t.signup("b@good.test");
    await t.api("POST", "/v1/verify", { emails: ["x@good.test", "dead@good.test", "gone@good.test"] }, a.headers);
    await t.api("POST", "/v1/verify", { emails: ["y@good.test"] }, a.headers);
    const r = await t.api("GET", "/v1/usage?days=7", undefined, await signIn(t, "a@good.test"));
    assert.equal(r.body.days.length, 7);
    assert.equal(r.body.days.at(-1).day, new Date().toISOString().slice(0, 10));
    assert.deepEqual(r.body.total, { requests: 2, checks: 4, send: 2, hold: 1, kill: 1, credits: 3 });
    const other = await t.api("GET", "/v1/usage?days=9999", undefined, await signIn(t, "b@good.test"));
    assert.equal(other.body.days.length, 90);
    assert.equal(other.body.total.requests, 0);
  } finally {
    await t.close();
  }
});

test("credits history: purchases with the amount, refunds of a day as one event", async () => {
  const t = await boot({}, { verifier: fakeVerifier({ "gone@good.test": canned("gone@good.test", "WEAK", { smtp: "unreachable" }) }) });
  try {
    const k = await t.signup();
    for (let i = 0; i < 3; i++) await t.api("POST", "/v1/verify", { email: "gone@good.test" }, k.headers);
    const event = JSON.stringify({ id: "evt_1", type: "checkout.session.completed", data: { object: { id: "cs_1", payment_status: "paid", amount_total: 1800, currency: "usd", metadata: { key_id: String(k.id), packs: "2" } } } });
    const paid = await t.api("POST", "/v1/stripe/webhook", event, { "stripe-signature": signPayload(event, "whsec_test") });
    assert.equal(paid.status, 200, JSON.stringify(paid.body));
    const session = await signIn(t);
    const { events } = (await t.api("GET", "/v1/credits/history", undefined, session)).body;
    const of = (kind: string) => events.filter((e: { kind: string }) => e.kind === kind);
    assert.equal(of("purchase").length, 1);
    assert.equal(of("purchase")[0].delta, 20_000);
    assert.equal(of("purchase")[0].amount_cents, 1800);
    assert.equal(of("purchase")[0].currency, "usd");
    assert.equal(of("refund").length, 1);
    assert.equal(of("refund")[0].delta, 3);
    assert.equal(of("signup")[0].delta, 100);
    assert.equal((await t.api("GET", "/v1/account", undefined, session)).body.has_purchased, true);
  } finally {
    await t.close();
  }
});

test("status: unknown without a run, then operational, degraded, outage, and unknown when it is old", async () => {
  let clock = Date.now();
  const t = await boot({}, { now: () => clock });
  const run = (api: boolean, smtp: boolean) =>
    t.db.recordStatus(new Date(clock).toISOString(), [
      { name: "api", ok: api, detail: "a" },
      { name: "smtp_probe", ok: smtp, detail: "s" },
    ]);
  const state = async () => (await t.api("GET", "/status")).body;
  try {
    assert.equal((await state()).state, "unknown");
    run(true, true);
    assert.equal((await state()).state, "operational");
    run(true, false);
    const s = await state();
    assert.equal(s.state, "degraded");
    assert.equal(s.days.length, 90);
    assert.equal(s.checks[1].success_rate, 50);
    assert.equal(s.checks[1].daily.at(-1), 50);
    assert.equal(s.checks[1].daily[0], null);
    run(false, false);
    assert.equal((await state()).state, "outage");
    run(true, true);
    clock += STATUS_STALE_MS + 1000;
    assert.deepEqual([(await state()).state, (await state()).stale], ["unknown", true]);
  } finally {
    await t.close();
  }
});

test("db: a file from before the api_keys table keeps its keys, also after a revoke and a restart", () => {
  const dir = mkdtempSync(join(tmpdir(), "mxprobe-"));
  const file = join(dir, "old.sqlite");
  try {
    const old = new DatabaseSync(file);
    old.exec(`CREATE TABLE keys (id INTEGER PRIMARY KEY, key_hash TEXT NOT NULL UNIQUE, key_prefix TEXT NOT NULL, email TEXT NOT NULL UNIQUE, credits INTEGER NOT NULL DEFAULT 0,
      checks_total INTEGER NOT NULL DEFAULT 0, revoked INTEGER NOT NULL DEFAULT 0, signup_ip TEXT, created_at TEXT NOT NULL, last_used_at TEXT);
      CREATE TABLE credit_events (id INTEGER PRIMARY KEY, key_id INTEGER NOT NULL REFERENCES keys(id), delta INTEGER NOT NULL, kind TEXT NOT NULL, ref TEXT, created_at TEXT NOT NULL);
      INSERT INTO keys (key_hash, key_prefix, email, credits, created_at) VALUES ('h1', 'mxp_1', 'a@good.test', 42, '2026-09-10T00:00:00.000Z');
      INSERT INTO credit_events (key_id, delta, kind, created_at) VALUES (1, 100, 'signup', '2026-09-10T00:00:00.000Z');`);
    old.close();
    let db = openDb(file);
    db.raw.prepare("INSERT INTO keys (key_hash, key_prefix, email, created_at) VALUES ('h2', ?, 'b@good.test', '2026-12-30T00:00:00.000Z')").run(NO_FIRST_KEY);
    const found = db.accountByApiKey("h1");
    assert.equal(found?.account.credits, 42);
    assert.equal(found?.apiKey.created_at, "2026-09-10T00:00:00.000Z");
    assert.equal(db.creditEvents(1)[0]?.amount_cents, null);
    assert.equal(db.revokeApiKey(1, found!.apiKey.id), true);
    db.close();
    db = openDb(file);
    assert.ok(db.accountByApiKey("h1")?.apiKey.revoked_at, "a restart does not bring a revoked key back");
    assert.equal(db.apiKeysOf(1).length, 0);
    assert.equal(db.accountByApiKey("h2"), null, "an account from the dashboard gets no key at a restart");
    db.close();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
