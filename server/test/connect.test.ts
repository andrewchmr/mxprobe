// Sign in with Google, the OAuth server, and the hosted MCP server.
import { test } from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { MAX_KEYS } from "../src/app.ts";
import { destination, redirectAllowed, s256, validRedirectUri } from "../src/oauth.ts";
import { boot, jsonResponse, type Booted, type BootDeps } from "./helpers.ts";

const VERIFIER = "v".repeat(43);
const CALLBACK = "https://claude.ai/api/mcp/auth_callback";
const google = { clientId: "gid", clientSecret: "gsecret" };

async function signIn(t: Booted, email = "ops@good.test"): Promise<Record<string, string>> {
  const asked = await t.api("POST", "/v1/login", { email });
  const code = t.notifier.sent.emails.at(-1)?.text.match(/^ {2}(\d{8})$/m)?.[1];
  const r = await t.api("POST", "/v1/login/confirm", { login_id: asked.body.login_id, code });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  return t.bearer(r.body.session_token);
}

const visit = async (t: Booted, path: string): Promise<URL> => {
  const r = await fetch(t.base + path, { redirect: "manual" });
  assert.equal(r.status, 303);
  return new URL(r.headers.get("location")!);
};
const hash = (u: URL) => new URLSearchParams(u.hash.slice(1));

// ------------------------------------------------------------ Google

/** A fake Google: answers the token request with the claims that `claims` gives. */
async function withGoogle(claims: Record<string, unknown>, fn: (t: Booted, go: (secret?: string) => Promise<URL>, sent: URLSearchParams[]) => Promise<void>, deps: BootDeps = {}) {
  let nonce = "";
  const sent: URLSearchParams[] = [];
  const t = await boot(
    { google, freeKeyIpDays: 0 },
    {
      ...deps,
      fetchImpl: async (url, init) => {
        assert.equal(url, "https://oauth2.googleapis.com/token");
        sent.push(new URLSearchParams(init.body));
        const all = { iss: "https://accounts.google.com", aud: "gid", exp: (deps.now?.() ?? Date.now()) / 1000 + 3600, nonce, email_verified: true, ...claims };
        return jsonResponse(200, { id_token: `x.${Buffer.from(JSON.stringify(all)).toString("base64url")}.x` });
      },
    },
  );
  const go = async (secret = VERIFIER) => {
    const to = await visit(t, `/v1/login/google?challenge=${s256(secret)}`);
    assert.equal(to.origin, "https://accounts.google.com");
    assert.equal(to.searchParams.get("redirect_uri"), "https://api.mxprobe.dev/v1/login/google/callback");
    nonce = to.searchParams.get("nonce")!;
    return visit(t, `/v1/login/google/callback?code=c1&state=${to.searchParams.get("state")}`);
  };
  try {
    await fn(t, go, sent);
  } finally {
    await t.close();
  }
}

test("google: the first sign-in makes the account, the next one opens it, and a ticket works once", () =>
  withGoogle({ email: "New.Person@gmail.com" }, async (t, go, sent) => {
    const back = await go();
    assert.equal(back.origin + back.pathname, "https://mxprobe.dev/login");
    assert.equal(sent[0]?.get("client_secret"), "gsecret");
    const finish = { ticket: hash(back).get("google"), verifier: VERIFIER };
    const r = await t.api("POST", "/v1/login/google", finish);
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.equal(r.body.new_account, true);
    const a = await t.api("GET", "/v1/account", undefined, t.bearer(r.body.session_token));
    assert.equal(a.body.email, "new.person@gmail.com");
    assert.equal(a.body.credits, 100);
    assert.equal((await t.api("POST", "/v1/login/google", finish)).body.error, "invalid_google_login");
    const again = await t.api("POST", "/v1/login/google", { ticket: hash(await go()).get("google"), verifier: VERIFIER });
    assert.equal(again.body.new_account, false);
  }));

