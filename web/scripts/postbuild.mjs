// The last step of the build, on the files in out/.
//
// 1. The Markdown view of each docs page moves from out/docs-md/<page>.md to out/docs/<page>.md.
//    A route handler cannot write there itself: app/docs has a catch-all page.
// 2. The root layout writes <html lang="en"> in each page. A page in another language gets its own.
// 3. Next puts inline scripts in each page (the theme script, the data of the page for React). The
//    server sends a Content-Security-Policy that lets scripts come from this site only, so each
//    page gets a second policy in a <meta> tag with the SHA-256 hash of each inline script of THAT
//    page. A script that is not in the list does not run. The policy of the server is in
//    deploy/Caddyfile; a browser applies the two together.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, renameSync, rmdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../out', import.meta.url));

const from = join(OUT, 'docs-md');
const views = readdirSync(from);
for (const name of views) renameSync(join(from, name), join(OUT, 'docs', name));
rmdirSync(from);
console.log(`[markdown] ${views.length} docs pages`);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : name.endsWith('.html') ? [p] : [];
  });
}

// An inline script: no src attribute. JSON-LD and other data blocks do not run and need no hash.
const INLINE = /<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g;
const DATA_TYPE = /type="(application\/(ld\+)?json|text\/template)"/;

// The languages with a prefix in the address, as in src/lib/i18n.ts: de.html, de/pricing.html.
const LANGUAGES = ['de', 'ja', 'zh', 'fr', 'nl', 'pt'];

let pages = 0;
for (const file of walk(OUT)) {
  let html = readFileSync(file, 'utf8');
  const [first] = relative(OUT, file).split(/[/.]/);
  if (LANGUAGES.includes(first)) html = html.replace('<html lang="en"', `<html lang="${first}"`);
  const hashes = new Set();
  for (const m of html.matchAll(INLINE)) {
    if (DATA_TYPE.test(m[1]) || !m[2]) continue;
    hashes.add(`'sha256-${createHash('sha256').update(m[2]).digest('base64')}'`);
  }
  // The policy must come before the first script of the page.
  const at = html.indexOf('<head>');
  if (at < 0) throw new Error(`${file}: no <head>`);
  const meta = `<meta http-equiv="Content-Security-Policy" content="script-src 'self' ${[...hashes].join(' ')}"/>`;
  writeFileSync(file, html.slice(0, at + 6) + meta + html.slice(at + 6));
  pages += 1;
}
console.log(`[csp] ${pages} pages`);
