# mxprobe-server

The hosted API. `node:http` and `node:sqlite`, no framework, one dependency
(`mxprobe-core`). Deploy and operate: see [`../deploy/README.md`](../deploy/README.md).

```bash
cp .env.example .env      # fill in what you have; unset services are silent no-ops
pnpm dev                  # builds, then http://127.0.0.1:8787
pnpm test                 # builds, then: in-memory SQLite, canned verifier, fake Stripe
pnpm admin stats          # the kill-rule numbers (node dist/bin/admin.js)
```

TypeScript in `src/`, compiled to `dist/` by `pnpm build` (`tsc -b`, which
builds `mxprobe-core` first). The systemd units run `dist/index.js` and
`dist/bin/healthcheck.js`.

Routes: `GET /`, `GET /v1/health`, `POST /v1/signup`, `POST /v1/verify`,
`GET /v1/balance`, `POST /v1/credits/checkout`, `GET /v1/buy/{token}` (a key's
payment link, a redirect to Stripe), `POST /v1/stripe/webhook`,
`POST /v1/subscribe`, `POST /v1/feedback`, `GET /status`.

The routes of the dashboard: `POST /v1/login` mails an eight-digit code,
`POST /v1/login/confirm` trades it for a session token (`mxs_...`, 30 days). The
first sign-in makes the account. Only a session can call `POST /v1/logout`,
`GET /v1/account`, `GET|POST /v1/keys`, `DELETE /v1/keys/{id}`,
`POST /v1/keys/{id}/confirm`, `GET /v1/usage` and `GET /v1/credits/history`; an API
key gets `403 sign_in_required`. So a key that leaks can spend credits, but it
cannot make or revoke keys.

Sign in with Google: `GET /v1/login/options` says if it is on (it is on when `GOOGLE_CLIENT_ID` and
`GOOGLE_CLIENT_SECRET` are set), `GET /v1/login/google` sends the browser to Google, and
`POST /v1/login/google` trades the ticket of the return for a session.

The hosted MCP server is `POST /mcp` (Streamable HTTP, no sessions). It takes an API key, also the one that
the OAuth sign-in gives: `POST /oauth/register`, the consent page of the website
(`GET /v1/oauth/request`, `POST /v1/oauth/authorize`), `POST /oauth/token` and `POST /oauth/revoke`. An access
token is an ordinary API key with the name of the app, so the dashboard shows it and can revoke it.

A key from `POST /v1/signup` belongs to an address that nobody proved. When the
owner of the address signs in, the dashboard asks if the key is theirs. Until they
answer, that key cannot buy credits (`409 unconfirmed_key`).

`GET /status` reads the results that `bin/healthcheck.ts` saves each hour.

Keys are stored as SHA-256 hashes. A check whose mail server could not be
reached is refunded. The verify log is purged after 24 hours.

The free checks come once per IP address (30 days) and once per company
domain; a repeat key starts at 0. A 402 carries `checkout_url`, the key's
payment link. When a key drops below 20 credits, its owner gets one mail with
that link through Sequenzy (template `credits-low` in the "MX Probe"
company, sender hello@emails.mxprobe.dev); a purchase re-arms it.
`admin stats` shows the funnel: signups, signups without free checks, 402s,
checkouts, buy-link clicks and low-credit mails.