test("google: a ticket without the secret of the browser gives nothing, and is used up", () =>
  withGoogle({ email: "a@gmail.com" }, async (t, go) => {
    const ticket = hash(await go()).get("google");
    assert.equal((await t.api("POST", "/v1/login/google", { ticket, verifier: "w".repeat(43) })).body.error, "invalid_google_login");
    assert.equal((await t.api("POST", "/v1/login/google", { ticket, verifier: VERIFIER })).body.error, "invalid_google_login");
    assert.equal(t.db.keyByEmail("a@gmail.com"), null);
  }));

test("google: a ticket that another person made for a browser with no secret gives nothing", () =>
  withGoogle({ email: "attacker@gmail.com" }, async (t, go) => {
    for (const verifier of ["", undefined, null, []]) {
      const ticket = hash(await go("")).get("google");
      assert.ok(ticket);
      assert.equal((await t.api("POST", "/v1/login/google", { ticket, verifier })).body.error, "invalid_google_login");
    }
    const short = hash(await go("short")).get("google");
    assert.equal((await t.api("POST", "/v1/login/google", { ticket: short, verifier: "short" })).body.error, "invalid_google_login");
  }));

test("google: a ticket ends after two minutes", async () => {
  let clock = Date.now();
  await withGoogle(
    { email: "a@gmail.com" },
    async (t, go) => {
      const ticket = hash(await go()).get("google");
      clock += 121_000;
      assert.equal((await t.api("POST", "/v1/login/google", { ticket, verifier: VERIFIER })).body.error, "invalid_google_login");
    },
    { now: () => clock },
  );
});

for (const [name, claims, error] of [
  ["an address that Google does not run", { email: "victim@good.test" }, "unverified"],
  ["an address that is not verified", { email: "a@gmail.com", email_verified: false }, "unverified"],
  ["a look-alike of gmail.com", { email: "a@notgmail.com" }, "unverified"],
  ["a token for another app", { email: "a@gmail.com", aud: "other" }, "failed"],
  ["a token with another nonce", { email: "a@gmail.com", nonce: "other" }, "failed"],
  ["a token that has ended", { email: "a@gmail.com", exp: 1 }, "failed"],
  ["another issuer", { email: "a@gmail.com", iss: "https://evil.test" }, "failed"],
] as const) {
  test(`google: refuses ${name}`, () => withGoogle(claims, async (_t, go) => assert.equal(hash(await go()).get("google_error"), error)));
}

test("google: a Workspace address opens the account of that address", () =>
  withGoogle({ email: "ops@good.test", hd: "good.test" }, async (t, go) => {
    const { id } = await t.signup();
    const r = await t.api("POST", "/v1/login/google", { ticket: hash(await go()).get("google"), verifier: VERIFIER });
    assert.equal(r.body.new_account, false);
    assert.notEqual(t.db.keyById(id)?.owner_at, null);
  }));

test("google: a state works once, a refusal is told, and without the settings there is no button", async () => {
  await withGoogle({ email: "a@gmail.com" }, async (t) => {
    assert.deepEqual((await t.api("GET", "/v1/login/options")).body, { google: true });
    assert.equal(hash(await visit(t, "/v1/login/google/callback?code=c&state=forged")).get("google_error"), "expired");
    const state = (await visit(t, `/v1/login/google?challenge=${s256(VERIFIER)}`)).searchParams.get("state");
    assert.equal(hash(await visit(t, `/v1/login/google/callback?error=access_denied&state=${state}`)).get("google_error"), "denied");
    assert.equal(hash(await visit(t, `/v1/login/google/callback?code=c&state=${state}`)).get("google_error"), "expired");
    assert.equal(hash(await visit(t, "/v1/login/google?challenge=short")).get("google_error"), "failed");
  });
  const off = await boot();
  try {
    assert.deepEqual((await off.api("GET", "/v1/login/options")).body, { google: false });
    assert.equal(hash(await visit(off, `/v1/login/google?challenge=${s256(VERIFIER)}`)).get("google_error"), "failed");
  } finally {
    await off.close();
  }
});

// ------------------------------------------------------------ OAuth

