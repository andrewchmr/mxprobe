#!/usr/bin/env node
// A local server for out/, to check a build. It answers as Caddy does for the site: /x gives
// x.html, an unknown path gives 404.html, and each answer has the Content-Security-Policy of
// deploy/Caddyfile.
//
//   node scripts/serve.mjs                 http://127.0.0.1:4173
//   node scripts/serve.mjs --port 4180
//
// The pages call the API that the build named (NEXT_PUBLIC_MXPROBE_API, or
// https://api.mxprobe.dev). Give the same address with --api, so the policy permits the calls.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const LIVE_API = 'https://api.mxprobe.dev';
const ROOT = fileURLToPath(new URL('../out', import.meta.url));
const arg = (name) =>
  process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : undefined;
const PORT = Number(arg('--port') || 4173);
const API = (arg('--api') || process.env.NEXT_PUBLIC_MXPROBE_API || LIVE_API).replace(/\/$/, '');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};
// One source for the policy, so a local check uses what the live server sends.
const caddy = readFileSync(new URL('../../deploy/Caddyfile', import.meta.url), 'utf8');
const policy = /Content-Security-Policy "([^"]+)"/.exec(caddy)?.[1];
if (!policy) throw new Error('deploy/Caddyfile has no Content-Security-Policy');
const CSP = policy.replace(LIVE_API, API);

const isFile = (p) => existsSync(p) && statSync(p).isFile();

createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const base = join(ROOT, path).replace(/\/$/, '');
  if (!base.startsWith(ROOT)) return void res.writeHead(403).end();
  // /docs is docs.html, and out/docs/ is also a directory (the pages under it).
  const found = [base, `${base}.html`, join(base, 'index.html')].find(isFile);
  const file = found ?? join(ROOT, '404.html');
  res
    .writeHead(found ? 200 : 404, {
      'content-type': TYPES[extname(file)] || 'text/plain; charset=utf-8',
      'content-security-policy': CSP,
      'x-content-type-options': 'nosniff',
      'cache-control': 'no-store',
    })
    .end(readFileSync(file));
}).listen(PORT, '127.0.0.1', () => console.info(`out/ on http://127.0.0.1:${PORT} (API: ${API})`));
