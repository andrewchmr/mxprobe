# mxprobe

Email verification for AI agents. One call returns `send`, `hold` or `kill`
with the reason. The DNS tier is free and runs on your machine; the hosted
SMTP probe is 9 USD per 10,000 checks, 100 free at signup (once per IP address and company domain).

```bash
npx mxprobe check hello@example.com ops@example.org   # free, local, no key
npx mxprobe signup you@company.com                    # a key by API, 100 free checks, saved to ~/.config/mxprobe
npx mxprobe check --hosted hello@example.com          # DNS kills stay local; survivors go to the mailbox probe
npx mxprobe balance
npx mxprobe buy                                       # a Stripe link: 9 USD per 10,000, credits never expire
npx mxprobe mcp                                       # the MCP server on stdio
```

`--smtp` probes the mailbox from your own machine instead. It needs outbound
port 25, which most laptops and clouds block. The probe says EHLO with this
machine's host name and `MAIL FROM:<>`, so it names no domain; `--helo` (best:
the reverse DNS name of your IP) and `--from` change them.

## MCP

```bash
claude mcp add mxprobe -- npx -y mxprobe mcp
```

There is also a hosted server with a sign-in in the browser, at `https://api.mxprobe.dev/mcp`:
https://mxprobe.dev/docs/mcp.

One click: [Cursor](https://cursor.com/install-mcp?name=mxprobe&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIm14cHJvYmUiLCJtY3AiXX0%3D) · [VS Code](https://vscode.dev/redirect/mcp/install?name=mxprobe&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22mxprobe%22%2C%22mcp%22%5D%7D) ·
[LM Studio](https://lmstudio.ai/install-mcp?name=mxprobe&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIm14cHJvYmUiLCJtY3AiXX0%3D). In Claude Code, as a plugin:
`/plugin marketplace add andrewchmr/mxprobe`, then `/plugin install mxprobe@mxprobe`.

Any client: `{"mcpServers":{"mxprobe":{"command":"npx","args":["-y","mxprobe","mcp"]}}}`

Tools: `verify_email`, `verify_batch`, `signup`, `balance`, `buy_credits`.
With a key configured, `verify_*` probe the mailbox on the hosted tier; without
one they run the free DNS tier. Set `MXPROBE_API_KEY` to use a key from the
environment.

## Verdict

```json
{
  "email": "hello@example.com",
  "action": "send",
  "verdict": "OK",
  "reason": "mailbox accepted by aspmx.l.google.com",
  "checks": { "syntax": true, "mx": "aspmx.l.google.com", "provider": "google_workspace", "smtp": "accepted", "catch_all": false }
}
```

- `send`: the mail server accepted the mailbox.
- `hold`: send only with a fallback in hand. A catch-all, a forwarder, a
  greylist, or a server that refused the probe rather than the mailbox.
- `kill`: never send. No mail server, or the mailbox does not exist.

## From Node

```ts
import { createClient, checkEmails } from "mxprobe";
const client = createClient({ apiKey: process.env.MXPROBE_API_KEY });
const { results, summary } = await checkEmails(["a@b.com"], { hosted: true, client });
```

Typed: `Client`, `CheckOptions`, `CheckOutput` and the response types come
with the package; `results` is `VerifyResult[]` from `mxprobe-core`.

Docs: https://mxprobe.dev. Source: https://github.com/andrewchmr/mxprobe. MIT.
