# mxprobe-web

The website https://mxprobe.dev: landing page, docs, API reference, status page and
dashboard. The UI is the one of xdataapi.io, with the same packages: Next.js, Tailwind CSS 4,
shadcn/ui components on Radix (`src/components/ui`), Fumadocs for the docs, Scalar for the
API reference. The public pages are light only; the docs and the dashboard have light, dark
and system.

`next build` writes static files to `out/` (`output: 'export'`). There is no Node server for
the website: Caddy serves the files (`../deploy/Caddyfile`), and `../deploy/push.sh` builds
and copies them.

```bash
pnpm dev      # http://127.0.0.1:3111
pnpm build    # out/
pnpm serve    # out/ on http://127.0.0.1:4173, with the Content-Security-Policy of the Caddyfile
pnpm lint
NEXT_PUBLIC_MXPROBE_API=http://127.0.0.1:8787 pnpm build && pnpm serve --api http://127.0.0.1:8787
```

| Path | What |
|---|---|
| `content/docs/*.mdx` | The docs. The build also writes each page as Markdown (`/docs/errors.md`) and an index for the search. |
| `openapi.json` | The contract of the API. `scripts/sync-openapi.mjs` copies it to `/openapi.json`; the API reference reads it there. |
| `src/lib/{pricing,use-cases,compare,cost-model,pages}.ts` | The texts and the numbers of the public pages. A price of another service has its source and the date. |
| `src/lib/api.ts` | The client of the dashboard. |
| `scripts/postbuild.mjs` | Puts a `<meta>` policy with the hashes of its inline scripts in each page: use `pnpm build`, not `next build` alone. |

## The dashboard

`/login` has no password: `POST /v1/login` mails an eight-digit code and
`POST /v1/login/confirm` gives a session token (`mxs_...`, 30 days). The browser keeps it in
local storage. The pages call the public API at `api.mxprobe.dev`, and nothing else.

## Analytics

`public/stats.js` is a copy of the Umami script, because the policy runs scripts from this
site only. After an upgrade of Umami, refresh it and read the diff:
`curl -sS https://analytics.andrewchmr.com/script.js -o web/public/stats.js`.