const form = (t: Booted, path: string, fields: Record<string, string>) => t.api("POST", path, new URLSearchParams(fields).toString(), { "content-type": "application/x-www-form-urlencoded" });

async function register(t: Booted, name = "Claude", redirect = CALLBACK): Promise<string> {
  const r = await t.api("POST", "/oauth/register", { client_name: name, redirect_uris: [redirect], grant_types: ["authorization_code", "refresh_token"] });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  return r.body.client_id;
}
const request = (client_id: string, extra: Record<string, unknown> = {}) => ({ client_id, redirect_uri: CALLBACK, response_type: "code", code_challenge: s256(VERIFIER), code_challenge_method: "S256", state: "a b&c", ...extra });
async function connect(t: Booted, session: Record<string, string>, client_id: string): Promise<string> {
  const yes = await t.api("POST", "/v1/oauth/authorize", request(client_id, { allow: true }), session);
  assert.equal(yes.status, 200, JSON.stringify(yes.body));
  const code = new URL(yes.body.redirect).searchParams.get("code")!;
  const r = await form(t, "/oauth/token", { grant_type: "authorization_code", code, client_id, redirect_uri: CALLBACK, code_verifier: VERIFIER });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.headers.get("cache-control"), "no-store");
  return r.body.access_token;
}

test("oauth: discovery, consent, exchange, and the key of the app in the dashboard", async () => {
  const t = await boot();
  try {
    const session = await signIn(t);
    const refused = await t.api("POST", "/mcp", {});
    assert.equal(refused.status, 401);
    assert.equal(refused.headers.get("www-authenticate"), 'Bearer resource_metadata="https://api.mxprobe.dev/.well-known/oauth-protected-resource"');
    assert.equal((await t.api("GET", "/.well-known/oauth-protected-resource/mcp")).body.resource, "https://api.mxprobe.dev/mcp");
    const meta = (await t.api("GET", "/.well-known/oauth-authorization-server")).body;
    assert.equal(meta.issuer, "https://api.mxprobe.dev");
    assert.equal(meta.authorization_endpoint, "https://mxprobe.dev/oauth/authorize");

    const client = await register(t, "  Claude\u202e \n app ");
    const page = await t.api("GET", `/v1/oauth/request?${new URLSearchParams(request(client) as Record<string, string>)}`, undefined, session);
    assert.deepEqual(page.body, { client_name: "Claude app", sent_to: "claude.ai", sent_to_kind: "site", email: "ops@good.test", credits: 100, too_many_keys: false });

    const twice = `${new URLSearchParams(request(client) as Record<string, string>)}&redirect_uri=${encodeURIComponent(CALLBACK)}`;
    assert.equal((await t.api("GET", `/v1/oauth/request?${twice}`, undefined, session)).body.error, "repeated_parameter");

    const no = await t.api("POST", "/v1/oauth/authorize", request(client), session);
    assert.equal(new URL(no.body.redirect).searchParams.get("error"), "access_denied");
    assert.equal(new URL(no.body.redirect).searchParams.get("state"), "a b&c");

    const token = await connect(t, session, client);
    assert.match(token, /^mxp_[0-9a-f]{32}$/);
    let keys = (await t.api("GET", "/v1/keys", undefined, session)).body.keys;
    assert.deepEqual(keys.map((k: { name: string; unconfirmed: boolean }) => [k.name, k.unconfirmed]), [["Claude app", false]]);

    const second = await connect(t, session, client);
    keys = (await t.api("GET", "/v1/keys", undefined, session)).body.keys;
    assert.equal(keys.length, 1, "a new connection of the same app replaces its key");
    const dead = await t.api("POST", "/mcp", {}, t.bearer(token));
    assert.equal(dead.status, 401, "a revoked key sends the client to the sign-in again");
    assert.match(dead.headers.get("www-authenticate") ?? "", /error="invalid_token"/);

    assert.equal((await form(t, "/oauth/revoke", { token: second })).status, 200);
    assert.equal((await t.api("GET", "/v1/balance", undefined, t.bearer(second))).body.error, "key_revoked");
  } finally {
    await t.close();
  }
});

test("oauth: only the signed-in owner can allow, and a code is for one app, one address, one time and one secret", async () => {
  let clock = Date.now();
  const t = await boot({}, { now: () => clock });
  try {
    const { headers: apiKey } = await t.signup("other@good.test");
    const session = await signIn(t);
    const client = await register(t);
    const other = await register(t, "Other", "https://other.test/cb");
    assert.equal((await t.api("POST", "/v1/oauth/authorize", request(client, { allow: true }))).status, 401);
    assert.equal((await t.api("POST", "/v1/oauth/authorize", request(client, { allow: true }), apiKey)).body.error, "sign_in_required");
    assert.equal((await t.api("POST", "/v1/oauth/authorize", request("mxc_none", { allow: true }), session)).body.error, "unknown_client");
    assert.equal((await t.api("POST", "/v1/oauth/authorize", request(client, { allow: true, redirect_uri: "https://claude.ai.evil.test/" }), session)).body.error, "invalid_redirect_uri");
    const plain = await t.api("POST", "/v1/oauth/authorize", request(client, { allow: true, code_challenge_method: "plain" }), session);
    assert.equal(plain.body.error, "invalid_oauth_request");
    assert.equal(plain.body.redirect, undefined, "a fault does not move the browser by itself");
    assert.equal(plain.body.sent_to, "claude.ai");
    assert.equal(new URL(plain.body.return_to).searchParams.get("error"), "invalid_request");
    assert.equal(new URL(plain.body.return_to).searchParams.get("code"), null);

    const newCode = async () => new URL((await t.api("POST", "/v1/oauth/authorize", request(client, { allow: true }), session)).body.redirect).searchParams.get("code")!;
    const good = { grant_type: "authorization_code", client_id: client, redirect_uri: CALLBACK, code_verifier: VERIFIER };
    for (const bad of [{ client_id: other }, { redirect_uri: "https://other.test/cb" }, { code_verifier: "w".repeat(43) }, { code_verifier: "" }]) {
      const code = await newCode();
      assert.equal((await form(t, "/oauth/token", { ...good, code, ...bad })).body.error, "invalid_grant", JSON.stringify(bad));
      assert.equal((await form(t, "/oauth/token", { ...good, code })).body.error, "invalid_grant", "a wrong attempt uses the code up");
    }
    const late = await newCode();
    clock += 5 * 60_000 + 1;
    assert.equal((await form(t, "/oauth/token", { ...good, code: late })).body.error, "invalid_grant");
    assert.equal((await form(t, "/oauth/token", { ...good, code: await newCode() })).status, 200);
  } finally {
    await t.close();
  }
});

test("oauth: at the limit of keys the consent page says so and no code is made", async () => {
  const t = await boot();
  try {
    const session = await signIn(t);
    const client = await register(t);
    for (let i = 0; i < MAX_KEYS; i++) await t.api("POST", "/v1/keys", { name: `k${i}` }, session);
    assert.equal((await t.api("GET", `/v1/oauth/request?${new URLSearchParams(request(client) as Record<string, string>)}`, undefined, session)).body.too_many_keys, true);
    assert.equal((await t.api("POST", "/v1/oauth/authorize", request(client, { allow: true }), session)).body.error, "too_many_keys");
  } finally {
    await t.close();
  }
});

test("oauth: which addresses an app may register and use", async () => {
  for (const ok of [CALLBACK, "http://localhost:3118/callback", "http://127.0.0.1/cb", "http://[::1]:9/cb", "cursor://anysphere.cursor-mcp/oauth/callback", "com.example.app:/cb"]) assert.ok(validRedirectUri(ok), ok);
  for (const bad of ["http://evil.test/cb", "http://localhost.evil.test/", "javascript:alert(1)", "JavaScript:alert(1)", "data:text/html,x", "web+claude://x", "file:///etc/passwd", "https://a.test/#x", "https://u:p@a.test/", "nothing", "", null]) assert.ok(!validRedirectUri(bad), String(bad));
  assert.ok(redirectAllowed("http://127.0.0.1:5000/cb", ["http://127.0.0.1:4000/cb"]));
  assert.ok(!redirectAllowed("http://127.0.0.1:5000/other", ["http://127.0.0.1:4000/cb"]));
  assert.ok(!redirectAllowed("http://localhost:5000/cb", ["http://127.0.0.1:4000/cb"]));
  assert.ok(!redirectAllowed("https://a.test:444/cb", ["https://a.test/cb"]));
  assert.deepEqual(destination("evil://claude.ai/cb"), { sent_to: "evil://claude.ai", sent_to_kind: "app" });
  assert.deepEqual(destination("com.example.app:/cb"), { sent_to: "com.example.app:", sent_to_kind: "app" });
  assert.deepEqual(destination("http://localhost:3118/callback"), { sent_to: "http://localhost:3118", sent_to_kind: "computer" });
  const t = await boot();
  try {
    for (const redirect_uris of [["javascript:alert(1)"], [], "x", [CALLBACK, "http://evil.test/"]]) assert.equal((await t.api("POST", "/oauth/register", { redirect_uris })).body.error, "invalid_redirect_uri");
    assert.equal((await t.api("POST", "/oauth/register", { redirect_uris: [CALLBACK], grant_types: ["client_credentials"] })).body.error, "invalid_client_metadata");
  } finally {
    await t.close();
  }
});

// ------------------------------------------------------------ MCP

async function mcpClient(t: Booted, headers: Record<string, string>): Promise<Client> {
  const client = new Client({ name: "test", version: "1" });
  // The SDK types do not agree with exactOptionalPropertyTypes on sessionId.
  await client.connect(new StreamableHTTPClientTransport(new URL(`${t.base}/mcp`), { requestInit: { headers } }) as unknown as Parameters<Client["connect"]>[0]);
  return client;
}

test("mcp: the official client lists the tools and uses them", async () => {
  const t = await boot();
  try {
    const { key, id } = await t.signup();
    const c = await mcpClient(t, { "x-api-key": key });
    const { tools } = await c.listTools();
    assert.deepEqual(tools.map((x) => x.name), ["verify_email", "verify_batch", "balance", "buy_credits"]);
    for (const x of tools) assert.equal(typeof x.annotations?.readOnlyHint, "boolean", x.name);
    const call = async (name: string, args: Record<string, unknown> = {}) => (await c.callTool({ name, arguments: args })) as { isError?: boolean; structuredContent: any };
    const one = await call("verify_email", { email: "a@good.test" });
    assert.equal(one.structuredContent.results[0].action, "send");
    assert.equal(one.structuredContent.credits_left, 99);
    assert.equal((await call("verify_batch", { emails: ["b@good.test", "c@good.test", "not an address"] })).structuredContent.credits_used, 2);
    assert.equal((await call("balance")).structuredContent.credits, 97);
    assert.match((await call("buy_credits")).structuredContent.url, /^https:\/\/checkout\.stripe\.com\//);
    assert.equal((await call("verify_batch", { emails: Array(101).fill("a@good.test") })).isError, true);
    t.db.raw.exec(`UPDATE keys SET credits = 0 WHERE id = ${id}`);
    const empty = await call("verify_email", { email: "d@good.test" });
    assert.equal(empty.isError, true);
    assert.equal(empty.structuredContent.error, "insufficient_credits");
    assert.match(empty.structuredContent.checkout_url, /\/v1\/buy\//);
    await c.close();
  } finally {
    await t.close();
  }
});

test("mcp: GET needs a key, then says that there is no stream", async () => {
  const t = await boot();
  try {
    assert.equal((await t.api("GET", "/mcp")).status, 401);
    const { headers } = await t.signup();
    const r = await t.api("GET", "/mcp", undefined, headers);
    assert.equal(r.status, 405);
    assert.match(r.headers.get("allow") ?? "", /POST/);
  } finally {
    await t.close();
  }
});
